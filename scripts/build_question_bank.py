#!/usr/bin/env python3
"""Build the traceable Markdown bank from fact anchors in src/facts.tsv.

The 6,000 Markdown entries are 300 study anchors expanded into 20 assessment
forms each. The bank states this transparently: question variants are not
6,000 unrelated factual claims.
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
FACTS_PATH = ROOT / "src" / "facts.tsv"
BANK_PATH = ROOT / "src" / "ques.md"

TOPICS = {
    "hp1-01": ("hp1", 1, "Đối tượng, nhiệm vụ, phương pháp nghiên cứu môn học"),
    "hp1-02": ("hp1", 2, "Quan điểm Mác – Lênin, tư tưởng Hồ Chí Minh về chiến tranh, quân đội và bảo vệ Tổ quốc"),
    "hp1-03": ("hp1", 3, "Xây dựng nền quốc phòng toàn dân, an ninh nhân dân"),
    "hp1-04": ("hp1", 4, "Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam xã hội chủ nghĩa"),
    "hp1-05": ("hp1", 5, "Xây dựng lực lượng vũ trang nhân dân"),
    "hp1-06": ("hp1", 6, "Kết hợp phát triển kinh tế, xã hội với quốc phòng, an ninh và đối ngoại"),
    "hp1-07": ("hp1", 7, "Lịch sử nghệ thuật quân sự Việt Nam"),
    "hp1-08": ("hp1", 8, "Chủ quyền biển, đảo và biên giới quốc gia"),
    "hp1-09": ("hp1", 9, "Dân quân tự vệ, dự bị động viên và động viên quốc phòng"),
    "hp1-10": ("hp1", 10, "Phong trào toàn dân bảo vệ an ninh Tổ quốc"),
    "hp1-11": ("hp1", 11, "Bảo vệ an ninh quốc gia và bảo đảm trật tự, an toàn xã hội"),
    "hp2-01": ("hp2", 1, "Phòng, chống diễn biến hòa bình và bạo loạn lật đổ"),
    "hp2-02": ("hp2", 2, "Dân tộc, tôn giáo và quyền tự do tín ngưỡng"),
    "hp2-03": ("hp2", 3, "Phòng, chống vi phạm pháp luật về bảo vệ môi trường"),
    "hp2-04": ("hp2", 4, "Phòng, chống vi phạm pháp luật về trật tự, an toàn giao thông"),
    "hp2-05": ("hp2", 5, "Phòng, chống tội phạm xâm hại danh dự, nhân phẩm"),
    "hp2-06": ("hp2", 6, "An toàn thông tin và pháp luật trên không gian mạng"),
    "hp2-07": ("hp2", 7, "An ninh phi truyền thống và các mối đe dọa ở Việt Nam"),
}
EXPECTED_FACTS = {topic_id: (17 if topic_id in {"hp1-01", "hp1-02", "hp1-03", "hp1-04"} else 16) for topic_id in TOPICS}
EXPECTED_FACTS.update({"hp1-01": 18, "hp1-05": 15, "hp2-01": 18, **{f"hp2-{n:02d}": 17 for n in range(2, 8)}})
QUESTION_FORMS_PER_FACT = 20
EXPECTED_COUNT = 6000

@dataclass(frozen=True)
class Fact:
    topic: str
    label: str
    answer: str
    explanation: str
    scenario: str
    reference: str
    source_id: str


def references(topic: str) -> str:
    module, lesson, _ = TOPICS[topic]
    syllabus = f"Thông tư 05/2020/TT-BGDĐT, Phụ lục chương trình, Học phần {1 if module == 'hp1' else 2}, Bài {lesson}"
    additions = {
        "hp1-08": "; Công ước Liên hợp quốc về Luật Biển 1982; Luật Biển Việt Nam 2012",
        "hp1-09": "; Luật Dân quân tự vệ 2019; Luật Lực lượng dự bị động viên 2019",
        "hp1-10": "; Luật An ninh quốc gia 2004; Hiến pháp 2013",
        "hp1-11": "; Luật An ninh quốc gia 2004; Hiến pháp 2013",
        "hp2-02": "; Hiến pháp 2013, Điều 24; Luật Tín ngưỡng, tôn giáo 2016",
        "hp2-03": "; Luật Bảo vệ môi trường 2020",
        "hp2-04": "; Luật Trật tự, an toàn giao thông đường bộ 2024",
        "hp2-05": "; Hiến pháp 2013, Điều 20; Bộ luật Hình sự 2015, sửa đổi 2017",
        "hp2-06": "; Luật An ninh mạng 2018; hướng dẫn an toàn thông tin hiện hành",
    }
    return syllabus + additions.get(topic, "; giáo trình/bài giảng GDQP-AN theo đề cương cơ sở đào tạo")


def load_facts() -> list[Fact]:
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file nguồn: {FACTS_PATH}")
    result: list[Fact] = []
    per_topic: Counter[str] = Counter()
    for line_number, raw in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        columns = raw.split("\t")
        if len(columns) != 5:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 5 cột tab, nhận được {len(columns)}")
        topic, label, answer, explanation, scenario = [part.strip() for part in columns]
        if topic not in TOPICS:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: chủ đề không hợp lệ: {topic}")
        if not all((label, answer, explanation, scenario)):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: còn trường trống")
        if any("\n" in part or "\r" in part for part in columns):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: trường phải nằm trên một dòng")
        per_topic[topic] += 1
        module, lesson, _ = TOPICS[topic]
        source_id = f"{module}-l{lesson:02d}-f{per_topic[topic]:02d}"
        result.append(Fact(topic, label, answer, explanation, scenario, references(topic), source_id))

    for topic_id, expected in EXPECTED_FACTS.items():
        actual = per_topic[topic_id]
        if actual != expected:
            raise SystemExit(f"{topic_id}: cần {expected} ý nền, có {actual}")
    if sum(per_topic.values()) != 300:
        raise SystemExit(f"Cần đúng 300 ý nền, có {sum(per_topic.values())}")
    for topic_id in TOPICS:
        subset = [fact for fact in result if fact.topic == topic_id]
        labels = [fact.label.casefold() for fact in subset]
        if len(labels) != len(set(labels)):
            raise SystemExit(f"{topic_id}: nhãn ý nền bị trùng")
        if len({fact.answer.casefold() for fact in subset}) < 5:
            raise SystemExit(f"{topic_id}: chưa đủ phương án gây nhiễu khác nhau")
    return result


def stable_siblings(facts: list[Fact], current: Fact, salt: int, field: str) -> list[Fact]:
    """Pick three deterministic, same-lesson alternatives distinct from the key."""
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
    """Each tuple is (question type, prompt, option mode)."""
    label = fact.label
    answer = fact.answer
    scenario = fact.scenario
    direct = [
        ("Ghi nhớ", f"Trong chương trình GDQP-AN, nhận định nào nêu đúng về “{label}”?", "answer"),
        ("Ghi nhớ", f"Kiến thức nào trả lời chính xác cho nội dung “{label}”?", "answer"),
        ("Ghi nhớ", f"Chọn đáp án mô tả đúng “{label}”.", "answer"),
        ("Ghi nhớ", f"Đâu là nội dung chính xác nhất về “{label}”?", "answer"),
    ]
    recognition = [
        ("Nhận diện", f"Nhận định nào khớp với đề mục “{label}”?", "answer"),
        ("Nhận diện", f"Bạn đang ôn thẻ “{label}”. Mặt sau ghi nội dung nào?", "answer"),
        ("Nhận diện", f"Phát biểu nào không làm sai lệch kiến thức về “{label}”?", "answer"),
        ("Nhận diện", f"Ý nào thể hiện đúng trọng tâm của “{label}”?", "answer"),
    ]
    reverse = [
        ("Đảo chiều", f"Mô tả “{answer}” tương ứng với đề mục nào?", "label"),
        ("Đảo chiều", f"Đọc nhận định: “{answer}”. Khái niệm nào đang được nhắc đến?", "label"),
        ("Đảo chiều", f"Nếu đề bài nêu “{answer}”, bạn nên chọn tên nội dung nào?", "label"),
        ("Đảo chiều", f"Chọn nhãn kiến thức khớp với mô tả: “{answer}”.", "label"),
    ]
    application = [
        ("Liên hệ", f"{scenario} Nội dung nào nên được vận dụng để phân tích tình huống?", "label"),
        ("Liên hệ", f"Trong trường hợp sau, đâu là kiến thức liên quan nhất? {scenario}", "label"),
        ("Liên hệ", f"{scenario} Từ nội dung đã học, lựa chọn nào giải thích sát nhất?", "label"),
        ("Liên hệ", f"Khi liên hệ bài học với thực tiễn: {scenario} Nhận định nào phù hợp?", "label"),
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
        sibling_field = "answer"
    elif option_mode == "label":
        field = "label"
        correct_text = fact.label
        sibling_field = "label"
    else:
        field = "pair"
        correct_text = f"{fact.label} — {fact.answer}"
        sibling_field = "label"

    siblings = stable_siblings(all_facts, fact, variant_index, sibling_field)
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
        return f"Mô tả này gắn với đề mục “{fact.label}”. {fact.explanation}"
    if question_type == "Liên hệ":
        return f"Tình huống liên hệ đến nội dung “{fact.label}”. {fact.explanation}"
    if question_type == "Ghép nối":
        return f"“{fact.label}” được ghép với mô tả “{fact.answer}”. {fact.explanation}"
    return fact.explanation


def build_markdown(facts: list[Fact]) -> str:
    by_topic: dict[str, list[Fact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)

    lines = [
        "# Ngân hàng 6.000 câu hỏi Giáo dục quốc phòng và an ninh",
        "",
        "> Cấu trúc minh bạch: 300 ý nền được biên soạn theo 18 bài học, mỗi ý có 20 cách hỏi (ghi nhớ, nhận diện, đảo chiều, liên hệ tình huống và ghép nối). Vì vậy 6.000 là số câu/biến thể luyện tập, không phải 6.000 mệnh đề kiến thức hoàn toàn độc lập. Mỗi biến thể có đáp án và giải thích.",
        "> Khung chương trình tham chiếu: Thông tư 05/2020/TT-BGDĐT. Cơ sở đào tạo có thể có đề cương chi tiết riêng; nội dung pháp luật cần được đối chiếu với văn bản đang có hiệu lực và học liệu giảng viên cung cấp.",
        "> Nguồn chương trình: [CSDL quốc gia về pháp luật — TT05/2020/TT-BGDĐT](https://vbpl.vn/boquocphong/Pages/vbpq-print.aspx?ItemID=142785). Tình trạng cập nhật: [Bộ GDĐT — dự thảo lấy ý kiến tháng 11/2026](https://moet.gov.vn/tin-tuc/tin-tong-hop2/bo-gddt-lay-y-kien-du-thao-gdqpan.html?menuId=Article.News); dự thảo không được coi là văn bản đã có hiệu lực.",
        "",
    ]
    number = 0
    type_counts: Counter[str] = Counter()
    for fact in facts:
        module, lesson, _ = TOPICS[fact.topic]
        local_facts = by_topic[fact.topic]
        for variant_index, (question_type, prompt, option_mode) in enumerate(variants_for(fact)):
            number += 1
            options, correct = make_options(fact, local_facts, option_mode, variant_index)
            type_counts[question_type] += 1
            lines.extend([
                f"### Q{number:06d}",
                "",
                f"**Học phần:** {module}",
                f"**Chủ đề:** {fact.topic}",
                f"**Bài:** {lesson}",
                f"**Nguồn kiến thức:** {fact.source_id}",
                f"**Dạng câu hỏi:** {question_type}",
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
    if any(count != 1200 for count in type_counts.values()) or len(type_counts) != 5:
        raise SystemExit(f"Phân bổ dạng câu không cân bằng: {dict(type_counts)}")
    return "\n".join(lines)


def validate_markdown(markdown: str) -> dict[str, int]:
    headings = re.findall(r"^### (Q\d{6})\s*$", markdown, flags=re.M)
    blocks = re.split(r"^### Q\d+\s*$", markdown, flags=re.M)[1:]
    if len(blocks) != EXPECTED_COUNT:
        raise SystemExit(f"Markdown có {len(blocks)} câu, cần {EXPECTED_COUNT}")
    expected_headings = [f"Q{index:06d}" for index in range(1, EXPECTED_COUNT + 1)]
    if headings != expected_headings:
        raise SystemExit("ID câu hỏi thiếu, trùng hoặc không liên tục")
    source_counts: Counter[str] = Counter()
    lesson_counts: Counter[tuple[str, int]] = Counter()
    topic_counts: Counter[str] = Counter()
    type_counts: Counter[str] = Counter()
    question_stems: set[str] = set()
    module_counts: Counter[str] = Counter()
    for index, block in enumerate(blocks, 1):
        module = re.search(r"^\*\*Học phần:\*\*\s*(hp[12])\s*$", block, re.M)
        topic = re.search(r"^\*\*Chủ đề:\*\*\s*(hp[12]-\d{2})\s*$", block, re.M)
        lesson = re.search(r"^\*\*Bài:\*\*\s*(\d+)\s*$", block, re.M)
        source = re.search(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", block, re.M)
        qtype = re.search(r"^\*\*Dạng câu hỏi:\*\*\s*(.+)$", block, re.M)
        question = re.search(r"^\*\*Câu hỏi:\*\*\s*(.+)$", block, re.M)
        choices = re.findall(r"^- ([ABCD])\)\s*(.+)$", block, re.M)
        answer = re.search(r"^\*\*Đáp án:\*\*\s*([ABCD])\s*$", block, re.M)
        explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
        reference = re.search(r"^\*\*Nguồn tham khảo:\*\*\s*(.+)$", block, re.M)
        if not all((module, topic, lesson, source, qtype, question, answer, explanation, reference)) or len(choices) != 4:
            raise SystemExit(f"Câu Q{index:06d} thiếu dữ liệu bắt buộc")
        if sorted(letter for letter, _ in choices) != list("ABCD"):
            raise SystemExit(f"Câu Q{index:06d} không có đúng một lựa chọn A, B, C, D")
        if len({text.strip().casefold() for _, text in choices}) != 4:
            raise SystemExit(f"Câu Q{index:06d} có phương án lặp")
        stem = question.group(1).strip()
        if stem in question_stems:
            raise SystemExit(f"Câu Q{index:06d} trùng nguyên văn câu hỏi")
        question_stems.add(stem)
        if not explanation.group(1).strip() or not reference.group(1).strip():
            raise SystemExit(f"Câu Q{index:06d} thiếu giải thích hoặc nguồn")
        if topic.group(1) not in TOPICS or TOPICS[topic.group(1)][0] != module.group(1) or TOPICS[topic.group(1)][1] != int(lesson.group(1)):
            raise SystemExit(f"Câu Q{index:06d} lệch học phần/chủ đề/bài")
        source_counts[source.group(1).strip()] += 1
        lesson_counts[(module.group(1), int(lesson.group(1)))] += 1
        topic_counts[topic.group(1)] += 1
        module_counts[module.group(1)] += 1
        type_counts[qtype.group(1).strip()] += 1
    if len(source_counts) != 300 or set(source_counts.values()) != {20}:
        raise SystemExit(f"Nhóm ý nền không đúng 300 × 20: {len(source_counts)} nhóm")
    if len(type_counts) != 5 or set(type_counts.values()) != {1200}:
        raise SystemExit(f"Dạng câu hỏi phân bổ không đúng: {dict(type_counts)}")
    if module_counts != Counter({"hp1": 3600, "hp2": 2400}):
        raise SystemExit(f"Phân bổ học phần không đúng: {dict(module_counts)}")
    for topic_id, expected_facts in EXPECTED_FACTS.items():
        if topic_counts[topic_id] != expected_facts * QUESTION_FORMS_PER_FACT:
            raise SystemExit(f"Phân bổ số câu sai ở {topic_id}: {topic_counts[topic_id]}")
    return {"questions": len(blocks), "anchors": len(source_counts), "hp1": module_counts["hp1"], "hp2": module_counts["hp2"]}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="chỉ kiểm tra file Markdown hiện có")
    args = parser.parse_args()
    facts = load_facts()
    if args.check:
        if not BANK_PATH.exists():
            raise SystemExit(f"Thiếu file ngân hàng: {BANK_PATH}")
        report = validate_markdown(BANK_PATH.read_text(encoding="utf-8"))
        print(f"OK: {report['questions']} câu · {report['anchors']} ý nền · HP1 {report['hp1']} · HP2 {report['hp2']}")
        return
    markdown = build_markdown(facts)
    report = validate_markdown(markdown)
    BANK_PATH.write_text(markdown, encoding="utf-8")
    print(f"Đã ghi {BANK_PATH.relative_to(ROOT)}: {report['questions']} câu, {report['anchors']} ý nền, HP1 {report['hp1']}, HP2 {report['hp2']}.")


if __name__ == "__main__":
    main()
