#!/usr/bin/env python3
"""Fails (exit 1) if current-state numbers disagree between files. Run from repo root."""
import json, re, sqlite3, sys, glob
bad=[]
st=json.load(open('current_status.json')); dd=json.load(open('dev-data.json'))
db=sqlite3.connect('inverterfix.db')
n=db.execute('select count(*) from faults').fetchone()[0]; b=db.execute('select count(*) from sources').fetchone()[0]
dbver=dict(db.execute("select verification,count(*) from faults group by 1"))
def eq(a,x,y):
    if x!=y: bad.append('%s: %r != %r'%(a,x,y))
eq('records js vs sqlite',st['records_js'],n); eq('records status vs sqlite',st['records_sqlite'],n)
eq('brands js vs sqlite',st['brands_js'],b)
eq('dev-data records',dd['db']['records'],n); eq('dev-data brands',dd['db']['brands'],b)
for k in 'VATCBN':
    eq('verification '+k+' js vs sqlite',st['verification_js'][k],dbver.get(k,0))
    eq('dev-data verification '+k,dd['verification'][k],dbver.get(k,0))
eq('version dev-data vs status',dd['version'],st['version']); eq('build dev-data vs status',dd['build'],st['build'])
sw=open('sw.js').read(); eq('sw cache vs status',re.search(r"var V='([^']+)'",sw).group(1),st['sw_cache'])
app=open('app.js').read(); rn=re.search(r'r(\d+)$',st['build']).group(1)
if ('r'+rn) not in app: bad.append('app.js build label r%s missing'%rn)
m=re.search(r"build (\d{4}-\d\d-\d\d-r\d+) \(sw (inv-v\d+)\)",app)
if not m: bad.append('app.js footer build label not found')
else:
    eq('footer build vs dev-data',m.group(1),st['build']); eq('footer sw vs sw.js',m.group(2),st['sw_cache'])
# stale-number scan: files that are not historical must not state other record counts
hist=re.compile(r'HISTORICAL',re.I)
HL=json.load(open('historical_reports.json'))['files']
for f in ['HANDOFF.md','ROADMAP.md','CURRENT_STATUS.md','README.md']:
    try: t=open(f).read()
    except Exception: continue
    for m in re.finditer(r'(\d{3,4}) (records|faults)',t):
        if int(m.group(1))!=n and not hist.search(t[:400]): bad.append('%s states %s but data has %d'%(f,m.group(0),n))
for f in ['db_quality_report.json','retrieval_metrics.json','RELEASE_NOTES.md','INVERTER_FIX_TEST_REPORT.md','DEVELOPMENT_PROGRESS.md','INVERTER_FIX_ENGINEERING_AUDIT.md']:
    t=open(f).read(600)
    if f not in HL and not hist.search(t): bad.append(f+' has no HISTORICAL banner')
qc=json.load(open('db_quality_current.json'))
if qc['total_records']!=n or qc['verification_counts']!={k:dbver.get(k,0) for k in 'VATCBN'} or sum(v['records'] for v in qc['per_source'].values())!=n: bad.append('db_quality_current.json does not match the data')
# dedup guard (Master Directive 2026-12-02 section 2): no true duplicate records may exist.
# A true duplicate = same brand AND same code AND same name. Fault/Warning pairs that share a
# number (axpert F01/W01) differ by name and are legitimate; records whose manual lists no code
# are compared by brand+name only. Shared generic step text across different faults is allowed.
dup=db.execute("select source_id,lower(code),lower(name),count(*) c from faults where code<>'' group by 1,2,3 having c>1").fetchall()
if dup: bad.append('duplicate brand+code+name records: %r'%(dup[:5],))
dupnc=db.execute("select source_id,lower(name),count(*) c from faults where code='' group by 1,2 having c>1").fetchall()
if dupnc: bad.append('duplicate no-code brand+name records: %r'%(dupnc[:5],))
if bad:
    print('CONSISTENCY FAIL'); [print(' -',x) for x in bad]; sys.exit(1)
print('CONSISTENCY OK records',n,'brands',b,dbver)
