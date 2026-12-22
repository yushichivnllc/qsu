import json, random, re, sys
from collections import defaultdict
src = open(__file__.rsplit("/",1)[0]+"/bank_audit.py").read().split('report = {}')[0]
ns = {}; exec(src, ns)
parse, combined_parts = ns['parse'], (ns['label_giveaway'], ns['overlap'], ns['longest'], ns['expected'])
lg, ov, lo, exp = combined_parts
def solver(q):
    p = lg(q)
    if p is None: p = ov(q)
    if p is None: p = lo(q)
    return exp(p, q)
def strip(o): return o.split(' — ', 1)[1] if ' — ' in o else o
for name, path in ns['BANKS'].items():
    qs = parse(path)
    labels = defaultdict(set); answers = defaultdict(set); key_label = {}; key_answer = {}
    for q in qs:
        c = q['options'][q['correct']]
        if q['type'] == 'Đảo chiều': labels[q['topic']].add(c); key_label[q['src']] = c
        if q['type'] in ('Ghi nhớ', 'Nhận diện'): answers[q['topic']].add(c); key_answer[q['src']] = c
    rng = random.Random(20261222)
    out = []
    for q in qs:
        q2 = dict(q, options=list(q['options']))
        c = q['options'][q['correct']]
        if q['type'] == 'Ghép nối':
            key = strip(c)
            pool = sorted(answers[q['topic']] - {key})
            opts = [key] + rng.sample(pool, 3)
            rng.shuffle(opts); q2['options'] = opts; q2['correct'] = opts.index(key)
        elif q['type'] == 'Đảo chiều' and name != 'gdqp':
            pool = sorted(labels[q['topic']] - {c})
            opts = [c] + rng.sample(pool, 3)
            rng.shuffle(opts); q2['options'] = opts; q2['correct'] = opts.index(c)
        out.append(q2)
    by = defaultdict(list)
    for q in out: by[q['type']].append(solver(q))
    total = sum(solver(q) for q in out) / len(out)
    longest = sum(exp(lo(q), q) for q in out) / len(out)
    print(name, 'solver %.1f%%' % (100*total), 'longest-is-key %.1f%%' % (100*longest), {t: round(100*sum(v)/len(v), 1) for t, v in by.items()})
