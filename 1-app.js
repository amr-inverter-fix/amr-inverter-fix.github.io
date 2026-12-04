// Copyright (c) 2026 Eng. Amr Abdelhamid. All rights reserved. See LICENSE.
(function(){
'use strict';
var KB=window.KB, F=KB.faults, SRC=KB.src;
var CATS={grid:'الشبكة (جهد/تردد/فصل)',insulation:'عزل / تسرب أرضي / تأريض',pvdc:'دخل الألواح (PV/DC)',temp:'حرارة',fan:'مراوح',arc:'قوس كهربي (Arc)',internal:'عطل داخلي (غالبًا للدعم الفني)',comm:'اتصال',battery:'البطارية',load:'الخرج / الحمل الزائد',other:'أخرى'};
var TECH={arc:1,insulation:1,internal:1};
var SEV={arc:'h',insulation:'h',pvdc:'m',internal:'m',temp:'m',fan:'m',battery:'m',load:'m',grid:'l',comm:'l',other:'m'};
var SEVL={h:'خطورة عالية',m:'خطورة متوسطة',l:'خطورة منخفضة'};
var SEVT={h:['<i class="dot d-r"></i>','أولوية عالية: ممكن يكون فيه خطر كهرباء أو حريق. ما تلمسش الجهاز، وكلّم فني مؤهل.'],m:['<i class="dot d-o"></i>','محتاج فني يفحصه. لو العطل متكرر سيب الجهاز مفصول.'],l:['<i class="dot d-g"></i>','غالبًا مؤقت أو من الشبكة. راقب الجهاز، ولو استمر كلّم فني.']};
var BRAND_KW={sofarep:['sofar','hyd-ep','hyd 3000-ep','hyd3000-ep','hyd 3-6k','hyd3-6k','hyd 5000-ep','hyd 6000-ep','3-6k-ep'],solaxg2:['solax','x3-pro g2','x3 pro g2','x3-pro','x3 pro','x3pro','tzfault','gridlostfault'],afore:['afore'],steca:['steca','stecagrid'],kaco:['kaco','blueplanet'],refusol:['refusol','refu sol'],solplanet:['solplanet','aiswei'],sunsynk:['sunsynk','sun synk'],invt:['invt','imars','xg100','xg110','xg125'],solark:['sol-ark','solark','sol ark','12k-2p'],fronius:['fronius','symo','primo','eco 25','gen24','tauro'],abb:['abb','fimer','power-one','power one','aurora','uno-dm','uno dm'],must:['must','pv1800','ph1800','pv3500','ph3000'],schneider:['schneider','conext','xantrex'],felicity:['felicity','ivem','ivpm','ivgm'],sungrow:['sungrow','sg2','sg5','sg8','sg10','sg110','sh5','sh10'],huawei:['huawei','sun2000','fusionsolar','fusion solar'],epever:['epever','ipower','ip350','ip500','ip1000','ip1500','ip2000'],studer:['studer','xtender','xth-','xtm-','xts-','rcc-02'],cps:['cps ','chint','sca36','sca50','sca100','sca25'],apsystems:['apsystems','aps ','ds3','ds3-l','ds3-s','ds3d','ecu','ema manager'],epeverup:['epever','upower','up-hi','up hi','up2000','up3000','up5000','hm6021','hm5041','hm8041','hm10021'],enphase:['enphase','iq7','iq 7','iq7+','iq7x','iq7a','envoy','microinverter','micro inverter'],growattsph:['growatt','sph','sph 3000','sph 3600','sph 4000','sph 4600','sph 5000','sph 6000','tl-hu','tl-hub','hub','shinewilan'],growattxh:['growatt','tl-xh','min 2500','min 3000','min 3600','min 4200','min 4600','min 5000','min 6000','xh2'],growattspf:['growatt','spf 3500','spf 5000','spf3500','spf5000','spf 3000','growatt spf'],growatt:['growatt','shinebus','shine','mod ','mic ','min '],kstar:['kstar','e4kt','e5kt','e6kt'],alphaess:['alpha ess','alphaess','smile-t10','smile t10','alpha-ess'],zcs:['zcs','azzurro','zucchetti','hyd5000','hyd 5000','hyd20000','hyd 20000','hyd5000-zss','hyd-zss','zss'],zcs1ph:['hyd3000','hyd 3000','hyd6000','hyd 6000','zp1','hyd3000-zp1'],axpert:['axpert','voltronic','mppsolar','mpp solar','vm iii','infini'],solax:['solax','x1-hyb','x3-hyb','x1 hybrid','x3 hybrid','x1-boost','x3-pro','x3 pro'],sma:['sma','sunny boy','sunny tripower','sunnyboy','tripower'],goodwe:['goodwe','good we','sems portal','gw4000','gw5000','gw6000','gw8000','gw10k','gw12k','gw15k','gw17k','gw20k'],deyeus:['sg01hp3','us-am2'],hypon:['hypontech','hypon','hps-','hps 9000','hps 10000','hps9000','hps10000'],hypones:['hypontech','hypon','hes-','hes 3000','hes 4000','hes 5000','hes 6000','hes3000','hes3680','hes4000','hes5000','hes6000'],livoltek:['livoltek','hyper 3','hyper 4','hyper 5','hyper 6','hyper3','hyper5'],smasbus:['sunny boy us','sunny boy-us','sb 3.0-us','sb 3.8-us','sb 5.0-us','sb 6.0-us','sb 7.0-us','sb 7.7-us','sunny boy 3.0-us','sunny boy 5.0-us','sunny boy 7.7-us'],smacore1:['core1','tripower core1','stp 50-40','stp50-40','stp 50-41','core1-us','stpxx-us'],smasi:['sunny island','sma sunny island','sma si','si 6.0h','si6.0h','si 4.4m','si 8.0h'],froniusg24:['gen24','fronius gen24','primo gen24','symo gen24'],eg4:['eg4','12kpv','eg4 12k','iv-8000-hyb'],fimerpvs:['pvs-330','pvs330','fimer pvs'],saj:['saj','sununo','suntrio','saj sununo'],tigo:['tigo','ei inverter','tigo ei','ei-inverter'],anern:['anern','an-sci','an-sci02','anern ip65','anern hybrid'],goodwehyb:['goodwe et','goodwe eh','goodwe es ','goodwe bt','goodwe sbp','goodwe hybrid','goodwe ehb','et plus','et series','eh series','es series','ehb','ebh','sbp','bt series','solargo','pv master','pvmaster','sems','gw5k-et','gw10k-et','gw5048','gw6000-es','gw5000-es'],sigenergy:['sigenergy','sigen','sigenstor','mysigen','sigen stor'],sineng:['sineng','si-neng','sp-110k','sp-120k','sp-136k','sp110k','sp120k','sp136k'],solinteg:['solinteg','mht-','mht ','mht4','mht5','mht6','mht8','mht10','mht12','mht15','mht20'],deye:['deye','sun-12k','sun-10k','sun-8k','sun-6k','sun-5k','sg04lp3'],solis:['solis','ginlong','soliscloud'],kostal:['kostal','piko','plenticore'],hoymiles:['hoymiles','hms-','hmt-'],sofar:['sofar','hyd-es','hyd3000','hyd3600','hyd4000','hyd5000','hyd6000','hyd 5000','hyd 6000'],lux:['luxpower','lux power','luxpowertek','lxp'],foxess:['fox ess','foxess','fox-ess','h1-','ac1-'],solaredge:['solaredge','solar edge','se5000','se7600','se10k','se8k','se6k','se3000','se3500','se4000'],delta:['delta','rpi-m','rpi m','m15a','m20a','m30a','m50a','soliveus'],victron:['victron','multiplus','quattro','ve.bus','vebus','easysolar'],srne:['srne','srne solar','hesp48160','hesp48180','hesp48200','hesp series'],megarevo:['megarevo','mega revo','klna','r12klna','r16klna','p6 series']};
var ARSYN=[
[/جهد.{0,8}الشبك|الشبكه|شبكة|شبكه|grid/i,'grid over under voltage','grid'],
[/عالي|عاليه|عالية|زياد|ارتفاع|أوفر|اوفر|over/i,'over high',''],
[/واطي|واطى|واطية|منخفض|نقص|under|low/i,'under low',''],
[/تردد|هرتز|frequency|hz/i,'frequency','grid'],
[/عزل|تسرب|ارضى|أرضى|ارضي|تأريض|تاريض|جراوند|ground|earth|insulation|leakage/i,'insulation leakage ground earth','insulation'],
[/حرار|سخن|سخون|ساخن|حرارة|حراره|temperature|temp/i,'temperature temp over','temp'],
[/مروح|فان|fan/i,'fan','fan'],
[/بطاري|بطارية|بطاريه|battery/i,'battery','battery'],
[/حمل|زايد|زائد|اوفرلود|أوفرلود|overload/i,'overload load','load'],
[/قوس|شرار|شرارة|arc/i,'arc','arc'],
[/الواح|ألواح|لوح|بانل|panel|pv/i,'pv panel input','pvdc'],
[/اتصال|تواصل|communication|comm/i,'communication comm','comm'],
[/قصير|شورت|short/i,'short circuit','internal'],
[/باص|bus/i,'bus','internal'],
[/انفرتر|إنفرتر|عاكس|inverter/i,'inverter',''],
[/اكواد|كود|code/i,'',''],
[/عطل|اعطال|أعطال|مشكلة|مشكله|error|fault/i,'','']
];
function L(ar,en){try{return (window.__lang&&window.__lang())?en:ar}catch(e){return ar}}
function arDigits(t){return String(t||'').replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632)}).replace(/[\u06F0-\u06F9]/g,function(d){return String(d.charCodeAt(0)-1776)})}
function isAr(t){return /[\u0600-\u06FF]/.test(String(t||''))}
function arScore(q){
  var terms=[],cats={},ok=0;
  ARSYN.forEach(function(m){if(m[0].test(q)){ok++;m[1].split(' ').forEach(function(w){if(w&&terms.indexOf(w)<0)terms.push(w)});if(m[2])cats[m[2]]=1}});
  if(!ok)return [];
  var out=[];
  F.forEach(function(f){
    var nt=' '+norm(f.c+' '+f.n+' '+(CATS[f.k]||''))+' ',sc=0;
    terms.forEach(function(w){if(nt.indexOf(' '+w)>=0)sc+=1.2});
    if(cats[f.k])sc+=1.5;
    if(sc>=2.4)out.push({f:f,sc:sc});
  });
  out.sort(function(a,b){return b.sc-a.sc});
  return out.slice(0,10);
}
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function norm(s){return s.toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function inRange(code,n){ if(!code) return false; if(code.indexOf(',')>=0) return code.split(',').some(function(c){return inRange(c.trim(),n)}); var p=code.split('-'); if(p.length==2) return n>=+p[0]&&n<=+p[1]; return +code===n; }
function detectBrands(t){var l=' '+t.toLowerCase()+' ',r=[];for(var b in BRAND_KW){if(BRAND_KW[b].some(function(k){return l.indexOf(k)>=0}))r.push(b)}if(!r.length){var ws=l.match(/[a-z]{5,}/g)||[];for(var b2 in BRAND_KW){if(BRAND_KW[b2].some(function(k){if(!/^[a-z]{6,}$/.test(k))return false;var mx=k.length>=9?2:1;return ws.some(function(w){return w!==k&&dl1(w,k,mx)<=mx})}))r.push(b2)}}return r}
var __VOC=null;
function vocab(){if(__VOC)return __VOC;var m={};function addw(t){String(t||'').toLowerCase().replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).forEach(function(w){if(w.length>=4&&!/\d/.test(w))m[w]=(m[w]||0)+1})}F.forEach(function(f){addw(f.n);(f.a||[]).forEach(addw)});for(var b in BRAND_KW)BRAND_KW[b].forEach(addw);for(var k in SRC)addw(SRC[k].name);var L={};Object.keys(m).forEach(function(w){var n=w.length;(L[n]=L[n]||[]).push(w)});__VOC={m:m,L:L};return __VOC}
function dl1(a,b,mx){if(a===b)return 0;var la=a.length,lb=b.length;if(Math.abs(la-lb)>mx)return mx+1;var p2=null,p1=[],c=[],i,j;for(j=0;j<=lb;j++)p1[j]=j;for(i=1;i<=la;i++){c=[i];for(j=1;j<=lb;j++){var v=Math.min(p1[j]+1,c[j-1]+1,p1[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v}p2=p1;p1=c}return p1[lb]}
function spellFix(text){var V=vocab(),ch=0;var out=String(text).replace(/[A-Za-z]{5,}/g,function(w){var l=w.toLowerCase();if(V.m[l])return w;var mx=l.length>=9?2:1,best=null,bd=9,bc=0;for(var n=l.length-mx;n<=l.length+mx;n++){(V.L[n]||[]).forEach(function(c){var d=dl1(l,c,mx);if(d<=mx&&(d<bd||d===bd&&V.m[c]>bc)){best=c;bd=d;bc=V.m[c]}})}if(best){ch++;return best}return w});return ch?out:''}
function diagnose(text,brandSel,codeSel){
  text=arDigits(text||'');codeSel=arDigits(codeSel||'');
  if(!diagnose._r&&!diagnose._s&&text.length>=8&&!/\d/.test(text)){var sf=spellFix(text);if(sf){diagnose._s=1;try{var sr=diagnose(sf,brandSel,codeSel);if(sr.res.length){sr.res.forEach(function(x){x.why='تصحيح إملائي'});return sr}}finally{diagnose._s=0}}}
  var full=((text||'')+' '+(codeSel||'')).replace(/([A-Za-z0-9])_(?=[A-Za-z0-9])/g,'$1 ');
  var brands=brandSel?[brandSel]:detectBrands(full);
  var nums=(full.match(brands.length?/\b\d{2,6}\b/g:/\b\d{3,4}\b/g)||[]).map(Number);
  var pn=[];if(brands.length)(full.match(/\b[A-Za-z]{1,3}\s?0*\d{1,4}\b/g)||[]).forEach(function(m){var n=+m.replace(/^[A-Za-z]+\s?0*/,'');if(n)pn.push([m.match(/^[A-Za-z]+/)[0].toUpperCase(),n])});
  if(brands.length&&/^\s*\d\s*$/.test(codeSel||''))nums.push(+codeSel);
  if(brands.length&&!nums.length&&!/\d/.test(brandSel?'':'')){var tt=(text||'').trim(),m1=tt.match(/(?:^|\s)(\d)\s*$/)||tt.match(/(?:^|\s)(?:code|error|fault|alarm|err|e|f)\s*[-:#]?\s*(\d)(?=\s|$)/i);if(m1&&(tt.match(/\d/g)||[]).length===1&&nums.indexOf(+m1[1])<0)nums.push(+m1[1])}
  var seen={},res=[];
  function add(f,why,score,g){var k=f.b+'|'+f.c+'|'+f.n;if(seen[k]){if(score>seen[k].score){seen[k].score=score;if(g)seen[k].g=g}return}seen[k]={f:f,why:why,score:score,g:g||'guess'};res.push(seen[k])}
  F.forEach(function(f){
    if(brands.length&&brands.indexOf(f.b)<0) return;
    nums.forEach(function(n){ if(inRange(f.c,n)) add(f,'code '+n,brands.length?3:2,brands.length?'exact':'number') });
    if(brands.length){var pm=String(f.c||'').match(/^[A-Za-z]{1,3}0*(\d{1,4})$/);if(pm){var px=String(f.c).match(/^[A-Za-z]+/)[0].toUpperCase();nums.forEach(function(n){if(+pm[1]===n)add(f,'code '+f.c,2.6,'number')});pn.forEach(function(p){if(p[0]===px&&p[1]===+pm[1])add(f,'code '+f.c,3.2,'exact')})}}
  });
  var UP=full.toUpperCase().replace(/[_\s]+/g,' ');
  F.forEach(function(f){
    if(!f.a||(brands.length&&brands.indexOf(f.b)<0)) return;
    f.a.forEach(function(al){
      var A=al.toUpperCase().replace(/[_\s]+/g,' ').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(/[a-z]/.test(al)&&al.length>=6&&/[A-Z0-9]/.test(al.slice(1))){var sp=al.replace(/([a-z])(?=[A-Z0-9])/g,'$1 ').replace(/([A-Za-z])(?=[0-9])/g,'$1 ').toUpperCase().replace(/[_\s]+/g,' ').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');A=sp.replace(/ /g,' ?')}
      if(new RegExp('(^|[^A-Z0-9])'+A+'($|[^0-9])').test(UP)) add(f,'code '+al,Math.min((String(f.c).toUpperCase()===al.toUpperCase()?4.5:4)+0.3*Math.min(1,al.length/Math.max(1,UP.trim().length)),(/^[A-Za-z]+( [A-Za-z]+)+$/.test(al.trim())&&String(f.c).toUpperCase()!==al.toUpperCase())?2.9:9),'exact');
    });
  });
  var nt=' '+norm(full)+' ';
  F.forEach(function(f){
    if(brands.length&&brands.indexOf(f.b)<0) return;
    var nn=norm(f.n.replace(/\(.*?\)/g,''));
    var main=nn.split(' > ')[0];
    var pre=norm(f.n.split(':')[0].replace(/\(.*?\)/g,''));
    if(nn.length>5&&nt.indexOf(' '+nn+' ')>=0) add(f,'name match',3+0.4*Math.min(1,nn.length/Math.max(1,nt.trim().length)),'exact');
    else if(pre.length>5&&pre!==nn&&nt.indexOf(' '+pre+' ')>=0) add(f,'name match',2.8,'exact');
    else if(main.length>6&&nt.indexOf(' '+main+' ')>=0) add(f,'name match',2.5,'exact');
  });
  if(!res.length&&!/\d/.test(full)&&nt.trim().length>=7){var pw=nt.trim().split(' ').filter(function(w){return w&&!/^(the|a|an|is|of|on|in|to|and|or)$/.test(w)}),pl=pw[pw.length-1];if(pw.length>=2&&pw.length<=8&&pl&&pl.length>=3&&!vocab().m[pl]){F.forEach(function(f){if(brands.length&&brands.indexOf(f.b)<0)return;var nws=norm(f.n.replace(/\(.*?\)/g,'')).split(' ');var nw={};nws.forEach(function(w){nw[w]=1});if(pw.slice(0,-1).every(function(w){return nw[w]})&&nws.some(function(w){return w.indexOf(pl)===0&&w!==pl}))add(f,'كتابة ناقصة',1.5+Math.min(1,pw.length/Math.max(1,nws.length)))})}}
  var codeTok=(full.match(/\b[A-Za-z]{0,3}-?\d{2,6}\b/g)||[]).length>0;
  if(!res.length&&!codeTok&&nt.trim().length>=10){
    var qs=' '+nt.trim()+' ';
    F.forEach(function(f){
      if(brands.length&&brands.indexOf(f.b)<0) return;
      if((' '+norm(f.n.replace(/\(.*?\)/g,''))+' ').indexOf(qs)>=0) add(f,'قريب من النص',2);
    });
  }
  if(!res.length&&!codeTok&&nt.trim().length>6){
    var tk=nt.trim().split(' ').filter(function(w){return w.length>3});
    if(tk.length>=2){F.forEach(function(f){
      if(brands.length&&brands.indexOf(f.b)<0) return;
      var ft=norm(f.n.replace(/\(.*?\)/g,'')).split(' ').filter(function(w){return w.length>3});
      if(ft.length<2) return;
      var hit=ft.filter(function(w){return nt.indexOf(w)>=0}).length;
      var qh=tk.filter(function(w){return ft.indexOf(w)>=0}).length;
      if(hit>=2&&hit/ft.length>=0.6) add(f,'قريب من النص',1+hit/ft.length);
      else if(qh>=2&&qh/tk.length>=0.99) add(f,'قريب من النص',1+qh/ft.length);
    });}
  }
  if(!res.length&&!brandSel&&brands.length===1&&!diagnose._k&&!diagnose._r){var kws=BRAND_KW[brands[0]].slice().sort(function(a,b){return b.length-a.length}),tx=' '+String(text).toLowerCase()+' ';kws.forEach(function(k){var i;while((i=tx.indexOf(k))>=0)tx=tx.slice(0,i)+' '+tx.slice(i+k.length)});tx=tx.replace(/\s+/g,' ').trim();if(tx.length>=4){diagnose._k=1;try{var kr=diagnose(tx,brands[0],codeSel);if(kr.res.length)return kr}finally{diagnose._k=0}}}
  if(!res.length&&!codeTok&&!diagnose._r){var bw=nt.trim().split(' ').filter(function(w){return w&&!/^(the|a|an|is|of|on|in|to|and|or)$/.test(w)});if(bw.length>=2&&bw.length<=8){F.forEach(function(f){if(brands.length&&brands.indexOf(f.b)<0)return;var nw={};norm(f.n.replace(/\(.*?\)/g,'')).split(' ').forEach(function(w){nw[w]=1});var al=(f.a||[]).map(function(x){return norm(x)}).join(' ');if(bw.every(function(w){return nw[w]||al.split(' ').indexOf(w)>=0}))add(f,'كلمات الاسم بترتيب مختلف',1+Math.min(1,bw.length/Math.max(1,Object.keys(nw).length)))})}}
  if(!res.length&&!diagnose._r&&!diagnose._f&&!/\d/.test(text)){var st=String(text).replace(/\b(my|our|the|a|an|i|me|we|it|its|is|are|was|has|have|had|got|get|getting|shows?|showing|shown|displays?|displaying|displayed|says?|saying|reads?|reading|please|pls|plz|help|hi|hello|hey|on|in|at|screen|lcd|display|inverter|unit|message|issue|problem|what|does|do|mean|means|why|how|fix|this|that|with)\b/gi,' ').replace(/\s+/g,' ').trim();if(st&&st!==String(text).trim()&&st.length>=6){diagnose._f=1;try{var fr=diagnose(st,brandSel,codeSel);if(fr.res.length){fr.res.forEach(function(x){x.why='قراءة مبسّطة'});return fr}}finally{diagnose._f=0}}}
  if(!res.length&&!diagnose._r){
    var fx=full.replace(/\b([A-Za-z]{1,3})([0-9OoIl@|]{1,4})\b/g,function(m,a,b){if(!/[0-9@]/.test(b))return m;return a+b.replace(/[Oo@]/g,'0').replace(/[Il|]/g,'1')});
    if(fx!==full){diagnose._r=1;try{var rr=diagnose(fx,brandSel,'');if(rr.res.length){rr.res.forEach(function(x){x.why='قراءة مصحّحة'});return rr}}finally{diagnose._r=0}}
  }
  if(isAr(text)){arScore(text).forEach(function(x){add(x.f,'مطابقة بالكلمات العربية',x.sc)})}
  if(brands.length>1){var qtok={};norm(full).split(' ').forEach(function(w){if(w.length>=2)qtok[w]=1});res.forEach(function(x){var sn=KB.src[x.f.b]&&KB.src[x.f.b].name;if(!sn)return;var tk=norm(sn).split(' ').filter(function(w){return w.length>=2}),h=0;tk.forEach(function(w){if(qtok[w])h++});if(tk.length)x.score+=0.001*h/tk.length})}
  res.sort(function(a,b){return b.score-a.score});
  return {res:res.slice(0,8),brands:brands,nums:nums,total:res.length};
}
function fkey(f){return f.b+'|'+f.c+'|'+f.n}
var FKREN={'huawei|2003|DC arc Fault':'huawei|2003|DC Arc Fault','huawei|2021|AFCI self-check failure':'huawei|2021|AFCI Self-Check Failure','huawei|2032|Grid Failure':'huawei|2032|Grid Failed','huawei|2063|Overtemperature':'huawei|2063|Temperature High'};
function fkren(k){return FKREN[k]||k}
function favs(){try{var a=JSON.parse(localStorage.getItem('invfav')||'[]');if(!Array.isArray(a))return[];a=a.filter(function(x){return typeof x==='string'});var m=a.map(fkren);if(m.join('|')!==a.join('|')){try{localStorage.setItem('invfav',JSON.stringify(m))}catch(e){}}return m}catch(e){return[]}}
var SRC_THIRD={huawei:1,solax:1,sofar:1},SRC_UNCL={deye:1,steca:1,growatt:1};
var SRC_BROKEN={solark:1};
function srcStatus(b){if(SRC_BROKEN[b])return '⚠️ الرابط ده ميت (404 يوم 27/11/2026) حتى في مكتبة مستندات الشركة نفسها. الخطوات من نسخة الدليل القديم ولسه مش متأكد منها';if(SRC_THIRD[b])return '⚠️ نسخة مستضافة عند طرف تالت، والنسخة الرسمية لسه ما اتأكدتش';if(SRC_UNCL[b])return '⚠️ الاستضافة مش واضح إنها موقع الشركة الرئيسي، لسه بتتراجع';return '✔️ الملف على دومين الشركة (ده مش معناه إن الكود اتجرب على جهاز)'}
function whyAr(w){if(!w)return '';if(w.indexOf('code ')===0)return L('الكود '+w.slice(5),'Code '+w.slice(5));if(w==='name match')return L('مطابقة الاسم','name match');return w}
function stepAr(t){if(!t)return '';if(window.STEPAR&&window.STEPAR[t])return window.STEPAR[t];
  var R=window.STEPAR_RULES||[];
  for(var i=0;i<R.length;i++){var m=t.match(R[i][0]);if(m){try{return R[i][1](m)}catch(e){}}}
  return ''}
var VRF={V:['✅','متراجع يدويًا على الدليل الرسمي'],A:['🔎','نصه لقيناه في ملف رسمي'],T:['⚠️','من نسخة طرف تالت، والرسمي لسه مش متأكد'],C:['⚖️','نفس الكود له نصين مختلفين، راجع الدليل'],B:['⚠️','رابط الدليل ميت، والخطوات من نسخة قديمة'],N:['⚠️','تحذير: لسه ما اتراجعتش على الدليل الرسمي، اعتبرها معلومة مبدئية بس']};
function vstate(f){try{return (window.VER&&window.VER[window.VERH(f.b+'|'+f.c+'|'+f.n)])||'N'}catch(e){return 'N'}}
function card(f,why,g){
  var s=SRC[f.b],sv=SEV[f.k]||'m',isf=favs().indexOf(fkey(f))>=0;
  var shareTxt=s.name+' - '+(f.c?f.c+' - ':'')+f.n+'\n'+f.s.map(function(x,i){return (i+1)+'. '+x}).join('\n')+'\n'+L('المصدر: ','Source: ')+s.url;
  var anyAr=false;
  var steps=f.s.map(function(x){var ar=stepAr(x);if(ar)anyAr=true;
    return '<li>'+(ar?'<div class="sar">'+esc(ar)+'</div><div class="sen" dir="ltr">'+esc(x)+'</div>':'<div class="sen only" dir="ltr">'+esc(x)+'</div>')+'</li>'}).join('');
  return '<div class="res cat-'+f.k+' sv-'+sv+'"><div class="rtop"><span class="bmark" style="'+bstyle(f.b)+'">'+esc(mono(f.b))+'</span><div class="rt"><h3>'+(f.c?'<span class="code">'+esc(f.c)+'</span> ':'')+'<bdi dir="ltr">'+esc(f.n)+'</bdi></h3><div class="rsub"><b>'+esc(s.name)+'</b> <span class="sevpill sev-'+sv+'">'+SEVT[sv][0]+' '+SEVL[sv]+'</span> <span class="tag">'+esc(CATS[f.k]||CATS.other)+'</span>'+(why?'<span class="tag">'+esc(whyAr(why))+'</span>':'')+(g==='number'?'<span class="tag tag-num">رقم بس — مش مؤكد</span>':'')+(g==='guess'?'<span class="tag tag-guess">تقريبي</span>':'')+'</div></div><button class="fav'+(isf?' on':'')+'" type="button" data-fk="'+esc(fkey(f))+'" aria-label="مفضلة">'+(isf?'★':'☆')+'</button></div>'+
  '<div class="sevnote">'+esc(SEVT[sv][1])+' <small>(تقدير التطبيق، مش من الشركة)</small></div>'+
  (function(){var v=vstate(f),t=VRF[v];return '<div class="vrf vrf-'+v+'" data-v="'+v+'">'+t[0]+' <b>حالة التحقق:</b> '+esc(t[1])+'</div>'})()+
  (f.cy?'<div class="cause"><b>'+L('السبب مؤكد — منصوص في دليل الشركة:','Cause confirmed - stated in the manufacturer manual:')+'</b> <bdi dir="auto">'+esc(f.cy)+'</bdi>'+(f.pg?' <span class="pg">'+L('صفحة','page')+' '+esc(f.pg)+'</span>':'')+'</div>':'<div class="nocause">'+L('الدليل مش بيذكر السبب — دي خطوات الشركة بس','The manual does not state a cause - these are the manufacturer\u2019s steps only')+'</div>')+(TECH[f.k]?'<div class="techreq">⚠️ '+L('العطل ده لازم فني مؤهل — متحاولش تصلّحه بنفسك','This fault needs a qualified technician - do not attempt to repair it yourself')+'</div>':'')+'<ol class="steps">'+steps+'</ol>'+
  (anyAr?'<div class="trnote">الترجمة العربية من عندي؛ النص الإنجليزي الأصلي من الدليل تحت كل خطوة.</div>':'')+
  '<button class="trbtn" type="button" data-fk="'+esc(fkey(f))+'">🌐 ترجمة الخطوات بالعربي</button><div class="trout" hidden></div>'+
  '<div class="cnote">⚠️ الخطوات دي منقولة من دليل الشركة، ولفني مؤهل بس — مش تعليمات تنفّذها بنفسك.</div>'+
  '<div class="cacts"><a class="sharebtn" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(shareTxt)+'">📤 واتساب</a><button class="linkbtn" type="button" data-fk="'+esc(fkey(f))+'">🔖 لينك الكارت</button>'+
  '<details class="more"><summary aria-label="خيارات أكتر">⋯</summary><div class="morebox"><button class="sharebtn2" type="button" data-sh="'+esc(shareTxt)+'">🔗 مشاركة / نسخ</button><button class="cmpbtn" type="button" data-fk="'+esc(fkey(f))+'">⚖️ قارن</button><button class="repbtn" type="button" data-fk="'+esc(fkey(f))+'">📄 تقرير PDF</button><button class="imgbtn" type="button" data-fk="'+esc(fkey(f))+'">🖼️ صورة الكارت</button><button class="printbtn" type="button" data-fk="'+esc(fkey(f))+'">🖨️ طباعة</button></div></details></div>'+
  '<details class="csrc"><summary>📄 المصدر والدليل</summary><div class="muted">'+esc(s.doc)+(f.pg?' — '+L('صفحة','page')+' '+esc(f.pg):'')+'<br><b class="srcst">'+srcStatus(f.b)+'</b><br><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.url)+'</a></div></details></div>';
}
function mono(b){var n=(SRC[b].name||b).replace(/[^A-Za-z0-9 ]/g,'').trim().split(/\s+/);return (n[0]||b).slice(0,n.length>1&&n[0].length<3?3:2).toUpperCase()}
function bstyle(b){var h=0;for(var i=0;i<b.length;i++)h=(h*31+b.charCodeAt(i))%360;return 'background:linear-gradient(135deg,hsl('+h+',65%,42%),hsl('+((h+40)%360)+',70%,32%))'}
function suggestHtml(q){
  var tk=norm(q||'').split(' ').filter(function(w){return w.length>2});
  if(!tk.length) return '';
  var sc=[];
  F.forEach(function(f){var t=' '+norm((f.c||'')+' '+f.n+' '+SRC[f.b].name)+' ',n=0;tk.forEach(function(w){if(t.indexOf(w)>=0)n++});if(n)sc.push([n,f])});
  sc.sort(function(a,b){return b[0]-a[0]});
  var top=sc.slice(0,4);
  if(!top.length) return '<div class="muted">جرّب كلمات أبسط من الشاشة، زي "grid" أو "isolation" أو رقم الكود بس.</div>';
  return '<div class="muted" style="margin-top:8px">يمكن تقصد:</div>'+top.map(function(x){var f=x[1],lab=SRC[f.b].name.split(' ')[0]+' '+(f.c?f.c+' · ':'')+f.n;if(lab.length>60)lab=lab.slice(0,58)+'…';return '<button type="button" class="chip sgg" data-q="'+esc(SRC[f.b].name.split(' ')[0]+' '+(f.c||f.n))+'">'+esc(lab)+'</button>'}).join('');
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.sgg');if(!b)return;var t=$('txt');if(!t)return;t.value=b.getAttribute('data-q');var g=$('go');if(g)g.click()});
function cardImage(f){
  var s=SRC[f.b],W=1080,P=48,c=document.createElement('canvas'),x=c.getContext('2d');
  var lines=[];
  function wrap(t,font,w,col,ind){x.font=font;var words=String(t).split(' '),l='';words.forEach(function(wd){var tt=l?l+' '+wd:wd;if(x.measureText(tt).width>w&&l){lines.push([l,font,col,ind||0]);l=wd}else l=tt});if(l)lines.push([l,font,col,ind||0])}
  wrap((f.c?f.c+'  ':'')+f.n,'bold 38px sans-serif',W-2*P,'#0b3d2e');
  wrap(s.name,'28px sans-serif',W-2*P,'#44564e');
  var sv=SEV[f.k]||'m';wrap('Severity (app estimate, not the manufacturer): '+({h:'high',m:'medium',l:'low'})[sv],'24px sans-serif',W-2*P,'#8a1f14');
  lines.push(['','10px sans-serif','#000',0]);
  f.s.forEach(function(st,i){wrap((i+1)+'. '+st,'28px sans-serif',W-2*P-20,'#17211d',20)});
  lines.push(['','10px sans-serif','#000',0]);
  wrap('Source: '+s.doc,'22px sans-serif',W-2*P,'#44564e');if(SRC_THIRD[f.b])wrap('Note: third-party hosted copy, official version not yet verified.','22px sans-serif',W-2*P,'#8a1f14');
  wrap(s.url,'20px sans-serif',W-2*P,'#0f7a55');
  wrap('For a qualified technician only. Not maintenance instructions.','22px sans-serif',W-2*P,'#8a1f14');
  var H=P*2+lines.reduce(function(a,l){return a+(parseInt(l[1].replace(/\D+/g,' ').trim())||24)*1.35},0)+40;
  c.width=W;c.height=Math.ceil(H);x.fillStyle='#fff';x.fillRect(0,0,W,c.height);x.fillStyle='#0f7a55';x.fillRect(0,0,W,14);
  var y=P+20;lines.forEach(function(l){var sz=parseInt(l[1].replace(/\D+/g,' ').trim())||24;x.font=l[1];x.fillStyle=l[2];x.textBaseline='top';x.fillText(l[0],P+l[3],y);y+=sz*1.35});
  return c;
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.imgbtn');if(!b)return;var k=b.getAttribute('data-fk'),f=F.filter(function(x){return fkey(x)===k})[0];if(!f)return;
  var c=cardImage(f);c.toBlob(function(bl){if(!bl){toast('معرفتش أعمل الصورة');return}var file=new File([bl],'inverter-fix-'+(f.c||'fault').replace(/[^A-Za-z0-9_-]/g,'')+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(function(){})}
    else{var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=file.name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);toast('الصورة اتحمّلت 🖼️')}},'image/png')});
function buildReport(list,np,extra){
  var d=new Date(),p2=function(n){return (n<10?'0':'')+n},ds=d.getFullYear()+'/'+p2(d.getMonth()+1)+'/'+p2(d.getDate())+'  '+p2(d.getHours())+':'+p2(d.getMinutes()),ref='IF-'+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes())+p2(d.getSeconds()),pv=$('prev');
  var h='<div class="rhead"><div class="rbrand">Inverter Fix · مشخّص أعطال الإنفرتر</div><h1>تقرير عطل إنفرتر</h1><div class="rsubt" dir="ltr">Inverter Fault Report</div>'+
   '<table class="rmeta"><tr><td>الرقم المرجعي</td><td dir="ltr">'+ref+'</td></tr><tr><td>التاريخ</td><td dir="ltr">'+ds+'</td></tr><tr><td>عدد الأعطال في التقرير</td><td>'+list.length+(extra?' '+esc(extra):'')+'</td></tr></table></div>';
  if(!list.length)h+='<p class="rnote">مفيش عطل مختار. افتح عطل من البحث أو من كارت التشخيص واضغط "تقرير PDF".</p>';
  h+='<p class="rnote">المطابقة من قاعدة بيانات التطبيق المبنية على أدلة الشركات المصنّعة. لا يوجد تقدير نسبة ثقة؛ راجع الدليل الأصلي قبل أي إجراء.</p>';
  list.forEach(function(f,i){var s=SRC[f.b],sv=SEV[f.k]||'m',st=(typeof srcStatus==='function')?srcStatus(f.b):'';
    var steps=f.s.map(function(x,j){var ar=stepAr(x);return '<li><span class="rn">'+(j+1)+'</span><div>'+(ar?'<div class="rar">'+esc(ar)+'</div>':'')+'<div class="ren" dir="ltr">'+esc(x)+'</div></div></li>'}).join('');
    h+='<section class="rsec"><h2>'+(list.length>1?'<bdi>'+(i+1)+'.</bdi> ':'')+(f.c?'<span class="rcode" dir="ltr">'+esc(f.c)+'</span> ':'')+esc(f.n)+'</h2>'+
    '<h3>الملخص</h3><table class="rsum"><tr><td>الماركة</td><td>'+esc(s.name)+'</td></tr><tr><td>الموديل</td><td>غير مؤكد (أكّده من لوحة بيانات الجهاز)</td></tr><tr><td>الكود</td><td dir="ltr">'+esc(f.c||'بدون كود')+'</td></tr><tr><td>اسم العطل</td><td dir="ltr">'+esc(f.n)+'</td></tr><tr><td>الخطورة</td><td>'+SEVL[sv]+' <small>(تقدير التطبيق، مش من الشركة)</small></td></tr></table>'+
    '<h3>الأسباب المحتملة</h3><p>التصنيف العام: '+esc(CATS[f.k]||CATS.other)+'. '+esc(SEVT[sv][1])+' <small>الدليل لا يحدد قائمة أسباب منفصلة في قاعدة البيانات؛ الخطوات أدناه هي ما يذكره الدليل.</small></p>'+
    '<h3>خطوات الدليل الرسمي</h3><ol class="rsteps">'+steps+'</ol>'+
    '<h3>تحذيرات السلامة</h3><p class="rwarn">الخطوات لفني كهرباء مؤهل فقط. لا تفتح الإنفرتر ولا تلمس الأسلاك: جهد DC يفضل موجودًا طول ما فيه شمس حتى لو الجهاز مفصول.</p>'+
    '<h3>المصدر</h3><p>'+esc(s.doc)+'<br><span dir="ltr" class="rurl">'+esc(s.url)+'</span>'+(st?'<br><small>'+esc(st)+'</small>':'')+'</p>'+
    '<p class="rsmall">رقم الصفحة في الدليل غير مسجّل.</p></section>'});
  var el=document.getElementById('rep');if(!el){el=document.createElement('div');el.id='rep';document.body.appendChild(el)}el.innerHTML=h;el.setAttribute('dir','rtl');
  document.body.classList.add('printrep');
  var done=function(){document.body.classList.remove('printrep');window.removeEventListener('afterprint',done)};
  window.addEventListener('afterprint',done);if(!np)setTimeout(function(){window.print()},80);
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.repbtn');if(!b)return;var k=b.getAttribute('data-fk'),f=F.filter(function(x){return fkey(x)===k})[0];if(f)buildReport([f])});

window.addEventListener('beforeprint',function(){try{if(document.body.classList.contains('printrep'))return;var seen={},list=[],all=0;
  Array.prototype.forEach.call(document.querySelectorAll('.res'),function(c){if(c.closest('#rep')||!c.offsetParent)return;var b=c.querySelector('.repbtn');if(!b)return;var k=b.getAttribute('data-fk');if(seen[k])return;seen[k]=1;all++;var f=F.filter(function(x){return fkey(x)===k})[0];if(f&&list.length<12)list.push(f)});
  buildReport(list,true,all>list.length?'(أول '+list.length+' من '+all+')':'')}catch(e){}});
var lastText='';
function show(d,ocrText){
  try{ping('diag')}catch(e){}
  var o=$('out'),h='';
  if(ocrText!==undefined) h+='<div class="card"><b>النص اللي اتقرا:</b><div class="muted" dir="ltr" style="text-align:left">'+esc(ocrText.trim()||'(فاضي)')+'</div></div>';
  if(!d.res.length){
    h+='<div class="none" role="status"><b class="nt">مفيش تطابق في القاعدة'+(d.nums.length?' للأرقام '+d.nums.join('، '):'')+'</b><span class="nb">اختار الشركة واكتب الكود يدويًا، أو دوّر في القائمة تحت. لو الكود مش موجود، ارجع لدليل موديلك.</span></div>'+suggestHtml($('txt').value||lastText);
  } else {
    var multi=!d.brands.length;
    if(multi) h+='<div class="warn">الشركة مش معروفة، فالنتائج من أكتر من شركة. اختار الشركة من القائمة لتضييق النتيجة.</div>';
    var okR=d.res.filter(function(r){return r.g==='exact'}),numR=d.res.filter(function(r){return r.g==='number'}),apR=d.res.filter(function(r){return r.g!=='exact'&&r.g!=='number'});
    if(okR.length&&(numR.length||apR.length))h+='<div class="grp grp-ok"><b>تطابق مؤكد</b> (الكود أو اسم العطل مطابق بالحرف مع الماركة)</div>';
    h+=okR.map(function(r){return card(r.f,r.why,r.g)}).join('');
    if(numR.length)h+='<div class="grp grp-num" role="note"><b>الرقم مطابق، الحروف مش مؤكدة</b> — الرقم ده موجود في القاعدة، لكن الكود اللي على شاشتك ممكن يكون بحروف تانية، أو تابع لماركة تانية. راجع اسم العطل على الشاشة وفي الدليل قبل ما تعتمد عليه.</div>'+numR.map(function(r){return card(r.f,r.why,r.g)}).join('');
    if(apR.length)h+='<div class="grp grp-approx" role="note"><b>نتائج تقريبية، مش مؤكدة</b> (بالتشابه في الكلام). راجع اسم العطل والماركة قبل ما تعتمد على أي واحدة.</div>'+apR.map(function(r){return card(r.f,r.why,r.g)}).join('');
    if(d.total>d.res.length) h+='<div class="muted" id="moreres">ظهرت أول '+d.res.length+' نتائج من '+d.total+'. اكتب الكود كامل أو اختار الشركة عشان النتيجة تضيق.</div>';
  }
  lastText=d.res.slice(0,3).map(function(r){return SRC[r.f.b].name+' '+(r.f.c?r.f.c+' ':'')+'- '+r.f.n+'\n'+r.f.s.join('\n')+'\n'+L('المصدر: ','Source: ')+SRC[r.f.b].doc}).join('\n\n')+'\n\n'+L('أي صيانة لازم يعملها فني مؤهل.','Any maintenance must be carried out by a qualified technician.');
  if(d.res.length) h+='<div class="card"><button id="wa" class="btn alt" type="button">📤 ابعت النتيجة واتساب</button><button id="cp" class="btn alt" type="button">📋 انسخ النتيجة</button></div>';
  o.innerHTML=h;
  try{(function(){var _c=($('code')&&$('code').value||'').trim(),_t=($('txt')&&$('txt').value||'').trim(),_o=(ocrText||'').replace(/\s+/g,' ').trim();saveDx({ts:Date.now(),b:(bs&&bs.value)||'',c:_o?'':_c,t:_o||_t,q:_o?_o.slice(0,40):(_c||_t),top:d.res.length?(SRC[d.res[0].f.b].name+' '+(d.res[0].f.c||'')+' \u2014 '+d.res[0].f.n):'',n:d.res.length})})()}catch(e){}
  if($('wa')){$('wa').onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(lastText),'_blank')};$('cp').onclick=function(){var b=this;(navigator.clipboard?navigator.clipboard.writeText(lastText):Promise.reject()).then(function(){b.textContent='✅ اتنسخ'},function(){b.textContent='النسخ مش متاح في المتصفح ده'})}}
  bindCards(o);
  try{window.__placeOut()}catch(e){}o.scrollIntoView({behavior:'smooth'});
}
// UI
var bs=$('brand');Object.keys(SRC).forEach(function(k){var op=document.createElement('option');op.value=k;op.textContent=SRC[k].name;bs.appendChild(op)});
function hist(){try{var a=JSON.parse(localStorage.getItem('invhist')||'[]');return Array.isArray(a)?a.filter(function(x){return x&&typeof x==='object'}):[]}catch(e){return []}}
function saveHist(b,c,t){if(!(c||t))return;try{try{var lg=JSON.parse(localStorage.getItem('invlog')||'[]');lg.push({b:b||'',c:c||'',t:t?1:0,ts:Date.now()});localStorage.setItem('invlog',JSON.stringify(lg.slice(-500)))}catch(e){}var h=hist().filter(function(x){return !(x.b===b&&x.c===c&&x.t===t)});h.unshift({b:b,c:c,t:t});localStorage.setItem('invhist',JSON.stringify(h.slice(0,6)));renderHist()}catch(e){}}
function renderHist(){var h=hist(),e=$('hist');if(!h.length){e.innerHTML='';return}e.innerHTML='<div class="muted">آخر بحث (على جهازك بس):</div>'+h.map(function(x,i){return '<button class="chip" data-i="'+i+'" type="button">'+esc((x.b&&SRC[x.b]?SRC[x.b].name+' ':'')+(x.c||x.t).slice(0,24))+'</button>'}).join('')+'<button class="chip" id="clrh" type="button">مسح ✖</button>';
  Array.prototype.forEach.call(e.querySelectorAll('[data-i]'),function(b){b.onclick=function(){var x=h[+b.getAttribute('data-i')];bs.value=x.b||'';$('code').value=x.c||'';$('txt').value=x.t||'';$('go').click()}});
  $('clrh').onclick=function(){localStorage.removeItem('invhist');renderHist()}}
function dxhist(){try{var a=JSON.parse(localStorage.getItem('invdx')||'[]');return Array.isArray(a)?a.filter(function(x){return x&&typeof x==='object'}):[]}catch(e){return []}}
function saveDx(e){try{var h=dxhist().filter(function(x){return !(x.q===e.q&&x.b===e.b&&x.top===e.top)});h.unshift(e);localStorage.setItem('invdx',JSON.stringify(h.slice(0,20)));renderDx()}catch(x){}}
function dxWhen(ts){if(!ts||isNaN(new Date(ts).getTime()))return '';var d=new Date(ts),en=false;try{en=!!(window.__lang&&window.__lang())}catch(e){}var loc=en?'en-GB':'ar-EG';try{return d.toLocaleDateString(loc,{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
function renderDx(){
  var sec=$('dxsec'),box=$('dxlist');if(!sec||!box)return;
  var hh=sec.querySelector('h2');if(hh)hh.textContent=L('🕘 سجل التشخيص','🕘 Diagnosis history');
  var h=dxhist();
  if(!h.length){sec.hidden=true;box.innerHTML='';return}
  sec.hidden=false;
  box.innerHTML='<div class="muted">'+esc(L('محفوظ على جهازك بس، آخر 20 تشخيص.','Saved on this device only, last 20 diagnoses.'))+'</div>'+
    h.map(function(x,i){
      var bn=x.b&&SRC[x.b]?SRC[x.b].name:'';
      var title=(bn?bn+' · ':'')+(x.q||L('بدون كود','no code'));
      var res=x.top?esc(x.top):'<span class="muted">'+esc(L('مفيش نتيجة','No result'))+'</span>';
      return '<button type="button" class="dxrow" data-dx="'+i+'"><span class="dxt">'+esc(title)+'</span><span class="dxr">'+res+'</span><span class="dxw">'+esc(dxWhen(x.ts))+'</span></button>';
    }).join('')+'<button type="button" class="chip" id="dxclr">'+esc(L('مسح السجل','Clear history'))+'</button>';
  Array.prototype.forEach.call(box.querySelectorAll('[data-dx]'),function(b){b.onclick=function(){var x=h[+b.getAttribute('data-dx')];if(!x)return;bs.value=x.b||'';$('code').value=x.c||'';$('txt').value=x.t||'';$('go').click();try{$('out').scrollIntoView({behavior:'smooth'})}catch(e){}}});
  var c=$('dxclr');if(c)c.onclick=function(){try{localStorage.removeItem('invdx')}catch(e){}renderDx();toast(L('اتمسح سجل التشخيص','Diagnosis history cleared'))};
}
$('go').onclick=function(){window.__repUse=false;saveHist(bs.value,$('code').value.trim(),$('txt').value.trim());show(diagnose($('txt').value,bs.value,$('code').value),undefined)};
renderHist();
try{renderDx()}catch(e){}
document.addEventListener('invlang',function(){try{renderDx()}catch(e){}});
$('code').addEventListener('keydown',function(e){if(e.key==='Enter')$('go').click()});
function renderList(q){
  var raw=q||'',arList=isAr(raw)?arScore(raw).map(function(x){return x.f}):null;
  q=norm(raw);var fb=$('fbrand').value,fk=$('fcat').value;
  var items=F.filter(function(f){return (!fb||f.b===fb)&&(!fk||f.k===fk)&&(arList?(arList.indexOf(f)>=0):(!q||norm(f.c+' '+f.n+' '+SRC[f.b].name).indexOf(q)>=0))});
  if(arList)items=arList.filter(function(f){return (!fb||f.b===fb)&&(!fk||f.k===fk)}); if($('fsort')&&$('fsort').value==='sev'){var o={h:0,m:1,l:2};items=items.map(function(f,i){return [f,i]}).sort(function(a,b){return (o[SEV[a[0].k]||'m']-o[SEV[b[0].k]||'m'])||(a[1]-b[1])}).map(function(x){return x[0]})} items=items.slice(0,400);
  $('lcount').textContent=items.length+' نتيجة'+(items.length>=400?' (أول 400)':'');
  $('list').innerHTML=items.map(function(f){return '<details class="sv-'+(SEV[f.k]||'m')+'"><summary><span class="svdot">'+SEVT[SEV[f.k]||'m'][0]+'</span> <b>'+esc(SRC[f.b].name)+'</b> '+(f.c?esc(f.c)+' · ':'')+esc(f.n)+'</summary><div class="qtag">الخطوات دي منقولة من دليل الشركة وموجّهة لفني مؤهل فقط — مش تعليمات تنفّذها بنفسك.</div><ol>'+f.s.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol></details>'}).join('')||'<div class="muted">مفيش نتائج</div>';
}
var fbs=$('fbrand'),fcs=$('fcat');Object.keys(SRC).forEach(function(k){var op=document.createElement('option');op.value=k;op.textContent=SRC[k].name;fbs.appendChild(op)});Object.keys(CATS).forEach(function(k){var op=document.createElement('option');op.value=k;op.textContent=CATS[k];fcs.appendChild(op)});
$('filter').oninput=function(){renderList(this.value)};fbs.onchange=fcs.onchange=($('fsort')||{}).onchange=function(){renderList($('filter').value)};renderList('');
(function(){var f=$('foot'),n=Object.keys(SRC).map(function(k){return SRC[k].name});f.textContent='';var bm=document.createElement('p');bm.textContent='build 2026-12-04-r200 (sw inv-v260)';bm.className='muted';bm.hidden=true;var d=document.createElement('details');d.className='brl';var sm=document.createElement('summary');sm.textContent='📋 الشركات والمصادر الرسمية ('+n.length+')';d.appendChild(sm);var q=document.createElement('div');q.className='srclist';Object.keys(SRC).forEach(function(k){var r=document.createElement('div');r.className='srow';var b=document.createElement('b');b.textContent=SRC[k].name+' ('+F.filter(function(x){return x.b===k}).length+')';var m=document.createElement('div');m.className='muted';m.textContent=SRC[k].doc;var a=document.createElement('a');a.href=SRC[k].url;a.target='_blank';a.rel='noopener';a.textContent='فتح الدليل الرسمي';r.appendChild(b);r.appendChild(m);r.appendChild(a);q.appendChild(r)});d.appendChild(q);f.appendChild(bm);f.appendChild(d);var cr=document.createElement('p');cr.className='muted';cr.id='ownercredit';cr.setAttribute('dir','ltr');cr.style.textAlign='center';cr.textContent='\u00A9 2026 Eng. Amr Abdelhamid';f.appendChild(cr)})();

function ocrAmb(t){var out=[];(t.match(/[A-Za-z0-9]{2,}/g)||[]).forEach(function(w){if(/[0-9]/.test(w)&&/[A-Za-z]/.test(w)||/^[0-9OIlSBZ]{2,}$/.test(w)&&/[OIlSBZ]/.test(w)){var m=w.match(/[OoIlSsBZz01258]/g);if(m)out.push(w)}});return out.filter(function(v,i,a){return a.indexOf(v)===i}).slice(0,8)}
function matchBrand(b){b=String(b||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ');if(!b.trim())return '';var GEN={solar:1,inverter:1,power:1,energy:1,new:1,electric:1,technology:1,tech:1,mpp:0};var hit=[];Object.keys(SRC).forEach(function(k){var t=(String(SRC[k].name)+' '+k).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>=3&&!GEN[w]});if(t.some(function(w){return (' '+b+' ').indexOf(' '+w+' ')>=0}))hit.push(k)});return hit.length===1?hit[0]:''}
function ocrConfirm(txt,bs,src,meta){
  var o=$('out'),amb=ocrAmb(txt),h='<div class="card"><b>راجع النص قبل التشخيص'+(src==='ai'?' (قراءة الذكاء الاصطناعي)':'')+'</b>';
  if(src==='ai'){
    var cf=meta&&meta.conf||'medium',cfT=cf==='high'?'عالية':(cf==='low'?'منخفضة':'متوسطة');
    h+='<div class="'+(cf==='high'?'okline':'warn')+'">ثقة القراءة: '+cfT+(cf==='high'?'':' — مش متأكد، راجع النص على الشاشة قبل التشخيص')+'</div>';
if(meta&&meta.device){var dk=matchBrand(meta.device.brand),dn=((meta.device.brand||'')+' '+(meta.device.model||'')).trim();h+='<div class="muted">نوع الجهاز اللي الذكاء الاصطناعي شافه مكتوب على الجهاز: <b dir="ltr">'+esc(dn)+'</b>'+(meta.device.evidence?' ('+esc(meta.device.evidence)+')':'')+' — اقتراح من الصورة مش مؤكد، اتأكد من الملصق.'+(dk&&bs.value!==dk?' <button type="button" class="btn alt" id="ocrdev" style="width:auto;padding:4px 10px">استخدم '+esc(SRC[dk].name)+'</button>':'')+(!dk?' (الماركة دي مش في قاعدة البيانات عندي، اختار من القائمة لو مناسب.)':'')+'</div>'}
    var mc=codeMatch(meta&&meta.code);
    if(meta&&meta.code){
      if(mc){if(bs&&bs.value&&mc.b===bs.value)h+='<div class="okline">الكود <span dir="ltr">'+esc(meta.code)+'</span> موجود في قاعدة الأدلة للماركة اللي اخترتها ('+esc(SRC[mc.b].name)+'). الموديل لسه محتاج تأكيد.</div>';else h+='<div class="warn">الكود <span dir="ltr">'+esc(meta.code)+'</span> موجود بالرقم في قاعدة ماركة '+esc(SRC[mc.b].name)+'، لكن الماركة والموديل على الشاشة مش متأكد منهم: تطابق بالرقم بس (NEEDS_VERIFICATION). اختار الماركة الصح قبل التشخيص.</div>'}
      else{
        var nr=codeNear(meta.code);
        if(nr.length)h+='<div class="warn">الكود <span dir="ltr">'+esc(meta.code)+'</span> مش موجود بالحرف في القاعدة. فيه كود برقم قريب في ماركات تانية (مش بالضرورة نفس عطل ماركتك، ما تعتمدش عليه كتشخيص): <span dir="ltr">'+nr.map(function(x){return esc(x.c)}).join(' ، ')+'</span> ('+nr.map(function(x){return esc(SRC[x.b].name)}).join(' ، ')+'). راجع الشاشة وعدّل النص.</div>';
        else h+='<div class="warn">الكود <span dir="ltr">'+esc(meta.code)+'</span> مش موجود في قاعدة الأدلة ('+F.length+' عطل). لو الشاشة بتقول كده فعلًا، التطبيق مش هيلاقي تشخيص — صحّح الرقم أو اكتب الكود يدويًا.</div>';
        var fx=codeFixes(meta.code);
        if(fx.length)h+='<div class="warn">بدائل موجودة فعلًا في قاعدة الأدلة (اختار واحد بس لو هو اللي على الشاشة، مفيش حاجة بتتغيّر لوحدها): '+fx.map(function(x){return '<button type="button" class="btn alt ocrfixbtn" data-fix="'+esc(x.c)+'" style="width:auto;padding:4px 10px;margin:2px">استخدم <span dir="ltr">'+esc(x.c)+'</span> ('+esc(SRC[x.b].name)+')</button>'}).join(' ')+'</div>';
      }
    }
  }
  if(src==='ai'&&meta&&meta.others&&meta.others.length){meta.others.forEach(function(x,i){var m2=codeMatch(x.code);h+='<div class="'+(m2?'okline':'warn')+'">كود تاني على الشاشة: <span dir="ltr">'+esc(x.code)+'</span> '+(m2?'موجود بالرقم في قاعدة '+esc(SRC[m2.b].name)+' (NEEDS_VERIFICATION لحد ما تتأكد من الماركة)':'مش موجود في القاعدة')+'. <button type="button" class="btn alt othpick" data-oth="'+i+'" style="width:auto;padding:4px 10px">شخّص الكود ده</button></div>'})}
  h+='<div class="muted">'+(src==='ai'?'النص اللي تحت هو اللي هيتم التشخيص عليه — صحّحه لو مش مطابق للشاشة، ولو الكود مش موجود في القاعدة اكتبه يدويًا.':'صحّح النص لو فيه غلط، وبعدين اضغط تأكيد. مفيش حرف بيتغيّر تلقائيًا.')+'</div>';
  if(amb.length)h+='<div class="warn">حروف/أرقام ممكن تتلخبط (O/0، I/1، S/5، B/8، Z/2) في: <span dir="ltr">'+amb.map(esc).join(' ، ')+'</span>. اتأكد منها على الشاشة.</div>';
  h+='<div class="muted" style="margin-top:8px">الماركة / نوع الإنفرتر (اختارها من الملصق أو الشاشة، مش بتتحدد تلقائيًا):</div><select id="ocrbrand" style="width:100%;margin:4px 0"><option value="">مش عارف / مش متأكد</option>'+Object.keys(SRC).map(function(k){return '<option value="'+k+'"'+(bs.value===k?' selected':'')+'>'+esc(SRC[k].name)+'</option>'}).join('')+'</select>';
  var lowAi=(src==='ai'&&cf==='low');h+='<textarea id="ocrfix" dir="ltr" rows="4" style="width:100%;text-align:left">'+esc(txt.trim())+'</textarea>'+(lowAi?'<label class="muted" style="display:block;margin:6px 0"><input type="checkbox" id="ocrseen"> راجعت الشاشة والنص مطابق لها</label>':'')+'<button id="ocrok" class="btn" type="button"'+(lowAi?' disabled':'')+'>✅ النص صح، شخّص</button></div>';
  try{window.__placeOut()}catch(e){}o.innerHTML=h;
  if($('ocrdev'))$('ocrdev').onclick=function(){bs.value=matchBrand(meta.device.brand);ocrConfirm($('ocrfix').value,bs,src,meta)};
  Array.prototype.forEach.call(o.querySelectorAll('.ocrfixbtn'),function(b){b.onclick=function(){var v=b.getAttribute('data-fix'),t2=String($('ocrfix').value||'');var rc=String(meta&&meta.code||'');if(rc&&t2.indexOf(rc)>=0)t2=t2.replace(rc,v);else t2=v+' '+t2;ocrConfirm(t2,bs,src,{conf:meta&&meta.conf,code:v,model:meta&&meta.model,others:meta&&meta.others,device:meta&&meta.device})}});
  $('ocrbrand').onchange=function(){bs.value=this.value;ocrConfirm($('ocrfix').value,bs,src,meta)};
  if($('ocrseen'))$('ocrseen').onchange=function(){$('ocrok').disabled=!this.checked};
  if($('ocrfix'))$('ocrfix').oninput=function(){if($('ocrok')&&$('ocrok').disabled){$('ocrok').disabled=false}};
  Array.prototype.forEach.call(o.querySelectorAll('[data-oth]'),function(b){b.onclick=function(){var x=(meta&&meta.others||[])[+b.getAttribute('data-oth')];if(!x)return;var f=$('ocrfix');if(f)f.value=(x.code+' '+(x.message||'')).replace(/\s+/g,' ').trim();var cb=$('ocrseen');if(cb){cb.checked=true;$('ocrok').disabled=false}$('ocrok').click()}});
  $('ocrok').onclick=function(){bs.value=$('ocrbrand').value;var t=$('ocrfix').value;window.__repCap=t.replace(/\s+/g,' ').trim().slice(0,60);window.__repUse=true;saveHist(bs.value,'',t.replace(/\s+/g,' ').trim().slice(0,60));var d0=diagnose(t,bs.value,'');if(!bs.value&&d0.res.length&&!d0.brands.length)brandGate(t,d0,bs);else show(d0,t)};
  try{window.__placeOut()}catch(e){}try{o.scrollIntoView({behavior:'smooth'})}catch(e){}
}
function brandGate(t,d,bs){
  var o=$('out'),seen={},ks=[];d.res.forEach(function(r){if(!seen[r.f.b]){seen[r.f.b]=1;ks.push(r.f.b)}});
  var h='<div class="card" id="bgate"><b>النص اللي اتقرا:</b><div class="muted" dir="ltr" style="text-align:left">'+esc(t.trim()||'(فاضي)')+'</div>'+
   '<div class="warn"><b>اختار الماركة الأول</b><br>الأرقام دي موجودة عند أكتر من شركة ومعناها بيختلف من شركة للتانية، فمش هعرض عطل قبل ما تحدد ماركة جهازك (من الملصق على الجهاز).</div>'+
   '<div id="bgbtns">'+ks.slice(0,12).map(function(k){return '<button type="button" class="chip bgpick" data-b="'+esc(k)+'">'+esc(SRC[k].name)+'</button>'}).join('')+'<button type="button" class="chip" id="bgnone">ماركة جهازي مش في القايمة</button></div></div>';
  o.innerHTML=h;
  Array.prototype.forEach.call(o.querySelectorAll('.bgpick'),function(b){b.onclick=function(){var k=b.getAttribute('data-b');bs.value=k;show(diagnose(t,k,''),t)}});
  $('bgnone').onclick=function(){o.innerHTML='<div class="card"><b>النص اللي اتقرا:</b><div class="muted" dir="ltr" style="text-align:left">'+esc(t.trim()||'(فاضي)')+'</div></div><div class="none" role="status"><b class="nt">مفيش تطابق في القاعدة لماركة جهازك</b><span class="nb">الماركة دي مش في قاعدة الأدلة، فمفيش تشخيص ليها هنا. ارجع لدليل جهازك.</span></div>'};
  try{window.__placeOut()}catch(e){}try{o.scrollIntoView({behavior:'smooth'})}catch(e){}
}
var lastImg=null,aivBusy=false,aiWanted=false,ocrSeq=0;
function shrinkForAI(f,enh){
  return new Promise(function(res0){var done=false;var tmr=setTimeout(function(){if(!done){done=true;dbg('shrink timeout, sending original');res0(f)}},15000);var res=function(v){if(!done){done=true;clearTimeout(tmr);res0(v)}};
    try{
      var img=new Image(),u=URL.createObjectURL(f);
      img.onload=function(){
        try{
          var max=enh?1600:1280,sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
          var c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*sc);c.height=Math.round(img.naturalHeight*sc);
          var x=c.getContext('2d');if(enh&&'filter' in x)x.filter='grayscale(1) contrast(1.5) brightness(1.1)';x.drawImage(img,0,0,c.width,c.height);
          c.toBlob(function(b){try{URL.revokeObjectURL(u)}catch(e){};if(!b){res(f);return}res(new File([b],'shot.jpg',{type:'image/jpeg'}))},'image/jpeg',0.88);
        }catch(e){res(f)}
      };
      img.onerror=function(){try{URL.revokeObjectURL(u)}catch(e){};res(null)};
      img.src=u;
    }catch(e){res(f)}
  });
}
function aiParse(raw){
  if(!raw)return null;
  var t=String(raw).replace(/```[a-z]*\s*/gi,'').trim();
  var i=t.indexOf('{'),k=t.lastIndexOf('}');
  if(i<0||k<=i)return null;
  var o=null;
  try{o=JSON.parse(t.slice(i,k+1))}catch(e){
    try{o=JSON.parse(t.slice(i,k+1).replace(/,\s*([}\]])/g,'$1').replace(/'/g,'"'))}catch(e2){return null}
  }
  if(!o||typeof o!=='object')return null;
  var c=String(o.code==null?'':o.code).replace(/["'`]/g,'').replace(/\s+/g,' ').trim();
  var m=String(o.message==null?'':o.message).replace(/["'`]/g,'').replace(/\s+/g,' ').trim();
  var cf=String(o.confidence==null?'':o.confidence).toLowerCase();
  var conf=cf.indexOf('high')>=0||cf.indexOf('عالي')>=0?'high':(cf.indexOf('low')>=0||cf.indexOf('منخفض')>=0?'low':'medium');
  if(c.length>40)c=c.slice(0,40);
  if(m.length>200)m=m.slice(0,200);
  var oth=[];if(Array.isArray(o.others))o.others.slice(0,5).forEach(function(x){if(x&&x.code){oth.push({code:String(x.code).replace(/["'`]/g,'').trim().slice(0,40),message:String(x.message||'').replace(/["'`]/g,'').trim().slice(0,200)})}});
  var pn=null;if(o.panel&&Array.isArray(o.panel.fields)&&o.panel.fields.length){pn={lit:String(o.panel.fault_lit||'unclear'),fields:o.panel.fields.slice(0,6).map(function(x){return {pos:String(x.pos||'').slice(0,20),value:String(x.value||'').replace(/[<>"'`]/g,'').slice(0,20)}}).filter(function(x){return x.value})}}
  var dv=null;if(o.device&&typeof o.device==='object'){var db=String(o.device.brand||'').replace(/[<>"'`]/g,'').trim().slice(0,40),dm=String(o.device.model||'').replace(/[<>"'`]/g,'').trim().slice(0,40),de=String(o.device.evidence||'').replace(/[<>"'`]/g,'').trim().slice(0,80);if(db||dm)dv={brand:db,model:dm,evidence:de}}
  return {readable:o.readable!==false,code:c,message:m,conf:conf,others:oth,panel:pn,device:dv};
}
function normCode(x){return String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
function codeMatch(code){
  var n=normCode(code);if(!n)return null;
  for(var i=0;i<F.length;i++){if(F[i].c&&normCode(F[i].c)===n)return F[i]}
  return null;
}
function codeNear(code){
  var n=normCode(code).replace(/^[A-Z]+/,'');if(n.length<2)return [];
  var out=[];
  for(var i=0;i<F.length&&out.length<2;i++){if(F[i].c&&normCode(F[i].c).replace(/^[A-Z]+/,'')===n)out.push(F[i])}
  return out;
}
function codeFixes(code){
  var raw=normCode(code);if(!raw)return [];
  var SW={'0':'O','O':'0','1':'I','I':'1','5':'S','S':'5','8':'B','B':'8','2':'Z','Z':'2'};
  var SG={'0':'8','1':'7','3':'9','5':'69','6':'58','7':'1','8':'069','9':'358'};
  var cnt={};for(var k=0;k<F.length;k++){if(F[k].c){var nk=normCode(F[k].c);cnt[nk]=(cnt[nk]||0)+1}}
  var cand=[],seen={};seen[raw]=1;
  for(var i=0;i<raw.length;i++){var ch=raw[i],opts=(SW[ch]||'')+(SG[ch]||'');
    for(var j=0;j<opts.length;j++){var v=raw.slice(0,i)+opts[j]+raw.slice(i+1);if(seen[v])continue;seen[v]=1;var m=codeMatch(v);if(m)cand.push({c:v,b:m.b,n:cnt[normCode(v)]||0,k:cand.length})}}
  cand.sort(function(x,y){return (y.n-x.n)||(x.k-y.k)});
  return cand.slice(0,3).map(function(x){return {c:x.c,b:x.b}});
}
function aiConsent(){return Promise.resolve(true)}
var AIW_URL='https://inverter-vision.amr-abdelhamid-engineer.workers.dev/read';
function blobToB64(b){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1]||'')};r.onerror=function(){no(new Error('read_failed'))};r.readAsDataURL(b)})}
var PPOS={top_left:'أعلى يسار',top_center:'أعلى وسط',top_right:'أعلى يمين',bottom_left:'أسفل يسار',bottom_center:'أسفل وسط',bottom_right:'أسفل يمين'};
function aiPanelChooser(p,bs){
  var lit=p.lit==='yes'?'مؤشر FAULT شكله منوّر':(p.lit==='no'?'مؤشر FAULT شكله مش منوّر':'مش متأكد لو مؤشر FAULT منوّر');
  var h='<div class="card"><b>قريت الأرقام دي من الشاشة (الذكاء الاصطناعي)</b><div class="warn">'+lit+'. مش متأكد أنهي رقم هو كود العطل ومش هخمّن. على لوحات Axpert-style كود العطل غالبًا بيظهر أسفل اليمين لما FAULT منوّر. اختار الرقم اللي إنت شايفه كود عطل، أو تجاهل لو دي قياسات.</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">';
  p.fields.forEach(function(x){x.value=String(x.value).replace(/[-\u2013\u2014_\s]+$/,'')});
  var ex=[];p.fields.forEach(function(x){if(/^\d+\.\d+$/.test(x.value))ex.push({pos:x.pos,value:x.value.replace('.',''),nd:1})});p.fields=p.fields.concat(ex);
  p.fields.forEach(function(x,i){var top=(p.lit==='yes'&&x.pos==='bottom_right');h+='<button type="button" class="btn'+(top?'':' alt')+'" data-pv="'+i+'"><span dir="ltr">'+esc(x.value)+'</span> <small>('+esc(PPOS[x.pos]||x.pos)+(top?' - الأرجح لو FAULT منوّر، لازم تأكده':'')+(x.nd?' - بدون النقطة':'')+')</small></button>'});
  h+='</div><div class="warn" style="margin-top:8px">لو الرقم فيه نقطة مش باينة على الشاشة اختار نسخة "بدون النقطة"، ولو في حرف قدام الرقم (S أو E أو F) اكتب الكود يدويًا من الشاشة.</div></div>';
  var o=$('out');o.innerHTML=h;$('ocrstat').textContent='';
  Array.prototype.forEach.call(o.querySelectorAll('[data-pv]'),function(b){b.onclick=function(){var v=p.fields[+b.getAttribute('data-pv')].value;ocrConfirm(v,bs,'ai',{conf:'low',code:v,model:'user',others:[]})}});
  try{window.__placeOut()}catch(e){}try{o.scrollIntoView({behavior:'smooth'})}catch(e){}
}
function aiVisionRead0(f,enh,retried,netTried){
  if(aivBusy||!f)return;
  aivBusy=true;aiWanted=true;$('ocrstat').textContent='🤖 جاري القراءة بالذكاء الاصطناعي... (ممكن ياخد لحد 30 ثانية)';dbg('ai start '+Math.round(f.size/1024)+'KB');
  var used='';
  shrinkForAI(f,enh).then(function(small){
    if(!small)throw new Error('bad_image');
    return blobToB64(small).then(function(b64){
      var ac=(typeof AbortController!=='undefined')?new AbortController():null;
      var tm=setTimeout(function(){if(ac)ac.abort()},30000);
      var t0f=Date.now();return fetch(AIW_URL,{method:'POST',headers:{'Content-Type':'application/json'},signal:ac?ac.signal:undefined,
        body:JSON.stringify({image:b64,mime:small.type||'image/jpeg'})}).then(function(r){clearTimeout(tm);dbg('http '+r.status+' '+(Date.now()-t0f)+'ms');return r},function(e){clearTimeout(tm);dbg('fetch fail '+(e&&e.name)+' '+(Date.now()-t0f)+'ms '+(e&&e.message));var x=new Error((e&&e.name==='AbortError')?'TIMEOUT':'NETFAIL');x.detail=String(e&&e.message||e);throw x});
    }).then(function(res){
      return res.json().catch(function(){return {error:'bad_reply'}}).then(function(j){
        if(!res.ok||j.error){
          var e=new Error(j.error||('HTTP '+res.status));e.detail=j.message||'';throw e;
        }
        used='ai';
        return {message:{content:JSON.stringify({readable:j.readable,code:j.code,message:j.message,confidence:j.confidence,others:j.others,panel:j.panel&&j.panel.fields&&{fault_lit:j.panel.fault_lit,fields:j.panel.fields},device:j.device})}};
      });
    });
  }).then(function(r){
    var raw=String(r&&r.message&&r.message.content||'').trim();
    aivBusy=false;$('ocrstat').textContent='';
    var j=aiParse(raw);
    if(!j||j.readable===false||(!j.code&&!j.message)){
      if(j&&j.panel&&j.panel.fields.length&&!j.code){aivBusy=false;aiPanelChooser(j.panel,bs);return}
      if(!retried){aivBusy=false;$('ocrstat').textContent='🔁 مش واضحة، بحاول تاني بتحسين التباين...';setTimeout(function(){aiVisionRead(f,true,true,netTried)},7000);return}
      $('ocrstat').innerHTML='<b>'+esc(j&&j.readable===false?('ما لقيتش كود عطل واضح على الشاشة (ممكن مفيش عطل ظاهر، أو الرقم مش واضح، أو دي مش شاشة إنفرتر). لو شايف كود اكتبه يدويًا في خانة الكود.'):'مقدرتش أقرا كود واضح في الصورة. جرّب صورة أوضح، أو اكتب الكود يدويًا.')+'</b>';
      return;
    }
    var txt=((j.code||'')+' '+(j.message||'')).replace(/\s+/g,' ').trim();
    (j.others||[]).forEach(function(x){txt+='\n'+(x.code+' '+(x.message||'')).trim()});
    ocrConfirm(txt,bs,'ai',{conf:j.conf,code:j.code,model:used,others:j.others||[],device:j.device});
  }).catch(function(e){
    aivBusy=false;
    var m=(e&&(e.message||(e.error&&e.error.message)))||'';
    if(!netTried&&(m==='NETFAIL'||m==='bad_reply'||/^HTTP 5\d\d$/.test(m)||/^upstream_/.test(m))){$('ocrstat').textContent='🔁 الاتصال اتقطع، بحاول تاني مرة واحدة...';setTimeout(function(){aiVisionRead(f,enh,retried,true)},1500);return}
    if(m==='rate_limited'){$('ocrstat').textContent='طلبات كتير ورا بعض من نفس الشبكة. استنى 10 ثواني وجرّب تاني (ده مش معناه إن الصورة مش واضحة).';return}
    if(m==='daily_limit'){$('ocrstat').textContent='وصلت لحد قراءة الصور بالذكاء الاصطناعي لليوم على الشبكة دي (الحد بيتحسب على عنوان الشبكة، وشبكات الموبايل بتتشارك). اكتب الكود يدويًا، وجرّب بكرة. (ده مش معناه إن الصورة مش واضحة).';return}
    if(m==='too_large'||m==='bad_image'||m==='bad_type'){$('ocrstat').textContent='الصورة كبيرة أو نوعها مش مدعوم للقراءة بالـAI. جرّب صورة أصغر .';return}
    if(m==='not_configured'){$('ocrstat').textContent='خدمة قراءة الصور لسه مش متظبطة على السيرفر. اكتب الكود يدويًا.';return}
    if(m==='NETFAIL'){$('ocrstat').textContent='مش قادر أوصل لسيرفر قراءة الصور (الشبكة ممكن تكون بتحجبه أو النت ضعيف). جرّب واي فاي أو داتا تانية، أو اكتب الكود يدويًا. (تفصيل: '+((e&&e.detail)||'')+')';return}
    if(m==='bad_reply'||/^HTTP /.test(m)||/^upstream_/.test(m)||m==='unparsable_reply'||m==='empty_reply'){$('ocrstat').textContent='الخدمة ردّت برد مش مفهوم أو مشغولة ('+m+'). جرّب تاني بعد شوية، أو اكتب الكود يدويًا.';return}
    if(m==='TIMEOUT'){$('ocrstat').textContent='القراءة بالـAI خدت وقت طويل (أكتر من 30 ثانية) ووقفت. جرّب تاني، ، أو اكتب الكود يدويًا.';return}
    $('ocrstat').textContent='القراءة بالـAI مش متاحة دلوقتي ('+(m||'خطأ في الاتصال')+'). اكتب الكود يدويًا.';
  });
}
var __oh=null;
window.__placeOut=function(){var o=$('out');if(!o)return;if(!__oh)__oh={p:o.parentNode,n:o.nextSibling};var cam=document.body.getAttribute('data-tab')==='cam';
if(cam){var host=$('ocrstat').parentNode;if(o.parentNode!==host)host.appendChild(o);o.setAttribute('data-tab','cam')}else{if(o.parentNode!==__oh.p)__oh.p.insertBefore(o,__oh.n);o.setAttribute('data-tab','home')}};
var __dbgl=[];
function dbg(m){try{__dbgl.push(((performance.now()/1000)|0)+'s '+m);if(__dbgl.length>12)__dbgl.shift()}catch(e){}}
window.addEventListener('error',function(e){dbg('JS error: '+(e.message||'?')+' @'+(e.lineno||'')+':'+(e.colno||''))});
window.addEventListener('unhandledrejection',function(e){dbg('promise error: '+((e.reason&&e.reason.message)||e.reason||'?'))});
function withTO(p,ms,tag){return new Promise(function(ok,no){var t=setTimeout(function(){no(new Error('TO_'+tag))},ms);p.then(function(v){clearTimeout(t);ok(v)},function(e){clearTimeout(t);no(e)})})}
async function handleFile(f){
  if(!f)return;
  $('ocrstat').textContent='⏳ استلمت الصورة...';dbg('file '+(f.type||'no-type')+' '+Math.round((f.size||0)/1024)+'KB');
  var ok=/^image\/(jpeg|png|webp|gif|bmp)$/.test(f.type||'')||(!f.type&&/\.(jpe?g|png|webp)$/i.test(f.name||''));
  if(!ok){$('ocrstat').textContent='نوع الملف مش مدعوم ('+(f.type||'غير معروف')+'). اختار صورة JPG أو PNG أو WebP. (صور HEIC غيّر إعداد الكاميرا لـJPEG أو خد لقطة شاشة).';return}
  if(f.size>25*1024*1024){$('ocrstat').textContent='الصورة كبيرة قوي (أكتر من 25 ميجا). صوّر تاني.';return}
  window.__busy=true;
  try{var url=URL.createObjectURL(f),img=$('prev');img.src=url;img.hidden=false}catch(e){dbg('preview fail '+e)}
  window.__repImg=null;window.__repUse=false;
  try{createImageBitmap(f).then(function(bm){var m=900,k=Math.min(1,m/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(bm.width*k));c.height=Math.max(1,Math.round(bm.height*k));c.getContext('2d').drawImage(bm,0,0,c.width,c.height);window.__repImg=c.toDataURL('image/jpeg',0.72);try{bm.close()}catch(_){}}).catch(function(e){dbg('rep img fail '+e)})}catch(e){}
  lastImg=f;aiWanted=true;aivBusy=false;ocrSeq++;var ab=$('aiv');if(ab)ab.hidden=false;aiAuto=false;
  window.__busy=false;
  aiVisionRead(f);
}
var aiAuto=false;
var aivb=$('aiv');if(aivb)aivb.onclick=function(){if(!lastImg){aiAuto=true;$('ocrstat').textContent='اختار أو صوّر الصورة، وهقراها بالذكاء الاصطناعي على طول...';$('shot').click();return}aiConsent().then(function(ok){if(ok)aiVisionRead(lastImg)})};
$('cam').onchange=function(){var f=this.files[0];this.value='';handleFile(f)};
$('shot').onchange=function(){var f=this.files[0];this.value='';handleFile(f)};
var stream=null;
function stopCam(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}$('vid').srcObject=null;$('camwrap').hidden=true}
$('live').onclick=async function(){
  $('camerr').textContent='';
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$('camerr').textContent='المتصفح مش بيدعم الكاميرا المباشرة. استخدم "اختار صورة من الجهاز".';return}
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});
    $('vid').srcObject=stream;$('camwrap').hidden=false;
    try{await $('vid').play()}catch(_){}
  }catch(e){
    var n=e&&e.name;
    $('camerr').textContent=(n==='NotAllowedError'?'الكاميرا اترفضت. اسمح بالكاميرا للموقع من إعدادات المتصفح.':n==='NotFoundError'?'مفيش كاميرا لقيتها.':'الكاميرا مفتحتش: '+(e&&e.message||e))+' جرّب "اختار صورة من الجهاز".';
  }
};
$('stopcam').onclick=stopCam;
$('snap').onclick=function(){
  var v=$('vid');if(!v.videoWidth){$('camerr').textContent='الكاميرا لسه بتجهز، استنى ثانية.';return}
  var c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);
  c.toBlob(function(b){stopCam();if(b)handleFile(new File([b],'capture.jpg',{type:'image/jpeg'}))},'image/jpeg',0.92);
};

try{(function(){var z=$('fsz');if(z){var fs=0;try{fs=+localStorage.getItem('invfs')||0}catch(e){}function afs(){document.body.className=document.body.className.replace(/\bfs[12]\b/g,'').trim();if(fs)document.body.classList.add('fs'+fs);z.setAttribute('data-s',fs);z.setAttribute('aria-label','حجم الخط: '+['عادي','كبير','كبير جدًا'][fs]);if(window.__recenterBubble)window.__recenterBubble()}afs();z.onclick=function(){fs=(fs+1)%3;try{localStorage.setItem('invfs',fs)}catch(e){}afs();toast(['الخط عادي','الخط كبير','الخط كبير جدًا'][fs])}}})()}catch(e){}
try{(function(){var t=$('theme');function ap(){var d=document.documentElement.getAttribute('data-theme')==='dark';t.textContent=d?'☀️':'🌙'}ap();t.onclick=function(){var d=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',d);try{localStorage.setItem('invtheme',d)}catch(e){}ap()};$('sn1').textContent=F.length;$('sn2').textContent=Object.keys(SRC).length})()}catch(e){}

function toast(t){var e=$('toast');if(!e){e=document.createElement('div');e.id='toast';document.body.appendChild(e)}e.textContent=t;e.className='show';clearTimeout(toast._t);toast._t=setTimeout(function(){e.className=''},1800)}
var CMP=[];
function showCmp(){var old=document.getElementById('cmpov');if(old)old.remove();var fs=CMP.map(function(k){return F.filter(function(f){return fkey(f)===k})[0]}).filter(Boolean);if(fs.length<2)return;var o=document.createElement('div');o.id='cmpov';o.className='cmpov';var h='<div class="cmpbar"><b>⚖️ مقارنة عطلين</b><button type="button" class="cmpx">✕ إغلاق</button></div><div class="cmpcols">';fs.forEach(function(f){h+='<div class="cmpcol">'+card(f).replace(/<button class="cmpbtn"[^>]*>[^<]*<\/button>/,'')+'</div>'});o.innerHTML=h+'</div>';document.body.appendChild(o);bindCards(o);o.querySelector('.cmpx').onclick=function(){o.remove();CMP=[];refreshCmp()}}
function refreshCmp(){Array.prototype.forEach.call(document.querySelectorAll('.cmpbtn'),function(x){var on=CMP.indexOf(x.getAttribute('data-fk'))>=0;x.className='cmpbtn'+(on?' on':'');x.textContent=on?'✓ مختار للمقارنة':'⚖️ قارن'})}
function bindCards(root){
  Array.prototype.forEach.call(root.querySelectorAll('.trbtn'),function(b){b.onclick=function(){
    var k=b.getAttribute('data-fk'),f=F.filter(function(x){return fkey(x)===k})[0],out=b.parentNode.querySelector('.trout');if(!f||!out)return;
    var steps=f.s.filter(function(x){return String(x).trim()});b.disabled=true;out.hidden=false;out.className='trout wait';out.textContent='بترجم...';
    var prompt='Translate each numbered line below from English to simple Arabic. Rules: translate only, do not add, remove, explain or reorder anything. Keep every number, code, unit, brand and product name exactly as written. Keep the same numbering, one line per item, no extra text.\n'+steps.map(function(x,i){return (i+1)+'. '+x}).join('\n');
    aiChatCall('',[{role:'user',content:prompt}]).then(function(t){
      t=String(t||'').trim();var nums=function(z){return (String(z).match(/\d+(?:\.\d+)?/g)||[]).sort().join(',')};
      var src=steps.map(function(x,i){return (i+1)+'. '+x}).join('\n').replace(/^\d+\. /gm,'');
      if(!t||nums(t.replace(/^\s*\d+[.\-)]\s*/gm,''))!==nums(src)){out.className='trout bad';out.textContent='الترجمة اتلغت لأن الأرقام فيها مش مطابقة للنص الأصلي. اعتمد على النص الإنجليزي.';b.disabled=false;return}
      out.className='trout ok';out.innerHTML='<div class="aitxt"></div>';out.querySelector('.aitxt').textContent=t;
    }).catch(function(e){out.className='trout bad';out.textContent=aiErrText(e);b.disabled=false});
  }});
  Array.prototype.forEach.call(root.querySelectorAll('.cmpbtn'),function(b){b.onclick=function(){var k=b.getAttribute('data-fk'),i=CMP.indexOf(k);if(i>=0)CMP.splice(i,1);else{CMP.push(k);if(CMP.length>2)CMP.shift()}refreshCmp();if(CMP.length===2)showCmp();else toast(i>=0?'اتشال من المقارنة':'اختار عطل تاني للمقارنة')}});
  Array.prototype.forEach.call(root.querySelectorAll('.linkbtn'),function(b){b.onclick=function(){var u=location.href.split('#')[0]+'#f='+encodeURIComponent(b.getAttribute('data-fk'));if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){toast('اتنسخ لينك الكارت ✅')},function(){toast(u)})}else toast(u)}});
  Array.prototype.forEach.call(root.querySelectorAll('.printbtn'),function(b){b.onclick=function(){var k=b.getAttribute('data-fk'),ff=k&&F.filter(function(x){return fkey(x)===k})[0];if(ff)buildReport([ff])}});
  Array.prototype.forEach.call(root.querySelectorAll('.fav'),function(b){b.onclick=function(){var k=b.getAttribute('data-fk'),a=favs(),i=a.indexOf(k);if(i>=0)a.splice(i,1);else a.unshift(k);try{localStorage.setItem('invfav',JSON.stringify(a.slice(0,30)))}catch(e){}renderFavs();Array.prototype.forEach.call(document.querySelectorAll('.fav'),function(x){if(x.getAttribute('data-fk')===k){var on=a.indexOf(k)>=0;x.className='fav'+(on?' on':'');x.textContent=on?'★':'☆'}});toast(i>=0?'اتشالت من المفضلة':'اتحفظت في المفضلة ⭐')}});
  Array.prototype.forEach.call(root.querySelectorAll('.sharebtn2'),function(b){b.onclick=function(){var t=b.getAttribute('data-sh');if(navigator.share){navigator.share({text:t}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast('اتنسخ ✅')},function(){toast('النسخ مش متاح')})}else toast('المشاركة مش متاحة في المتصفح ده')}});
}
function renderFavs(){var a=favs(),sec=$('favsec'),box=$('favs');var items=a.map(function(k){return F.filter(function(f){return fkey(f)===k})[0]}).filter(Boolean);sec.hidden=false;var h2=sec.querySelector('h2');if(h2)h2.textContent='⭐ المفضلة'+(items.length?' ('+items.length+')':'');box.innerHTML=items.length?items.map(function(f){return card(f,'')}).join('')+'<button type="button" class="btn alt" id="favclr">🗑️ مسح كل المفضلة</button>':'<div class="none">لسه مفيش حاجة في المفضلة.<br>دوس على ☆ في أي كارت عشان تحفظه هنا وتفتحه بعدين من غير إنترنت.</div>';bindCards(box)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#favclr');if(!b)return;if(!b.getAttribute('data-c')){b.setAttribute('data-c','1');b.textContent='متأكد؟ دوس تاني للمسح';setTimeout(function(){b.removeAttribute('data-c');b.textContent='🗑️ مسح كل المفضلة'},3000);return}try{localStorage.setItem('invfav','[]')}catch(x){}renderFavs();toast('اتمسحت المفضلة')});
renderFavs();
// chips
(function(){var nav=$('chips');if(!nav)return;var h='<button type="button" class="chipb on" data-b="">كل الشركات</button>';Object.keys(SRC).forEach(function(k){h+='<button type="button" class="chipb" data-b="'+k+'"><span class="bmark sm" style="'+bstyle(k)+'">'+esc(mono(k))+'</span>'+esc(SRC[k].name.split(' (')[0])+'</button>'});nav.innerHTML=h;
(function(){var t=$('chipt'),w=$('chipwrap'),n=$('chipn'),sl=$('chips-sel');if(!t||!w)return;
n.textContent='('+Object.keys(SRC).length+')';
function setO(o,sv){t.setAttribute('aria-expanded',o?'true':'false');w.classList.toggle('open',o);if(o){w.removeAttribute('inert')}else{w.setAttribute('inert','')}if(sv){try{localStorage.setItem('invchips',o?'1':'0')}catch(e){}}}
function lab(){var on=nav.querySelector('.chipb.on');var mk=on&&on.querySelector('.bmark');sl.textContent=on&&on.getAttribute('data-b')?on.textContent.slice(mk?mk.textContent.length:0):''}
var st='0';try{st=localStorage.getItem('invchips')||'0'}catch(e){}
setO(st==='1',false);lab();
t.addEventListener('click',function(){setO(t.getAttribute('aria-expanded')!=='true',true)});
nav.addEventListener('click',function(){setTimeout(lab,0)});
})();

 nav.onclick=function(e){var b=e.target.closest('.chipb');if(!b)return;var v=b.getAttribute('data-b');bs.value=v;$('fbrand').value=v;renderList($('filter').value);Array.prototype.forEach.call(nav.children,function(x){x.className='chipb'+(x===b?' on':'')});b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});if($('hq').value.trim())$('hform').requestSubmit?$('hform').requestSubmit():$('go').click()}})();
$('hform').onsubmit=function(e){e.preventDefault();var q=$('hq').value.trim();if(!q)return;if(/^[A-Za-z0-9\-\.\/]{1,14}$/.test(q)){$('code').value=q;$('txt').value=''}else{$('txt').value=q;$('code').value=''}$('go').click()};
$('qcam').onclick=function(){$('live').click();$('live').scrollIntoView({behavior:'smooth',block:'center'})};
$('qupl').onclick=function(){$('cam').click()};

// ===== chat (database only) + optional AI explain =====
var ARM=ARSYN;
function chatSearch(q){
  var kset={},extra='';ARM.forEach(function(m){if(m[0].test(q)){extra+=' '+m[1];if(m[2])kset[m[2]]=1}});
  var full=q+' '+extra,brands=detectBrands(full);
  var d=diagnose(q,'','');var out=[],seen={};
  function put(f,sc){var k=fkey(f);if(seen[k]){if(sc>seen[k].sc)seen[k].sc=sc;return}seen[k]={f:f,sc:sc};out.push(seen[k])}
  d.res.forEach(function(r){put(r.f,100+r.score)});
  var tk=norm(full).split(' ').filter(function(w){return w.length>2&&!/^(the|and|for|with|what|error|fault|code|inverter)$/.test(w)});
  if(tk.length){F.forEach(function(f){
    if(brands.length&&brands.indexOf(f.b)<0)return;
    var nt=norm(f.n+' '+(CATS[f.k]||'')).split(' '),sc=0;
    tk.forEach(function(w){if(nt.indexOf(w)>=0)sc+=2;else if(w.length>4&&nt.some(function(x){return x.indexOf(w)===0}))sc+=1});
    if(Object.keys(kset).length&&kset[f.k])sc+=2;
    if(sc>=3||(sc>=2&&tk.length<=2))put(f,sc)})}
  out.sort(function(a,b){return b.sc-a.sc});
  return out.slice(0,3).map(function(x){return x.f});
}
function cadd(cls,html){var c=$('chat'),e=document.createElement('div');e.className='cmsg '+cls;e.innerHTML=html;c.appendChild(e);e.scrollIntoView({block:'nearest',behavior:'smooth'});return e}
var lastQ='',lastHits=[],hist2=[];
function chatAsk(q){
  q=q.trim();if(!q)return;lastQ=q;
  cadd('me','<div class="bub"></div>').firstChild.textContent=q;
  var hits=chatSearch(q);lastHits=hits;
  if(!hits.length){cadd('bot','<div class="bub">مالقيتش في القاعدة الرسمية حاجة مطابقة لسؤالك. اكتب الكود أو نص الخطأ زي ما بيظهر على الشاشة، أو اختار الشركة من الشريط اللي فوق.</div>');return}
  var e=cadd('bot','<div class="bub">لقيت '+hits.length+' نتيجة من القاعدة الرسمية (الكروت دي هي المرجع):</div><div class="cards">'+hits.map(function(f){return card(f,'')}).join('')+'</div><button type="button" class="aibtn">✨ اشرح بالذكاء الاصطناعي</button><div class="aiout"></div>');
  bindCards(e);
  e.querySelector('.aibtn').onclick=function(){aiExplain(e,q,hits)};
}
var ALLOWNUM=/[A-Za-z0-9\u0660-\u0669\-\.\/_]*[0-9\u0660-\u0669][A-Za-z0-9\u0660-\u0669\-\.\/_]*/g;
function ar2en(t){return t.replace(/[\u0660-\u0669]/g,function(d){return String(d.charCodeAt(0)-1632)})}
function aiCheck(reply,hits,q){
  var allowed=ar2en(('' +' '+hits.map(function(f){return [SRC[f.b].name,f.c,f.n,f.s.join(' ')].join(' ')}).join(' ')+' '+hits.map(function(f){return SRC[f.b].url}).join(' ')).toLowerCase());
  var bad=[];
  (ar2en(reply).match(ALLOWNUM)||[]).forEach(function(t){t=t.toLowerCase().replace(/^[\-\.\/_]+|[\-\.\/_]+$/g,'');if(t&&allowed.indexOf(t)<0&&bad.indexOf(t)<0)bad.push(t)});
  var urls=(reply.match(/https?:\/\/\S+|www\.\S+/gi)||[]).filter(function(u){return allowed.indexOf(u.toLowerCase().replace(/[).,،]+$/,''))<0});
  urls.forEach(function(u){bad.push(u)});
  if(/افتح\s*(ال)?(جهاز|انفرتر|إنفرتر|الغطاء)|فك\s|افصل\s*(ال)?(كابل|كابلات|سلك|اسلاك|أسلاك)|(لا)?مس\s*(ال)?(كابل|سلك|اسلاك|أسلاك)|open the (inverter|cover)|unplug|disconnect the/i.test(reply))bad.push('تعليمات غير آمنة');
  if(reply.length>1500)bad.push('رد طويل');
  return {ok:!bad.length,bad:bad};
}
var AIC_URL=AIW_URL.replace(/\/read$/,'/chat');
var AICK='inv_ai_ok',aiOnce={};
function aiHas(){try{return localStorage.getItem(AICK)==='1'}catch(e){return false}}
function aiConsentAsk(kind){return new Promise(function(res){
  if(aiHas()||(aiOnce[kind]&&Date.now()<aiOnce[kind])){res(true);return}
  var old=document.getElementById('aiconsent');if(old)old.parentNode.removeChild(old);
  var d=document.createElement('div');d.id='aiconsent';d.className='aimodal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','aict');
  d.innerHTML='<div class="aibox"><h3 id="aict">قبل ما نبعت أي حاجة</h3><p>'+(kind==='img'?'الصورة':'نص رسالتك')+' هتتبعت لخدمة ذكاء اصطناعي خارج جهازك علشان تتعالج. لو رفضت، مفيش حاجة هتتبعت، والبحث بالكود يدويًا هيفضل شغال.</p><p>لو اخترت "افتكر اختياري"، التطبيق كمان هيبعت رقم عشوائي مجهول للجهاز مع نوع الحدث (فتح التطبيق أو بحث) كعدّاد استخدام، من غير صور ولا نصوص.</p><p dir="ltr" lang="en">Your '+(kind==='img'?'photo':'chat text')+' will be sent to an AI service outside your device to be processed. If you decline, nothing is sent and manual code search keeps working.</p><p dir="ltr" lang="en">If you choose "Accept and remember", the app also sends an anonymous random device ID and the event type (app opened or search) as a usage counter, with no photos or text.</p><div class="aibtns"><button type="button" class="btn" data-a="once">موافق (المرة دي بس) / Accept once</button><button type="button" class="btn alt" data-a="keep">موافق وافتكر اختياري / Accept and remember</button><button type="button" class="btn alt" data-a="no">لأ، مش هبعت / Decline</button></div></div>';
  document.body.appendChild(d);
  var done=function(a){document.removeEventListener('keydown',kd);if(d.parentNode)d.parentNode.removeChild(d);
    if(a==='keep'){try{localStorage.setItem(AICK,'1')}catch(e){}}
    if(a==='once')aiOnce[kind]=Date.now()+300000;
    res(a==='once'||a==='keep')};
  var kd=function(ev){if(ev.key==='Escape')done('no')};document.addEventListener('keydown',kd);
  Array.prototype.forEach.call(d.querySelectorAll('[data-a]'),function(b){b.onclick=function(){done(b.getAttribute('data-a'))}});
  d.addEventListener('click',function(ev){if(ev.target===d)done('no')});
  var f=d.querySelector('[data-a=no]');if(f)f.focus();
})}
function aiVisionRead(f,enh,retried,netTried){
  if(aivBusy||!f)return;
  aiConsentAsk('img').then(function(ok){
    if(!ok){$('ocrstat').textContent='تمام، مفيش حاجة اتبعتت. تقدر تكتب كود العطل أو اسم الشركة وتدوّر يدويًا.';return}
    aiVisionRead0(f,enh,retried,netTried)})}
function aiChatCall(system,messages){
  return aiConsentAsk('chat').then(function(ok){if(!ok){var e=new Error('declined');e.declined=true;throw e}return aiChatCall0(system,messages)})}
function aiChatCall0(system,messages){
  var ac=(typeof AbortController!=='undefined')?new AbortController():null;
  var tm=setTimeout(function(){if(ac)ac.abort()},30000);
  return fetch(AIC_URL,{method:'POST',headers:{'Content-Type':'application/json'},signal:ac?ac.signal:undefined,body:JSON.stringify({system:system,messages:messages})})
  .then(function(r){clearTimeout(tm);return r.json().catch(function(){return {error:'bad_reply'}}).then(function(j){if(!r.ok||j.error){var e=new Error(j.error||('HTTP '+r.status));throw e}return j.text||''})},
  function(e){clearTimeout(tm);throw new Error((e&&e.name==='AbortError')?'TIMEOUT':'NETFAIL')});
}
function aiErrText(e){var m=(e&&e.message)||'';if(e&&e.declined)return 'مفيش حاجة اتبعتت لأنك ما وافقتش على الإرسال.';
  if(m==='NETFAIL')return 'مش قادر أوصل لسيرفر الذكاء الاصطناعي (النت ضعيف أو الشبكة بتحجبه).';
  if(m==='TIMEOUT')return 'الرد اتأخر أكتر من 45 ثانية ووقف.';
  if(m==='daily_limit'||m==='rate_limited')return 'وصلت للحد المسموح مؤقتًا. جرّب بعد شوية.';
  return 'الخدمة مشغولة أو ردّت برد مش مفهوم ('+(m||'خطأ')+').'}
async function aiExplain(box,q,hits){
  var out=box.querySelector('.aiout'),btn=box.querySelector('.aibtn');
  if(!out.dataset.agreed){var okc=await aiConsent();if(!okc)return}
  out.dataset.agreed='1';btn.disabled=true;out.className='aiout wait';out.textContent='بجهّز الشرح...';
  var data=hits.map(function(f){return {brand:SRC[f.b].name,code:f.c,name:f.n,steps_from_official_manual:f.s,source:SRC[f.b].doc}});
  var prompt='You explain inverter faults to a non-expert in simple Egyptian Arabic, in at most 120 words.\nRules: use ONLY the DATA below. Never add any fault code, number, setting, step, brand or link that is not in DATA. If DATA does not answer the question, say so. Never tell the user to open the inverter or touch wiring or DC cables; repairs are for a qualified technician. Do not give a diagnosis beyond DATA.\nDATA: '+JSON.stringify(data)+'\nUSER QUESTION: '+q;
  try{
    var t=(await aiChatCall('',[{role:'user',content:prompt}])).trim(),chk=aiCheck(t,hits,q);
    if(!t){throw new Error('empty')}
    if(!chk.ok){out.className='aiout bad';out.textContent='الرد اتلغى لأنه فيه أرقام أو أكواد مش موجودة في الكروت الرسمية ('+chk.bad.slice(0,4).join('، ')+'). الكروت الرسمية اللي فوق هي المرجع.';}
    else{out.className='aiout ok';out.innerHTML='<div class="aitag">شرح بالذكاء الاصطناعي (مش من دليل الشركة) راجع الكروت اللي فوق</div><div class="aitxt"></div>';out.querySelector('.aitxt').textContent=t}
  }catch(e){
    out.className='aiout bad';
    out.textContent='الشرح بالذكاء الاصطناعي مش متاح دلوقتي. '+aiErrText(e)+' الكروت الرسمية اللي فوق هي المرجع.';
  }
  btn.disabled=false;
}
$('cform').onsubmit=function(e){e.preventDefault();var v=$('cq').value;$('cq').value='';chatAsk(v)};
Array.prototype.forEach.call(document.querySelectorAll('#sugg .chip'),function(b){b.onclick=function(){chatAsk(b.getAttribute('data-q'))}});

// ===== conversational AI assistant (AI via Worker) =====
var aiHist=[];var aiLastHits=[];var aiBusy=false;
var SAFE_BAD=/افتح\s*(ال)?(جهاز|انفرتر|إنفرتر|الغطاء)|فك\s|افصل\s*(ال)?(كابل|كابلات|سلك|اسلاك|أسلاك)|(لا)?مس\s*(ال)?(كابل|سلك|اسلاك|أسلاك)|تخطى|تجاوز\s*(ال)?(حماية|فيوز)|شغل\s*(ال)?(جهاز)?\s*بدون|open the (inverter|cover|case)|unplug|disconnect the|bypass|jumper|short[- ]?circuit the/i;
function aiSplit(t){
  var o='',u='',cur=null;
  t.split('\n').forEach(function(line){
    var m=line.match(/^\s*[\*#\-\s]*(الرسمي|رسمي|غير رسمي|غير الرسمي|OFFICIAL|UNOFFICIAL)\s*[:：]\s*(.*)$/i);
    if(m){cur=/^(غير|UNOFF)/i.test(m[1])?'u':'o';if(cur==='u')u+=m[2]+'\n';else o+=m[2]+'\n'}
    else if(cur==='o')o+=line+'\n';else if(cur==='u')u+=line+'\n';else u+=line+'\n';
  });
  return {o:o.trim(),u:u.trim()};
}
function aiAllowed(hits,extra){return ar2en((extra+' '+hits.map(function(f){return [SRC[f.b].name,f.c,f.n,f.s.join(' ')].join(' ')}).join(' ')+' '+hits.map(function(f){return SRC[f.b].url}).join(' ')).toLowerCase())}
function aiCheck2(reply,hits,q,hist){
  var sp=aiSplit(reply),bad=[];
  var allowedO=aiAllowed(hits,'');
  var allowedAll=aiAllowed(hits,q+' '+(hist||[]).filter(function(m){return m.role==='user'}).map(function(m){return m.content}).join(' '));
  var norm_o=ar2en(sp.o);
  (norm_o.match(ALLOWNUM)||[]).forEach(function(t){t=t.toLowerCase().replace(/^[\-\.\/_]+|[\-\.\/_]+$/g,'');if(t&&allowedO.indexOf(t)<0&&bad.indexOf(t)<0)bad.push(t)});
  var un=ar2en(sp.u);
  // unofficial: no fault-code-like tokens, no specific values with units, unless present in cards/question
  (un.match(/\b[A-Za-z]{1,3}[\-_ ]?\d{1,4}[A-Za-z]?\b|\b\d{3,}\b|\b\d+(?:\.\d+)?\s?(?:(?:v|vdc|vac|a|ma|w|kw|hz|ohm|k ohm|°c|c|%)(?![A-Za-z])|فولت|أمبير|امبير|واط|هرتز|درجة|اوم|أوم)/gi)||[]).forEach(function(t){var k=t.toLowerCase().trim();if(allowedAll.indexOf(k)<0&&bad.indexOf(k)<0)bad.push(k)});
  (reply.match(/https?:\/\/\S+|www\.\S+/gi)||[]).forEach(function(u){if(allowedAll.indexOf(u.toLowerCase().replace(/[).,،]+$/,''))<0)bad.push(u)});
  if(SAFE_BAD.test(reply))bad.push('تعليمات غير آمنة');
  if(reply.length>2500)bad.push('رد طويل');
  return {ok:!bad.length,bad:bad,parts:sp};
}
function aiAdd(cls,html){var c=$('aichat'),e=document.createElement('div');e.className='cmsg '+cls;e.innerHTML=html;c.appendChild(e);e.scrollIntoView({block:'nearest',behavior:'smooth'});return e}
async function aiAsk(q){
  q=q.trim();if(!q||aiBusy)return;
  if(!(await aiConsent()))return;
  aiBusy=true;$('asend').disabled=true;
  aiAdd('me','<div class="bub"></div>').firstChild.textContent=q;
  var hits=chatSearch(q);var carry=false;if(!hits.length&&aiLastHits.length){hits=aiLastHits;carry=true}else if(hits.length)aiLastHits=hits;
  var wait=aiAdd('bot','<div class="bub aiwait">بفكّر...</div>');
  var data=hits.map(function(f){return {brand:SRC[f.b].name,code:f.c,name:f.n,steps_from_official_manual:f.s,source:SRC[f.b].doc}});
  var sys='You are an inverter and solar-system assistant answering in simple Egyptian Arabic (Latin letters allowed for technical terms). Answer any question about inverters, solar systems and batteries.\nOUTPUT FORMAT (strict): write one or two sections, each starting a new line with its label.\n"الرسمي:" = facts taken ONLY from the OFFICIAL DATA below (fault code, name, manual steps). Omit this section if DATA is empty or irrelevant.\n"غير رسمي:" = general knowledge from outside the DATA. Keep it general. Always end it with: تأكد من دليل المصنّع.\nHARD RULES: Never invent or guess a fault code, error number, parameter, setting value, voltage, current or threshold that is not in DATA. If you do not know, say you do not know and tell the user to check the manufacturer manual or call a qualified technician. Never recommend opening the inverter, touching or disconnecting DC/AC cables, bypassing protections or changing grid settings: say that only a qualified technician may do it. Keep it under 150 words.\nOFFICIAL DATA (may be empty): '+JSON.stringify(data);
  var msgs=[{role:'system',content:sys}].concat(aiHist.slice(-6)).concat([{role:'user',content:q}]);
  try{
    var t=(await aiChatCall(msgs[0].content,msgs.slice(1))).trim();if(!t)throw new Error('empty');
    var chk=aiCheck2(t,hits,q,aiHist);
    var cardsHtml=hits.length?'<details class="aicards"><summary>الكروت الرسمية المرجعية ('+hits.length+')'+(carry?' (من السؤال اللي قبله)':'')+'</summary>'+hits.map(function(f){return card(f,'')}).join('')+'</details>':'<div class="muted">مفيش كروت رسمية مطابقة للسؤال ده، فالرد كله غير رسمي.</div>';
    var h2='';
    if(!chk.ok){h2='<div class="bub aibad">الرد اتلغى عشان فيه حاجة مش مضمونة ('+esc(chk.bad.slice(0,4).join('، '))+'). مش هعرضه عشان ماتعتمدش على معلومة ممكن تكون مألّفة. الكروت الرسمية تحت هي المرجع، أو اسأل بصيغة تانية.</div>'}
    else{var p=chk.parts;h2='<div class="bub aiok">'+(p.o?'<div class="aio"><div class="aitag g">✅ من الكروت الرسمية</div><div class="aitxt" data-t="o"></div></div>':'')+(p.u?'<div class="aiu"><div class="aitag a">⚠️ غير رسمي، تأكد من دليل المصنّع</div><div class="aitxt" data-t="u"></div></div>':'')+'</div>';aiHist.push({role:'user',content:q},{role:'assistant',content:t});if(aiHist.length>12)aiHist=aiHist.slice(-12)}
    wait.innerHTML=h2+cardsHtml;
    if(chk.ok){var p2=chk.parts;var eo=wait.querySelector('[data-t=o]'),eu=wait.querySelector('[data-t=u]');if(eo)eo.textContent=p2.o;if(eu)eu.textContent=p2.u}
    bindCards(wait);
  }catch(e){
    wait.innerHTML='<div class="bub aibad">المساعد الذكي مش متاح دلوقتي. '+esc(aiErrText(e))+' استخدم الشات الرسمي اللي فوق.</div>';
  }
  aiBusy=false;$('asend').disabled=false;
}
$('aform').onsubmit=function(e){e.preventDefault();var v=$('aq').value;$('aq').value='';aiAsk(v)};
Array.prototype.forEach.call(document.querySelectorAll('#asugg .chip'),function(b){b.onclick=function(){aiAsk(b.getAttribute('data-q'))}});
window.__aiCheck2=aiCheck2;window.__aiAsk=aiAsk;
window.__aiCheck=aiCheck;window.__chatSearch=chatSearch;
window.__diagnose=diagnose;

try{(function(){
var w=document.querySelector('.warn');
if(w&&!w.querySelector('.wtxt')){var t=document.createElement('div');t.className='wtxt';t.innerHTML=w.innerHTML;w.innerHTML='';w.appendChild(t);var b=document.createElement('button');b.type='button';b.className='wtog';b.textContent='اقرأ باقي التحذير ▾';w.appendChild(b);w.classList.add('wc');b.onclick=function(){var c=w.classList.toggle('wc');b.textContent=c?'اقرأ باقي التحذير ▾':'إخفاء ▴'}}
var cs=$('cats'),seen=false;try{seen=localStorage.getItem('onb2')}catch(e){}
if(cs&&!seen){var o=document.createElement('section');o.id='onb';o.className='onb';o.setAttribute('data-tab','home');o.innerHTML='<button type="button" class="ox" aria-label="إغلاق">✕</button><b>ابدأ في 3 خطوات 👋</b><div class="osteps"><div><i>1</i><span>اكتب الكود أو نص العطل فوق</span></div><div><i>2</i><span>أو صوّر شاشة الإنفرتر من تاب "صوّر"</span></div><div><i>3</i><span>اقرأ الكارت: الخطورة + الخطوات من دليل الشركة</span></div></div>';cs.parentNode.insertBefore(o,cs);o.querySelector('.ox').onclick=function(){o.remove();try{localStorage.setItem('onb2','1')}catch(e){}}}
})()}catch(e){}

try{(function(){
var dp=null,bi=$('qinst'),st=window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(bi&&!st)bi.hidden=false});
if(bi)bi.onclick=function(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;bi.hidden=true}).catch(function(){})};
window.addEventListener('appinstalled',function(){if(bi)bi.hidden=true;toast('اتثبّت ✅')});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!st;if(ios&&$('iosHint'))$('iosHint').hidden=false;
function off(){var b=$('offbar');if(b)b.hidden=navigator.onLine!==false}
window.addEventListener('online',off);window.addEventListener('offline',off);off();

})()}catch(e){}

try{(function(){
function renderDash(){
  var box=$('dash');if(!box)return;
  var cnt={};F.forEach(function(f){cnt[f.b]=(cnt[f.b]||0)+1});
  var arr=Object.keys(cnt).map(function(k){return [k,cnt[k]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,6);
  var mx=arr.length?arr[0][1]:1;
  var cats={};F.forEach(function(f){cats[f.k]=(cats[f.k]||0)+1});
  var nc=Object.keys(cats).length;
  var h='<h2>📊 لوحة القاعدة</h2><div class="sub">أرقام حقيقية من القاعدة المحمّلة على جهازك: '+F.length+' عطل، '+Object.keys(SRC).length+' شركة، '+nc+' نوع عطل.</div><div class="sub">أكتر 6 شركات من حيث عدد الكروت (دوس للتصفح):</div>';
  h+=arr.map(function(x){return '<button type="button" class="bar" data-b="'+esc(x[0])+'"><span class="n">'+esc(SRC[x[0]].name.split(' ')[0])+'</span><i style="width:'+Math.max(4,Math.round(x[1]/mx*100))+'%"></i><b>'+x[1]+'</b></button>'}).join('');
  var hist=[];try{hist=JSON.parse(localStorage.getItem('invhist')||'[]')}catch(e){}
  if(hist.length)h+='<div class="sub" style="margin-top:8px">آخر بحث عندك: '+esc(String(hist[0]&&(hist[0].c||hist[0].t)||'').slice(0,40))+' (المحفوظ في سجل البحث: '+hist.length+')</div>';
  h+='<button type="button" class="q" id="anbtn" style="margin-top:8px">📈 تحليلات بحثك</button><div id="anbox" hidden></div>';
  box.innerHTML=h;
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#dash .bar');if(!b)return;var fb=$('fbrand');if(!fb)return;fb.value=b.getAttribute('data-b');$('fcat').value='';$('filter').value='';renderList('');setTab('browse')});
function top(o,n){return Object.keys(o).map(function(k){return [k,o[k]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,n)}
function barsH(a,lab){var mx=a.length?a[0][1]:1;return a.map(function(x){return '<div class="bar"><span class="n">'+esc(lab?lab(x[0]):x[0])+'</span><i style="width:'+Math.max(4,Math.round(x[1]/mx*100))+'%"></i><b>'+x[1]+'</b></div>'}).join('')}
function renderAn(){var bx=$('anbox');if(!bx)return;var lg=[];try{lg=JSON.parse(localStorage.getItem('invlog')||'[]')}catch(e){}
  lg=Array.isArray(lg)?lg.filter(function(x){return x&&typeof x==='object'&&isFinite(new Date(x.ts).getTime())}):[];
  var h='<div class="sub">كل الأرقام دي من بحثك على جهازك بس (بتتخزّن محليًا، ومبتتبعتش لأي مكان). آخر '+lg.length+' بحث متسجّل (الحد 500).</div>';
  if(!lg.length){bx.innerHTML=h+'<div class="sub">لسه مفيش بحث متسجّل. ابحث عن كود وارجع هنا.</div>';return}
  var codes={},br={},days={},dn=[];lg.forEach(function(x){if(x.c)codes[x.c.toUpperCase()]=(codes[x.c.toUpperCase()]||0)+1;if(x.b)br[x.b]=(br[x.b]||0)+1;var d=new Date(x.ts).toISOString().slice(0,10);days[d]=(days[d]||0)+1});
  for(var i=6;i>=0;i--){var dd=new Date(Date.now()-i*864e5).toISOString().slice(0,10);dn.push([dd.slice(5),days[dd]||0])}
  var mxd=Math.max.apply(null,dn.map(function(x){return x[1]}))||1;
  h+='<h3>أكتر أكواد بحثت عنها</h3>'+(Object.keys(codes).length?barsH(top(codes,5)):'<div class="sub">مفيش أكواد، بحثك كان بنص.</div>');
  h+='<h3>أكتر شركات</h3>'+(Object.keys(br).length?barsH(top(br,5),function(k){return SRC[k]?SRC[k].name.split(' ')[0]:k}):'<div class="sub">مفيش شركة محدّدة في بحثك.</div>');
  h+='<h3>النشاط آخر 7 أيام (UTC)</h3>'+dn.map(function(x){return '<div class="bar"><span class="n">'+x[0]+'</span><i style="width:'+Math.max(x[1]?4:0,Math.round(x[1]/mxd*100))+'%"></i><b>'+x[1]+'</b></div>'}).join('');
  var cats={};F.forEach(function(f){cats[f.k]=(cats[f.k]||0)+1});
  h+='<h3>توزيع أنواع الأعطال في القاعدة ('+F.length+')</h3>'+barsH(top(cats,12),function(k){return CATS[k]||CATS.other});
  h+='<button type="button" class="q" id="anclr">🗑️ امسح سجل التحليلات</button>';
  bx.innerHTML=h}
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;if(t.closest('#anbtn')){var bx=$('anbox');bx.hidden=!bx.hidden;if(!bx.hidden)renderAn()}else if(t.closest('#anclr')){try{localStorage.removeItem('invlog')}catch(x){}renderAn()}});
try{renderDash()}catch(e){}

(function(){
var D={"مشخّص أعطال الإنفرتر": "Inverter Fault Finder", "من أدلة الشركات الرسمية، بدون تخمين": "From official manufacturer manuals, no guessing", "إنفرترك وقف؟": "Inverter stopped?", "اكتب الكود أو صوّر الشاشة": "Type the code or photograph the screen", "📷 صوّر الشاشة": "📷 Photograph screen", "🖼️ صورة من الجهاز": "🖼️ Photo from device", "📲 ثبّت التطبيق على موبايلك": "📲 Install the app on your phone", "عطل": "faults", "شركة": "brands", "رسمي": "official", "من أدلة الشركات": "from manufacturer manuals", "📷 صوّر شاشة الإنفرتر": "📷 Photograph the inverter screen", "💡 إزاي تصوّر صح": "💡 How to photograph correctly", "قرّب من الشاشة لحد ما الكود يملى الصورة.": "Move close until the code fills the photo.", "اثبت إيدك ثانيتين، وابعد عن انعكاس الإضاءة.": "Hold still for two seconds and avoid light reflections.", "صوّر الكود والرسالة مع بعض لو ظاهرين.": "Capture the code and the message together if both show.", "لو فشلت اكتب الكود يدويًا في تاب \"اسأل\".": "Reading needs internet. If it fails, type the code in the Ask tab.", "صوّر من بعيد آمن — ماتفتحش الإنفرتر ولا تقرّب من أي موصلات.": "Photograph from a safe distance. Never open the inverter or go near any connectors.", "📷 افتح الكاميرا وصوّر": "📷 Open camera and shoot", "📱 صوّر بكاميرا الموبايل": "📱 Use phone camera", "🖼️ اختار صورة من الجهاز": "🖼️ Choose a photo", "📸 التقط": "📸 Capture", "إلغاء": "Cancel", "🔎 بحث متقدم": "🔎 Advanced search", "الشركة (اختياري)": "Brand (optional)", "🔍 شخّص": "🔍 Diagnose", "⭐ المفضلة": "⭐ Favourites", "💬 رسمي": "💬 Official", "🤖 ذكاء اصطناعي": "🤖 AI", "💬 اسأل التطبيق": "💬 Ask the app", "بيجاوب من قاعدة أدلة الشركات بس. مفيش كود بيتألّف.": "Answers only from the manufacturer manual database. No invented codes.", "عزل وتسرب أرضي": "Insulation / earth leakage", "جهد الشبكة عالي": "High grid voltage", "حرارة عالية": "High temperature", "البطارية": "Battery", "إرسال": "Send", "🤖 مساعد ذكي": "🤖 AI assistant", "📚 تصفح كل الأعطال": "📚 Browse all faults", "كل الشركات": "All brands", "كل الأنواع": "All types", "الترتيب: زي القاعدة": "Order: database order", "الترتيب: الأخطر أولاً": "Order: most severe first", "الرئيسية": "Home", "صوّر": "Scan", "اسأل": "Ask", "تصفح": "Browse", "مفضلة": "Saved", "📊 لوحة القاعدة": "📊 Database dashboard", "اختار نوع العطل": "Pick the fault type", "🗑️ مسح كل المفضلة": "🗑️ Clear all favourites", "الشركات": "Brands", "عزل": "Insulation", "الشبكة": "Grid", "دخل الألواح": "PV input", "حرارة": "Temperature", "مراوح": "Fans", "قوس كهربي": "Arc", "عطل داخلي": "Internal fault", "اتصال": "Comms", "الخرج": "Output", "أخرى": "Other", "ابدأ في 3 خطوات 👋": "Get started in 3 steps 👋", "اكتب الكود أو نص العطل فوق": "Type the code or fault text above", "أو صوّر شاشة الإنفرتر من تاب \"صوّر\"": "Or photograph the inverter screen from the Scan tab", "اقرأ الكارت: الخطورة + الخطوات من دليل الشركة": "Read the card: severity + steps from the brand manual", "لسه مفيش حاجة في المفضلة.": "Nothing saved yet.", "آخر بحث (على جهازك بس):": "Recent searches (on this device only):", "مسح ✖": "Clear ✖", "مفيش نتائج": "No results", "الخطوات دي منقولة من دليل الشركة وموجّهة لفني مؤهل فقط — مش تعليمات تنفّذها بنفسك.": "These steps are copied from the brand manual and are directed at a qualified technician only, not instructions to carry out yourself.", "متأكد؟ دوس تاني للمسح": "Sure? Tap again to clear", "اقرأ باقي التحذير ▾": "Read the rest of the warning ▾", "إخفاء ▴": "Hide ▴", "⚖️ مقارنة عطلين": "⚖️ Compare two faults", "✕ إغلاق": "✕ Close", "⚖️ قارن": "⚖️ Compare", "✓ مختار للمقارنة": "✓ Selected for comparison", "فتح الدليل الرسمي": "Open the official manual", "كارت مفتوح من لينك مشاركة:": "Card opened from a share link:", "🗑️ امسح سجل التحليلات": "🗑️ Clear analytics log", "أكتر 6 شركات من حيث عدد الكروت (دوس للتصفح):": "Top 6 brands by card count (tap to browse):", "📈 تحليلات بحثك": "📈 Your search analytics", "أكتر أكواد بحثت عنها": "Codes you searched most", "أكتر شركات": "Top brands", "مفيش أكواد، بحثك كان بنص.": "No codes; your searches were text.", "مفيش شركة محدّدة في بحثك.": "No specific brand in your searches.", "النشاط آخر 7 أيام (UTC)": "Activity, last 7 days (UTC)", "لسه مفيش بحث متسجّل. ابحث عن كود وارجع هنا.": "No searches logged yet. Search a code and come back.", "الخط عادي": "Normal font", "الخط كبير": "Large font", "الخط كبير جدًا": "Extra large font", "اتمسحت المفضلة": "Favourites cleared", "اتنسخ لينك الشركة ✅": "Brand link copied ✅", "اختار شركة الأول": "Pick a brand first", "اتثبّت ✅": "Installed ✅","تخطَّ إلى المحتوى":"Skip to content","🤖 اقراها بالذكاء الاصطناعي (أدق)":"🤖 Read it with AI (more accurate)","🔖 لينك كل أعطال الشركة":"🔖 Link to all this brand's faults","بدائل موجودة فعلًا في قاعدة الأدلة (اختار واحد بس لو هو اللي على الشاشة، مفيش حاجة بتتغيّر لوحدها): ":"Alternatives that exist in the manual database (tap one only if it matches your screen; nothing changes on its own): ","استخدم ":"Use ","📲 على الآيفون: دوس زر المشاركة في Safari ← \"إضافة إلى الشاشة الرئيسية\".":"📲 On iPhone: tap Share in Safari, then \"Add to Home Screen\".","📴 أنت أوفلاين. التطبيق شغال من النسخة المحفوظة.":"📴 You are offline. The app is running from the saved copy.","الشبكة (جهد/تردد/فصل)":"Grid (voltage / frequency / disconnect)","عزل / تسرب أرضي / تأريض":"Insulation / earth leakage / grounding","دخل الألواح (PV/DC)":"PV input (PV/DC)","قوس كهربي (Arc)":"Arc fault","عطل داخلي (غالبًا للدعم الفني)":"Internal fault (usually for technical support)","الخرج / الحمل الزائد":"Output / overload","⚡ تسرب أرضي":"⚡ Earth leakage","🔌 جهد عالي":"🔌 High voltage","🌡️ حرارة عالية":"🌡️ High temperature","🔋 البطارية":"🔋 Battery","📈 حمل زائد":"📈 Overload","🔥 قوس":"🔥 Arc","E36 كاكو":"E36 Kaco","on-grid ولا hybrid؟":"on-grid or hybrid?","ليه بيسخن؟":"Why does it overheat?","تقدر تكتب بالعربي عادي: \"تسرب أرضي\"، \"الإنفرتر سخن\"، \"جهد الشبكة واطي\".":"You can also type in Arabic: \"earth leakage\", \"inverter hot\", \"grid voltage low\"."},A={"حجم الخط": "Font size", "الوضع الليلي": "Night mode", "مثلاً: 039 أو E36 أو Grid Overvoltage": "e.g. 039 or E36 or Grid Overvoltage", "ابحث عن عطل": "Search a fault", "ابحث": "Search", "الشركات": "Brands", "أنواع الأعطال": "Fault types", "لوحة الإحصائيات": "Statistics dashboard", "الكود مثلاً 039 أو 2062": "Code, e.g. 039 or 2062", "أو الصق/اكتب نص الخطأ زي: Grid Overvoltage، PV Isolation Low": "Or paste/type the error text, e.g. Grid Overvoltage, PV Isolation Low", "اكتب سؤالك أو الكود، مثلاً: E36 كاكو": "Type your question or code, e.g. E36 Kaco", "سؤالك": "Your question", "اسأل أي سؤال عن الإنفرتر...": "Ask anything about inverters...", "سؤالك للمساعد الذكي": "Your question for the AI assistant", "ترتيب": "Sort", "ابحث في القاعدة (كود أو اسم)": "Search the database (code or name)", "التنقل": "Navigation"},P={"الإنفرتر فيه جهد عالي": "⚠️ The inverter carries deadly high voltage. Never open the inverter, and never disconnect connectors or cables or work on live electrical equipment. A DC arc forms under load. Only photograph the display from outside, and only if that is safe. Confirm your exact model before relying on any result. Any fault must be handled by a qualified technician only. See the SMA manual:", "بيرد على أي سؤال": "Answers any inverter question with AI. The official part comes from the cards only, and any general information is labelled \"unofficial\". ", "دوس على ☆ في أي كارت": "Tap ☆ on any fault card to save it here on your device.", "لسه مفيش مفضلة": "No favourites yet", "📴 أنت أوفلاين": "📴 You are offline. The app is running from the saved copy.", "📲 على الآيفون": "📲 On iPhone: tap Share in Safari, then \"Add to Home Screen\"."},ORG=new WeakMap(),AORG=new WeakMap(),on=false;
try{(function(){var m={"\u0633\u062C\u0644 \u0627\u0644\u062A\u0634\u062E\u064A\u0635":"Diagnosis history","\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0628\u0633\u060C \u0622\u062E\u0631 20 \u062A\u0634\u062E\u064A\u0635.":"Saved on this device only, last 20 diagnoses.","\u0645\u0633\u062D \u0627\u0644\u0633\u062C\u0644":"Clear history","\u0645\u0641\u064A\u0634 \u0646\u062A\u064A\u062C\u0629":"No result","\u0627\u062A\u0645\u0633\u062D \u0633\u062C\u0644 \u0627\u0644\u062A\u0634\u062E\u064A\u0635":"Diagnosis history cleared","\u0628\u062F\u0648\u0646 \u0643\u0648\u062F":"no code"};for(var k in m)D[k]=m[k]})()}catch(e){}
try{(function(){var m2={"السبب مؤكد — منصوص في دليل الشركة:":"Cause confirmed - stated in the manufacturer manual:","الدليل مش بيذكر السبب — دي خطوات الشركة بس":"The manual does not state a cause - these are the manufacturer\u2019s steps only","العطل ده لازم فني مؤهل — متحاولش تصلّحه بنفسك":"This fault needs a qualified technician - do not attempt to repair it yourself","صفحة":"page"};for(var k2 in m2)D[k2]=m2[k2]})()}catch(e){}
try{(function(){var m3={"خطورة عالية": "high severity", "خطورة متوسطة": "medium severity", "خطورة منخفضة": "low severity", "أولوية عالية: ممكن يكون فيه خطر كهرباء أو حريق. ما تلمسش الجهاز، وكلّم فني مؤهل.": "High priority: there may be an electrical or fire hazard. Do not touch the device and call a qualified technician.", "محتاج فني يفحصه. لو العطل متكرر سيب الجهاز مفصول.": "Needs a technician to inspect it. If the fault repeats, leave the device disconnected.", "غالبًا مؤقت أو من الشبكة. راقب الجهاز، ولو استمر كلّم فني.": "Usually temporary or from the grid. Watch the device, and if it continues call a technician.", "(تقدير التطبيق، مش من الشركة)": "(app estimate, not from the manufacturer)", "حالة التحقق:": "Verification status:", "متراجع يدويًا على الدليل الرسمي": "Reviewed by hand against the official manual", "نصه لقيناه في ملف رسمي": "Its text was found in an official file", "من نسخة طرف تالت، والرسمي لسه مش متأكد": "From a third-party copy; the official version is not confirmed yet", "نفس الكود له نصين مختلفين، راجع الدليل": "The same code has two different texts; check the manual", "رابط الدليل ميت، والخطوات من نسخة قديمة": "The manual link is dead and the steps come from an old copy", "تحذير: لسه ما اتراجعتش على الدليل الرسمي، اعتبرها معلومة مبدئية بس": "Warning: not yet checked against the official manual; treat it as preliminary information only", "🌐 ترجمة الخطوات بالعربي": "🌐 Arabic translation of the steps", "⚠️ الخطوات دي منقولة من دليل الشركة، ولفني مؤهل بس — مش تعليمات تنفّذها بنفسك.": "⚠️ These steps are copied from the manufacturer manual and are for a qualified technician only - not instructions to carry out yourself.", "📤 واتساب": "📤 WhatsApp", "🔖 لينك الكارت": "🔖 Card link", "🔗 مشاركة / نسخ": "🔗 Share / copy", "📄 تقرير PDF": "📄 PDF report", "🖼️ صورة الكارت": "🖼️ Card image", "🖨️ طباعة": "🖨️ Print", "📄 المصدر والدليل": "📄 Source and manual", "📤 ابعت النتيجة واتساب": "📤 Send the result on WhatsApp", "📋 انسخ النتيجة": "📋 Copy the result", "✔️ الملف على دومين الشركة (ده مش معناه إن الكود اتجرب على جهاز)": "✔️ The file is on the manufacturer domain (this does not mean the code was tested on a device)", "الشبكة (جهد/تردد/فصل)": "Grid (voltage / frequency / disconnect)", "عزل / تسرب أرضي / تأريض": "Insulation / earth leakage / grounding", "دخل الألواح (PV/DC)": "PV input (PV/DC)", "حرارة": "Temperature", "مراوح": "Fans", "قوس كهربي (Arc)": "Arc fault", "عطل داخلي (غالبًا للدعم الفني)": "Internal fault (usually for technical support)", "اتصال": "Comms", "البطارية": "Battery", "الخرج / الحمل الزائد": "Output / overload", "أخرى": "Other", "مطابقة الاسم": "name match", "تقدير التطبيق، مش من الشركة": "app estimate, not from the manufacturer"};for(var k3 in m3)D[k3]=m3[k3];if(typeof RULES!=='undefined'){RULES.push([/^الكود (.+)$/,'Code $1']);RULES.push([/— صفحة (.+)$/,'— page $1'])}})()}catch(e){}
var RULES=[[/^أرقام حقيقية من القاعدة المحمّلة على جهازك: (\d+) عطل، (\d+) شركة، (\d+) نوع عطل\.$/,'$1 faults, $2 brands, $3 fault types - real numbers from the database loaded on your device.'],[/^كل الأرقام دي من بحثك على جهازك بس \(بتتخزّن محليًا، ومبتتبعتش لأي مكان\)\. آخر (\d+) بحث متسجّل \(الحد 500\)\.$/,'All of this comes from your searches on this device only (stored locally, never sent anywhere). Last $1 searches logged (limit 500).'],[/^(\d+) نتيجة \(أول 400\)$/,'$1 results (first 400)'],[/^(\d+) نتيجة$/,'$1 results'],[/^📋 الشركات والمصادر الرسمية \((\d+)\)$/,'📋 Official brands and sources ($1)']];
function tr(n){var raw=n.nodeValue,t=raw.trim();if(!t||!/[\u0600-\u06FF]/.test(t))return;var e=D[t];if(!e){var tc=t.replace(/^[^\u0600-\u06FFa-zA-Z0-9]+/,'');for(var k in P){if(tc.indexOf(k)===0){e=P[k];break}}}if(!e){for(var i=0;i<RULES.length;i++){if(RULES[i][0].test(t)){e=t.replace(RULES[i][0],RULES[i][1]);break}}}if(e){if(!ORG.has(n))ORG.set(n,raw);n.nodeValue=e}}
function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode()){if(n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;L.push(n)}L.forEach(function(x){if(on)tr(x);else if(ORG.has(x)){x.nodeValue=ORG.get(x);ORG.delete(x)}});
 Array.prototype.forEach.call(root.querySelectorAll('[placeholder],[aria-label]'),function(el){['placeholder','aria-label'].forEach(function(a){var v=el.getAttribute(a);if(!v)return;var m=AORG.get(el)||{};if(on&&A[v]){m[a]=v;AORG.set(el,m);el.setAttribute(a,A[v])}else if(!on&&m[a]!==undefined){el.setAttribute(a,m[a]);delete m[a]}})})}
function set(v){on=v;try{document.dispatchEvent(new Event('invlang'))}catch(e){}var r=document.documentElement;r.setAttribute('lang',v?'en':'ar');r.setAttribute('dir',v?'ltr':'rtl');walk(document.body);if(window.__recenterBubble)window.__recenterBubble();var b=document.getElementById('lng');if(b){b.textContent=v?'ع':'EN';b.setAttribute('aria-label',v?'العربية':'English')}try{localStorage.setItem('invlang',v?'en':'ar')}catch(e){}}
window.__recenterBubble=function(){var tbb=document.getElementById('tabbar');if(!tbb)return;var bb=tbb.querySelector('button.on');if(bb)tbb.style.setProperty('--nx',(bb.offsetLeft+bb.offsetWidth/2)+'px')};
if(window.MutationObserver){var mo=new MutationObserver(function(){if(!on)return;clearTimeout(mo._t);mo._t=setTimeout(function(){walk(document.body)},60)});mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
var b=document.getElementById('lng');if(b)b.onclick=function(){set(!on)};
window.__i18n=function(){if(on)walk(document.body)};
window.__lang=function(){return on};
try{if(localStorage.getItem('invlang')==='en')set(true)}catch(e){}
})();
var TABS=['home','cam','ask','browse','fav'];
function setBubble(tbb){var b=tbb?tbb.querySelector('button.on'):null;if(b)tbb.style.setProperty('--nx',(b.offsetLeft+b.offsetWidth/2)+'px')}
function setTab(t,noscroll){if(TABS.indexOf(t)<0)t='home';document.body.setAttribute('data-tab',t);Array.prototype.forEach.call(document.querySelectorAll('#tabbar button'),function(b){b.classList.toggle('on',b.getAttribute('data-go')===t)});var tbb=document.getElementById('tabbar');if(tbb){if(!setTab._d){setTab._d=1;tbb.classList.add('nomo');requestAnimationFrame(function(){requestAnimationFrame(function(){tbb.classList.remove('nomo')})})}setBubble(tbb)}try{sessionStorage.setItem('tab',t)}catch(e){}if(!noscroll)window.scrollTo({top:0,behavior:'smooth'})}
window.__setTab=setTab;
var tb=$('tabbar');if(tb)tb.onclick=function(e){var b=e.target.closest('button');if(b)setTab(b.getAttribute('data-go'))};
function seg(v){document.body.setAttribute('data-seg',v);$('segoff').classList.toggle('on',v==='off');$('segai').classList.toggle('on',v==='ai')}
if($('segoff')){$('segoff').onclick=function(){seg('off')};$('segai').onclick=function(){seg('ai')}}
var ca=$('cats');if(ca){var ic={grid:'🔌',insulation:'⚡',pvdc:'☀️',temp:'🌡️',fan:'🌀',arc:'🔥',internal:'🧩',comm:'📡',battery:'🔋',load:'📈',other:'❔'};ca.innerHTML='<div class="ct">اختار نوع العطل</div><div class="cgrid">'+Object.keys(CATS).map(function(k){return '<button type="button" class="ctile" data-k="'+k+'"><i>'+(ic[k]||'•')+'</i><span>'+esc(CATS[k].split(' (')[0].split(' /')[0])+'</span></button>'}).join('')+'</div>';ca.onclick=function(e){var b=e.target.closest('.ctile');if(!b)return;$('fcat').value=b.getAttribute('data-k');$('fbrand').value='';$('filter').value='';renderList('');setTab('browse')}}
var nv=$('chips');if(nv)nv.addEventListener('click',function(e){if(e.target.closest('.chipb')&&document.body.getAttribute('data-tab')==='home')setTab('browse')});
var q1=$('qcam'),q2=$('qupl');if(q1)q1.addEventListener('click',function(){setTab('cam',true)});if(q2)q2.addEventListener('click',function(){setTab('cam',true)});
var hf=$('hform');if(hf)hf.addEventListener('submit',function(){setTab('home',true)});
var g=$('go');if(g)g.addEventListener('click',function(){if(document.body.getAttribute('data-tab')!=='cam')setTab('home',true);else try{window.__placeOut()}catch(e){}});
var m=/[#&]t=([a-z]+)/.exec(location.hash);if(m)setTab(m[1],true);
var mb=/[#&]b=([^&]+)/.exec(location.hash);if(mb){var bk=decodeURIComponent(mb[1]);if(SRC[bk]){var fb3=$('fbrand');if(fb3){fb3.value=bk;$('fcat').value='';$('filter').value='';renderList('');setTab('browse',true)}}}
var tb0=document.getElementById('tabbar');if(tb0){setTab._d=1;tb0.classList.add('nomo');setBubble(tb0);requestAnimationFrame(function(){requestAnimationFrame(function(){tb0.classList.remove('nomo')})});window.addEventListener('resize',function(){setBubble(tb0)});window.addEventListener('load',function(){setBubble(tb0)})}
})()}catch(e){}
if(window.addEventListener)window.addEventListener('afterprint',function(){document.body.classList.remove('printone')});
try{(function(){var m=/[#&]f=([^&]+)/.exec(location.hash);if(!m)return;var k=fkren(decodeURIComponent(m[1])),f=F.filter(function(x){return fkey(x)===k})[0],o=$('out');if(!f||!o){if(o)o.innerHTML='<div class="none">اللينك ده مش لاقي الكارت المطلوب في القاعدة.</div>';return}o.innerHTML='<div class="muted">كارت مفتوح من لينك مشاركة:</div>'+card(f,'');bindCards(o);setTimeout(function(){try{o.scrollIntoView()}catch(e){}},100)})()}catch(e){}
try{(function(){
var bc=$('bcopy');if(bc)bc.onclick=function(){var b=$('fbrand').value;if(!b){toast('اختار شركة الأول');return}var u=location.href.split('#')[0]+'#b='+encodeURIComponent(b);if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){toast('اتنسخ لينك الشركة ✅')},function(){toast(u)})}else toast(u)};
Array.prototype.forEach.call(document.querySelectorAll('#symp [data-s]'),function(b){b.onclick=function(){var t=$('txt');if(!t)return;t.value=b.getAttribute('data-s');var g2=$('go');if(g2)g2.click()}});
})()}catch(e){}
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(function(r){document.addEventListener('visibilitychange',function(){if(!document.hidden)r.update().catch(function(){})})}).catch(function(){});var rl=false;navigator.serviceWorker.addEventListener('controllerchange',function(){if(rl)return;rl=true;if(!window.__busy)location.reload()})}
})();

try{(function(){var b=document.createElement('button');b.type='button';b.id='totop';b.setAttribute('aria-label','لأعلى');b.textContent='↑';document.body.appendChild(b);var on=false;window.addEventListener('scroll',function(){var s=window.scrollY>600;if(s!==on){on=s;b.className=s?'show':''}},{passive:true});b.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})}})()}catch(e){}

/* anonymous usage counter: random device id, counts only, no personal data */

var PING_URL='https://inverter-vision.amr-abdelhamid-engineer.workers.dev/ping';
function devId(){try{var k='inv_dev',v=localStorage.getItem(k);if(!v||!/^[0-9a-f]{32}$/.test(v)){var a=new Uint8Array(16);crypto.getRandomValues(a);v='';for(var i=0;i<16;i++)v+=('0'+a[i].toString(16)).slice(-2);localStorage.setItem(k,v)}return v}catch(e){return ''}}
function ping(ev){try{if(localStorage.getItem('inv_ai_ok')!=='1')return;var d=devId();if(!d)return;fetch(PING_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({d:d,e:ev}),keepalive:true}).catch(function(){})}catch(e){}}
try{if(!sessionStorage.getItem('inv_s')){sessionStorage.setItem('inv_s','1');ping('open')}}catch(e){}
