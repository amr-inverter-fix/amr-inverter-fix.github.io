#!/usr/bin/env python3
"""CI checks for Inverter Fix. Exit 1 if any hard check fails. Warnings (source link reachability) are printed, not fatal."""
import glob, json, os, re, sqlite3, subprocess, sys, urllib.request
fails=[]; res=[]
def ok(n,c,detail=''):
    res.append(('PASS' if c else 'FAIL',n,detail))
    if not c: fails.append(n)
def run(cmd):
    p=subprocess.run(cmd,shell=True,capture_output=True,text=True); return p.returncode,(p.stdout+p.stderr).strip()
js=sorted(glob.glob('*.js'))
bad=[f for f in js if f!='sqljs.js' and run('node --check '+f)[0]!=0]
ok('1 JS syntax (%d files)'%len(js),not bad,str(bad))
badj=[]
for f in glob.glob('*.json')+['manifest.webmanifest']:
    try: json.load(open(f,encoding='utf-8'))
    except Exception as e: badj.append(f)
ok('2 JSON files parse',not badj,str(badj))
db=sqlite3.connect('inverterfix.db')
ok('3 SQLite integrity',db.execute('pragma integrity_check').fetchone()[0]=='ok')
rc,o=run('node db_export_js.js /tmp/_snap.json && python3 db_verify.py /tmp/_snap.json inverterfix.db')
ok('4 SQLite equals source data',rc==0 and 'mismatches: 0' in o,o.splitlines()[-1] if o else '')
rc,o=run('python3 db_verify_test.py')
ok('4b DB metadata negative controls',rc==0 and 'PASS 11/11' in o,o.splitlines()[-1] if o else '')
n=db.execute('select count(*) from faults').fetchone()[0]
nid=db.execute('select count(distinct id) from faults').fetchone()[0]
orphan=db.execute('select count(*) from faults where source_id not in (select source_id from sources)').fetchone()[0]
nostep=db.execute('select count(*) from faults where id not in (select fault_id from steps)').fetchone()[0]
ok('5 no duplicate ids, orphans or empty-step records',n==nid and orphan==0 and nostep==0,'records %d ids %d orphan %d nosteps %d'%(n,nid,orphan,nostep))
uid=db.execute('select count(distinct uid),count(*) from faults where uid is not null and uid!=""').fetchone()
ok('5b every record has a unique stable uid',uid[0]==uid[1]==n,str(uid))
nm=db.execute('select count(*) from faults where model_confirmed=1').fetchone()[0]
ok('3b model_confirmed only set with a model value',db.execute('select count(*) from faults where model_confirmed=1 and (model is null or model="")').fetchone()[0]==0,'confirmed %d'%nm)
badv=db.execute("select count(*) from faults where verification not in ('V','A','T','C','B','N')").fetchone()[0]
ok('7 verification classes valid',badv==0)
sw=open('sw.js').read(); m=re.search(r"var FILES=\[(.*?)\]",sw,re.S)
files=[x.lstrip('./') for x in re.findall(r"'([^']*)'",m.group(1))] if m else []
miss=[f for f in files if f and not os.path.exists(f)]
ok('10 service worker file list exists (%d)'%len(files),m is not None and not miss,str(miss))
rc,o=run('python3 generate_reports.py --check && python3 consistency_check.py')
ok('13/15 report regeneration check (isolated, no overwrite) and consistency',rc==0,o.splitlines()[-1] if o else '')
pat=re.compile(r'(AIza[0-9A-Za-z_\-]{30,}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-[0-9A-Za-z\-]{20,})')
hits=[]
for f in glob.glob('*.js')+glob.glob('*.md')+glob.glob('*.json')+glob.glob('*.html')+glob.glob('*.py')+glob.glob('.github/workflows/*'):
    if f=='ci_checks.py' or f=='sqljs.js': continue
    if pat.search(open(f,encoding='utf-8',errors='ignore').read()): hits.append(f)
ok('14 no API keys or secrets in files',not hits,str(hits))
rc1,o1=run('python3 conflict_report.py --unexplained'); rc2,o2=run('python3 conflict_report.py --check')
ok('4 conflict report: 0 unexplained same-code conflicts and CONFLICT_REPORT.md is current',rc1==0 and o1.strip()=='0' and rc2==0,'unexplained '+o1.strip()+' report_current '+str(rc2==0))
meta=json.load(open('source_meta.json',encoding='utf-8')); bad=[]
for k,m in meta.items():
    r=db.execute('select doc,url,manual_version,manual_date from sources where source_id=?',(k,)).fetchone()
    if not r: bad.append(k+' missing source'); continue
    ev=m.get('evidence')
    for i,f in ((2,'manual_version'),(3,'manual_date')):
        if not m.get(f): continue
        if r[i]!=m[f]: bad.append(k+' '+f+' not in DB')
        elif ev=='doc_text' and m[f] not in (r[0] or ''): bad.append(k+' '+f+' not in doc text')
        elif ev=='url_filename' and m[f] not in (r[1] or ''): bad.append(k+' '+f+' not in url')
        elif ev=='pdf_cover' and m[f] not in m.get('cover_quote',''): bad.append(k+' '+f+' not in cover quote')
        elif ev not in ('doc_text','url_filename','pdf_cover'): bad.append(k+' unknown evidence')
ok('16 source manual version/date: every value is in the DB and appears verbatim in its recorded evidence (doc text, url file name or quoted PDF cover) (%d sources)'%len(meta),not bad,str(bad))
rcr,outr=run('python3 review_meta.py --check')
ok('17 source-level review date and section: every stored value is backed by the CHANGELOG entry of its release (regression: review_meta.py, altered value fails)',rcr==0,outr.strip()[:300])
# warn-only: source link reachability
urls=sorted({u for (u,) in db.execute("select url from sources where url like 'http%'")})
dead=[]
for u in urls:
    try:
        r=urllib.request.Request(u,method='HEAD',headers={'User-Agent':'Mozilla/5.0'}); urllib.request.urlopen(r,timeout=15)
    except Exception as e:
        dead.append(u[:80])
res.append(('WARN','6 source links reachable (%d checked, warn only: some official sites block bots)'%len(urls),'%d not reachable: %s'%(len(dead),', '.join(dead))))
for r in res: print(*r)
try:
    import datetime as _dt
    _sha=subprocess.run(['git','rev-parse','HEAD'],capture_output=True,text=True).stdout.strip()
    json.dump({'run_at':_dt.datetime.now().astimezone().isoformat(timespec='seconds'),'base_commit':_sha,'items':[{'status':r[0],'name':r[1]} for r in res],'pass':sum(1 for r in res if r[0]=='PASS'),'warn':sum(1 for r in res if r[0]=='WARN'),'fail':sum(1 for r in res if r[0]=='FAIL'),'note':'written by ci_checks.py at its last local or CI run; not run on a phone'},open('ci_last_run.json','w'),ensure_ascii=False,indent=1)
except Exception as _e: print('ci_last_run.json not written',_e)
print('NOT RUN HERE: 8 search tests, 9 wrong-diagnosis tests, 11 UI JS errors (need Chrome; run by ui_matrix_test.js in the required ci-browser-ui workflow), 12 report generation in browser, 15 final build test')
if fails: print('CI FAIL',fails); sys.exit(1)
print('CI OK')
