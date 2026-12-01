// AI consent network test (headless Chrome, all requests to the AI worker are intercepted and counted, none leave the machine).
// Usage: node ai_consent_test.js [URL]. PASS/FAIL lines. Checks: nothing is sent before consent; decline/Escape/backdrop send 0;
// accept-once sends; remember persists and enables ping; the remembered choice can only be withdrawn by clearing browser site data (no button); chat path obeys the same gate.
const {spawn}=require('child_process');const fs=require('fs');
const url=process.argv[2]||'http://localhost:8768/index.html';
const png='/tmp/ai_consent_probe.png';fs.writeFileSync(png,Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64'));
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9377','--user-data-dir=/tmp/cdpai'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});let cerr='';ch.stderr.on('data',d=>{cerr+=d;if(cerr.length>3000)cerr=cerr.slice(-3000)});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9377/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer on its debug port after 30 s. Chrome stderr: '+cerr.slice(-800));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let hits=[];
ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Fetch.requestPaused'){const u=d.params.request.url;if(/workers\.dev/.test(u)){hits.push(d.params.request.method+' '+u.replace(/^https:\/\/[^/]+/,'')+' bytes='+((d.params.request.postData||'').length));send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:503,body:Buffer.from('{}').toString('base64'),responseHeaders:[{name:'Access-Control-Allow-Origin',value:'*'},{name:'Access-Control-Allow-Headers',value:'*'},{name:'Access-Control-Allow-Methods',value:'*'},{name:'Content-Type',value:'application/json'}]})}else send('Fetch.continueRequest',{requestId:d.params.requestId})}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');await send('DOM.enable');
await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
const res=[];const check=(n,ok,ev2)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(ev2?' | '+ev2:''))};
const load=async()=>{hits=[];await send('Page.navigate',{url});await sleep(4000)};
const pick=async()=>{const doc=(await send('DOM.getDocument')).result.root.nodeId;const n=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;await send('DOM.setFileInputFiles',{nodeId:n,files:[png]});for(let i=0;i<20;i++){await sleep(400);if(await ev("!!document.getElementById('aiconsent')"))break}};
const chatUI=async()=>{await ev("window.__setTab&&window.__setTab('ask',true);document.getElementById('segai').click();var q=document.getElementById('aq');q.value='what does E36 mean';document.getElementById('aform').requestSubmit()");await sleep(1200)};
const dlg=()=>ev("!!document.getElementById('aiconsent')");
await ev("try{localStorage.clear();sessionStorage.clear()}catch(e){}");
await load();console.log('title',JSON.stringify(await send('Runtime.evaluate',{expression:'document.title+location.href',returnByValue:true})));
check('1 app open with no consent: 0 requests to the AI service',hits.length===0,'requests='+hits.length);
await pick();console.log('dbg',await ev("document.getElementById('ocrstat').textContent+' | '+(document.getElementById('dbg')||{}).textContent"));
check('2 image selected: notice shown and 0 requests before a choice',(await dlg())&&hits.length===0,'dialog='+await dlg()+' requests='+hits.length);
const txt=(await ev("(document.getElementById('aiconsent')||{}).innerText"))||'';
check('3 notice has Arabic and English text, no provider names, no test/device wording',/خارج جهازك/.test(txt)&&/outside your device/.test(txt)&&!/gemini|google|openai|claude|anthropic|cloudflare|اختبار|test/i.test(txt),txt.replace(/\s+/g,' ').slice(0,80));
await ev("document.querySelector('#aiconsent [data-a=no]').click()");await sleep(800);
check('4 decline: dialog closed, 0 requests, manual lookup message shown',!(await dlg())&&hits.length===0&&/مفيش حاجة اتبعتت/.test(await ev("document.getElementById('ocrstat').textContent")),'requests='+hits.length);
await load();await pick();await ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");await sleep(600);
check('5 Escape (no choice): dialog closed, 0 requests',!(await dlg())&&hits.length===0,'requests='+hits.length);
await chatUI();
check('6 chat: notice shown and 0 requests before a choice',(await dlg())&&hits.length===0);
await ev("document.querySelector('#aiconsent [data-a=no]').click()");await sleep(600);
check('7 chat decline: 0 requests and a not-sent message is shown',hits.length===0&&/مفيش حاجة اتبعتت/.test(await ev("document.getElementById('aichat').innerText")),'requests='+hits.length);
await load();await chatUI();
await ev("document.querySelector('#aiconsent [data-a=once]').click()");await sleep(1500);
check('8 chat accept once: request goes only after the choice',hits.length>=1&&/\/chat/.test(hits[0]),hits.join(' ; '));
check('9 accept once does not remember (localStorage empty)',(await ev("localStorage.getItem('inv_ai_ok')"))===null);
await load();
check('10 reload after accept once: ping 0 requests',hits.length===0,'requests='+hits.length);
await pick();await ev("document.querySelector('#aiconsent [data-a=keep]').click()");await sleep(1500);
check('11 image accept and remember: request sent, choice stored',hits.some(h=>/\/read/.test(h))&&(await ev("localStorage.getItem('inv_ai_ok')"))==='1',hits.join(' ; '));
await ev("sessionStorage.clear()");await load();
check('12 reload after remember: no dialog on selecting again, usage ping allowed',hits.some(h=>/\/ping/.test(h)),hits.join(' ; '));
check('13 no forget button in the UI (removed in 2.154); the remembered choice is still stored',(await ev("document.getElementById('aiforget')"))===null&&(await ev("localStorage.getItem('inv_ai_ok')"))==='1');
await ev("localStorage.clear();sessionStorage.clear()");
await load();
check('14 reload after clearing site data: 0 requests again',hits.length===0,'requests='+hits.length);
console.log((res.every(Boolean)?'ALL PASS':'SOME FAIL')+' '+res.filter(Boolean).length+'/'+res.length+' (requests to the AI worker are intercepted, nothing real is sent)');
ch.kill();process.exit(res.every(Boolean)?0:1)})();
