// AI image-read error messages (directive 9): every worker failure the app handles must show its own clear message in #ocrstat, leave the page usable and throw no JS exception. Worker responses are faked by request interception, nothing real is sent.
// Headless Chrome, all requests to the AI worker are intercepted (nothing real is sent). Usage: node ai_error_test.js [URL] [valid PNG path, made by make_hostile_files.py]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9385','--user-data-dir=/tmp/cdpae'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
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
const SC=[
 ['rate_limited 429',{code:429,body:JSON.stringify({error:'rate_limited'})},'استنى 10 ثواني',2500],
 ['daily_limit 429',{code:429,body:JSON.stringify({error:'daily_limit'})},'لحد قراءة الصور بالذكاء الاصطناعي لليوم',2500],
 ['too_large 413',{code:413,body:JSON.stringify({error:'too_large'})},'الصورة كبيرة أو نوعها',2500],
 ['bad_type 400',{code:400,body:JSON.stringify({error:'bad_type'})},'الصورة كبيرة أو نوعها',2500],
 ['not_configured 503',{code:503,body:JSON.stringify({error:'not_configured'})},'مش متظبطة',2500],
 ['network failure',{net:1},'مش قادر أوصل',2500],
 ['non-JSON 502',{code:502,body:'<html>bad gateway</html>'},'ردّت برد مش مفهوم',5000],
 ['upstream_error 500',{code:500,body:JSON.stringify({error:'upstream_error',message:'x'})},'ردّت برد مش مفهوم',5000],
 ['unreadable photo (readable=false, retried once)',{code:200,body:JSON.stringify({readable:false})},'ما لقيتش كود عطل واضح',12000],
];
for(const [name,m,expect,wait] of SC){
 mode=m;exc=0;reqs=0;await ev("document.getElementById('ocrstat').textContent=''");
 const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;
 await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});await sleep(wait);
 const t=await ev("document.getElementById('ocrstat').innerText");const alive=await ev("(function(){try{return !!document.getElementById('go')&&KB.faults.length>0&&typeof aivBusy!=='undefined'?aivBusy===false:true}catch(e){return false}})()");
 check(name+': message shown, page usable, no exception',typeof t==='string'&&t.includes(expect)&&exc===0&&alive===true,'exceptions='+exc+' requests='+reqs+' busy_ok='+alive+' text='+JSON.stringify((t||'').slice(0,90)));
}
// control: a good reply shows the confirm card, no error text
mode={code:200,body:JSON.stringify({readable:true,code:'E016',message:'x',confidence:'high',others:[],device:{}})};exc=0;await ev("document.getElementById('ocrstat').textContent=''");
{const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});await sleep(3000);
const o=await ev("document.getElementById('out').innerText");check('control: a good reply shows the review card (not an error)',/راجع النص/.test(o)&&exc===0,'out='+JSON.stringify((o||'').slice(0,60)))}
const nf=res.filter(x=>!x).length;console.log(nf?'FAIL ai error test: '+nf+' of '+res.length+' checks failed':'ALL PASS '+res.length+'/'+res.length+' (worker replies are faked, nothing real is sent)');ch.kill();process.exit(nf?1:0)})();
