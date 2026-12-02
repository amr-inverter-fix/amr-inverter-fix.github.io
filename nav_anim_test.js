// Release 2.158: meniscus tab bar (user reel 'MENISCUS' by Code & Chill, video 07:03): the bar's top edge has a
// circular socket cut into it at the active tab, and a 60 px bead sits in the socket half above the bar holding the
// active icon; inactive tabs are plain icons, the active label shows inside the bar. Usage: node nav_anim_test.js [URL]
// Checks per tab (390x844 touch phone): bead centre = active button centre, bead sticks out ~30 px above the bar,
// bead ~60 px, icon inside the bead, the skin mask (the socket) tracks the bead via --nx, active label visible and
// inactive labels hidden, the bead slides shortly after a tap, no sliding with prefers-reduced-motion, same in LTR.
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
const geo=()=>ev("(function(){var b=document.querySelector('.tabbub');var sk=document.querySelector('.tabskin');if(!b||!sk)return null;var r=b.getBoundingClientRect(),t=document.getElementById('tabbar').getBoundingClientRect();var on=document.querySelector('#tabbar button.on'),o=on.getBoundingClientRect(),ic=on.querySelector('i').getBoundingClientRect();var cs=getComputedStyle(sk);var nx=parseFloat(getComputedStyle(document.getElementById('tabbar')).getPropertyValue('--nx'));var labs=Array.prototype.map.call(document.querySelectorAll('#tabbar button'),function(x){var s=x.querySelector('span');return {on:x.classList.contains('on'),vis:!!s&&getComputedStyle(s).display!=='none'}});return {bx:r.left+r.width/2,bw:r.width,top:r.top,bot:r.bottom,tbtop:t.top,tbleft:t.left,ox:o.left+o.width/2,icx:ic.left+ic.width/2,icy:ic.top+ic.height/2,nx:nx,mask:cs.webkitMaskImage||cs.maskImage||'',labs:labs,tab:document.body.getAttribute('data-tab')}})()");
const tap=async t=>{const p=await ev("(function(){var e=document.querySelector('#tabbar [data-go="+t+"]');var r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
const ORDER=['cam','ask','browse','fav','home'];
const run=async label=>{
 for(const t of ORDER){const g0=await geo();if(!g0){chk(false,label+' '+t+': bead and skin elements exist');continue}
  await tap(t);await sleep(60);const gm=await geo();await sleep(900);const g=await geo();
  chk(Math.abs(g.bx-g.ox)<=2&&g.tab===t,label+' '+t+': bead centre on the active tab (dx='+(g.bx-g.ox).toFixed(1)+')');
  chk(g.bw>=56&&g.bw<=64,label+' '+t+': bead is about 60 px ('+g.bw.toFixed(0)+')');
  chk(Math.abs(g.tbtop-g.top-30)<=3,label+' '+t+': bead sticks out about 30 px above the bar ('+(g.tbtop-g.top).toFixed(1)+')');
  chk(g.bot>g.tbtop+8,label+' '+t+': bead sits down into the bar socket');
  chk(Math.abs(g.icx-g.bx)<=3&&Math.abs(g.icy-(g.top+g.bot)/2)<=4,label+' '+t+': icon centred inside the bead');
  chk(g.mask.indexOf('radial-gradient')>=0,label+' '+t+': bar skin has the socket mask');
  chk(Math.abs(g.nx-(g.bx-g.tbleft))<=2,label+' '+t+': socket --nx tracks the bead (d='+(g.nx-(g.bx-g.tbleft)).toFixed(1)+')');
  chk(g.labs.every(l=>l.vis===l.on),label+' '+t+': only the active tab shows its label');
  const moved=Math.abs(g0.bx-g.bx)>20;
  if(label==='motion'&&moved){const lo=Math.min(g0.bx,g.bx),hi=Math.max(g0.bx,g.bx);chk(gm.bx>lo+2&&gm.bx<hi-2||Math.abs(gm.bx-g.bx)>2,label+' '+t+': bead is on its way 90 ms after the tap (slides)')}
  if(label==='reduced'&&moved)chk(Math.abs(gm.bx-g.bx)<=2,label+' '+t+': no sliding with reduced motion')}};
await run('motion');
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await sleep(300);await run('reduced');
await send('Emulation.setEmulatedMedia',{features:[]});await ev("document.documentElement.setAttribute('dir','ltr');1");await sleep(300);
for(const t of ['cam','fav']){await tap(t);await sleep(900);const g=await geo();chk(g&&Math.abs(g.bx-g.ox)<=2&&Math.abs(g.nx-(g.bx-g.tbleft))<=2,'ltr '+t+': bead and socket on the active tab')}
console.log((bad.length?'FAIL ':'ALL PASS ')+ok+' checks'+(bad.length?' | '+bad.slice(0,4).join(' ; '):''));
ch.kill();process.exit(bad.length?1:0)})();
