import random
from collections import defaultdict
src = open(__file__.rsplit("/",1)[0]+"/bank_audit.py").read().split('report = {}')[0]
ns = {}; exec(src, ns)
parse, lg, ov, lo, exp, words = ns['parse'], ns['label_giveaway'], ns['overlap'], ns['longest'], ns['expected'], ns['words']
def solver(q):
    p = lg(q)
    if p is None: p = ov(q)
    if p is None: p = lo(q)
    return exp(p, q)
def strip(o): return o.split(' — ', 1)[1] if ' — ' in o else o
def sc(o, s): return len(words(o) & s) / max(len(words(o)), 1)
for name, path in ns['BANKS'].items():
    qs = parse(path)
    pool_ans = defaultdict(set); pool_pair = defaultdict(set); pool_lab = defaultdict(set)
    for q in qs:
        c = q['options'][q['correct']]
        if q['type'] == 'Đảo chiều': pool_lab[q['topic']].add(c)
        elif q['type'] == 'Liên hệ': pool_pair[q['topic']].add(c)
        elif q['type'] in ('Ghi nhớ', 'Nhận diện'):
            pool_ans[q['topic']].update(q['options'])
    rng = random.Random(7); out = []
    for q in qs:
        c = q['options'][q['correct']]
        if q['type'] == 'Ghép nối': key, pool = strip(c), pool_ans[q['topic']]
        elif q['type'] == 'Đảo chiều': key, pool = c, pool_lab[q['topic']]
        elif q['type'] == 'Liên hệ': key, pool = c, pool_pair[q['topic']]
        else: key, pool = c, pool_ans[q['topic']]
        cand = sorted(x for x in pool if x != key)
        stem = words(q['stem']); want_long = rng.random() < 0.25; want_top = rng.random() < 0.25
        best, best_pen = None, 9
        for _ in range(60):
            d = rng.sample(cand, 3)
            is_long = len(key) > max(map(len, d)); ks = sc(key, stem); is_top = ks > max(sc(x, stem) for x in d)
            pen = (is_long != want_long) + (is_top != want_top)
            if pen < best_pen: best, best_pen = d, pen
            if pen == 0: break
        opts = [key] + best; rng.shuffle(opts)
        out.append(dict(q, options=opts, correct=opts.index(key)))
    by = defaultdict(list)
    for q in out: by[q['type']].append(solver(q))
    total = sum(solver(q) for q in out) / len(out)
    longest = sum(exp(lo(q), q) for q in out) / len(out)
    print(name, 'solver %.1f%%' % (100*total), 'longest-is-key %.1f%%' % (100*longest), {t: round(100*sum(v)/len(v), 1) for t, v in by.items()})
