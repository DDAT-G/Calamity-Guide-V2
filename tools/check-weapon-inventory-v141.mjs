import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// Independent universe: the actual catalog, not the recommendation lists.
// Unknown class / acquisition is explicitly queued, never treated as impossible.
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,R=s.window.accessoryReviewV133.create(D,L,s.window.accessoryKnowledgeV133.build(D,L));
const C='CalamityMod/',T='Terraria/items/',bosses={...L.records,...L.hardRecords},flags=Object.fromEntries(Object.keys(R.flags).map(k=>[k,true]));
const categories={},byClass={},statsKeys={},itemKeys={},items=[],listed=new Map();
for(const [boss,r] of Object.entries(bosses))for(const job of L.jobs)for(const id of new Set(Object.values(r.weapons[job]).flat())){if(!listed.has(id))listed.set(id,new Map());const map=listed.get(id);if(!map.has(boss))map.set(boss,new Set());map.get(boss).add(job);}
for(const [id,x] of Object.entries(D.items)){
 for(const k of x.categories||[])categories[k]=(categories[k]||0)+1;
 if(!(x.categories||[]).includes('weapon')&&!listed.has(id))continue;
 const map=listed.get(id),knownJobs=[...new Set([...(map?.values()||[])].flatMap(z=>[...z]))];
 const acquisition=L.proofs[id]?'registered':'unreviewed';
 for(const k of Object.keys(x))itemKeys[k]=(itemKeys[k]||0)+1;
 for(const k of Object.keys(x.stats||{}))statsKeys[k]=(statsKeys[k]||0)+1;
 const row={id,en:x.en,ko:x.ko,categories:x.categories,stats:x.stats,knownJobs,acquisition,listedBosses:map?.size||0,recipes:x.recipes||[],lootSources:(x.loot||[]).map(l=>({source:l.source,kind:l.kind,conditions:l.conditions}))};
 items.push(row);
 const group=knownJobs.length?knownJobs.join('+'):'class-unreviewed';byClass[group]=(byClass[group]||0)+1;
}
assert.ok(items.some(x=>x.id===C+'PlantationStaff'));
const totals={catalogWeapons:items.length,listedAnywhere:0,neverListed:0,registeredRoute:0,unreviewedRoute:0,reachableOmissions:0,omittedUnique:0};
const omitted=new Set();
for(const row of items){
 totals[row.listedBosses?'listedAnywhere':'neverListed']++;
 totals[row.acquisition==='registered'?'registeredRoute':'unreviewedRoute']++;
 if(row.acquisition==='unreviewed')continue;
 for(const [boss,r] of Object.entries(bosses)){
  if(listed.get(row.id)?.has(boss))continue;
  const cleared=new Set(r.allowed);
  const possible=L.worlds.some(world=>['corruption','crimson'].some(evil=>L.proof(D,boss,row.id,world,new Set(),cleared)&&['route-ready','conditional'].includes(R.evaluateGear(row.id,{boss,world,evil,cleared,flags}).state)));
  if(possible){totals.reachableOmissions++;omitted.add(row.id);console.log(JSON.stringify({reviewOmission:{boss,id:row.id,knownJobs:row.knownJobs,reason:'reachable but not listed; assess relevance, not automatic recommendation'}}));}
 }
}
totals.omittedUnique=omitted.size;
const inventory=items.map(row=>({...row,reviewState:row.acquisition==='unreviewed'?'acquisition-review-needed':row.listedBosses?'recommendation-review-needed':'unlisted-review-needed'}));
fs.mkdirSync('audit-v141',{recursive:true});fs.writeFileSync('audit-v141/weapon-inventory.json',JSON.stringify({version:D.version,totals,categories,byClass,items:inventory},null,2));
console.log(JSON.stringify({summary:totals,categories,byClass,itemKeys,statsKeys,samples:items.filter(x=>[C+'PlantationStaff',T+'1157',C+'EyeOfNight'].includes(x.id))}));
for(const boss of [C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'])for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=bosses[boss],id=C+'PlantationStaff',ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons.summon.standard.includes(id));assert.ok(r.weapons.summon.farm.includes(id));assert.equal(R.evaluateGear(id,ctx).state,'route-ready');
 assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!=='Terraria/npcs/262')}).state,'blocked');
}
assert.ok(!bosses['Terraria/npcs/262'].weapons.summon.standard.includes(C+'PlantationStaff'));

