// Drives the real Android app on an emulator: rest alert while closed, data recovery, back button, backup sharing.
const {execFileSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const ID='io.github.mesmoraz.addaplate',root=path.join(__dirname,'..','..'),out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});
const adb=(...a)=>execFileSync('adb',a,{maxBuffer:5e7}),sh=(...a)=>adb('shell',...a).toString(),wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(what,f,sec=30)=>{for(const end=Date.now()+sec*1000;;){let v,err;try{v=await f()}catch(e){err=e}if(v)return v;if(Date.now()>end)throw new Error(`Timed out: ${what}${err?' ('+err.message+')':''}`);await wait(500)}};
const shot=n=>fs.writeFileSync(path.join(out,n+'.png'),adb('exec-out','screencap','-p'));
async function page(){
 const t=await until('app page',async()=>{const pid=sh('pidof',ID).trim();adb('forward','tcp:9222',`localabstract:webview_devtools_remote_${pid}`);return(await(await fetch('http://127.0.0.1:9222/json')).json()).find(x=>x.type==='page')},60);
 const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let n=0;const cb={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)cb[d.id](d)};
 const run=async e=>{const r=await new Promise(k=>{cb[++n]=k;ws.send(JSON.stringify({id:n,method:'Runtime.evaluate',params:{expression:`(async()=>{const q=s=>document.querySelector(s);${e}})()`,awaitPromise:true,returnByValue:true}}))});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails.exception));return r.result.result.value};
 return{run,close:()=>ws.close()};
}
const open=()=>sh('am','start','-n',`${ID}/.MainActivity`);
(async()=>{
 adb('install','-r',fs.globSync(path.join(root,'out/**/*debug.apk'))[0]);
 sh('pm','grant',ID,'android.permission.POST_NOTIFICATIONS');sh('appops','set',ID,'SCHEDULE_EXACT_ALARM','allow');
 open();let p=await page();
 await until('setup screen',()=>p.run(`return !!q('[data-a=sudone]')`));shot('1-setup');
 assert.equal(await p.run(`return !!q('#install').innerHTML`),false,'no install card inside the app');
 await p.run(`q('[data-a=sudone]').click()`);await wait(500);shot('2-workout');
 await p.run(`q('[data-a=tab][data-x=settings]').click();for(const k of ['restC','restI']){const i=q('[data-p='+k+']');i.value=12;i.dispatchEvent(new Event('change',{bubbles:true}))}q('[data-a=tab][data-x=today]').click();q('[data-a=start]').click();const w=q('[data-w="0:0"]');w.value='50';w.dispatchEvent(new Event('input',{bubbles:true}));q('[data-a=check]').click()`);
 await until('alert scheduled',()=>sh('dumpsys','alarm').includes(ID),5);await wait(500);shot('3-rest-timer');
 p.close();const t0=Date.now();sh('input','keyevent','KEYCODE_HOME');
 await until('rest alert while the app is in the background',()=>sh('dumpsys','notification','--noredact').includes('Rest is over'),25);
 console.log('PASS rest alert, seen',Math.round((Date.now()-t0)/1000)+'s after leaving the app');sh('cmd','statusbar','expand-notifications');await wait(1500);shot('4-alert');sh('cmd','statusbar','collapse');

 open();p=await page();await p.run(`localStorage.clear();setTimeout(()=>location.reload(),50)`);p.close();await wait(2500);p=await page();
 await until('workout restored from the private file',()=>p.run(`return !!q('[data-a=finish]')&&q('.set.done')!==null`));console.log('PASS data comes back after web storage is cleared');

 await p.run(`q('[data-a=tab][data-x=settings]').click()`);sh('input','keyevent','KEYCODE_BACK');
 await until('back button returns to Workout',()=>p.run(`return !!q('[data-a=finish]')`),8);console.log('PASS back button');

 await p.run(`q('[data-a=tab][data-x=settings]').click();q('[data-a=export]').click()`);
 await until('share sheet',()=>/ChooserActivity|ResolverActivity/.test(sh('dumpsys','activity','activities')),12);await wait(1500);shot('5-share');console.log('PASS backup opens the share sheet');
 p.close();process.exit(0);
})().catch(e=>{console.error('FAIL',e.message);try{shot('failure');console.error(adb('logcat','-d','-t','150','*:W').toString().split('\n').filter(l=>/Capacitor|chromium|addaplate/i.test(l)).slice(-30).join('\n'))}catch(_){}process.exit(1)});
