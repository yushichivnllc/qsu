import importlib.util, sys, io, contextlib
from collections import Counter, defaultdict
spec = importlib.util.spec_from_file_location("a", __file__.rsplit("/",1)[0]+"/bank_audit.py")
src = open(__file__.rsplit("/",1)[0]+"/bank_audit.py").read().split("report = {}")[0]
ns = {}; exec(src, ns)
for name in ["network", "os"]:
    qs = ns["parse"](ns["BANKS"][name])
    rev = [q for q in qs if q["type"] == "Đảo chiều"]
    by_topic = defaultdict(list)
    for q in rev: by_topic[q["topic"]].append(q)
    score = 0
    for t, v in by_topic.items():
        usual = {o for o, _ in Counter(o for q in v for o in q["options"]).most_common(3)}
        for q in v:
            odd = [i for i, o in enumerate(q["options"]) if o not in usual]
            score += (1.0 if odd[0] == q["correct"] else 0.0) if len(odd) == 1 else 0.25
    print(name, "familiarity-solver accuracy on Đảo chiều:", round(100*score/len(rev),1), "% over", len(rev), "items")
    # example
    t0 = sorted(by_topic)[0]
    print(" sample options:", [q["options"] for q in by_topic[t0][20:23]])
