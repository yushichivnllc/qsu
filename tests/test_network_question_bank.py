import re
import subprocess
import sys
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_network_question_bank as bank  # noqa: E402


class NetworkQuestionBankTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.facts = bank.load_facts()
        cls.markdown = bank.build_markdown(cls.facts)

    def test_source_map_and_exact_count_model(self):
        self.assertEqual(len(self.facts), 100)
        self.assertEqual(set(bank.TOPICS), {f"net-{n:02d}" for n in range(1, 11)})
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

    def test_repository_check_command(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_network_question_bank.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("3000 câu", result.stdout)
        self.assertIn("bản tái tạo khớp", result.stdout)


if __name__ == "__main__":
    unittest.main()
