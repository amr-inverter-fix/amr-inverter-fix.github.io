// AI image-read error messages (directive 9): every worker failure the app handles must show its own clear message in #ocrstat, leave the page usable and throw no JS exception. Worker responses are faked by request interception, nothing real is sent.
// Headless Chrome, all requests to the AI worker are intercepted (nothing real is sent). Usage: node ocr_fix_test.js [URL] [valid PNG path, made by make_hostile_files.py]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9385','--user-data-dir=/tmp/cdpof'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9385/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-600));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let mode={code:200,body:'{}'};let dialogs=0,exc=0,reqs=0;
ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Page.javascriptDialogOpening'){dialogs++;send('Page.handleJavaScriptDialog',{accept:true})}
 if(d.method==='Runtime.exceptionThrown')exc++;
 if(d.method==='Fetch.requestPaused'){const rq=d.params.request,H=[{name:'Access-Control-Allow-Origin',value:'*'},{name:'Access-Control-Allow-Headers',value:'*'},{name:'Access-Control-Allow-Methods',value:'*'}];
  if(rq.method==='OPTIONS'){send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:204,responseHeaders:H,body:''})}
  else{reqs++;if(!/\/read/.test(rq.url)||mode.net){send('Fetch.failRequest',{requestId:d.params.requestId,errorReason:'Failed'})}else send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:mode.code,responseHeaders:H.concat([{name:'Content-Type',value:'application/json'}]),body:Buffer.from(mode.body).toString('base64')})}}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ready=async()=>{for(let i=0;i<150;i++){try{const r=await send('Runtime.evaluate',{expression:"document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000",returnByValue:true});if(r&&r.result&&r.result.result&&r.result.result.value===true)break}catch(e){}await sleep(200)}await sleep(800)};
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
await send('DOM.enable');

const PNG=process.argv[3]||'/tmp/hostile/valid_control.png';
const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
await send('DOM.enable');await send('Page.navigate',{url});await ready();
await ev("localStorage.clear();localStorage.setItem('inv_ai_ok','1')");await send('Page.navigate',{url});await ready();
const doc=(await send('DOM.getDocument',{depth:1})).result.root.nodeId;
const read=async(code)=>{
 mode={code:200,body:JSON.stringify({readable:true,code:code,message:'test message',confidence:'high',others:[],device:null})};
 exc=0;reqs=0;
 const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;
 await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});await sleep(6000);
 return JSON.parse(await ev("(function(){var bs=[].map.call(document.querySelectorAll('.ocrfixbtn'),function(b){return b.getAttribute('data-fix')});var t=document.getElementById('ocrfix');return JSON.stringify({fixes:bs,text:t?t.value:null,card:!!document.getElementById('ocrok'),out:(document.getElementById('out')||{}).innerText||''})})()"));
};
// case 1: misread with a letter where a digit belongs; the digit version exists in the DB
let a=await read('O90008');
check('misread O90008 offers the DB code 090008 as a one-tap fix',a.fixes.length===1&&a.fixes[0]==='090008','fixes='+JSON.stringify(a.fixes)+' exc='+exc);
check('confirm card still shows the text as read (nothing changed silently)',a.card===true&&String(a.text).indexOf('O90008')>=0,'text='+JSON.stringify(a.text));
// clicking the fix must move the confirm to the DB code
if(a.fixes.length){
 await ev("(function(){var b=document.querySelector('.ocrfixbtn');if(b)b.click()})()");await sleep(1500);
 const b2=JSON.parse(await ev("(function(){var t=document.getElementById('ocrfix');return JSON.stringify({text:t?t.value:null,out:(document.getElementById('out')||{}).innerText||''})})()"));
 check('after tapping the fix the confirm text carries 090008',b2.text&&b2.text.indexOf('090008')>=0,'text='+JSON.stringify(b2.text));
}
// case 2: a code that exists needs no fix
let c=await read('039');
check('existing code 039 offers no fix buttons',c.fixes.length===0&&c.card===true,'fixes='+JSON.stringify(c.fixes));
// case 3: unknown code with no DB neighbour offers nothing
let d=await read('ZZZ999');
check('unknown code ZZZ999 offers no invented neighbour',d.fixes.length===0&&d.card===true,'fixes='+JSON.stringify(d.fixes));
// r197: seven-segment neighbours (1/7 3/9 5/6 5/9 6/8 8/9 0/8), one character at a time, DB-checked, ordered by how many DB records carry the code, capped at 3
let e=await read('0107');
check('0107 offers the segment neighbour 0101 (7 read for 1), not applied by itself',e.fixes.length===1&&e.fixes[0]==='0101'&&e.card===true&&String(e.text).indexOf('0107')>=0,'fixes='+JSON.stringify(e.fixes)+' text='+JSON.stringify(e.text));
let g=await read('219');
check('219 offers 215 (2 DB records) before 213 (1 record): ordered by DB frequency',JSON.stringify(g.fixes)==='["215","213"]','fixes='+JSON.stringify(g.fixes));
let h=await read('5099');
check('5099 has 5 DB neighbours and shows only the first 3',JSON.stringify(h.fixes)==='["5059","5089","5093"]','fixes='+JSON.stringify(h.fixes));
let k=await read('6823');
check('6823 is two digits away from 5023: no combination is offered',k.fixes.length===0&&k.card===true,'fixes='+JSON.stringify(k.fixes));
const nf=res.filter(x=>!x).length;console.log(nf?'FAIL ocr fix test: '+nf+' of '+res.length+' checks failed':'ALL PASS '+res.length+'/'+res.length+' (worker replies faked, nothing real sent)');ch.kill();process.exit(nf?1:0)})().catch(e=>{console.error('FAIL harness',e);ch.kill();process.exit(1)});
