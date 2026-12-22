#!/usr/bin/env python3
"""Reverse audit: how far can a learner get WITHOUT knowing the subject?

Heuristics (no domain knowledge):
  H1 label-giveaway : stem names “X” and exactly one option is X or starts "X — "
  H2 longest-option : pick the strictly longest option
  H3 combined       : H1 if it fires, else max word-overlap with stem, else longest
Random guessing = 25%.
"""
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path("/home/user/qsu")
BANKS = {"gdqp": "src/ques.md", "network": "src/network-ques.md", "os": "src/os-ques.md"}


def parse(path):
    md = (ROOT / path).read_text(encoding="utf-8")
    ids = re.findall(r"^### (Q\d{6})\s*$", md, re.M)
    blocks = re.split(r"^### Q\d{6}\s*$", md, flags=re.M)[1:]
    out = []
    for qid, b in zip(ids, blocks):
        g = lambda k: (re.search(rf"^\*\*{k}:\*\*\s*(.+)$", b, re.M) or [None, ""])[1].strip()
        opts = [m[1].strip() for m in re.findall(r"^- ([ABCD])\)\s*(.+)$", b, re.M)]
        out.append(dict(id=qid, stem=g("Câu hỏi"), type=g("Dạng câu hỏi"), diff=g("Độ khó"),
                        src=g("Nguồn kiến thức"), topic=g("Chủ đề"), options=opts,
                        correct="ABCD".index(g("Đáp án")), why=g("Giải thích"), ref=g("Nguồn tham khảo"),
                        bytes=len(b.encode())))
    return out


def words(s):
    return set(w for w in re.findall(r"\w+", s.lower()) if len(w) > 1)


def label_giveaway(q):
    named = re.findall(r"“([^”]+)”", q["stem"])
    for n in named:
        hits = [i for i, o in enumerate(q["options"]) if o == n or o.startswith(n + " — ")]
        if len(hits) == 1:
            return hits[0]
    return None


def longest(q):
    lens = [len(o) for o in q["options"]]
    m = max(lens)
    return lens.index(m) if lens.count(m) == 1 else None


def overlap(q):
    s = words(q["stem"])
    sc = [len(words(o) & s) / max(len(words(o)), 1) for o in q["options"]]
    m = max(sc)
    return sc.index(m) if m > 0 and sc.count(m) == 1 else None


def expected(pick, q):
    # tie / no signal -> random guess among 4
    return 0.25 if pick is None else (1.0 if pick == q["correct"] else 0.0)


report = {}
for name, path in BANKS.items():
    qs = parse(path)
    n = len(qs)
    r = {"items": n}
    fire = [q for q in qs if label_giveaway(q) is not None]
    r["label_giveaway_items"] = len(fire)
    r["label_giveaway_pct"] = round(100 * len(fire) / n, 1)
    r["label_giveaway_accuracy_pct"] = round(100 * sum(label_giveaway(q) == q["correct"] for q in fire) / max(len(fire), 1), 1)
    r["label_giveaway_by_type"] = dict(Counter(q["type"] for q in fire))
    r["label_giveaway_by_diff"] = dict(Counter(q["diff"] or "-" for q in fire))
    r["longest_is_correct_pct"] = round(100 * sum(expected(longest(q), q) for q in qs) / n, 1)
    by_type = defaultdict(list)
    for q in qs:
        by_type[q["type"]].append(q)
    r["longest_by_type_pct"] = {t: round(100 * sum(expected(longest(q), q) for q in v) / len(v), 1) for t, v in by_type.items()}

    def combined(q):
        p = label_giveaway(q)
        if p is None:
            p = overlap(q)
        if p is None:
            p = longest(q)
        return p

    r["no_knowledge_solver_pct"] = round(100 * sum(expected(combined(q), q) for q in qs) / n, 1)
    r["no_knowledge_by_type_pct"] = {t: round(100 * sum(expected(combined(q), q) for q in v) / len(v), 1) for t, v in by_type.items()}
    by_diff = defaultdict(list)
    for q in qs:
        by_diff[q["diff"] or "-"].append(q)
    r["no_knowledge_by_diff_pct"] = {t: round(100 * sum(expected(combined(q), q) for q in v) / len(v), 1) for t, v in by_diff.items()}
    r["answer_letter_dist"] = dict(sorted(Counter("ABCD"[q["correct"]] for q in qs).items()))
    # option-set reuse per anchor
    by_src = defaultdict(list)
    for q in qs:
        by_src[q["src"]].append(q)
    distinct_sets = [len({frozenset(q["options"]) for q in v}) for v in by_src.values()]
    r["anchors"] = len(by_src)
    r["forms_per_anchor"] = round(n / len(by_src), 1)
    r["avg_distinct_option_sets_per_anchor"] = round(sum(distinct_sets) / len(distinct_sets), 2)
    # distractor concentration for label-mode (Đảo chiều)
    conc = []
    by_topic = defaultdict(list)
    for q in by_type.get("Đảo chiều", []):
        by_topic[q["topic"]].append(q)
    for t, v in by_topic.items():
        c = Counter(o for q in v for i, o in enumerate(q["options"]) if i != q["correct"])
        top3 = sum(x for _, x in c.most_common(3))
        conc.append((top3 / sum(c.values()), len(c), len({q["src"] for q in v})))
    r["reverse_top3_distractor_share_pct"] = round(100 * sum(a for a, _, _ in conc) / len(conc), 1)
    r["reverse_distinct_distractors_per_topic"] = round(sum(b for _, b, _ in conc) / len(conc), 1)
    r["anchors_per_topic"] = round(sum(c for _, _, c in conc) / len(conc), 1)
    r["avg_item_bytes"] = round(sum(q["bytes"] for q in qs) / n)
    r["explanation_bytes_share_pct"] = round(100 * sum(len(q["why"].encode()) for q in qs) / sum(q["bytes"] for q in qs), 1)
    r["ref_bytes_share_pct"] = round(100 * sum(len(q["ref"].encode()) for q in qs) / sum(q["bytes"] for q in qs), 1)
    r["unique_explanations"] = len({q["why"] for q in qs})
    r["unique_references"] = len({q["ref"] for q in qs})
    report[name] = r

json.dump(report, sys.stdout, ensure_ascii=False, indent=1)
