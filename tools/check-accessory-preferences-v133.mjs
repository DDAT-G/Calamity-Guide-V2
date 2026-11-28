import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8'));
assert.equal(D.version,'2.2.4');
const sandbox={window:{},console};vm.createContext(sandbox);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),sandbox,{filename:f});
const w=sandbox.window,L=w.bossEarlyV131,I=w.accessoryKnowledgeV133.build(D,L),R=w.accessoryReviewV133.create(D,L,I);
assert.equal(I.issues.length,0);
let plans=0,empty=0,changedStyle=0,changedEffort=0;
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const cleared of [new Set(),new Set(r.allowed),...r.allowed.map(k=>new Set([k]))])for(const world of L.worlds){
 const cache=new Map();
 const eligible=id=>{if(!cache.has(id))cache.set(id,R.evaluate(id,{boss,world,cleared,flags:{},evil:'unknown'}).state!=='blocked');return cache.get(id)};
 for(const job of L.jobs)for(const profile of ['standard','farm','alternative']){
 const [lo,hi]=L.accessoryBounds(boss,world);
 for(let n=lo;n<=hi;n++){
 const base=L.accessoryPlan(D,boss,world,job,profile,n,cleared,eligible,R.recommendationPair);
 for(const style of ['balanced','damage','survival','mobility'])for(const effort of ['normal','low','high']){
 const p=L.accessoryPlan(D,boss,world,job,profile,n,cleared,eligible,R.recommendationPair,{style,effort});
 assert.ok(p);const s=p.slots.filter(Boolean);plans++;if(s.length<n)empty++;
 assert.equal(p.slots.length,n);assert.equal(new Set(s).size,s.length);
 assert.ok(s.every(id=>eligible(id)&&L.proof(D,boss,id,world,new Set(),cleared)&&L.accessoryMeta[id].jobs.includes(job)));
 assert.ok(s.every((id,i)=>s.slice(0,i).every(other=>R.recommendationPair(id,other).allowed)));
 const different=JSON.stringify(p.slots)!==JSON.stringify(base.slots);
 if(style==='balanced'&&effort==='normal')assert.ok(!different);
 if(style!=='balanced'&&effort==='normal'&&different)changedStyle++;
 if(style==='balanced'&&effort!=='normal'&&different)changedEffort++;
 }
 }
 }
}
assert.ok(changedStyle>0&&changedEffort>0);
console.log(JSON.stringify({catalogVersion:D.version,plans,empty,changedStyle,changedEffort,errors:0},null,2));
