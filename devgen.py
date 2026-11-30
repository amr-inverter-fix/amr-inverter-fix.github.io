# Regenerates dev-data.json fields that must follow the real state. Called by docsN.py on every release.
import json,re,sqlite3,datetime
import os
R=os.path.dirname(os.path.abspath(__file__))+'/'
d=json.load(open(R+'dev-data.json'))
c=sqlite3.connect(R+'inverterfix.db')
cnt=dict(c.execute("select verification,count(*) from faults group by 1").fetchall())
tot=sum(cnt.values())
brands=c.execute("select count(distinct source_id) from faults").fetchone()[0]
nocode=c.execute("select count(*) from faults where code is null or code=''").fetchone()[0]
cl=open(R+'CHANGELOG.md').read()
ents=re.findall(r'^## (Release [\d.]+) \((\d{4}-\d\d-\d\d), build (r\d+)\)\n(.*?)(?=\n- Verification column|\n## |\Z)',cl,re.M|re.S)
rel,date,build,_=ents[0]
now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=2)))
d['version']=rel
d['build']=now.strftime('%Y-%m-%d')+'-'+build
d['updated']=now.strftime('%Y-%m-%dT%H:%M:%S+02:00')
d['db'].update({'records':tot,'brands':brands,'records_without_code':nocode,'source':'inverterfix.db counted by devgen.py at release %s (%s)'%(rel,build)})
v=d['verification']
for k in 'VATCBN': v[k]=cnt.get(k,0)
v['checked_by_text']=cnt.get('V',0)+cnt.get('A',0)
v['total']=tot
v['source']='inverterfix.db verification column, counted by devgen.py at release %s (%s)'%(rel,build)
d['releases']=[{'v':r,'date':dt,'build':b,'note':re.sub(r'\s+',' ',n.strip())[:160]} for r,dt,b,n in ents[:12]]
d['open_issues']=[x for x in d['open_issues'] if not re.search(r'records not yet|Verification statuses|possible real duplicate',x)]
d['open_issues']+=['%d records not yet matched to an official page (N), %d at A, %d at T (no official English source)'%(cnt.get('N',0),cnt.get('A',0),cnt.get('T',0))]
d['next']=[x for x in d['next'] if not re.search(r'not-yet-checked|Phase 3',x)]

# tests from TEST_REPORT.md (structured table rows ending pass/fail) and round sections
TL=open(R+'TEST_REPORT.md').read().split('\n')
tp=tf=0
for l in TL:
    if l.startswith('|'):
        cc=[x.strip().lower() for x in l.strip('|').split('|')]
        if cc[-1]=='pass': tp+=1
        elif cc[-1]=='fail': tf+=1
rounds=[l for l in TL if re.match(r'^## r\d+ ',l)]
d['tests_run']=tp+tf;d['tests_passed']=tp;d['tests_failed']=tf
d['test_rounds_logged']=len(rounds)
d['last_test_run']=rounds[-1][3:].split(' ')[0]+' '+(re.search(r'\((\d{4}-\d\d-\d\d)',rounds[-1]) or [0,''])[1] if rounds else ''
cur=None;lastp=None
for l in TL:
    if re.match(r'^## r\d+ ',l): cur=l
    if cur and 'db_verify 0 mismatches' in l: lastp=cur
d['last_full_pass']=(lastp[3:].strip()+': db_check OK, db_verify 0 mismatches') if lastp else 'none logged'
# improvements from CHANGELOG, newest first
imp=[]
for r,dt,b,n in ents[:15]:
    t=re.sub(r'\s+',' ',n.strip()); t=re.split(r'(?<=\.)\s',t)[0]; t=(t[:110].rsplit(' ',1)[0]+' ...') if len(t)>115 else t
    imp.append('%s (%s): %s'%(r,b,t))
d['improvements_done']=imp
json.dump(d,open(R+'dev-data.json','w'),ensure_ascii=False,indent=1)
print('devgen',rel,build,tot,brands,cnt)
