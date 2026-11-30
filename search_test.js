// Fixed search test set. Usage: node search_test.js http://localhost:8768/index.html
// Categories: exact (brand + code), name-only (no code), negative (must return nothing), cross-brand (code of another brand must not surface it).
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
const F=JSON.parse(await ev("JSON.stringify(KB.faults.map(function(f){return [f.b,f.c,f.n]}))")),S=JSON.parse(await ev("JSON.stringify(Object.keys(KB.src).map(function(k){return [k,KB.src[k].name]}))"));
const nm={};S.forEach(s=>nm[s[0]]=s[1]);
const q=async(br,text)=>{await ev("(function(){var b=document.getElementById('brand');if(b){b.value="+JSON.stringify(br)+";b.dispatchEvent(new Event('change',{bubbles:true}))}var c=document.getElementById('txt');c.value="+JSON.stringify(text)+";document.getElementById('go').click()})()");await sleep(200);
 return JSON.parse(await ev("JSON.stringify(Array.from(document.querySelectorAll('#out .res')).map(function(e){return e.innerText.replace(/\\n/g,' ')}))"))};
const R={};const add=(c,ok,info)=>{R[c]=R[c]||{n:0,pass:0,fail:[]};R[c].n++;if(ok)R[c].pass++;else R[c].fail.push(info)};
// exact: every 18th record that has a code (deterministic sample)
const coded=F.filter(f=>f[1]&&/^[A-Za-z0-9]{1,6}$/.test(f[1]));let k=0;
for(let i=0;i<coded.length;i+=18){const f=coded[i];const r=await q(f[0],f[1]);const hit=r.some(t=>t.toLowerCase().includes(f[2].toLowerCase().slice(0,25)));add('exact brand+code',hit,f[0]+' '+f[1])}
// name-only: every 40th record, search by the fault name with the brand selected
for(let i=0;i<F.length;i+=40){const f=F[i];if(f[2].length<8)continue;const r=await q(f[0],f[2]);const hit=r.some(t=>t.toLowerCase().includes(f[2].toLowerCase().slice(0,25)));add('name only (brand selected)',hit,f[0]+' '+f[2].slice(0,40))}
// negative: nonsense must give nothing
const neg=['zzzzqqqq','hello world how are you','banana 99999999','xyzxyz','weather today in cairo','pizza','F99999999','qwertyuiop asdf','lorem ipsum dolor','1234567890123'];
for(const t of neg){const r=await q('',t);add('negative (must return nothing)',r.length===0,t+' -> '+r.length+' results')}
// cross-brand: a code that exists only in brand B, searched under brand A
const byCode={};F.forEach(f=>{if(f[1]&&/^[A-Za-z]\d{2,3}$/.test(f[1]))(byCode[f[1]]=byCode[f[1]]||new Set()).add(f[0])});
const only=Object.entries(byCode).filter(([c,s])=>s.size===1).slice(0,400);const brands=S.map(s=>s[0]);
for(let i=0;i<only.length&&i<60;i++){const [c,s]=only[i*Math.floor(only.length/60||1)%only.length];const B=[...s][0];const A=brands.find(x=>x!==B&&!byCode[c].has(x));
 const r=await q(A,c);const leak=r.some(t=>t.includes(nm[B])&&!t.includes(nm[A]));add('cross-brand (other brand must not surface)',!leak,A+' + '+c+' (belongs to '+B+')')}
let bad=0;for(const [c,v] of Object.entries(R)){console.log((v.pass===v.n?'PASS':'FAIL')+' '+c+': '+v.pass+'/'+v.n+(v.fail.length?'  fails: '+v.fail.slice(0,6).join(' | '):''));if(v.pass!==v.n)bad++}
console.log('SEARCH TEST categories failing:',bad);ch.kill();process.exit(0)})();
