{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)};
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fmtD=s=>{const d=pd(s);return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`};
const num=v=>{const n=parseFloat(String(v??'').trim().replace(/^(-?\d*),(\d{1,2})$/,'$1.$2'));return isFinite(n)?n:null};
const numW=v=>num(String(v).trim().replace(/^(\d),(\d{3})$/,'$1$2')); // typed weight: 62,5 is 62.5 and 1,000 is 1000
const fmtW=w=>w==null?'':(Math.round(w*10)/10).toString();

const EQ=[['barbell','Barbell'],['rack','Squat rack'],['bench','Bench'],['dumbbell','Dumbbells'],['cable','Cable station'],['machine','Machines'],['smith','Smith machine'],['ezbar','EZ bar'],['kettlebell','Kettlebells'],['pullup','Pull-up bar'],['dip','Dip station'],['abwheel','Ab wheel']];
const EQP={full:EQ.map(e=>e[0]),home:['dumbbell','bench','pullup','kettlebell','abwheel'],bw:['pullup']};
const MUS={chest:'Chest',back:'Back',shoulders:'Shoulders',biceps:'Biceps',triceps:'Triceps',quads:'Quads',hamstrings:'Hamstrings',glutes:'Glutes',calves:'Calves',abs:'Abs'};
const BIG=['chest','back','quads','hamstrings','shoulders','glutes'];
const LIB=`bb_bench|Barbell bench press|chest|triceps,shoulders|barbell,bench|c
inc_bb_bench|Incline barbell press|chest|shoulders,triceps|barbell,bench|c
db_bench|Dumbbell bench press|chest|triceps,shoulders|dumbbell,bench|c
inc_db|Incline dumbbell press|chest|shoulders,triceps|dumbbell,bench|c
m_chest|Machine chest press|chest|triceps|machine|c
smith_inc|Smith incline press|chest|shoulders,triceps|smith,bench|c
dips|Dips|chest|triceps,shoulders|dip|c|bw
pushup|Push-up|chest|triceps,shoulders||c|bw
cable_fly|Cable fly|chest||cable|i
db_fly|Dumbbell fly|chest||dumbbell,bench|i
pec_deck|Pec deck|chest||machine|i
deadlift|Deadlift|back|hamstrings,glutes|barbell|c
bb_row|Barbell row|back|biceps|barbell|c
tbar|T-bar row|back|biceps|barbell|c
pullup|Pull-up|back|biceps|pullup|c|bw
chinup|Chin-up|back|biceps|pullup|c|bw
pulldown|Lat pulldown|back|biceps|cable|c
cable_row|Seated cable row|back|biceps|cable|c
db_row|One-arm dumbbell row|back|biceps|dumbbell,bench|c
m_row|Chest-supported machine row|back|biceps|machine|c
kb_row|Kettlebell row|back|biceps|kettlebell|c
sa_pulldown|Straight-arm pulldown|back||cable|i
ohp|Overhead press|shoulders|triceps|barbell|c
db_ohp|Seated dumbbell press|shoulders|triceps|dumbbell,bench|c
m_ohp|Machine shoulder press|shoulders|triceps|machine|c
arnold|Arnold press|shoulders|triceps|dumbbell|c
pike|Pike push-up|shoulders|triceps||c|bw
lat_raise|Lateral raise|shoulders||dumbbell|i
c_lat_raise|Cable lateral raise|shoulders||cable|i
face_pull|Face pull|shoulders|back|cable|i
rear_fly|Rear delt fly|shoulders|back|dumbbell|i
rev_pec|Reverse pec deck|shoulders|back|machine|i
bb_curl|Barbell curl|biceps||barbell|i
db_curl|Dumbbell curl|biceps||dumbbell|i
hammer|Hammer curl|biceps||dumbbell|i
cable_curl|Cable curl|biceps||cable|i
preacher|EZ-bar preacher curl|biceps||ezbar,bench|i
inc_curl|Incline dumbbell curl|biceps||dumbbell,bench|i
pushdown|Triceps pushdown|triceps||cable|i
oh_cable|Overhead cable extension|triceps||cable|i
skull|Skull crusher|triceps||ezbar,bench|i
cgbp|Close-grip bench press|triceps|chest|barbell,bench|c
db_oh_ext|Dumbbell overhead extension|triceps||dumbbell|i
bench_dip|Bench dip|triceps||bench|i|bw
diamond|Diamond push-up|triceps|chest||i|bw
squat|Back squat|quads|glutes,hamstrings|barbell,rack|c
front_squat|Front squat|quads|glutes|barbell,rack|c
leg_press|Leg press|quads|glutes|machine|c
hack|Hack squat|quads|glutes|machine|c
smith_squat|Smith machine squat|quads|glutes|smith|c
goblet|Goblet squat|quads|glutes|dumbbell|c
bss|Bulgarian split squat|quads|glutes|dumbbell,bench|c
lunge|Walking lunge|quads|glutes|dumbbell|c
bw_squat|Bodyweight squat|quads|glutes||c|bw
leg_ext|Leg extension|quads||machine|i
rdl|Romanian deadlift|hamstrings|glutes,back|barbell|c
db_rdl|Dumbbell Romanian deadlift|hamstrings|glutes|dumbbell|c
good_morning|Good morning|hamstrings|glutes,back|barbell,rack|c
kb_swing|Kettlebell swing|hamstrings|glutes|kettlebell|c
lying_curl|Lying leg curl|hamstrings||machine|i
seated_curl|Seated leg curl|hamstrings||machine|i
sl_rdl|Single-leg Romanian deadlift|hamstrings|glutes||i|bw
hip_thrust|Barbell hip thrust|glutes|hamstrings|barbell,bench|c
smith_thrust|Smith hip thrust|glutes|hamstrings|smith,bench|c
glute_bridge|Glute bridge|glutes|hamstrings||i|bw
kickback|Cable glute kickback|glutes||cable|i
abductor|Hip abduction machine|glutes||machine|i
calf_stand|Standing calf raise|calves||machine|i
calf_seat|Seated calf raise|calves||machine|i
db_calf|Dumbbell calf raise|calves||dumbbell|i
calf_bw|Single-leg calf raise|calves|||i|bw
cable_crunch|Cable crunch|abs||cable|i
hlr|Hanging leg raise|abs||pullup|i|bw
ab_wheel|Ab wheel rollout|abs||abwheel|i|bw
decline_crunch|Decline crunch|abs||bench|i|bw
dead_bug|Dead bug|abs|||i|bw
db_lunge|Dumbbell lunge|quads|glutes|dumbbell|c
seated_lat|Seated lateral raise|shoulders||dumbbell,bench|i
legpress_calf|Leg press calf raise|calves||machine|i
cable_shrug|Cable shrug|back||cable|i
bb_lunge|Barbell lunge|quads|glutes|barbell|c
cg_pulldown|Close-grip lat pulldown|back|biceps|cable|c
ng_pulldown|Neutral-grip lat pulldown|back|biceps|cable|c
uh_pulldown|Underhand lat pulldown|back|biceps|cable|c
m_pulldown|Machine pulldown|back|biceps|machine|c
db_pullover|Dumbbell pullover|back|chest|dumbbell,bench|i
mid_fly|Mid-cable fly|chest||cable|i
low_fly|Low-to-high cable fly|chest||cable|i
seated_cable_fly|Seated cable fly|chest||cable|i|r
inc_db_fly|Incline dumbbell fly|chest||dumbbell,bench|i
sa_db_ext|One-arm dumbbell overhead extension|triceps||dumbbell|i
pull_through|Cable pull-through|glutes|hamstrings|cable|c
bb_upright|Barbell upright row|shoulders|back|barbell|c
cable_upright|Cable upright row|shoulders|back|cable|c
db_upright|Dumbbell upright row|shoulders|back|dumbbell|c
tri_dips|Triceps dips|triceps|chest|dip|c|bw
asst_dip|Assisted dip|chest|triceps|machine|c|bw
sa_preacher|One-arm preacher curl|biceps||dumbbell,bench|i
smith_split|Smith split squat|quads|glutes|smith|c
smith_bss|Smith Bulgarian split squat|quads|glutes|smith,bench|c
adductor|Hip adduction machine|glutes||machine|i
db_stepup|Dumbbell step-up|quads|glutes|dumbbell,bench|c
cable_stepup|Cable step-up|quads|glutes|cable,bench|c|r
cable_abd|Cable hip abduction|glutes||cable|i
band_abd|Banded hip abduction|glutes|||i|bw,r
clamshell|Clamshell|glutes|||i|bw,r
cossack|Cossack squat|quads|glutes||c|bw
smith_calf|Smith calf raise|calves||smith|i
kb_calf|Kettlebell calf raise|calves||kettlebell|i
bb_calf|Barbell calf raise|calves||barbell,rack|i
plate_calf|Incline calf raise machine|calves||machine|i|r
uh_row|Underhand barbell row|back|biceps|barbell|c
db_bent_row|Bent-over dumbbell row|back|biceps|dumbbell|c
wide_cable_row|Wide-grip cable row|back|shoulders|cable|c
sa_cable_row|One-arm cable row|back|biceps|cable|c
smith_row|Smith machine row|back|biceps|smith|c
m_high_row|One-arm machine high row|back|biceps|machine|c
sa_pulldown_x|One-arm cable pulldown|back||cable|i
wrist_curl|Dumbbell wrist curl|biceps||dumbbell|i|r
rev_curl|Reverse dumbbell curl|biceps||dumbbell|i|r
db_hip_thrust|Dumbbell hip thrust|glutes|hamstrings|dumbbell,bench|c
sl_hip_thrust|Single-leg hip thrust|glutes|hamstrings|dumbbell,bench|i
asst_pullup|Assisted wide-grip pull-up|back|biceps|machine|c|bw
asst_ng_pullup|Assisted neutral-grip pull-up|back|biceps|machine|c|bw
db_shrug|Dumbbell shrug|back||dumbbell|i
bb_shrug|Barbell shrug|back||barbell|i
smith_shrug|Smith shrug|back||smith|i|r
oh_bb_lunge|Overhead barbell lunge|quads|shoulders,glutes|barbell|c|r
oh_db_lunge|Overhead dumbbell lunge|quads|shoulders,glutes|dumbbell|c|r
sl_legpress|Single-leg leg press|quads|glutes|machine|c
ez_curl|EZ-bar curl|biceps||ezbar|i
inc_hammer|Incline hammer curl|biceps||dumbbell,bench|i
conc_curl|Concentration curl|biceps||dumbbell,bench|i
spider_curl|Spider curl|biceps||dumbbell,bench|i
cable_hammer|Cable hammer curl|biceps||cable|i
cross_curl|One-arm cable cross curl|biceps||cable|i|r
high_cable_curl|High cable curl|biceps||cable|i|r
potty_curl|Cable potty curl|biceps||cable|i|r
smith_kickback|Smith single-leg kickback|glutes||smith|i|r
sldl|Stiff-leg deadlift|hamstrings|glutes,back|barbell|c
kb_rdl|Kettlebell Romanian deadlift|hamstrings|glutes|kettlebell|c
smith_rdl|Smith Romanian deadlift|hamstrings|glutes|smith|c
smith_gm|Smith good morning|hamstrings|glutes|smith|c|r
kb_press|Kettlebell overhead press|shoulders|triceps|kettlebell|c
bottoms_up|Bottoms-up kettlebell press|shoulders||kettlebell|c|r
stand_db_ohp|Standing dumbbell press|shoulders|triceps|dumbbell|c
seated_ohp|Seated barbell press|shoulders|triceps|barbell,bench|c
smith_ohp|Smith shoulder press|shoulders|triceps|smith,bench|c
landmine_press|One-arm landmine press|shoulders|chest|barbell|c
bosu_press|Single-leg one-arm dumbbell press|shoulders||dumbbell|c|r
curl_press|Curl to press|shoulders|biceps|dumbbell|c|r
m_lat_raise|Machine lateral raise|shoulders||machine|i
lean_lat|Leaning lateral raise|shoulders||dumbbell|i|r
bb_cable_lat|Behind-back cable lateral raise|shoulders||cable|i|r
cable_rear_fly|Cable rear delt fly|shoulders|back|cable|i
rev_pushdown|One-arm reverse-grip pushdown|triceps||cable|i
sa_pushdown|One-arm cable pushdown|triceps||cable|i
db_thruster|Dumbbell thruster|quads|shoulders|dumbbell|c|r
sa_oh_squat|One-arm overhead dumbbell squat|quads|shoulders|dumbbell|c|r
sumo_squat|Sumo squat|quads|glutes|dumbbell|c
db_split_squat|Dumbbell split squat|quads|glutes|dumbbell|c
bb_split_squat|Barbell split squat|quads|glutes|barbell|c|r
plate_leg_ext|Plate-loaded leg extension|quads||machine|i|r
floor_press|Dumbbell floor press|chest|triceps|dumbbell|c
sa_cable_press|One-arm cable chest press|chest|triceps|cable|c|r
cable_bench|Cable chest press|chest|triceps|cable|c|r
crunch|Crunch|abs|||i|bw
leg_raise|Lying leg raise|abs|||i|bw
woodchop|Cable woodchop|abs||cable|i`;
const EX={};
LIB.split('\n').forEach(l=>{const[id,name,m,sec,eq,t,fl]=l.split('|');const f=(fl||'').split(',');EX[id]={id,name,m,sec:sec?sec.split(','):[],eq:eq?eq.split(','):[],c:t==='c',bw:f.includes('bw'),rare:f.includes('r')}});
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const CSV_EX={};
`press banca inclinado con mancuernas|inc_db
jalon a la cara en polea|face_pull
sentadilla goblet con mancuerna|goblet
sentadilla goblet|goblet
vuelo lateral con mancuerna|lat_raise
press banca|bb_bench
remo con barra|bb_row
peso muerto rumano con mancuerna|db_rdl
cruce en polea|cable_fly
estocada con mancuernas|db_lunge
prensa de piernas|leg_press
press de pierna en maquina|leg_press
press arnold|arnold
vuelo lateral en polea|c_lat_raise
sentadilla bulgara con mancuernas|bss
sentadilla bulgara con una mancuerna (gluteos)|bss
vuelo lateral sentado|seated_lat
elevacion de piernas colgado|hlr
elevacion de talon en prensa|legpress_calf
press pecho en maquina|m_chest
encogimiento de hombro en polea|cable_shrug
press banca con mancuernas|db_bench
extension de triceps con mancuerna|db_oh_ext
press de hombro con mancuerna|db_ohp
estocadas con barra|bb_lunge
jalon al pecho agarre cerrado|cg_pulldown
pullover con mancuerna|db_pullover
apertura en maquina|pec_deck
abduccion de cadera en maquina|abductor
extension de piernas|leg_ext
sentadilla en maquina smith|smith_squat
remo con mancuerna|db_row
apertura en polea media|mid_fly
apertura con mancuernas|db_fly
apertura con mancuernas en inclinado|inc_db_fly
apertura inclinada|inc_db_fly
curl de biceps con mancuerna|db_curl
extension de triceps con mancuerna a un brazo|sa_db_ext
curl de isquiotibiales acostado|lying_curl
pull through en polea baja|pull_through
remo al cuello con barra|bb_upright
jalon al pecho|pulldown
fondos de triceps|tri_dips
press banca inclinado|inc_bb_bench
curl predicador a un brazo|sa_preacher
sentadilla split en maquina smith|smith_split
aduccion de cadera en maquina|adductor
jalon al pecho con agarre neutro|ng_pulldown
step up con mancuerna|db_stepup
abduccion de cadera en polea|cable_abd
estocada caminando con mancuernas|lunge
fondo asistido|asst_dip
dominadas|pullup
extension de triceps con cuerda en polea alta|pushdown
extension de triceps en polea alta|pushdown
sentadilla cosaca|cossack
sentadilla cosaca con mancuerna|cossack
elevacion de talones en maquina smith|smith_calf
clamshells|clamshell
remo con barra agarre supino|uh_row
curl de antebrazo con mancuerna en supinacion|wrist_curl
elevacion de cadera con mancuerna|db_hip_thrust
fondo de pecho|dips
remo en polea|cable_row
sentadilla con barra|squat
flexion de brazos|pushup
extension de gemelos en maquina|calf_stand
dominadas asistidas con agarre neutro|asst_ng_pullup
apertura con polea baja|low_fly
pullover en polea alta con cuerda|sa_pulldown
encogimiento de hombros con mancuerna|db_shrug
encogimiento de hombros inclinado con mancuernas|db_shrug
peso muerto|deadlift
estocadas con barra encima de la cabeza|oh_bb_lunge
prensa a una pierna|sl_legpress
sentadilla hack|hack
press de hombro en maquina|m_ohp
elevacion de talones con pesa rusa|kb_calf
peso muerto rumano con barra|rdl
estocada con mancuerna encima de la cabeza|oh_db_lunge
estocada con mancuerna encima de la cabeza a un brazo|oh_db_lunge
curl barra z|ez_curl
patada inversa a una pierna en maquina smith|smith_kickback
elevacion de talon con una pierna|calf_bw
elevacion de talones|calf_bw
curl martillo inclinado|inc_hammer
peso muerto con piernas rigidas|sldl
puente de gluteo con mancuerna|glute_bridge
curl de biceps en polea|cable_curl
buenos dias|good_morning
dominada agarre supino|chinup
remo inclinado con mancuerna|db_bent_row
patada de gluteo en polea|kickback
press militar con kettlebell|kb_press
vuelo posterior sentado|rear_fly
press de hombros con mancuernas de pie|stand_db_ohp
extension de triceps a un brazo con agarre supino en polea|rev_pushdown
cruce en polea espalda|cable_rear_fly
curl martillo en polea baja|cable_hammer
curl en polea cruzado a un brazo|cross_curl
elevacion de talones sentado con discos|calf_seat
jalon al pecho agarre supino|uh_pulldown
remo en polea con agarre prono|wide_cable_row
remo en polea baja a un brazo|sa_cable_row
remo a un brazo en polea|sa_cable_row
curl de biceps inclinado|inc_curl
extension de triceps en polea a un brazo|sa_pushdown
empuje de cadera a una pierna con mancuerna|sl_hip_thrust
jalon cruzado en polea a un brazo|sa_pulldown_x
remo al menton en polea|cable_upright
curl de biceps con press de hombro|curl_press
elevacion de talon inclinada en maquina de discos|plate_calf
peso muerto rumano con pesa rusa|kb_rdl
vuelo lateral en maquina|m_lat_raise
elevacion de talones con barra|bb_calf
apertura en cable sentado|seated_cable_fly
sentadilla a press de hombro con mancuerna|db_thruster
remo en maquina smith|smith_row
press de pecho en polea a un brazo|sa_cable_press
curl de biceps con barra|bb_curl
sentadilla sumo con mancuerna|sumo_squat
sentadilla sumo con pesa rusa|sumo_squat
swing de pesa rusa|kb_swing
press militar con barra|ohp
crunches|crunch
sentadilla frontal|front_squat
curl de biceps concentrado|conc_curl
sentadilla split con mancuerna|db_split_squat
abduccion sentado con banda|band_abd
vuelo lateral inclinado|lean_lat
encogimiento de hombros en maquina smith|smith_shrug
encogimiento de hombros con barra|bb_shrug
curl de biceps con cable alto|high_cable_curl
sentadilla con mancuerna encima de la cabeza a un brazo|sa_oh_squat
sentadilla bulgara en maquina smith|smith_bss
press militar con barra sentado|seated_ohp
buenos dias en maquina smith|smith_gm
press landmine a un brazo|landmine_press
remo al menton con mancuernas|db_upright
dominada asistida agarre amplio|asst_pullup
remo con pesa rusa|kb_row
remo alto a un brazo en maquina con discos|m_high_row
extension de piernas con discos|plate_leg_ext
extension de triceps sobre la cabeza con cuerda en polea|oh_cable
extension de triceps tras nuca en polea|oh_cable
curl de biceps arana|spider_curl
press de pecho en el suelo|floor_press
press de hombros en maquina smith|smith_ohp
peso muerto rumano en maquina smith|smith_rdl
elevacion lateral en polea por detras|bb_cable_lat
jalon al pecho en maquina de discos|m_pulldown
sit up declinado|decline_crunch
single leg bosu ball single arm military press with dumbbell|bosu_press
potty curls en polea|potty_curl
press de kettlebell en posicion invertida|bottoms_up
step up con cable|cable_stepup
lenador en polea alta (de arriba abajo)|woodchop
press de banca en polea|cable_bench
curl inverso con mancuerna|rev_curl
sentadilla split con barra|bb_split_squat
elevacion de piernas|leg_raise`.split('\n').forEach(l=>{const[k,v]=l.split('|');CSV_EX[k]=v});
Object.values(EX).forEach(e=>{CSV_EX[norm(e.name)]=e.id});
const GDAY={'empuje':'Push','jalon':'Pull','tren inferior + core':'Lower + Core','tren superior':'Upper','tren inferior':'Lower'};
const GSKIP=new Set(['circulos con los brazos']);
function addCustom(id,c){EX[id]={id,name:c.name,m:c.m in MUS?c.m:null,sec:[],eq:[],c:false,bw:false,custom:true}}
const STAPLE=new Set('bb_bench db_bench inc_db m_chest cable_fly pullup pulldown cable_row bb_row db_row ohp db_ohp lat_raise face_pull db_curl cable_curl pushdown oh_cable squat leg_press rdl lying_curl hip_thrust calf_stand cable_crunch hlr goblet db_rdl pushup bw_squat'.split(' '));
const exName=id=>EX[id]?EX[id].name:id;

const PRESET={
 strength:{label:'Strength',sC:4,rC:[3,5],sI:3,rI:[6,10],restC:180,restI:90,per:12},
 hypertrophy:{label:'Hypertrophy',sC:3,rC:[6,10],sI:3,rI:[8,12],restC:120,restI:75,per:9},
 fitness:{label:'General fitness',sC:3,rC:[12,15],sI:3,rI:[15,20],restC:75,restI:45,per:8}};
const progFrom=g=>{const p=PRESET[g];return{sC:p.sC,rC:[...p.rC],sI:p.sI,rI:[...p.rI],restC:p.restC,restI:p.restI}};
const UP=['chest','back','shoulders','biceps','triceps'],LO=['quads','hamstrings','glutes','calves','abs'],PU=['chest','shoulders','triceps'],PL=['back','biceps','abs'],LG=['quads','hamstrings','glutes','calves'];
const SPLITS={
 2:[['Full body A',['quads','chest','back','shoulders','hamstrings','abs']],['Full body B',['hamstrings','back','chest','shoulders','quads','biceps','triceps']]],
 3:[['Full body A',['quads','chest','back','shoulders','triceps','abs']],['Full body B',['hamstrings','back','chest','shoulders','biceps','calves']],['Full body C',['quads','glutes','back','chest','shoulders','biceps','triceps']]],
 4:[['Upper A',UP],['Lower A',LO],['Upper B',UP],['Lower B',LO]],
 5:[['Push',PU],['Pull',PL],['Legs',LG],['Upper',UP],['Lower',LO]],
 6:[['Push A',PU],['Pull A',PL],['Legs A',LG],['Push B',PU],['Pull B',PL],['Legs B',LG]]};
// what each default day emphasises, so A and B days of the same type train differently
const FOCUS={'Full body A':['quads','chest'],'Full body B':['hamstrings','back'],'Full body C':['glutes','shoulders'],'Upper A':['chest','shoulders','triceps'],'Upper B':['back','biceps'],'Lower A':['quads'],'Lower B':['glutes','hamstrings'],'Push A':['chest'],'Push B':['shoulders'],'Pull A':['back'],'Pull B':['biceps'],'Legs A':['quads'],'Legs B':['glutes','hamstrings']};
const defSplit=n=>(SPLITS[n]||SPLITS[4]).map(([name,m])=>({id:nid(),name,muscles:[...m],focus:[...(FOCUS[name]||[])]}));
const defUnit=()=>{const r=/-([A-Z]{2}|\d{3})\b/.exec(navigator.language||'');return r&&r[1]!=='US'?'kg':'lb'};
const fresh=()=>({v:1,settings:{ready:false,goal:'hypertrophy',days:4,minutes:60,unit:defUnit(),exCount:0,equip:[...EQP.full],prog:progFrom('hypertrophy')},split:defSplit(4),splitIdx:0,exOpts:{},custom:{},plan:null,workouts:[],acts:[],walk:{}});

let S=fresh(),tab='today',open={},modal=null,progEx=null,confirmKey=null;
const LS='addaplate.v1';
{let raw=null;try{raw=localStorage.getItem(LS);if(raw)S=normalize(JSON.parse(raw))}catch(e){if(raw)try{localStorage.setItem(LS+'.damaged',raw)}catch(_){}}}

function normalize(o){
 const f=fresh();
 if(!o||typeof o!=='object')return f;
 const s=Object.assign({},f.settings,o.settings||{});
 s.prog=Object.assign(progFrom(s.goal in PRESET?s.goal:'hypertrophy'),(o.settings||{}).prog||{});
 if(!(s.goal in PRESET))s.goal='hypertrophy';
 if(!Array.isArray(s.equip))s.equip=[...EQP.full];
 const split=Array.isArray(o.split)&&o.split.length?o.split.map(d=>({id:d.id||nid(),name:String(d.name||'Day'),muscles:(d.muscles||[]).filter(m=>m in MUS),focus:Array.isArray(d.focus)&&!(d.name==='Upper A'&&d.focus+''==='chest,shoulders')?d.focus.filter(m=>m in MUS):[...(FOCUS[String(d.name||'')]||[])]})):f.split;
 const ws=Array.isArray(o.workouts)?o.workouts.filter(w=>w&&w.id&&Array.isArray(w.items)):[];
 ws.sort((a,b)=>b.ts-a.ts);
 const custom=o.custom&&typeof o.custom==='object'?o.custom:{};Object.entries(custom).forEach(([id,c])=>{if(!EX[id]||EX[id].custom)addCustom(id,c)});
 const acts=Array.isArray(o.acts)?o.acts.filter(a=>a&&a.id&&a.date&&+a.min>0):[];acts.sort((a,b)=>b.ts-a.ts);
 const walk={};if(o.walk&&typeof o.walk==='object')for(const[k,v]of Object.entries(o.walk))if(/^\d{4}-\d{2}-\d{2}$/.test(k)&&v&&typeof v==='object')walk[k]={min:+v.min||0,steps:+v.steps||0,km:+v.km||0,src:v.src||'manual'};
 return{v:1,settings:s,custom,acts,walk,split,splitIdx:(+o.splitIdx||0)%split.length,exOpts:o.exOpts&&typeof o.exOpts==='object'?o.exOpts:{},plan:o.plan&&Array.isArray(o.plan.items)?o.plan:null,workouts:ws,...(o.ended&&o.ended.plan&&Array.isArray(o.ended.plan.items)?{ended:o.ended}:{})};
}

/* ---------- storage: this device only ---------- */
let saveFailed=false;
function saveLocal(){
 keepCopy();
 try{localStorage.setItem(LS,JSON.stringify(S));if(saveFailed){saveFailed=false;setSync('Saved on this device')}}
 catch(e){if(!saveFailed){saveFailed=true;setSync('Not saved');toast('Could not save on this device. Export a backup in Settings.')}}
}
const save=saveLocal,putW=saveLocal,delW=saveLocal,putA=saveLocal,delA=saveLocal,putWalk=saveLocal;
const mayEnd=()=>true;
const walkYears=()=>[...new Set(Object.keys(S.walk).map(k=>k.slice(0,4)))];
function setSync(t){$('#sync').textContent=t}

/* ---------- training logic ---------- */
const conv=(w,from,to)=>w==null||from===to?w:(to==='kg'?w/2.20462:w*2.20462);
const e1=(w,r)=>w>0&&r>0?w*(1+Math.min(r,15)/30):0;
const base=()=>S.settings.unit==='kg'?1.25:2.5;
const rnd=w=>Math.round(w/base())*base();
function avail(e){return e.eq.every(q=>S.settings.equip.includes(q))&&!(S.exOpts[e.id]&&S.exOpts[e.id].excl)}
function sessions(id){
 const u=S.settings.unit,out=[];
 for(const w of S.workouts)for(const it of w.items)if(it.ex===id&&it.sets&&it.sets.length)out.push({id:w.id,date:w.date,ts:w.ts,sets:it.sets.map(s=>({w:conv(+s.w||0,w.unit||u,u),r:+s.r||0}))});
 return out.sort((a,b)=>b.ts-a.ts);
}
function step(id){
 const o=S.exOpts[id];if(o&&+o.step>0)return +o.step;
 const e=EX[id],kg=S.settings.unit==='kg';
 const heavy=e&&e.c&&['quads','hamstrings','glutes'].includes(e.m)&&!e.eq.includes('dumbbell')&&!e.eq.includes('kettlebell');
 return kg?(heavy?5:2.5):(heavy?10:5);
}
function target(id){
 const e=EX[id]||{c:false,bw:false},p=S.settings.prog,[lo,hi]=e.c?p.rC:p.rI,h=sessions(id),st=step(id),u=S.settings.unit;
 const b={lo,hi,sets:e.c?p.sC:p.sI,rest:e.c?p.restC:p.restI};
 if(!h.length)return{...b,w:e.bw?0:null,r:lo,note:e.bw?'New · bodyweight':'New · pick a starting weight',tag:'new'};
 const last=h[0].sets,W=Math.max(...last.map(s=>s.w)),top=last.filter(s=>s.w>=W-.01),minR=Math.min(...top.map(s=>s.r));
 if(W<=0){const r=Math.max(lo,minR+1);return{...b,w:0,r,note:`Bodyweight · +1 rep`,tag:'up'}}
 if(top.every(s=>s.r>=hi))return{...b,w:rnd(W+st),r:lo,note:`+${st} ${u} · you hit ${hi} last time`,tag:'up'};
 if(minR>=lo){const r=Math.min(hi,minR+1);return{...b,w:rnd(W),r,note:`Same weight · go for ${r} reps`,tag:'hold'}}
 let miss=0;
 for(const s of h){const sw=Math.max(...s.sets.map(x=>x.w));if(Math.abs(sw-W)<.01&&s.sets.some(x=>x.w>=sw-.01&&x.r<lo))miss++;else break}
 if(miss>=2)return{...b,w:rnd(W*.9),r:lo,note:'Deload −10% · missed twice',tag:'down'};
 return{...b,w:rnd(W),r:lo,note:`Repeat · aim for ${lo}+ reps`,tag:'hold'};
}
function lastHit(){const m={};for(const w of S.workouts)for(const it of w.items){const e=EX[it.ex];if(!e||!it.sets.length)continue;[e.m,...e.sec].forEach(mm=>{if(!m[mm]||w.ts>m[mm])m[mm]=w.ts})}return m}
function mkItem(id){const t=target(id);return{ex:id,lo:t.lo,hi:t.hi,rest:t.rest,note:t.note,tag:t.tag,sets:Array.from({length:t.sets},()=>({tw:t.w,tr:t.r,w:t.w,r:t.r,done:false}))}}
// the broad movement an exercise trains, so one workout doesn't repeat it
const PATS=[['upright',/upright/],['vpull',/pulldown|pull-up|chin-up/],['row',/row/],['fly',/fly|pec deck/],['incline',/incline.*press/],['lateral',/lateral raise/],['rear',/face pull/],['single',/lunge|split squat|step-up/],['squat',/squat|leg press|thruster/],['hinge',/deadlift|good morning|swing|pull-through/],['thrust',/thrust|bridge/],['overhead',/overhead.*extension/],['press',/press|push-up|dip/],['curl',/curl/]];
const pattern=e=>{const n=e.name.toLowerCase(),p=PATS.find(x=>x[1].test(n));return p?p[0]:e.id};
// push-ups, air squats and the like: only worth picking when nothing loadable fits (or it's a favorite)
const basicBw=e=>e.bw&&e.m!=='abs'&&(!e.eq.length||e.id==='bench_dip')&&!(S.exOpts[e.id]&&S.exOpts[e.id].fav);
function exCount(){const p=PRESET[S.settings.goal];return +S.settings.exCount||Math.max(3,Math.min(10,Math.round(S.settings.minutes/p.per)))}
function generate(di,keep=[]){
 const day=S.split[di];if(!day)return null;
 const n=Math.max(exCount(),keep.length&&S.plan?S.plan.items.length:0),lh=lastHit(),rd=m=>lh[m]?(Date.now()-lh[m])/864e5:99;
 const same=S.workouts.find(w=>w.dayName===day.name),recent=S.workouts[0];
 const sameSet=new Set(same?same.items.map(i=>i.ex):[]),recentSet=new Set(recent&&recent!==same?recent.items.map(i=>i.ex):[]);
 const hasH=new Set();S.workouts.forEach(w=>w.items.forEach(i=>hasH.add(i.ex)));
 const mus=day.muscles.filter(m=>m in MUS).sort((a,b)=>(BIG.includes(b)-BIG.includes(a))||(rd(b)-rd(a)));
  const big=mus.filter(m=>BIG.includes(m)),foc=(day.focus||[]).filter(m=>mus.includes(m)),oth=mus.filter(m=>!foc.includes(m));
 // focus muscles fill about two thirds of the slots (up to 3 each); every other muscle then gets one
 const q=foc.length?(()=>{const fq=[];for(let r=0;r<3;r++)foc.forEach(m=>{const bg=BIG.includes(m);if(r===1&&!bg)return;fq.push([m,bg?(r===0?true:r===1?null:false):(r===0?false:null)])});const fN=Math.min(fq.length,Math.max(foc.length,Math.ceil(n*.65)));return[...fq.slice(0,fN),...oth.map(m=>[m,BIG.includes(m)?null:false]),...fq.slice(fN),...oth.map(m=>[m,null])]})():[...mus.map(m=>[m,BIG.includes(m)?true:false]),...big.map(m=>[m,null]),...mus.map(m=>[m,false]),...big.map(m=>[m,null]),...mus.map(m=>[m,null])];
 const chosen=keep.map(k=>k.ex);
 for(const id of chosen){const k=q.findIndex(([m])=>m===EX[id].m);if(k>=0)q.splice(k,1)}
 for(const[m,wantC]of q){
  if(chosen.length>=n)break;
  let c=Object.values(EX).filter(e=>e.m===m&&avail(e)&&!chosen.includes(e.id));
  if(!c.length)continue;
  const loaded=c.filter(e=>!basicBw(e));if(loaded.length)c=loaded;
  const used=new Set(chosen.filter(id=>EX[id].m===m).map(id=>pattern(EX[id])));
  let best=null,bs=-1e9;
  for(const e of c){let s=Math.random()*1.6;if(wantC!==null&&e.c===wantC)s+=2.2;if(sameSet.has(e.id))s+=1.5;if(hasH.has(e.id))s+=.6;if(recentSet.has(e.id))s-=.8;if(S.exOpts[e.id]&&S.exOpts[e.id].fav)s+=1.5;if(STAPLE.has(e.id))s+=1.1;if(e.rare)s-=1.5;if(used.has(pattern(e)))s-=3;if(e.bw&&S.settings.goal==='strength')s-=.6;if(s>bs){bs=s;best=e}}
  chosen.push(best.id);
 }
 const rk=id=>(EX[id].c?0:2)+(foc.includes(EX[id].m)?0:1);chosen.sort((a,b)=>rk(a)-rk(b));
 return{id:nid(),day:di,dayName:day.name,muscles:[...day.muscles],focus:foc,fv:2,items:chosen.map(id=>keep.some(k=>k.ex===id)?{...mkItem(id),mine:true}:mkItem(id)),started:0};
}
// Regenerate swaps in a new plan but remembers the one it replaced, so it can be undone once.
function replacePlan(next){
 const old=S.plan;
 if(old&&next){const{undo,...plan}=old;next.undo=[plan]}
 S.plan=next;
}
// The workout Undo brings back: always for the day being shown.
const undoable=()=>{const p=S.plan,u=p&&p.undo&&p.undo[p.undo.length-1];return u&&u.day===p.day?u:null};
function undoPlan(){
 const prev=undoable();if(!prev)return;
 if(S.split[prev.day])prev.dayName=S.split[prev.day].name;
 S.plan=prev;
}
const mineItems=()=>S.plan.items.filter(it=>it.mine&&EX[it.ex]);
function setProblem(it,s){
 const e=EX[it.ex],max=S.settings.unit==='kg'?1000:2000;
 if((s.w==null||s.w==='')&&!(e&&e.bw))return{f:'w',t:'Enter the weight you used'};
 if(+s.w<0||+s.w>max)return{f:'w',t:`Enter a weight from 0 to ${max} ${S.settings.unit}`};
 if(s.r==null||s.r==='')return{f:'r',t:'Enter your reps'};
 if(+s.r<1||+s.r>200)return{f:'r',t:'Enter reps from 1 to 200'};
 return null;
}
function showProblem(p,i,j){toast(p.t);const el=document.querySelector(`[data-${p.f}="${i}:${j}"]`);if(el){el.focus();el.select()}}
function changeUnit(to){
 const from=S.settings.unit;if(from===to)return;
 S.settings.unit=to;
 for(const o of Object.values(S.exOpts))if(o&&+o.step>0)o.step=Math.round(conv(+o.step,from,to)*10)/10;
 if(S.plan)for(const it of[S.plan,...(S.plan.undo||[])].flatMap(p=>p.items)){
  const t=target(it.ex);it.note=t.note;it.tag=t.tag;
  for(const s of it.sets){if(s.tw!=null)s.tw=rnd(conv(+s.tw,from,to));if(s.w!=null&&s.w!=='')s.w=s.done?conv(+s.w,from,to):rnd(conv(+s.w,from,to))}
 }
}
function regenIfIdle(){if(!S.plan||!S.plan.started){const di=S.plan?Math.min(S.plan.day,S.split.length-1):S.splitIdx%S.split.length;S.plan=generate(Math.max(0,di))}}
function bestE1(id,excludeId){let b=0;for(const s of sessions(id))if(s.id!==excludeId)for(const x of s.sets)b=Math.max(b,e1(x.w,x.r));return b}

/* ---------- store apps (Android and iPhone) ---------- */
const CAP=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()?window.Capacitor:null;
const native=(plugin,method,opt)=>CAP?CAP.nativePromise(plugin,method,opt||{}):Promise.reject(new Error('web'));
const COPY={path:'addaplate.json',directory:'DATA',encoding:'utf8'};
let copyT=null,copyReady=!CAP;
// The phone can clear web storage when space is low, so the store apps also keep the data in a private file.
function keepCopy(now){if(!CAP||!copyReady)return;clearTimeout(copyT);const go=()=>native('Filesystem','writeFile',{...COPY,data:JSON.stringify(S)}).catch(()=>{});if(now)go();else copyT=setTimeout(go,500)}
async function startNative(){
 if(!CAP)return;
 let had=null;try{had=localStorage.getItem(LS)}catch(e){}
 if(!had)try{const f=await native('Filesystem','readFile',COPY);S=normalize(JSON.parse(f.data));if(!S.plan)S.plan=generate(S.splitIdx);render();checkIdle(true)}catch(e){}
 copyReady=true;saveLocal();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')keepCopy(true);else checkExact()});
 CAP.nativeCallback('App','addListener',{eventName:'backButton'},()=>{if(modal)closeModal();else if(tab!=='today'){tab='today';render();window.scrollTo(0,0)}else native('App','minimizeApp')});
 checkExact();
}
// Android only fires alerts on time if the person allows it.
let exactOff=false;
async function checkExact(){if(!CAP||CAP.getPlatform()!=='android')return;try{const r=await native('LocalNotifications','checkExactNotificationSetting'),off=r.exact_alarm!=='granted';if(off!==exactOff){exactOff=off;if(tab==='settings')render()}}catch(e){}}
let alertEnd=0,alertJob=Promise.resolve(),asked=false;
// Keeps one "rest is over" alert in step with the timer, so it reaches a locked phone.
function restAlert(){
 if(!CAP)return;
 let end=T&&!T.rang?T.end:0;if(end&&end-Date.now()<1500&&document.visibilityState==='visible')end=0;
 // In the background the page may keep ticking. Leave the alert alone there; it clears when the app is opened again.
 if(!end&&document.visibilityState==='hidden')return;
 if(end===alertEnd)return;alertEnd=end;
 alertJob=alertJob.then(async()=>{
  await native('LocalNotifications','cancel',{notifications:[{id:1}]});
  if(!end||end!==alertEnd||end<=Date.now())return;
  let p=await native('LocalNotifications','checkPermissions');
  if(p.display!=='granted'&&p.display!=='denied'&&!asked){asked=true;p=await native('LocalNotifications','requestPermissions')}
  if(p.display==='granted'&&end===alertEnd)await native('LocalNotifications','schedule',{notifications:[{id:1,title:'Rest is over',body:'Time for your next set.',channelId:'rest',schedule:{at:new Date(end),allowWhileIdle:true}}]});
 }).catch(()=>{});
}
if(CAP&&CAP.getPlatform()==='android')native('LocalNotifications','createChannel',{id:'rest',name:'Rest timer',importance:4,vibration:true}).catch(()=>{});

/* ---------- forgotten workouts ---------- */
const IDLE=60*6e4; // a workout ends after this long with nothing logged
const LOGS=['check','addset','delset','pick','rm','up','down'];
let touched=false;
function touch(){if(S.plan&&S.plan.started){S.plan.last=Date.now();touched=true}}
// Minutes trained by a given time, leaving out any time away before a resume.
const trained=(p,end)=>Math.max(0,(end-p.started-(p.gaps||[]).reduce((a,[from,to])=>a+(to<=end?to-from:0),0))/6e4);
const loggedItems=(p,ok)=>p.items.map(it=>({ex:it.ex,lo:it.lo,hi:it.hi,sets:it.sets.filter(s=>s.done&&ok(it,s)).map(s=>({w:+s.w||0,r:+s.r||0}))})).filter(it=>it.sets.length);
function saveWorkout(p,items,end,dur){
 const w={id:p.id,date:ymd(new Date(end)),ts:end,dayName:p.dayName,unit:S.settings.unit,goal:S.settings.goal,dur,items};
 S.workouts.unshift(w);S.workouts.sort((a,b)=>b.ts-a.ts);S.splitIdx=(p.day+1)%S.split.length;S.plan=generate(S.splitIdx);T=null;
 return w;
}
// Ends a workout nobody is logging. Returns true if it did. opening: the app has just loaded its data.
function checkIdle(opening){
 if(!mayEnd(opening))return false;
 const p=S.plan;
 if(!p||!p.started){if(opening&&S.ended)endedModal();return false}
 if(!p.last){p.last=Date.now();save();return false} // started before the app kept track
 if(Date.now()-p.last<IDLE)return false;
 if(S.workouts.some(w=>w.id===p.id)){S.plan=generate(S.splitIdx%S.split.length);T=null;save();render();return true} // already finished on another device
 const ended={plan:JSON.parse(JSON.stringify(p)),idx:S.splitIdx},items=loggedItems(p,(it,s)=>!setProblem(it,s));
 if(items.length){
  const at=Math.max(0,...p.items.flatMap(it=>it.sets.map(s=>s.done&&s.at||0)));
  // Without set times the length is unknown, so it is left at 0 rather than guessed.
  ended.w=saveWorkout(p,items,at||p.started,at?Math.max(1,Math.round(trained(p,at))):0).id;
 }else{p.started=0;delete p.last;delete p.gaps;p.items.forEach(it=>it.sets.forEach(s=>{s.done=false;delete s.at}));T=null}
 S.ended=ended;save();render();endedModal();
 return true;
}
function endedModal(){
 const e=S.ended,w=e.w&&S.workouts.find(x=>x.id===e.w),n=w?w.items.reduce((a,i)=>a+i.sets.length,0):0;
 modal={type:'ended'};
 showModal(`<h2>${w?'Workout saved for you':'Workout cancelled'}</h2>
 <div class="sub">${w?`${esc(w.dayName)} · ${fmtD(w.date)} · ${w.dur?w.dur+' min':'length unknown'} · ${n} set${n===1?'':'s'}`:esc(e.plan.dayName)}</div>
 <p>${w?`You went an hour without logging anything, so it ended at your last checked set.${w.dur?'':' You can add the minutes in History.'}`:'You went an hour without logging anything and no sets were checked off, so nothing was saved. The workout is still here when you want it.'}</p>
 <div class="bar"><button class="btn pri wide" data-a="close">OK</button><button class="btn" data-a="resume">Resume workout</button></div>`);
}
function resume(){
 const e=S.ended;if(!e)return;
 const p=e.plan,now=Date.now();
 p.gaps=[...(p.gaps||[]),[p.last,now]];p.last=now;touched=true;
 if(e.w){S.workouts=S.workouts.filter(w=>w.id!==e.w);delW(e.w)}
 S.splitIdx=e.idx%S.split.length;S.plan=p;tab='today';closeModal();render();window.scrollTo(0,0);
}

/* ---------- timer ---------- */
let T=null,actx=null,lastCk=null;
function beep(){try{if(!actx)return;const t=actx.currentTime;[0,.22,.44].forEach(d=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=d>.4?1175:880;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.3,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.18);o.connect(g).connect(actx.destination);o.start(t+d);o.stop(t+d+.2)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function startTimer(sec){T={end:Date.now()+sec*1000,total:sec,rang:false};tick()}
function tick(){
 const el=$('#timer');
 if(T){const left=Math.round((T.end-Date.now())/1000);
  el.className='timer on'+(left<=0?' end':'');
  const a=Math.abs(left);$('#tt').innerHTML=`${left<0?'+':''}${Math.floor(a/60)}:${pad(a%60)}<small>${left<=0?'rest done — go':'rest'}</small>`;
  $('#tpg').style.width=Math.max(0,Math.min(100,100*(1-(T.end-Date.now())/(T.total*1000))))+'%';
  if(left<=0&&!T.rang){T.rang=true;if(!CAP||(left>-3&&document.visibilityState==='visible')){beep();if(CAP)native('Haptics','notification',{type:'SUCCESS'}).catch(()=>{})}}
  if(left<-90)T=null;
 }else el.className='timer';
 restAlert();
 const ee=$('#elapsed');if(ee&&S.plan&&S.plan.started){const m=Math.floor(trained(S.plan,Date.now()));ee.textContent=`${Math.floor(m/60)?Math.floor(m/60)+'h ':''}${m%60}m in`}
}
const tickTimer=setInterval(tick,250);
setInterval(()=>checkIdle(),5000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkIdle()});

/* ---------- views ---------- */
function tagHtml(it){return it.note?`<span class="tag ${esc(it.tag)}">${esc(it.note)}</span>`:''}
const needSetup=()=>!S.settings.ready&&!S.workouts.length&&!(S.plan&&S.plan.started);
const GOALNOTE={strength:'Heavy weight, low reps, long rests.',hypertrophy:'Build muscle with moderate weight and 6 to 12 reps.',fitness:'Lighter weight, higher reps, short rests.'};
const eqPreset=()=>Object.keys(EQP).find(k=>EQP[k].length===S.settings.equip.length&&EQP[k].every(q=>S.settings.equip.includes(q)));
function viewSetup(){
 const s=S.settings,eq=eqPreset();
 const seg=(label,k,opts,cur)=>`<div class="card"><div id="su-${k}" style="font-weight:700;margin-bottom:10px">${label}</div><div class="seg" role="group" aria-labelledby="su-${k}">${opts.map(([v,l])=>`<button class="${v==cur?'on':''}" data-a="su" data-k="${k}" data-x="${v}" aria-pressed="${v==cur}">${l}</button>`).join('')}</div>${k==='goal'?`<div class="note" style="margin-top:8px">${GOALNOTE[s.goal]}</div>`:''}</div>`;
 return`<section class="band"><div class="wrap"><div class="k">Set up your plan</div><h1>What are you training for?</h1></div></section><div class="wrap">
 ${seg('Goal','goal',Object.entries(PRESET).map(([k,v])=>[k,v.label]),s.goal)}
 ${seg('Days per week','days',[2,3,4,5,6].map(n=>[n,n]),s.days)}
 ${seg('Equipment','equip',[['full','Full gym'],['home','Home dumbbells'],['bw','Bodyweight']],eq)}
 ${seg('Units','unit',[['lb','Pounds'],['kg','Kilograms']],s.unit)}
 <div class="bar"><button class="btn red wide" data-a="sudone">Build my workout</button><button class="btn" data-a="import">Restore a backup</button></div>
 <div class="note">You can change all of this later in Settings.</div></div>`;
}
function viewToday(){
 const p=S.plan,u=S.settings.unit;
 if(needSetup())return viewSetup();
 if(!S.split.length)return`<div class="wrap empty">Your split has no days. Add one in Settings.</div>`;
 if(!p)return`<div class="wrap empty">No workout yet.<div class="bar" style="justify-content:center"><button class="btn red" data-a="gen">Generate workout</button></div></div>`;
 if(p.started)return viewActive();
 const lh=lastHit();
 const rest=m=>lh[m]?Math.floor((Date.now()-lh[m])/864e5):null;
 const totalSets=p.items.reduce((a,i)=>a+i.sets.length,0);
 const mins=Math.round(p.items.reduce((a,i)=>a+i.sets.length*(i.rest+45),0)/60);
 return`<section class="band"><div class="wrap">
  <div class="k">${p.day===S.splitIdx%S.split.length?'Up next':'Picked'} · day ${p.day+1} of ${S.split.length} · ${esc(PRESET[S.settings.goal].label)}${p.focus&&p.focus.length?' · '+p.focus.map(m=>MUS[m]).join(' + ')+' focus':''}</div>
  <h1>${esc(p.dayName)}</h1>
  <div class="chips">${[...p.muscles].sort((a,b)=>(p.focus||[]).includes(b)-(p.focus||[]).includes(a)).map(m=>`<span class="chip${(p.focus||[]).includes(m)?' foc':''}">${MUS[m]}${rest(m)!=null?`<b>${rest(m)===0?'today':rest(m)+'d'}</b>`:''}</span>`).join('')}</div>
  <div class="daysel" role="group" aria-label="Choose day">${S.split.map((d,i)=>`<button class="${i===p.day?'on':''}" data-a="day" data-i="${i}">${esc(d.name)}</button>`).join('')}</div>
 </div></section>
 <div class="wrap">
  <div class="bar"><button class="btn red wide" data-a="start">Start workout</button><button class="btn" data-a="gen">Regenerate</button><button class="btn" data-a="act">+ Log activity</button></div>
  ${undoable()?`<div class="card row"><span>Workout replaced</span><button class="btn sm ghost" data-a="undo">Undo</button></div>`:''}
  <div class="sub">${p.items.length} exercises · ${totalSets} sets · about ${mins} min</div>
  ${p.items.map((it,i)=>{const s=it.sets[0]||{};return`<div class="ex"><div class="exh"><div class="nm"><h3><button data-a="info" data-x="${esc(it.ex)}">${esc(exName(it.ex))}</button></h3><div class="sub">${MUS[EX[it.ex]?.m]||''}${EX[it.ex]?.c?' · compound':''}</div>${tagHtml(it)}</div>
   <div class="tgt">${it.sets.length} × ${s.tr??it.lo}<small>${s.tw==null?'weight: you pick':s.tw===0?'bodyweight':fmtW(s.tw)+' '+u}</small></div></div>
   <div class="acts"><button class="btn sm" data-a="swap" data-i="${i}">Swap</button><button class="btn sm" data-a="up" data-i="${i}" ${i?'':'disabled'} aria-label="Move up">↑</button><button class="btn sm" data-a="down" data-i="${i}" ${i<p.items.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="btn sm ghost danger" data-a="rm" data-i="${i}">Remove</button></div></div>`}).join('')}
  <div class="bar"><button class="btn ghost wide" data-a="add">+ Add exercise</button></div>
 </div>`;
}
function viewActive(){
 const p=S.plan,u=S.settings.unit;
 const done=p.items.reduce((a,i)=>a+i.sets.filter(s=>s.done).length,0),tot=p.items.reduce((a,i)=>a+i.sets.length,0);
 return`<section class="band blue"><div class="wrap">
  <div class="k"><span id="elapsed">0m in</span> · ${done}/${tot} sets</div>
  <h1>${esc(p.dayName)}</h1>
  <div class="bar" style="margin-bottom:0"><button class="btn wide" style="background:#fff;color:#111" data-a="finish">Finish workout</button><button class="btn" style="background:rgba(255,255,255,.18);color:#fff" data-a="discard">${confirmKey==='discard'?'Tap again to discard':'Discard'}</button></div>
 </div></section>
 <div class="wrap">${p.items.map((it,i)=>{const e=EX[it.ex]||{};return`<div class="ex" id="ex${i}"><div class="exh"><div class="nm"><h3><button data-a="info" data-x="${esc(it.ex)}">${esc(exName(it.ex))}</button></h3><div class="sub">${it.lo}–${it.hi} reps · rest ${Math.floor(it.rest/60)}:${pad(it.rest%60)}</div>${tagHtml(it)}</div></div>
  <div class="sets"><div class="hd"><span>Set</span><span>${e.bw?'Added '+u:'Weight'}</span><span>Reps</span><span></span></div>
  ${it.sets.map((s,j)=>`<div class="set ${s.done?'done':''}"><div class="n">${j+1}</div>
   <div class="fld"><input inputmode="decimal" type="text" data-w="${i}:${j}" value="${esc(s.w==null?'':fmtW(s.w))}" placeholder="${e.bw?'0':'—'}" aria-label="Set ${j+1} weight"><span>${u}</span></div>
   <div class="fld"><input inputmode="numeric" type="text" data-r="${i}:${j}" value="${esc(s.r??'')}" aria-label="Set ${j+1} reps"><span>reps</span></div>
   <button class="ck" data-a="check" data-i="${i}" data-j="${j}" aria-label="Mark set ${j+1} done" aria-pressed="${s.done}">✓</button></div>`).join('')}</div>
  <div class="acts"><button class="btn sm" data-a="addset" data-i="${i}">+ Set</button><button class="btn sm" data-a="delset" data-i="${i}" ${it.sets.length>1?'':'disabled'}>− Set</button><button class="btn sm" data-a="swap" data-i="${i}">Swap</button><button class="btn sm ghost danger" data-a="rm" data-i="${i}">Remove</button></div></div>`}).join('')}
 <div class="bar"><button class="btn ghost wide" data-a="add">+ Add exercise</button></div></div>`;
}
function wVol(w,u){return w.items.reduce((a,it)=>a+it.sets.reduce((b,s)=>b+conv(+s.w||0,w.unit||u,u)*(+s.r||0),0),0)}
function histHead(w){
 const u=S.settings.unit,d=pd(w.date),sets=w.items.reduce((a,i)=>a+i.sets.length,0);
 return`<div class="d">${d.getDate()}<small>${MON[d.getMonth()]}</small></div><div style="flex:1"><b>${esc(w.dayName)}</b><div class="sub">${fmtD(w.date)} · ${w.dur||0} min · ${sets} sets · ${Math.round(wVol(w,u)).toLocaleString()} ${u}</div></div>`;
}
function viewHistory(){
 const u=S.settings.unit;
 const list=[...S.workouts.map(w=>({k:'w',ts:w.ts,o:w})),...S.acts.map(a=>({k:'a',ts:a.ts,o:a}))].sort((x,y)=>y.ts-x.ts);
 if(!list.length)return`<div class="wrap"><h2 class="sec">History</h2><div class="empty">Finished workouts and logged activities show up here.</div></div>`;
 return`<div class="wrap"><h2 class="sec">History</h2>${list.map(({k,o:w})=>{const d=pd(w.date);
  if(k==='a')return`<div class="hist"><button data-a="hist" data-x="${esc(w.id)}" aria-expanded="${!!open[w.id]}"><div class="d" style="background:var(--bluebg);color:var(--blue)">${d.getDate()}<small>${MON[d.getMonth()]}</small></div><div style="flex:1"><b>${esc(actName(w))}</b><div class="sub">${fmtD(w.date)} · ${w.min} min${w.note?' · '+esc(w.note):''}</div></div></button>
  ${open[w.id]?`<div class="body"><button class="btn sm ghost danger" data-a="dela" data-x="${esc(w.id)}">${confirmKey==='dela'+w.id?'Tap again to delete':'Delete activity'}</button></div>`:''}</div>`;
  return`<div class="hist"><button data-a="hist" data-x="${esc(w.id)}" aria-expanded="${!!open[w.id]}">${histHead(w)}</button>
 ${open[w.id]?`<div class="body"><table>${w.items.map(it=>`<tr><td>${esc(exName(it.ex))}</td><td>${it.sets.map(s=>`${s.w?fmtW(conv(+s.w,w.unit||u,u)):'BW'}×${+s.r||0}`).join(', ')}</td></tr>`).join('')}</table><div class="grid2"><label class="f">Minutes<input type="number" inputmode="numeric" min="1" max="1440" data-wm="${esc(w.id)}" value="${w.dur||''}"></label><label class="f">Date<input type="date" max="${ymd(new Date())}" data-wd="${esc(w.id)}" value="${esc(w.date)}"></label></div><div class="bar"><button class="btn sm ghost danger" data-a="delw" data-x="${esc(w.id)}">${confirmKey==='del'+w.id?'Tap again to delete':'Delete workout'}</button></div></div>`:''}</div>`}).join('')}</div>`;
}
function weekStart(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function viewProgress(){
 const u=S.settings.unit,W=S.workouts,now=new Date(),today=ymd(now);
 const days=new Set(W.map(w=>w.date)),adays=new Set(S.acts.map(a=>a.date)),A=S.acts,WK=S.walk;
 const ws0=weekStart(now);
 // streak in weeks
 let streak=0;{let k=0;const has=i=>{const a=new Date(ws0);a.setDate(a.getDate()-7*i);const b=new Date(a);b.setDate(b.getDate()+7);return W.some(w=>{const d=pd(w.date);return d>=a&&d<b})||A.some(w=>{const d=pd(w.date);return d>=a&&d<b})};if(!has(0))k=1;while(has(k)){streak++;k++}}
 const thisWeek=W.filter(w=>pd(w.date)>=ws0).length+A.filter(a=>pd(a.date)>=ws0).length;
 const inWk=(s,a,b)=>{const d=pd(s);return d>=a&&d<b};
 const act=[];for(let i=11;i>=0;i--){const a=new Date(ws0);a.setDate(a.getDate()-7*i);const b=new Date(a);b.setDate(b.getDate()+7);act.push({a,l:W.filter(w=>inWk(w.date,a,b)).reduce((x,w)=>x+(w.dur||0),0),c:A.filter(x=>inWk(x.date,a,b)).reduce((x,y)=>x+y.min,0),w:Object.entries(WK).filter(([k])=>inWk(k,a,b)).reduce((x,[,v])=>x+(v.min||0),0)})}
 const amx=Math.max(60,...act.map(x=>x.l+x.c+x.w));
 const w7=[];for(let i=6;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);w7.push(WK[ymd(d)]||{min:0,steps:0,km:0})}
 const walkWeek=w7.reduce((x,v)=>x+(v.min||0),0),stepAvg=Math.round(w7.reduce((x,v)=>x+(v.steps||0),0)/7),kmWeek=w7.reduce((x,v)=>x+(v.km||0),0),hasWalk=Object.keys(WK).length>0;
 const d30=new Date(now);d30.setDate(d30.getDate()-30);
 const vol30=W.filter(w=>pd(w.date)>=d30).reduce((a,w)=>a+wVol(w,u),0);
 // calendar
 const start=new Date(ws0);start.setDate(start.getDate()-7*15);
 let cal='';for(let i=0;i<16*7;i++){const d=new Date(start);d.setDate(d.getDate()+i);const s=ymd(d);cal+=`<i class="${days.has(s)?'on':adays.has(s)?'act':(WK[s]&&WK[s].min>=20)?'wlk':''} ${d>now?'fut':''} ${s===today?'today':''}" title="${s}"></i>`}
 // weekly sets per muscle (last 7 days)
 const d7=new Date(now);d7.setDate(d7.getDate()-6);const d7s=ymd(d7);
 const ms={};Object.keys(MUS).forEach(m=>ms[m]=0);
 W.filter(w=>w.date>=d7s).forEach(w=>w.items.forEach(it=>{const e=EX[it.ex];if(e&&e.m in ms)ms[e.m]+=it.sets.length}));
 const mx=Math.max(24,...Object.values(ms));
 // weekly volume 12 weeks
 const wk=[];for(let i=11;i>=0;i--){const a=new Date(ws0);a.setDate(a.getDate()-7*i);const b=new Date(a);b.setDate(b.getDate()+7);wk.push({a,v:W.filter(w=>{const d=pd(w.date);return d>=a&&d<b}).reduce((x,w)=>x+wVol(w,u),0)})}
 const vmx=Math.max(1,...wk.map(x=>x.v));
 // exercise list with history
 const cnt={};W.forEach(w=>w.items.forEach(it=>{if(it.sets.length)cnt[it.ex]=(cnt[it.ex]||0)+1}));
 const exs=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
 if(!progEx||!cnt[progEx])progEx=exs[0]||null;
 const prs=exs.map(id=>{let b=0,bs=null;for(const s of sessions(id))for(const x of s.sets){const v=e1(x.w,x.r);if(v>b){b=v;bs={...x,date:s.date}}}return{id,b,bs}}).filter(x=>x.b>0).sort((a,b)=>b.b-a.b).slice(0,10);
 const lead=W.length||A.length?`${thisWeek} session${thisWeek===1?'':'s'} this week${streak>1?`, ${streak}-week streak`:''}`:'Your numbers start with your first workout';
 return`<section class="band"><div class="wrap"><div class="k">Progress</div><h1>${esc(lead)}</h1></div></section><div class="wrap">
 <div class="stats"><div class="stat"><b>${W.length}</b><span>workouts logged</span></div><div class="stat"><b>${streak}</b><span>week streak</span></div><div class="stat"><b>${Math.round(vol30/1000*10)/10}k</b><span>${u} lifted, 30 days</span></div><div class="stat"><b>${prs.length?Math.round(prs[0].b):'–'}</b><span>top est. 1RM (${u})</span></div></div>
 <h2 class="sec">Active minutes</h2>
 <div class="card">${hasWalk?`<div class="stats" style="margin-top:0"><div class="stat" style="background:var(--bg)"><b>${walkWeek}</b><span>walking min, last 7 days</span></div><div class="stat" style="background:var(--bg)"><b>${stepAvg.toLocaleString()}</b><span>steps a day, avg</span></div><div class="stat" style="background:var(--bg)"><b>${dist(kmWeek)}</b><span>walked, last 7 days</span></div></div>`:''}
 <div class="vbars">${act.map(x=>`<div style="height:${(x.l+x.c+x.w)/amx*100}%;background:none;display:flex;flex-direction:column;justify-content:flex-end;gap:1px" title="Lifting ${x.l} · classes ${x.c} · walking ${x.w} min"><i style="display:block;flex:${x.w};background:var(--yel);border-radius:4px 4px 0 0"></i><i style="display:block;flex:${x.c};background:var(--blue)"></i><i style="display:block;flex:${x.l};background:var(--red)"></i></div>`).join('')}</div>
 <div class="vlab"><span>${MON[act[0].a.getMonth()]} ${act[0].a.getDate()}</span><span>This week · ${act[11].l+act[11].c+act[11].w} min</span></div>
 <div class="legend"><span><b style="color:var(--red)">●</b> lifting</span><span><b style="color:var(--blue)">●</b> classes and cardio</span><span><b style="color:var(--yel)">●</b> walking</span></div></div>
 <h2 class="sec">Strength over time</h2>
 ${exs.length?`<label class="f">Exercise<select id="progsel">${exs.map(id=>`<option value="${esc(id)}" ${id===progEx?'selected':''}>${esc(exName(id))} (${cnt[id]})</option>`).join('')}</select></label>
 <div class="card"><svg class="chart" id="chart" role="img" aria-label="Estimated one-rep max over time"></svg><div class="legend"><span><b style="color:var(--red)">●</b> estimated 1RM</span><span><b style="color:var(--blue)">●</b> heaviest set weight</span></div></div>`:`<div class="empty">Log a workout to see your lifts climb.</div>`}
 <h2 class="sec">Sets per muscle, last 7 days</h2>
 <div class="card">${Object.keys(MUS).map(m=>`<div class="mbar"><span>${MUS[m]}</span><div class="tr"><em style="left:${10/mx*100}%;width:${10/mx*100}%"></em><b style="width:${ms[m]/mx*100}%"></b></div><span class="v">${ms[m]}</span></div>`).join('')}<div class="note">Dashed band: 10–20 sets a week, a common target for muscle growth.</div></div>
 <h2 class="sec">Weekly volume</h2>
 <div class="card"><div class="vbars">${wk.map((x,i)=>`<div class="${i===11?'cur':''}" style="height:${x.v/vmx*100}%" title="${Math.round(x.v)} ${u}"></div>`).join('')}</div><div class="vlab"><span>${MON[wk[0].a.getMonth()]} ${wk[0].a.getDate()}</span><span>This week · ${Math.round(wk[11].v).toLocaleString()} ${u}</span></div></div>
 <h2 class="sec">Consistency</h2>
 <div class="card"><div class="cal">${cal}</div><div class="legend" style="margin-top:8px"><span><b style="color:var(--red)">●</b> lifting</span><span><b style="color:var(--blue)">●</b> class or cardio</span><span><b style="color:var(--yel)">●</b> walked 20+ min</span><span>Last 16 weeks, Monday at the top</span></div></div>
 <h2 class="sec">Best lifts</h2>
 <div class="card">${prs.length?prs.map(x=>`<div class="lr"><span class="nm">${esc(exName(x.id))}</span><span class="sub">${fmtW(x.bs.w)}×${x.bs.r}</span><b>${Math.round(x.b)} ${u}</b></div>`).join(''):'<div class="note">Personal records appear after your first sessions.</div>'}</div>
 </div>`;
}
function drawChart(){
 const svg=$('#chart');if(!svg||!progEx)return;
 const W=svg.clientWidth||600,H=220,P={l:40,r:12,t:12,b:26};
 const ss=sessions(progEx).reverse().map(s=>({date:s.date,e:Math.max(...s.sets.map(x=>e1(x.w,x.r))),w:Math.max(...s.sets.map(x=>x.w))}));
 if(!ss.length){svg.innerHTML='';return}
 const vals=ss.flatMap(s=>[s.e,s.w]).filter(v=>v>0);
 if(!vals.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" font-size="14">Bodyweight only — see History for reps</text>`;return}
 let lo=Math.min(...vals),hi=Math.max(...vals);const pd_=(hi-lo)*.15||5;lo=Math.max(0,lo-pd_);hi+=pd_;
 const x=i=>P.l+(ss.length===1?(W-P.l-P.r)/2:i*(W-P.l-P.r)/(ss.length-1)),y=v=>P.t+(1-(v-lo)/(hi-lo))*(H-P.t-P.b);
 const line=k=>ss.map((s,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(s[k]).toFixed(1)}`).join('');
 const ticks=[lo,(lo+hi)/2,hi];
 const mute=getComputedStyle(document.body).getPropertyValue('--mute');
 svg.innerHTML=ticks.map(t=>`<line x1="${P.l}" x2="${W-P.r}" y1="${y(t)}" y2="${y(t)}" stroke="currentColor" opacity=".12"/><text x="${P.l-6}" y="${y(t)+4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${Math.round(t)}</text>`).join('')
 +`<path d="${line('w')}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><path d="${line('e')}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round"/>`
 +ss.map((s,i)=>`<circle cx="${x(i)}" cy="${y(s.e)}" r="4" fill="var(--red)"><title>${s.date}: ${Math.round(s.e)}</title></circle>`).join('')
 +`<text x="${P.l}" y="${H-6}" font-size="12" fill="currentColor" opacity=".6">${fmtD(ss[0].date)}</text><text x="${W-P.r}" y="${H-6}" font-size="12" text-anchor="end" fill="currentColor" opacity=".6">${fmtD(ss[ss.length-1].date)}</text>`;
}
const chartObs=new ResizeObserver(()=>drawChart());
function viewSettings(){
 const s=S.settings,p=s.prog;
 const lib=Object.keys(MUS).map(m=>`<details class="lib"><summary>${MUS[m]}</summary>${Object.values(EX).filter(e=>e.m===m).map(e=>{const o=S.exOpts[e.id]||{},ok=e.eq.every(q=>s.equip.includes(q));return`<div class="lr ${o.excl?'off':''}"><span class="nm">${esc(e.name)}${ok?'':' <span class="note">· needs '+e.eq.filter(q=>!s.equip.includes(q)).map(q=>EQ.find(x=>x[0]===q)[1].toLowerCase()).join(', ')+'</span>'}</span><button class="tog ${o.fav?'on':''}" data-a="fav" data-x="${e.id}" aria-pressed="${!!o.fav}">Favorite</button><button class="tog ${o.excl?'':'on'}" data-a="excl" data-x="${e.id}" aria-pressed="${!o.excl}">${o.excl?'Never':'Use'}</button></div>`}).join('')}</details>`).join('');
 return`<div class="wrap"><h2 class="sec">Training</h2>
 <div class="card"><div class="f" style="font-weight:600;font-size:14px;margin-bottom:6px">Goal</div><div class="seg">${Object.entries(PRESET).map(([k,v])=>`<button class="${s.goal===k?'on':''}" data-a="goal" data-x="${k}">${v.label}</button>`).join('')}</div>
 <div class="grid2" style="margin-top:14px">
  <label class="f">Days per week<select data-k="days">${[2,3,4,5,6].map(n=>`<option ${s.days==n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="f">Session length<select data-k="minutes">${[30,45,60,75,90].map(n=>`<option value="${n}" ${s.minutes==n?'selected':''}>${n} min</option>`).join('')}</select></label>
  <label class="f">Exercises per workout<select data-k="exCount"><option value="0">Auto (${Math.max(3,Math.min(10,Math.round(s.minutes/PRESET[s.goal].per)))})</option>${[3,4,5,6,7,8,9,10].map(n=>`<option ${s.exCount==n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label class="f">Units<select data-k="unit"><option value="lb" ${s.unit==='lb'?'selected':''}>Pounds (lb)</option><option value="kg" ${s.unit==='kg'?'selected':''}>Kilograms (kg)</option></select></label>
 </div><div class="note" style="margin-top:8px">Changing days per week resets your split to the default for that many days.</div></div>
 <h2 class="sec">Sets, reps and rest</h2>
 <div class="card"><div class="grid2">
  <label class="f">Compound sets<input type="number" min="1" max="10" data-p="sC" value="${p.sC}"></label>
  <label class="f">Compound reps (low)<input type="number" min="1" max="50" data-p="rC0" value="${p.rC[0]}"></label>
  <label class="f">Compound reps (high)<input type="number" min="1" max="50" data-p="rC1" value="${p.rC[1]}"></label>
  <label class="f">Compound rest (sec)<input type="number" min="0" max="600" step="15" data-p="restC" value="${p.restC}"></label>
  <label class="f">Isolation sets<input type="number" min="1" max="10" data-p="sI" value="${p.sI}"></label>
  <label class="f">Isolation reps (low)<input type="number" min="1" max="50" data-p="rI0" value="${p.rI[0]}"></label>
  <label class="f">Isolation reps (high)<input type="number" min="1" max="50" data-p="rI1" value="${p.rI[1]}"></label>
  <label class="f">Isolation rest (sec)<input type="number" min="0" max="600" step="15" data-p="restI" value="${p.restI}"></label>
 </div><div class="bar"><button class="btn sm" data-a="preset">Reset to ${esc(PRESET[s.goal].label.toLowerCase())} defaults</button></div>
 <div class="note">AddAPlate rule: hit the top of the rep range on every set and the weight goes up next time. Otherwise you add a rep. Miss the bottom twice at the same weight and it drops 10%.</div></div>
 <h2 class="sec">Equipment</h2>
 <div class="card"><div class="seg" style="margin-bottom:12px"><button data-a="eqp" data-x="full">Full gym</button><button data-a="eqp" data-x="home">Home dumbbells</button><button data-a="eqp" data-x="bw">Bodyweight</button></div>
 <div class="mus">${EQ.map(([k,l])=>`<button class="tog ${s.equip.includes(k)?'on':''}" data-a="eq" data-x="${k}" aria-pressed="${s.equip.includes(k)}">${l}</button>`).join('')}</div>
 <div class="note" style="margin-top:10px">Your next workout rebuilds when this changes (unless you've already started it).</div></div>
 <h2 class="sec">Split</h2>
 ${S.split.map((d,i)=>`<div class="split ${i===S.splitIdx%S.split.length?'next':''}"><div class="row"><input data-sn="${i}" value="${esc(d.name)}" aria-label="Day ${i+1} name">
  <button class="btn sm" data-a="sup" data-i="${i}" ${i?'':'disabled'} aria-label="Move day up">↑</button><button class="btn sm" data-a="sdown" data-i="${i}" ${i<S.split.length-1?'':'disabled'} aria-label="Move day down">↓</button><button class="btn sm ghost danger" data-a="sdel" data-i="${i}" ${S.split.length>1?'':'disabled'}>Delete</button></div>
  <div class="mus">${Object.entries(MUS).map(([m,l])=>`<button class="tog ${d.muscles.includes(m)?'on':''}" data-a="smus" data-i="${i}" data-x="${m}" aria-pressed="${d.muscles.includes(m)}">${l}</button>`).join('')}</div>
  <div class="note" style="margin-top:10px">Focus: these lead and get most of the exercises; other muscles get one each</div><div class="mus" style="margin-top:6px">${d.muscles.filter(m=>m in MUS).map(m=>{const on=(d.focus||[]).includes(m);return`<button class="tog ${on?'on':''}" data-a="sfoc" data-i="${i}" data-x="${m}" aria-pressed="${on}">${MUS[m]}</button>`}).join('')}</div>
  <div class="row" style="margin-top:10px"><span class="note">${i===S.splitIdx%S.split.length?'Next workout':'Day '+(i+1)}</span>${i===S.splitIdx%S.split.length?'':`<button class="btn sm" data-a="snext" data-i="${i}">Make this next</button>`}</div></div>`).join('')}
 <div class="bar"><button class="btn ghost" data-a="sadd">+ Add day</button><button class="btn ghost" data-a="sreset">Reset to default</button></div>
 <h2 class="sec">Exercise library</h2>
 <div class="note">Favorites show up more often. Exercises set to "Never" are never picked.</div>
 ${lib}
 <h2 class="sec">Your data</h2>
 <div class="card"><div class="sub" style="margin-bottom:10px">Saved only on this device. Nothing is uploaded. Clearing browser data or deleting the app can erase it, so export a backup now and then.</div>
 <div class="bar"><button class="btn" data-a="export">Export backup</button><button class="btn" data-a="import">Import file</button><button class="btn" data-a="paste">Paste backup</button></div>
 <div class="bar"><button class="btn red" data-a="csv">Import workouts (CSV)</button><button class="btn red" data-a="fit">Import Google Fit (Takeout)</button></div>
 <div class="bar"><button class="btn ghost danger" data-a="wipe">${confirmKey==='wipe'?'Tap again: erase everything':'Erase all data'}</button></div></div>
 ${exactOff?`<h2 class="sec">Rest alerts</h2><div class="card"><div class="sub">Android may deliver rest alerts late while your phone is locked. Allow alarms and reminders to get them on time.</div><div class="bar" style="margin-bottom:0"><button class="btn" data-a="exact">Allow on-time alerts</button></div></div>`:''}
 ${isApp()?'':`<h2 class="sec">Install</h2><div class="card">${installHtml()}</div>`}
 <h2 class="sec">About</h2>
 <div class="card"><div class="sub">AddAPlate is free and open source. It is a training log, not medical advice. Talk to a doctor before starting a new program, and stop if something hurts.</div>
 <div class="sub" style="margin-top:8px"><a href="privacy.html">Privacy</a> · <a href="LICENSE.txt">License</a></div>
 <div class="note" style="margin-top:8px">Not affiliated with Google. Its name only describes which files can be imported.</div></div>
 </div>`;
}
function render(){
 const app=$('#app');
 const y=window.scrollY;
 app.innerHTML=tab==='today'?viewToday():tab==='history'?viewHistory():tab==='progress'?viewProgress():viewSettings();
 document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.x===tab));
 window.scrollTo(0,y);
 const c=$('#chart');chartObs.disconnect();if(c){chartObs.observe(c);drawChart()}
 drawInstall();tick();
}

/* ---------- modal ---------- */
function showModal(html){$('#sheet').innerHTML=html;$('#modal').classList.add('on')}
function closeModal(){if(modal&&modal.type==='ended'){delete S.ended;save()}modal=null;$('#modal').classList.remove('on')}
function pickerHtml(){
 const m=modal,s=S.settings,cur=m.i!=null&&S.plan.items[m.i]?S.plan.items[m.i].ex:null,cm=cur&&EX[cur]?EX[cur].m:null;
 const ql=(m.q||'').toLowerCase();
 let list=Object.values(EX).filter(e=>(m.all||e.eq.every(q=>s.equip.includes(q)))&&!S.plan.items.some(it=>it.ex===e.id));
 if(m.mode==='swap'&&!m.any)list=list.filter(e=>e.m===cm);
 if(ql)list=list.filter(e=>e.name.toLowerCase().includes(ql)||(MUS[e.m]||'').toLowerCase().includes(ql));
 list.sort((a,b)=>(a.m>b.m)-(a.m<b.m)||(b.c-a.c));
 return list.map(e=>`<button data-a="pick" data-x="${e.id}"><span>${esc(e.name)}</span><small>${MUS[e.m]||''}${e.c?' · compound':''}</small></button>`).join('')||'<div class="empty">Nothing matches.</div>';
}
function openPicker(mode,i){
 modal={type:'pick',mode,i,q:'',all:false,any:false};
 const cur=i!=null?S.plan.items[i]:null;
 showModal(`<h2>${mode==='swap'?'Swap exercise':'Add exercise'}</h2><div class="sub">${mode==='swap'?'Same muscle ('+esc(MUS[EX[cur.ex]?.m]||'')+'), with your equipment.':'Pick anything your equipment allows.'}</div>
 <label class="f" style="margin-top:12px">Search<input id="pq" type="search" autocomplete="off" placeholder="Search exercises"></label>
 <div class="seg" style="margin-top:10px">${mode==='swap'?'<button class="tog" data-a="pany">Any muscle</button>':''}<button class="tog" data-a="pall">Include equipment I don't have</button><button class="btn sm" data-a="close" style="margin-left:auto">Cancel</button></div>
 <div class="pl" id="pl">${pickerHtml()}</div>`);
}
function regenModal(){
 modal={type:'regen'};const mine=mineItems();
 showModal(`<h2>Regenerate ${esc(S.plan.dayName)}?</h2><div class="sub">Your current workout will be replaced. You can undo this.</div>
 <div class="pl"><button data-a="regen"><span><b>Replace everything</b><br><small>Pick all new exercises</small></span></button>
 ${mine.length?`<button data-a="regen" data-x="keep"><span><b>Keep my changes</b><br><small>Keep ${mine.map(it=>esc(exName(it.ex))).join(', ')} and pick the rest again</small></span></button>`:''}</div>
 <div class="bar"><button class="btn wide" data-a="close">Cancel</button></div>`);
}
function infoModal(id){
 modal={type:'info',id};
 const e=EX[id]||{name:id,m:'',sec:[],eq:[]},o=S.exOpts[id]||{},u=S.settings.unit,h=sessions(id).slice(0,6),t=target(id);
 const best=bestE1(id);
 showModal(`<h2>${esc(e.name)}</h2><div class="sub">${MUS[e.m]||''}${e.sec.length?' · also '+e.sec.map(x=>MUS[x]).join(', '):''}${e.eq.length?' · '+e.eq.map(q=>EQ.find(x=>x[0]===q)[1]).join(' + '):' · no equipment'}</div>
 <div class="stats"><div class="stat"><b>${t.w==null?'–':t.w===0?'BW':fmtW(t.w)}</b><span>next target (${u}) × ${t.r}</span></div><div class="stat"><b>${best?Math.round(best):'–'}</b><span>best est. 1RM</span></div><div class="stat"><b>${sessions(id).length}</b><span>sessions</span></div></div>
 <div class="card"><b>Recent sessions</b>${h.length?h.map(s=>`<div class="lr"><span class="nm">${fmtD(s.date)}</span><span>${s.sets.map(x=>`${x.w?fmtW(x.w):'BW'}×${x.r}`).join(', ')}</span></div>`).join(''):'<div class="note">Not done yet.</div>'}</div>
 <div class="grid2">${e.custom?`<label class="f">Muscle<select id="imus"><option value="">Not set (never auto-picked)</option>${Object.entries(MUS).map(([k,l])=>`<option value="${k}" ${e.m===k?'selected':''}>${l}</option>`).join('')}</select></label>`:''}<label class="f">Weight jump (${u})<input type="number" step="0.5" min="0" id="istep" value="${o.step||''}" placeholder="${step(id)} (auto)"></label></div>
 <div class="bar"><button class="tog ${o.fav?'on':''}" data-a="fav" data-x="${esc(id)}">Favorite</button><button class="tog ${o.excl?'on':''}" data-a="excl" data-x="${esc(id)}">Never suggest</button><button class="btn sm" data-a="close" style="margin-left:auto">Done</button></div>`);
}
function textModal(title,body,val,ro){
 modal={type:'text'};
 showModal(`<h2>${esc(title)}</h2><div class="sub">${esc(body)}</div><textarea id="tx" ${ro?'readonly':''} style="margin-top:10px">${esc(val||'')}</textarea><div class="bar">${ro?'<button class="btn pri" data-a="copy">Copy</button>':'<button class="btn pri" data-a="doimport">Import</button>'}<button class="btn" data-a="close">Close</button></div>`);
}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)}

