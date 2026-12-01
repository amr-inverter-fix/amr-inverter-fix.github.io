// Emulated phone and tablet pass (headless Chrome device emulation: mobile viewport, touch events, mobile user agent, device pixel ratio).
// NOT real devices. Usage: node mobile_emul_test.js URL OUT_DIR PNG_FOR_UPLOAD
// Per device: every main tab opened with a real touch tap, overflow / JS errors / tap targets / small text, screenshot per tab;
// typed code search, photo upload with consent notice (AI worker requests are intercepted and answered locally, nothing is sent),
// orientation change, offline reload after first visit. Prints PASS / FAIL / WARN lines.
const {spawn}=require('child_process');const fs=require('fs');
const url=process.argv[2]||'http://localhost:8768/index.html';const OUT=process.argv[3]||'/tmp/mobile';const PNG=process.argv[4]||'/tmp/hostile/valid_control.png';
fs.mkdirSync(OUT,{recursive:true});
const PORT=9381;
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port='+PORT,'--user-data-dir=/tmp/cdpmob'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});let cerr='';ch.stderr.on('data',d=>{cerr+=d;if(cerr.length>3000)cerr=cerr.slice(-3000)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const DEV=[
 {n:'phone-small-360x640',w:360,h:640,dpr:3,ua:'Mozilla/5.0 (Linux; Android 10; SM-A105F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',mobile:true},
 {n:'phone-mid-390x844',w:390,h:844,dpr:3,ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',mobile:true},
 {n:'tablet-768x1024',w:768,h:1024,dpr:2,ua:'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',mobile:true}
];
const TABS=['home','cam','ask','browse','fav'];
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:'+PORT+'/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer on its debug port. '+cerr.slice(-500));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let errs=[];let mode=null;let reqs=[];
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.text+' '+((d.params.exceptionDetails.exception||{}).description||'').slice(0,100));
 if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errs.push('console.error '+JSON.stringify(d.params.args.map(a=>a.value||a.description)).slice(0,120));
 if(d.method==='Fetch.requestPaused'){const u=d.params.request.url;
  const pre=d.params.request.method==='OPTIONS';if(!pre)reqs.push(d.params.request.method+' '+u.replace(/^https:\/\/[^/]+/,''));send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:pre?204:200,responseHeaders:[{name:'content-type',value:'application/json'},{name:'access-control-allow-origin',value:'*'},{name:'access-control-allow-headers',value:'*'},{name:'access-control-allow-methods',value:'*'}],body:Buffer.from(JSON.stringify(mode||{ok:1})).toString('base64')})}};
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');await send('DOM.enable');await send('Network.enable');
await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
const res=[];const check=(n,ok,e,warn)=>{res.push(warn?true:ok);console.log((ok?'PASS ':(warn?'WARN ':'FAIL '))+n+(e?' | '+e:''))};
const shot=async f=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(OUT+'/'+f+'.png',Buffer.from(r.result.data,'base64'))};
const tap=async sel=>{const p=await ev("(function(){var e=document.querySelector("+JSON.stringify(sel)+");if(!e)return null;e.scrollIntoView({block:'center'});var r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");if(!p)return false;
 await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(500);return true};
