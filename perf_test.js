// Search time and JS heap, headless Chrome, local server, no network. Usage: node perf_test.js URL
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9371','--user-data-dir=/tmp/cdpst'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9371/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Page.navigate',{url});await sleep(6000);
const t0=Date.now();
const ready=await ev("window.KB&&KB.faults?KB.faults.length:-1");
const heap0=await ev("performance.memory?performance.memory.usedJSHeapSize:-1");
const res=await ev(`(function(){var W=[],F=KB.faults,S=Object.keys(KB.src),T=[],i,q,t;var qs=[];
for(i=0;i<F.length;i+=9){var f=F[i];if(f.c)qs.push([f.b,String(f.c)]);else qs.push([f.b,String(f.n).slice(0,30)])}
qs.push(['','zzzzqqqq'],['','hello world how are you'],['','banana 99999999'],['','weather today in cairo']);
qs.forEach(function(x){var b=document.getElementById('brand'),c=document.getElementById('txt');if(b)b.value=x[0];c.value=x[1];t=performance.now();document.getElementById('go').click();T.push(performance.now()-t);W.push([T[T.length-1],x[0]+'|'+x[1]])});
T.sort(function(a,b){return a-b});var n=T.length;
W.sort(function(a,b){return b[0]-a[0]});return JSON.stringify({slow:W.slice(0,6).map(function(w){return [+w[0].toFixed(0),w[1]]}),n:n,p50:+T[Math.floor(n*0.5)].toFixed(1),p95:+T[Math.floor(n*0.95)].toFixed(1),max:+T[n-1].toFixed(1)})})()`);
const heap1=await ev("performance.memory?performance.memory.usedJSHeapSize:-1");
console.log('PERF records '+ready+' search '+res+' heapMB_after_load '+(heap0/1048576).toFixed(1)+' heapMB_after_searches '+(heap1/1048576).toFixed(1));ch.kill();process.exit(0)})();
