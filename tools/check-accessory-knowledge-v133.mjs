// Run from repository root: node tools/check-accessory-knowledge-v133.mjs
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const read=p=>fs.readFileSync(p,"utf8");
const json=p=>JSON.parse(read(p));
const m=json("catalog-audit/manifest.json");
const D={version:m.source.version};
for(const k of ["items","recipes","npcs","groups","stationsV41"]){
 const section=m.sections[k];
 D[k]=Object.assign({},...section.parts.map(p=>json("catalog-audit/"+p.path)));
 assert.equal(Object.keys(D[k]).length,section.count,k);
}
const ctx=vm.createContext({window:{}});
for(const file of ["preview/boss-early-v131.js","preview/accessory-knowledge-v133.js"])vm.runInContext(read(file),ctx,{filename:file});
const legacy=ctx.window.bossEarlyV131,index=ctx.window.accessoryKnowledgeV133.build(D,legacy);
const norm=x=>JSON.stringify(x);
assert.equal(index.issues.length,0);
assert.equal(index.stats.accessories,Object.values(D.items).filter(x=>x.categories.includes("accessory")).length);
assert.equal(index.stats.legacyCandidates,Object.keys(legacy.accessoryMeta).length);
assert.equal(index.stats.legacyCandidates+index.stats.held,index.stats.accessories);
let checks=0,edges=0,closures=0;
for(const n of Object.values(index.nodes)){
 const x=D.items[n.id];assert.ok(x);assert.equal(n.isAccessory,x.categories.includes("accessory"));assert.equal(n.recipes.length,x.recipes.length);checks++;
 for(const r of n.recipes){
  const o=D.recipes[r.id];assert.equal(norm(r.ingredients.map(i=>[i.id,i.quantity])),norm(o.ingredients.map(i=>[i.id,i.stack])));
  assert.equal(norm(r.stations),norm(o.tiles));assert.equal(norm(r.conditions),norm(o.conditions));assert.equal(r.output,o.stack);checks++;
  for(const i of r.ingredients){assert.ok(index.reverse[i.id]?.some(e=>e.result===n.id&&e.recipe===r.id&&e.kind==="exact"&&e.quantity===i.quantity));edges++;}
 }
}
for(const n of index.accessories){
 const a=index.upstream(n.id),b=index.upstream(n.id,{groups:true});assert.ok(!a.truncated&&!b.truncated);assert.ok(!a.ids.includes(n.id)&&!b.ids.includes(n.id));assert.ok(a.ids.every(id=>b.ids.includes(id)));closures+=2;
 if(n.recommendation.status==="legacy-candidate")assert.ok(legacy.accessoryMeta[n.id]&&legacy.proofs[n.id]);else assert.equal(n.recommendation.status,"hold");
}
assert.equal(index.search({status:"hold"}).length,index.stats.held);
assert.ok(index.search({query:"Terraspark Boots"}).some(n=>n.id==="Terraria/items/5000"));
assert.ok(index.upstream("Terraria/items/5000").ids.includes("Terraria/items/54"));
console.log(JSON.stringify({stats:index.stats,checks,edges,closures},null,2));
