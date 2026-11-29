import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// V140-A: audit every integrated boss against the shipped 2.2.4 catalog.
// This checks route coverage, not DPS, actual ownership, or gameplay effectiveness.
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8'));
const sandbox={window:{},console};vm.createContext(sandbox);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),sandbox,{filename:f});
const L=sandbox.window.bossEarlyV131,I=sandbox.window.accessoryKnowledgeV133.build(D,L),R=sandbox.window.accessoryReviewV133.create(D,L,I);
assert.equal(D.version,'2.2.4');assert.equal(I.issues.length,0);
const records={...L.records,...L.hardRecords},tiers=['standard','farm','alternative'],allFlags=Object.fromEntries(Object.keys(R.flags).map(k=>[k,true]));
const totals={bosses:Object.keys(records).length,contexts:0,weaponChecks:0,armorChecks:0,supportChecks:0,emptyStandard:0,emptyArmor:0,conditionalWeapons:0,blockedWeapons:0,missingRefs:0,duplicates:0,unreachableCandidates:0,exceptions:0};
const issues=[],refIssues=new Set(),reached=new Set(),declared=new Set(),supportReached=new Set(),supportDeclared=new Set();
const note=(kind,boss,detail)=>issues.push({kind,boss,...detail});
for(const [boss,r] of Object.entries(records)){
 assert.ok(D.npcs[boss],boss);assert.ok(!r.allowed.includes(boss),boss+' self-gate');
 const gateIds=new Set(r.allowed);for(const gate of gateIds)if(!D.npcs[gate])note('missing-gate',boss,{gate});
 const refs=[];
 for(const job of L.jobs){
  for(const tier of tiers){
   const ids=r.weapons[job][tier];assert.ok(Array.isArray(ids),boss+' '+job+' '+tier);
   if(new Set(ids).size!==ids.length){totals.duplicates++;note('duplicate-weapons',boss,{job,tier});}
   for(const id of ids){refs.push(id);declared.add(boss+'|'+job+'|'+id);}
  }
  for(const set of r.armor[job])refs.push(...set.ids);
 }
 refs.push(...r.buffs,...r.healing,...Object.values(r.classBuffs||{}).flat());for(const id of new Set([...r.buffs,...r.healing,...Object.values(r.classBuffs||{}).flat()]))supportDeclared.add(boss+'|'+id);
 for(const id of new Set(refs))if(!D.items[id]||!L.proofs[id]){const key=boss+'|'+id;if(!refIssues.has(key)){refIssues.add(key);totals.missingRefs++;note('missing-item-or-proof',boss,{id,item:!!D.items[id],proof:!!L.proofs[id]});}}
 const stats={boss,stage:r.postMoon?'postMoon':r.hardmode?'hard':'pre',emptyStandard:0,emptyArmor:0,contexts:0};
 for(const world of L.worlds)for(const evil of ['corruption','crimson'])for(const phase of ['minimal','full']){
  const cleared=new Set(phase==='full'?r.allowed:[]),ctx={boss,world,evil,cleared,flags:allFlags};totals.contexts++;stats.contexts++;
  const cache=new Map();
  const evaluate=id=>{
   if(cache.has(id))return cache.get(id);
   let state='blocked';
   if(L.proof(D,boss,id,world,new Set(),cleared)){
    try{state=R.evaluateGear(id,ctx).state;}catch(e){totals.exceptions++;note('gear-exception',boss,{id,world,evil,phase,message:String(e)});}
   }
   cache.set(id,state);return state;
  };
  const usable=id=>['route-ready','conditional'].includes(evaluate(id));
  for(const job of L.jobs){
   for(const tier of tiers)for(const id of new Set(r.weapons[job][tier])){
    const state=evaluate(id);totals.weaponChecks++;
    if(state==='blocked')totals.blockedWeapons++;else if(state==='conditional')totals.conditionalWeapons++;
    if(usable(id))reached.add(boss+'|'+job+'|'+id);
   }
   const standard=r.weapons[job].standard.filter(usable);
   if(!standard.length){totals.emptyStandard++;stats.emptyStandard++;note('empty-standard',boss,{world,evil,phase,job});}
   const sets=r.armor[job];totals.armorChecks+=sets.length;
   if(!sets.some(set=>set.ids.length&&set.ids.every(usable))){totals.emptyArmor++;stats.emptyArmor++;note('empty-armor',boss,{world,evil,phase,job});}
  }
  for(const id of new Set([...r.buffs,...r.healing,...Object.values(r.classBuffs||{}).flat()])){totals.supportChecks++;if(usable(id))supportReached.add(boss+'|'+id);}
 }
 console.log(JSON.stringify({bossCoverage:stats}));
}
for(const key of declared)if(!reached.has(key)){totals.unreachableCandidates++;const [boss,job,id]=key.split('|');note('unreachable-weapon',boss,{job,id});}
for(const key of supportDeclared)if(!supportReached.has(key)){const [boss,id]=key.split('|');note('unreachable-support',boss,{id});}
for(const issue of issues)console.log(JSON.stringify({issue}));
console.log(JSON.stringify({summary:totals,uniqueWeaponCandidates:declared.size,reachableWeaponCandidates:reached.size,supportCandidates:supportDeclared.size,reachableSupport:supportReached.size,scope:'integrated records; both evil routes, 3 difficulties, minimal/full gates; all optional flags true'}));
// Coverage gaps are diagnostics, not automatically proven bugs. Missing references and route exceptions are hard errors.
assert.equal(totals.exceptions,0,'gear route exceptions');
assert.equal(totals.missingRefs,0,'missing item/proof references');
assert.equal(supportReached.size,supportDeclared.size,'unreachable potion/support candidate');
