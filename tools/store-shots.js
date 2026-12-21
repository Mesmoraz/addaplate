// Makes the store pictures in mobile/store/ from the app, using made-up workouts. Needs Google Chrome.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),http=require('node:http');
const root=path.join(__dirname,'..'),out=path.join(root,'mobile','store'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const type={'.html':'text/html','.js':'text/javascript','.webmanifest':'application/json','.woff2':'font/woff2','.png':'image/png'};
const lift=(ex,w,r)=>({ex,lo:6,hi:10,sets:[{w,r},{w,r},{w,r}]});
const split=[{id:'a',name:'Push',muscles:['chest','shoulders','triceps']},{id:'b',name:'Pull',muscles:['back','biceps']},{id:'c',name:'Legs',muscles:['quads','hamstrings','glutes','calves']}];
const workouts=[];
for(let i=0;i<20;i++){const d=new Date(Date.now()-(.1+i*2.4)*864e5),up=Math.floor((19-i)/3)*5,day=i%3,r=8+(20-i)%3;
 workouts.push({id:'d'+i,date:d.toISOString().slice(0,10),ts:+d,dayName:split[day].name,unit:'lb',dur:48+i%4*3,items:day===0?[lift('bb_bench',105+up,r),lift('db_ohp',30+up/2,8),lift('lat_raise',15,10)]:day===1?[lift('lat_pull',100+up,r),lift('db_curl',25,10)]:[lift('squat',145+up*2,r),lift('leg_curl',70+up,10)]})}
const demo={settings:{goal:'hypertrophy',days:3,unit:'lb'},split,workouts};
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const srv=http.createServer((q,s)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root)||!fs.existsSync(f)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':type[path.extname(f)]||'text/plain'});s.end(fs.readFileSync(f))}).listen(0,'127.0.0.1');
 await new Promise(r=>srv.on('listening',r));const url=`http://localhost:${srv.address().port}/app/`;
 const prof=fs.mkdtempSync(path.join(os.tmpdir(),'shots-'));
 const p=spawn(chrome,['--headless=new','--remote-debugging-port=9388','--user-data-dir='+prof,'--no-first-run','--hide-scrollbars','about:blank']);
 try{
  let t;for(let i=0;i<40&&!t;i++){await wait(250);try{t=(await(await fetch('http://127.0.0.1:9388/json')).json()).find(x=>x.type==='page')}catch(e){}}
  const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const cb={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)cb[d.id](d)};
  const c=(method,params={})=>new Promise(r=>{cb[++id]=r;ws.send(JSON.stringify({id,method,params}))});
  const ev=async e=>{const r=await c('Runtime.evaluate',{expression:`(async()=>{const q=s=>document.querySelector(s);${e}})()`,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails.exception));return r.result.result.value};
  await c('Page.enable');await c('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:'light'}]});
  for(const[store,w,h]of[['iphone',440,956],['android',360,720]]){
   await c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:3,mobile:true});
   await c('Page.navigate',{url});await wait(900);await ev(`localStorage.clear();localStorage.setItem('addaplate.hideInstall','1');setTimeout(()=>location.reload(),20)`);await wait(1000);
   const shot=async n=>{await wait(350);await ev('scrollTo(0,0)');const r=await c('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(out,`${store}-${n}.png`),Buffer.from(r.result.data,'base64'))};
   await shot('1-setup');
   await ev(`q('[data-a=tab][data-x=settings]').click();q('[data-a=paste]').click();q('#tx').value=${JSON.stringify(JSON.stringify(demo))};q('[data-a=doimport]').click();q('[data-a=tab][data-x=today]').click()`);
   await wait(3500);
   for(const n of ['history','progress']){await ev(`q('[data-a=tab][data-x=${n}]').click()`);await shot(n==='history'?'3-history':'4-progress')}
   await ev(`q('[data-a=tab][data-x=today]').click();q('[data-a=start]').click();const i=q('[data-w="0:0"]');if(!i.value){i.value='50';i.dispatchEvent(new Event('input',{bubbles:true}))}q('[data-a=check]').click()`);await wait(1200);await shot('2-workout');
  }
  await c('Emulation.setDeviceMetricsOverride',{width:1200,height:586,deviceScaleFactor:1024/1200,mobile:false});await c('Page.navigate',{url:url.replace('app/','tools/social.html')});await wait(1000);
  fs.writeFileSync(path.join(out,'android-feature.png'),Buffer.from((await c('Page.captureScreenshot',{format:'png'})).result.data,'base64'));
  ws.close();
 }finally{p.kill();srv.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
