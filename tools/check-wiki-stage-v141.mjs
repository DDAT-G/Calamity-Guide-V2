import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// Independently sourced watchlist: guide 2.1.2 is NOT a 2.2.4 availability proof.
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,R=s.window.accessoryReviewV133.create(D,L,s.window.accessoryKnowledgeV133.build(D,L)),C='CalamityMod/',N='Terraria/npcs/';
const flags=Object.fromEntries(Object.keys(R.flags).map(k=>[k,true]));
const source='https://calamitymod.wiki.gg/wiki/Guide:Class_setups/Hardmode/data';
// Selected independently sourced entries, not the whole wiki table. Exact English matching; ambiguous names stay unresolved.
const batches=[
 {stage:'pre-golem',bosses:[C+'Anahita',C+'AstrumAureus',N+'245'],jobs:{melee:['Ark of the Ancients','Blighted Cleaver','Botanic Piercer','Hellkite','Vampire Knives'],ranged:['Bladedge Railbow','Blossom Flux'],magic:["Undine's Retribution",'Wasp Gun'],summon:['Desert Tiger Staff','Plantation Staff','Sand Sharknado Staff','Viral Sprout','Dreadmine Staff','Hive Pod','Staff of the Frost Hydra','Borealis Bomber','Morning Star'],rogue:['Defective Sphere']}},
 {stage:'pre-plantera',bosses:[C+'CalamitasClone',N+'262'],jobs:{summon:['Deepsea Staff','Daedalus Golem Staff','Dormant Brimseeker','Igneous Exaltation','Orthocera Shell','Cool Whip','Firecracker']}},
 {stage:'post-golem',bosses:[N+'636',N+'370',C+'PlaguebringerGoliath'],jobs:{summon:['Raven Staff','Resurrection Butterfly','Sand Sharknado Staff','Wither Blossoms Staff','Xeno Staff','Dreadmine Staff','Hive Pod'],magic:['Alula Australis','Bat Scepter','Charged Blaster Cannon','Rainbow Gun','Razorpine','Wingman']}}
];
const index=new Map();for(const [id,x] of Object.entries(D.items)){const k=(x.en||'').toLowerCase();if(k)(index.get(k)||index.set(k,[]).get(k)).push(id);}
const result=[],summary={entries:0,matched:0,unresolved:0,noProof:0,needsStageReview:0,listedAll:0},seen=new Set();
function diagnostic(id,depth=2){if(depth<0||seen.has(id))return;seen.add(id);const x=D.items[id];if(!x)return;const recipes=(x.recipes||[]).map(rid=>({rid,recipe:D.recipes[rid]}));console.log(JSON.stringify({routeDetail:{id,en:x.en,ko:x.ko,registered:!!L.proofs[id],recipes,loot:(x.loot||[]).slice(0,12)}}));if(depth)for(const {recipe} of recipes)for(const i of recipe?.ingredients||[])if(!L.proofs[i.id])diagnostic(i.id,depth-1);}
for(const b of batches)for(const [job,names] of Object.entries(b.jobs))for(const en of names){
 summary.entries++;const matches=index.get(en.toLowerCase())||[];
 if(matches.length!==1){summary.unresolved++;result.push({stage:b.stage,job,en,matches,status:'unresolved'});continue;}
 summary.matched++;const id=matches[0],x=D.items[id],proof=!!L.proofs[id];if(!proof)summary.noProof++;
 const contexts=b.bosses.map(boss=>{const r=L.hardRecords[boss];if(!r)return {boss,status:'missing-boss-record'};
  const listed=Object.values(r.weapons[job]).some(a=>a.includes(id)),cleared=r.allowed;
  const available=proof&&L.worlds.some(world=>['corruption','crimson'].some(evil=>L.proof(D,boss,id,world,new Set(),new Set(cleared))&&['route-ready','conditional'].includes(R.evaluateGear(id,{boss,world,evil,cleared,flags}).state)));
  return {boss,listed,available,status:!proof?'unreviewed-route':!available?'route-not-established':listed?'listed':'reachable-unlisted'};
 });
 if(contexts.every(c=>c.listed))summary.listedAll++;else summary.needsStageReview++;
 result.push({stage:b.stage,job,en,id,ko:x.ko,proof,contexts});
 if(!proof||contexts.some(c=>!c.available))diagnostic(id);
}
for(const row of result)console.log(JSON.stringify({wikiStage:row}));
fs.mkdirSync('audit-v141',{recursive:true});fs.writeFileSync('audit-v141/wiki-stage-review.json',JSON.stringify({source,sourceVersion:'2.1.2',catalogVersion:D.version,summary,entries:result},null,2));
let checks=0;for(const [id,job,targets,gate] of [[C+'BlossomFlux','ranged',[C+'Anahita',C+'AstrumAureus',N+'245'],N+'262'],[C+'DormantBrimseeker','summon',[C+'CalamitasClone',N+'262'],C+'BrimstoneElemental']])for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=L.hardRecords[boss],ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons[job].farm.includes(id),id);assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id);assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!==gate)}).state,'blocked');checks+=3;
}
console.log(JSON.stringify({summary,checks,errors:0,scope:'selected source-derived watchlist; missing or blocked does not imply bad weapon'}));

