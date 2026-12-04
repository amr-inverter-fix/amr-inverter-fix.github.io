#!/usr/bin/env python3
"""Seven-segment baseline on synthetic glyphs. Pure standard library, fixed seed.

What this measures (and what it does not):
  * It does NOT test the Worker reader or any real photo. Real-photo reading lives in the
    Worker, which is out of bounds, and no real 7-segment photos are available to this repo.
  * Part 1 is exact: for every glyph, which other glyphs are exactly ONE segment away
    (a dead segment or a falsely lit one). Those are the confusions any reader can make.
  * Part 2 renders all glyphs as small grayscale bitmaps, degrades them (blur, noise, dim lit
    segments, ghosting of unlit segments) and decodes them with a plain segment-sampling decoder.
    The result is a baseline a real-photo pass has to beat, not a claim about real devices.

Usage: python3 seg7_baseline.py [--write]   (--write refreshes seg7_baseline.json / SEG7_BASELINE.md)
       python3 seg7_baseline.py --check     (fails when the committed json is not what this code produces)
"""
import json, math, random, sys
from pathlib import Path

SEGS = 'abcdefg'  # a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle
GLYPHS = {
    '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg', '4': 'bcfg', '5': 'acdfg',
    '6': 'acdefg', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
    'A': 'abcefg', 'b': 'cdefg', 'C': 'adef', 'd': 'bcdeg', 'E': 'adefg', 'F': 'aefg',
    'H': 'bcefg', 'L': 'def', 'n': 'ceg', 'o': 'cdeg', 'P': 'abefg', 'r': 'eg',
    't': 'defg', 'U': 'bcdef', '-': 'g',
}
W, H = 24, 40
T = 4  # segment thickness in pixels


def mask(g):
    return sum(1 << i for i, s in enumerate(SEGS) if s in GLYPHS[g])


