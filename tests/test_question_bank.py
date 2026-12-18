import re
import subprocess
import sys
import unittest
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_question_bank as bank  # noqa: E402


class QuestionBankTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.facts = bank.load_facts()
        cls.markdown = bank.build_markdown(cls.facts)

    def test_source_map_and_counts(self):
        self.assertEqual(len(self.facts), 300)
        self.assertEqual(set(bank.TOPICS), {f"hp1-{n:02d}" for n in range(1, 11)} | {f"hp2-{n:02d}" for n in range(1, 8)})
        self.assertNotIn("hp1-11", bank.TOPICS)
        self.assertEqual(sum(bank.TOPICS[t][3] for t in bank.TOPICS if t.startswith("hp1")), 45)
        self.assertEqual(sum(bank.TOPICS[t][3] for t in bank.TOPICS if t.startswith("hp2")), 30)
        self.assertEqual(Counter(f.topic.split("-")[0] for f in self.facts), Counter({"hp1": 180, "hp2": 120}))

    def test_generated_markdown_passes_validator(self):
        report = bank.validate_markdown(self.markdown, self.facts)
        self.assertEqual(report["questions"], 6000)
        self.assertEqual(report["anchors"], 300)
        self.assertEqual(report["topics"], 17)

    def test_every_anchor_has_twenty_forms_and_source_status(self):
        groups = Counter(re.findall(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", self.markdown, re.M))
        self.assertEqual(len(groups), 300)
        self.assertEqual(set(groups.values()), {20})
        statuses = re.findall(r"^\*\*Trạng thái nguồn:\*\*\s*(.+)$", self.markdown, re.M)
        self.assertEqual(len(statuses), 6000)
        self.assertTrue(set(statuses) <= set(bank.STATUS_LABELS))

    def test_application_items_use_explicit_pairs(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        application = [b for b in blocks if "**Dạng câu hỏi:** Liên hệ" in b]
        self.assertEqual(len(application), 1200)
        for block in application:
            choices = re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)
            self.assertEqual(len(choices), 4)
            self.assertTrue(all(" — " in choice for choice in choices))

    def test_repository_check_command(self):
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_question_bank.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("bản tái tạo khớp", result.stdout)


if __name__ == "__main__":
    unittest.main()
