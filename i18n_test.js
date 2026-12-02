// Release 2.160: language/theme toggle responsiveness (owner report 08:31: "the site's Arabic/English switch
// doesn't respond, and dark/light mode too"). The toggles themselves always flipped state; the real defects were
// that dynamically rendered blocks stayed Arabic after switching to English (looked like the toggle did nothing),
// the high-voltage warning never translated (a leading emoji broke the prefix match), and the tab bead stayed at
// its pre-switch physical position after the direction flip. Usage: node i18n_test.js [URL]
// Negative control: on 2.159 the warn/tile/chips/onboarding/bead/qtag checks fail; on 2.160 all 10 checks pass.
const {spawn}=require('child_process');
const url=process.argv[2];
const port=9402;
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port='+port,'--user-data-dir=/tmp/cdpi18n_'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let pass=0,fail=0;const results=[];
function ck(name,ok,detail){results.push((ok?'PASS':'FAIL')+' '+name+(detail?' | '+detail:''));ok?pass++:fail++}
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:'+port+'/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(m,p={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method:m,params:p}))});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await send('Emulation.setTouchEmulationEnabled',{enabled:true});
await send('Page.navigate',{url});await sleep(9000);
const tap=async id2=>{const p=await ev("(function(){var e=document.getElementById('"+id2+"');if(!e)return null;var r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");if(!p)return false;await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});return true};
const ar=s=>/[\u0600-\u06FF]/.test(s||'');
// T5 theme toggle (regression)
const th0=await ev("document.documentElement.getAttribute('data-theme')");
await tap('theme');await sleep(500);
const th1=await ev("document.documentElement.getAttribute('data-theme')");
await tap('theme');await sleep(500);
const th2=await ev("document.documentElement.getAttribute('data-theme')");
ck('theme toggles dark/light/dark', th0!==th1&&th2===th0, th0+'->'+th1+'->'+th2);
// T1+T3+T4+T6: switch to EN
await tap('lng');await sleep(1500);
const en=JSON.parse(await ev(`JSON.stringify({
dir:document.documentElement.dir,
warn:(document.querySelector('.warn')||{}).textContent||'',
tile:(document.querySelector('.ctile span')||{}).textContent||'',
chip:(document.querySelector('.chipt-l')||{}).textContent||'',
onb:(document.querySelector('#onb b')||{}).textContent||'',
nx:(document.getElementById('tabbar')||{style:{getPropertyValue:()=>''}}).style.getPropertyValue('--nx'),
beadC:(function(){var t=document.getElementById('tabbar');var b=t&&t.querySelector('button.on');if(!t||!b)return -1;var r=t.getBoundingClientRect();return b.offsetLeft+b.offsetWidth/2})()
})`));
ck('dir flips to ltr', en.dir==='ltr', en.dir);
ck('T3 warn translated', !ar(en.warn), en.warn.slice(0,50));
ck('T4 category tile translated', !ar(en.tile), en.tile);
ck('chips header translated', !ar(en.chip), en.chip);
ck('T6 onboarding translated', !ar(en.onb), en.onb);
ck('T1 bead recentered after EN', Math.abs(parseFloat(en.nx)-en.beadC)<2, 'nx='+en.nx+' center='+en.beadC);
// T2 dynamic render after toggle: go to browse tab (renderList runs after EN switch)
await ev("window.__setTab&&window.__setTab('browse');1");await sleep(1200);
const qt=await ev("(document.querySelector('#list .qtag')||{}).textContent||'(no qtag)'");
ck('T2 browse qtag translated after dynamic render', !ar(qt), qt.slice(0,50));
// T7 bead recenter after font-size change
await ev("window.__setTab&&window.__setTab('home');1");await sleep(600);
await tap('fsz');await sleep(700);
const fs=JSON.parse(await ev(`JSON.stringify({nx:document.getElementById('tabbar').style.getPropertyValue('--nx'),c:(function(){var t=document.getElementById('tabbar');var b=t.querySelector('button.on');return b.offsetLeft+b.offsetWidth/2})()})`));
ck('T7 bead recentered after font change', Math.abs(parseFloat(fs.nx)-fs.c)<2, 'nx='+fs.nx+' center='+fs.c);
// back to AR
await tap('lng');await sleep(1500);
const back=await ev("document.documentElement.dir+'|'+((document.querySelector('.warn')||{}).textContent||'').slice(0,20)");
ck('AR restore works', back.indexOf('rtl')===0&&ar(back), back);
console.log(results.join('\n'));
console.log('TOTAL',pass+' pass, '+fail+' fail');
ch.kill();process.exit(fail?1:0)})().catch(e=>{console.error('FATAL',e);ch.kill();process.exit(2)});
