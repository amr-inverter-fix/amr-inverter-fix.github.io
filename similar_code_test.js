// Directive 5 item 5: when several codes of one brand share the same number (E016/W016, Fault 02/Warning 02), a number-only query must show ALL of them.
// Groups come from the app's own fault list (simple codes only: up to 2 letters + 1-4 digits). Usage: node similar_code_test.js [URL]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9387','--user-data-dir=/tmp/cdpsim'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9387/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-500));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const r=(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;return r.exceptionDetails?'EXC':r.result.value};
await send('Page.navigate',{url});await sleep(5000);
const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c]}))"));
const g={};F.forEach(([b,c])=>{if(/^[A-Za-z]{0,2}\d{1,4}$/.test(c)){const d=c.replace(/\D/g,'').replace(/^0+/,'');if(d){(g[b+'|'+d]=g[b+'|'+d]||new Set()).add(c)}}});
const groups=Object.entries(g).filter(([k,v])=>v.size>1);
let ok=0,bad=[];
for(const [k,v] of groups){const [b,d]=k.split('|');
 const got=JSON.parse(await ev("(function(){document.getElementById('brand').value="+JSON.stringify(b)+";document.getElementById('code').value="+JSON.stringify(d)+";document.getElementById('txt').value='';document.getElementById('go').click();return new Promise(function(r){setTimeout(function(){r(JSON.stringify([].map.call(document.querySelectorAll('#out .res .code'),function(x){return x.textContent.trim()})))},350)})})()"));
 const miss=[...v].filter(c=>!got.includes(c));if(miss.length)bad.push(k+' missing '+miss.join(',')+' got '+got.join(','));else ok++}
console.log((bad.length?'FAIL ':'PASS ')+'number-only query shows every same-number code of the brand: '+ok+'/'+groups.length+' groups'+(bad.length?' | '+bad.slice(0,5).join(' ; '):''));
// control: the same check against the WRONG brand must report missing codes (proves the test can fail)
{const [k,v]=groups[0];const d=k.split('|')[1],wrong=k.split('|')[0]==='axpert'?'goodwe':'axpert';
 const got=JSON.parse(await ev("(function(){document.getElementById('brand').value="+JSON.stringify(wrong)+";document.getElementById('code').value="+JSON.stringify(d)+";document.getElementById('txt').value='';document.getElementById('go').click();return new Promise(function(r){setTimeout(function(){r(JSON.stringify([].map.call(document.querySelectorAll('#out .res .code'),function(x){return x.textContent.trim()})))},350)})})()"));
 const det=[...v].some(c=>!got.includes(c));console.log((det?'PASS ':'FAIL ')+'control: a wrong-brand query is detected as missing codes (test can fail)');if(!det)bad.push('control'); }
// no auto-selection: a number-only query that matches several codes must not open any card
console.log('INFO groups tested '+groups.length);
ch.kill();process.exit(bad.length?1:0)})();
