import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// Test unknown and denied optional requirements independently of the optimistic coverage audit.
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);
const keys=Object.keys(R.flags),yes=Object.fromEntries(keys.map(k=>[k,true])),no=Object.fromEntries(keys.map(k=>[k,false]));
const counts={bosses:0,contexts:0,items:0,conditional:0,blockedWhenDenied:0,flagChecks:0,emptyStandardUnknown:0,emptyStandardDenied:0,emptyArmorUnknown:0,emptyArmorDenied:0};
const gaps=[],rank={'blocked':0,'conditional':1,'route-ready':2};
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords})){
 counts.bosses++;
 const ids=[...new Set([...L.jobs.flatMap(j=>[...Object.values(r.weapons[j]).flat(),...r.armor[j].flatMap(a=>a.ids)]),...r.buffs,...r.healing,...r.accessoryCandidates])];
 for(const world of L.worlds)for(const evil of ['corruption','crimson','unknown'])for(const phase of ['minimal','full']){
  counts.contexts++;const cleared=new Set(phase==='full'?r.allowed:[]),ctx={boss,world,evil,cleared};
  const cache=new Map();
  for(const id of ids){
   const acc=!!L.accessoryMeta[id]&&!L.jobs.some(j=>Object.values(r.weapons[j]).some(a=>a.includes(id)));
   const run=flags=>acc?R.evaluate(id,{...ctx,flags}):R.evaluateGear(id,{...ctx,flags});
   if(!L.proof(D,boss,id,world,new Set(),cleared)){cache.set(id,{unknown:'blocked',denied:'blocked'});continue;}
   const a=run(yes),b=run({}),c=run(no);
   for(const q of [a,b,c])assert.ok(Object.hasOwn(rank,q.state),boss+' '+id+' '+q.state);
   assert.ok(rank[a.state]>=rank[b.state]&&rank[b.state]>=rank[c.state],boss+' '+id+' flag monotonicity');
   if(b.state==='conditional'){counts.conditional++;assert.ok(b.unknown.length);for(const key of b.unknown.filter(k=>keys.includes(k))){const z=run({...yes,[key]:false});assert.ok(rank[z.state]<=rank[a.state]);assert.ok(!z.unknown.includes(key));counts.flagChecks++;}}
   if(c.state==='blocked'&&a.state!=='blocked')counts.blockedWhenDenied++;
   cache.set(id,{unknown:b.state,denied:c.state});counts.items++;
  }
  for(const job of L.jobs)for(const mode of ['unknown','denied']){
   const ok=id=>['route-ready','conditional'].includes(cache.get(id)?.[mode]);
   if(!r.weapons[job].standard.some(ok)){counts[mode==='unknown'?'emptyStandardUnknown':'emptyStandardDenied']++;gaps.push({boss,world,evil,phase,job,mode,type:'weapon'});}
   if(!r.armor[job].some(a=>a.ids.length&&a.ids.every(ok))){counts[mode==='unknown'?'emptyArmorUnknown':'emptyArmorDenied']++;gaps.push({boss,world,evil,phase,job,mode,type:'armor'});}
  }
 }
}
for(const gap of gaps)console.log(JSON.stringify({gap}));
console.log(JSON.stringify({summary:counts,optionalFlags:keys.length,scope:'all integrated bosses, three difficulties, three evil states, two progression states, unknown/denied/all-confirmed flags; includes accessory eligibility'}));
