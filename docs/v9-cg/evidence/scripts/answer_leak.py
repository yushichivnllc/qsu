"""Đo khả năng đoán đúng mà không cần kiến thức, cho cả bảy môn. Đoán bừa là 25%."""
import collections
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
source = (ROOT / "audit/evidence/scripts/bank_audit.py").read_text(encoding="utf-8")
audit = {"__file__": str(ROOT / "audit/evidence/scripts/bank_audit.py")}
exec(source.split("report = {}")[0], audit)  # chỉ lấy các hàm, bỏ phần dùng đường dẫn cũ
audit["ROOT"] = ROOT
expected = audit["expected"]


def solver(question):
    for name in ("label_giveaway", "overlap", "longest"):
        pick = audit[name](question)
        if pick is not None:
            return expected(pick, question)
    return expected(None, question)


for subject in ("network", "gdqp", "os", "db", "web", "cg", "oss"):
    questions = audit["parse"](f"courses/{subject}/ques.md")
    total = len(questions)
    keys = collections.Counter(q["correct"] for q in questions)
    print(
        f"{subject:8s}"
        f" đoán={100 * sum(map(solver, questions)) / total:.1f}%"
        f" dài nhất={100 * sum(expected(audit['longest'](q), q) for q in questions) / total:.1f}%"
        f" lộ nhãn={100 * sum(audit['label_giveaway'](q) is not None for q in questions) / total:.1f}%"
        f" vị trí A–D={[round(100 * keys[i] / total, 1) for i in range(4)]}"
    )
