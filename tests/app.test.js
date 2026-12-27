const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),app=path.join(root,'app');

// Runs app.js against a stub page and hands back its internals.
function load(saved,extra={}){
 const el=()=>({innerHTML:'',textContent:'',value:'',checked:false,style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},focus(){},click(){},after(){},before(){},append(){},remove(){},insertAdjacentHTML(){},closest:()=>null});
 const els={},store=saved?{'addaplate.v1':JSON.stringify(saved)}:{},out={},on={};let shift=0;
 class Clock extends Date{constructor(...a){a.length?super(...a):super(Date.now()+shift)}static now(){return Date.now()+shift}}
 const ctx={out,console,Intl,Date:Clock,Math,JSON,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,
  document:{querySelector:s=>els[s]||(els[s]=el()),querySelectorAll:()=>[],addEventListener(t,f){(on[t]=on[t]||[]).push(f)},body:el(),documentElement:el()},
  navigator:{userAgent:'test',language:'en-US',languages:['en-US']},location:{hostname:'localhost',search:''},matchMedia:()=>({matches:false}),
  getComputedStyle:()=>({getPropertyValue:()=>''}),ResizeObserver:class{observe(){}disconnect(){}},
  localStorage:{getItem:k=>store[k]??null,setItem(k,v){store[k]=String(v)},removeItem(k){delete store[k]}}};
 Object.assign(ctx,extra);ctx.window=Object.assign(ctx,{scrollY:0,scrollTo(){},addEventListener(){}});
 const src=fs.readFileSync(path.join(app,'app.js'),'utf8').replace(/\}\s*$/,'\nObject.assign(out,{csvImport,doImport,generate,fresh,normalize,EX,checkIdle,changeUnit,startTimer,tick,get:()=>S,set:v=>{S=v}});}');
 vm.runInNewContext(src,ctx);
 const fire=(t,target)=>on[t].forEach(f=>f({target}));
 return Object.assign(out,{store,document:ctx.document,sheet:()=>els['#sheet'].innerHTML,html:q=>els[q].innerHTML,wait:min=>{shift+=min*6e4},now:()=>Date.now()+shift,
  tap:(a,d={})=>{const b={dataset:{a,...d}};b.closest=()=>b;fire('click',b)},
  change:(value,dataset)=>{const t={value,dataset,closest:()=>({querySelector:()=>el()})};fire('change',t);return t}});
}
const day=(n,w,reps)=>{const d=new Date(Date.now()-n*864e5);return{id:'w'+n,date:d.toISOString().slice(0,10),ts:+d,dayName:'Push',unit:'lb',dur:50,items:[{ex:'bb_bench',lo:6,hi:10,sets:reps.map(r=>({w,r}))}]}};
// Next bench target after the given sessions (most recent first).
function bench(...ws){
 const a=load(),s=a.fresh();Object.assign(s.settings,{unit:'lb',ready:true});
 s.split=[{id:'p',name:'Push',muscles:['chest']}];s.workouts=ws;a.set(a.normalize(s));
 for(let i=0;i<500;i++){const it=a.generate(0).items.find(x=>x.ex==='bb_bench');if(it)return{w:it.sets[0].tw,r:it.sets[0].tr}}
 throw new Error('bench press never picked');
}
test('top of the range on every set adds weight',()=>assert.deepEqual(bench(day(3,100,[10,10,10])),{w:105,r:6}));
test('inside the range keeps the weight and adds a rep',()=>assert.deepEqual(bench(day(3,100,[8,8,8])),{w:100,r:9}));
test('one miss repeats the weight',()=>assert.equal(bench(day(3,100,[4,4,4])).w,100));
test('two misses in a row drop the weight 10%',()=>assert.equal(bench(day(3,100,[4,4,4]),day(6,100,[4,4,4])).w,90));
test('CSV import adds workouts once and skips warm-ups',()=>{
 const a=load(),csv='Date,Start Date,Workout,Workout Duration,Exercise,Set Type,Reps,Weight (lb)\n2026-12-01,10:00 AM,Push,50,Barbell bench press,Warm-up,10,45\n2026-12-01,10:00 AM,Push,50,Barbell bench press,Normal,8,100\n';
 a.csvImport(csv);a.csvImport(csv);
 assert.equal(a.get().workouts.length,1);assert.equal(a.get().workouts[0].items[0].sets.length,1);
});
test('a backup restores',()=>{
 const a=load(),s=a.fresh();s.workouts=[day(3,100,[8,8,8])];a.doImport(JSON.stringify(s));
 assert.equal(a.get().workouts.length,1);assert.equal(JSON.parse(a.store['addaplate.v1']).workouts.length,1);
});
test('a focus day gives its focus muscles the most exercises',()=>{
 const a=load(),s=a.fresh();s.split=[{id:'u',name:'Upper B',muscles:['chest','back','shoulders','biceps','triceps'],focus:['back','biceps']}];a.set(a.normalize(s));
 for(let i=0;i<50;i++){const m=a.generate(0).items.map(x=>a.EX[x.ex].m),n=m.filter(x=>x==='back'||x==='biceps').length;assert.ok(n>m.length/2,m.join())}
});
test('a rest alert survives the page running in the background, and clears on return',async()=>{
 let now=1e12;const calls=[],settle=()=>new Promise(r=>setImmediate(r));
 const D=class extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}};
 const Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android',nativeCallback(){},nativePromise:async(p,m)=>{if(p==='LocalNotifications')calls.push(m);return{display:'granted',exact_alarm:'granted'}}};
 const a=load(undefined,{Date:D,Capacitor}),doc=a.document;doc.visibilityState='visible';await settle();
 a.startTimer(12);await settle();assert.ok(calls.includes('schedule'),'scheduled when the rest starts');
 doc.visibilityState='hidden';calls.length=0;for(let i=0;i<500;i++){now+=250;a.tick();if(i%50===0)await settle()}await settle();
 assert.deepEqual(calls.filter(c=>c==='cancel'),[],'not cancelled in the background');
 doc.visibilityState='visible';a.tick();await settle();assert.ok(calls.includes('cancel'),'cleared on return');
});
test('a forgotten workout restored from the store app\'s private file is saved and explained',async()=>{
 const a=load(),s=a.fresh();s.settings.ready=true;a.set(a.normalize(s));const S=a.get(),t=Date.now()-3*36e5;S.plan=a.generate(0);
 Object.assign(S.plan,{started:t,last:t+20*6e4});Object.assign(S.plan.items[0].sets[0],{w:50,r:8,done:true,at:t+20*6e4});
 const data=JSON.stringify(S),Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android',nativeCallback(){},nativePromise:async(p,m)=>m==='readFile'?{data}:{display:'granted',exact_alarm:'granted'}};
 const b=load(undefined,{Capacitor});await new Promise(r=>setImmediate(r));
 assert.equal(b.get().workouts.length,1);assert.equal(b.get().workouts[0].dur,20);assert.match(b.sheet(),/Workout saved for you/);
});
// A ready app whose planned workout has one exercise added by hand.
function planned(){
 const a=load(),s=a.fresh();s.settings.ready=true;a.set(a.normalize(s));a.get().plan=a.generate(0);
 const id=Object.keys(a.EX).find(k=>a.EX[k].m==='calves');a.tap('add');a.tap('pick',{x:id});
 return Object.assign(a,{mine:id,ids:()=>a.get().plan.items.map(i=>i.ex),plan:()=>JSON.stringify(a.get().plan)});
}
test('Regenerate asks first and changes nothing until a choice is made',()=>{
 const a=planned(),before=a.plan();a.tap('gen');
 assert.equal(a.plan(),before);assert.match(a.html('#sheet'),/Replace everything/);assert.match(a.html('#sheet'),/Keep my changes/);
 a.tap('close');assert.equal(a.plan(),before);
});
test('Keep my changes is only offered when there are some',()=>{
 const a=planned();a.get().plan=a.generate(0);a.tap('gen');assert.doesNotMatch(a.html('#sheet'),/Keep my changes/);
});
test('Replace everything can be undone, even after closing the app',()=>{
 const a=planned(),before=a.plan();a.tap('gen');a.tap('regen');
 assert.notEqual(a.plan(),before);assert.ok(!a.get().plan.items.some(i=>i.mine));
 a.set(a.normalize(JSON.parse(a.store['addaplate.v1'])));a.tap('undo');assert.equal(a.plan(),before);
});
test('Keep my changes keeps added and swapped exercises, without repeats',()=>{
 for(let n=0;n<50;n++){const a=planned(),len=a.ids().length;a.tap('swap',{i:0});const x=Object.keys(a.EX).find(k=>a.EX[k].m==='chest'&&!a.ids().includes(k));a.tap('pick',{x});
  a.tap('gen');a.tap('regen',{x:'keep'});a.tap('gen');a.tap('regen',{x:'keep'});
  const ids=a.ids();assert.ok(ids.includes(a.mine)&&ids.includes(x));assert.equal(new Set(ids).size,ids.length);assert.equal(ids.length,len)}
});
test('Undo goes back one workout, then goes away',()=>{
 const a=planned();a.tap('regen');a.tap('regen');const before=a.plan(),{undo,...last}=JSON.parse(before);
 a.tap('regen');assert.match(a.html('#app'),/data-a="undo"/);a.tap('undo');
 assert.equal(a.plan(),JSON.stringify(last));assert.doesNotMatch(a.html('#app'),/data-a="undo"/);
 a.tap('undo');assert.equal(a.plan(),JSON.stringify(last));
});
test('switching days never offers Undo, and the current day is left alone',()=>{
 const a=planned(),before=a.plan(),none=()=>{assert.equal(a.get().plan.undo,undefined);assert.doesNotMatch(a.html('#app'),/data-a="undo"/)};
 a.tap('day',{i:0});assert.equal(a.plan(),before);
 a.tap('day',{i:1});assert.equal(a.get().plan.day,1);none();
 a.tap('regen');assert.match(a.html('#app'),/data-a="undo"/);a.tap('day',{i:0});none();a.tap('day',{i:1});none();
});
test('starting or editing the new workout ends Undo',()=>{
 for(const[k,d]of[['start'],['rm',{i:0}],['down',{i:0}],['up',{i:1}]]){const a=planned();a.tap('gen');a.tap('regen');assert.ok(a.get().plan.undo.length);a.tap(k,d);assert.equal(a.get().plan.undo,undefined,k)}
});
test('an Undo saved by an earlier version never moves to another day',()=>{
 const a=planned(),old=JSON.parse(a.plan());a.tap('regen');a.get().plan.undo=[old,{...old,day:1}];a.tap('tab',{x:'today'});
 assert.doesNotMatch(a.html('#app'),/data-a="undo"/);a.tap('undo');assert.equal(a.get().plan.day,0);
 a.get().plan.undo=[{...old,day:1},old];a.tap('undo');assert.equal(a.get().plan.day,0);assert.equal(a.get().plan.undo,undefined);
});
test('Undo after changing units restores weights in the new unit',()=>{
 const a=planned();a.changeUnit('lb');a.get().plan.items[0].sets.forEach(s=>{s.w=s.tw=100});a.tap('regen');a.changeUnit('kg');a.tap('undo');
 assert.equal(a.get().plan.items[0].sets[0].w,45);
});
test('offline file list matches app/',()=>{
 const sw=fs.readFileSync(path.join(app,'sw.js'),'utf8'),list=JSON.parse(sw.match(/FILES=(\[.*?\]);/s)[1]).filter(f=>f!=='./').sort();
 const real=fs.readdirSync(app,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='sw.js').map(f=>path.relative(app,path.join(f.parentPath,f.name)).replaceAll('\\','/')).sort();
 assert.deepEqual(list,real);assert.match(sw,/CACHE=PRE\+'dev'/);
});

