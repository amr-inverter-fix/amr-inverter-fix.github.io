// Hostile FILE test (directive 10): non-image, empty, corrupt, scripted, oversized and huge-dimension files chosen in the photo inputs must never run script, crash the page or be read without consent.
// Headless Chrome, all requests to the AI worker are intercepted (nothing real is sent). Usage: node hostile_file_test.js [URL] [DIR with files]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9383','--user-data-dir=/tmp/cdphf'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9383/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-600));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let dialogs=0,exc=0,reqs=0;
ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Page.javascriptDialogOpening'){dialogs++;send('Page.handleJavaScriptDialog',{accept:true})}
 if(d.method==='Runtime.exceptionThrown')exc++;
 if(d.method==='Fetch.requestPaused'){reqs++;send('Fetch.failRequest',{requestId:d.params.requestId,errorReason:'Failed'})}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ready=async()=>{for(let i=0;i<150;i++){try{const r=await send('Runtime.evaluate',{expression:"document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000",returnByValue:true});if(r&&r.result&&r.result.result&&r.result.result.value===true)break}catch(e){}await sleep(200)}await sleep(800)};
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
await send('DOM.enable');
const DIR=process.argv[3]||'/tmp/hostile';const fs=require('fs');
const files=fs.readdirSync(DIR).map(n=>DIR+'/'+n);
const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
const bad=()=>ev("JSON.stringify({x:window.__x||0,img:document.querySelectorAll('img[src=x]').length,scr:document.querySelectorAll('script:not([src])').length})");
const load=async()=>{await send('Page.navigate',{url});await ready()};
for(const consent of [false,true]){
 await ev("try{localStorage.clear()}catch(e){}");if(consent)await ev("localStorage.setItem('inv_ai_ok','1')");await load();
 const doc=(await send('DOM.getDocument',{depth:1})).result.root.nodeId;
 for(const f of files){
  for(const inp of ['#cam','#shot']){
   exc=0;reqs=0;dialogs=0;const q=(await send('DOM.querySelector',{nodeId:doc,selector:inp})).result.nodeId;
   await send('DOM.setFileInputFiles',{nodeId:q,files:[f]});await sleep(2500);
   const b=JSON.parse(await bad());const alive=await ev("(function(){try{return !!document.getElementById('go')&&KB.faults.length>0}catch(e){return false}})()");
   const name=f.split('/').pop().slice(0,24)+' '+inp+' consent='+consent;
   const valid=/^valid_/.test(f.split('/').pop());
   // 2.170: a network failure now gets exactly one automatic retry, so a valid image may show 1 attempt + 1 retry (never more).
   const reqOk=consent?(valid?(reqs>=1&&reqs<=2):reqs===0):reqs===0;
   check(name+': no script, no exception, page alive'+(consent?(valid?', valid image IS sent (control)':', undecodable file is NOT sent'):', no request without consent'),b.x===0&&b.img===0&&exc===0&&dialogs===0&&alive===true&&reqOk,'x='+b.x+' img='+b.img+' exceptions='+exc+' dialogs='+dialogs+' alive='+alive+' requests='+reqs);
   await ev("(function(){var d=document.getElementById('aiconsent');if(d&&d.parentNode)d.parentNode.removeChild(d)})()");
  }}
}
const nf=res.filter(x=>!x).length;console.log(nf?'FAIL hostile file test: '+nf+' of '+res.length+' checks failed':'ALL PASS '+res.length+'/'+res.length+' (requests to the AI worker are intercepted, nothing real is sent)');ch.kill();process.exit(nf?1:0)})();
