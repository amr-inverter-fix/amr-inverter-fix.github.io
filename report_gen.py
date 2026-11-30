#!/usr/bin/env python3
"""Single generator for current-state numbers. Run from repo root after the data build.
Source of truth: data*.js + verif.js (evaluated by db_export_js.js) and inverterfix.db.
Writes current_status.json and CURRENT_STATUS.md. Nothing is typed by hand."""
import json, subprocess, sqlite3, re, datetime, collections, os, sys
subprocess.run(['node','db_export_js.js','/tmp/_snap_rg.json'],check=True,capture_output=True)
snap=json.load(open('/tmp/_snap_rg.json'))
db=sqlite3.connect('inverterfix.db')
dd=json.load(open('dev-data.json'))
ver=collections.Counter(f['v'] for f in snap['faults'])
dbver=dict(db.execute("select verification,count(*) from faults group by 1"))
sw=open('sw.js').read(); swv=re.search(r"var V='([^']+)'",sw).group(1)
try: sha=subprocess.run(['git','rev-parse','HEAD'],capture_output=True,text=True).stdout.strip()
except Exception: sha=''
st={
 'generated_at':datetime.datetime.now().astimezone().isoformat(timespec='seconds'),
 'version':dd['version'],'build':dd['build'],'sw_cache':swv,
 'base_commit':sha,'base_commit_note':'commit the release was built on (its parent); the release commit SHA exists only after the commit',
 'records_js':len(snap['faults']),'records_sqlite':db.execute('select count(*) from faults').fetchone()[0],
 'brands_js':len(snap['src']),'brands_sqlite':db.execute('select count(*) from sources').fetchone()[0],
 'verification_js':{k:ver.get(k,0) for k in 'VATCBN'},'verification_sqlite':{k:dbver.get(k,0) for k in 'VATCBN'},
 'records_without_code':sum(1 for f in snap['faults'] if not f['c']),
 'generator':'report_gen.py','status':'CURRENT'}
json.dump(st,open('current_status.json','w'),indent=1)
md=['# Current status (generated, do not edit by hand)','',
 'Generated %s by report_gen.py. Version %s, build %s, service worker cache %s, base commit %s.'%(st['generated_at'],st['version'],st['build'],swv,sha[:12] or 'n/a'),'',
 '- Records: %d (SQLite %d). Brands: %d.'%(st['records_js'],st['records_sqlite'],st['brands_js']),
 '- Verification (V/A/T/C/B/N): '+' / '.join('%s %d'%(k,st['verification_js'][k]) for k in 'VATCBN'),
 '- Records without an error code: %d.'%st['records_without_code'],'',
 'Every other report file is either generated from the same data or carries a HISTORICAL banner. consistency_check.py compares them.']
open('CURRENT_STATUS.md','w').write('\n'.join(md)+'\n')
print('report_gen OK',st['records_js'],st['brands_js'],st['verification_js'])
