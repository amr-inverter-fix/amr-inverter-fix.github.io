// Multiple codes in one photo + low-confidence gate (Phase 3 increment 2).
// Worker replies are faked by request interception; nothing real is sent.
// Usage: node ai_multicode_test.js [URL] [valid PNG path]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const PNG=process.argv[3]||'/tmp/hostile/valid_control.png';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9387','--user-data-dir=/tmp/cdpmc'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9387/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 if(!tabs){console.log('FAIL Chrome did not answer');process.exit(1)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};let mode={code:200,body:'{}'};let exc=0;
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
  if(d.method==='Runtime.exceptionThrown')exc++;
  if(d.method==='Fetch.requestPaused'){const rq=d.params.request,H=[{name:'Access-Control-Allow-Origin',value:'*'},{name:'Access-Control-Allow-Headers',value:'*'},{name:'Access-Control-Allow-Methods',value:'*'}];
   if(rq.method==='OPTIONS'){send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:204,responseHeaders:H,body:''})}
   else send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:mode.code,responseHeaders:H.concat([{name:'Content-Type',value:'application/json'}]),body:Buffer.from(mode.body).toString('base64')})}};
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 const ready=async()=>{for(let i=0;i<150;i++){try{const r=await send('Runtime.evaluate',{expression:"document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000",returnByValue:true});if(r&&r.result&&r.result.result&&r.result.result.value===true)break}catch(e){}await sleep(200)}await sleep(800)};
 await send('Runtime.enable');await send('Page.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});await send('DOM.enable');
 await send('Page.navigate',{url});await ready();
 await ev("localStorage.clear();localStorage.setItem('inv_ai_ok','1')");await send('Page.navigate',{url});await ready();
 const doc=(await send('DOM.getDocument',{depth:1})).result.root.nodeId;
 const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
 const sendPhoto=async()=>{const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});await sleep(3500)};

 // 1. low confidence + a second code on the display
 mode={code:200,body:JSON.stringify({readable:true,code:'E016',message:'Grid over voltage',confidence:'low',others:[{code:'E018',message:'Bus over voltage'}],device:{}})};
 exc=0;await sendPhoto();
 const card=await ev("document.getElementById('out').innerText");
 const othBtn=await ev("(function(){var b=document.querySelector('#out [data-oth]');return b?b.textContent.trim():''})()");
 const gate=await ev("(function(){var c=document.getElementById('ocrok'),s=document.getElementById('ocrseen');return JSON.stringify({hasBox:!!s,disabled:c?c.disabled:null})})()");
 const g=JSON.parse(gate||'{}');
 check('low-confidence reply shows the review card',/راجع النص/.test(card||''),'card='+JSON.stringify((card||'').slice(0,50)));
 check('second code on the display gets its own diagnose button',othBtn.length>0&&/E018/.test(card||''),'btn='+JSON.stringify(othBtn));
 check('low confidence keeps the confirm button disabled until acknowledged',g.hasBox===true&&g.disabled===true,'gate='+gate);
 await ev("(function(){var s=document.getElementById('ocrseen');s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}))})()");
 const after=await ev("(function(){var c=document.getElementById('ocrok');return c?c.disabled:null})()");
 check('ticking the review box enables the confirm button',after===false,'disabled='+after);

 // 2. the second code can be diagnosed on its own
 await ev("(function(){var b=document.querySelector('#out [data-oth]');b.click()})()");
 await sleep(600);
 const outNow=await ev("document.getElementById('out').innerText");
 check('choosing the second code diagnoses it (review card replaced)',/E018/.test(outNow||'')&&!/راجع النص قبل التشخيص/.test(outNow||''),'out='+JSON.stringify((outNow||'').slice(0,70)));

 // 3. control: a high-confidence reply is not gated and shows no extra-code button
 mode={code:200,body:JSON.stringify({readable:true,code:'E016',message:'Grid over voltage',confidence:'high',others:[],device:{}})};
 exc=0;await sendPhoto();
 const g2=JSON.parse(await ev("(function(){var c=document.getElementById('ocrok'),s=document.getElementById('ocrseen');return JSON.stringify({hasBox:!!s,disabled:c?c.disabled:null,others:document.querySelectorAll('#out [data-oth]').length})})()")||'{}');
 check('high confidence is not gated and adds no extra-code button',g2.hasBox===false&&g2.disabled===false&&g2.others===0,'gate='+JSON.stringify(g2));
 check('no JS exception during the run',exc===0,'exceptions='+exc);

 const nf=res.filter(x=>!x).length;
 console.log(nf?'FAIL multicode test: '+nf+' of '+res.length+' checks failed':'ALL PASS '+res.length+'/'+res.length+' (worker replies faked, nothing sent)');
 ch.kill();process.exit(nf?1:0);
})().catch(e=>{console.log('TEST ERROR '+e.message);try{ch.kill()}catch(x){};process.exit(2)});
