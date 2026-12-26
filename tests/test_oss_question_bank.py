import re
import subprocess
import sys
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_oss_question_bank as bank  # noqa: E402

LETTER = "ABCD"


class OpenSourceQuestionBankTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.facts = bank.load_facts()
        cls.markdown = bank.build_markdown(cls.facts)
        cls.blocks = re.split(r"^### Q\d{6}\s*$", cls.markdown, flags=re.M)[1:]

    def parsed_questions(self):
        for block in self.blocks:
            field = lambda name: re.search(rf"^\*\*{name}:\*\*\s*(.+)$", block, re.M).group(1).strip()
            options = re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)
            yield (
                field("Nguồn kiến thức"),
                field("Dạng câu hỏi"),
                field("Câu hỏi"),
                options,
                LETTER.index(field("Đáp án")),
            )

    def test_source_map_and_exact_count_model(self):
        self.assertEqual(len(self.facts), 100)
        self.assertEqual(set(bank.TOPICS), {f"oss-{n:02d}" for n in range(1, 11)})
        self.assertEqual(Counter(f.topic for f in self.facts), Counter({topic: 10 for topic in bank.TOPICS}))
        self.assertEqual({f.module for f in self.facts}, {"oss1", "oss2"})
        self.assertEqual(Counter(f.module for f in self.facts), Counter({"oss1": 50, "oss2": 50}))
        self.assertEqual(bank.EXPECTED_COUNT, 3000)
        self.assertEqual(bank.EXPECTED_DIFFICULTY_COUNTS, Counter({"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000}))
        self.assertEqual(bank.EXPECTED_TYPES, ("Định nghĩa", "Tình huống", "So sánh", "Chọn giấy phép", "Vận dụng"))

    def test_generated_markdown_passes_validator(self):
        report = bank.validate_markdown(self.markdown, self.facts)
        self.assertEqual(report["questions"], 3000)
        self.assertEqual(report["anchors"], 100)
        self.assertEqual(report["topics"], 10)
        self.assertEqual(report["difficulties"], {"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000})
        self.assertEqual(report["types"], {kind: 600 for kind in bank.EXPECTED_TYPES})

    def test_every_anchor_has_thirty_forms_and_detailed_explanations(self):
        groups = Counter(re.findall(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", self.markdown, re.M))
        self.assertEqual(len(groups), 100)
        self.assertEqual(set(groups.values()), {30})
        for block in self.blocks:
            self.assertEqual(len(re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)), 4)
            explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
            self.assertIsNotNone(explanation)
            self.assertGreaterEqual(len(explanation.group(1).strip()), 160)
            self.assertIn("Rà soát từng phương án sai:", explanation.group(1))
            self.assertTrue(re.search(r"^\*\*Nguồn tham khảo:\*\*\s*\S+", block, re.M))

    def test_each_topic_has_300_items_and_expected_difficulty_split(self):
        for topic in bank.TOPICS:
            topic_blocks = [b for b in self.blocks if f"**Chủ đề:** {topic}" in b]
            self.assertEqual(len(topic_blocks), 300)
            difficulties = Counter(re.search(r"^\*\*Độ khó:\*\*\s*(.+)$", b, re.M).group(1) for b in topic_blocks)
            self.assertEqual(difficulties, Counter({"Dễ": 20, "Trung bình": 80, "Nâng cao": 200}))

    def test_every_family_asks_one_kind_of_question(self):
        # What a family asks and how its options are built never differ inside the family.
        modes = {}
        for fact in self.facts:
            for _difficulty, family, prompt, mode in bank.variants_for(fact):
                modes.setdefault(family, set()).add(mode)
        self.assertEqual(
            modes,
            {
                "Định nghĩa": {"answer"},
                "Tình huống": {"concept"},
                "So sánh": {"match"},
                "Chọn giấy phép": {"label"},
                "Vận dụng": {"answer"},
            },
        )
        # Every anchor is asked 30 times, six times in each of the five families.
        counts = Counter(family for _d, family, _p, _m in bank.variants_for(self.facts[0]))
        self.assertEqual(counts, Counter({name: 6 for name in bank.EXPECTED_TYPES}))
        self.assertEqual(sum(counts.values()), 30)

    def test_stem_never_names_only_the_correct_option(self):
        for source, kind, stem, options, correct in self.parsed_questions():
            for name in re.findall(r"“([^”]+)”", stem):
                hits = [i for i, option in enumerate(options) if option == name or option.startswith(name + bank.PAIR)]
                self.assertNotEqual(hits, [correct], f"{source}: {kind}: {stem}")

    def test_picking_the_longest_option_is_no_better_than_guessing(self):
        score, total = Counter(), Counter()
        for _source, kind, _stem, options, correct in self.parsed_questions():
            longest = [i for i, option in enumerate(options) if len(option) == max(map(len, options))]
            total[kind] += 1
            score[kind] += (correct in longest) / len(longest)
        overall = sum(score.values()) / sum(total.values())
        self.assertLessEqual(overall, 0.30)
        for kind in total:
            self.assertLessEqual(score[kind] / total[kind], 0.35, kind)

    def test_the_key_is_spread_over_the_four_letters(self):
        letters = Counter(correct for _s, _k, _stem, _o, correct in self.parsed_questions())
        self.assertEqual(set(letters), {0, 1, 2, 3})
        for count in letters.values():
            self.assertGreater(count, 650)
            self.assertLess(count, 850)

    def test_every_anchor_can_ask_the_key_as_longest_and_as_not_longest(self):
        # This is what keeps "pick the longest option" at chance. Three wrong statements of each
        # anchor are shorter than its answer and at least one is longer, so the generator can build
        # a question where the key is the one longest option and one where it is not. The loader
        # refuses a file that does not hold; the test says the same thing from the outside.
        for fact in self.facts:
            lengths = [len(distractor) for distractor in fact.distractors]
            self.assertTrue(3 <= len(fact.distractors) <= 6, fact.label)
            self.assertGreaterEqual(sum(1 for n in lengths if n < len(fact.answer)), 3, fact.label)
            self.assertGreaterEqual(sum(1 for n in lengths if n > len(fact.answer)), 1, fact.label)
            for distractor in fact.distractors:
                ratio = len(distractor) / len(fact.answer)
                self.assertGreaterEqual(ratio, bank.MIN_LENGTH_RATIO, fact.label)
                self.assertLessEqual(ratio, bank.MAX_LENGTH_RATIO, fact.label)

    def test_no_wrong_option_is_the_answer_written_again(self):
        # A wrong option has to be wrong. Turning the answer around keeps its words and is allowed;
        # dropping a word or adding one is the same sentence and would give the question two keys.
        for fact in self.facts:
            for distractor in fact.distractors:
                self.assertFalse(bank.paraphrases(fact.answer, distractor), f"{fact.label}: {distractor}")
        self.assertTrue(bank.paraphrases("Người đóng góp tuyên bố mình có quyền gửi mã", "Người đóng góp tuyên bố có quyền gửi mã"))
        self.assertFalse(bank.paraphrases("Hỗ trợ thương mại có cam kết xử lý, cộng đồng thì không", "Hỗ trợ cộng đồng có cam kết xử lý, thương mại thì không"))

    def test_counting_shared_words_is_no_better_than_guessing(self):
        score = total = 0
        for _source, _kind, stem, options, correct in self.parsed_questions():
            picked = bank._overlap_winner(options, stem)
            total += 1
            score += 0.25 if picked is None else (1.0 if picked == correct else 0.0)
        self.assertLessEqual(score / total, 0.30)

    def test_the_four_options_of_a_question_read_alike_in_length(self):
        # Whatever the file holds, what is shown must not give the answer away by standing out.
        # The generator also keeps a wrong option that shares words with the question, which costs
        # a little evenness in a handful of questions: measured on this bank the spread of the four
        # option lengths has a median of 7 characters, a 90th percentile of 18, and reaches 52 in
        # three of the 3,000 questions. The bounds below are those numbers with a little room.
        spreads = []
        for _source, kind, _stem, options, _correct in self.parsed_questions():
            spread = max(map(len, options)) - min(map(len, options))
            spreads.append(spread)
            self.assertLessEqual(spread, 56, kind)
        spreads.sort()
        self.assertGreater(spreads[-1], 0)
        self.assertLessEqual(spreads[len(spreads) // 2], 12, 'trung vị chênh lệch độ dài bốn phương án')
        self.assertLessEqual(spreads[int(len(spreads) * 0.9)], 24, 'phân vị 90 chênh lệch độ dài')

    def test_related_concepts_never_stand_as_wrong_options_for_each_other(self):
        labels = {fact.source_id: fact.label for fact in self.facts}
        answer_of = {fact.answer: fact.label for fact in self.facts}
        self.assertTrue(bank.OVERLAPPING and bank.CONFUSABLE)
        for source, kind, stem, options, correct in self.parsed_questions():
            if kind == "So sánh":
                continue  # every option names the anchor itself here
            for index, option in enumerate(options):
                if index == correct:
                    continue
                other = option.split(bank.PAIR, 1)[0]
                if kind in ("Định nghĩa", "Vận dụng") and option in answer_of:
                    other = answer_of[option]
                self.assertNotIn(frozenset((labels[source], other)), bank.OVERLAPPING, f"{source}: {stem}")
                self.assertNotIn(frozenset((labels[source], other)), bank.CONFUSABLE, f"{source}: {stem}")

    def test_no_option_repeats_the_answer_of_the_question(self):
        for source, kind, stem, options, correct in self.parsed_questions():
            wrong = [option for index, option in enumerate(options) if index != correct]
            self.assertEqual(len(set(map(str.casefold, wrong))), 3, f"{source}: {stem}")
            if kind in ("Định nghĩa", "Vận dụng"):
                self.assertNotIn(options[correct].casefold(), stem.casefold(), f"{source}: {stem}")

    def test_the_same_facts_give_the_same_bank(self):
        again = bank.build_markdown(bank.load_facts())
        self.assertEqual(again, self.markdown)
        self.assertEqual(again, (ROOT / "courses" / "oss" / "ques.md").read_text(encoding="utf-8"))

    def test_facts_file_and_course_file_agree(self):
        text = (ROOT / "courses" / "oss" / "facts.tsv").read_text(encoding="utf-8")
        rows = [line for line in text.splitlines() if line.strip() and not line.startswith("#")]
        self.assertEqual(len(rows), 100)
        self.assertTrue(all(len(row.split("\t")) == 8 for row in rows))  # 8 cột gồm 'code' hiển thị ở Học
        self.assertTrue(re.search(r"^# ---- oss-01", text, re.M))

    def test_validator_rejects_a_damaged_bank(self):
        broken = self.markdown.replace("**Đáp án:** A", "**Đáp án:** E", 1)
        with self.assertRaises(SystemExit):
            bank.validate_markdown(broken, self.facts)
        short = re.sub(r"^\*\*Giải thích:\*\*\s*(.+)$", "**Giải thích:** Ngắn.", self.markdown, count=1, flags=re.M)
        with self.assertRaises(SystemExit):
            bank.validate_markdown(short, self.facts)

    def test_repository_check_command(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_oss_question_bank.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("3000 câu", result.stdout)
        self.assertIn("bản tái tạo khớp", result.stdout)


if __name__ == "__main__":
    unittest.main()
