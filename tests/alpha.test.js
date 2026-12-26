const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const {build}=require('../tools/build-alpha.js');
const html=build(),js=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
const copy=x=>JSON.parse(JSON.stringify(x));
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x}; // the account hands back read-only data
// Opens the alpha against a pretend Claude account.
async function open(remote,local){
 const el=()=>({innerHTML:'',textContent:'',value:'',style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},focus(){},click(){},after(){},before(){}});
 const els={},store=local?{'overload.v1':JSON.stringify(local)}:{},out={},log=[];
 const db={collection:()=>({get:async()=>({docs:Object.entries(remote).map(([id,d])=>({id,exists:true,data:()=>freeze(copy(d))})),metadata:{fromCache:false}}),
  doc:id=>({set:async d=>{log.push('set '+id);remote[id]=copy(d)},delete:async()=>{log.push('del '+id);delete remote[id]}})})};
 const ctx={out,console,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,claude:{use:async n=>n==='db'?db:n==='user'?{id:async()=>'me'}:null},
  document:{querySelector:s=>els[s]||(els[s]=el()),querySelectorAll:()=>[],addEventListener(){},body:el()},navigator:{userAgent:'t',language:'en-US'},location:{},matchMedia:()=>({matches:false}),
  getComputedStyle:()=>({getPropertyValue:()=>''}),ResizeObserver:class{observe(){}disconnect(){}},localStorage:{getItem:k=>store[k]??null,setItem(k,v){store[k]=v},removeItem(){}}};
 ctx.window=Object.assign(ctx,{scrollY:0,scrollTo(){},addEventListener(){}});
 const src=js.trim().replace(/\ninitDb\(\);\n\}$/,'\nObject.assign(out,{initDb,push,saveLocal,get:()=>S});}');assert.notEqual(src,js.trim());
 vm.runInNewContext(src,ctx);await out.initDb();await out.push();
 return Object.assign(out,{log,remote,sync:()=>els['#sync'].textContent});
}
const w=n=>({unit:'lb',ts:1e12+n*1e8,dayName:'Upper A',id:'w'+n,date:'2026-12-0'+n,dur:40,goal:'hypertrophy',items:[{sets:[{r:8,w:100}],ex:'bb_bench',lo:6,hi:10}]});
const account=()=>({profile:{v:1,updated:5,settings:{goal:'hypertrophy',days:4,unit:'lb'},split:[{id:'a',name:'Upper A',muscles:['chest','back']}],splitIdx:0,exOpts:{},plan:null},
 'w-w1':w(1),'w-w2':w(2),'a-x':{id:'x',date:'2026-12-03',ts:1e12,type:'hot_yoga',min:60,note:'',label:''},'walk-2026':{days:{'2026-12-02':{min:30,steps:4000,km:2,src:'fit'}}},'w-odd':{id:'odd'}});

test('existing account data loads and history is not rewritten',async()=>{
 const a=await open(account());
 assert.equal(a.get().workouts.length,2);assert.equal(a.get().acts.length,1);assert.equal(a.get().walk['2026-12-02'].steps,4000);
 assert.deepEqual(a.log,['set profile']);assert.ok(a.remote['w-odd'],'unreadable data must be kept');assert.equal(a.sync(),'Synced');
 a.log.length=0;await a.push();assert.deepEqual(a.log,[]);
});
test('only changes are sent, and deletes go through',async()=>{
 const a=await open(account());a.log.length=0;
 a.get().workouts=a.get().workouts.filter(x=>x.id!=='w1');a.get().workouts.unshift(w(4));await a.push();
 assert.deepEqual(a.log.sort(),['del w-w1','set w-w4']);
});
test('workouts and an active session saved only on the phone are kept',async()=>{
 const plan={id:'p',day:0,dayName:'Upper A',muscles:['chest'],started:123,items:[]};
 const a=await open(account(),{settings:{},workouts:[w(5)],plan});
 assert.equal(a.get().workouts.length,3);assert.ok(a.remote['w-w5']);assert.equal(a.get().plan.started,123);
});
const stale=()=>({id:'w1',day:0,dayName:'Upper A',muscles:['chest'],fv:2,started:1e12,last:1e12+6e5,items:[{ex:'bb_bench',lo:6,hi:10,rest:90,sets:[{w:50,r:5,done:true,at:1e12+6e5}]}]});
test('a stale session here never overwrites the finished workout in the account',async()=>{
 const a=await open(account(),{settings:{},workouts:[],plan:stale()});
 assert.equal(a.get().workouts.filter(x=>x.id==='w1').length,1);assert.equal(a.remote['w-w1'].items[0].sets[0].w,100);assert.ok(!a.get().plan.started);
});
test('a forgotten session in the account is saved on open',async()=>{
 const r=account();r.profile.plan={...stale(),id:'new'};const a=await open(r);await a.push();
 assert.equal(a.remote['w-new'].dur,10);assert.ok(a.remote.profile.ended);assert.ok(!a.remote.profile.plan.started);
});
test('data from the account can be edited',async()=>{
 const a=await open(account());a.get().workouts[0].dur=55;assert.equal(a.get().workouts[0].dur,55);
});
test('the newer copy of a workout in progress wins',async()=>{
 const t=Date.now(),mk=(at,r)=>({...stale(),id:'n',started:t,last:t,at,items:[{...stale().items[0],sets:[{w:50,r,done:true,at:t}]}]});
 for(const[here,there,want]of[[t,t-9e4,7],[t-9e4,t,3]]){
  const r=account();r.profile.plan=mk(there,3);
  const a=await open(r,{settings:{},workouts:[],plan:mk(here,7)});assert.equal(a.get().plan.items[0].sets[0].r,want);
 }
});
test('a replaced workout can still be undone after the account syncs',async()=>{
 const plan=(id,x)=>({id,day:0,dayName:'Upper A',muscles:['chest'],focus:[],fv:2,started:0,items:[{ex:'bb_bench',lo:6,hi:10,rest:90,mine:true,sets:[{tw:null,tr:6,w:null,r:6,done:false}]}],...x});
 const acc=account();acc.profile.plan=plan('new',{undo:[plan('old')]});
 const a=await open(acc);assert.equal(a.get().plan.undo[0].id,'old');assert.equal(a.get().plan.undo[0].items[0].mine,true);assert.equal(a.sync(),'Synced');
});
