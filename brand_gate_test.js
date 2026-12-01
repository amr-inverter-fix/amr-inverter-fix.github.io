// Release 2.153: photo flow, brand not chosen. A code that exists under several brands must not show any fault card until a brand is picked.
// Cases come from the public-photo test: EG4 6500EX code 61 and EG4 3000W code 20 (EG4 is not in the app's sources). Usage: node brand_gate_test.js [URL]
const {spawn}=require('child_process');
const url=process.argv[2]||'http://localhost:8768/index.html';
const ch=spawn('google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9391','--user-data-dir=/tmp/cdpgate'+Date.now(),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let tabs;for(let i=0;i<100;i++){try{tabs=await (await fetch('http://127.0.0.1:9391/json')).json();if(tabs.length)break}catch(e){}await sleep(300)}
if(!tabs){console.log('FAIL Chrome did not answer');process.exit(1)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend[d.id]){pend[d.id](d);delete pend[d.id]}
 if(d.method==='Fetch.requestPaused'){const rq=d.params.request,H=[{name:'Access-Control-Allow-Origin',value:'*'},{name:'Access-Control-Allow-Headers',value:'*'},{name:'Access-Control-Allow-Methods',value:'*'}];
  if(rq.method==='OPTIONS')send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:204,responseHeaders:H,body:''});
  else send('Fetch.fulfillRequest',{requestId:d.params.requestId,responseCode:200,responseHeaders:H.concat([{name:'Content-Type',value:'application/json'}]),body:Buffer.from(reply).toString('base64')})}
 if(d.method==='Page.javascriptDialogOpening')send('Page.handleJavaScriptDialog',{accept:true})};
let reply='{}';let dialogs=0;
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const r=(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;return r.exceptionDetails?'EXC '+JSON.stringify(r.exceptionDetails.exception&&r.exceptionDetails.exception.description):r.result.value};
const PNG=process.argv[3]||'/tmp/hostile/valid_control.png';
await send('Runtime.enable');await send('Page.enable');await send('DOM.enable');await send('Fetch.enable',{patterns:[{urlPattern:'*workers.dev*'}]});
const ready=async()=>{for(let i=0;i<150;i++){if(await ev("document.readyState==='complete'&&typeof KB!=='undefined'&&!!KB.faults&&KB.faults.length>1000")===true)break;await sleep(200)}await sleep(800)};
await send('Page.navigate',{url});await ready();
await ev("localStorage.clear();localStorage.setItem('inv_ai_ok','1')");await send('Page.navigate',{url});await ready();
const doc=(await send('DOM.getDocument',{depth:1})).result.root.nodeId;
let bad=[],ok=0;const chk=(c,m)=>{if(c){ok++;console.log('PASS '+m)}else{bad.push(m);console.log('FAIL '+m)}};
const photo=async (code,noclick)=>{reply=JSON.stringify({readable:true,code:code,message:code,confidence:'high',others:[],device:{brand:'EG4',model:'',evidence:'sticker'}});
 await ev("document.getElementById('out').innerHTML=''");
 const q=(await send('DOM.querySelector',{nodeId:doc,selector:'#cam'})).result.nodeId;await send('DOM.setFileInputFiles',{nodeId:q,files:[PNG]});
 for(let i=0;i<30;i++){await sleep(400);if(await ev("!!document.getElementById('ocrok')"))break}
 if(noclick)return;await ev("document.getElementById('ocrbrand').value='';document.getElementById('ocrok').click()");await sleep(300)};
const st=()=>ev("JSON.stringify({cards:document.querySelectorAll('#out .res').length,gate:!!document.getElementById('bgate'),picks:Array.prototype.map.call(document.querySelectorAll('#out .bgpick'),function(b){return b.getAttribute('data-b')}),none:!!document.querySelector('#out .none')})").then(JSON.parse);
for(const [code,label] of [['61','EG4 6500EX code 61'],['20','EG4 3000W code 20']]){
 await photo(code);let s=await st();
 chk(s.cards===0&&s.gate&&s.picks.length>0,label+': brand unknown -> no fault card, brand choice shown ('+s.picks.length+' brands offered, '+s.cards+' cards)');
 await ev("document.querySelector('#out .bgpick').click()");await sleep(300);s=await st();
 chk(s.cards>0&&!s.gate,label+': after picking a brand its card is shown ('+s.cards+' card(s))');
 await photo(code);await ev("document.getElementById('bgnone')&&document.getElementById('bgnone').click()");await sleep(300);s=await st();
 chk(s.cards===0&&s.none,label+': brand not in the list -> plain "no match", no card');
}
await photo('61',1);await ev("document.getElementById('ocrbrand').value='studer';document.getElementById('ocrbrand').onchange()");await sleep(300);
await ev("document.getElementById('ocrok').click()");await sleep(300);const s2=await st();
chk(!s2.gate,'brand chosen up front: no gate (direct diagnosis path unchanged) '+JSON.stringify(s2)+' brand='+await ev("document.getElementById('brand').value"));
console.log((bad.length?'FAIL ':'ALL PASS ')+ok+' checks'+(bad.length?' | '+bad.join(' ; '):''));
ch.kill();process.exit(bad.length?1:0)})();
