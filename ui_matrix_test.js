// Multi-size UI check (headless Chrome emulation, NOT real devices). Usage: node ui_matrix_test.js URL
// Per width x tab x theme: horizontal overflow, JS errors, small tap targets (<32px), small text (<11px).
const {spawn}=require('child_process');const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9375','--user-data-dir=/tmp/cdpui'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});let cerr='';ch.stderr.on('data',d=>{cerr+=d;if(cerr.length>3000)cerr=cerr.slice(-3000)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9375/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer on its debug port after 30 s. Chrome stderr: '+cerr.slice(-800));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};const errs=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.text+' '+((d.params.exceptionDetails.exception||{}).description||'').slice(0,100));
 if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errs.push('console.error '+JSON.stringify(d.params.args.map(a=>a.value||a.description)).slice(0,120))};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');
const widths=[[320,640],[360,740],[414,896],[768,1024],[1280,800]];const TABS=['home','browse','cam','fav','ask'];const rows=[];
for(const [w,h] of widths){for(const dark of [false,true]){
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<700});
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'}]});
 await send('Page.navigate',{url});await sleep(4500);
 for(const t of TABS){await ev("window.__setTab&&window.__setTab('"+t+"',true)");await sleep(250);
  const r=JSON.parse(await ev("(function(){var vis=function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};var small=[],tiny=[];document.querySelectorAll('button,a,select,input:not([type=hidden]),summary').forEach(function(e){if(!vis(e))return;var r=e.getBoundingClientRect();if((r.height<32||r.width<32)&&getComputedStyle(e,'::after').content==='none')small.push((e.id||e.className||e.tagName).toString().slice(0,18)+'@'+Math.round(r.width)+'x'+Math.round(r.height))});var seen={};document.querySelectorAll('body *').forEach(function(e){if(!vis(e))return;var own=Array.from(e.childNodes).some(function(n){return n.nodeType===3&&n.textContent.trim().length>1});if(!own)return;var fs=parseFloat(getComputedStyle(e).fontSize);if(fs<11)tiny.push((e.id||e.className||e.tagName).toString().slice(0,18)+':'+fs)});return JSON.stringify({ov:document.documentElement.scrollWidth-window.innerWidth,small:small.length,smallEx:small.slice(0,4),tiny:tiny.length,tinyEx:tiny.slice(0,3)})})()"));
  r.gapbad=0;if(t==='browse'){r.gapbad=await ev("(function(){var bad=0,n=0;document.querySelectorAll('#list summary').forEach(function(sm,i){if(i>=12)return;var b=sm.querySelector('b');if(!b)return;var tn=b.nextSibling;while(tn&&!(tn.nodeType===3&&tn.textContent.trim()))tn=tn.nextSibling;if(!tn)return;var rg=document.createRange();rg.selectNodeContents(tn);var a=b.getBoundingClientRect(),c=rg.getClientRects()[0];if(!c)return;n++;var gap=Math.max(c.left-a.right,a.left-c.right);if(a.top<c.bottom&&c.top<a.bottom&&gap<3)bad++});return n?bad:-1})()")}
  rows.push({w,dark,t,...r})}}}
const bad=rows.filter(r=>r.ov>0),sm=rows.filter(r=>r.small>0&&r.w<700),ti=rows.filter(r=>r.tiny>0);
console.log((bad.length?'FAIL':'PASS')+' horizontal overflow: '+bad.length+' of '+rows.length+' views overflow'+(bad.length?' e.g. '+bad.slice(0,5).map(r=>r.w+'px '+r.t+(r.dark?' dark':'')+' +'+r.ov+'px').join(', '):''));
console.log((errs.length?'FAIL':'PASS')+' JS errors: '+errs.length+(errs.length?' e.g. '+[...new Set(errs)].slice(0,4).join(' | '):''));
console.log((sm.length?'WARN':'PASS')+' tap targets under 32px (touch widths under 700px only): '+sm.length+' views affected'+(sm.length?' e.g. '+[...new Set(sm.flatMap(r=>r.smallEx))].slice(0,8).join(', '):''));
console.log((ti.length?'WARN':'PASS')+' text under 11px: '+ti.length+' views affected'+(ti.length?' e.g. '+[...new Set(ti.flatMap(r=>r.tinyEx))].slice(0,5).join(', '):''));
const gp=rows.filter(r=>r.gapbad!==0&&r.t==='browse');console.log((gp.length?'FAIL':'PASS')+' brand/title gap in browse list rows (>=3px, first 12 rows): '+(gp.length?gp.length+' views, e.g. '+gp.slice(0,3).map(r=>r.w+'px '+r.gapbad).join(', '):'0 views affected'));
console.log('widths tested',widths.map(x=>x[0]).join('/'),'tabs',TABS.join(','),'themes light,dark; emulation only, no real device');
ch.kill();process.exit(0)})();
