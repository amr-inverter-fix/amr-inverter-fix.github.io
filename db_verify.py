#!/usr/bin/env python3
"""Regression test: read every record back from the DB and compare with the JS snapshot, field by field.
Usage: python3 db_verify.py SNAPSHOT.json DB"""
import json, sqlite3, sys
snap = json.load(open(sys.argv[1], encoding='utf-8')); db = sqlite3.connect(sys.argv[2])
bad = 0
src = {r[0]: {'name': r[1], 'doc': r[2], 'url': r[3], 'extra': r[4]} for r in db.execute('SELECT * FROM sources')}
for k, s in snap['src'].items():
    d = src.get(k)
    if not d or any(d[x] != s.get(x) for x in ('name', 'doc', 'url')) or json.loads(d['extra'] or '{}') != {x: s[x] for x in s if x not in ('name', 'doc', 'url')}: bad += 1; print('SRC MISMATCH', k)
if len(src) != len(snap['src']): bad += 1; print('source count')
rows = db.execute('SELECT id,source_id,code,name,category,verification,has_aliases FROM faults ORDER BY id').fetchall()
if len(rows) != len(snap['faults']): bad += 1; print('record count', len(rows), len(snap['faults']))
steps, ali = {}, {}
for i, p, t in db.execute('SELECT fault_id,pos,text FROM steps ORDER BY fault_id,pos'): steps.setdefault(i, []).append(t)
for i, p, t in db.execute('SELECT fault_id,pos,alias FROM aliases ORDER BY fault_id,pos'): ali.setdefault(i, []).append(t)
for r, f in zip(rows, snap['faults']):
    got = {'b': r[1], 'c': r[2], 'n': r[3], 'k': r[4], 's': steps.get(r[0], []), 'a': (ali.get(r[0], []) if r[6] else None), 'v': r[5]}
    if got != f: bad += 1; print('MISMATCH id', r[0], f['b'], f['c'])
print('records compared:', len(rows), 'mismatches:', bad)
sys.exit(1 if bad else 0)
