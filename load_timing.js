// Measures time until the fault DB is ready (KB.faults present), cold cache, headless Chrome, local server. Usage: node load_timing.js DIR PORT RUNS
const {spawn}=require('child_process');const [DIR,PORT,RUNS]=[process.argv[2],process.argv[3]||'8770',+(process.argv[4]||5)];
const srv=spawn('python3',['-m','http.server',PORT,'--directory',DIR],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const T=[];
(async()=>{await sleep(800);for(let k=0;k<RUNS;k++){
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9374','--user-data-dir=/tmp/cdplt'+Date.now()+k,'about:blank'],{stdio:'ignore'});
let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9374/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
await send('Page.addScriptToEvaluateOnNewDocument',{source:"window.__t0=performance.now();(function p(){if(window.KB&&KB.faults&&KB.faults.length){window.__ready=performance.now()-window.__t0}else setTimeout(p,10)})()"});
await send('Page.navigate',{url:'http://localhost:'+PORT+'/index.html'});await sleep(7000);
const r=await send('Runtime.evaluate',{expression:'window.__ready',returnByValue:true});T.push(Math.round(r.result.result.value));ch.kill();await sleep(500)}
T.sort((a,b)=>a-b);console.log('DB ready ms per run',T.join(','),'median',T[Math.floor(T.length/2)]);srv.kill();process.exit(0)})();