/* ---------- backup + install ---------- */
async function exportBackup(){
 const data=JSON.stringify({app:'addaplate',exported:new Date().toISOString(),...S},null,1),name=`addaplate-backup-${ymd(new Date())}.json`;
 if(CAP)try{
  const f=await native('Filesystem','writeFile',{path:name,data,directory:'CACHE',encoding:'utf8'});
  await native('Share','share',{title:name,files:[f.uri]}).catch(()=>{});return;
 }catch(e){}
 try{
  const f=new File([data],name,{type:'application/json'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){
   try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}
  }
  const u=URL.createObjectURL(f),l=document.createElement('a');l.href=u;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
 }catch(e){textModal('Backup','Copy this text and keep it somewhere safe. Paste it back with "Paste backup".',data,true)}
}
let installEv=null;
const isApp=()=>!!CAP||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installHtml(){
 const why='<div class="sub">Opens full screen with its own icon and works offline.</div>';
 if(installEv)return why+'<div class="bar" style="margin-bottom:0"><button class="btn red" data-inst="go">Install AddAPlate</button></div>';
 if(isIOS())return why+'<div class="sub" style="margin-top:6px">In Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>. Do this before you import anything: the installed app keeps its own data, separate from Safari.</div>';
 return why+'<div class="sub" style="margin-top:6px">In your browser menu, choose <b>Install app</b> or <b>Add to Home screen</b>.</div>';
}
function drawInstall(){
 // iPhone: the installed app has its own storage, so offer it early. Elsewhere wait for a first workout.
 const el=$('#install'),setup=tab==='today'&&needSetup();
 setup?$('#app').after(el):$('#app').before(el);
 let hide=isApp()||(!isIOS()&&!S.workouts.length);try{hide=hide||localStorage.getItem('addaplate.hideInstall')==='1'}catch(e){}
 $('#install').innerHTML=hide?'':`<div class="wrap"><div class="card"><b>Put AddAPlate on your home screen</b>${installHtml()}<div class="bar" style="margin:10px 0 0"><button class="btn sm ghost" data-inst="hide">Not now</button></div></div></div>`;
}
function setupInstall(){
 drawInstall();
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;drawInstall();if(tab==='settings')render()});
 window.addEventListener('appinstalled',()=>{installEv=null;$('#install').innerHTML=''});
 document.addEventListener('click',async ev=>{
  const b=ev.target.closest('[data-inst]');if(!b)return;
  if(b.dataset.inst==='hide'){try{localStorage.setItem('addaplate.hideInstall','1')}catch(e){}$('#install').innerHTML='';return}
  const p=installEv;installEv=null;if(p){await p.prompt();drawInstall();if(tab==='settings')render()}
 });
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 // Skipped on localhost so edits show up right away. Add ?sw to the address to test offline use there.
 if(!CAP&&'serviceWorker'in navigator&&(location.hostname!=='localhost'||/[?&]sw\b/.test(location.search)))navigator.serviceWorker.register('sw.js').catch(()=>{});
}

