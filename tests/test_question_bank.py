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
        self.assertEqual(len(self.facts), 476)
        self.assertEqual(set(bank.TOPICS), {f"hp1-{n:02d}" for n in range(1, 11)} | {f"hp2-{n:02d}" for n in range(1, 8)})
        self.assertNotIn("hp1-11", bank.TOPICS)
        self.assertEqual(sum(bank.TOPICS[t][3] for t in bank.TOPICS if t.startswith("hp1")), 45)
        self.assertEqual(sum(bank.TOPICS[t][3] for t in bank.TOPICS if t.startswith("hp2")), 30)
        self.assertEqual(Counter(f.topic.split("-")[0] for f in self.facts), Counter({"hp1": 180, "hp2": 296}))

    def test_generated_markdown_passes_validator(self):
        report = bank.validate_markdown(self.markdown, self.facts)
        self.assertEqual(report["questions"], 9520)
        self.assertEqual(report["anchors"], 476)
        self.assertEqual(report["topics"], 17)

    def test_every_anchor_has_twenty_forms_and_source_status(self):
        groups = Counter(re.findall(r"^\*\*Nguồn kiến thức:\*\*\s*(.+)$", self.markdown, re.M))
        self.assertEqual(len(groups), 476)
        self.assertEqual(set(groups.values()), {20})
        statuses = re.findall(r"^\*\*Trạng thái nguồn:\*\*\s*(.+)$", self.markdown, re.M)
        self.assertEqual(len(statuses), 9520)
        self.assertTrue(set(statuses) <= set(bank.STATUS_LABELS))

    def test_application_items_use_explicit_pairs(self):
        blocks = re.split(r"^### Q\d{6}\s*$", self.markdown, flags=re.M)[1:]
        application = [b for b in blocks if "**Dạng câu hỏi:** Liên hệ" in b]
        self.assertEqual(len(application), 1904)
        for block in application:
            choices = re.findall(r"^- [ABCD]\)\s*(.+)$", block, re.M)
            self.assertEqual(len(choices), 4)
            self.assertTrue(all(" — " in choice for choice in choices))

    def test_hp2_has_one_anchor_per_line_of_the_study_outline(self):
        outline = (ROOT / "docs" / "sources" / "gdqp-hp2-de-cuong.md").read_text(encoding="utf-8")
        lessons = re.split(r"^## Bài (\d+)\..*$", outline, flags=re.M)[1:]
        lines = {f"hp2-{int(number):02d}": len(re.findall(r"^- ", body, re.M))
                 for number, body in zip(lessons[::2], lessons[1::2])}
        hp2 = [fact for fact in self.facts if fact.topic.startswith("hp2")]
        self.assertEqual(Counter(fact.topic for fact in hp2), Counter(lines))
        self.assertTrue(all(fact.status == "syllabus" and fact.reference.startswith("Đề cương") for fact in hp2))

    def test_confusable_rows_are_never_offered_together(self):
        by_topic = {}
        for fact in self.facts:
            by_topic.setdefault(fact.topic, []).append(fact)
        for fact in self.facts:
            for variant, (_type, _prompt, mode) in enumerate(bank.variants_for(fact)):
                field = "answer" if mode == "answer" else "label"
                for sibling in bank.stable_siblings(by_topic[fact.topic], fact, variant, field):
                    self.assertNotIn(frozenset((fact.label, sibling.label)), bank.CONFUSABLE)

    def test_stems_never_nest_double_quotes(self):
        for stem in re.findall(r"^\*\*Câu hỏi:\*\*\s*(.+)$", self.markdown, re.M):
            depth = 0
            for char in stem:
                depth += {"“": 1, "”": -1}.get(char, 0)
                self.assertIn(depth, (0, 1), stem)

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
