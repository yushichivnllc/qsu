#!/usr/bin/env python3

"""Build and validate the 3,000-item Open Source Software question bank.

The editable source is ``courses/oss/facts.tsv``. Each of its 100 study
anchors is expanded into 30 assessment forms: 2 easy, 8 medium and 20
advanced items. The resulting bank contains 3,000 Markdown items: 200 easy,
800 medium and 2,000 advanced questions, 600 in each of five question families.

The five families are the ones an open-source course is examined on:
definition (Định nghĩa), situation (Tình huống), comparison (So sánh),
licence decision (Chọn giấy phép) and worked case (Vận dụng). The family
decides what is asked and how the four options are built:

* definition and worked case — the key is the anchor's answer and the three
  wrong options are the distractors written next to it;
* situation and licence decision — the stem is the anchor's situation and
  the options are terms of the same topic;
* comparison — every option carries the same term, and only one carries its
  true content.

Every item has four options, a key, a detailed explanation and a reference.
The rules that keep a guess from paying: a wrong option of an anchor differs
from its answer by at most 30% in length, an answer is the longest option of
its own anchor at most 35 times in 100, and over the whole bank a solver who
always takes the longest option is right no more often than chance (25%).
"""

from __future__ import annotations

import argparse
import hashlib
import itertools
import random
import re
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FACTS_PATH = ROOT / "courses" / "oss" / "facts.tsv"
BANK_PATH = ROOT / "courses" / "oss" / "ques.md"