const metrics=()=>ev("(function(){var vis=function(e){var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};var small=[],tiny=[];document.querySelectorAll('a,button,input,select,summary,textarea').forEach(function(e){if(!vis(e))return;var r=e.getBoundingClientRect();if(Math.min(r.width,r.height)<32)small.push((e.id||e.tagName+'.'+(e.className||'').toString().slice(0,12))+' '+Math.round(r.width)+'x'+Math.round(r.height))});document.querySelectorAll('body *').forEach(function(e){if(!e.childNodes||!vis(e))return;var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim().length>1});if(t&&parseFloat(getComputedStyle(e).fontSize)<11)tiny.push(e.tagName+'.'+(e.className||'').toString().slice(0,10))});return JSON.stringify({ov:document.documentElement.scrollWidth-window.innerWidth,small:small.length,smallEx:small.slice(0,5),tiny:tiny.length,tinyEx:tiny.slice(0,4),vw:window.innerWidth,vh:window.innerHeight,dpr:window.devicePixelRatio,touch:('ontouchstart' in window)||navigator.maxTouchPoints>0,ua:/Mobile/.test(navigator.userAgent)})})()").then(JSON.parse);
const emu=async(d,w,h,land)=>{await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:d.dpr,mobile:true,screenOrientation:{type:land?'landscapePrimary':'portraitPrimary',angle:land?90:0}});await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});await send('Emulation.setUserAgentOverride',{userAgent:d.ua})};
const load=async()=>{errs=[];await send('Page.navigate',{url});for(let i=0;i<40;i++){await sleep(400);if(await ev("typeof KB!=='undefined'&&KB.faults&&KB.faults.length>0&&!!document.getElementById('tabbar')"))break}await sleep(800)};
for(const d of DEV){
 console.log('--- '+d.n);await emu(d,d.w,d.h,false);await ev("try{localStorage.clear();sessionStorage.clear()}catch(e){}");await load();
 const m0=await metrics();check(d.n+' emulation active: viewport '+m0.vw+'x'+m0.vh+', DPR '+m0.dpr+', touch '+m0.touch+', mobile UA '+m0.ua,m0.vw===d.w&&m0.dpr===d.dpr&&m0.touch&&m0.ua);
 for(const t of TABS){
  const ok=await tap('#tabbar [data-go="'+t+'"]');const on=await ev("(document.querySelector('#tabbar .on')||{dataset:{}}).dataset.go");
  const m=await metrics();await shot(d.n+'_tab-'+t);
  check(d.n+' tab '+t+': touch tap opens it, no horizontal overflow',ok&&on===t&&m.ov<=0,'active='+on+' overflow='+m.ov+'px');
  check(d.n+' tab '+t+': tap targets >=32px',m.small===0,m.small+' small'+(m.small?' e.g. '+m.smallEx.join(', '):''),true);
  check(d.n+' tab '+t+': text >=11px',m.tiny===0,m.tiny+' small'+(m.tiny?' e.g. '+m.tinyEx.join(', '):''),true);
 }
 check(d.n+' JS errors across the 5 tabs',errs.length===0,errs.length+(errs.length?' e.g. '+errs.slice(0,3).join(' | '):''));
 // typed search
 await tap('#tabbar [data-go="home"]');await tap('#hq');await send('Input.insertText',{text:'E016'});await tap('#hgo');await sleep(900);
 let o=await ev("(document.getElementById('out')||{innerText:''}).innerText");let mm=await metrics();await shot(d.n+'_search-E016');
 check(d.n+' typed search "E016" by touch: results shown, no overflow',o.length>20&&mm.ov<=0,'chars='+o.length+' overflow='+mm.ov);
 // photo upload + consent notice
 await ev("localStorage.clear();sessionStorage.clear()");await load();await tap('#tabbar [data-go="cam"]');reqs=[];
 {const doc=(await send('DOM.getDocument')).result.root.nodeId;const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});for(let i=0;i<20;i++){await sleep(300);if(await ev("!!document.getElementById('aiconsent')"))break}}
 const box=await ev("(function(){var e=document.getElementById('aiconsent');if(!e)return null;var bs=[].map.call(e.querySelectorAll('[data-a]'),function(b){var r=b.getBoundingClientRect();return {a:b.dataset.a,w:Math.round(r.width),h:Math.round(r.height),in:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight}});var r=e.getBoundingClientRect();return JSON.stringify({w:Math.round(r.width),h:Math.round(r.height),fits:r.left>=0&&r.right<=innerWidth&&r.height<=innerHeight+1,bs:bs})})()");
 await shot(d.n+'_photo-consent');const bx=box?JSON.parse(box):null;
 check(d.n+' photo: notice shown before any request, 0 requests so far',!!bx&&reqs.length===0,'requests='+reqs.length);
 check(d.n+' photo: notice fits the screen and its buttons are on screen and >=32px',!!bx&&bx.fits&&bx.bs.length>=2&&bx.bs.every(b=>b.in&&b.h>=32),bx?JSON.stringify(bx):'no dialog');
 mode={readable:true,code:'E016',message:'x',confidence:'high',others:[],device:{}};
 await tap('#aiconsent [data-a="once"]');await sleep(3500);const out=await ev("document.getElementById('out').innerText");mm=await metrics();await shot(d.n+'_photo-review');
 check(d.n+' photo: after accept once the review card shows and the page does not overflow',/راجع النص/.test(out)&&mm.ov<=0&&errs.length===0,'overflow='+mm.ov+' requests='+reqs.join(',')+' errors='+errs.length+' out='+JSON.stringify((out||'').slice(0,50)));
 mode=null;
 // orientation
 await emu(d,d.h,d.w,true);await sleep(1200);let ovs=[];let tt=[];for(const t of TABS){await ev("window.__setTab&&window.__setTab('"+t+"',true)");await sleep(300);const mo=await metrics();ovs.push(t+':'+mo.ov);if(mo.ov>0)tt.push(t);if(t==='home'||t==='browse')await shot(d.n+'_landscape-'+t)}
 check(d.n+' orientation change to landscape '+d.h+'x'+d.w+': no horizontal overflow on 5 tabs',tt.length===0,ovs.join(' '));
 await emu(d,d.w,d.h,false);await sleep(800);
 const mp=await metrics();check(d.n+' back to portrait: no overflow, layout restored',mp.ov<=0&&mp.vw===d.w,'vw='+mp.vw+' overflow='+mp.ov);
 // offline
 await ev("localStorage.clear();sessionStorage.clear()");await load();await sleep(5000);await load();await sleep(2000);
 await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
 await send('Page.navigate',{url});for(let i=0;i<40;i++){await sleep(400);if(await ev("typeof KB!=='undefined'&&KB.faults&&KB.faults.length>0"))break}await sleep(800);
 const nrec=await ev("(typeof KB!=='undefined'&&KB.faults)?KB.faults.length:0");await tap('#tabbar [data-go="home"]');await tap('#hq');await send('Input.insertText',{text:'E016'});await tap('#hgo');await sleep(900);
 const oo=await ev("(document.getElementById('out')||{innerText:''}).innerText");await shot(d.n+'_offline-search');
 check(d.n+' offline reload after first visit: page and DB load from cache, code search works',nrec>2000&&oo.length>20,'records='+nrec+' result chars='+oo.length);
 await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
}
console.log((res.every(Boolean)?'ALL PASS':'SOME FAIL')+' '+res.filter(Boolean).length+'/'+res.length+' checks (WARN lines are not counted as fail); emulation only, no real device; AI worker requests answered locally');
ch.kill();process.exit(res.every(Boolean)?0:1)})();