const ymd=t=>{const d=new Date(t);return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')};
// An app with a workout started, and n sets checked off 10 minutes apart.
function begin(n){
 const a=load();a.tap('sudone');a.get().plan.items.forEach(it=>it.sets.forEach(s=>{s.w=50;s.r=8}));a.tap('start');
 for(let j=0;j<n;j++){a.wait(10);a.tap('check',{i:0,j})}
 return a;
}
const saved=a=>JSON.parse(a.store['addaplate.v1']);
test('a forgotten workout is saved, ending at the last checked set',()=>{
 const a=begin(2),at=a.now(),id=a.get().plan.id;a.wait(59);a.checkIdle();assert.equal(a.get().workouts.length,0);
 a.wait(3000);a.checkIdle();const w=a.get().workouts[0];
 assert.equal(a.get().workouts.length,1);assert.equal(w.id,id);assert.equal(w.dur,20);assert.equal(w.date,ymd(at));assert.equal(w.items[0].sets.length,2);
 assert.ok(!a.get().plan.started);assert.equal(a.get().splitIdx,1);assert.match(a.sheet(),/saved for you/);
});
test('reopening the app ends a workout left running',()=>{
 const s=saved(begin(1));s.plan.started-=9e7;s.plan.last-=9e7;s.plan.items[0].sets[0].at-=9e7;
 const a=load(s);assert.equal(a.get().workouts.length,1);assert.equal(a.get().workouts[0].dur,10);
 const b=load(saved(a));assert.match(b.sheet(),/saved for you/,'the message waits until it is answered');
 b.tap('close');assert.ok(!saved(b).ended);
});
test('an accidental start is cancelled and keeps the planned workout',()=>{
 const a=begin(0),ex=a.get().plan.items.map(i=>i.ex).join();a.wait(61);a.checkIdle();
 assert.equal(a.get().workouts.length,0);assert.ok(!a.get().plan.started);assert.equal(a.get().plan.items.map(i=>i.ex).join(),ex);
 assert.equal(a.get().plan.items[0].sets[0].w,50);assert.equal(a.get().splitIdx,0);
});
test('any logging keeps a long workout going',()=>{
 const a=begin(1);for(let k=0;k<4;k++){a.wait(50);a.tap('addset',{i:0})}
 a.checkIdle();assert.ok(a.get().plan.started);
});
test('a tap after an hour away ends the workout instead of reviving it',()=>{
 const a=begin(1);a.wait(300);a.tap('finish');assert.equal(a.get().workouts[0].dur,10);
});
test('resume brings the workout back without counting the time away',()=>{
 const a=begin(2);a.wait(300);a.checkIdle();a.tap('resume');
 assert.equal(a.get().workouts.length,0);assert.ok(a.get().plan.started);assert.equal(a.get().splitIdx,0);assert.ok(!a.get().ended);
 a.wait(5);a.tap('finish');assert.equal(a.get().workouts[0].dur,25);assert.equal(a.get().workouts[0].items[0].sets.length,2);
});
test('resuming and forgetting again still ends at the last checked set',()=>{
 const a=begin(2),at=a.now();a.wait(3000);a.checkIdle();a.tap('resume');a.wait(61);a.checkIdle();
 assert.equal(a.get().workouts.length,1);assert.equal(a.get().workouts[0].dur,20);assert.equal(a.get().workouts[0].date,ymd(at));
});
test('a workout from before the update gets an hour, then an unknown length',()=>{
 const s=saved(begin(1));delete s.plan.last;delete s.plan.items[0].sets[0].at;s.plan.started-=9e7;const day=ymd(s.plan.started);
 const a=load(s);assert.ok(a.get().plan.started);assert.ok(saved(a).plan.last);
 a.wait(61);a.checkIdle();assert.equal(a.get().workouts[0].dur,0);assert.equal(a.get().workouts[0].date,day);
});
test('history minutes and date can be corrected',()=>{
 const a=load(),s=a.fresh();s.workouts=[day(3,100,[8]),day(5,100,[8])];s.workouts[0].dur=400;a.set(a.normalize(s));
 a.change('55',{wm:'w3'});const w=a.get().workouts.find(x=>x.id==='w3');assert.equal(w.dur,55);
 for(const bad of['','0','-5','9999']){assert.equal(a.change(bad,{wm:'w3'}).value,55);assert.equal(w.dur,55)}
 const d=ymd(Date.now()-7*864e5);a.change(d,{wd:'w3'});assert.equal(w.date,d);assert.equal(ymd(w.ts),d);assert.equal(a.get().workouts[0].id,'w5');
 a.change(ymd(Date.now()+3*864e5),{wd:'w3'});a.change('0002-01-01',{wd:'w3'});a.change('',{wd:'w3'});assert.equal(w.date,d);
 assert.equal(saved(a).workouts.find(x=>x.id==='w3').dur,55);
});
test('an accidental double tap does not uncheck a set',()=>{
 const a=begin(1),s=a.get().plan.items[0].sets[0];a.tap('check',{i:0,j:0});assert.equal(s.done,true);
 a.wait(1);a.tap('check',{i:0,j:0});assert.equal(s.done,false);
});