const additions=[
 [C+'BladedgeRailbow','ranged','standard',[C+'Anahita',C+'AstrumAureus',N+'245'],N+'262',null],
 [C+'ViralSprout','summon','standard',[C+'Anahita',C+'AstrumAureus',N+'245'],N+'262',null],
 ['Terraria/items/4679','summon','farm',[C+'Anahita',C+'AstrumAureus',N+'245'],N+'262',null],
 [C+'DefectiveSphere','rogue','farm',[C+'Anahita',C+'AstrumAureus',N+'245'],N+'262','eclipse'],
 [C+'BorealisBomber','summon','farm',[N+'245',C+'PlaguebringerGoliath',N+'636',N+'370'],C+'AstrumAureus',null],
 ['Terraria/items/2749','summon','farm',[C+'PlaguebringerGoliath',N+'636',N+'370'],N+'245','martianMadness']
];
let newChecks=0;
for(const [id,job,tier,targets,gate,flag] of additions)for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=L.hardRecords[boss],ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons[job][tier].includes(id),boss+' '+id);
 assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id+' '+world+' '+evil);
 assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!==gate)}).state,'blocked',id+' missing '+gate);
 newChecks+=3;
 if(flag){assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:false}}).state,'blocked');newChecks++;}
}
console.log(JSON.stringify({newChecks,errors:0}));

const post=[C+'PlaguebringerGoliath',N+'636',N+'370'],mid=[C+'CalamitasClone',N+'262'],afterPlantera=[C+'Anahita',C+'AstrumAureus',N+'245',...post],afterLeviathan=afterPlantera.filter(b=>b!==C+'Anahita');
const eBatch=[
 ['Terraria/items/1802','summon','farm',afterPlantera,N+'262','pumpkinMoon'],
 ['Terraria/items/1801','magic','farm',afterPlantera,N+'262','pumpkinMoon'],
 ['Terraria/items/1930','magic','farm',afterPlantera,N+'262','frostMoon'],
 ['Terraria/items/2882','magic','farm',post,N+'245','martianMadness'],
 [C+'OrthoceraShell','summon','farm',mid,C+'AquaticScourgeHead','acidRainTier2'],
 [C+'DaedalusGolemStaff','summon','standard',mid,C+'Cryogen',null],
 [C+'IgneousExaltation','summon','standard',mid,null,null],
 [C+'DreadmineStaff','summon','farm',afterLeviathan,C+'Anahita','abyssHunt'],
 [C+'UndinesRetribution','magic','farm',afterLeviathan,C+'Anahita','abyssHunt']
];
let eChecks=0;for(const [id,job,tier,targets,gate,flag] of eBatch)for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=L.hardRecords[boss],ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons[job][tier].includes(id));assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id+' '+world+' '+evil);eChecks+=2;
 if(gate){assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!==gate)}).state,'blocked',id+' missing '+gate);eChecks++;}
 if(flag){assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:false}}).state,'blocked',id+' flag '+flag);assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:undefined}}).state,'conditional',id+' unknown '+flag);eChecks+=2;}
}
for(const id of [C+'DreadmineStaff',C+'UndinesRetribution'])assert.ok(!L.proof(D,C+'Anahita',id,'expert'));
console.log(JSON.stringify({eChecks,errors:0}));