const batch=[
 ['Terraria/items/757','melee','standard',['CalamityMod/Anahita','CalamityMod/AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/262'],
 [C+'VernalBolter','ranged','standard',[C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/262'],
 [C+'Photosynthesis','magic','standard',[C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/262'],
 [C+'SamsaraSlicer','rogue','standard',[C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/262'],
 [T+'4758','summon','farm',['Terraria/npcs/262',C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/657'],
 [T+'675','melee','standard',['Terraria/npcs/262',C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/125'],
 [C+'ValkyrieRay','magic','farm',['Terraria/npcs/262',C+'Anahita',C+'AstrumAureus','Terraria/npcs/245'],'Terraria/npcs/125']
];
let batchChecks=0;
for(const [id,job,tier,targets,gate] of batch)for(const boss of targets)for(const world of L.worlds)for(const evil of ['corruption','crimson']){
 const r=bosses[boss],ctx={boss,world,evil,cleared:r.allowed,flags};
 assert.ok(r.weapons[job][tier].includes(id),boss+' '+id);
 assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id+' '+world+' '+evil);
 assert.equal(R.evaluateGear(id,{...ctx,cleared:r.allowed.filter(k=>k!==gate)}).state,'blocked',id+' missing '+gate);
 batchChecks+=3;
}
for(const id of [T+'757',C+'VernalBolter',C+'Photosynthesis',C+'SamsaraSlicer'])assert.ok(!L.proof(D,'Terraria/npcs/262',id,'expert'));
console.log(JSON.stringify({batchChecks,errors:0}));

 // Integrated review: independently persisted list of raw-class reviewed additions.
 const omissionReview=JSON.parse(fs.readFileSync('catalog-audit/weapon-omission-review-01.json','utf8'));
 const stageGapReview=JSON.parse(fs.readFileSync('catalog-audit/weapon-omission-review-02.json','utf8'));
 omissionReview.rows.push(...stageGapReview.rows);
 omissionReview.counts.bossWeaponPairs+=stageGapReview.counts.bossWeaponPairs;
 omissionReview.counts.added+=stageGapReview.counts.added;
 const finalStageGapReview=JSON.parse(fs.readFileSync('catalog-audit/weapon-omission-review-03.json','utf8'));
 omissionReview.rows.push(...finalStageGapReview.rows);
 omissionReview.counts.bossWeaponPairs+=finalStageGapReview.counts.bossWeaponPairs;
 omissionReview.counts.added+=finalStageGapReview.counts.added;
 let reviewedPairs=0,routeContexts=0;
 for(const row of omissionReview.rows){
  if(row.state!=='added-pending-ci')continue;
  assert.ok(D.items[row.id]?.categories?.includes('weapon'),row.id);
  for(const boss of row.bosses){
   const r=bosses[boss];assert.ok(r.weapons[row.job].alternative.includes(row.id),boss+' '+row.id);
   for(const job of L.jobs.filter(j=>j!==row.job))assert.ok(!Object.values(r.weapons[job]).flat().includes(row.id),row.id+' wrong class '+job);
   let ready=0;
   for(const world of L.worlds)for(const evil of ['corruption','crimson']){
    const cleared=new Set(r.allowed), ctx={boss,world,evil,cleared,flags};
    if(L.proof(D,boss,row.id,world,new Set(),cleared)&&['route-ready','conditional'].includes(R.evaluateGear(row.id,ctx).state))ready++;
    routeContexts++;
   }
   assert.ok(ready>0,boss+' '+row.id+' no verified route');
   reviewedPairs++;
  }
 }
 assert.equal(reviewedPairs,omissionReview.counts.bossWeaponPairs);
 console.log(JSON.stringify({integratedOmissionReview:{items:omissionReview.counts.added,pairs:reviewedPairs,routeContexts,failures:0}}));

 // Independent assertions for newly registered boss rewards, including removal of prerequisite.
 const newBossRouteReview=JSON.parse(fs.readFileSync('catalog-audit/weapon-route-review-01.json','utf8'));
 let newPairs=0,newContexts=0,negativeContexts=0;
 for(const x of newBossRouteReview.rows){
  assert.equal(L.proofs[x.id].npc,x.npc);assert.equal(L.proofs[x.id].bag,x.bag);
  assert.ok(D.items[x.id]?.categories?.includes('weapon'));
  for(const boss of x.targets){
   const r=bosses[boss];assert.ok(r.weapons[x.job].farm.includes(x.id));assert.notEqual(boss,x.npc);
   for(const job of L.jobs.filter(j=>j!==x.job))assert.ok(!Object.values(r.weapons[job]).flat().includes(x.id));
   for(const world of L.worlds)for(const evil of ['corruption','crimson']){
    const ctx={boss,world,evil,cleared:r.allowed,flags};
    assert.ok(L.proof(D,boss,x.id,world,new Set(),new Set(r.allowed)),x.id+' '+boss+' '+world);
    assert.equal(R.evaluateGear(x.id,ctx).state,'route-ready',x.id+' '+boss+' '+world);
    newContexts++;
    if(x.npc!=='Terraria/npcs/113'){
     assert.equal(R.evaluateGear(x.id,{...ctx,cleared:r.allowed.filter(k=>k!==x.npc)}).state,'blocked',x.id+' missing '+x.npc);
     negativeContexts++;
    }
   }
   newPairs++;
  }
 }
 assert.equal(newPairs,newBossRouteReview.counts.pairs);
 console.log(JSON.stringify({newBossRouteReview:{items:newBossRouteReview.rows.length,pairs:newPairs,contexts:newContexts,negativeContexts,failures:0}}));

 // Exact-recipe additions: require real catalog proof and at least one admissible evil context in each mode.
 const recipeWeaponReview=JSON.parse(fs.readFileSync('catalog-audit/weapon-route-review-02.json','utf8'));
 let recipePairs=0,recipeContexts=0,recipeReady=0;
 for(const x of recipeWeaponReview.rows){
  const p=L.proofs[x.id];assert.equal(p.rid,x.rid);assert.deepEqual(Array.from(p.requiresAny||[]),x.requiresAny);
  assert.ok(D.items[x.id]?.categories?.includes('weapon'));
  for(const boss of x.targets){
   const r=bosses[boss];assert.ok(r.weapons[x.job].alternative.includes(x.id));
   for(const job of L.jobs.filter(j=>j!==x.job))assert.ok(!Object.values(r.weapons[job]).flat().includes(x.id));
   for(const world of L.worlds){
    assert.ok(L.proof(D,boss,x.id,world,new Set(),new Set(r.allowed)),x.id+' '+boss+' '+world);
    let possible=false;
    for(const evil of ['corruption','crimson']){
     const state=R.evaluateGear(x.id,{boss,world,evil,cleared:r.allowed,flags}).state;
     recipeContexts++;if(['route-ready','conditional'].includes(state)){possible=true;recipeReady++;}
    }
    assert.ok(possible,x.id+' '+boss+' '+world+' no admissible route');
   }
   recipePairs++;
  }
 }
 assert.equal(recipePairs,recipeWeaponReview.counts.pairs);
 console.log(JSON.stringify({recipeWeaponReview:{items:recipeWeaponReview.rows.length,pairs:recipePairs,contexts:recipeContexts,ready:recipeReady,failures:0}}));
