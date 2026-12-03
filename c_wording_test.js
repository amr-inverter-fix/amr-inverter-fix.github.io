// Cause wording + technician threshold test (Phase 3 increment 6).
// Usage: node c_wording_test.js http://localhost:8768/index.html
// Checks the three approved lines: a confirmed cause is labelled as stated in the manual and keeps its
// page, a record whose manual gives steps but no cause says so instead of staying silent, and only the
// dangerous categories (arc, insulation, internal) carry the technician line. English mode must show the
// English wording. It must FAIL on the build before the change (the control).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const port=9400+Math.floor(Math.random()*20);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpcw'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});return r.result&&r.result.result?r.result.result.value:undefined};
 const load=async()=>{await send('Page.navigate',{url});await sleep(7000)};
 await load();
 await ev("localStorage.removeItem('invlang')");
 await load();
 const dbsrc=await ev("window.DBSRC||''");
 if(dbsrc!=='sqlite'){console.log('FAIL database loader source is '+dbsrc+', expected sqlite');ch.kill();process.exit(1)}
 const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.n,f.k,f.cy||'',f.pg||'']}))"));
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const ask=async(br,code)=>{
  await ev("(function(){var b=document.getElementById('brand');if(b){b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}))}document.getElementById('code').value="+JSON.stringify(code||'')+";document.getElementById('txt').value='';document.getElementById('go').click()})()");
  await sleep(400);
  return clean(await ev("Array.from(document.querySelectorAll('#out .res')).map(function(e){return e.innerText}).join(' || ')"));
 };
 const withC=F.filter(f=>f[4]&&f[1]), noC=F.filter(f=>!f[4]&&f[1]&&f[2]);
 if(!withC.length||!noC.length){console.log('FAIL database carries a stated cause and a record without one: 0/1 (this build has no cause data)');console.log('WORDING TEST categories failing: 1');ch.kill();process.exit(2)}
 const a=withC[Math.floor(withC.length/2)], b=noC[Math.floor(noC.length/2)];

 let t=await ask(a[0],a[1]);
 add('confirmed cause is labelled as stated in the manual',/السبب مؤكد/.test(t),'card='+t.slice(0,110));
 add('confirmed cause keeps its manual page',!a[5]||new RegExp('صفحة\\s*'+a[5]).test(t),'page='+a[5]+' card='+t.slice(0,110));
 add('confirmed cause does not show the no-cause line',!/الدليل مش بيذكر السبب/.test(t),'card='+t.slice(0,110));

 t=await ask(b[0],b[1]);
 add('record without a cause says the manual does not state one',/الدليل مش بيذكر السبب/.test(t),'card='+t.slice(0,110));
 add('record without a cause is not labelled confirmed',!/السبب مؤكد/.test(t),'card='+t.slice(0,110));

 const DANG={arc:1,insulation:1,internal:1};
 for(const k of Object.keys(DANG)){
  const f=F.filter(x=>x[3]===k&&x[1])[0];
  if(!f){add('technician line on '+k,false,'no record with a code in this category');continue}
  t=await ask(f[0],f[1]);
  add('technician line on '+k,/لازم فني مؤهل/.test(t),'card='+t.slice(0,110));
 }
 const safe=F.filter(x=>x[3]==='grid'&&x[1])[0];
 if(safe){t=await ask(safe[0],safe[1]);add('no technician line on a grid fault',!/لازم فني مؤهل/.test(t),'card='+t.slice(0,110))}

 await ev("localStorage.setItem('invlang','en')");
 await load();
 t=await ask(a[0],a[1]);
 add('English: confirmed cause wording',/Cause confirmed/.test(t),'card='+t.slice(0,110));
 add('English: the confirmed-cause line itself has no Arabic',!/السبب مؤكد/.test(t),'card='+t.slice(0,140));
 t=await ask(b[0],b[1]);
 add('English: no-cause wording',/does not state a cause/.test(t)&&!/الدليل مش بيذكر/.test(t),'card='+t.slice(0,110));
 const dg=F.filter(x=>DANG[x[3]]&&x[1])[0];
 if(dg){t=await ask(dg[0],dg[1]);add('English: technician wording',/qualified technician/.test(t)&&!/لازم فني مؤهل/.test(t),'card='+t.slice(0,110))}

 let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,2).join(' | '):''));if(v.pass!==v.n)bad++}
 console.log('WORDING TEST categories failing:',bad);
 ch.kill();process.exit(0);
})().catch(e=>{console.log('ERROR '+e.message);ch.kill();process.exit(1)});
