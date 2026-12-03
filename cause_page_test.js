// Evidence test (Phase 3 increment 1). Usage: node cause_page_test.js http://localhost:8768/index.html
// Checks that the card shows the manufacturer's stated cause and the manual page from the database,
// that records without a cause show no cause block, and that a number-only match is never grouped as confirmed.
// It must FAIL on the build before the change (that is the control).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9373','--user-data-dir=/tmp/cdpct'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9373/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 await send('Page.navigate',{url});await sleep(7000);
 const dbsrc=await ev("window.DBSRC||''");
 if(dbsrc!=='sqlite'){console.log('FAIL database loader source is '+dbsrc+', expected sqlite - test cannot judge the evidence path');ch.kill();process.exit(1)}
 const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.n,f.cy||'',f.pg||'']}))"));
 const nm=JSON.parse(await ev("JSON.stringify(Object.keys(KB.src).map(function(k){return [k,KB.src[k].name]}))"));const N={};nm.forEach(s=>N[s[0]]=s[1]);
 const q=async(br,text)=>{
  await ev("(function(){var b=document.getElementById('brand');if(b){b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}))}var c=document.getElementById('txt');c.value="+JSON.stringify(text)+";document.getElementById('go').click()})()");
  await sleep(250);
  return JSON.parse(await ev("JSON.stringify({cards:Array.from(document.querySelectorAll('#out .res')).map(function(e){return e.innerText.replace(/\\n/g,' ')}),causes:Array.from(document.querySelectorAll('#out .res .cause')).map(function(e){return e.innerText.replace(/\\n/g,' ')}),grp:Array.from(document.querySelectorAll('#out .grp')).map(function(e){return e.innerText.replace(/\\n/g,' ')})})"));
 };
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
 const clean=s=>String(s).replace(/\s+/g,' ').trim();

 // 1. records that carry a manufacturer cause must show it, with its page
 const withC=F.filter(f=>f[3]);
 if(!withC.length){console.log('FAIL no record in the loaded database carries a cause - nothing to test');ch.kill();process.exit(1)}
 const step=Math.max(1,Math.floor(withC.length/12));
 for(let i=0;i<withC.length;i+=step){
  const f=withC[i];const r=await q(f[0],f[1]||f[2]);
  const want=clean(f[3]).slice(0,30).toLowerCase();
  const hit=r.causes.some(c=>clean(c).toLowerCase().includes(want));
  const pageOk=!f[4]||r.causes.some(c=>clean(c).includes('صفحة '+f[4]));
  add('cause shown from database',hit,f[0]+' '+(f[1]||'')+' :: '+clean(f[3]).slice(0,40));
  if(f[4])add('manual page shown',pageOk,f[0]+' '+(f[1]||'')+' page '+f[4]);
 }

 // 2. records with no cause must show no cause block
 const noC=F.filter(f=>!f[3]);
 const step2=Math.max(1,Math.floor(noC.length/8));
 for(let i=0;i<noC.length;i+=step2){
  const f=noC[i];const r=await q(f[0],f[1]||f[2]);
  add('no invented cause',r.causes.length===0,f[0]+' '+(f[1]||'')+' -> '+r.causes.length+' cause blocks');
 }

 // 3. number-only match must not sit under the confirmed heading
 const numOnly=F.filter(f=>f[1]&&/^[A-Za-z]{1,3}0*\d{1,4}$/.test(f[1]));
 if(numOnly.length){
  const f=numOnly[Math.floor(numOnly.length/2)];
  const bare=String(f[1]).replace(/^[A-Za-z]+0*/,'');
  const r=await q(f[0],bare);
  const tagged=r.cards.length>0&&r.cards.every(c=>c.includes('رقم بس'));
  add('number-only cards all carry the not-confirmed badge',tagged,f[0]+' + bare '+bare+' -> '+r.cards.length+' cards, '+r.cards.filter(c=>c.includes('رقم بس')).length+' badged');
 }

 let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,4).join(' | '):''));if(v.pass!==v.n)bad++}
 console.log('EVIDENCE TEST categories failing:',bad);
 ch.kill();process.exit(bad?1:0);
})().catch(e=>{console.log('TEST ERROR '+e.message);try{ch.kill()}catch(x){};process.exit(2)});
