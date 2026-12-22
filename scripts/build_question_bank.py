#!/usr/bin/env python3
"""Build and validate the traceable Markdown question bank.

The source of truth is ``courses/gdqp/facts.tsv``. Each of its 300 study anchors is
expanded into 20 assessment forms, producing 6,000 Markdown items. The bank
is deliberately transparent that these are variants of study anchors, not
6,000 independent facts.

The selected curriculum map is the MOET *draft* published for consultation in
November 2026: HP I has 10 topics/48 hours and HP II has 7 topics/33 hours.
It is not an effective replacement for the currently assigned syllabus.
"""
from __future__ import annotations

import argparse
import hashlib
import random
import re
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FACTS_PATH = ROOT / "courses" / "gdqp" / "facts.tsv"
BANK_PATH = ROOT / "courses" / "gdqp" / "ques.md"
DRAFT_URL = "https://moet.gov.vn/upload/2007219/20261126/Du_thao_TT_Chuong_trinh_20.11_8ccaf.pdf"
DRAFT_EXPLANATION_URL = "https://moet.gov.vn/upload/2007219/20261126/Ban-thuyet-minh-Du-thao-Thong-tu-Chuong-trinh-GDQPAN_e46d8.docx"

TOPICS = {
    "hp1-01": ("hp1", 1, "Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học", 2),
    "hp1-02": ("hp1", 2, "Quan điểm cơ bản của chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc", 5),
    "hp1-03": ("hp1", 3, "Xây dựng nền quốc phòng toàn dân, nền an ninh nhân dân, thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa", 6),
    "hp1-04": ("hp1", 4, "Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa", 5),
    "hp1-05": ("hp1", 5, "Xây dựng Quân đội nhân dân Việt Nam và Công an nhân dân cách mạng, chính quy, tinh nhuệ, hiện đại", 4),
    "hp1-06": ("hp1", 6, "Kết hợp phát triển kinh tế – xã hội với tăng cường quốc phòng, an ninh và đối ngoại", 4),
    "hp1-07": ("hp1", 7, "Những vấn đề cơ bản về lịch sử nghệ thuật quân sự Việt Nam", 6),
    "hp1-08": ("hp1", 8, "Xây dựng và bảo vệ chủ quyền biển, đảo, biên giới quốc gia trong tình hình mới", 5),
    "hp1-09": ("hp1", 9, "Xây dựng lực lượng dân quân tự vệ, lực lượng dự bị động viên và động viên quốc phòng, an ninh", 4),
    "hp1-10": ("hp1", 10, "Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc", 4),
    "hp2-01": ("hp2", 1, "Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam", 6),
    "hp2-02": ("hp2", 2, "Đấu tranh phòng, chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam", 4),
    "hp2-03": ("hp2", 3, "Một số nội dung cơ bản của Luật Phòng thủ dân sự và kỹ năng thiết yếu trước các tình huống khẩn cấp", 4),
    "hp2-04": ("hp2", 4, "Xây dựng tiềm lực chính trị, tinh thần, kinh tế – xã hội trong khu vực phòng thủ địa phương", 4),
    "hp2-05": ("hp2", 5, "Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác", 4),
    "hp2-06": ("hp2", 6, "An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng", 4),
    "hp2-07": ("hp2", 7, "An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam", 4),
}
TOPIC_ORDER = tuple(TOPICS)
EXPECTED_FACT_COUNT = 300
QUESTION_FORMS_PER_FACT = 20
EXPECTED_COUNT = EXPECTED_FACT_COUNT * QUESTION_FORMS_PER_FACT
EXPECTED_TYPES = ("Ghi nhớ", "Nhận diện", "Đảo chiều", "Liên hệ", "Ghép nối")
STATUS_LABELS = {
    "draft": "Dự thảo — chỉ dùng cho khung nội dung/thời lượng, chưa phải quy định hiệu lực",
    "law": "Đã đối chiếu nguồn pháp luật được dẫn; cần kiểm tra bản hợp nhất trước khi xuất bản",
    "review": "Cần giảng viên/đề cương cơ sở xác nhận nội dung học thuật",
    "practice": "Hướng dẫn thực hành chung; không phải trích dẫn điều khoản pháp luật",
}


