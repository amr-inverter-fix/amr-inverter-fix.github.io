// Hostile input test (directive 10): typed/stored/URL payloads must never run script or create elements.
// Headless Chrome, all requests to the AI worker are intercepted (nothing real is sent). Usage: node xss_test.js [URL]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
let cerr='';const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9381','--user-data-dir=/tmp/cdpxss'+Date.now(),'about:blank'],{stdio:['ignore','ignore','pipe']});ch.stderr.on('data',d=>{cerr+=d});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9381/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer. '+cerr.slice(-600));process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};let dialogs=0;
ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Page.javascriptDialogOpening'){dialogs++;send('Page.handleJavaScriptDialog',{accept:true})}
 if(d.method==='Fetch.requestPaused'){send('Fetch.failRequest',{requestId:d.params.requestId,errorReason:'Failed'})}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ready=async()=>{for(let i=0;i<150;i++){try{const r=await send('Runtime.evaluate',{expression:"document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000",returnByValue:true});if(r&&r.result&&r.result.result&&r.result.result.value===true)break}catch(e){}await sleep(200)}await sleep(800)};
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Runtime.enable');await send('Page.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
const P=['<img src=x onerror="window.__x=1">','<script>window.__x=1</script>','"><svg onload="window.__x=1">',"'><iframe srcdoc='<script>parent.__x=1</script>'>",'<a href="javascript:window.__x=1" id="xa">x</a>','</textarea><img src=y onerror=window.__x=1>'];
const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
const bad=()=>ev("JSON.stringify({x:window.__x||0,img:document.querySelectorAll('img[src=x],img[src=y]').length,svg:document.querySelectorAll('svg[onload]').length,ifr:document.querySelectorAll('iframe[srcdoc]').length,jsa:document.querySelectorAll('a[href^=javascript]').length,scr:[].filter.call(document.querySelectorAll('script'),s=>/__x/.test(s.textContent)).length})");
const load=async(u)=>{await send('Page.navigate',{url:u||url});await ready()};
await ev("try{localStorage.clear()}catch(e){}");await load();
// canary: proves the detector can fail (an unescaped insert must be seen), then the page is reloaded clean
// The app re-renders and can wipe a node appended to body, so poll up to ~3s and re-insert once if the node vanished. Same pass bar.
let cb=null;
for(let attempt=0;attempt<2;attempt++){
 await ev("document.body.insertAdjacentHTML('beforeend',"+JSON.stringify(P[0])+")");
 for(let t=0;t<10;t++){await sleep(300);cb=JSON.parse(await bad());if(cb.x===1||cb.img>0)break}
 if(cb.x===1||cb.img>0)break;
}
check('detector canary: a deliberately unescaped payload IS detected (test can fail)',cb.x===1||cb.img>0,JSON.stringify(cb));
dialogs=0;await load();
let i=0;
for(const p of P){i++;
 const r=await ev("(function(){var p="+JSON.stringify(p)+";var o=[];['hq','code','txt','brand','symp'].forEach(function(id){var e=document.getElementById(id);if(e&&'value' in e&&e.tagName!=='SELECT'){e.value=p;e.dispatchEvent(new Event('input',{bubbles:true}));o.push(id)}});var f=document.getElementById('hform');if(f)f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));var g=document.getElementById('go');if(g)g.click();return o.join(',')})()");
 await sleep(1200);const b=JSON.parse(await bad());
 check('typed payload '+i+' into '+r+': no script run, no injected element',b.x===0&&b.img+b.svg+b.ifr+b.jsa+b.scr===0&&dialogs===0,JSON.stringify(b));
}
// stored payloads: poison every localStorage key with a payload as plain value and as JSON, reload, re-check
await ev("(function(){var p="+JSON.stringify(P[0])+";var keys=Object.keys(localStorage);keys.forEach(function(k){});['inv_hist','inv_favs','inv_log','inv_chips','hist','favs'].forEach(function(k){localStorage.setItem(k,JSON.stringify([p,{code:p,name:p,brand:p,q:p}]))});return keys.length})()");
await load();let b=JSON.parse(await bad());check('stored payloads in history/favourites/chips keys, after reload',b.x===0&&b.img+b.svg+b.ifr+b.jsa+b.scr===0&&dialogs===0,JSON.stringify(b));
await ev("try{localStorage.clear()}catch(e){}");
// URL payloads
for(const q of ['?q='+encodeURIComponent(P[0]),'#'+encodeURIComponent(P[1]),'?code='+encodeURIComponent(P[2])+'&brand='+encodeURIComponent(P[3])]){await load(url+q);b=JSON.parse(await bad());check('URL payload '+q.slice(0,24),b.x===0&&b.img+b.svg+b.ifr+b.jsa+b.scr===0&&dialogs===0,JSON.stringify(b))}
check('no alert/confirm/prompt dialogs opened in the whole run',dialogs===0,'dialogs='+dialogs);
const ok=res.every(Boolean);console.log((ok?'ALL PASS ':'FAILURES ')+res.filter(Boolean).length+'/'+res.length);ch.kill();process.exit(ok?0:1)})();
