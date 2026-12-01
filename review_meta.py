"""Source-level review facts (not per record). Each value is quoted from the CHANGELOG
entry of the release in which that source was compared with its official manual.
Usage: python3 review_meta.py --apply | --check"""
import json,re,sys
SRC={ # key: (release, verbatim quote from that release's CHANGELOG text)
'huawei':('2.82','EDOC1100345192'),'growattspf':('2.83','fault reference table and troubleshooting table'),
'sungrow':('2.76','SG2-8K G2 Premium Error List V1.3'),'lux':('2.75','section 6.1.3'),
'deyeus':('2.74','Chart 7-1'),'sunsynk':('2.73','error table'),
'axpert':('2.66','fault list p40, warning list p41, Trouble Shooting table p45'),
'hoymiles':('2.53','section 6.1 Troubleshooting List'),'refusol':('2.52','alarm table, IDs 01 to 69'),
'invt':('2.51','Table 7-1 fault codes and Table 7-2 alarm codes'),'steca':('2.49','section 7.5 List of Fault Messages'),
'abb':('2.46','chapter 8 Alarm Messages'),'srne':('2.48','7.1 Fault Codes'),
'sofar':('2.68','Table 7-1'),'solark':('2.67','error code table'),'growattxh':('2.65','sections 11.2 to 11.4'),
'schneider':('2.63','tables 5-3 and 5-4'),'studer':('2.69','Troubleshooting table'),
'eg4':('2.72','sections 4.3.1 and 4.4'),'deye':('2.64','Chart 7-1'),
'zcs':('2.95','section 6'),'zcs1ph':('2.97','section 12'),'kostal':('2.45','event list'),
}
def blocks():
    b={};cur=None
    for l in open('CHANGELOG.md',encoding='utf-8').read().split('\n'):
        m=re.match(r'## Release (\S+) \((\d{4}-\d\d-\d\d)',l)
        if m: cur=m.group(1);b[cur]=[m.group(2),'']; continue
        if cur: b[cur][1]+=l+'\n'
    return b
def main(mode):
    meta=json.load(open('source_meta.json',encoding='utf-8')); b=blocks(); bad=[]
    for k,(rel,q) in SRC.items():
        if k not in meta: bad.append(k+' not in source_meta'); continue
        if rel not in b or q not in b[rel][1]: bad.append(k+' quote not in release '+rel); continue
        if mode=='apply':
            meta[k].update(review_release=rel,review_date=b[rel][0],review_section=q,review_scope='source level, from the CHANGELOG entry of that release; not per record')
    if mode=='apply' and not bad: json.dump(meta,open('source_meta.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    if mode=='check':
        for k,m in meta.items():
            if 'review_release' in m:
                rel=m['review_release']
                if rel not in b or m['review_section'] not in b[rel][1] or b[rel][0]!=m['review_date']: bad.append(k+' stored review fields not backed by CHANGELOG')
    n=sum('review_release' in m for m in meta.values())
    print('BAD',bad) if bad else print('OK',n,'sources with review fields')
    return 1 if bad else 0
sys.exit(main('apply' if '--apply' in sys.argv else 'check'))
