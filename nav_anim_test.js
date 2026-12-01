// Release 2.155: bottom tab bar with a sliding bubble (user reel 'Navigation tabs V2', middle bar). Usage: node nav_anim_test.js [URL]
// Checks per tab (390x844 touch phone): bubble centre = active button centre, bubble sticks out above the bar, icon inside the bubble,
// the bubble is mid-way between old and new tab shortly after a tap (it slides), no sliding with prefers-reduced-motion, and the same in LTR.
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9393','--user-data-dir=/tmp/cdpnavt'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9393/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await send('Page.navigate',{url});await sleep(5000);
let bad=[],ok=0;const chk=(c,m)=>{if(c){ok++;console.log('PASS '+m)}else{bad.push(m);console.log('FAIL '+m)}};
const geo=()=>ev("(function(){var b=document.querySelector('.tabbub');if(!b)return null;var r=b.getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();var on=document.querySelector('#tabbar button.on'),o=on.getBoundingClientRect(),ic=on.querySelector('i').getBoundingClientRect();return {bx:r.left+r.width/2,top:r.top,bot:r.bottom,tbtop:t.top,ox:o.left+o.width/2,icx:ic.left+ic.width/2,icy:ic.top+ic.height/2,tab:document.body.getAttribute('data-tab')}})()");
const tap=async t=>{const p=await ev("(function(){var e=document.querySelector('#tabbar [data-go="+t+"]');var r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
const ORDER=['cam','ask','browse','fav','home'];
const run=async label=>{
 for(const t of ORDER){const g0=await geo();if(!g0){chk(false,label+' '+t+': bubble element exists');continue}
  await tap(t);await sleep(60);const gm=await geo();await sleep(900);const g=await geo();
  chk(Math.abs(g.bx-g.ox)<=2&&g.tab===t,label+' '+t+': bubble centre on the active tab (dx='+(g.bx-g.ox).toFixed(1)+')');
  chk(g.top<g.tbtop-4&&g.bot>g.tbtop+8,label+' '+t+': bubble sticks out above the bar');
  chk(g.bot-g.top<=44&&g.tbtop-g.top<=12,label+' '+t+': bubble is small (<=44 px) and sits low (<=12 px above the bar)');
  chk(Math.abs(g.icx-g.bx)<=3&&g.icy>g.top&&g.icy<g.bot,label+' '+t+': icon sits inside the bubble');
  const moved=Math.abs(g0.bx-g.bx)>20;
  if(label==='motion'&&moved){const lo=Math.min(g0.bx,g.bx),hi=Math.max(g0.bx,g.bx);chk(gm.bx>lo+2&&gm.bx<hi-2||Math.abs(gm.bx-g.bx)>2,label+' '+t+': bubble is on its way 90 ms after the tap (slides)')}
  if(label==='reduced'&&moved)chk(Math.abs(gm.bx-g.bx)<=2,label+' '+t+': no sliding with reduced motion')}};
await run('motion');
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await sleep(300);await run('reduced');
await send('Emulation.setEmulatedMedia',{features:[]});await ev("document.documentElement.setAttribute('dir','ltr');1");await sleep(300);
for(const t of ['cam','fav']){await tap(t);await sleep(900);const g=await geo();chk(g&&Math.abs(g.bx-g.ox)<=2,'ltr '+t+': bubble centre on the active tab')}
console.log((bad.length?'FAIL ':'ALL PASS ')+ok+' checks'+(bad.length?' | '+bad.slice(0,4).join(' ; '):''));
ch.kill();process.exit(bad.length?1:0)})();
