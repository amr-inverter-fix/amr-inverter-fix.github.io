// English card test (Phase 3 increment 7). Usage: node card_en_test.js http://localhost:8768/index.html
// In English mode nothing inside a rendered fault card may stay Arabic: severity pill, category tag,
// verification box, cause line, buttons and the source block must all be English, while the manual's own
// text (fault name, cause, steps) stays verbatim. It must FAIL on the build before the change (the control).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const port=9480+Math.floor(Math.random()*20);
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpen'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(m,p={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method:m,params:p}))});
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});return r.result&&r.result.result?r.result.result.value:undefined};
 await send('Page.navigate',{url});await sleep(7000);
 await ev("localStorage.setItem('invlang','en')");
 await send('Page.navigate',{url});await sleep(7000);
 const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.k,f.cy||'']}))"));
 const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
 const ask=async(br,code)=>{
  await ev("(function(){var b=document.getElementById('brand');b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}));document.getElementById('code').value="+JSON.stringify(code)+";document.getElementById('txt').value='';document.getElementById('go').click()})()");
  await sleep(450);
  return JSON.parse(await ev("JSON.stringify((function(){var o=document.getElementById('out');var t=o.innerText;var ar=[];(t.match(/[\\u0600-\\u06FF][^\\n]{0,45}/g)||[]).forEach(function(v){v=v.trim();if(v&&ar.indexOf(v)<0)ar.push(v)});return {text:t,ar:ar}})())"));
 };
 const seen={};const picks=[];F.forEach(f=>{if(f[1]&&!seen[f[2]]){seen[f[2]]=1;picks.push(f)}});
 if(picks.length<6){console.log('FAIL need at least six categories with a code');ch.kill();process.exit(1)}
 for(const p of picks.slice(0,10)){
  const r=await ask(p[0],p[1]);
  add('no Arabic left in the card (category '+p[2]+')',r.ar.length===0,'left='+JSON.stringify(r.ar).slice(0,140));
 }
 const withC=F.filter(f=>f[3]&&f[1])[0], noC=F.filter(f=>!f[3]&&f[1]&&f[2])[0];
 if(!withC||!noC){console.log('FAIL database carries a stated cause and a record without one: 0/1 (this build has no cause data)');let bad0=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n);if(v.pass!==v.n)bad0++}console.log('CARD-EN TEST categories failing:',bad0+1);ch.kill();process.exit(2)}
 let r=await ask(withC[0],withC[1]);
 add('English card keeps the confirmed-cause wording',/Cause confirmed/.test(r.text),'text='+r.text.slice(0,120));
 r=await ask(noC[0],noC[1]);
 add('English card keeps the no-cause wording',/does not state a cause/.test(r.text),'text='+r.text.slice(0,120));
 add('English card keeps the verification heading',/Verification status/.test(r.text),'text='+r.text.slice(0,120));
 add('English card keeps the source block heading',/Source and manual/.test(r.text),'text='+r.text.slice(0,160));
 add('manual text stays verbatim (fault name unchanged)',r.text.indexOf(noC[2]||'')>=0,'name='+(noC[2]||'').slice(0,30));

 const href=await ev("(function(){var a=document.querySelector('#out .cacts a.sharebtn');return a?(a.getAttribute('href')||''):''})()");
 add('English share text says Source:', /Source(%3A|:)/.test(href)&&!/%D8%A7%D9%84%D9%85%D8%B5%D8%AF%D8%B1/.test(href), 'href='+String(href).slice(0,90));
 let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,2).join(' | '):''));if(v.pass!==v.n)bad++}
 console.log('CARD-EN TEST categories failing:',bad);
 ch.kill();process.exit(0);
})().catch(e=>{console.log('ERROR '+e.message);ch.kill();process.exit(1)});
