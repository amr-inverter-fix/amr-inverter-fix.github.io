// Real update-scenario + offline test. Usage: node sw_update_test.js OLD_DIR NEW_DIR  (serves a temp dir, swaps files between loads)
const {spawn}=require('child_process');const fs=require('fs');const path=require('path');
const [OLD,NEW]=[process.argv[2],process.argv[3]];
if(!OLD||!NEW||![OLD,NEW].every(p=>fs.existsSync(path.join(p,'index.html')))){
 console.error('FAIL usage: node sw_update_test.js OLD_DIR NEW_DIR (each must contain index.html)');process.exit(1)
}
const W=fs.mkdtempSync('/tmp/swt-site-');
const copySite=dir=>fs.cpSync(dir,W,{recursive:true,filter:p=>!p.split(path.sep).includes('.git')});
copySite(OLD);
const srv=spawn('python3',['-m','http.server','8769','--directory',W],{stdio:'ignore'});
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9373','--user-data-dir=/tmp/cdpsw'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{await sleep(1500);let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9373/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
const state=async()=>JSON.parse(await ev("(async function(){var f=document.getElementById('foot');var m=/build (\\S+) \\(sw (inv-v\\d+)\\)/.exec(f?f.textContent:'');var ks=await caches.keys();return JSON.stringify({build:m&&m[1],sw:m&&m[2],caches:ks,records:(window.KB&&KB.faults.length)||0})})()"));
const go=async()=>{await send('Page.navigate',{url:'http://localhost:8769/index.html'});await sleep(7000)};
await send('Network.enable');
const out=[];const chk=(n,ok,i)=>{out.push((ok?'PASS ':'FAIL ')+n+' '+i)};
await go();await go();const a=await state();chk('old version loads and caches',a.records>0&&a.caches.length===1,JSON.stringify(a));
copySite(NEW);
await go();await go();const b=await state();
chk('after publish, one reload cycle shows the NEW build',b.build!==a.build&&b.sw!==a.sw,a.build+'/'+a.sw+' -> '+b.build+'/'+b.sw);
chk('old cache deleted, only the new one remains',b.caches.length===1&&b.caches[0]===b.sw,JSON.stringify(b.caches));
chk('records load after update',b.records>2000,'records '+b.records);
await send('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
await send('Page.navigate',{url:'http://localhost:8769/index.html'});await sleep(7000);const c=await state();
chk('offline after first visit: page and DB load from cache',c.records>2000&&c.build===b.build,'records '+c.records+' build '+c.build);
console.log(out.join('\n'));console.log('SW TEST failing:',out.filter(x=>x.startsWith('FAIL')).length);
ch.kill();srv.kill();fs.rmSync(W,{recursive:true,force:true});process.exit(out.some(x=>x.startsWith('FAIL'))?1:0)})().catch(e=>{console.error('FAIL SW test harness',e);ch.kill();srv.kill();fs.rmSync(W,{recursive:true,force:true});process.exit(1)});
