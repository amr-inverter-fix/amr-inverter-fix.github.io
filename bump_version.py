# Release version bump in one place: raises the service worker cache number in sw.js by 1 and sets the footer build label in app.js to the new release build (rNNN) and that cache name.
# Usage: python3 bump_version.py REL_BUILD_NUMBER   (e.g. 170 for build r170). Run once per release; it refuses to run twice for the same build.
import os,re,sys,datetime
R=os.path.dirname(os.path.abspath(__file__))+'/'
rel=int(sys.argv[1]);sw=open(R+'sw.js').read();app=open(R+'app.js').read()
m=re.search(r"build (\d{4}-\d\d-\d\d)-r(\d+) \(sw (inv-v\d+)\)",app);assert m,'footer label not found'
assert int(m.group(2))==rel-1,'footer is at r%s, expected r%d before bumping to r%d (run once per release)'%(m.group(2),rel-1,rel)
n=int(re.search(r"var V='inv-v(\d+)'",sw).group(1));assert 'inv-v%d'%n==m.group(3),'sw.js and footer cache names already disagree'
new='inv-v%d'%(n+1);day=datetime.date.today().isoformat()
open(R+'sw.js','w').write(sw.replace("var V='inv-v%d'"%n,"var V='%s'"%new,1))
open(R+'app.js','w').write(app.replace(m.group(0),'build %s-r%d (sw %s)'%(day,rel,new),1))
print('bumped to r%d, sw %s, date %s'%(rel,new,day))
