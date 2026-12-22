#!/usr/bin/env python3
"""Build and validate the traceable Markdown question bank.

The source of truth is ``courses/gdqp/facts.tsv``. Each of its 476 study anchors
(HP I: 180; HP II: 296) is expanded into 20 assessment forms, producing 9,520
Markdown items. The bank is deliberately transparent that these are variants of
study anchors, not 9,520 independent facts.

HP I follows the MOET *draft* published for consultation in November 2026
(10 topics/48 hours); it is not an effective replacement for the currently
assigned syllabus. HP II follows the 7 lessons/30 periods of Circular
05/2020/TT-BGDDT, with one anchor per line of the study outline transcribed in
``docs/sources/gdqp-hp2-de-cuong.md``.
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
TT05_URL = "https://gdqpantt.udn.vn/chuong-trinh-dao-tao-giao-duc-quoc-phong-an-ninh/"
HP2_OUTLINE_URL = "https://github.com/yushichivnllc/qsu/blob/main/docs/sources/gdqp-hp2-de-cuong.md"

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
    "hp2-01": ("hp2", 1, "Phòng, chống chiến lược “diễn biến hòa bình”, bạo loạn lật đổ của các thế lực thù địch đối với cách mạng Việt Nam", 4),
    "hp2-02": ("hp2", 2, "Một số nội dung cơ bản về dân tộc, tôn giáo, đấu tranh phòng chống các thế lực thù địch lợi dụng vấn đề dân tộc, tôn giáo chống phá cách mạng Việt Nam", 6),
    "hp2-03": ("hp2", 3, "Phòng, chống vi phạm pháp luật về bảo vệ môi trường", 4),
    "hp2-04": ("hp2", 4, "Phòng, chống vi phạm pháp luật về bảo đảm trật tự an toàn giao thông", 4),
    "hp2-05": ("hp2", 5, "Phòng, chống một số loại tội phạm xâm hại danh dự, nhân phẩm của người khác", 4),
    "hp2-06": ("hp2", 6, "An toàn thông tin và phòng, chống vi phạm pháp luật trên không gian mạng", 4),
    "hp2-07": ("hp2", 7, "An ninh phi truyền thống và các mối đe dọa an ninh phi truyền thống ở Việt Nam", 4),
}
TOPIC_ORDER = tuple(TOPICS)
MODULE_FACT_COUNTS = {"hp1": 180, "hp2": 296}
EXPECTED_FACT_COUNT = sum(MODULE_FACT_COUNTS.values())
QUESTION_FORMS_PER_FACT = 20
EXPECTED_COUNT = EXPECTED_FACT_COUNT * QUESTION_FORMS_PER_FACT
EXPECTED_TYPES = ("Ghi nhớ", "Nhận diện", "Đảo chiều", "Liên hệ", "Ghép nối")
EXPECTED_TYPE_COUNT = EXPECTED_COUNT // len(EXPECTED_TYPES)
# Rows whose answer could also fit the other row's question are never offered as each other's distractors.
CONFUSABLE_LABELS = (
    ("Mục tiêu của “diễn biến hòa bình” đối với Việt Nam", "Thực chất của “đa nguyên, đa đảng đối lập”"),
    ("Lĩnh vực được dùng làm mũi nhọn chống phá", "Phân vai các lĩnh vực trong chống phá"),
    ("Lĩnh vực chống phá được đặt lên hàng đầu", "Phân vai các lĩnh vực trong chống phá"),
    ("Những vấn đề bị dùng làm “ngòi nổ”", "Phân vai các lĩnh vực trong chống phá"),
    ("Nhiệm vụ phòng, chống bạo loạn lật đổ", "Nội dung hàng đầu khi xây dựng ý thức bảo vệ Tổ quốc"),
    ("Nhiệm vụ phòng, chống bạo loạn lật đổ", "Nguyên tắc xử trí khi bạo loạn xảy ra"),
    ("Cách thế lực thù địch muốn dùng tôn giáo", "Mục đích của truyền đạo trái phép"),
    ("Luận điệu xuyên tạc chính sách dân tộc, tôn giáo", "Mục đích tạo điểm nóng dân tộc, tôn giáo"),
    ("Chủ thể bảo vệ môi trường theo Luật năm 2020", "Trách nhiệm phòng ngừa tội phạm về môi trường"),
    ("Hạn chế hiện nay trong bảo đảm giao thông", "Yếu kém trong quản lý nhà nước về giao thông"),
    ("Hạn chế hiện nay trong bảo đảm giao thông", "Lái xe khi có cồn, dùng điện thoại thuộc nguyên nhân nào"),
    ("Hạn chế hiện nay trong bảo đảm giao thông", "Hạn chế của tuyên truyền pháp luật giao thông"),
    ("Thủ đoạn phổ biến của tội phạm mua bán người hiện nay", "Hành vi xâm hại lợi dụng không gian mạng"),
    ("Lĩnh vực quản lý còn sơ hở tạo điều kiện phạm tội", "Ngành nghề kinh doanh dễ bị lợi dụng cần quản chặt"),
    ("Nhiệm vụ phải gắn kết với bảo vệ an ninh mạng", "Yêu cầu kép của các nguyên tắc bảo vệ an ninh mạng"),
    ("Biện pháp khắc phục đối với người tung tin sai", "Trách nhiệm được tăng cường của doanh nghiệp dịch vụ mạng"),
    ("Cách xử lý cuộc gọi giả danh Công an đòi chuyển tiền", "Yêu cầu kiểm chứng để phòng lừa đảo trực tuyến"),
    ("Biện pháp kỹ thuật bảo vệ thông tin cá nhân", "Cách tránh mã độc từ liên kết và ứng dụng lạ"),
    ("Quan hệ giữa an ninh phi truyền thống và an ninh quốc gia", "Điểm tương đồng của an ninh truyền thống và phi truyền thống"),
    ("Quan hệ giữa an ninh phi truyền thống và an ninh quốc gia", "Vị trí an ninh phi truyền thống theo Đảng, Nhà nước"),
    ("Thành tố cấu thành an ninh phi truyền thống", "Ví dụ các mối đe dọa an ninh phi truyền thống"),
    ("Nguồn gốc của các nguy cơ an ninh phi truyền thống", "Nguyên nhân làm gia tăng nguy cơ phi truyền thống"),
    ("Dạng thức tồn tại của các nguy cơ phi truyền thống", "Dạng của nguy cơ ô nhiễm môi trường, dịch bệnh"),
    ("Quy mô tác động của nguy cơ an ninh phi truyền thống", "Tính chất của an ninh phi truyền thống"),
    ("Điểm khác về hậu quả so với an ninh truyền thống", "Hậu quả nếu giải quyết không tốt"),
    ("Sự tương tác giữa các nguy cơ đe dọa an ninh", "Mối quan hệ giữa hai loại hình an ninh"),
    ("Mối quan hệ giữa hai loại hình an ninh", "Vị trí an ninh phi truyền thống theo Đảng, Nhà nước"),
    ("Hậu quả nếu giải quyết không tốt", "Cách nguy cơ phi truyền thống dẫn tới chiến tranh"),
    ("Ví dụ các mối đe dọa an ninh phi truyền thống", "Tội phạm xuyên quốc gia chủ yếu hoạt động ở Việt Nam"),
)
CONFUSABLE = {frozenset(pair) for pair in CONFUSABLE_LABELS}
STATUS_LABELS = {
    "draft": "Dự thảo — chỉ dùng cho khung nội dung/thời lượng, chưa phải quy định hiệu lực",
    "law": "Đã đối chiếu nguồn pháp luật được dẫn; cần kiểm tra bản hợp nhất trước khi xuất bản",
    "review": "Cần giảng viên/đề cương cơ sở xác nhận nội dung học thuật",
    "practice": "Hướng dẫn thực hành chung; không phải trích dẫn điều khoản pháp luật",
    "syllabus": "Theo đề cương ôn tập Học phần II; chưa đối chiếu độc lập với văn bản gốc",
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


def load_facts() -> list[Fact]:
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file nguồn: {FACTS_PATH}")
    result: list[Fact] = []
    per_topic: Counter[str] = Counter()
    for line_number, raw in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        columns = raw.split("\t")
        if len(columns) != 7:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 7 cột, nhận được {len(columns)}")
        topic, label, answer, explanation, scenario, reference, status = [part.strip() for part in columns]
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
    unknown = {label for pair in CONFUSABLE_LABELS for label in pair} - {fact.label for fact in result}
    if unknown:
        raise SystemExit(f"CONFUSABLE_LABELS không còn khớp facts.tsv: {sorted(unknown)}")
    module_counts = Counter(fact.topic.split("-")[0] for fact in result)
    if module_counts != Counter(MODULE_FACT_COUNTS):
        raise SystemExit(f"Phân bổ ý nền theo học phần không đúng: {dict(module_counts)}")
    return result


def stable_siblings(facts: list[Fact], current: Fact, salt: int, field: str) -> list[Fact]:
    """Pick three deterministic, same-topic alternatives distinct from the key."""
    candidates = [
        fact for fact in facts
        if fact.source_id != current.source_id and frozenset((current.label, fact.label)) not in CONFUSABLE
    ]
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


def quoted(text: str) -> str:
    """Quote a label or answer, turning quotes already inside it into single quotes."""
    return "“" + text.replace("“", "‘").replace("”", "’") + "”"


def cited(text: str) -> str:
    """Quote an answer inside a sentence, without its own full stop (no “….”.)."""
    return quoted(text.removesuffix("."))


def variants_for(fact: Fact) -> list[tuple[str, str, str]]:
    """Each tuple is (question type, prompt, option mode).

    Application items use full label–answer pairs as options. This avoids the
    common failure where several true but unrelated principles could all fit a
    broad scenario. The exact pair must match the scenario's studied anchor.
    """
    label = quoted(fact.label)
    answer = cited(fact.answer)
    scenario = fact.scenario
    direct = [
        ("Ghi nhớ", f"Nội dung ôn tập về {label}: nhận định nào đúng?", "answer"),
        ("Ghi nhớ", f"Chọn mô tả chính xác nhất cho ý nền {label}.", "answer"),
        ("Ghi nhớ", f"Đâu là nội dung cần nhớ về {label}?", "answer"),
        ("Ghi nhớ", f"Phát biểu nào phản ánh đúng {label}?", "answer"),
    ]
    recognition = [
        ("Nhận diện", f"Nhận định nào khớp với đề mục {label}?", "answer"),
        ("Nhận diện", f"Bạn đang ôn thẻ {label}. Mặt sau ghi nội dung nào?", "answer"),
        ("Nhận diện", f"Phát biểu nào không làm sai lệch kiến thức về {label}?", "answer"),
        ("Nhận diện", f"Ý nào thể hiện đúng trọng tâm của {label}?", "answer"),
    ]
    reverse = [
        ("Đảo chiều", f"Mô tả {answer} tương ứng với ý nền nào?", "label"),
        ("Đảo chiều", f"Đọc nhận định: {answer}. Ý nền nào đang được nhắc đến?", "label"),
        ("Đảo chiều", f"Nếu đề bài nêu {answer}, bạn chọn tên ý nền nào?", "label"),
        ("Đảo chiều", f"Chọn nhãn kiến thức khớp với mô tả: {answer}.", "label"),
    ]
    application = [
        ("Liên hệ", f"{scenario} Ghép nguyên tắc nào phù hợp nhất với tình huống?", "pair"),
        ("Liên hệ", f"Trong trường hợp sau, đâu là cặp ý nền và nguyên tắc liên quan nhất? {scenario}", "pair"),
        ("Liên hệ", f"{scenario} Từ nội dung đã học, lựa chọn nào giải thích sát nhất?", "pair"),
        ("Liên hệ", f"Khi liên hệ bài học với thực tiễn: {scenario} Nhận định nào phù hợp?", "pair"),
    ]
    matching = [
        ("Ghép nối", f"Đề mục {label} được ghép đúng với mô tả nào?", "pair"),
        ("Ghép nối", f"Trong bảng ghi nhớ, nội dung nào cần nối với {label}?", "pair"),
        ("Ghép nối", f"Chọn cặp ghép đúng cho kiến thức {label}.", "pair"),
        ("Ghép nối", f"Bạn đang tạo thẻ học {label}. Mặt sau nào khớp nhất?", "pair"),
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
        return f"Mô tả này gắn với ý nền {quoted(fact.label)}. {fact.explanation}"
    if question_type == "Liên hệ":
        return f"Tình huống liên hệ đến cặp {cited(f'{fact.label} — {fact.answer}')}. {fact.explanation}"
    if question_type == "Ghép nối":
        return f"{quoted(fact.label)} được ghép với mô tả {cited(fact.answer)}. {fact.explanation}"
    return fact.explanation


def build_markdown(facts: list[Fact]) -> str:
    by_topic: dict[str, list[Fact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)

    def vi(number: int) -> str:
        return f"{number:,}".replace(",", ".")

    hp1, hp2 = MODULE_FACT_COUNTS["hp1"], MODULE_FACT_COUNTS["hp2"]
    lines = [
        f"# Ngân hàng {vi(EXPECTED_COUNT)} câu hỏi Giáo dục quốc phòng và an ninh — HP I theo dự thảo 2026, HP II theo đề cương ôn tập",
        "",
        "> **CẢNH BÁO NGUỒN QUAN TRỌNG:** Học phần I (10 chủ đề/48 giờ) theo **dự thảo** Thông tư của Bộ GDĐT lấy ý kiến tháng 11/2026, chưa phải văn bản đang có hiệu lực. Học phần II (7 bài/30 tiết theo Thông tư 05/2020/TT-BGDĐT) chép theo đề cương ôn tập; đề cương có thể còn dẫn văn bản đã được thay thế hoặc có lỗi in. Phải đối chiếu văn bản đang áp dụng và đề cương của cơ sở đào tạo trước khi dùng làm đáp án chính thức.",
        f"> Nguồn khung HP I: [Bộ GDĐT — PDF dự thảo, Điều 8]({DRAFT_URL}); [bản thuyết minh dự thảo]({DRAFT_EXPLANATION_URL}).",
        f"> Nguồn HP II: [khung Thông tư 05/2020/TT-BGDĐT]({TT05_URL}); [bản chép đề cương ôn tập]({HP2_OUTLINE_URL}).",
        f"> Cấu trúc minh bạch: {EXPECTED_FACT_COUNT} ý nền × {QUESTION_FORMS_PER_FACT} cách hỏi = {vi(EXPECTED_COUNT)} biến thể Markdown, gồm 17 chủ đề (HP I: 10 chủ đề, {hp1} ý nền; HP II: 7 bài, {hp2} ý nền). Đây không phải {vi(EXPECTED_COUNT)} sự kiện độc lập. Mỗi biến thể có đáp án, giải thích và nguồn.",
        "> Trạng thái nguồn: `draft` là khung dự thảo; `law` đã đối chiếu nguồn pháp luật được dẫn; `review` cần giảng viên/đề cương xác nhận; `practice` là hướng dẫn thực hành chung; `syllabus` là ý theo đề cương ôn tập HP II, chưa đối chiếu độc lập với văn bản gốc. Validator kiểm tra cấu trúc, không thay thế rà soát học thuật.",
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
    if any(type_counts[type_name] != EXPECTED_TYPE_COUNT for type_name in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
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
        raise SystemExit(f"Nhóm ý nền không đúng {EXPECTED_FACT_COUNT} × {QUESTION_FORMS_PER_FACT}: {len(source_counts)} nhóm")
    if len(type_counts) != len(EXPECTED_TYPES) or set(type_counts.values()) != {EXPECTED_TYPE_COUNT}:
        raise SystemExit(f"Dạng câu hỏi phân bổ không đúng: {dict(type_counts)}")
    expected_topic_counts = Counter({fact.topic: 0 for fact in facts})
    for fact in facts:
        expected_topic_counts[fact.topic] += QUESTION_FORMS_PER_FACT
    if topic_counts != expected_topic_counts:
        raise SystemExit(f"Phân bổ câu theo chủ đề không khớp facts.tsv: {dict(topic_counts)}")
    expected_module_counts = Counter({module: count * QUESTION_FORMS_PER_FACT for module, count in MODULE_FACT_COUNTS.items()})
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