def rects():
    # (x0, y0, x1, y1) of each segment, half-open
    m = H // 2
    return {
        'a': (T, 1, W - T, 1 + T), 'g': (T, m - T // 2, W - T, m - T // 2 + T), 'd': (T, H - 1 - T, W - T, H - 1),
        'f': (1, 1 + T, 1 + T, m - T // 2), 'b': (W - 1 - T, 1 + T, W - 1, m - T // 2),
        'e': (1, m + T // 2, 1 + T, H - 1 - T), 'c': (W - 1 - T, m + T // 2, W - 1, H - 1 - T),
    }


RECT = rects()


def render(g, lit=1.0, ghost=0.0, dead=0.0, rnd=None):
    # dead: chance that a lit segment is almost off (aged or failing segment); ghost-lit segments are not modelled per segment
    img = [[0.0] * W for _ in range(H)]
    for s, (x0, y0, x1, y1) in RECT.items():
        v = lit if s in GLYPHS[g] else ghost
        if dead and s in GLYPHS[g] and rnd.random() < dead:
            v = 0.1
        for y in range(y0, y1):
            for x in range(x0, x1):
                img[y][x] = v
    return img


def blur(img, r):
    if r <= 0:
        return img
    out = [[0.0] * W for _ in range(H)]
    for y in range(H):
        for x in range(W):
            s = n = 0
            for yy in range(max(0, y - r), min(H, y + r + 1)):
                for xx in range(max(0, x - r), min(W, x + r + 1)):
                    s += img[yy][xx]
                    n += 1
            out[y][x] = s / n
    return out


def noisy(img, sigma, rnd):
    if sigma <= 0:
        return img
    return [[min(1.0, max(0.0, v + rnd.gauss(0, sigma))) for v in row] for row in img]


def seg_means(img, rects=RECT):
    out = {}
    for s, (x0, y0, x1, y1) in rects.items():
        px = [img[y][x] for y in range(y0, y1) for x in range(x0, x1)]
        out[s] = sum(px) / len(px)
    return out


def threshold(vals):
    # per-glyph Otsu on the 7 segment means
    v = sorted(vals)
    best, bt = -1, 0.5
    for i in range(1, len(v)):
        lo, hi = v[:i], v[i:]
        w0, w1 = len(lo) / len(v), len(hi) / len(v)
        m0, m1 = sum(lo) / len(lo), sum(hi) / len(hi)
        var = w0 * w1 * (m0 - m1) ** 2
        if var > best:
            best, bt = var, (v[i - 1] + v[i]) / 2
    if max(v) - min(v) < 0.10:  # no contrast between segments: all lit or all dark, decide on the absolute level
        return 0.5
    return bt


def decode(img, rects=RECT):
    means = seg_means(img, rects)
    t = threshold(list(means.values()))
    m = sum(1 << i for i, s in enumerate(SEGS) if means[s] > t)
    if m == 0:  # nothing lit: the decoder refuses rather than guess the nearest glyph
        return '?', m
    exact = [g for g in GLYPHS if mask(g) == m]
    if exact:
        return exact[0], m
    best = min(bin(m ^ mask(g)).count('1') for g in GLYPHS)
    near = [g for g in GLYPHS if bin(m ^ mask(g)).count('1') == best]
    return ('?' if len(near) != 1 else near[0]), m


def part1():
    table = {}
    for g in GLYPHS:
        table[g] = sorted(h for h in GLYPHS if h != g and bin(mask(g) ^ mask(h)).count('1') == 1)
    states = 1 << len(SEGS)
    named = len({mask(g) for g in GLYPHS})
    return {'states': states, 'states_that_are_a_listed_glyph': named,
            'states_that_are_not': states - named, 'one_segment_neighbours': table,
            'glyphs_with_at_least_one_neighbour': sum(1 for v in table.values() if v),
            'neighbour_pairs': sum(len(v) for v in table.values()) // 2}


LEVELS = [
    ('clean', dict(blur=0, noise=0.0, lit=1.0, ghost=0.0)),
    ('blur1', dict(blur=1, noise=0.0, lit=1.0, ghost=0.0)),
    ('noise0.10', dict(blur=1, noise=0.10, lit=1.0, ghost=0.0)),
    ('dim lit 0.6', dict(blur=1, noise=0.05, lit=0.6, ghost=0.0)),
    ('ghost 0.35', dict(blur=1, noise=0.05, lit=1.0, ghost=0.35)),
    ('dim lit 0.45', dict(blur=1, noise=0.05, lit=0.45, ghost=0.0)),
    ('ghost 0.5', dict(blur=1, noise=0.05, lit=1.0, ghost=0.5)),
    ('one dead segment chance 0.05 per lit segment', dict(blur=1, noise=0.05, lit=1.0, ghost=0.0, dead=0.05)),
    ('one dead segment chance 0.10 per lit segment', dict(blur=1, noise=0.05, lit=1.0, ghost=0.0, dead=0.10)),
    ('harder: lit 0.7 ghost 0.3 noise 0.15', dict(blur=1, noise=0.15, lit=0.7, ghost=0.3)),
    ('hard: lit 0.55 ghost 0.35 noise 0.12', dict(blur=2, noise=0.12, lit=0.55, ghost=0.35)),
]
TRIALS = 20


def part2(rects_for_decoder=RECT, seed=20261204):
    rnd = random.Random(seed)
    out = {}
    for name, p in LEVELS:
        conf = {}
        ok = tot = 0
        for g in GLYPHS:
            for _ in range(TRIALS):
                img = noisy(blur(render(g, p['lit'], p['ghost'], p.get('dead', 0.0), rnd), p['blur']), p['noise'], rnd)
                d, _m = decode(img, rects_for_decoder)
                tot += 1
                ok += d == g
                if d != g:
                    conf[(g, d)] = conf.get((g, d), 0) + 1
        top = sorted(conf.items(), key=lambda kv: -kv[1])[:8]
        out[name] = {'correct': ok, 'total': tot, 'accuracy': round(ok / tot, 4),
                     'top_confusions': [{'true': a, 'read': b, 'count': c} for (a, b), c in top],
                     'one_segment_confusions': sum(c for (a, b), c in conf.items() if b != '?' and bin(mask(a) ^ mask(b)).count('1') == 1),
                     'unreadable': sum(c for (a, b), c in conf.items() if b == '?'),
                     'all_wrong': sum(conf.values())}
    return out


def build():
    p1 = part1()
    p2 = part2()
    # negative control: a decoder that samples the wrong places must not pass the clean level
    wrong = {s: (max(0, x0 - 6), y0, max(1, x1 - 6), y1) for s, (x0, y0, x1, y1) in RECT.items()}
    wrong = {s: (0, 0, 4, 4) if i % 2 else (W - 4, H - 4, W, H) for i, s in enumerate(SEGS)}
    ctrl = part2(wrong)['clean']['accuracy']
    return {'note': 'synthetic glyphs, not real photos; baseline for a later real-photo pass',
            'seed': 20261204, 'trials_per_glyph_per_level': TRIALS, 'glyphs': len(GLYPHS),
            'convention': 'standard shapes: 6 and 9 carry their tail, 7 has 3 segments; makers differ',
            'part1': p1, 'part2': p2, 'negative_control_wrong_sampling_clean_accuracy': ctrl}


def md(d):
    p1, p2 = d['part1'], d['part2']
    L = ['# Seven-segment baseline (synthetic)', '',
         'Synthetic glyphs only. Not a test of the Worker reader or of any real photo. Seed %d, %d trials per glyph per level, %d glyphs.' % (d['seed'], d['trials_per_glyph_per_level'], d['glyphs']), '',
         '## Part 1: structure (exact)', '',
         '- %d of %d segment states are a listed glyph; %d are not.' % (p1['states_that_are_a_listed_glyph'], p1['states'], p1['states_that_are_not']),
         '- %d of %d glyphs have at least one glyph exactly one segment away; %d such pairs.' % (p1['glyphs_with_at_least_one_neighbour'], d['glyphs'], p1['neighbour_pairs']), '',
         '| glyph | one segment away |', '|---|---|']
    for g, v in p1['one_segment_neighbours'].items():
        L.append('| %s | %s |' % (g, ' '.join(v) or '-'))
    L += ['', '## Part 2: decoder under degradation', '', '| level | correct | accuracy | one-segment confusions | unreadable |', '|---|---|---|---|---|']
    for k, v in p2.items():
        L.append('| %s | %d/%d | %.4f | %d | %d |' % (k, v['correct'], v['total'], v['accuracy'], v['one_segment_confusions'], v['unreadable']))
    key = 'one dead segment chance 0.10 per lit segment'
    L += ['', 'Top confusions with a dead segment (chance 0.10 per lit segment):', '']
    for c in p2[key]['top_confusions']:
        L.append('- %s read as %s: %d' % (c['true'], c['read'], c['count']))
    L += ['', 'Reading the numbers: global dimming, blur and noise alone do not make this decoder confuse glyphs. A failing segment does. Most of the time the result is a segment pattern that is not a listed glyph, so the decoder says ? (unreadable). Some of the time it is a real one-segment neighbour from part 1, and then the read is wrong without any warning. An all-lit 8 has no unlit segment to compare against, so in dim light it is unreadable rather than wrong. The decoder also says ? when nothing is lit or the nearest glyph is a tie.', '',
         'Negative control (decoder samples the wrong places), clean accuracy: %.4f' % d['negative_control_wrong_sampling_clean_accuracy'], '']
    return '\n'.join(L)


if __name__ == '__main__':
    d = build()
    root = Path(__file__).resolve().parent
    if '--check' in sys.argv:
        old = json.loads((root / 'seg7_baseline.json').read_text())
        if old != d:
            print('SEG7 BASELINE STALE')
            sys.exit(1)
        print('SEG7 BASELINE CURRENT')
    elif '--write' in sys.argv:
        (root / 'seg7_baseline.json').write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
        (root / 'SEG7_BASELINE.md').write_text(md(d))
        print('written')
    else:
        print(md(d))
