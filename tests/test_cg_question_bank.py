import re
import subprocess
import sys
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_cg_question_bank as bank  # noqa: E402


class ComputerGraphicsQuestionBankTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.facts = bank.load_facts()
        cls.markdown = bank.build_markdown(cls.facts)

    def test_source_map_and_exact_count_model(self):
        self.assertEqual(len(self.facts), 100)
        self.assertEqual(set(bank.TOPICS), {f"cg-{n:02d}" for n in range(1, 11)})
        self.assertEqual(Counter(f.topic for f in self.facts), Counter({topic: 10 for topic in bank.TOPICS}))
        self.assertEqual(bank.EXPECTED_COUNT, 3000)
        self.assertEqual(bank.EXPECTED_DIFFICULTY_COUNTS, Counter({"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000}))

    def test_generated_markdown_passes_validator(self):
        report = bank.validate_markdown(self.markdown, self.facts)
        self.assertEqual(report["questions"], 3000)
        self.assertEqual(report["anchors"], 100)
        self.assertEqual(report["topics"], 10)
        self.assertEqual(report["difficulties"], {"Dễ": 200, "Trung bình": 800, "Nâng cao": 2000})
        self.assertEqual(report["types"], {kind: 600 for kind in bank.EXPECTED_TYPES})

    def test_every_anchor_has_thirty_forms_and_detailed_explanations(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        groups = Counter(re.findall(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", self.markdown, re.M))
        self.assertEqual(len(groups), 100)
        self.assertEqual(set(groups.values()), {30})
        for block in blocks:
            self.assertEqual(len(re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)), 4)
            explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
            self.assertIsNotNone(explanation)
            self.assertGreaterEqual(len(explanation.group(1).strip()), 160)
            self.assertIn("Rà soát từng phương án sai:", explanation.group(1))
            self.assertTrue(re.search(r"^\*\*Nguồn tham khảo:\*\*\s*\S+", block, re.M))

    def test_each_topic_has_300_items_and_expected_difficulty_split(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        for topic in bank.TOPICS:
            topic_blocks = [b for b in blocks if f"**Chủ đề:** {topic}" in b]
            self.assertEqual(len(topic_blocks), 300)
            self.assertEqual(Counter(re.search(r"^\*\*Độ khó:\*\*\s*(.+)$", b, re.M).group(1) for b in topic_blocks), Counter({"Dễ": 20, "Trung bình": 80, "Nâng cao": 200}))

    def parsed_questions(self):
        for block in re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]:
            field = lambda name: re.search(rf"^\*\*{name}:\*\*\s*(.+)$", block, re.M).group(1).strip()
            options = re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)
            yield field("Nguồn kiến thức"), field("Dạng câu hỏi"), field("Câu hỏi"), options, "ABCD".index(field("Đáp án"))

    def test_picking_the_longest_option_is_no_better_than_guessing(self):
        score, total = Counter(), Counter()
        for _source, kind, _stem, options, correct in self.parsed_questions():
            longest = [i for i, option in enumerate(options) if len(option) == max(map(len, options))]
            total[kind] += 1
            score[kind] += (correct in longest) / len(longest)
        for kind in total:
            self.assertLessEqual(score[kind] / total[kind], 0.35, kind)

    def test_stem_never_names_only_the_correct_option(self):
        for source, _kind, stem, options, correct in self.parsed_questions():
            for name in re.findall(r"“([^”]+)”", stem):
                hits = [i for i, option in enumerate(options) if option == name or option.startswith(name + " — ")]
                self.assertNotEqual(hits, [correct], f"{source}: {stem}")

    def test_related_concepts_never_compete_in_one_question(self):
        by_answer = {fact.answer: fact.label for fact in self.facts}
        labels = {fact.source_id: fact.label for fact in self.facts}
        for source, kind, stem, options, correct in self.parsed_questions():
            if kind in ("Ghi nhớ", "Nhận diện"):
                continue
            banned = bank.OVERLAPPING | (bank.CONFUSABLE if kind == "Liên hệ" else set())
            for index, option in enumerate(options):
                if index != correct:
                    other = option if kind == "Đảo chiều" else by_answer[option.split(" — ", 1)[1]]
                    self.assertNotIn(frozenset((labels[source], other)), banned, f"{source}: {stem}")

    def test_worked_numbers_in_the_facts_are_right(self):
        text = {fact.label: f"{fact.answer} {fact.scenario} {fact.explanation}" for fact in self.facts}
        self.assertIn(f"{1920 * 1080:,}".replace(",", "."), text["Độ phân giải ảnh"])
        self.assertIn(f"{1920 * 1080 * 4:,}".replace(",", "."), text["Dung lượng ảnh chưa nén"])
        self.assertAlmostEqual(1920 * 1080 * 4 / 2**20, 7.9, places=1)
        self.assertAlmostEqual(1000 / 60, 16.7, places=1)
        # Bresenham from (0, 0) to (8, 3), as written out in the explanation.
        dx, dy, y, p, path = 8, 3, 0, 2 * 3 - 8, []
        for x in range(1, 9):
            y, p = (y, p + 2 * dy) if p < 0 else (y + 1, p + 2 * dy - 2 * dx)
            path.append((x, y))
        self.assertEqual(path[:2], [(1, 0), (2, 1)])
        self.assertEqual(path[-1], (8, 3))
        self.assertIn("(1, 0)", text["Biến quyết định ban đầu"])
        self.assertIn("(2, 1)", text["Biến quyết định ban đầu"])
        self.assertAlmostEqual(0.2126 + 0.7152 + 0.0722, 1)

    def test_repository_check_command(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_cg_question_bank.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("3000 câu", result.stdout)
        self.assertIn("bản tái tạo khớp", result.stdout)


if __name__ == "__main__":
    unittest.main()