@dataclass(frozen=True)
class Fact:
    topic: str
    label: str
    answer: str
    explanation: str
    scenario: str
    reference: str
    status: str
    source_id: str


def fallback_reference(topic: str) -> str:
    """Reference for legacy five-column files; new files carry their own source."""
    module, lesson, title, _hours = TOPICS[topic]
    return (
        f"{title} — Dự thảo Thông tư chương trình GDQP-AN của Bộ GDĐT, "
        f"Điều 8, Học phần {1 if module == 'hp1' else 2}, mục {lesson} — {DRAFT_URL} "
        "[DỰ THẢO; cần đối chiếu đề cương và văn bản ban hành]"
    )


def load_facts() -> list[Fact]:
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file nguồn: {FACTS_PATH}")
    result: list[Fact] = []
    per_topic: Counter[str] = Counter()
    for line_number, raw in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        columns = raw.split("\t")
        if len(columns) not in (5, 7):
            raise SystemExit(
                f"{FACTS_PATH.name}:{line_number}: cần 5 cột (legacy) hoặc 7 cột, nhận được {len(columns)}"
            )
        topic, label, answer, explanation, scenario = [part.strip() for part in columns[:5]]
        reference = columns[5].strip() if len(columns) == 7 else fallback_reference(topic)
        status = columns[6].strip() if len(columns) == 7 else "review"
        if topic not in TOPICS:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: chủ đề không hợp lệ: {topic}")
        if not all((label, answer, explanation, scenario, reference, status)):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: còn trường trống")
        if status not in STATUS_LABELS:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: trạng thái nguồn không hợp lệ: {status}")
        if any("\n" in part or "\r" in part for part in columns):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: trường phải nằm trên một dòng")
        per_topic[topic] += 1
        module, lesson, _title, _hours = TOPICS[topic]
        source_id = f"{module}-l{lesson:02d}-f{per_topic[topic]:02d}"
        result.append(Fact(topic, label, answer, explanation, scenario, reference, status, source_id))

    if len(result) != EXPECTED_FACT_COUNT:
        raise SystemExit(f"Cần đúng {EXPECTED_FACT_COUNT} ý nền, có {len(result)}")
    if set(per_topic) != set(TOPICS):
        missing = sorted(set(TOPICS) - set(per_topic))
        extra = sorted(set(per_topic) - set(TOPICS))
        raise SystemExit(f"Bản đồ chủ đề lệch; thiếu={missing}, thừa={extra}")
    for topic_id in TOPICS:
        subset = [fact for fact in result if fact.topic == topic_id]
        if len(subset) < 4:
            raise SystemExit(f"{topic_id}: cần ít nhất 4 ý nền để tạo phương án nhiễu")
        labels = [fact.label.casefold() for fact in subset]
        if len(labels) != len(set(labels)):
            raise SystemExit(f"{topic_id}: nhãn ý nền bị trùng")
        if len({fact.answer.casefold() for fact in subset}) < 4:
            raise SystemExit(f"{topic_id}: chưa đủ phương án gây nhiễu khác nhau")
    module_counts = Counter(fact.topic.split("-")[0] for fact in result)
    if module_counts != Counter({"hp1": 180, "hp2": 120}):
        raise SystemExit(f"Phân bổ ý nền theo học phần không đúng: {dict(module_counts)}")
    return result


