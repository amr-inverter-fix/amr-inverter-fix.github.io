#!/usr/bin/env python3
"""Regression test: read every record back from the DB and compare with the JS snapshot, field by field.
Usage: python3 db_verify.py SNAPSHOT.json DB"""
import json, sqlite3, sys, hashlib
from pathlib import Path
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
# Verify generated metadata too. Empty source fields must stay empty, never invented.
meta = json.loads((Path(__file__).resolve().parent / 'source_meta.json').read_text())
source_rows = db.execute('SELECT source_id,manual_version,manual_date,meta_basis FROM sources').fetchall()
for sid, version, date, basis in source_rows:
    expected = meta.get(sid, {})
    if (version, date, basis) != (expected.get('manual_version'), expected.get('manual_date'), expected.get('basis')):
        bad += 1; print('SOURCE METADATA MISMATCH', sid)
# Expected model/source_page/cause come from the fault_meta.json overlay (absent = must be None).
ov_path = Path(__file__).resolve().parent / 'fault_meta.json'
overlay = json.loads(ov_path.read_text()) if ov_path.exists() else {}
metadata_rows = db.execute('SELECT id,uid,cause,model,source_page,model_confirmed,review_method FROM faults ORDER BY id').fetchall()
for row, fault in zip(metadata_rows, snap['faults']):
    uid = hashlib.sha1(('%s|%s|%s' % (fault['b'], fault['c'], fault['n'])).encode('utf-8')).hexdigest()[:12]
    ov = overlay.get(fault['b'], {})
    recs = ov.get('records', {})
    # a name:<exact record name> key always wins; otherwise coded records use their code key
    rec = recs.get('name:' + fault['n'], recs.get(fault['c'] if fault['c'] else 'name:' + fault['n'], {}))
    expected = (uid, rec.get('cause'), ov.get('model'), rec.get('page'), 0, 'manual_comparison' if fault['v'] == 'V' else None)
    if tuple(row[1:]) != expected:
        bad += 1; print('FAULT METADATA MISMATCH id', row[0])
if db.execute('PRAGMA user_version').fetchone()[0] != 3:
    bad += 1; print('SCHEMA VERSION MISMATCH')
print('metadata compared:', len(metadata_rows), 'faults,', len(source_rows), 'sources')
print('records compared:', len(rows), 'mismatches:', bad)
sys.exit(1 if bad else 0)