const fMid=[C+'CalamitasClone',N+'262'],fAfter=[C+'Anahita',C+'AstrumAureus',N+'245'],fPost=[C+'PlaguebringerGoliath',N+'636',N+'370'];
const fBatch=[
 [C+'ForgottenApexWand','summon',fMid,null,'sandstorm'],
 [C+'SandSharknadoStaff','summon',[...fAfter,...fPost],N+'262','greatSandShark'],
 ['Terraria/items/4911','summon',fMid,null,'blizzardHunt'],
 [C+'HivePod','summon',[N+'245',...fPost],C+'AstrumAureus',null],
 [C+'ResurrectionButterfly','summon',fPost,N+'245',null],
 ['Terraria/items/4607','summon',fAfter,N+'262','desertChest'],
 ['Terraria/items/1572','summon',fAfter,N+'262','iceChest'],
 ['Terraria/items/1260','magic',[...fAfter,...fPost],N+'262','hallowChest'],
 ['Terraria/items/1569','melee',fAfter,N+'262','crimsonChest']
];
let fChecks=0;for(const [id,job,targets,gate,flag] of fBatch)for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=L.hardRecords[boss],ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons[job].farm.includes(id));assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id+' '+world+' '+evil);fChecks+=2;
 if(gate){assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!==gate)}).state,'blocked',id+' missing '+gate);fChecks++;}
 if(flag){assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:false}}).state,'blocked',id+' flag '+flag);assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:undefined}}).state,'conditional',id+' unknown '+flag);fChecks+=2;}
}
for(const id of [C+'SandSharknadoStaff','Terraria/items/4607','Terraria/items/1572','Terraria/items/1260','Terraria/items/1569'])assert.ok(!L.proof(D,N+'262',id,'expert'));
assert.ok(!L.proof(D,C+'AstrumAureus',C+'HivePod','expert'));
console.log(JSON.stringify({fChecks,errors:0}));

const gTargets=['Terraria/npcs/657',C+'Cryogen',...L.mechs,C+'AquaticScourgeHead',C+'BrimstoneElemental',C+'CalamitasClone',N+'262'];
const gOgreTargets=gTargets.slice(2);
const gBatch=[['3052','ranged',gTargets,'hardGoblinArmy',false],['3053','magic',gTargets,'hardGoblinArmy',false],['3054','melee',gTargets,'hardGoblinArmy',false],['2584','summon',gTargets,'pirateInvasion',false],['3852','magic',gOgreTargets,'oldOnesArmyTier2',true],['3854','ranged',gOgreTargets,'oldOnesArmyTier2',true]];
let gChecks=0,gReady=0,gBlocked=0;
for(const [key,job,targets,flag,mechRequired] of gBatch){
 const id='Terraria/items/'+key;console.log(JSON.stringify({invasionDiagnostic:{id,en:D.items[id]?.en,loot:D.items[id]?.loot}}));
 for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
  const r=L.hardRecords[boss],ctx={boss,world,evil,cleared:r.allowed,flags};assert.ok(r.weapons[job].farm.includes(id));gChecks++;
  const state=R.evaluateGear(id,ctx).state;
  if(state==='route-ready'){gReady++;assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:false}}).state,'blocked');assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:undefined}}).state,'conditional');gChecks+=2;}
  else{gBlocked++;console.log(JSON.stringify({invasionBlocked:{id,boss,world,evil,state,proof:!!L.proof(D,boss,id,world,new Set(),new Set(r.allowed))}}));}
  if(mechRequired){assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>!L.mechs.includes(k))}).state,'blocked');gChecks++;}
 }
}
for(const [id,good,bad] of [['Terraria/items/3007','crimson','corruption'],['Terraria/items/3008','corruption','crimson']])for(const world of L.worlds){
 const boss=C+'Cryogen',r=L.hardRecords[boss],ctx={boss,world,cleared:r.allowed,flags,evil:good};assert.equal(R.evaluateGear(id,ctx).state,'route-ready');assert.equal(R.evaluateGear(id,{...ctx,evil:bad}).state,'blocked');gChecks+=2;
}
console.log(JSON.stringify({gChecks,gReady,gBlocked,scope:'candidate activation requires exact catalog route; unresolved routes remain hidden'}));
assert.equal(gBlocked,0,'invasion route coverage requires actual catalog confirmation');
