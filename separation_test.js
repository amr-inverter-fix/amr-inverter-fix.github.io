// Directive 5 items 3, 4, 6 (UI): confirmed vs approximate results are separated, every card shows its reason, nothing is auto-opened.
// Usage: node separation_test.js [URL]. Headless Chrome, no network use.
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9385','--user-data-dir=/tmp/cdpsep'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9385/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-500));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const r=(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;return r.exceptionDetails?'EXC':r.result.value};
await send('Page.navigate',{url});await sleep(5000);
const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
const run=q=>ev("(function(){document.getElementById('brand').value='';document.getElementById('code').value='';document.getElementById('txt').value="+JSON.stringify(q)+";document.getElementById('go').click();return new Promise(function(r){setTimeout(function(){var o=document.getElementById('out'),kids=[].slice.call(o.querySelectorAll('.res,.grp')),seq=kids.map(function(k){return k.classList.contains('grp-ok')?'OK-HEAD':k.classList.contains('grp-approx')?'AP-HEAD':'CARD:'+([].map.call(k.querySelectorAll('.rsub .tag'),function(t){return t.textContent.trim()}).slice(1).join('/')||'NO-WHY')});r(JSON.stringify({seq:seq,open:!!o.querySelector('.rep[open],.detail[open],details[open]')}))},600)})})()").then(JSON.parse);
const approxQ=['grid voltage too high stage','fan is locked','wifi module fails to connect'],exactQ=['E36','battery low voltage alarm'];
for(const q of exactQ){const r=await run(q);check('confirmed-only query "'+q+'": no approximate heading, all cards have a reason, no card auto-opened',r.seq.length>0&&!r.seq.includes('AP-HEAD')&&!r.seq.some(x=>x==='CARD:NO-WHY')&&!r.open,r.seq.join(' , ').slice(0,160))}
for(const q of approxQ){const r=await run(q);const ai=r.seq.indexOf('AP-HEAD');check('approximate-only query "'+q+'": approximate heading first, every card has a reason, nothing auto-opened',ai===0||(ai>0&&r.seq[ai-1]!=='NO-WHY'),r.seq.join(' , ').slice(0,160));check('  "'+q+'": heading precedes all approximate cards and cards have reasons',ai>=0&&r.seq.slice(ai+1).length>0&&!r.seq.some(x=>x==='CARD:NO-WHY')&&!r.open)}
// mixed: if any query yields both groups, confirmed cards must all come before the approximate heading
let mixed=0,bad=0;for(const q of ['E36 fan is locked','002 grid voltage too high','F13 grid fault','E36 inverter overvoltage on grid side','01 fan locked']){const r=await run(q);if(r.seq.includes('OK-HEAD')&&r.seq.includes('AP-HEAD')){mixed++;const ap=r.seq.indexOf('AP-HEAD');const after=r.seq.slice(ap+1),before=r.seq.slice(0,ap);if(!(r.seq[0]==='OK-HEAD'&&!after.some(x=>/code |مطابقة الاسم/.test(x))&&!before.slice(1).some(x=>!/code|الكود|مطابقة الاسم/.test(x))))bad++}}
check('mixed queries (found '+mixed+'): confirmed cards before the approximate heading, none mixed',bad===0);
const ok=res.every(Boolean);console.log((ok?'ALL PASS ':'FAILURES ')+res.filter(Boolean).length+'/'+res.length);ch.kill();process.exit(ok?0:1)})();
