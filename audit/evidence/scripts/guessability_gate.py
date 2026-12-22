#!/usr/bin/env python3
"""Gate CI: ngân hàng câu hỏi không được dễ đoán hơn ngưỡng cho phép.

Dùng lại parser và heuristic của bank_audit.py (cùng thư mục). Khi đưa vào repo,
chép cả hai file vào tools/ (KHÔNG phải scripts/: CI đo coverage --source=scripts,
hai file này sẽ tính 0% và kéo tổng từ 73% xuống 64%) rồi chạy:
    python tools/guessability_gate.py --root . --solver 63 --longest 52 --giveaway 20
Thoát mã 1 nếu môn nào vượt ngưỡng (%). Đoán ngẫu nhiên = 25%.
"""
import argparse
import sys
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[3])
parser.add_argument("--solver", type=float, default=63, help="trần cho solver không cần kiến thức")
parser.add_argument("--longest", type=float, default=52, help="trần cho 'phương án dài nhất là đáp án'")
parser.add_argument("--giveaway", type=float, default=20, help="trần cho tỷ lệ câu lộ đáp án ngay trong đề")
args = parser.parse_args()

source = Path(__file__).with_name("bank_audit.py").read_text(encoding="utf-8").split("report = {}")[0]
audit = {}
exec(source, audit)
audit["ROOT"] = args.root

failed = False
for subject, path in audit["BANKS"].items():
    items = audit["parse"](path)
    expected, giveaway, longest, overlap = (audit[k] for k in ("expected", "label_giveaway", "longest", "overlap"))

    def solver(q):
        pick = giveaway(q)
        if pick is None:
            pick = overlap(q)
        if pick is None:
            pick = longest(q)
        return expected(pick, q)

    metrics = {
        "solver": 100 * sum(map(solver, items)) / len(items),
        "longest": 100 * sum(expected(longest(q), q) for q in items) / len(items),
        "giveaway": 100 * sum(giveaway(q) is not None for q in items) / len(items),
    }
    over = [name for name, value in metrics.items() if round(value, 1) > getattr(args, name)]
    failed |= bool(over)
    print(f"{'FAIL' if over else 'ok  '} {subject:8s}" + "".join(f" {k}={v:.1f}%" for k, v in metrics.items()) + (f"  vượt: {', '.join(over)}" if over else ""))

sys.exit(1 if failed else 0)
