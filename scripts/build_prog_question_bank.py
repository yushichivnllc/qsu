#!/usr/bin/env python3
"""Build and validate the 6,000-item Introductory Programming question bank.

The editable source is ``courses/prog/facts.tsv``. Each of its 200 study anchors
is expanded into 30 assessment forms: 2 easy, 10 medium and 18 hard items.
The resulting bank contains 6,000 Markdown items: 400 easy, 2,000 medium and
3,600 hard questions. Every item has four options, a key, a detailed
explanation and a reference.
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
FACTS_PATH = ROOT / "courses" / "prog" / "facts.tsv"
BANK_PATH = ROOT / "courses" / "prog" / "ques.md"

TOPICS = {
    'prog-01': ('prog1', 1, 'Tư duy thuật toán và chương trình', 'Cormen et al., Introduction to Algorithms — phát triển và phân tích thuật toán; Kernighan & Ritchie, The C Programming Language — một chương trình C đầu tiên.'),
    'prog-02': ('prog1', 2, 'Biến, kiểu dữ liệu và nhập/xuất trong C', 'Kernighan & Ritchie, The C Programming Language — kiểu dữ liệu, khai báo biến và nhập/xuất cơ bản bằng printf/scanf.'),
    'prog-03': ('prog1', 3, 'Toán tử và biểu thức', 'Kernighan & Ritchie, The C Programming Language — toán tử và thứ tự ưu tiên; ISO/IEC 9899 — biểu thức.'),
    'prog-04': ('prog1', 4, 'Rẽ nhánh if/else/switch', 'Kernighan & Ritchie, The C Programming Language — Statements and Control Flow; ISO/IEC 9899 — câu lệnh lựa chọn.'),
    'prog-05': ('prog1', 5, 'Vòng lặp for, while và do-while', 'Kernighan & Ritchie, The C Programming Language — Statements and Control Flow; ISO/IEC 9899 — câu lệnh lặp.'),
    'prog-06': ('prog2', 1, 'Hàm và tổ chức chương trình', 'Kernighan & Ritchie, The C Programming Language — Functions and Program Structure; ISO/IEC 9899 — định nghĩa và khai báo hàm, phạm vi.'),
    'prog-07': ('prog2', 2, 'Mảng và duyệt dữ liệu', 'Kernighan & Ritchie, The C Programming Language — Arrays; ISO/IEC 9899 — mảng và chỉ số.'),
    'prog-08': ('prog2', 3, 'Chuỗi ký tự và xử lý văn bản', 'Kernighan & Ritchie, The C Programming Language — Character Arrays and Pointers; thư viện string.h và ctype.h.'),
    'prog-09': ('prog2', 4, 'Struct, enum, union và con trỏ cơ bản', 'Kernighan & Ritchie, The C Programming Language — Structures và typedef; ISO/IEC 9899 — cấu trúc, kiểu liệt kê và con trỏ (giới thiệu).'),
    'prog-10': ('prog2', 5, 'Thuật toán cơ bản, đệ quy và kiểm thử', 'Cormen et al., Introduction to Algorithms — tìm kiếm/sắp xếp cơ bản; Kernighan & Ritchie, The C Programming Language — kiểm thử, gỡ lỗi và file bằng stdio.h.'),
}
TOPIC_ORDER = tuple(TOPICS)
EXPECTED_FACT_COUNT = 200
FORMS_PER_FACT = 30
EXPECTED_COUNT = EXPECTED_FACT_COUNT * FORMS_PER_FACT
EXPECTED_TYPES = ("Ghi nhớ", "Nhận diện", "Đảo chiều", "Liên hệ", "Ghép nối")
DIFFICULTIES = ("Dễ", "Trung bình", "Khó")
EXPECTED_DIFFICULTY_COUNTS = Counter({"Dễ": 400, "Trung bình": 2000, "Khó": 3600})


@dataclass(frozen=True)
class ProgFact:
    topic: str
    label: str
    prompt: str
    answer: str
    distractors: tuple[str, str, str]
    scenario: str
    explanation: str
    reference: str
    source_id: str
    module: str
    lesson: int


def load_facts() -> list[ProgFact]:
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file nguồn: {FACTS_PATH}")
    result: list[ProgFact] = []
    per_topic: Counter[str] = Counter()
    seen_labels: set[tuple[str, str]] = set()
    seen_prompts: set[str] = set()
    for line_number, raw in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        columns = raw.split("\t")
        if len(columns) not in (7, 8):  # cột 8 'code' chỉ để hiển thị ở chế độ Học, không sinh vào ngân hàng
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 7 hoặc 8 cột, nhận được {len(columns)}")
        if len(columns) == 8 and not columns[7].strip():
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cột code không được trống")
        columns = columns[:7]  # bỏ cột code hiển thị, ngân hàng giữ nguyên
        topic, label, prompt, answer, distractor_text, scenario, explanation = [part.strip() for part in columns]
        if topic not in TOPICS:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: chủ đề không hợp lệ: {topic}")
        if not all((label, prompt, answer, distractor_text, scenario, explanation)):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: còn trường trống")
        distractors = tuple(part.strip() for part in distractor_text.split("|"))
        if len(distractors) != 3 or any(not part for part in distractors):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần đúng 3 phương án nhiễu")
        values = [answer, *distractors]
        if len({value.casefold() for value in values}) != 4:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: đáp án hoặc phương án nhiễu bị trùng")
        label_key = (topic, label.casefold())
        if label_key in seen_labels:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: nhãn bị trùng trong chủ đề")
        if prompt.casefold() in seen_prompts:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: câu hỏi gốc bị trùng")
        seen_labels.add(label_key)
        seen_prompts.add(prompt.casefold())
        per_topic[topic] += 1
        module, lesson, _title, reference = TOPICS[topic]
        source_id = f"{module}-l{lesson:02d}-f{per_topic[topic]:02d}"
        result.append(ProgFact(topic, label, prompt, answer, distractors, scenario, explanation, reference, source_id, module, lesson))

    if len(result) != EXPECTED_FACT_COUNT:
        raise SystemExit(f"Cần đúng {EXPECTED_FACT_COUNT} ý nền, có {len(result)}")
    if set(per_topic) != set(TOPICS) or any(per_topic[topic] != 20 for topic in TOPICS):
        raise SystemExit(f"Mỗi chủ đề cần đúng 20 ý nền: {dict(per_topic)}")
    return result


def variants_for(fact: ProgFact) -> list[tuple[str, str, str, str]]:
    """Return (difficulty, type, prompt, option mode) for 30 forms.

    Two easy forms are direct recall. Ten medium forms cover all five question
    families twice. Eighteen hard forms add a realistic scenario and require
    the learner to select the best concept, explanation or matched pair.
    """
    label = fact.label
    answer = fact.answer
    scenario = fact.scenario
    variants: list[tuple[str, str, str, str]] = [
        ("Dễ", "Ghi nhớ", fact.prompt, "answer"),
        ("Dễ", "Ghi nhớ", f"Chọn phát biểu chính xác nhất về “{label}”.", "answer"),
    ]
    medium = [
        ("Ghi nhớ", f"Nội dung cốt lõi nào cần ghi nhớ về “{label}”?", "answer"),
        ("Ghi nhớ", f"Phát biểu nào tóm tắt đúng “{label}”?", "answer"),
        ("Nhận diện", f"Nhận diện nội dung đúng của “{label}”.", "answer"),
        ("Nhận diện", f"Phát biểu nào mô tả đúng “{label}”?", "answer"),
        ("Đảo chiều", f"Mô tả “{answer}” tương ứng với khái niệm nào?", "label"),
        ("Đảo chiều", f"Đâu là khái niệm được mô tả bằng “{answer}”?", "label"),
        ("Liên hệ", f"{scenario} Chọn cặp khái niệm và nội dung phù hợp nhất.", "pair"),
        ("Liên hệ", f"Dựa trên tình huống: {scenario} Nguyên tắc nào cần áp dụng?", "pair"),
        ("Ghép nối", f"Ghép “{label}” với mô tả đúng.", "pair"),
        ("Ghép nối", f"Chọn cặp ghép chính xác cho “{label}”.", "pair"),
    ]
    variants.extend(("Trung bình", qtype, prompt, mode) for qtype, prompt, mode in medium)

    advanced = {
        "Ghi nhớ": [
            f"Để xử lý tình huống sau, nội dung cốt lõi nào cần ghi nhớ? {scenario}",
            f"Phát biểu nào là nền tảng để giải thích tình huống: {scenario}",
        ],
        "Nhận diện": [
            f"Phát biểu nào giải thích đúng nhất tình huống sau? {scenario}",
            f"Nhận định nào phù hợp với “{label}” trong bối cảnh: {scenario}",
            f"Trong tình huống: {scenario} Phát biểu nào mô tả đúng “{label}”?",
            f"Chọn giải thích chính xác nhất cho “{label}” khi gặp tình huống: {scenario}",
        ],
        "Đảo chiều": [
            f"Với tình huống: {scenario} Mô tả “{answer}” thuộc khái niệm nào?",
            f"Trong bối cảnh: {scenario} Đâu là khái niệm được mô tả bằng “{answer}”?",
            f"Tình huống: {scenario} Chọn tên khái niệm khớp với “{answer}”.",
            f"Đọc tình huống: {scenario} “{answer}” tương ứng với ý nền nào?",
        ],
        "Liên hệ": [
            f"Tình huống: {scenario} Chọn cặp khái niệm và nội dung phù hợp nhất.",
            f"Trong tình huống trên, nguyên tắc nào cần áp dụng? {scenario}",
            f"Xác định cặp đúng cho tình huống: {scenario}",
            f"Liên hệ bài học với tình huống: {scenario} Lựa chọn nào sát nhất?",
        ],
        "Ghép nối": [
            f"Ghép “{label}” với mô tả đúng trong tình huống: {scenario}",
            f"Chọn cặp ghép chính xác cho “{label}” khi gặp: {scenario}",
            f"Với tình huống: {scenario} Ghép khái niệm và giải thích nào đúng?",
            f"Hoàn thành cặp “{label}” phù hợp với bối cảnh: {scenario}",
        ],
    }
    modes = {"Ghi nhớ": "answer", "Nhận diện": "answer", "Đảo chiều": "label", "Liên hệ": "pair", "Ghép nối": "pair"}
    for qtype in EXPECTED_TYPES:
        variants.extend(("Khó", qtype, prompt, modes[qtype]) for prompt in advanced[qtype])
    if len(variants) != FORMS_PER_FACT:
        raise SystemExit(f"{fact.source_id}: sinh {len(variants)} dạng thay vì {FORMS_PER_FACT}")
    return variants


def make_options(fact: ProgFact, topic_facts: list[ProgFact], option_mode: str, variant_index: int) -> tuple[list[str], int]:
    if option_mode == "answer":
        correct_text = fact.answer
        values = [correct_text, *fact.distractors]
    elif option_mode == "label":
        correct_text = fact.label
        siblings = [item for item in topic_facts if item.source_id != fact.source_id]
        values = [correct_text]
        for sibling in siblings:
            if sibling.label.casefold() not in {value.casefold() for value in values}:
                values.append(sibling.label)
            if len(values) == 4:
                break
    elif option_mode == "pair":
        correct_text = f"{fact.label} — {fact.answer}"
        siblings = [item for item in topic_facts if item.source_id != fact.source_id]
        values = [correct_text]
        for sibling in siblings:
            pair = f"{sibling.label} — {sibling.answer}"
            if pair.casefold() not in {value.casefold() for value in values}:
                values.append(pair)
            if len(values) == 4:
                break
    else:
        raise ValueError(f"Unknown option mode: {option_mode}")
    if len(values) != 4 or len({value.casefold() for value in values}) != 4:
        raise SystemExit(f"Không đủ phương án khác nhau cho {fact.source_id}, dạng {variant_index}")
    digest = hashlib.sha256(f"{fact.source_id}:{variant_index}:options".encode()).hexdigest()
    random.Random(int(digest[:16], 16)).shuffle(values)
    return values, values.index(correct_text)


def explain(fact: ProgFact, question_type: str, options: list[str], correct: int) -> str:
    correct_letter = "ABCD"[correct]
    if question_type == "Đảo chiều":
        lead = f"Đáp án đúng là {correct_letter}) “{fact.label}” vì “{fact.answer}” là mô tả của khái niệm này. "
    elif question_type in ("Liên hệ", "Ghép nối"):
        lead = f"Đáp án đúng là {correct_letter}) cặp “{fact.label} — {fact.answer}”. "
    else:
        lead = f"Đáp án đúng là {correct_letter}) “{fact.answer}”. "

    reviews = []
    for option_index, option in enumerate(options):
        if option_index == correct:
            continue
        letter = "ABCD"[option_index]
        if question_type == "Đảo chiều":
            reason = f"là một khái niệm khác, không phải “{fact.label}”"
        elif question_type in ("Liên hệ", "Ghép nối"):
            reason = f"ghép sai khái niệm hoặc mô tả so với cặp đúng “{fact.label} — {fact.answer}”"
        else:
            reason = f"không phải nội dung đúng của “{fact.label}”"
        reviews.append(f"{letter}) {option} — {reason}")
    scenario_note = f" Trong bối cảnh: {fact.scenario}" if fact.scenario else ""
    return lead + fact.explanation + scenario_note + " Rà soát từng phương án sai: " + "; ".join(reviews) + "."


def build_markdown(facts: list[ProgFact]) -> str:
    by_topic: dict[str, list[ProgFact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)
    lines = [
        "# Ngân hàng 6.000 câu Nhập môn lập trình",
        "",
        "> **Cấu trúc minh bạch:** 200 ý nền × 30 dạng = 6.000 biến thể Markdown, gồm 10 chủ đề. Phân bổ độ khó đúng **400 Dễ + 2.000 Trung bình + 3.600 Khó**. Mỗi biến thể có bốn lựa chọn, đáp án, giải thích chi tiết và nguồn tham khảo.",
        "> Đây là các biến thể ôn tập của 200 ý nền, không phải 6.000 sự kiện độc lập. Nội dung được biên soạn để luyện tập; hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.",
        "> Trạng thái `study` nghĩa là nội dung ôn tập lập trình C, không phải trích dẫn pháp luật.",
        "",
    ]
    number = 0
    difficulty_counts: Counter[str] = Counter()
    type_counts: Counter[str] = Counter()
    for fact in facts:
        topic_facts = by_topic[fact.topic]
        for variant_index, (difficulty, question_type, prompt, option_mode) in enumerate(variants_for(fact)):
            number += 1
            options, correct = make_options(fact, topic_facts, option_mode, variant_index)
            difficulty_counts[difficulty] += 1
            type_counts[question_type] += 1
            lines.extend([
                f"### Q{number:06d}",
                "",
                f"**Học phần:** {fact.module}",
                f"**Chủ đề:** {fact.topic}",
                f"**Bài:** {fact.lesson}",
                f"**Nguồn kiến thức:** {fact.source_id}",
                f"**Dạng câu hỏi:** {question_type}",
                f"**Độ khó:** {difficulty}",
                "**Trạng thái nguồn:** study",
                f"**Câu hỏi:** {prompt}",
                "",
                *[f"- {'ABCD'[index]}) {option}" for index, option in enumerate(options)],
                "",
                f"**Đáp án:** {'ABCD'[correct]}",
                f"**Giải thích:** {explain(fact, question_type, options, correct)}",
                f"**Nguồn tham khảo:** {fact.reference}",
                "",
            ])
    if number != EXPECTED_COUNT:
        raise SystemExit(f"Sinh được {number} câu; cần {EXPECTED_COUNT}")
    if difficulty_counts != EXPECTED_DIFFICULTY_COUNTS:
        raise SystemExit(f"Phân bổ độ khó không đúng: {dict(difficulty_counts)}")
    if any(type_counts[qtype] != 1200 for qtype in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ dạng câu không đúng: {dict(type_counts)}")
    return "\n".join(lines)


def validate_markdown(markdown: str, facts: list[ProgFact] | None = None) -> dict[str, object]:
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
    variant_positions: Counter[str] = Counter()
    topic_counts: Counter[str] = Counter()
    module_counts: Counter[str] = Counter()
    type_counts: Counter[str] = Counter()
    difficulty_counts: Counter[str] = Counter()
    question_stems: set[str] = set()
    fact_by_source = {fact.source_id: fact for fact in facts}
    expected_variants = {fact.source_id: variants_for(fact) for fact in facts}
    for index, block in enumerate(blocks, 1):
        module = re.search(r"^\*\*Học phần:\*\*\s*(prog[12])\s*$", block, re.M)
        topic = re.search(r"^\*\*Chủ đề:\*\*\s*(prog-\d{2})\s*$", block, re.M)
        lesson = re.search(r"^\*\*Bài:\*\*\s*(\d+)\s*$", block, re.M)
        source = re.search(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", block, re.M)
        qtype = re.search(r"^\*\*Dạng câu hỏi:\*\*\s*(.+)$", block, re.M)
        difficulty = re.search(r"^\*\*Độ khó:\*\*\s*(Dễ|Trung bình|Khó)\s*$", block, re.M)
        status = re.search(r"^\*\*Trạng thái nguồn:\*\*\s*(.+)$", block, re.M)
        question = re.search(r"^\*\*Câu hỏi:\*\*\s*(.+)$", block, re.M)
        choices = re.findall(r"^- ([ABCD])\)\s*(.+)$", block, re.M)
        answer = re.search(r"^\*\*Đáp án:\*\*\s*([ABCD])\s*$", block, re.M)
        explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
        reference = re.search(r"^\*\*Nguồn tham khảo:\*\*\s*(.+)$", block, re.M)
        required = (module, topic, lesson, source, qtype, difficulty, status, question, answer, explanation, reference)
        if not all(required) or len(choices) != 4:
            raise SystemExit(f"Câu Q{index:06d} thiếu dữ liệu bắt buộc hoặc không có đủ bốn lựa chọn")
        if [letter for letter, _ in choices] != list("ABCD"):
            raise SystemExit(f"Câu Q{index:06d} không có đúng một lựa chọn A, B, C, D")
        if len({text.strip().casefold() for _, text in choices}) != 4:
            raise SystemExit(f"Câu Q{index:06d} có phương án lặp")
        if answer.group(1) not in {letter for letter, _ in choices}:
            raise SystemExit(f"Câu Q{index:06d} có đáp án ngoài bốn phương án")
        stem = question.group(1).strip()
        if stem.casefold() in question_stems:
            raise SystemExit(f"Câu Q{index:06d} trùng nguyên văn câu hỏi")
        question_stems.add(stem.casefold())
        if len(explanation.group(1).strip()) < 160 or not reference.group(1).strip():
            raise SystemExit(f"Câu Q{index:06d} thiếu giải thích chi tiết hoặc nguồn")
        topic_id = topic.group(1)
        if topic_id not in TOPICS:
            raise SystemExit(f"Câu Q{index:06d} dùng chủ đề ngoài bản đồ môn Nhập môn lập trình: {topic_id}")
        expected_module, expected_lesson, _title, _reference = TOPICS[topic_id]
        if expected_module != module.group(1) or expected_lesson != int(lesson.group(1)):
            raise SystemExit(f"Câu Q{index:06d} lệch học phần/chủ đề/bài")
        if status.group(1).strip() != "study":
            raise SystemExit(f"Câu Q{index:06d} có trạng thái nguồn không hợp lệ")
        if qtype.group(1).strip() not in EXPECTED_TYPES:
            raise SystemExit(f"Câu Q{index:06d} có dạng câu hỏi không hợp lệ")
        source_id = source.group(1).strip()
        fact = fact_by_source.get(source_id)
        if fact is None:
            raise SystemExit(f"Câu Q{index:06d} có nguồn kiến thức ngoài 200 ý nền: {source_id}")
        variant_index = variant_positions[source_id]
        variant_positions[source_id] += 1
        if variant_index >= FORMS_PER_FACT:
            raise SystemExit(f"Câu Q{index:06d} vượt quá {FORMS_PER_FACT} biến thể của {source_id}")
        expected_difficulty, expected_type, expected_prompt, expected_mode = expected_variants[source_id][variant_index]
        if topic_id != fact.topic or difficulty.group(1) != expected_difficulty or qtype.group(1).strip() != expected_type:
            raise SystemExit(f"Câu Q{index:06d} lệch nguồn, chủ đề, độ khó hoặc dạng so với biến thể {variant_index + 1}")
        if stem != expected_prompt:
            raise SystemExit(f"Câu Q{index:06d} không khớp nguyên văn biến thể {variant_index + 1} của {source_id}")
        if expected_mode == "answer":
            expected_correct_text = fact.answer
        elif expected_mode == "label":
            expected_correct_text = fact.label
        else:
            expected_correct_text = f"{fact.label} — {fact.answer}"
        choice_by_letter = {letter: text.strip() for letter, text in choices}
        if choice_by_letter[answer.group(1)] != expected_correct_text:
            raise SystemExit(f"Câu Q{index:06d} đánh dấu sai phương án; cần {expected_correct_text}")
        if reference.group(1).strip() != fact.reference:
            raise SystemExit(f"Câu Q{index:06d} có nguồn tham khảo không khớp ý nền")
        if "Rà soát từng phương án sai:" not in explanation.group(1):
            raise SystemExit(f"Câu Q{index:06d} thiếu phần rà soát phương án trong giải thích")
        source_counts[source_id] += 1
        topic_counts[topic_id] += 1
        module_counts[module.group(1)] += 1
        type_counts[qtype.group(1).strip()] += 1
        difficulty_counts[difficulty.group(1)] += 1
    if len(source_counts) != EXPECTED_FACT_COUNT or set(source_counts.values()) != {FORMS_PER_FACT}:
        raise SystemExit(f"Nhóm ý nền không đúng 200 × 30: {len(source_counts)} nhóm")
    if topic_counts != Counter({topic: 600 for topic in TOPICS}):
        raise SystemExit(f"Phân bổ câu theo chủ đề không đúng: {dict(topic_counts)}")
    if module_counts != Counter({"prog1": 3000, "prog2": 3000}):
        raise SystemExit(f"Phân bổ module không đúng: {dict(module_counts)}")
    if difficulty_counts != EXPECTED_DIFFICULTY_COUNTS:
        raise SystemExit(f"Phân bổ độ khó không đúng: {dict(difficulty_counts)}")
    if any(type_counts[qtype] != 1200 for qtype in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ dạng câu không đúng: {dict(type_counts)}")
    return {
        "questions": len(blocks),
        "anchors": len(source_counts),
        "topics": len(topic_counts),
        "difficulties": dict(difficulty_counts),
        "types": dict(type_counts),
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
            raise SystemExit("courses/prog/ques.md đã cũ so với courses/prog/facts.tsv/generator; chạy python3 scripts/build_prog_question_bank.py")
        difficulties = report["difficulties"]
        print(
            f"OK: {report['questions']} câu · {report['anchors']} ý nền · {report['topics']} chủ đề · "
            f"Dễ {difficulties['Dễ']} · Trung bình {difficulties['Trung bình']} · Khó {difficulties['Khó']} · bản tái tạo khớp"
        )
        return
    report = validate_markdown(expected_markdown, facts)
    BANK_PATH.write_text(expected_markdown, encoding="utf-8")
    difficulties = report["difficulties"]
    print(
        f"Đã ghi {BANK_PATH.relative_to(ROOT)}: {report['questions']} câu, {report['anchors']} ý nền, "
        f"Dễ {difficulties['Dễ']}, Trung bình {difficulties['Trung bình']}, Khó {difficulties['Khó']}."
    )


if __name__ == "__main__":
    main()
