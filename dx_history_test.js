// Diagnosis-history test (Phase 3 increment 5). Usage: node dx_history_test.js http://localhost:8768/index.html
// Checks that every diagnosis is recorded on the device, newest first, that a row reopens the same
// diagnosis, that the history survives a reload, that it is fully English in English mode, and that
// clearing it empties and hides the section. It must FAIL on the build before the change (the control).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const port=9370+Math.floor(Math.random()*20);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpdx'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});return r.result&&r.result.result?r.result.result.value:undefined};
 await send('Page.navigate',{url});await sleep(7000);
 await ev("localStorage.removeItem('invdx');localStorage.removeItem('invlang')");
 await send('Page.navigate',{url});await sleep(7000);
 const dbsrc=await ev("window.DBSRC||''");
 if(dbsrc!=='sqlite'){console.log('FAIL database loader source is '+dbsrc+', expected sqlite');ch.kill();process.exit(1)}
 const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.n]}))"));
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
 const state=async()=>JSON.parse(await ev("JSON.stringify({hidden:(document.getElementById('dxsec')||{}).hidden!==false,rows:Array.from(document.querySelectorAll('#dxlist .dxrow')).map(function(e){return e.innerText.replace(/\\n/g,' ')}),h2:(document.querySelector('#dxsec h2')||{}).innerText||'',clr:(document.getElementById('dxclr')||{}).innerText||''})"));
 const run=async(br,code,text)=>{
  await ev("(function(){var b=document.getElementById('brand');if(b){b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}))}document.getElementById('code').value="+JSON.stringify(code||'')+";document.getElementById('txt').value="+JSON.stringify(text||'')+";document.getElementById('go').click()})()");
  await sleep(400);
 };
 const byBrand={};F.forEach(f=>{if(f[1]&&!byBrand[f[0]])byBrand[f[0]]=f});
 const ks=Object.keys(byBrand);
 if(ks.length<2){console.log('FAIL fewer than two brands with codes in the database');ch.kill();process.exit(1)}
 const A=byBrand[ks[0]],B=byBrand[ks[1]];

 let s=await state();
 add('empty history hides the section',s.hidden===true&&s.rows.length===0,'hidden='+s.hidden+' rows='+s.rows.length);

 await run(A[0],A[1],'');
 s=await state();
 add('first diagnosis is recorded',s.hidden===false&&s.rows.length===1,'hidden='+s.hidden+' rows='+s.rows.length);
 add('row shows the fault name',s.rows[0]&&clean(s.rows[0]).includes(clean(A[2]).slice(0,24)),'row='+clean(s.rows[0]||'').slice(0,90)+' want='+clean(A[2]).slice(0,24));

 await run(B[0],B[1],'');
 s=await state();
 add('second diagnosis is recorded newest first',s.rows.length===2&&clean(s.rows[0]).includes(B[1]),'rows='+s.rows.length+' first='+clean(s.rows[0]||'').slice(0,60));

 await run('','','zzzz9 qqqq');
 s=await state();
 add('a diagnosis with no result is recorded too',s.rows.length===3&&/مفيش نتيجة|No result/.test(clean(s.rows[0])),'rows='+s.rows.length+' first='+clean(s.rows[0]||'').slice(0,60));

 // repeat the same diagnosis: no duplicate row
 await run('','','zzzz9 qqqq');
 s=await state();
 add('repeating a diagnosis does not duplicate it',s.rows.length===3,'rows='+s.rows.length);

 // reopening the oldest row re-runs it
 await ev("(function(){var r=document.querySelectorAll('#dxlist .dxrow');r[r.length-1].click()})()");
 await sleep(600);
 const reopened=JSON.parse(await ev("JSON.stringify({cards:document.querySelectorAll('#out .res').length,code:document.getElementById('code').value,txt:document.getElementById('txt').value,brand:document.getElementById('brand').value})"));
 add('reopening a row re-runs that diagnosis',reopened.brand===A[0]&&reopened.code===A[1]&&reopened.cards>0,'brand='+reopened.brand+' code='+reopened.code+' cards='+reopened.cards);

 // survives a reload
 await send('Page.navigate',{url});await sleep(7000);
 s=await state();
 add('history survives a reload',s.hidden===false&&s.rows.length===3,'hidden='+s.hidden+' rows='+s.rows.length);

 // English mode
 await ev("localStorage.setItem('invlang','en')");
 await send('Page.navigate',{url});await sleep(7000);
 s=await state();
 add('heading is English in English mode',/Diagnosis history/.test(clean(s.h2)),'h2='+clean(s.h2));
 add('no Arabic left in the history rows',s.rows.every(r=>!/[\u0600-\u06FF]/.test(r)),'rows='+JSON.stringify(s.rows).slice(0,160));
 add('clear button is English',/Clear history/.test(clean(s.clr)),'clr='+clean(s.clr));

 // clear
 await ev("document.getElementById('dxclr').click()");await sleep(400);
 s=await state();
 add('clearing empties and hides the section',s.hidden===true&&s.rows.length===0,'hidden='+s.hidden+' rows='+s.rows.length);

 let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,3).join(' | '):''));if(v.pass!==v.n)bad++}
 console.log('HISTORY TEST categories failing:',bad);
 ch.kill();process.exit(0);
})().catch(e=>{console.log('ERROR '+e.message);ch.kill();process.exit(1)});