def stable_siblings(facts: list[Fact], current: Fact, salt: int, field: str) -> list[Fact]:
    """Pick three deterministic, same-topic alternatives distinct from the key."""
    candidates = [fact for fact in facts if fact.source_id != current.source_id]
    current_value = getattr(current, field)
    unique: dict[str, Fact] = {}
    for fact in candidates:
        value = getattr(fact, field)
        if value.casefold() != current_value.casefold() and value.casefold() not in unique:
            unique[value.casefold()] = fact
    candidates = list(unique.values())
    digest = hashlib.sha256(f"{current.source_id}:{salt}:{field}".encode()).digest()
    rng = random.Random(int.from_bytes(digest[:8], "big"))
    rng.shuffle(candidates)
    if len(candidates) < 3:
        raise SystemExit(f"Không đủ phương án nhiễu cho {current.source_id} ({field})")
    return candidates[:3]


def variants_for(fact: Fact) -> list[tuple[str, str, str]]:
    """Each tuple is (question type, prompt, option mode).

    Application items use full label–answer pairs as options. This avoids the
    common failure where several true but unrelated principles could all fit a
    broad scenario. The exact pair must match the scenario's studied anchor.
    """
    label = fact.label
    answer = fact.answer
    scenario = fact.scenario
    direct = [
        ("Ghi nhớ", f"Nội dung ôn tập về “{label}”: nhận định nào đúng?", "answer"),
        ("Ghi nhớ", f"Chọn mô tả chính xác nhất cho ý nền “{label}”.", "answer"),
        ("Ghi nhớ", f"Đâu là nội dung cần nhớ về “{label}”?", "answer"),
        ("Ghi nhớ", f"Phát biểu nào phản ánh đúng “{label}”?", "answer"),
    ]
    recognition = [
        ("Nhận diện", f"Nhận định nào khớp với đề mục “{label}”?", "answer"),
        ("Nhận diện", f"Bạn đang ôn thẻ “{label}”. Mặt sau ghi nội dung nào?", "answer"),
        ("Nhận diện", f"Phát biểu nào không làm sai lệch kiến thức về “{label}”?", "answer"),
        ("Nhận diện", f"Ý nào thể hiện đúng trọng tâm của “{label}”?", "answer"),
    ]
    reverse = [
        ("Đảo chiều", f"Mô tả “{answer}” tương ứng với ý nền nào?", "label"),
        ("Đảo chiều", f"Đọc nhận định: “{answer}”. Ý nền nào đang được nhắc đến?", "label"),
        ("Đảo chiều", f"Nếu đề bài nêu “{answer}”, bạn chọn tên ý nền nào?", "label"),
        ("Đảo chiều", f"Chọn nhãn kiến thức khớp với mô tả: “{answer}”.", "label"),
    ]
    application = [
        ("Liên hệ", f"{scenario} Ghép nguyên tắc nào phù hợp nhất với tình huống?", "pair"),
        ("Liên hệ", f"Trong trường hợp sau, đâu là cặp ý nền và nguyên tắc liên quan nhất? {scenario}", "pair"),
        ("Liên hệ", f"{scenario} Từ nội dung đã học, lựa chọn nào giải thích sát nhất?", "pair"),
        ("Liên hệ", f"Khi liên hệ bài học với thực tiễn: {scenario} Nhận định nào phù hợp?", "pair"),
    ]
    matching = [
        ("Ghép nối", f"Đề mục “{label}” được ghép đúng với mô tả nào?", "pair"),
        ("Ghép nối", f"Trong bảng ghi nhớ, nội dung nào cần nối với “{label}”?", "pair"),
        ("Ghép nối", f"Chọn cặp ghép đúng cho kiến thức “{label}”.", "pair"),
        ("Ghép nối", f"Bạn đang tạo thẻ học “{label}”. Mặt sau nào khớp nhất?", "pair"),
    ]
    return direct + recognition + reverse + application + matching