/* ---------- workout CSV import ---------- */
let gMode='json';
function parseCSV(t){
 const rows=[];let row=[],f='',q=false;
 t=t.replace(/^\uFEFF/,'');
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
 if(f!==''||row.length){row.push(f);rows.push(row)}
 return rows.filter(r=>r.some(x=>x.trim()!==''));
}
function csvModal(){
 modal={type:'csv'};
 showModal(`<h2>Import workouts</h2><div class="sub">Export your workouts as a CSV, then pick the file here. Workouts already imported are skipped, so you can import a newer export later.</div>
 <div class="card"><label style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" id="gsplit" checked style="width:22px;height:22px"> Switch my split to Push / Pull / Lower + Core</label><div class="note" style="margin-top:6px">You can edit the split afterwards in Settings.</div></div>
 <div class="note">Warm-up and drop sets are left out so they don't skew your targets. Bodyweight moves (pull-ups, dips) logged at your body weight count as bodyweight.</div>
 <div class="bar"><button class="btn red wide" data-a="gfile">Choose CSV file</button><button class="btn" data-a="close">Cancel</button></div>`);
}
function csvImport(text){
 const useSplit=!!($('#gsplit')&&$('#gsplit').checked);
 let rows;try{rows=parseCSV(text)}catch(e){rows=[]}
 const H=(rows.shift()||[]).map(h=>h.trim());
 const col=n=>H.findIndex(h=>h.toLowerCase().startsWith(n.toLowerCase()));
 const cD=col('Date'),cT=col('Start Date'),cW=col('Workout'),cDur=col('Workout Duration'),cE=col('Exercise'),cST=col('Set Type'),cR=col('Reps'),cWt=col('Weight');
 if(cD<0||cE<0||cR<0||cWt<0){toast("That doesn't look like a workout CSV");return}
 const unit=/kg/i.test(H[cWt])?'kg':'lb';
 const byW=new Map(),newEx=new Map();let skipped=0;
 for(const r of rows){
  const st=norm(r[cST]);if(/calentamiento|warm|drop/.test(st)){skipped++;continue}
  const reps=Math.round(num(r[cR])||0);if(reps<=0)continue;
  const en=norm(r[cE]);if(!en||GSKIP.has(en))continue;
  let id=CSV_EX[en];
  if(!id){id='g_'+en.replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,60);if(!EX[id]){newEx.set(id,r[cE].trim());S.custom[id]={name:r[cE].trim(),m:null};addCustom(id,S.custom[id])}}
  let w=num(r[cWt])||0;const e=EX[id];if(e&&e.bw&&w>=(unit==='kg'?45:100))w=0;
  const dm=String(r[cD]).match(/(\d{4})\D(\d{1,2})\D(\d{1,2})/);if(!dm)continue;
  const tm=String(r[cT]||'').match(/(\d{1,2}):(\d{2})/);let h=tm?+tm[1]:12,mi=tm?+tm[2]:0;
  const pm=/p/i.test(String(r[cT]||'').replace(/^[\d:\s]+/,''));if(tm&&pm&&h<12)h+=12;if(tm&&!pm&&/a/i.test(String(r[cT]))&&h===12)h=0;
  const date=`${dm[1]}-${pad(dm[2])}-${pad(dm[3])}`,key=date+pad(h)+pad(mi);
  if(!byW.has(key)){const dur=num(r[cDur]);const wn=r[cW]||'Workout';byW.set(key,{id:'g'+key.replace(/-/g,''),date,ts:new Date(+dm[1],+dm[2]-1,+dm[3],h,mi).getTime(),dayName:GDAY[norm(wn)]||wn.trim(),unit,goal:S.settings.goal,dur:dur>0&&dur<=300?Math.round(dur):0,items:[],src:'csv'})}
  const W=byW.get(key);let it=W.items.find(x=>x.ex===id);if(!it){it={ex:id,lo:0,hi:0,sets:[]};W.items.push(it)}
  it.sets.push({w,r:reps});
 }
 const have=new Set(S.workouts.map(w=>w.id));
 const add=[...byW.values()].filter(w=>w.items.length&&!have.has(w.id));
 if(!byW.size){toast('No workouts found in that file');return}
 S.workouts=S.workouts.concat(add).sort((a,b)=>b.ts-a.ts);
 {const p=S.settings.prog;if(S.settings.goal==='hypertrophy'&&p.rC+''==='8,12'&&p.rI+''==='10,15')S.settings.prog=progFrom('hypertrophy')}
 if(useSplit){
  S.split=[{id:nid(),name:'Push',muscles:['chest','shoulders','triceps']},{id:nid(),name:'Pull',muscles:['back','biceps']},{id:nid(),name:'Lower + Core',muscles:['quads','hamstrings','glutes','calves','abs']}];
  S.settings.days=3;
  const last=S.workouts.find(w=>S.split.some(d=>d.name===w.dayName));
  S.splitIdx=last?(S.split.findIndex(d=>d.name===last.dayName)+1)%3:0;
 }
 if(!S.plan||!S.plan.started)S.plan=generate(S.splitIdx%S.split.length);
 save();
 const sets=add.reduce((a,w)=>a+w.items.reduce((b,i)=>b+i.sets.length,0),0);
 const dates=add.map(w=>w.date).sort();
 modal={type:'gdone'};
 showModal(`<h2>Workout history imported</h2>
 <div class="stats"><div class="stat"><b>${add.length}</b><span>workouts added</span></div><div class="stat"><b>${sets}</b><span>sets</span></div><div class="stat"><b>${byW.size-add.length}</b><span>already here</span></div></div>
 ${dates.length?`<div class="sub">${fmtD(dates[0])} to ${fmtD(dates[dates.length-1])}. ${skipped} warm-up and drop sets left out.</div>`:''}
 ${newEx.size?`<div class="card"><b>${newEx.size} exercise${newEx.size>1?'s':''} not in the library</b><div class="note">They're kept in your history. Open one from History or Progress to set its muscle so workouts can include it.</div>${[...newEx.values()].map(n=>`<div class="lr"><span class="nm">${esc(n)}</span></div>`).join('')}</div>`:''}
 <div class="sub">Your next workout${useSplit?` is <b>${esc(S.plan?S.plan.dayName:'')}</b>, and its`:"'s"} targets now build on your imported numbers.</div>
 <div class="bar"><button class="btn pri wide" data-a="close">See my workout</button></div>`);
 tab='today';render();
}

/* ---------- activities, walks, Google Fit ---------- */
const ACT=[['hot_yoga','Hot yoga'],['yoga','Yoga'],['pilates','Pilates'],['walk','Walk'],['run','Run'],['cycle','Cycling'],['swim','Swim'],['other','Other']];
const actName=a=>a.type==='other'?(a.label||'Activity'):((ACT.find(x=>x[0]===a.type)||[0,'Activity'])[1]);
const dist=km=>S.settings.unit==='lb'?`${(km*.621371).toFixed(1)} mi`:`${km.toFixed(1)} km`;
function actVals(){const g=id=>{const e=$('#'+id);return e?e.value:''};return{date:g('adate'),min:g('amin'),steps:g('asteps'),label:g('alabel'),note:g('anote')}}
function actModal(t,v){
 v=v||{};modal={type:'act',t};
 showModal(`<h2>Log activity</h2><div class="sub">Classes, cardio and walks. These count toward your streak but don't change your lifting targets.</div>
 <div class="seg" style="margin-top:12px">${ACT.map(([k,l])=>`<button class="${k===t?'on':''}" data-a="atype" data-x="${k}">${l}</button>`).join('')}</div>
 <div class="grid2" style="margin-top:14px">
 ${t==='other'?`<label class="f">What was it?<input id="alabel" maxlength="40" value="${esc(v.label||'')}" placeholder="e.g. Spin class"></label>`:''}
 <label class="f">Date<input id="adate" type="date" value="${esc(v.date||ymd(new Date()))}" max="${ymd(new Date())}"></label>
 <label class="f">Minutes<input id="amin" inputmode="numeric" type="number" min="1" max="600" value="${esc(v.min||'')}" placeholder="60"></label>
 ${t==='walk'?`<label class="f">Steps (optional)<input id="asteps" inputmode="numeric" type="number" min="0" value="${esc(v.steps||'')}"></label>`:''}
 </div>
 ${t==='walk'?'':`<label class="f" style="margin-top:12px">Note (optional)<input id="anote" maxlength="120" value="${esc(v.note||'')}"></label>`}
 <div class="bar"><button class="btn red wide" data-a="asave">Save</button><button class="btn" data-a="close">Cancel</button></div>`);
 const m=$('#amin');m&&m.focus();
}
function actSave(){
 const v=actVals(),t=modal.t,min=Math.round(num(v.min)||0),today=ymd(new Date());
 const date=/^\d{4}-\d{2}-\d{2}$/.test(v.date)&&v.date<=today?v.date:today;
 if(min<=0){toast('Enter how many minutes');return}
 if(t==='walk'){
  const d=S.walk[date]||{min:0,steps:0,km:0};
  S.walk[date]={min:d.min+min,steps:(d.steps||0)+Math.round(num(v.steps)||0),km:d.km||0,src:d.src==='fit'?'fit+manual':'manual'};
  putWalk(date.slice(0,4));
 }else{
  const a={id:nid(),date,ts:date===today?Date.now():pd(date).getTime()+12*36e5,type:t,label:t==='other'?(v.label||'Activity').slice(0,40):'',min,note:(v.note||'').slice(0,120)};
  S.acts.push(a);S.acts.sort((x,y)=>y.ts-x.ts);putA(a);
 }
 closeModal();render();toast(`${t==='walk'?'Walk':actName({type:t,label:v.label})} logged · ${min} min`);
}
function fitModal(){
 modal={type:'fit'};
 showModal(`<h2>Import Google Fit</h2><div class="sub">Brings in your daily walking minutes, steps and distance.</div>
 <div class="card"><b>How to get the file</b><ol style="margin:8px 0 0;padding-left:20px">
 <li>Go to <a href="https://takeout.google.com" target="_blank" rel="noopener">takeout.google.com</a> and tap <b>Deselect all</b>.</li>
 <li>Tick only <b>Fit</b>, then create the export and download it.</li>
 <li>Unzip it and open <b>Takeout › Fit › Daily activity metrics</b>.</li>
 <li>Pick the file called <b>Daily activity metrics.csv</b>.</li></ol></div>
 <div class="note">Importing again later updates those days instead of doubling them.</div>
 <div class="bar"><button class="btn red wide" data-a="ffile">Choose CSV file</button><button class="btn" data-a="close">Cancel</button></div>`);
}
function fitImport(text){
 let rows;try{rows=parseCSV(text)}catch(e){rows=[]}
 const H=(rows.shift()||[]).map(h=>h.trim());
 const f=re=>H.findIndex(h=>re.test(h));
 const cD=f(/^date$/i),cWalk=f(/walking duration/i),cMove=f(/move minutes/i),cSteps=f(/step count/i),cDist=f(/^distance/i);
 if(cD<0){toast(H.some(h=>/start time/i.test(h))?'That is a single-day file. Pick "Daily activity metrics.csv"':"That doesn't look like a Google Fit daily metrics file");return}
 const years=new Set();let n=0,mins=0,first=null,last=null;
 for(const r of rows){
  const d=String(r[cD]||'').trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(d))continue;
  const wm=cWalk>=0?(num(r[cWalk])||0)/60000:null,mv=cMove>=0?num(r[cMove])||0:0;
  const min=Math.round(wm!=null&&wm>0?wm:(cWalk<0?mv:0)),steps=Math.round(cSteps>=0?num(r[cSteps])||0:0),km=cDist>=0?(num(r[cDist])||0)/1000:0;
  if(min<=0&&steps<=0)continue;
  S.walk[d]={min,steps,km:Math.round(km*100)/100,src:'fit'};years.add(d.slice(0,4));n++;mins+=min;
  if(!first||d<first)first=d;if(!last||d>last)last=d;
 }
 if(!n){toast('No walking days found in that file');return}
 years.forEach(putWalk);
 modal={type:'fdone'};
 showModal(`<h2>Google Fit imported</h2><div class="stats"><div class="stat"><b>${n}</b><span>days</span></div><div class="stat"><b>${Math.round(mins/60).toLocaleString()}</b><span>hours walking</span></div></div>
 <div class="sub">${fmtD(first)} to ${fmtD(last)}. See it under Progress.</div>
 <div class="bar"><button class="btn pri wide" data-a="tab" data-x="progress">See progress</button></div>`);
}

/* ---------- actions ---------- */
function doImport(txt){
 try{const o=JSON.parse(txt);if(!o||!Array.isArray(o.workouts))throw 0;const n=normalize(o);n.settings.ready=true;
  S=n;save();
  if(!S.plan)S.plan=generate(S.splitIdx);closeModal();toast(`Imported ${S.workouts.length} workouts`);render();
 }catch(e){toast("That doesn't look like an AddAPlate backup")}
}
function finish(){
 const p=S.plan,u=S.settings.unit;
 for(const[i,it]of p.items.entries())for(const[j,s]of it.sets.entries()){const bad=s.done&&setProblem(it,s);if(bad){showProblem(bad,i,j);return}}
 const items=loggedItems(p,()=>true);
 if(!items.length){toast('Check off at least one set first');return}
 const now=Date.now();
 const prs=items.filter(it=>{const b=bestE1(it.ex);const m=Math.max(...it.sets.map(s=>e1(s.w,s.r)));return b>0&&m>b+.01}).map(i=>i.ex);
 const w=saveWorkout(p,items,now,Math.max(1,Math.round(trained(p,now))));
 save();putW(w);tab='today';render();window.scrollTo(0,0);
 const sets=items.reduce((a,i)=>a+i.sets.length,0);
 modal={type:'done'};
 showModal(`<h2>Workout done</h2><div class="sub">${esc(w.dayName)} · ${fmtD(w.date)}</div>
 <div class="stats"><div class="stat"><b>${w.dur}</b><span>minutes</span></div><div class="stat"><b>${sets}</b><span>sets</span></div><div class="stat"><b>${Math.round(wVol(w,u)).toLocaleString()}</b><span>${u} moved</span></div></div>
 ${prs.length?`<div class="card"><b>New records</b>${prs.map(id=>`<div class="lr"><span class="nm">${esc(exName(id))}</span><span class="pr">PR</span></div>`).join('')}</div>`:''}
 <div class="sub">Next up: <b>${esc(S.plan?S.plan.dayName:'')}</b>. Targets are already updated from today.</div>
 <div class="bar"><button class="btn pri wide" data-a="close">Nice</button></div>`);
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]');
 if(!b){if(ev.target.id==='modal')closeModal();return}
 if(checkIdle())return;
 const a=b.dataset.a,i=+b.dataset.i,x=b.dataset.x,P=S.plan;
 if(LOGS.includes(a))touch();
 if(a!=='discard'&&a!=='delw'&&a!=='wipe'&&a!=='dela')confirmKey=null;
 switch(a){
  case'tab':closeModal();tab=x;open={};render();window.scrollTo(0,0);break;
  case'su':{const k=b.dataset.k,s=S.settings;
   if(k==='goal'){s.goal=x;s.prog=progFrom(x)}else if(k==='days'){if(+x!==s.days){s.days=+x;S.split=defSplit(s.days);S.splitIdx=0}}else if(k==='equip')s.equip=[...EQP[x]];else changeUnit(x);
   save();render();const f=document.querySelector(`[data-a="su"][data-k="${k}"][data-x="${x}"]`);f&&f.focus({preventScroll:true});break}
  case'sudone':S.settings.ready=true;S.plan=generate(S.splitIdx);save();render();window.scrollTo(0,0);break;
  case'gen':if(P)regenModal();else{S.plan=generate(S.splitIdx);save();render()}break;
  case'regen':replacePlan(generate(P.day,x==='keep'?mineItems():[]));closeModal();save();render();break;
  case'undo':undoPlan();save();render();toast('Previous workout restored');break;
  case'day':if(P&&P.day===i)break;S.plan=generate(i);save();render();break;
  case'start':delete P.undo;P.started=Date.now();touch();save();render();window.scrollTo(0,0);try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}break;
  case'swap':openPicker('swap',i);break;
  case'add':openPicker('add',null);break;
  case'pany':modal.any=!modal.any;b.classList.toggle('on');$('#pl').innerHTML=pickerHtml();break;
  case'pall':modal.all=!modal.all;b.classList.toggle('on');$('#pl').innerHTML=pickerHtml();break;
  case'pick':{const it={...mkItem(x),mine:true};delete P.undo;if(modal.mode==='swap'){const old=P.items[modal.i];if(P.started&&old.sets.length>it.sets.length)while(it.sets.length<old.sets.length)it.sets.push({...it.sets[0]});P.items[modal.i]=it}else P.items.push(it);closeModal();save();render();break}
  case'rm':delete P.undo;P.items.splice(i,1);save();render();break;
  case'up':case'down':{delete P.undo;const j=a==='up'?i-1:i+1;[P.items[i],P.items[j]]=[P.items[j],P.items[i]];save();render();break}
  case'check':{const it=P.items[i],s=it.sets[+b.dataset.j];
   try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume()}catch(e){}
   if(!s.done){const bad=setProblem(it,s);if(bad){showProblem(bad,i,b.dataset.j);break}if(s.w==null||s.w==='')s.w=0;s.done=true;s.at=Date.now();lastCk={s,t:s.at};startTimer(it.rest);if(CAP)native('Haptics','impact',{style:'LIGHT'}).catch(()=>{})}
   else{const mine=lastCk&&lastCk.s===s;if(mine&&Date.now()-lastCk.t<700)break; // accidental double tap
    s.done=false;delete s.at;if(mine){T=null;lastCk=null}}
   save();render();break}
  case'addset':{const it=P.items[i],l=it.sets[it.sets.length-1];it.sets.push({tw:l.tw,tr:l.tr,w:l.w,r:l.r,done:false});save();render();break}
  case'delset':P.items[i].sets.pop();save();render();break;
  case'finish':finish();break;
  case'resume':resume();break;
  case'discard':if(confirmKey==='discard'){confirmKey=null;S.plan=generate(P.day);T=null;save();render();toast('Workout discarded')}else{confirmKey='discard';render()}break;
  case'tm':if(T){T.end+=+x*1000;T.total=Math.max(T.total+ +x,1);T.rang=false}tick();break;
  case'tskip':T=null;tick();break;
  case'hist':open[x]=!open[x];render();break;
  case'delw':if(confirmKey==='del'+x){confirmKey=null;S.workouts=S.workouts.filter(w=>w.id!==x);delW(x);regenIfIdle();save();render();toast('Workout deleted')}else{confirmKey='del'+x;render()}break;
  case'info':infoModal(x);break;
  case'close':closeModal();if(tab==='settings'||tab==='today')render();break;
  case'fav':case'excl':{const o=S.exOpts[x]=Object.assign({},S.exOpts[x]);o[a]=!o[a];if(a==='excl'&&o.excl)o.fav=false;regenIfIdle();save();if(modal&&modal.type==='info')infoModal(x);render();break}
  case'goal':S.settings.goal=x;S.settings.prog=progFrom(x);regenIfIdle();save();render();toast(PRESET[x].label+' — sets, reps and rest updated');break;
  case'preset':S.settings.prog=progFrom(S.settings.goal);regenIfIdle();save();render();break;
  case'eq':{const e=S.settings.equip,k=e.indexOf(x);k<0?e.push(x):e.splice(k,1);regenIfIdle();save();render();break}
  case'eqp':S.settings.equip=[...EQP[x]];regenIfIdle();save();render();toast('Equipment updated — workout rebuilt');break;
  case'smus':{const m=S.split[i].muscles,k=m.indexOf(x);k<0?m.push(x):m.splice(k,1);regenIfIdle();save();render();break}
  case'sfoc':{const d=S.split[i];d.focus=d.focus||[];const k=d.focus.indexOf(x);k<0?d.focus.push(x):d.focus.splice(k,1);regenIfIdle();save();render();break}
  case'sup':case'sdown':{const j=a==='sup'?i-1:i+1,n=S.splitIdx%S.split.length;[S.split[i],S.split[j]]=[S.split[j],S.split[i]];if(n===i)S.splitIdx=j;else if(n===j)S.splitIdx=i;regenIfIdle();save();render();break}
  case'sdel':S.split.splice(i,1);S.splitIdx=S.splitIdx%S.split.length;if(S.plan&&!S.plan.started)S.plan=generate(S.splitIdx);save();render();break;
  case'sadd':S.split.push({id:nid(),name:'Day '+(S.split.length+1),muscles:['chest','back'],focus:[]});save();render();break;
  case'sreset':S.split=defSplit(S.settings.days);S.splitIdx=0;if(!S.plan||!S.plan.started)S.plan=generate(0);save();render();break;
  case'snext':S.splitIdx=i;if(!S.plan||!S.plan.started)S.plan=generate(i);save();render();toast(S.split[i].name+' is up next');break;
  case'export':exportBackup();break;
  case'exact':native('LocalNotifications','changeExactNotificationSetting').then(checkExact,()=>{});break;
  case'copy':{const t=$('#tx');navigator.clipboard.writeText(t.value).then(()=>toast('Copied'),()=>{t.select();toast('Select all and copy')});break}
  case'import':gMode='json';$('#file').accept='.json,application/json';$('#file').click();break;
  case'csv':csvModal();break;
  case'fit':fitModal();break;
  case'ffile':gMode='fit';$('#file').accept='.csv,text/csv,text/comma-separated-values,application/vnd.ms-excel';$('#file').click();break;
  case'act':actModal('hot_yoga');break;
  case'atype':actModal(x,actVals());break;
  case'asave':actSave();break;
  case'dela':if(confirmKey==='dela'+x){confirmKey=null;S.acts=S.acts.filter(a=>a.id!==x);delA(x);render();toast('Activity deleted')}else{confirmKey='dela'+x;render()}break;
  case'gfile':gMode='csv';$('#file').accept='.csv,text/csv,text/comma-separated-values,application/vnd.ms-excel';$('#file').click();break;
  case'paste':textModal('Paste backup','Paste the text from an AddAPlate export. This replaces your current data.','',false);break;
  case'doimport':doImport($('#tx').value);break;
  case'wipe':if(confirmKey==='wipe'){confirmKey=null;S=fresh();S.plan=generate(0);try{localStorage.removeItem(LS+'.damaged')}catch(e){}save();render();toast('All data erased')}else{confirmKey='wipe';render()}break;
 }
});
document.addEventListener('input',ev=>{
 const t=ev.target;
 if(t.id==='pq'&&modal){modal.q=t.value;$('#pl').innerHTML=pickerHtml();return}
 if(t.dataset.w||t.dataset.r){const[i,j]=(t.dataset.w||t.dataset.r).split(':').map(Number),s=S.plan&&S.plan.items[i]&&S.plan.items[i].sets[j];if(!s||checkIdle())return;touch();
  if(t.dataset.w){const old=s.w;s.w=t.value===''?null:numW(t.value);
   // carry a changed weight down to later unchecked sets that still showed the old value
   S.plan.items[i].sets.forEach((o,k)=>{if(k>j&&!o.done&&(o.w===old||o.w==null)){o.w=s.w;const el=document.querySelector(`[data-w="${i}:${k}"]`);if(el)el.value=s.w==null?'':fmtW(s.w)}})}
  else s.r=t.value===''?null:Math.round(num(t.value)||0);
  saveLocal();clearTimeout(t._t);t._t=setTimeout(save,800);return}
 if(t.dataset.sn!=null){S.split[+t.dataset.sn].name=t.value.slice(0,40);clearTimeout(t._t);t._t=setTimeout(()=>{if(S.plan&&!S.plan.started&&S.plan.day===+t.dataset.sn)S.plan.dayName=S.split[+t.dataset.sn].name;save()},600);return}
});
document.addEventListener('change',ev=>{
 const t=ev.target;
 if(t.dataset.wm||t.dataset.wd){
  const w=S.workouts.find(x=>x.id===(t.dataset.wm||t.dataset.wd));if(!w)return;
  if(t.dataset.wm){const m=Math.round(+t.value);if(!(m>=1&&m<=1440)){t.value=w.dur||'';toast('Enter between 1 and 1440 minutes');return}w.dur=m}
  else{
   // A date typed by hand passes through half-finished years, so those are ignored.
   if(t.value<'2000-01-01')return;
   if(t.value>ymd(new Date())){toast('Pick today or an earlier day');return}
   const d=pd(t.value),o=new Date(w.ts);w.date=t.value;w.ts=new Date(d.getFullYear(),d.getMonth(),d.getDate(),o.getHours(),o.getMinutes(),o.getSeconds()).getTime();
   S.workouts.sort((a,b)=>b.ts-a.ts);regenIfIdle();
  }
  save();putW(w);t.closest('.hist').querySelector('button').innerHTML=histHead(w);return}
 if(t.id==='progsel'){progEx=t.value;drawChart();return}
 if(t.id==='imus'&&modal){const c=S.custom[modal.id];if(c){c.m=t.value||null;EX[modal.id].m=c.m}regenIfIdle();save();return}
 if(t.id==='istep'&&modal){const o=S.exOpts[modal.id]=Object.assign({},S.exOpts[modal.id]);o.step=num(t.value)>0?num(t.value):0;regenIfIdle();save();return}
 if(t.dataset.k){const k=t.dataset.k,s=S.settings;
  if(k==='unit'){changeUnit(t.value);save();render();return}
  else if(k==='days'){s.days=+t.value;S.split=defSplit(s.days);S.splitIdx=0;toast('Split reset for '+s.days+' days')}
  else s[k]=+t.value;
  regenIfIdle();save();render();return}
 if(t.dataset.p){const p=S.settings.prog,v=Math.max(0,Math.round(num(t.value)||0)),k=t.dataset.p;
  if(k==='rC0'||k==='rC1'||k==='rI0'||k==='rI1'){const arr=p[k.slice(0,2)];arr[+k[2]]=Math.max(1,v);if(arr[0]>arr[1])arr.sort((a,b)=>a-b)}else p[k]=k.startsWith('s')?Math.max(1,v):v;
  regenIfIdle();save();render();return}
});
$('#file').addEventListener('change',ev=>{const f=ev.target.files[0];if(!f)return;const g=gMode;f.text().then(t=>g==='csv'?csvImport(t):g==='fit'?fitImport(t):doImport(t));ev.target.value=''});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&modal)closeModal()});

if(!S.plan)S.plan=generate(S.splitIdx);else if(!S.plan.started&&S.plan.fv!==2)regenIfIdle();
render();
checkIdle(true);
setupInstall();
startNative();
}
