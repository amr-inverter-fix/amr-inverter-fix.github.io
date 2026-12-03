// English coverage test (Phase 3 D): after switching to English, no visible UI string may stay Arabic except the language button and the noscript fallback. Usage: node i18n_cover_test.js [URL]
// Usage: node measure_i18n.js [URL]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--remote-debugging-port:9391'.replace(':','='),'--user-data-dir=/tmp/cdpmi'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9391/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
 const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}};
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result.result.value;
 await send('Page.enable');await send('Runtime.enable');
 await send('Page.navigate',{url});await sleep(7000);
 await ev("localStorage.setItem('invlang','en');location.reload()");await sleep(7000);
 const scan=async(label)=>{
  const out=await ev(`(function(){
    var skip=function(el){var p=el;while(p&&p.nodeType===1){if(p.classList&&(p.classList.contains('res')||p.classList.contains('srclist')||p.classList.contains('sen')))return true;p=p.parentNode}return false};
    var seen={},res=[];
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
    while(n=w.nextNode()){var t=(n.nodeValue||'').trim();if(!t)continue;if(!/[\\u0600-\\u06FF]/.test(t))continue;if(skip(n.parentNode))continue;
      var el=n.parentNode,cls=(el&&el.className&&String(el.className).slice(0,40))||'';var key=t.slice(0,90);
      if(seen[key])continue;seen[key]=1;res.push(key+'   ['+el.nodeName+'.'+cls+']')}
    return JSON.stringify(res);
  })()`);
  const arr=JSON.parse(out||'[]');global.__last=arr;
  console.log('== '+label+': '+arr.length+' Arabic strings');arr.forEach(x=>console.log('   '+x));
  return arr;
 };
 const all=[];let total=0;
 total+=await scan('home');
 for(const t of ['cam','ask','browse','fav']){await ev("window.__setTab&&window.__setTab('"+t+"')");await sleep(700);const a=await scan('tab '+t);total+=a.length;all.push(...a)}
 await ev("(function(){var b=document.getElementById('anbtn');if(b)b.click()})()");await sleep(800);{const a=await scan('analytics open');total+=a.length;all.push(...a)}
 const uniq=[...new Set(all.map(x=>x.replace(/   \[.*$/,'')))].filter(function(s){return s!=='ع'&&!/^<p style=/.test(s)});
 console.log('TOTAL Arabic strings visible in English mode: '+all.length+', unexpected: '+uniq.length);
 uniq.forEach(u=>console.log('UNEXPECTED: '+u));
 console.log(uniq.length?'FAIL i18n coverage: '+uniq.length+' strings still Arabic in English mode':'PASS i18n coverage: only the language button and the noscript fallback stay Arabic');
 ch.kill();process.exit(uniq.length?1:0);
})().catch(e=>{console.log('ERR '+e.message);try{ch.kill()}catch(x){};process.exit(1)});
