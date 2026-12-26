import re
import subprocess
import sys
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_prog_question_bank as bank  # noqa: E402


class ProgQuestionBankTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.facts = bank.load_facts()
        cls.markdown = bank.build_markdown(cls.facts)

    def test_source_map_and_exact_count_model(self):
        self.assertEqual(len(self.facts), 200)
        self.assertEqual(set(bank.TOPICS), {f"prog-{n:02d}" for n in range(1, 11)})
        self.assertEqual(Counter(f.topic for f in self.facts), Counter({topic: 20 for topic in bank.TOPICS}))
        self.assertEqual(bank.EXPECTED_COUNT, 6000)
        self.assertEqual(bank.EXPECTED_DIFFICULTY_COUNTS, Counter({"Dễ": 400, "Trung bình": 2000, "Khó": 3600}))

    def test_generated_markdown_passes_validator(self):
        report = bank.validate_markdown(self.markdown, self.facts)
        self.assertEqual(report["questions"], 6000)
        self.assertEqual(report["anchors"], 200)
        self.assertEqual(report["topics"], 10)
        self.assertEqual(report["difficulties"], {"Dễ": 400, "Trung bình": 2000, "Khó": 3600})
        self.assertEqual(report["types"], {kind: 1200 for kind in bank.EXPECTED_TYPES})

    def test_every_anchor_has_thirty_forms_and_detailed_explanations(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        groups = Counter(re.findall(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", self.markdown, re.M))
        self.assertEqual(len(groups), 200)
        self.assertEqual(set(groups.values()), {30})
        for block in blocks:
            self.assertEqual(len(re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)), 4)
            explanation = re.search(r"^\*\*Giải thích:\*\*\s*(.+)$", block, re.M)
            self.assertIsNotNone(explanation)
            self.assertGreaterEqual(len(explanation.group(1).strip()), 160)
            self.assertIn("Rà soát từng phương án sai:", explanation.group(1))
            self.assertTrue(re.search(r"^\*\*Nguồn tham khảo:\*\*\s*\S+", block, re.M))

    def test_each_topic_and_module_has_expected_counts_and_difficulty_split(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        for topic in bank.TOPICS:
            topic_blocks = [b for b in blocks if f"**Chủ đề:** {topic}" in b]
            self.assertEqual(len(topic_blocks), 600)
            self.assertEqual(
                Counter(re.search(r"^\*\*Độ khó:\*\*\s*(.+)$", b, re.M).group(1) for b in topic_blocks),
                Counter({"Dễ": 40, "Trung bình": 200, "Khó": 360}),
            )
        for module in ("prog1", "prog2"):
            module_blocks = [b for b in blocks if f"**Học phần:** {module}" in b]
            self.assertEqual(len(module_blocks), 3000)
            self.assertEqual(
                Counter(re.search(r"^\*\*Độ khó:\*\*\s*(.+)$", b, re.M).group(1) for b in module_blocks),
                Counter({"Dễ": 200, "Trung bình": 1000, "Khó": 1800}),
            )

    def test_facts_carry_a_code_column_for_the_study_mode(self):
        rows = []
        for raw in bank.FACTS_PATH.read_text(encoding="utf-8").splitlines():
            if not raw.strip() or raw.lstrip().startswith("#"):
                continue
            rows.append(raw.split("\t"))
        self.assertEqual(len(rows), 200)
        self.assertEqual({len(row) for row in rows}, {8})
        for row in rows:
            code = row[7].replace("\\n", "\n").strip()
            self.assertTrue(code, row[1])
            self.assertNotIn("\t", code, row[1])

    def test_validator_rejects_a_bad_key_or_missing_reference(self):
        bad_key = re.sub(r"^\*\*Đáp án:\*\* [ABCD]$", "**Đáp án:** Z", self.markdown, count=1, flags=re.M)
        with self.assertRaises(SystemExit):
            bank.validate_markdown(bad_key, self.facts)
        missing_reference = re.sub(r"^\*\*Nguồn tham khảo:\*\*.*\n", "", self.markdown, count=1, flags=re.M)
        with self.assertRaises(SystemExit):
            bank.validate_markdown(missing_reference, self.facts)

    def test_repository_check_command(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_prog_question_bank.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("6000 câu", result.stdout)
        self.assertIn("bản tái tạo khớp", result.stdout)


if __name__ == "__main__":
    unittest.main()