def make_options(fact: Fact, all_facts: list[Fact], option_mode: str, variant_index: int) -> tuple[list[str], int]:
    if option_mode == "answer":
        field = "answer"
        correct_text = fact.answer
    elif option_mode == "label":
        field = "label"
        correct_text = fact.label
    elif option_mode == "pair":
        field = "label"
        correct_text = f"{fact.label} — {fact.answer}"
    else:
        raise ValueError(f"Unknown option mode: {option_mode}")

    siblings = stable_siblings(all_facts, fact, variant_index, field)
    if option_mode == "pair":
        values = [correct_text] + [f"{sibling.label} — {sibling.answer}" for sibling in siblings]
    else:
        values = [correct_text] + [getattr(sibling, field) for sibling in siblings]
    rng = random.Random(int(hashlib.sha256(f"{fact.source_id}:{variant_index}:order".encode()).hexdigest()[:16], 16))
    rng.shuffle(values)
    if len(set(value.casefold() for value in values)) != 4:
        raise SystemExit(f"Phương án trùng trong {fact.source_id}, biến thể {variant_index}")
    return values, values.index(correct_text)


def explain(fact: Fact, question_type: str) -> str:
    if question_type == "Đảo chiều":
        return f"Mô tả này gắn với ý nền “{fact.label}”. {fact.explanation}"
    if question_type == "Liên hệ":
        return f"Tình huống liên hệ đến cặp “{fact.label} — {fact.answer}”. {fact.explanation}"
    if question_type == "Ghép nối":
        return f"“{fact.label}” được ghép với mô tả “{fact.answer}”. {fact.explanation}"
    return fact.explanation


