#!/usr/bin/env python3
"""Build inverterfix.db (SQLite) from the canonical JSON snapshot. Reproducible: fixed order, no timestamps.
Usage: python3 db_build.py SNAPSHOT.json OUT.db"""
import json, sqlite3, sys, os, hashlib
snap = json.load(open(sys.argv[1], encoding='utf-8')); out = sys.argv[2]
if os.path.exists(out): os.remove(out)
db = sqlite3.connect(out)
db.executescript("""
PRAGMA journal_mode=OFF; PRAGMA page_size=4096; PRAGMA user_version=3;
CREATE TABLE sources(source_id TEXT PRIMARY KEY, name TEXT NOT NULL, doc TEXT, url TEXT, extra TEXT, manual_version TEXT, manual_date TEXT, meta_basis TEXT);
CREATE TABLE faults(id INTEGER PRIMARY KEY, source_id TEXT NOT NULL REFERENCES sources(source_id), code TEXT NOT NULL,
  name TEXT NOT NULL, category TEXT NOT NULL, cause TEXT, model TEXT, source_page TEXT,
  verification TEXT NOT NULL DEFAULT 'N' CHECK(verification IN ('V','A','T','C','B','N')), has_aliases INTEGER NOT NULL DEFAULT 0,
  uid TEXT NOT NULL, model_confirmed INTEGER NOT NULL DEFAULT 0, review_method TEXT);
CREATE TABLE steps(fault_id INTEGER NOT NULL REFERENCES faults(id), pos INTEGER NOT NULL, text TEXT NOT NULL, PRIMARY KEY(fault_id,pos)) WITHOUT ROWID;
CREATE TABLE aliases(fault_id INTEGER NOT NULL REFERENCES faults(id), pos INTEGER NOT NULL, alias TEXT NOT NULL, PRIMARY KEY(fault_id,pos)) WITHOUT ROWID;
CREATE INDEX faults_code ON faults(code); CREATE INDEX faults_src ON faults(source_id);
""")
known = {'name', 'doc', 'url'}
meta = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'source_meta.json'), encoding='utf-8'))
for k, s in snap['src'].items():
    extra = {x: s[x] for x in s if x not in known}
    db.execute('INSERT INTO sources VALUES(?,?,?,?,?,?,?,?)', (k, s['name'], s.get('doc'), s.get('url'), json.dumps(extra, ensure_ascii=False, sort_keys=True) if extra else None, meta.get(k, {}).get('manual_version'), meta.get(k, {}).get('manual_date'), meta.get(k, {}).get('basis')))
# Optional per-record metadata overlay (fault_meta.json next to this script):
# {"<source_id>": {"model": str, "records": {"<code>": {"page": str, "cause": str}}}}
# Build FAILS on any overlay entry that does not match an existing (source_id, code) record.
overlay_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fault_meta.json')
overlay = json.load(open(overlay_path, encoding='utf-8')) if os.path.exists(overlay_path) else {}
valid = {}
valid_names = {}
for f in snap['faults']:
    valid.setdefault(f['b'], set()).add(f['c'])
    valid_names.setdefault(f['b'], set()).add(f['n'])
for sid, ov in overlay.items():
    if sid not in valid: raise SystemExit('fault_meta overlay: unknown source ' + sid)
    for code in ov.get('records', {}):
        if code in valid[sid]: continue
        # records with an empty code are keyed as 'name:<exact record name>'
        if code.startswith('name:') and code[5:] in valid_names[sid]: continue
        raise SystemExit('fault_meta overlay: unknown code %s for %s' % (code, sid))
for i, f in enumerate(snap['faults'], 1):
    uid = hashlib.sha1(('%s|%s|%s' % (f['b'], f['c'], f['n'])).encode('utf-8')).hexdigest()[:12]
    ov = overlay.get(f['b'], {})
    recs = ov.get('records', {})
    # a name:<exact record name> key always wins; otherwise coded records use their code key
    rec = recs.get('name:' + f['n'], recs.get(f['c'] if f['c'] else 'name:' + f['n'], {}))
    db.execute('INSERT INTO faults(id,source_id,code,name,category,verification,has_aliases,uid,model_confirmed,review_method,model,source_page,cause) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)', (i, f['b'], f['c'], f['n'], f['k'], f['v'], 0 if f['a'] is None else 1, uid, 0, 'manual_comparison' if f['v'] == 'V' else None, ov.get('model'), rec.get('page'), rec.get('cause')))
    for p, t in enumerate(f['s']): db.execute('INSERT INTO steps VALUES(?,?,?)', (i, p, t))
    for p, t in enumerate(f['a'] or []): db.execute('INSERT INTO aliases VALUES(?,?,?)', (i, p, t))
db.commit(); db.execute('VACUUM'); db.close()
print('built', out, os.path.getsize(out), 'bytes')
