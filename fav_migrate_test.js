// Evidence test (r200): renaming 4 huawei records must not break saved favorites or shared card links.
// The card key is brand|code|name, so the app carries a one-time migration of the 4 old keys.
// Checks: favorites seeded with each old key render the renamed card (and the stored keys are migrated),
// a shared link #f=<old key> opens the correct renamed card, a shared link with the NEW key still works,
// and an unknown key still shows the not-found message instead of landing somewhere.
// Must FAIL on the r199 build (no migration) - that is the control.
// Usage: node fav_migrate_test.js http://localhost:8769/index.html
const {spawn}=require('child_process');
const base=process.argv[2]||'http://localhost:8769/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9374','--user-data-dir=/tmp/cdpfm'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const REN=[
 ['huawei|2003|DC arc Fault','huawei|2003|DC Arc Fault','DC Arc Fault','2003'],
 ['huawei|2021|AFCI self-check failure','huawei|2021|AFCI Self-Check Failure','AFCI Self-Check Failure','2021'],
 ['huawei|2032|Grid Failure','huawei|2032|Grid Failed','Grid Failed','2032'],
 ['huawei|2063|Overtemperature','huawei|2063|Temperature High','Temperature High','2063'],
];
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9374/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};

 // 1. favorites seeded with the 4 OLD keys must render the renamed cards and be migrated in storage
 await send('Page.navigate',{url:base});await sleep(7000);
 if((await ev("window.DBSRC||''"))!=='sqlite'){console.log('FAIL database not loaded');ch.kill();process.exit(1)}
 await ev("localStorage.setItem('invfav',JSON.stringify("+JSON.stringify(REN.map(r=>r[0]))+"))");
 await send('Page.navigate',{url:base});await sleep(7000);
 const favTxt=await ev("(document.getElementById('favs')||{innerText:''}).innerText");
 for(const [oldK,newK,newName] of REN) add('favorite on old key renders renamed card',favTxt.includes(newName),oldK);
 const stored=JSON.parse(await ev("localStorage.getItem('invfav')||'[]'"));
 for(const [oldK,newK] of REN) add('stored key migrated',stored.includes(newK)&&!stored.includes(oldK),oldK+' -> '+stored.join(','));
 // migration is idempotent: a second load changes nothing
 await send('Page.navigate',{url:base});await sleep(7000);
 const stored2=JSON.parse(await ev("localStorage.getItem('invfav')||'[]'"));
 add('migration idempotent',JSON.stringify(stored2)===JSON.stringify(stored),stored2.join(','));

 // 2. shared link on each OLD key opens the renamed card
 for(const [oldK,newK,newName,code] of REN){
  await send('Page.navigate',{url:base+'?t='+Date.now()+'#f='+encodeURIComponent(oldK)});await sleep(7000);
  const out=await ev("(document.getElementById('out')||{innerText:''}).innerText");
  add('shared link on old key opens card',out.includes(newName),oldK);
 }
 // 3. shared link on a NEW key still opens its card
 await send('Page.navigate',{url:base+'?t='+Date.now()+'#f='+encodeURIComponent(REN[2][1])});await sleep(7000);
 add('shared link on new key opens card',(await ev("(document.getElementById('out')||{innerText:''}).innerText")).includes(REN[2][2]),REN[2][1]);
 // 4. unknown key still shows the not-found behaviour
 await send('Page.navigate',{url:base+'?t='+Date.now()+'#f='+encodeURIComponent('huawei|9999|No Such Alarm')});await sleep(7000);
 add('unknown key shows not-found',(await ev("(document.getElementById('out')||{innerText:''}).innerText")).includes('مش لاقي الكارت'),'unknown key');


 // 5. old names stay searchable (kept as aliases): searching the OLD name shows the renamed card
 await send('Page.navigate',{url:base+'?t='+Date.now()});await sleep(7000);
 for(const [oldName,newName,code] of [['Overtemperature','Temperature High','2063'],['Grid Failure','Grid Failed','2032']]){
  await ev("(function(){var b=document.getElementById('brand');if(b){b.value='huawei';b.dispatchEvent(new Event('change',{bubbles:true}))}var c=document.getElementById('txt');c.value="+JSON.stringify(oldName)+";document.getElementById('go').click()})()");
  await sleep(600);
  const t=await ev("Array.from(document.querySelectorAll('#out .res')).map(function(e){return e.innerText}).join(' || ')");
  add('old name still finds renamed card',t.includes(newName)&&t.includes(code),oldName);
 }
 let bad=0;for(const c in R){console.log((R[c].pass===R[c].n?'PASS':'FAIL')+' '+c+' '+R[c].pass+'/'+R[c].n+(R[c].fail.length?' :: '+R[c].fail.slice(0,3).join(' ;; '):''));if(R[c].pass!==R[c].n)bad++}
 console.log(bad?'FAIL '+bad+' categories':'ALL PASS');ch.kill();process.exit(bad?1:0);
})().catch(e=>{console.log('ERROR',e.message);ch.kill();process.exit(1)});