def build_markdown(facts: list[Fact]) -> str:
    by_topic: dict[str, list[Fact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)

    lines = [
        "# Ngân hàng 6.000 câu hỏi Giáo dục quốc phòng và an ninh — bản đối chiếu dự thảo 2026",
        "",
        "> **CẢNH BÁO NGUỒN QUAN TRỌNG:** Khung 10 chủ đề/48 giờ cho Học phần I và 7 chủ đề/33 giờ cho Học phần II được lấy từ **dự thảo** Thông tư của Bộ GDĐT lấy ý kiến tháng 11/2026. Dự thảo không phải văn bản đang có hiệu lực; phải đối chiếu thông tư ban hành, ngày hiệu lực và đề cương của cơ sở đào tạo trước khi dùng làm đáp án chính thức.",
        f"> Nguồn khung dự thảo: [Bộ GDĐT — PDF dự thảo, Điều 8]({DRAFT_URL}); [bản thuyết minh dự thảo]({DRAFT_EXPLANATION_URL}).",
        "> Cấu trúc minh bạch: 300 ý nền × 20 cách hỏi = 6.000 biến thể Markdown, gồm 17 chủ đề (HP I: 10; HP II: 7). Đây không phải 6.000 sự kiện độc lập. Mỗi biến thể có đáp án, giải thích và nguồn.",
        "> Trạng thái nguồn: `draft` là khung dự thảo; `law` đã đối chiếu nguồn pháp luật được dẫn; `review` cần giảng viên/đề cương xác nhận; `practice` là hướng dẫn thực hành chung. Validator kiểm tra cấu trúc, không thay thế rà soát học thuật.",
        "",
    ]
    number = 0
    type_counts: Counter[str] = Counter()
    for fact in facts:
        local_facts = by_topic[fact.topic]
        for variant_index, (question_type, prompt, option_mode) in enumerate(variants_for(fact)):
            number += 1
            options, correct = make_options(fact, local_facts, option_mode, variant_index)
            type_counts[question_type] += 1
            lines.extend([
                f"### Q{number:06d}",
                "",
                f"**Học phần:** {TOPICS[fact.topic][0]}",
                f"**Chủ đề:** {fact.topic}",
                f"**Bài:** {TOPICS[fact.topic][1]}",
                f"**Nguồn kiến thức:** {fact.source_id}",
                f"**Dạng câu hỏi:** {question_type}",
                f"**Trạng thái nguồn:** {fact.status}",
                f"**Câu hỏi:** {prompt}",
                "",
                *[f"- {'ABCD'[index]}) {option}" for index, option in enumerate(options)],
                "",
                f"**Đáp án:** {'ABCD'[correct]}",
                f"**Giải thích:** {explain(fact, question_type)}",
                f"**Nguồn tham khảo:** {fact.reference}",
                "",
            ])
    if number != EXPECTED_COUNT:
        raise SystemExit(f"Sinh được {number} câu; cần {EXPECTED_COUNT} câu")
    if any(type_counts[type_name] != 1200 for type_name in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ dạng câu không cân bằng: {dict(type_counts)}")
    return "\n".join(lines)


def validate_markdown(markdown: str, facts: list[Fact] | None = None) -> dict[str, int]:
    if facts is None:
        facts = load_facts()
    headings = re.findall(r"^### (Q\d{6})\s*$", markdown, flags=re.M)
    blocks = re.split(r"^### Q\d{6}\s*$", markdown, flags=re.M)[1:]
    if len(blocks) != EXPECTED_COUNT:
        raise SystemExit(f"Markdown có {len(blocks)} câu, cần {EXPECTED_COUNT}")
    expected_headings = [f"Q{index:06d}" for index in range(1, EXPECTED_COUNT + 1)]
    if headings != expected_headings:
        raise SystemExit("ID câu hỏi thiếu, trùng hoặc không liên tục")
    source_counts: Counter[str] = Counter()
    topic_counts: Counter[str] = Counter()
    type_counts: Counter[str] = Counter()
    question_stems: set[str] = set()
    module_counts: Counter[str] = Counter()
    seen_ids: set[str] = set()
    for index, block in enumerate(blocks, 1):
        module = re.search(r"^\*\*Học phần:\*\*\s*(hp[12])\s*$", block, re.M)
        topic = re.search(r"^\*\*Chủ đề:\*\*\s*(hp[12]-\d{2})\s*$", block, re.M)
        lesson = re.search(r"^\*\*Bài:\*\*\s*(\d+)\s*$", block, re.M)
        source = re.search(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", block, re.M)
        qtype = re.search(r"^\*\*Dạng câu hỏi:\*\*\s*(.+)$", block, re.M)
        status = re.search(r"^\*\*Trạng thái nguồn:\*\*\s*(.+)$", block, re.M)
        question = re.search(r"^\*\*Câu hỏi:\*\*\s*(.+)$", block, re.M)
        choices = re.findall(r"^- ([ABCD])\)\s*(.+)$", block, re.M)
        answer = re.search(r"^\*\*Đáp án:\*\*\s*([ABCD])\s*$", block, re.M)
        explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
        reference = re.search(r"^\*\*Nguồn tham khảo:\*\*\s*(.+)$", block, re.M)
        required = (module, topic, lesson, source, qtype, status, question, answer, explanation, reference)
        if not all(required) or len(choices) != 4:
            raise SystemExit(f"Câu Q{index:06d} thiếu dữ liệu bắt buộc hoặc không có đủ bốn lựa chọn")
        if sorted(letter for letter, _ in choices) != list("ABCD"):
            raise SystemExit(f"Câu Q{index:06d} không có đúng một lựa chọn A, B, C, D")
        if len({text.strip().casefold() for _, text in choices}) != 4:
            raise SystemExit(f"Câu Q{index:06d} có phương án lặp")
        if answer.group(1) not in {letter for letter, _ in choices}:
            raise SystemExit(f"Câu Q{index:06d} có đáp án ngoài bốn phương án")
        stem = question.group(1).strip()
        if stem in question_stems:
            raise SystemExit(f"Câu Q{index:06d} trùng nguyên văn câu hỏi")
        question_stems.add(stem)
        if not explanation.group(1).strip() or not reference.group(1).strip():
            raise SystemExit(f"Câu Q{index:06d} thiếu giải thích hoặc nguồn")
        topic_id = topic.group(1)
        if topic_id not in TOPICS:
            raise SystemExit(f"Câu Q{index:06d} dùng chủ đề ngoài bản đồ 10+7: {topic_id}")
        expected_module, expected_lesson, _title, _hours = TOPICS[topic_id]
        if expected_module != module.group(1) or expected_lesson != int(lesson.group(1)):
            raise SystemExit(f"Câu Q{index:06d} lệch học phần/chủ đề/bài")
        if status.group(1).strip() not in STATUS_LABELS:
            raise SystemExit(f"Câu Q{index:06d} có trạng thái nguồn không hợp lệ")
        if qtype.group(1).strip() not in EXPECTED_TYPES:
            raise SystemExit(f"Câu Q{index:06d} có dạng câu hỏi không hợp lệ")
        source_id = source.group(1).strip()
        if source_id in seen_ids and source_counts[source_id] >= QUESTION_FORMS_PER_FACT:
            raise SystemExit(f"Câu Q{index:06d} vượt quá 20 biến thể của {source_id}")
        seen_ids.add(source_id)
        source_counts[source_id] += 1
        topic_counts[topic_id] += 1
        module_counts[module.group(1)] += 1
        type_counts[qtype.group(1).strip()] += 1
    if len(source_counts) != EXPECTED_FACT_COUNT or set(source_counts.values()) != {QUESTION_FORMS_PER_FACT}:
        raise SystemExit(f"Nhóm ý nền không đúng 300 × 20: {len(source_counts)} nhóm")
    if len(type_counts) != len(EXPECTED_TYPES) or set(type_counts.values()) != {1200}:
        raise SystemExit(f"Dạng câu hỏi phân bổ không đúng: {dict(type_counts)}")
    expected_topic_counts = Counter({fact.topic: 0 for fact in facts})
    for fact in facts:
        expected_topic_counts[fact.topic] += QUESTION_FORMS_PER_FACT
    if topic_counts != expected_topic_counts:
        raise SystemExit(f"Phân bổ câu theo chủ đề không khớp facts.tsv: {dict(topic_counts)}")
    expected_module_counts = Counter({"hp1": 3600, "hp2": 2400})
    if module_counts != expected_module_counts:
        raise SystemExit(f"Phân bổ học phần không đúng: {dict(module_counts)}")
    return {
        "questions": len(blocks),
        "anchors": len(source_counts),
        "hp1": module_counts["hp1"],
        "hp2": module_counts["hp2"],
        "topics": len(topic_counts),
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="chỉ kiểm tra file Markdown hiện có và đối chiếu bản tái tạo")
    args = parser.parse_args()
    facts = load_facts()
    expected_markdown = build_markdown(facts)
    if args.check:
        if not BANK_PATH.exists():
            raise SystemExit(f"Thiếu file ngân hàng: {BANK_PATH}")
        actual_markdown = BANK_PATH.read_text(encoding="utf-8")
        report = validate_markdown(actual_markdown, facts)
        if actual_markdown != expected_markdown:
            raise SystemExit("courses/gdqp/ques.md đã cũ so với courses/gdqp/facts.tsv/generator; chạy python3 scripts/build_question_bank.py")
        print(
            f"OK: {report['questions']} câu · {report['anchors']} ý nền · "
            f"{report['topics']} chủ đề · HP1 {report['hp1']} · HP2 {report['hp2']} · bản tái tạo khớp"
        )
        return
    report = validate_markdown(expected_markdown, facts)
    BANK_PATH.write_text(expected_markdown, encoding="utf-8")
    print(
        f"Đã ghi {BANK_PATH.relative_to(ROOT)}: {report['questions']} câu, "
        f"{report['anchors']} ý nền, {report['topics']} chủ đề, HP1 {report['hp1']}, HP2 {report['hp2']}."
    )


if __name__ == "__main__":
    main()
