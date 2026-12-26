#!/usr/bin/env python3
"""Build and validate the 3,000-item Computer Graphics question bank.

The editable source is ``courses/cg/facts.tsv``. Each of its 100 study anchors
is expanded into 30 assessment forms: 2 easy, 8 medium and 20 advanced items.
The resulting bank contains 3,000 Markdown items: 200 easy, 800 medium and
2,000 advanced questions. Every item has four options, a key, a detailed
explanation and a reference.

Three rules keep the options from giving the key away, because a guess should
stay a guess: the correct option may not be the longest one too often, the
label may not appear in its own answer or scenario, and sibling options are
drawn from the whole topic instead of always being its first three facts.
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
FACTS_PATH = ROOT / "courses" / "cg" / "facts.tsv"
BANK_PATH = ROOT / "courses" / "cg" / "ques.md"

TOPICS = {
    "cg-01": ("cg1", 1, "Tổng quan và ảnh số", "ACM/IEEE-CS/AAAI CS2023 — Graphics and Interactive Techniques; W3C — PNG Specification; Marschner & Shirley, Fundamentals of Computer Graphics (Raster Images)."),
    "cg-02": ("cg1", 2, "Màu sắc và hiển thị", "Marschner & Shirley, Fundamentals of Computer Graphics (Color); IEC 61966-2-1 (sRGB); ITU-R BT.709; Porter & Duff (1984), Compositing Digital Images."),
    "cg-03": ("cg1", 3, "Vẽ đường, tô vùng và khử răng cưa", "Bresenham (1965), Algorithm for Computer Control of a Digital Plotter; Foley, van Dam et al., Computer Graphics: Principles and Practice; Khronos OpenGL Wiki — Multisampling."),
    "cg-04": ("cg1", 4, "Biến đổi hình học 2D", "Foley, van Dam et al., Computer Graphics: Principles and Practice (Geometrical Transformations); Marschner & Shirley, Fundamentals of Computer Graphics (Transformation Matrices)."),
    "cg-05": ("cg1", 5, "Khung nhìn và xén hình 2D", "Foley, van Dam et al., Computer Graphics: Principles and Practice (Clipping); Sutherland & Hodgman (1974), Reentrant Polygon Clipping; Liang & Barsky (1984), A New Concept and Method for Line Clipping."),
    "cg-06": ("cg2", 1, "Biến đổi 3D, camera và phép chiếu", "Khronos — OpenGL 4.6 Core Specification; Khronos Vulkan Guide — Depth; Marschner & Shirley, Fundamentals of Computer Graphics (Viewing); Shoemake (1985), Animating Rotation with Quaternion Curves."),
    "cg-07": ("cg2", 2, "Mô hình hóa, đường cong và mặt cong", "Farin, Curves and Surfaces for CAGD; Catmull & Clark (1978), Recursively Generated B-Spline Surfaces; Lorensen & Cline (1987), Marching Cubes; Marschner & Shirley, Fundamentals of Computer Graphics (Curves)."),
    "cg-08": ("cg2", 3, "Khử mặt khuất và tối ưu hiển thị", "Foley, van Dam et al., Computer Graphics: Principles and Practice (Visible-Surface Determination); Fuchs, Kedem & Naylor (1980), On Visible Surface Generation by A Priori Tree Structures; Khronos OpenGL Wiki — Depth Test."),
    "cg-09": ("cg2", 4, "Chiếu sáng, tô bóng và bóng đổ", "Gouraud (1971), Continuous Shading of Curved Surfaces; Phong (1975), Illumination for Computer Generated Pictures; Blinn (1977), Models of Light Reflection; Williams (1978), Casting Curved Shadows on Curved Surfaces."),
    "cg-10": ("cg2", 5, "Đường ống GPU, texture và ray tracing", "Khronos OpenGL Wiki — Rendering Pipeline Overview; Williams (1983), Pyramidal Parametrics; Whitted (1980), An Improved Illumination Model for Shaded Display; Kajiya (1986), The Rendering Equation."),
}
TOPIC_ORDER = tuple(TOPICS)
EXPECTED_FACT_COUNT = 100
FORMS_PER_FACT = 30
EXPECTED_COUNT = EXPECTED_FACT_COUNT * FORMS_PER_FACT
EXPECTED_TYPES = ("Ghi nhớ", "Nhận diện", "Đảo chiều", "Liên hệ", "Ghép nối")
DIFFICULTIES = ("Dễ", "Trung bình", "Nâng cao")
EXPECTED_DIFFICULTY_COUNTS = Counter({"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000})
MAX_LONGEST_ANSWERS = 35  # of 100 anchors; a blind guess is right 25 times.
MIN_LENGTH_RATIO, MAX_LENGTH_RATIO = 0.7, 1.4

# The first concept contains the second, so the description of one is partly
# true of the other. Such pairs never appear together in one question.
OVERLAPPING = {
    frozenset(pair)
    for pair in (
        ("Raster hóa", "Thuật toán DDA"),
        ("Raster hóa", "Thuật toán Bresenham"),
        ("Raster hóa", "Tô theo dòng quét"),
        ("Xén hình (clipping)", "Thuật toán Liang–Barsky"),
        ("Xén hình (clipping)", "Thuật toán Sutherland–Hodgman"),
        ("Mô hình chiếu sáng Phong", "Mô hình Blinn–Phong"),
    )
}

# Both concepts of a pair could fit the same scenario, so they never compete
# with each other in the “Liên hệ” form, where the scenario decides the key.
CONFUSABLE = {
    frozenset(pair)
    for pair in (
        ("Pixel", "Độ phân giải ảnh"),
        ("Framebuffer", "Dung lượng ảnh chưa nén"),
        ("Framebuffer", "Bộ đệm kép"),
        ("Mô hình CMYK", "Gam màu (gamut)"),
        ("Kênh alpha", "Phép ghép over"),
        ("Hiệu chỉnh gamma", "Tone mapping"),
        ("Raster hóa", "Tọa độ trọng tâm"),
        ("Thuật toán Bresenham", "Biến quyết định ban đầu"),
        ("Aliasing (răng cưa)", "MSAA"),
        ("Tọa độ thuần nhất", "Thứ tự ghép ma trận"),
        ("Thứ tự ghép ma trận", "Quay quanh điểm bất kỳ"),
        ("Phép xiên (shear)", "Biến đổi affine"),
        ("Ánh xạ window–viewport", "Méo tỉ lệ khung hình"),
        ("Xén hình (clipping)", "Mã vùng Cohen–Sutherland"),
        ("Xén hình (clipping)", "Loại bỏ hiển nhiên"),
        ("Xén hình (clipping)", "Giao điểm với biên dọc"),
        ("Mã vùng Cohen–Sutherland", "Loại bỏ hiển nhiên"),
        ("Mã vùng Cohen–Sutherland", "Thuật toán Liang–Barsky"),
        ("Loại bỏ hiển nhiên", "Thuật toán Liang–Barsky"),
        ("Giao điểm với biên dọc", "Thuật toán Liang–Barsky"),
        ("Ma trận 4 × 4", "Chuỗi Model–View–Projection"),
        ("Ma trận look-at", "Chuỗi Model–View–Projection"),
        ("Phép chiếu phối cảnh", "Phép chia phối cảnh"),
        ("Khối nhìn (view frustum)", "Góc mở camera (FOV)"),
        ("Đường cong Bézier bậc ba", "Thuật toán de Casteljau"),
        ("Thuật toán Z-buffer", "Ray casting"),
        ("Thuật toán Z-buffer", "Vẽ vật trong suốt"),
        ("Thuật toán Painter", "Vẽ vật trong suốt"),
        ("Thuật toán Painter", "Cây BSP"),
        ("Z-fighting", "Mặt phẳng gần (near)"),
        ("Frustum culling", "Occlusion culling"),
        ("Mô hình chiếu sáng Phong", "Phản xạ khuếch tán (Lambert)"),
        ("Mô hình chiếu sáng Phong", "Phản xạ gương (specular)"),
        ("Mô hình chiếu sáng Phong", "Ánh sáng môi trường (ambient)"),
        ("Phản xạ gương (specular)", "Mô hình Blinn–Phong"),
        ("Tô bóng Gouraud", "Tô bóng Phong"),
        ("Đường ống kết xuất", "Vertex shader"),
        ("Đường ống kết xuất", "Fragment shader"),
        ("Fragment shader", "Tọa độ UV"),
        ("Ray tracing đệ quy", "Phương trình kết xuất"),
    )
}


@dataclass(frozen=True)
class GraphicsFact:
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


def load_facts() -> list[GraphicsFact]:
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file nguồn: {FACTS_PATH}")
    result: list[GraphicsFact] = []
    per_topic: Counter[str] = Counter()
    seen_labels: set[tuple[str, str]] = set()
    seen_prompts: set[str] = set()
    for line_number, raw in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        columns = raw.split("\t")
        if len(columns) not in (7, 8):  # cot 8 'code' chi de hien thi o che do Hoc, khong sinh vao ngan hang
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 7 hoặc 8 cột, nhận được {len(columns)}")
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
        if any(not MIN_LENGTH_RATIO <= len(part) / len(answer) <= MAX_LENGTH_RATIO for part in distractors):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: phương án nhiễu lệch độ dài quá nhiều so với đáp án")
        if label.casefold() in answer.casefold() or label.casefold() in scenario.casefold():
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: đáp án hoặc tình huống nhắc lại nhãn “{label}”")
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
        result.append(GraphicsFact(topic, label, prompt, answer, distractors, scenario, explanation, reference, source_id, module, lesson))

    if len(result) != EXPECTED_FACT_COUNT:
        raise SystemExit(f"Cần đúng {EXPECTED_FACT_COUNT} ý nền, có {len(result)}")
    if set(per_topic) != set(TOPICS) or any(per_topic[topic] != 10 for topic in TOPICS):
        raise SystemExit(f"Mỗi chủ đề cần đúng 10 ý nền: {dict(per_topic)}")
    longest = sum(len(fact.answer) >= max(map(len, fact.distractors)) for fact in result)
    if longest > MAX_LONGEST_ANSWERS:
        raise SystemExit(f"Đáp án là phương án dài nhất ở {longest}/100 ý nền; tối đa {MAX_LONGEST_ANSWERS}")
    unknown = {label for pair in CONFUSABLE | OVERLAPPING for label in pair} - {fact.label for fact in result}
    if unknown:
        raise SystemExit(f"Danh sách cặp dễ lẫn nhắc tới nhãn không có trong dữ liệu: {sorted(unknown)}")
    return result


def variants_for(fact: GraphicsFact) -> list[tuple[str, str, str, str]]:
    """Return (difficulty, type, prompt, option mode) for 30 forms.

    Two easy forms are direct recall. Eight medium forms cover recognition,
    reverse mapping, application and matching. Twenty advanced forms add a
    realistic scenario and require the learner to select the best explanation.
    """
    label = fact.label
    answer = fact.answer
    scenario = fact.scenario
    variants: list[tuple[str, str, str, str]] = [
        ("Dễ", "Ghi nhớ", fact.prompt, "answer"),
        ("Dễ", "Ghi nhớ", f"Chọn phát biểu chính xác nhất về “{label}”.", "answer"),
    ]
    medium = [
        ("Nhận diện", f"Nhận diện nội dung đúng của “{label}”.", "answer"),
        ("Nhận diện", f"Phát biểu nào mô tả đúng “{label}”?", "answer"),
        ("Đảo chiều", f"Mô tả “{answer}” tương ứng với khái niệm nào?", "label"),
        ("Đảo chiều", f"Đâu là khái niệm được mô tả bằng “{answer}”?", "label"),
        ("Liên hệ", f"{scenario} Chọn cặp khái niệm và nội dung phù hợp nhất.", "concept"),
        ("Liên hệ", f"Dựa trên tình huống: {scenario} Kiến thức nào liên quan trực tiếp nhất?", "concept"),
        ("Ghép nối", f"Ghép “{label}” với mô tả đúng.", "match"),
        ("Ghép nối", f"Chọn cặp ghép chính xác cho “{label}”.", "match"),
    ]
    variants.extend(("Trung bình", qtype, prompt, mode) for qtype, prompt, mode in medium)

    advanced = {
        "Ghi nhớ": [
            f"Tình huống sau cần nhớ nội dung cốt lõi nào? {scenario}",
            f"Phát biểu nào là nền tảng để giải thích tình huống này? {scenario}",
            f"Chọn nguyên tắc quan trọng nhất liên quan đến “{label}” trong tình huống: {scenario}",
            f"Từ tình huống: {scenario} Nhận định nào đúng về “{label}”?",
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
            f"Kiến thức nào cần áp dụng cho tình huống sau? {scenario}",
            f"Xác định cặp đúng cho tình huống: {scenario}",
            f"Liên hệ bài học với tình huống: {scenario} Lựa chọn nào sát nhất?",
        ],
        "Ghép nối": [
            f"Ghép “{label}” với mô tả đúng trong tình huống: {scenario}",
            f"Chọn cặp ghép chính xác cho “{label}” khi gặp: {scenario}",
            f"Với tình huống: {scenario} Mô tả nào ghép đúng với “{label}”?",
            f"Hoàn thành cặp “{label}” phù hợp với bối cảnh: {scenario}",
        ],
    }
    modes = {"Ghi nhớ": "answer", "Nhận diện": "answer", "Đảo chiều": "label", "Liên hệ": "concept", "Ghép nối": "match"}
    for qtype in EXPECTED_TYPES:
        variants.extend(("Nâng cao", qtype, prompt, modes[qtype]) for prompt in advanced[qtype])
    if len(variants) != FORMS_PER_FACT:
        raise SystemExit(f"{fact.source_id}: sinh {len(variants)} dạng thay vì {FORMS_PER_FACT}")
    return variants


def make_options(fact: GraphicsFact, topic_facts: list[GraphicsFact], option_mode: str, variant_index: int) -> tuple[list[tuple[str, str]], int]:
    """Return four (option, review) pairs and the index of the key.

    The review says why a wrong option is wrong; for the key it is empty.
    Siblings are sampled per variant, so the wrong options of a topic do not
    always come from the same three facts.
    """
    digest = hashlib.sha256(f"{fact.source_id}:{variant_index}:options".encode()).hexdigest()
    picker = random.Random(int(digest[:16], 16))
    siblings = [
        item for item in topic_facts
        if item.source_id != fact.source_id and frozenset((item.label, fact.label)) not in OVERLAPPING
    ]
    if option_mode == "answer":
        key = fact.answer
        wrong = [(part, f"không phải nội dung đúng của “{fact.label}”") for part in fact.distractors]
    elif option_mode == "label":
        key = fact.label
        wrong = [(item.label, f"khái niệm này được mô tả là “{item.answer}”") for item in picker.sample(siblings, 3)]
    elif option_mode == "concept":
        key = f"{fact.label} — {fact.answer}"
        fair = [item for item in siblings if frozenset((item.label, fact.label)) not in CONFUSABLE]
        wrong = [(f"{item.label} — {item.answer}", "mô tả đúng khái niệm nhưng không khớp với tình huống này") for item in picker.sample(fair, 3)]
    elif option_mode == "match":
        key = f"{fact.label} — {fact.answer}"
        wrong = [(f"{fact.label} — {item.answer}", f"đây là mô tả của “{item.label}”") for item in picker.sample(siblings, 3)]
    else:
        raise ValueError(f"Unknown option mode: {option_mode}")
    values = [(key, ""), *wrong]
    if len({text.casefold() for text, _review in values}) != 4:
        raise SystemExit(f"Không đủ phương án khác nhau cho {fact.source_id}, dạng {variant_index}")
    picker.shuffle(values)
    return values, [text for text, _review in values].index(key)


def explain(fact: GraphicsFact, option_mode: str, options: list[tuple[str, str]], correct: int) -> str:
    letter = "ABCD"[correct]
    if option_mode == "label":
        lead = f"Đáp án đúng là {letter}) “{fact.label}” vì “{fact.answer}” là mô tả của khái niệm này. "
    elif option_mode == "answer":
        lead = f"Đáp án đúng là {letter}) “{fact.answer}”. "
    else:
        lead = f"Đáp án đúng là {letter}) cặp “{fact.label} — {fact.answer}”. "
    reviews = [f"{'ABCD'[index]}) {text} — {review}" for index, (text, review) in enumerate(options) if index != correct]
    return lead + fact.explanation + f" Trong bối cảnh: {fact.scenario} Rà soát từng phương án sai: " + "; ".join(reviews) + "."


def build_markdown(facts: list[GraphicsFact]) -> str:
    by_topic: dict[str, list[GraphicsFact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)
    lines = [
        "# Ngân hàng 3.000 câu Đồ họa máy tính",
        "",
        "> **Cấu trúc minh bạch:** 100 ý nền × 30 dạng = 3.000 biến thể Markdown, gồm 10 chủ đề. Phân bổ độ khó đúng **200 Dễ + 800 Trung bình + 2.000 Nâng cao**. Mỗi biến thể có bốn lựa chọn, đáp án, giải thích chi tiết và nguồn tham khảo.",
        "> Đây là các biến thể ôn tập của 100 ý nền, không phải 3.000 sự kiện độc lập. Nội dung được biên soạn để luyện tập; hãy đối chiếu giáo trình và tài liệu chuyên môn trước khi dùng làm đáp án chính thức.",
        "> Trạng thái `study` nghĩa là nội dung ôn tập đồ họa máy tính, không phải trích dẫn pháp luật.",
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
                *[f"- {'ABCD'[index]}) {option}" for index, (option, _review) in enumerate(options)],
                "",
                f"**Đáp án:** {'ABCD'[correct]}",
                f"**Giải thích:** {explain(fact, option_mode, options, correct)}",
                f"**Nguồn tham khảo:** {fact.reference}",
                "",
            ])
    if number != EXPECTED_COUNT:
        raise SystemExit(f"Sinh được {number} câu; cần {EXPECTED_COUNT}")
    if difficulty_counts != EXPECTED_DIFFICULTY_COUNTS:
        raise SystemExit(f"Phân bổ độ khó không đúng: {dict(difficulty_counts)}")
    if any(type_counts[qtype] != 600 for qtype in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ dạng câu không đúng: {dict(type_counts)}")
    return "\n".join(lines)


def validate_markdown(markdown: str, facts: list[GraphicsFact] | None = None) -> dict[str, object]:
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
        module = re.search(r"^\*\*Học phần:\*\*\s*(cg[12])\s*$", block, re.M)
        topic = re.search(r"^\*\*Chủ đề:\*\*\s*(cg-\d{2})\s*$", block, re.M)
        lesson = re.search(r"^\*\*Bài:\*\*\s*(\d+)\s*$", block, re.M)
        source = re.search(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", block, re.M)
        qtype = re.search(r"^\*\*Dạng câu hỏi:\*\*\s*(.+)$", block, re.M)
        difficulty = re.search(r"^\*\*Độ khó:\*\*\s*(Dễ|Trung bình|Nâng cao)\s*$", block, re.M)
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
            raise SystemExit(f"Câu Q{index:06d} dùng chủ đề ngoài bản đồ đồ họa máy tính: {topic_id}")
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
            raise SystemExit(f"Câu Q{index:06d} có nguồn kiến thức ngoài 100 ý nền: {source_id}")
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
        raise SystemExit(f"Nhóm ý nền không đúng 100 × 30: {len(source_counts)} nhóm")
    if topic_counts != Counter({topic: 300 for topic in TOPICS}):
        raise SystemExit(f"Phân bổ câu theo chủ đề không đúng: {dict(topic_counts)}")
    if module_counts != Counter({"cg1": 1500, "cg2": 1500}):
        raise SystemExit(f"Phân bổ module không đúng: {dict(module_counts)}")
    if difficulty_counts != EXPECTED_DIFFICULTY_COUNTS:
        raise SystemExit(f"Phân bổ độ khó không đúng: {dict(difficulty_counts)}")
    if any(type_counts[qtype] != 600 for qtype in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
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
            raise SystemExit("courses/cg/ques.md đã cũ so với courses/cg/facts.tsv/generator; chạy python3 scripts/build_cg_question_bank.py")
        difficulties = report["difficulties"]
        print(
            f"OK: {report['questions']} câu · {report['anchors']} ý nền · {report['topics']} chủ đề · "
            f"Dễ {difficulties['Dễ']} · Trung bình {difficulties['Trung bình']} · Nâng cao {difficulties['Nâng cao']} · bản tái tạo khớp"
        )
        return
    report = validate_markdown(expected_markdown, facts)
    BANK_PATH.write_text(expected_markdown, encoding="utf-8")
    difficulties = report["difficulties"]
    print(
        f"Đã ghi {BANK_PATH.relative_to(ROOT)}: {report['questions']} câu, {report['anchors']} ý nền, "
        f"Dễ {difficulties['Dễ']}, Trung bình {difficulties['Trung bình']}, Nâng cao {difficulties['Nâng cao']}."
    )


if __name__ == "__main__":
    main()
