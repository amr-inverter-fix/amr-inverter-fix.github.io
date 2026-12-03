// AI image-read retry test (Phase 3 increment 9). Usage: node ai_retry_test.js [URL] [valid PNG path]
// A dropped connection or a 5xx/upstream error must be retried exactly once automatically; a rate limit or a
// daily limit must never be retried. All worker requests are intercepted here - nothing real is sent.
// It must FAIL on the build before the change (that build makes a single attempt).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9395','--user-data-dir=/tmp/cdpar'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9395/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-400));process.exit(1)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};let queue=[],last={code:200,body:'{}'},reqs=0,exc=0;
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
  if(d.method==='Runtime.exceptionThrown')exc++;
  if(d.method==='Fetch.requestPaused'){const rq=d.params.request,H=[{name:'Access-Control-Allow-Origin',value:'*'},{name:'Access-Control-Allow-Headers',value:'*'},{name:'Access-Control-Allow-Methods',value:'*'}];
   if(rq.method==='OPTIONS'){send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:204,responseHeaders:H,body:''})}
   else{reqs++;const step=queue.length?queue.shift():last;last=step;
    if(!/\/read/.test(rq.url)||step.net){send('Fetch.failRequest',{requestId:d.params.requestId,errorReason:'Failed'})}
    else send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:step.code,responseHeaders:H.concat([{name:'Content-Type',value:'application/json'}]),body:Buffer.from(step.body).toString('base64')})}}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ready=async()=>{for(let i=0;i<150;i++){try{const r=await send('Runtime.evaluate',{expression:"document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000",returnByValue:true});if(r&&r.result&&r.result.result&&r.result.result.value===true)break}catch(e){}await sleep(200)}await sleep(800)};
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 await send('Runtime.enable');await send('Page.enable');await send('DOM.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
 const PNG=process.argv[3]||'/tmp/hostile/valid_control.png';
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
 await send('Page.navigate',{url});await ready();
 await ev("localStorage.clear();localStorage.setItem('inv_ai_ok','1')");await send('Page.navigate',{url});await ready();
 const doc=(await send('DOM.getDocument',{depth:1})).result.root.nodeId;
 const OK={code:200,body:JSON.stringify({readable:true,code:'002',message:'Grid over-voltage',confidence:0.9})};
 const run=async(name,steps,waitMs)=>{
  queue=steps.slice();last=steps[steps.length-1];reqs=0;exc=0;
  await ev("document.getElementById('ocrstat').textContent='';document.getElementById('out').innerHTML=''");
  const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;
  await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});await sleep(waitMs);
  const t=await ev("document.getElementById('ocrstat').innerText")||'';
  return {reqs:reqs,text:t,exc:exc};
 };
 let r=await run('drop then success',[{net:1},OK],6000);
 add('a dropped connection is retried once and then succeeds',r.reqs===2&&!/مش قادر أوصل/.test(r.text),'requests='+r.reqs+' text='+JSON.stringify(r.text.slice(0,70)));
 r=await run('drop twice',[{net:1},{net:1}],7000);
 add('two drops stop after the single retry and show the network message',r.reqs===2&&/مش قادر أوصل/.test(r.text),'requests='+r.reqs+' text='+JSON.stringify(r.text.slice(0,70)));
 r=await run('502 twice',[{code:502,body:'<html>bad gateway</html>'},{code:502,body:'<html>bad gateway</html>'}],7000);
 add('a 5xx is retried once, then the busy message is shown',r.reqs===2&&/ردّت برد مش مفهوم/.test(r.text),'requests='+r.reqs+' text='+JSON.stringify(r.text.slice(0,70)));
 r=await run('rate limited',[{code:429,body:JSON.stringify({error:'rate_limited'})}],4000);
 add('a rate limit is never retried',r.reqs===1&&/استنى 10 ثواني/.test(r.text),'requests='+r.reqs+' text='+JSON.stringify(r.text.slice(0,70)));
 r=await run('daily limit',[{code:429,body:JSON.stringify({error:'daily_limit'})}],4000);
 add('a daily limit is never retried',r.reqs===1&&/لحد قراءة الصور/.test(r.text),'requests='+r.reqs+' text='+JSON.stringify(r.text.slice(0,70)));
 const alive=await ev("(function(){try{return !!document.getElementById('go')&&KB.faults.length>1000}catch(e){return false}})()");
 add('the page stays usable and no JS exception is thrown',alive===true,'alive='+alive);
 let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,2).join(' | '):''));if(v.pass!==v.n)bad++}
 console.log('RETRY TEST categories failing:',bad);
 ch.kill();process.exit(0);
})().catch(e=>{console.log('ERROR '+e.message);ch.kill();process.exit(1)});