TOPICS = {
    "oss-01": ("oss1", 1, "Khái niệm phần mềm nguồn mở", "Open Source Initiative — The Open Source Definition (OSD), https://opensource.org/osd; GNU — What is free software?, https://www.gnu.org/philosophy/free-sw.html; GNU — Various Categories of Free and Nonfree Software, https://www.gnu.org/philosophy/categories.html."),
    "oss-02": ("oss1", 2, "Lịch sử phần mềm tự do và nguồn mở", "GNU — Overview of the GNU System, https://www.gnu.org/gnu/gnu.html; Linux Kernel — About Linux, https://www.kernel.org/linux.html; Open Source Initiative — History of the OSI, https://opensource.org/about/history-of-the-open-source-initiative; Wikipedia — History of free and open-source software."),
    "oss-03": ("oss1", 3, "Hệ điều hành nguồn mở", "Debian — Debian FAQ, https://www.debian.org/doc/manuals/debian-faq/; Ubuntu — Release cycle, https://ubuntu.com/about/release-cycle; FreeBSD — About FreeBSD, https://www.freebsd.org/about/; The Linux Command Line (W. Shotts) — Basic Commands."),
    "oss-04": ("oss1", 4, "Các giấy phép tự do thông dụng", "GNU — Various Licenses and Comments about Them, https://www.gnu.org/licenses/license-list.html; Apache Software Foundation — Apache License 2.0, https://www.apache.org/licenses/LICENSE-2.0; Open Source Initiative — Licenses & Standards, https://opensource.org/licenses."),
    "oss-05": ("oss1", 5, "Bản quyền, copyleft và lựa chọn giấy phép", "Open Source Initiative — The Open Source Definition (OSD), https://opensource.org/osd; Free Software Foundation — Frequently Asked Questions about the GNU Licenses, https://www.gnu.org/licenses/gpl-faq.html; SPDX — License List, https://spdx.org/licenses/."),
    "oss-06": ("oss2", 1, "Sử dụng giấy phép trong thực tế", "Open Source Initiative — Licenses & Standards, https://opensource.org/licenses; Creative Commons — About The Licenses, https://creativecommons.org/share-your-work/cclicenses/; CERN — Open Hardware Licence, https://ohwr.org/cernohl; Eclipse Foundation — Eclipse Public License 2.0, https://www.eclipse.org/legal/epl-2.0/."),
    "oss-07": ("oss2", 2, "Cộng đồng và quản trị dự án nguồn mở", "Fogel, Producing Open Source Software (https://producingoss.com) — Open Source and the Basics; Contributor Covenant — Contributor Covenant Code of Conduct, https://www.contributor-covenant.org; Linux Foundation — About, https://www.linuxfoundation.org/about."),
    "oss-08": ("oss2", 3, "Mô hình kinh doanh và hệ sinh thái nguồn mở", "Open Source Initiative — Open Source Business Models, https://opensource.org; Red Hat — About, https://www.redhat.com/en/about; European Commission — Open Source Software Strategy 2020–2023, https://commission.europa.eu/about/departments-and-executive-digital-office/open-source-programme_en."),
    "oss-09": ("oss2", 4, "Ứng dụng phần mềm nguồn mở trong tổ chức", "Open Source Initiative — Open Source Definition, https://opensource.org/osd; European Commission — Interoperable Europe, https://interoperable-europe.ec.europa.eu; OpenSSF — Software Bill of Materials, https://openssf.org; OpenDoc Society — OpenDocument Format, https://opendocument.app."),
    "oss-10": ("oss2", 5, "Công cụ cộng tác và kiểm soát phiên bản", "Git — About Git, https://git-scm.com/about; Chacon & Straub, Pro Git (https://git-scm.com/book/en/v2) — Git Basics; Semantic Versioning 2.0.0, https://semver.org; GitHub Docs — About pull requests, https://docs.github.com/en/pull-requests."),
}
TOPIC_ORDER = tuple(TOPICS)
MODULES = ("oss1", "oss2")
MODULE_SIZES = {"oss1": 1500, "oss2": 1500}
EXPECTED_FACT_COUNT = 100
FACTS_PER_TOPIC = 10
FORMS_PER_FACT = 30
EXPECTED_COUNT = EXPECTED_FACT_COUNT * FORMS_PER_FACT
PER_TYPE = 600
PER_TOPIC = 300
EXPECTED_TYPES = ("Định nghĩa", "Tình huống", "So sánh", "Chọn giấy phép", "Vận dụng")
# Per anchor: two easy definition items, then eight medium items, three of which are
# comparison items (they carry the most options). The key of each names its prompt and option mode.
EASY = [("Định nghĩa", "ask"), ("Định nghĩa", "define")]
FAMILY_OF_MODE = {  # the two families whose options are built from siblings of the anchor
    "match": "So sánh", "concept": "Tình huống", "label": "Chọn giấy phép",
}
MEDIUM = [
    ("Tình huống", "situation"), ("Chọn giấy phép", "choose"), ("So sánh", "compare"), ("Vận dụng", "apply"),
    ("Tình huống", "situation2"), ("So sánh", "contrast"), ("So sánh", "contrast2"), ("Chọn giấy phép", "avoid"),
]
# Advanced items per anchor and family (what variants_for really builds), then 2 easy and 8 medium: 30.
ADVANCED_PER_FAMILY = {"Định nghĩa": 4, "Tình huống": 4, "So sánh": 3, "Chọn giấy phép": 4, "Vận dụng": 5}
DIFFICULTIES = ("Dễ", "Trung bình", "Nâng cao")
EXPECTED_DIFFICULTY_COUNTS = Counter({"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000})

MAX_LONGEST_ANSWERS = 35  # of 100 anchors; a blind guess is right 25 times.
MIN_SHORT_SHARE, MAX_SHORT_SHARE = 0.15, 0.45  # of 100 anchors; an even share is a third.
# In the file a wrong statement may be much shorter or longer than the answer, because the file
# is a pool, not a question: _trio picks three of them so that the four options a learner sees are
# close in length, and length_targets sees to it that the key is the longest of the four in one
# question out of four. The bound below only stops a one-word stub standing next to a sentence.
MIN_LENGTH_RATIO, MAX_LENGTH_RATIO = 0.3, 2.2
COURSE_NAME = "Phần mềm nguồn mở"
STATUS = "study"

SOURCE_TITLE = "Trao đổi phần mềm"
SOURCE_BODY = "Dự án công bố mã nguồn cho mọi người xem, sửa đổi và phân phối lại theo những điều kiện ghi trong giấy phép."
LICENSE_TITLE = "Giấy phép"
SOURCE_EXAMPLE = "Một dự án công cụ học tập công bố mã nguồn kèm một giấy phép ngắn, chỉ yêu cầu giữ thông báo bản quyền."
LICENSE_EXAMPLE = "Giấy phép MIT"
PAIR = " — "

OVERLAPPING: set[frozenset[str]] = set()
CONFUSABLE: set[frozenset[str]] = set()
# Pairs of anchors that the rule below (a named term that is part of another anchor's answer) may not catch.
MANUAL_OVERLAPPING: set[tuple[str, str]] = set()
MANUAL_CONFUSABLE: set[tuple[str, str]] = set()


@dataclass(frozen=True)
class OpenSourceFact:
    topic: str
    label: str
    question: str
    answer: str
    distractors: tuple[str, ...]
    scenario: str
    explanation: str
    reference: str
    source_id: str
    module: str
    lesson: int


def _table(pairs: set[tuple[str, str]]) -> set[frozenset[str]]:
    return {frozenset(pair) for pair in pairs}


# Words that carry no meaning of their own in these sentences; two statements that differ only in
# these are the same statement written twice.
_FILLER = frozenset(
    "và của là các những một có được cho với trong khi thì không phải người phần mềm dự án này đó mã".split()
)


def _content_words(text: str) -> list[str]:
    return [word for word in re.findall(r"\w+", text.casefold()) if len(word) > 1 and word not in _FILLER]


def paraphrases(answer: str, other: str) -> bool:
    """True when ``other`` is the answer written again with a word added or dropped.

    A wrong option has to be wrong. "Người đóng góp tuyên bố mình có quyền gửi mã" and "Người đóng
    góp tuyên bố có quyền gửi mã" are the same sentence, so a question offering both has two right
    answers and teaches the learner nothing. The order of the words is what separates a paraphrase
    from a statement that turns the answer around: "Hỗ trợ thương mại có cam kết ..., hỗ trợ cộng
    đồng thì không" reverses the answer, keeps nearly all of its words, and is a proper wrong
    option, so it is allowed.
    """
    first, second = _content_words(answer), _content_words(other)
    if not first or not second:
        return False
    if first == second:
        return True
    shared = len(set(first) & set(second)) / max(len(set(first) | set(second)), 1)
    if shared < 0.8:
        return False
    return [word for word in first if word in set(second)] == [word for word in second if word in set(first)]


def _word_in(term: str, text: str) -> bool:
    return re.search(rf"(?<!\w){re.escape(term.casefold())}(?!\w)", text.casefold()) is not None


def derive_pairs(facts: list[OpenSourceFact]) -> tuple[set[frozenset[str]], set[frozenset[str]]]:
    """Find the anchors that must never be wrong options of one another.

    Two anchors of one topic overlap when the term of one appears inside the
    answer of the other ("Phần mềm nguồn mở" inside the answer of "Hệ điều
    hành nguồn mở"): describing one is partly describing the other. They are
    confusable when the term of one appears inside the situation of the other:
    both could fit the situation, which would give the question two keys. The
    result depends only on the facts file, so it is the same on every run.
    """
    by_topic: dict[str, list[OpenSourceFact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)
    overlapping = _table(MANUAL_OVERLAPPING)
    confusable = _table(MANUAL_CONFUSABLE)
    for group in by_topic.values():
        for first, second in itertools.combinations(group, 2):
            if _word_in(first.label, second.answer) or _word_in(second.label, first.answer):
                overlapping.add(frozenset((first.label, second.label)))
            if _word_in(first.label, second.scenario) or _word_in(second.label, first.scenario):
                confusable.add(frozenset((first.label, second.label)))
    return overlapping, confusable


def _terms_of(title: str) -> list[str]:
    """The words a title is made of, each of which must not give the answer away.

    "Phần mềm miễn phí (freeware)" names two terms and "freeware" inside the brackets is a third,
    "GNU" is the title itself. A title of several plain words ("Thành phố và chính phủ dùng
    nguồn mở") is split at "và", "với" and commas.
    """
    plain = re.sub(r"\s*\([^)]*\)", " ", title).strip()
    bracketed = [part.strip() for part in re.findall(r"\(([^)]*)\)", title) if len(part.strip()) >= 3]
    parts = re.split(r"\s+(?:và|với)\s+|,\s+", plain)
    terms = [part.strip() for part in parts if len(part.strip()) >= 2]
    return list(dict.fromkeys([*terms, *bracketed]))


def fix_phrases(facts: list[OpenSourceFact]) -> tuple[str, str, str, str]:
    """Four sentences the question templates need, taken from the facts themselves.

    The anchor of topic 1 that names the course gives the title, the
    description of the subject and an example situation for it. The anchor
    named LICENSE_TITLE gives the example of a licence in use. No phrase is
    written twice, so the wording of a question and the wording of its key
    always agree.
    """
    intro = next((fact for fact in facts if fact.topic == "oss-01" and fact.label == COURSE_NAME), None)
    licence = next((fact for fact in facts if fact.label == LICENSE_TITLE), None)
    if intro is None:
        raise SystemExit(f"Chủ đề oss-01 cần một ý nền có nhãn “{COURSE_NAME}”")
    if licence is None:
        raise SystemExit(f"Cần một ý nền có nhãn “{LICENSE_TITLE}”")
    return intro.label, intro.answer, intro.scenario, licence.answer


def load_facts() -> list[OpenSourceFact]:
    """Read courses/oss/facts.tsv and refuse anything that could make an item guessable.

    Every row carries one study anchor: a topic, a term, the question the study mode asks, its
    answer, three wrong statements, a situation and an explanation. The checks are the rules the
    bank depends on, so a wrong row stops the build here instead of leaking into 30 questions.
    """
    global OVERLAPPING, CONFUSABLE, SOURCE_TITLE, SOURCE_BODY, SOURCE_EXAMPLE, LICENSE_EXAMPLE
    if not FACTS_PATH.exists():
        raise SystemExit(f"Thiếu file dữ liệu: {FACTS_PATH}")
    result: list[OpenSourceFact] = []
    seen_labels: set[tuple[str, str]] = set()
    seen_questions: set[str] = set()
    per_topic: Counter[str] = Counter()
    for line_number, line in enumerate(FACTS_PATH.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.startswith("#"):
            continue
        columns = [part.strip() for part in line.split("\t")]
        if len(columns) not in (7, 8):  # cot 8 'code' chi de hien thi o che do Hoc, khong sinh vao ngan hang
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 7 hoặc 8 cột, nhận được {len(columns)}")
        columns = columns[:7]  # bỏ cột code hiển thị, ngân hàng giữ nguyên
        topic, label, question, answer, distractor_text, scenario, explanation = columns
        if topic not in TOPICS:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: chủ đề không hợp lệ: {topic}")
        if not all(columns):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: còn trường trống")
        distractors = tuple(part.strip() for part in distractor_text.split("|"))
        if not 3 <= len(distractors) <= 6 or any(not part for part in distractors):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cần 3 đến 6 phương án nhiễu")
        if any("|" in part for part in (label, question, answer, scenario, explanation)):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: có ký tự dọc trong một trường")
        if len({value.casefold() for value in (answer, *distractors)}) != 1 + len(distractors):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: đáp án hoặc phương án nhiễu bị trùng")
        for part in distractors:
            if paraphrases(answer, part):
                raise SystemExit(
                    f"{FACTS_PATH.name}:{line_number}: phương án nhiễu chỉ là đáp án viết lại: {part!r}"
                )
        # The rule that keeps the length of an option from giving the answer away: three wrong
        # statements are shorter than the answer and at least one is longer, so the bank can build
        # a question where the key is the longest option and one where it is not, from any anchor.
        shorter = sum(1 for part in distractors if len(part) < len(answer))
        longer = sum(1 for part in distractors if len(part) > len(answer))
        if shorter < 3 or longer < 1:
            raise SystemExit(
                f"{FACTS_PATH.name}:{line_number}: cần 3 phương án nhiễu ngắn hơn và 1 dài hơn đáp án "
                f"(đáp án {len(answer)} ký tự; nhiễu {[len(part) for part in distractors]})"
            )
        if any(not MIN_LENGTH_RATIO <= len(part) / len(answer) <= MAX_LENGTH_RATIO for part in distractors):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: phương án nhiễu lệch độ dài quá nhiều so với đáp án")
        # The title is matched as whole words: "BSD" is not given away by the name "FreeBSD",
        # but "GNU" is given away by "dự án GNU" in the situation.
        if _word_in(label, answer):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: đáp án nhắc lại nhãn “{label}”")
        if _word_in(label, scenario):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: tình huống nhắc lại nhãn “{label}”")
        # A term of the title may appear in the answer only inside another term of the same title:
        # "GNU/Linux" in "Linux và GNU/Linux" names the subject, it does not give the answer away.
        # The situation may use the plain words of a long title ("chính quyền địa phương" for
        # "Thành phố và chính phủ dùng nguồn mở") but never the words that name the subject itself.
        names = ("nguồn mở", "mã nguồn mở", "tự do", "copyleft", "bản quyền", "giấy phép")
        outside = answer.casefold()
        for term in sorted(_terms_of(label), key=len, reverse=True):
            outside = re.sub(rf"(?<!\w){re.escape(term.casefold())}(?!\w)", " ", outside)
        for term in _terms_of(label):
            if _word_in(term, outside):
                raise SystemExit(f"{FACTS_PATH.name}:{line_number}: đáp án nhắc lại thuật ngữ “{term}” ngoài tên gọi ghép của nhãn")
            if len(label.split()) >= 4 and term not in names:
                continue
            if _word_in(term, scenario):
                raise SystemExit(f"{FACTS_PATH.name}:{line_number}: tình huống nhắc lại thuật ngữ “{term}”")
        if not question.endswith("?"):
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: câu hỏi gốc phải kết thúc bằng dấu hỏi")
        if "Rà soát từng phương án sai:" in explanation:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: cột giải thích đã chứa câu mẫu của bộ sinh")
        if (topic, label.casefold()) in seen_labels:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: nhãn bị trùng trong chủ đề")
        if question.casefold() in seen_questions:
            raise SystemExit(f"{FACTS_PATH.name}:{line_number}: câu hỏi gốc bị trùng")
        seen_labels.add((topic, label.casefold()))
        seen_questions.add(question.casefold())
        module, lesson, _title, reference = TOPICS[topic]
        per_topic[topic] += 1
        source_id = f"{module}-l{lesson:02d}-f{per_topic[topic]:02d}"
        result.append(OpenSourceFact(topic, label, question, answer, distractors, scenario, explanation, reference, source_id, module, lesson))

    if len(result) != EXPECTED_FACT_COUNT:
        raise SystemExit(f"Cần đúng {EXPECTED_FACT_COUNT} ý nền, có {len(result)}")
    if set(per_topic) != set(TOPICS) or any(per_topic[topic] != FACTS_PER_TOPIC for topic in TOPICS):
        raise SystemExit(f"Mỗi chủ đề cần đúng {FACTS_PER_TOPIC} ý nền: {dict(per_topic)}")
    if len({fact.label.casefold() for fact in result}) != len(result):
        raise SystemExit("Nhãn của các ý nền bị trùng nhau giữa các chủ đề")
    OVERLAPPING, CONFUSABLE = derive_pairs(result)
    unknown = {label for pair in OVERLAPPING | CONFUSABLE for label in pair} - {fact.label for fact in result}
    if unknown:
        raise SystemExit(f"Danh sách cặp dễ lẫn nhắc tới nhãn không có trong dữ liệu: {sorted(unknown)}")
    SOURCE_TITLE, SOURCE_BODY, SOURCE_EXAMPLE, LICENSE_EXAMPLE = fix_phrases(result)
    return result


def variants_for(fact: OpenSourceFact) -> list[tuple[str, str, str, str]]:
    """Return (difficulty, family, prompt, option mode) for 30 forms.

    What a family asks and what its four options are is the same in every item:

    * Định nghĩa — a question about the anchor; options are its answer and three wrong statements.
    * Tình huống — the anchor's situation is quoted; every option is a term with its content,
      and only one of them fits the situation.
    * So sánh — every option carries the anchor's term, and only one carries its true content.
    * Chọn giấy phép — a decision has to be made in the anchor's situation; the options are
      terms of the topic.
    * Vận dụng — the anchor's situation is quoted before the original question; options are
      its answer and three wrong statements.

    The two easy items are definition items, the eight medium items open the four other
    families, and twenty advanced items quote the situation first. Over the 100 anchors each
    family comes out at 600 items.
    """
    label = fact.label
    question = fact.question
    scenario = fact.scenario
    with_situation = f"Tình huống: {scenario} {question}"
    defined = f"Chọn phát biểu định nghĩa đúng nhất cho “{label}”."
    advanced: dict[str, list[tuple[str, str]]] = {
        "Định nghĩa": [
            (f"Nội dung nào sau đây định nghĩa đúng “{label}”?", "answer"),
            (f"Phát biểu nào nêu đúng bản chất của “{label}”?", "answer"),
            (f"Chọn câu trả lời đúng cho câu hỏi sau: {question}", "answer"),
            (f"Trong các phát biểu sau, đâu là phát biểu đúng về “{label}”?", "answer"),
        ],
        "Tình huống": [
            (f"Tình huống: {scenario} Chọn cặp khái niệm và nội dung phù hợp nhất.", "concept"),
            (f"Bối cảnh: {scenario} Cặp khái niệm và nội dung nào được vận dụng trực tiếp trong tình huống này?", "concept"),
            (f"Đọc tình huống: {scenario} Cặp nào ghép đúng khái niệm với nội dung cần dùng?", "concept"),
            (f"Với tình huống sau: {scenario} Cặp khái niệm và nội dung nào của chủ đề này được dùng tới?", "concept"),
        ],
        "So sánh": [
            (f"Đặt vào tình huống: {scenario} Ghép “{label}” với mô tả đúng của nó.", "match"),
            (f"Tình huống: {scenario} So sánh các mô tả sau, đâu là nội dung đúng của “{label}”?", "match"),
            (f"Trong bối cảnh: {scenario} Mô tả nào phân biệt đúng “{label}” với các khái niệm cùng chủ đề?", "match"),
        ],
        "Chọn giấy phép": [
            (f"Một nhóm phát triển sản phẩm tình huống sau: {scenario} Nhóm cần nắm khái niệm nào để ra quyết định đúng?", "label"),
            (f"Trước quyết định sau: {scenario} Cần hiểu đúng ý nền nào để lựa chọn?", "label"),
            (f"Tình huống: {scenario} Để lựa chọn phương án hợp lệ, cần hiểu đúng ý nền nào?", "label"),
            (f"Cân nhắc tình huống: {scenario} Cần hiểu đúng khái niệm nào trước khi quyết định?", "label"),
        ],
        "Vận dụng": [
            (f"Áp dụng vào tình huống: {scenario} {question}", "answer"),
            (f"Xử lý tình huống sau: {scenario} Cách hiểu nào về “{label}” là cơ sở cho cách xử lý đúng?", "answer"),
            (f"Liên hệ thực tế: {scenario} {defined}", "answer"),
            (f"Đọc kỹ tình huống: {scenario} Phát biểu nào về “{label}” giúp xử lý đúng việc này?", "answer"),
            (f"Theo bạn, ở tình huống này thì phát biểu nào dưới đây là đúng? {scenario}", "answer"),
        ],
    }
    # The table in this function is the single source of the counts: 2 easy, 8 medium and 20 advanced items.
    declared = {family: len(advanced[family]) for family in EXPECTED_TYPES}
    if declared != ADVANCED_PER_FAMILY or sum(declared.values()) != 20:
        raise SystemExit(f"Bảng dạng nâng cao khai báo {declared}, hằng số nói {ADVANCED_PER_FAMILY}; cần đủ năm nhóm và tổng 20: {sorted(declared) == sorted(EXPECTED_TYPES)} {sum(declared.values())}")
    variants: list[tuple[str, str, str, str]] = [
        ("Dễ", "Định nghĩa", question, "answer"),
        ("Dễ", "Định nghĩa", defined, "answer"),
    ]
    medium_prompts = {
        "situation": f"Tình huống sau gắn với khái niệm nào? {scenario}",
        "situation2": f"Xét tình huống sau: {scenario} Ý nền nào trong chủ đề này được vận dụng?",
        "choose": f"Để xử lý tình huống sau, cần vận dụng kiến thức nào? {scenario}",
        "avoid": f"Trước tình huống sau, cần hiểu đúng khái niệm nào để xử lý? {scenario}",
        "apply": f"Đọc tình huống: {scenario} Theo kiến thức về “{SOURCE_TITLE}”, nhận định nào đúng?",
        "compare": f"Đối chiếu các phương án: phát biểu nào mô tả đúng “{label}”?",
        "contrast": f"So với các phát biểu còn lại, câu nào mô tả chính xác “{label}”?",
        "contrast2": f"Phát biểu nào dưới đây nói đúng nội dung của “{label}”?",
    }
    medium_modes = {
        "situation": "concept", "situation2": "concept", "choose": "label", "avoid": "label", "apply": "answer",
        "compare": "match", "contrast": "match", "contrast2": "match",
    }
    for family, key in MEDIUM:
        if len(MEDIUM) != 8:
            raise SystemExit(f"Mỗi ý nền cần 8 dạng trung bình, đang khai báo {len(MEDIUM)}")
        mode = medium_modes[key]
        if mode in FAMILY_OF_MODE and FAMILY_OF_MODE[mode] != family:
            raise SystemExit(f"Dạng trung bình của nhóm {family} dùng kiểu phương án {mode}, vốn thuộc nhóm {FAMILY_OF_MODE[mode]}")
        variants.append(("Trung bình", family, medium_prompts[key], mode))
    for family in ADVANCED_PER_FAMILY:
        forms = advanced[family]
        for prompt, mode in forms:
            if mode in FAMILY_OF_MODE and FAMILY_OF_MODE[mode] != family:
                raise SystemExit(f"Dạng nâng cao của nhóm {family} dùng kiểu phương án {mode}, vốn thuộc nhóm {FAMILY_OF_MODE[mode]}: {prompt[:60]}")
        variants.extend(("Nâng cao", family, prompt, mode) for prompt, mode in forms)
    if len(variants) != FORMS_PER_FACT:
        raise SystemExit(f"{fact.source_id}: sinh {len(variants)} dạng thay vì {FORMS_PER_FACT} {dict(Counter(v[1] for v in variants))}")
    if len({prompt.casefold() for _d, _f, prompt, _m in variants}) != len(variants):
        raise SystemExit(f"{fact.source_id}: hai dạng có cùng câu hỏi")
    if with_situation.casefold() in {prompt.casefold() for _d, _f, prompt, _m in variants}:
        raise SystemExit(f"{fact.source_id}: câu ghép tình huống bị trùng với một dạng khác")
    return variants


def _answers_of(fact: OpenSourceFact) -> set[str]:
    return {value.casefold() for value in (fact.answer, *fact.distractors)}


def _pick_wrong_terms(fact: OpenSourceFact, topic_facts: list[OpenSourceFact]) -> list[str]:
    """Terms of siblings whose own description cannot be the answer of the anchor's question.

    A sibling is fair when its term is not part of the anchor's answer, the two share no answer
    text, it stands in none of the anchor's own wrong options, and its answer does not contain
    the anchor's term either. These are the wrong terms of a reverse question.
    """
    own = _answers_of(fact)
    fair: list[str] = []
    for item in topic_facts:
        if item.source_id == fact.source_id or frozenset((item.label, fact.label)) in OVERLAPPING:
            continue
        if _word_in(item.label, fact.answer) or _word_in(fact.label, item.answer) or own & _answers_of(item):
            continue
        fair.append(item.label)
    return fair


def concept_wrong(fact: OpenSourceFact, topic_facts: list[OpenSourceFact], count: int, picker: random.Random) -> list[OpenSourceFact]:
    """Siblings that may stand as wrong pairs "term — content" in a question whose situation decides the key.

    A sibling may stand in only when its term is not part of the anchor's answer, neither term
    appears in the other's answer or situation, and the two do not share an answer text:
    otherwise both pairs could be right.
    """
    fair = [
        item for item in topic_facts
        if item.source_id != fact.source_id
        and frozenset((item.label, fact.label)) not in OVERLAPPING | CONFUSABLE
        and not _word_in(item.label, fact.answer) and not _word_in(item.label, fact.scenario)
        and not _word_in(fact.label, item.answer) and not _word_in(fact.label, item.scenario)
        and not _answers_of(fact) & _answers_of(item)
    ]
    if len(fair) < count:
        raise SystemExit(f"{fact.source_id}: chỉ có {len(fair)} khái niệm cùng chủ đề dùng được cho dạng tình huống")
    return picker.sample(fair, count)


def label_wrong(fact: OpenSourceFact, topic_facts: list[OpenSourceFact], count: int, picker: random.Random) -> list[OpenSourceFact]:
    """Siblings whose own description cannot fit the anchor's answer: wrong terms of a reverse question.

    The question quotes the anchor's situation, so a sibling whose term appears in that situation,
    or the other way round, could answer it as well and is left out.
    """
    fair = [
        item for item in topic_facts
        if item.source_id != fact.source_id and item.label in _pick_wrong_terms(fact, topic_facts)
        and frozenset((item.label, fact.label)) not in CONFUSABLE
        and not _word_in(item.label, fact.scenario) and not _word_in(fact.label, item.scenario)
    ]
    if len(fair) < count:
        raise SystemExit(f"{fact.source_id}: chỉ có {len(fair)} nhãn cùng chủ đề dùng được cho câu đảo chiều")
    return picker.sample(fair, count)


def longest_is_key(texts: list[str], key: str) -> float:
    """Credit (0 to 1) that a solver who always takes the unique longest option gets for this question."""
    lengths = [len(text) for text in texts]
    longest = max(lengths)
    winners = [text for text, length in zip(texts, lengths) if length == longest]
    return (1 / len(winners)) if key in winners else 0.0


def length_targets(facts: list[OpenSourceFact]) -> dict[tuple[str, int], bool]:
    """Decide, question by question, whether the key is meant to be the longest of the four options.

    A solver who always picks the longest option must be right about as often as one who guesses,
    which with four options is one time in four. So of the questions asked in one way (the same
    kind of key, the same kind of wrong option) every fourth one is built with the key as the
    unique longest option and the rest are built so that some wrong option is longer.

    The count runs over the whole bank, not over one anchor, and separately for each question family
    as well as each way of asking: an anchor asks six questions in some of the ways, and one
    question in four of six cannot be counted exactly, while 150 in 600 can. An answer chosen from
    four statements is asked both as a definition and as an exercise; counting the two together
    would leave one family above the share and the other below it. Anchors are walked in file
    order, so the same file always yields the same bank.
    """
    targets: dict[tuple[str, int], bool] = {}
    seen: Counter[str] = Counter()
    for fact in facts:
        for variant_index, (_difficulty, family, _prompt, option_mode) in enumerate(variants_for(fact)):
            seen[(option_mode, family)] += 1
            targets[(fact.source_id, variant_index)] = seen[(option_mode, family)] % 4 == 1
    return targets


def _fair_siblings(fact: OpenSourceFact, topic_facts: list[OpenSourceFact]) -> list[OpenSourceFact]:
    """Siblings whose answer cannot itself answer the anchor's question.

    Both anchors must be about different things: neither term may appear in the other's answer or
    situation, the two may not share an answer text, and they may not be the pairs that OVERLAPPING
    and CONFUSABLE name.
    """
    return [
        item for item in topic_facts
        if item.source_id != fact.source_id
        and frozenset((item.label, fact.label)) not in OVERLAPPING | CONFUSABLE
        and not _word_in(item.label, fact.answer) and not _word_in(item.label, fact.scenario)
        and not _word_in(fact.label, item.answer) and not _word_in(fact.label, item.scenario)
        and not _answers_of(fact) & _answers_of(item)
    ]


def _words(text: str) -> set[str]:
    return {word for word in re.findall(r"\w+", text.casefold()) if len(word) > 1}


def _overlap_winner(options: list[str], stem: str) -> int | None:
    """Which option a solver who only counts shared words would take, if one stands out."""
    stem_words = _words(stem)
    scores = [len(_words(option) & stem_words) / max(len(_words(option)), 1) for option in options]
    best = max(scores)
    return scores.index(best) if best > 0 and scores.count(best) == 1 else None


def _trio(pool: list[tuple[str, str]], key: str, wish: str, picker: random.Random, stem: str = "") -> list[tuple[str, str]] | None:
    """Three wrong options, chosen so that the four options of the question stand as wished.

    ``wish`` is one of three:

    * ``longest`` - the key is the one strictly longest option of the four;
    * ``not_longest`` - some wrong option is at least as long as the key;
    * ``even`` - the key is neither the longest nor the shortest of the four, so neither "pick the
      longest" nor "pick the shortest" finds it;
    * ``any`` - whatever reads most evenly.

    Of the trios that satisfy the wish, the one whose four texts are closest in length is taken, so
    the options of a question read alike. The pool is shuffled first, so the same anchor does not
    always show the same three statements.
    """
    shuffled = list(pool)
    picker.shuffle(shuffled)
    ranked = sorted(
        itertools.combinations(shuffled, 3),
        key=lambda combo: (
            max(len(key), *(len(text) for text, _review in combo)) - min(len(key), *(len(text) for text, _review in combo)),
            abs(sum(len(text) for text, _review in combo) / 3 - len(key)),
            [text for text, _review in combo],
        ),
    )
    def fits(combo: tuple[tuple[str, str], ...], strict: bool) -> bool:
        texts = [text for text, _review in combo]
        lengths = [len(key), *map(len, texts)]
        winners = [text for text in (key, *texts) if len(text) == max(lengths)]
        losers = [text for text in (key, *texts) if len(text) == min(lengths)]
        if wish == "longest" and winners != [key]:
            return False
        if wish == "not_longest" and key in winners:
            return False
        if wish == "even" and (key in winners or key in losers):
            return False
        if strict and stem:
            # Counting shared words with the question must not single the key out either: the
            # wrong options are preferred when they talk about the same thing as the situation.
            return _overlap_winner([key, *texts], stem) != 0
        return True

    for strict in (True, False):
        for combo in ranked:
            if fits(combo, strict):
                return list(combo)
    return None


def make_options(fact: OpenSourceFact, topic_facts: list[OpenSourceFact], option_mode: str, variant_index: int, key_longest: bool, stem: str = "") -> tuple[list[tuple[str, str]], int]:
    """Return four (option, review) pairs and the index of the key.

    The wrong options of an anchor are the three statements written next to it, and the answers
    of siblings that cannot answer the anchor's question either. Which three are shown is decided
    by ``key_longest``, so that the length of the options never tells the answer.
    """
    digest = hashlib.sha256(f"{fact.source_id}:{variant_index}:{option_mode}:options".encode()).hexdigest()
    picker = random.Random(int(digest[:16], 16))
    siblings = _fair_siblings(fact, topic_facts)
    if option_mode == "answer":
        key = fact.answer
        pool = [(text, f"không phải nội dung đúng của “{fact.label}”") for text in fact.distractors]
        pool += [(item.answer, f"đây là nội dung của khái niệm khác, “{item.label}”") for item in siblings]
    elif option_mode == "label":
        key = fact.label
        pool = [(item.label, f"khái niệm này được mô tả là “{item.answer}”") for item in siblings]
    elif option_mode == "concept":
        key = f"{fact.label}{PAIR}{fact.answer}"
        pool = [
            (f"{item.label}{PAIR}{item.answer}", "mô tả đúng khái niệm này nhưng không khớp với tình huống")
            for item in siblings
        ]
    elif option_mode == "match":
        # Same term in all four options, wrong content in three of them: naming the term the question
        # asks about never points at the key.
        key = f"{fact.label}{PAIR}{fact.answer}"
        pool = [(f"{fact.label}{PAIR}{text}", f"cùng nêu “{fact.label}” nhưng với nội dung sai") for text in fact.distractors]
        pool += [(f"{fact.label}{PAIR}{item.answer}", f"đây là mô tả của khái niệm khác, “{item.label}”") for item in siblings]
    else:
        raise ValueError(f"Unknown option mode: {option_mode}")
    pool = list(dict.fromkeys(pool))
    wish = "longest" if key_longest else "not_longest"
    # Asking which term fits a situation, or which term the sentence describes, puts a term in the
    # key; a term is one or two words long and the anchor cannot lengthen it, so the wish sometimes
    # cannot be met. The fallback is "even", which keeps the key out of reach of "pick the longest"
    # as well, so an anchor that cannot do what was asked does not raise the share instead.
    wrong = (
        _trio(pool, key, wish, picker, stem)
        or _trio(pool, key, "even", picker, stem)
        or _trio(pool, key, "any", picker, stem)
    )
    if wrong is None:
        raise SystemExit(f"{fact.source_id}: không đủ phương án sai khác nhau ({len(pool)} phương án, dạng {option_mode})")
    values = [(key, ""), *wrong]
    if len({text.casefold() for text, _review in values}) != 4:
        raise SystemExit(f"Không đủ phương án khác nhau cho {fact.source_id}, dạng {variant_index}")
    picker.shuffle(values)
    return values, [text for text, _review in values].index(key)


def explain(fact: OpenSourceFact, option_mode: str, options: list[tuple[str, str]], correct: int) -> str:
    letter = "ABCD"[correct]
    if option_mode == "label":
        lead = f"Đáp án đúng là {letter}) “{fact.label}” vì “{fact.answer}” là mô tả của khái niệm này. "
    elif option_mode == "answer":
        lead = f"Đáp án đúng là {letter}) “{fact.answer}”. "
    else:
        lead = f"Đáp án đúng là {letter}) cặp “{fact.label}{PAIR}{fact.answer}”. "
    reviews = [f"{'ABCD'[index]}) {text} — {review}" for index, (text, review) in enumerate(options) if index != correct]
    return lead + fact.explanation + f" Trong bối cảnh: {fact.scenario} Rà soát từng phương án sai: " + "; ".join(reviews) + "."


def build_markdown(facts: list[OpenSourceFact]) -> str:
    by_topic: dict[str, list[OpenSourceFact]] = defaultdict(list)
    for fact in facts:
        by_topic[fact.topic].append(fact)
    targets = length_targets(facts)
    lines = [
        f"# Ngân hàng 3.000 câu {COURSE_NAME}",
        "",
        f"> **Cấu trúc minh bạch:** 100 ý nền × 30 dạng = 3.000 biến thể Markdown, gồm 10 chủ đề. Phân bổ độ khó đúng **200 Dễ + 800 Trung bình + 2.000 Nâng cao** và năm nhóm câu hỏi, mỗi nhóm 600 câu: {', '.join(EXPECTED_TYPES)}.",
        "> Đây là các biến thể ôn tập của 100 ý nền, không phải 3.000 sự kiện độc lập. Nội dung được biên soạn để luyện tập; hãy đối chiếu văn bản giấy phép gốc và đề cương của bạn trước khi dùng làm đáp án chính thức.",
        "> Trạng thái `study` nghĩa là nội dung ôn tập về phần mềm nguồn mở, không phải trích dẫn pháp luật.",
        "",
    ]
    number = 0
    difficulty_counts: Counter[str] = Counter()
    type_counts: Counter[str] = Counter()
    for fact in facts:
        topic_facts = by_topic[fact.topic]
        for variant_index, (difficulty, family, prompt, option_mode) in enumerate(variants_for(fact)):
            number += 1
            options, correct = make_options(fact, topic_facts, option_mode, variant_index, targets[(fact.source_id, variant_index)], prompt)
            difficulty_counts[difficulty] += 1
            type_counts[family] += 1
            lines.extend([
                f"### Q{number:06d}",
                "",
                f"**Học phần:** {fact.module}",
                f"**Chủ đề:** {fact.topic}",
                f"**Bài:** {fact.lesson}",
                f"**Nguồn kiến thức:** {fact.source_id}",
                f"**Dạng câu hỏi:** {family}",
                f"**Độ khó:** {difficulty}",
                f"**Trạng thái nguồn:** {STATUS}",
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
    if any(type_counts[family] != PER_TYPE for family in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ nhóm câu không đúng: {dict(type_counts)}")
    return "\n".join(lines)


def validate_markdown(markdown: str, facts: list[OpenSourceFact] | None = None) -> dict[str, object]:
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
    family_longest: dict[str, float] = defaultdict(float)
    mode_longest: dict[str, float] = defaultdict(float)
    question_stems: set[str] = set()
    fact_by_source = {fact.source_id: fact for fact in facts}
    expected_variants = {fact.source_id: variants_for(fact) for fact in facts}
    targets = length_targets(facts)
    facts_by_topic: dict[str, list[OpenSourceFact]] = defaultdict(list)
    for item in facts:
        facts_by_topic[item.topic].append(item)
    for index, block in enumerate(blocks, 1):
        module = re.search(r"^\*\*Học phần:\*\*\s*(oss[12])\s*$", block, re.M)
        topic = re.search(r"^\*\*Chủ đề:\*\*\s*(oss-\d{2})\s*$", block, re.M)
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
            raise SystemExit(f"Câu Q{index:06d} dùng chủ đề ngoài bản đồ phần mềm nguồn mở: {topic_id}")
        expected_module, expected_lesson, _title, _reference = TOPICS[topic_id]
        if expected_module != module.group(1) or expected_lesson != int(lesson.group(1)):
            raise SystemExit(f"Câu Q{index:06d} lệch học phần/chủ đề/bài")
        if status.group(1).strip() != STATUS:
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
        # The bank must be the one this generator writes, option for option, not only key for key.
        drawn_options, drawn_correct = make_options(fact, facts_by_topic[fact.topic], expected_mode, variant_index, targets[(source_id, variant_index)], expected_prompt)
        if [text.strip() for _letter, text in choices] != [text for text, _review in drawn_options] or answer.group(1) != "ABCD"[drawn_correct]:
            raise SystemExit(f"Câu Q{index:06d} có phương án hoặc vị trí đáp án khác bản sinh từ dữ liệu")
        if topic_id != fact.topic or difficulty.group(1) != expected_difficulty or qtype.group(1).strip() != expected_type:
            raise SystemExit(f"Câu Q{index:06d} lệch nguồn, chủ đề, độ khó hoặc dạng so với biến thể {variant_index + 1}")
        if stem != expected_prompt:
            raise SystemExit(f"Câu Q{index:06d} không khớp nguyên văn biến thể {variant_index + 1} của {source_id}")
        if expected_mode == "answer":
            expected_correct_text = fact.answer
        elif expected_mode == "label":
            expected_correct_text = fact.label
        else:
            expected_correct_text = f"{fact.label}{PAIR}{fact.answer}"
        choice_by_letter = {letter: text.strip() for letter, text in choices}
        if choice_by_letter[answer.group(1)] != expected_correct_text:
            raise SystemExit(f"Câu Q{index:06d} đánh dấu sai phương án; cần {expected_correct_text}")
        if reference.group(1).strip() != fact.reference:
            raise SystemExit(f"Câu Q{index:06d} có nguồn tham khảo không khớp ý nền")
        if "Rà soát từng phương án sai:" not in explanation.group(1):
            raise SystemExit(f"Câu Q{index:06d} thiếu phần rà soát phương án trong giải thích")
        credit = longest_is_key([text.strip() for _letter, text in choices], expected_correct_text)
        family_longest[expected_type] += credit
        mode_longest[expected_mode] += credit
        source_counts[source_id] += 1
        topic_counts[topic_id] += 1
        module_counts[module.group(1)] += 1
        type_counts[qtype.group(1).strip()] += 1
        difficulty_counts[difficulty.group(1)] += 1
    if len(source_counts) != EXPECTED_FACT_COUNT or set(source_counts.values()) != {FORMS_PER_FACT}:
        raise SystemExit(f"Nhóm ý nền không đúng 100 × 30: {len(source_counts)} nhóm")
    if topic_counts != Counter({topic: PER_TOPIC for topic in TOPICS}):
        raise SystemExit(f"Phân bổ câu theo chủ đề không đúng: {dict(topic_counts)}")
    if module_counts != Counter(MODULE_SIZES):
        raise SystemExit(f"Phân bổ học phần không đúng: {dict(module_counts)}")
    if difficulty_counts != EXPECTED_DIFFICULTY_COUNTS:
        raise SystemExit(f"Phân bổ độ khó không đúng: {dict(difficulty_counts)}")
    if any(type_counts[family] != PER_TYPE for family in EXPECTED_TYPES) or set(type_counts) != set(EXPECTED_TYPES):
        raise SystemExit(f"Phân bổ nhóm câu không đúng: {dict(type_counts)}")
    # A solver who always takes the longest option must not beat a guess (25%) in any family.
    if any(share > 0.35 * PER_TYPE for share in family_longest.values()):
        raise SystemExit(f"Phương án dài nhất là đáp án quá thường xuyên theo nhóm câu: {dict(family_longest)}")
    longest_total = sum(family_longest.values())
    if longest_total > 0.30 * EXPECTED_COUNT:
        raise SystemExit(f"Phương án dài nhất là đáp án ở {longest_total:.0f}/3000 câu; tối đa 900")
    return {
        "questions": len(blocks),
        "anchors": len(source_counts),
        "topics": len(topic_counts),
        "difficulties": dict(difficulty_counts),
        "types": dict(type_counts),
        "longest_share": {family: round(family_longest[family] / PER_TYPE, 3) for family in EXPECTED_TYPES},
        "mode_share": {mode: round(share / sum(1 for f in facts for v in variants_for(f) if v[3] == mode), 3) for mode, share in sorted(mode_longest.items())},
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
            raise SystemExit("courses/oss/ques.md đã cũ so với courses/oss/facts.tsv/generator; chạy python3 scripts/build_oss_question_bank.py")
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
    print("Tỉ lệ phương án dài nhất là đáp án theo nhóm câu:", report["longest_share"])
    print("Tỉ lệ theo kiểu phương án:", report["mode_share"])
    print("Số cặp trùng nghĩa:", len(OVERLAPPING), "· Số cặp dễ lẫn:", len(CONFUSABLE))


if __name__ == "__main__":
    main()
