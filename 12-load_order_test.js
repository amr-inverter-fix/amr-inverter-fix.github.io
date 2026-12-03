// Load order test (Phase 3 E): the fault database request must start in parallel with the sql.js script,
// not after it, so a phone pays one round trip less before the first result.
// Usage: node load_order_test.js [URL]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-debugging-port=9393','--user-data-dir=/tmp/cdplo'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9393/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 await send('Page.enable');await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
 await send('Page.navigate',{url});await sleep(7000);
 const t=JSON.parse(await ev(`(function(){
   var out={};performance.getEntriesByType('resource').forEach(function(e){var n=e.name.split('/').pop().split('?')[0];if(/sqljs\\.js|inverterfix\\.db|sqljs\\.wasm|app\\.js|dbload\\.js/.test(n))out[n]={start:Math.round(e.startTime),end:Math.round(e.responseEnd)}});return JSON.stringify(out)})()`));
 const res=[];const check=(n,ok,e)=>{res.push(ok);console.log((ok?'PASS ':'FAIL ')+n+(e?' | '+e:''))};
 const d=t['inverterfix.db'],s=t['sqljs.js'];
 check('the database and sql.js were both requested',!!d&&!!s,JSON.stringify(t));
 if(d&&s){
  check('the database request starts before sql.js finishes (parallel, not serial)',d.start<s.end,'db start '+d.start+' ms, sqljs end '+s.end+' ms');
  check('the database request starts early, not after other work',d.start<150,'db start '+d.start+' ms');
 }
 const kb=await ev("(function(){return JSON.stringify({db:window.DBSRC,faults:(window.KB&&KB.faults)?KB.faults.length:0,withCause:(window.KB&&KB.faults?KB.faults.filter(function(f){return !!f.cy}).length:0)})})()");
 const k=JSON.parse(kb||'{}');
 check('the app still loads the database normally',k.db==='sqlite'&&k.faults>2700&&k.withCause>700,kb);
 const nf=res.filter(x=>!x).length;
 console.log(nf?'FAIL load order: '+nf+' of '+res.length+' checks failed':'ALL PASS '+res.length+'/'+res.length);
 ch.kill();process.exit(nf?1:0);
})().catch(e=>{console.log('TEST ERROR '+e.message);try{ch.kill()}catch(x){};process.exit(2)});
