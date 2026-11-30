// Retrieval metrics set B (code lookup).  Usage: node retrieval_metrics_gen.js http://localhost:8768/index.html
// Categories: exact (brand + code), name-only (no code), negative (must return nothing), cross-brand (code of another brand must not surface it).
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--remote-debugging-port=9371','--user-data-dir=/tmp/cdpst'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9371/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.error||!r.result||r.result.exceptionDetails||!r.result.result)throw new Error(JSON.stringify(r));return r.result.result.value};
await send('Page.navigate',{url});let ready=false;for(let i=0;i<150;i++){try{if((await ev("document.readyState==='complete'&&typeof KB!=='undefined'&&KB.faults.length>1000&&typeof document.getElementById('go').onclick==='function'"))===true){ready=true;break}}catch(e){}await sleep(200)}if(!ready){ch.kill();throw new Error('Page data did not become ready')}

await sleep(2500);let settled=false;for(let i=0;i<150;i++){try{if((await ev("typeof KB!=='undefined'&&KB.faults.length>1000&&typeof document.getElementById('go').onclick==='function'"))===true){settled=true;break}}catch(e){}await sleep(200)}if(!settled)throw new Error('App did not settle after service-worker activation');
const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.n]}))")),S=JSON.parse(await ev("JSON.stringify(Object.keys(KB.src).map(function(k){return [k,KB.src[k].name]}))"));
const nm={};S.forEach(s=>nm[s[0]]=s[1]);
const q=async(br,text)=>{await ev("(function(){var b=document.getElementById('brand');if(b){b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}))}var c=document.getElementById('txt');c.value="+JSON.stringify(text)+";document.getElementById('go').click()})()");await sleep(60);
 return JSON.parse(await ev("JSON.stringify(Array.from(document.querySelectorAll('#out .res')).map(function(e){return e.innerText.replace(/\\n/g,' ')}))"))};
const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
// exact: every 18th record that has a code (deterministic sample)

const STEP=+process.argv[3]||1;
const coded=F.filter(f=>f[1]&&/^[A-Za-z0-9]{1,6}$/.test(f[1]));
const m={n:0,top1:0,top3:0,top5:0,rr:0,nf:0,short:0,bad:[]};
for(let i=0;i<coded.length;i+=STEP){const f=coded[i];let r=await q('',nm[f[0]]+' '+f[1]);const key=f[2].toLowerCase().slice(0,25);
 let rank=r.findIndex(t=>t.toLowerCase().includes(key)&&t.includes(f[1]));
 if(rank<0&&/^[0-9]$/.test(f[1])){r=await q('',nm[f[0]].split(/[ \/(]/)[0]+' '+f[1]);rank=r.findIndex(t=>t.toLowerCase().includes(key)&&t.includes(f[1]));if(rank>=0)m.short++}
 m.n++;if(rank<0){m.nf++;if(m.bad.length<8)m.bad.push(f[0]+' '+f[1])}else{rank++;if(rank==1)m.top1++;if(rank<=3)m.top3++;if(rank<=5)m.top5++;m.rr+=1/rank}}
const o={n:m.n,P_at_1:+(m.top1/m.n).toFixed(3),Hit_at_3:+(m.top3/m.n).toFixed(3),Hit_at_5:+(m.top5/m.n).toFixed(3),MRR:+(m.rr/m.n).toFixed(3),not_found:m.nf,found_only_with_short_brand_word:m.short,not_found_examples:m.bad,records:F.length,brands:S.length};
console.log('METRICS '+JSON.stringify(o));ch.kill();process.exit(0)})().catch(e=>{console.error(e);ch.kill();process.exit(1)});
