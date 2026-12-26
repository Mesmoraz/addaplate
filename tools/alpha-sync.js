/* ---------- storage: local cache + private account sync (alpha only) ---------- */
let col=null,sent={},pushT=null,chain=Promise.resolve();
// Key order can differ after a round trip, so compare with sorted keys.
const stable=v=>Array.isArray(v)?'['+v.map(x=>stable(x===undefined?null:x)).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}':JSON.stringify(v);
function syncDocs(){
 const o={profile:{v:1,settings:S.settings,split:S.split,splitIdx:S.splitIdx,exOpts:S.exOpts,custom:S.custom,plan:S.plan,ended:S.ended}};
 for(const w of S.workouts)o['w-'+w.id]=w;
 for(const a of S.acts)o['a-'+a.id]=a;
 for(const[d,v]of Object.entries(S.walk)){const k='walk-'+d.slice(0,4);(o[k]=o[k]||{days:{}}).days[d]=v}
 return o;
}
// Stamps the workout when it changes, so sync can tell which copy is newer.
let planKey=null;
const keyOf=p=>p?stable({...p,at:0}):'';
function saveLocal(){
 if(S.plan){const k=keyOf(S.plan);if(k!==planKey){planKey=k;S.plan.at=Date.now()}}
 try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
 if(col){clearTimeout(pushT);pushT=setTimeout(push,700)}
}
// Sends only what changed, and deletes only documents this device has already seen.
function push(){
 clearTimeout(pushT);if(!col)return chain;
 return chain=chain.then(async()=>{
  const docs=syncDocs();
  for(const[id,d]of Object.entries(docs)){const s=stable(d);if(s!==sent[id]){await col.doc(id).set(JSON.parse(s));sent[id]=s}}
  for(const id of Object.keys(sent))if(!(id in docs)){await col.doc(id).delete();delete sent[id]}
  setSync('Synced');
 }).catch(e=>{const full=e&&e.code==='quota_exceeded';setSync(full?'Storage full':'Not synced');if(full)toast('Cloud storage is full. Export a backup in Settings.')});
}
// Wait for the account's copy before ending a workout, and once synced, let only the device being used end it,
// so a page left open elsewhere cannot save an old version over the real one.
let loaded=false;
const mayEnd=opening=>loaded&&(opening||!col||touched);
const save=saveLocal,putW=saveLocal,delW=saveLocal,putA=saveLocal,delA=saveLocal,putWalk=saveLocal;
const walkYears=()=>[...new Set(Object.keys(S.walk).map(k=>k.slice(0,4)))];
function setSync(t){$('#sync').textContent=t}
async function initDb(){
 planKey=keyOf(S.plan);
 try{
  const c=window.claude;if(!c||!c.use)return;
  const d=await c.use('db'),u=await c.use('user'),id=u&&await u.id();
  if(!d||!id)return;
  const cc=d.collection('data/users/'+id);
  setSync('Syncing…');
  const snap=await Promise.race([cc.get(),new Promise((_,r)=>setTimeout(()=>r({code:'timeout'}),10000))]);
  const remote={};snap.docs.forEach(x=>{remote[x.id]=JSON.parse(JSON.stringify(x.data()))}); // data() is read-only, so work on a copy
  if(remote.profile){
   const pick=p=>Object.keys(remote).filter(k=>k.startsWith(p)).map(k=>remote[k]);
   const rw=pick('w-'),ra=pick('a-'),walk=Object.assign({},S.walk,...pick('walk-').map(x=>(x||{}).days||{}));
   const merged=normalize(Object.assign({},remote.profile,{custom:Object.assign({},S.custom,remote.profile.custom),walk,
    workouts:rw.concat(S.workouts.filter(w=>!rw.some(r=>r.id===w.id))),acts:ra.concat(S.acts.filter(a=>!ra.some(r=>r.id===a.id)))}));
   // keep a workout in progress on this device
   if(S.plan&&S.plan.started&&(!(merged.plan&&merged.plan.started)||(S.plan.at||0)>(merged.plan.at||0)))merged.plan=S.plan;
   S=merged;planKey=keyOf(S.plan);
  }else if(snap.metadata&&snap.metadata.fromCache){setSync('Saved on this device');return}
  if(!S.plan)S.plan=generate(S.splitIdx);else if(!S.plan.started&&S.plan.fv!==2)regenIfIdle();
  // Documents the app could not read are left out here, so they are never deleted.
  const docs=syncDocs();sent={};for(const k of Object.keys(docs))if(k in remote){const r=Object.assign({},remote[k]);if(k==='profile')delete r.updated;sent[k]=stable(r)}
  col=cc;setSync('Synced');saveLocal();render();
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push()});
  window.addEventListener('online',push);
 }catch(e){setSync('Saved on this device')}
 finally{loaded=true;checkIdle(true)}
}

