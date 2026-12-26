const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),app=path.join(root,'app');

// Runs app.js against a stub page and hands back its internals.
function load(extra={}){
 const el=()=>({innerHTML:'',textContent:'',value:'',checked:false,style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},focus(){},click(){},after(){},before(){},append(){},remove(){},insertAdjacentHTML(){},closest:()=>null});
 const els={},store={},out={};
 const ctx={out,console,Intl,Date,Math,JSON,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,
  document:{querySelector:s=>els[s]||(els[s]=el()),querySelectorAll:()=>[],addEventListener(t,f){if(t==='click')(out.clicks=out.clicks||[]).push(f)},body:el(),documentElement:el()},
  navigator:{userAgent:'test',language:'en-US',languages:['en-US']},location:{hostname:'localhost',search:''},matchMedia:()=>({matches:false}),
  getComputedStyle:()=>({getPropertyValue:()=>''}),ResizeObserver:class{observe(){}disconnect(){}},
  localStorage:{getItem:k=>store[k]??null,setItem(k,v){store[k]=String(v)},removeItem(k){delete store[k]}}};
 Object.assign(ctx,extra);ctx.window=Object.assign(ctx,{scrollY:0,scrollTo(){},addEventListener(){}});
 const src=fs.readFileSync(path.join(app,'app.js'),'utf8').replace(/\}\s*$/,'\nObject.assign(out,{csvImport,doImport,generate,fresh,normalize,EX,get:()=>S,set:v=>{S=v},startTimer,tick,changeUnit});}');
 vm.runInNewContext(src,ctx);
 return Object.assign(out,{store,document:ctx.document,tap:(a,d={})=>out.clicks.forEach(f=>f({target:{closest:()=>({dataset:{a,...d}})}})),html:q=>ctx.document.querySelector(q).innerHTML});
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
 const a=load({Date:D,Capacitor}),doc=a.document;doc.visibilityState='visible';await settle();
 a.startTimer(12);await settle();assert.ok(calls.includes('schedule'),'scheduled when the rest starts');
 doc.visibilityState='hidden';calls.length=0;for(let i=0;i<500;i++){now+=250;a.tick();if(i%50===0)await settle()}await settle();
 assert.deepEqual(calls.filter(c=>c==='cancel'),[],'not cancelled in the background');
 doc.visibilityState='visible';a.tick();await settle();assert.ok(calls.includes('cancel'),'cleared on return');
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
test('switching days can be undone step by step, and the current day is left alone',()=>{
 const a=planned(),before=a.plan();a.tap('day',{i:0});assert.equal(a.plan(),before);
 a.tap('day',{i:1});a.tap('day',{i:2});a.tap('undo');assert.equal(a.get().plan.day,1);a.tap('undo');assert.equal(a.plan(),before);
});
test('starting or editing the new workout ends Undo',()=>{
 for(const[k,d]of[['start'],['rm',{i:0}],['down',{i:0}],['up',{i:1}]]){const a=planned();a.tap('gen');a.tap('regen');assert.ok(a.get().plan.undo.length);a.tap(k,d);assert.equal(a.get().plan.undo,undefined,k)}
});
test('Undo history stays small',()=>{
 const a=planned();for(let n=0;n<30;n++)a.tap('regen');assert.equal(a.get().plan.undo.length,10);assert.ok(a.get().plan.undo.every(p=>!p.undo));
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
