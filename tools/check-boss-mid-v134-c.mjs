import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',g=N+'245',p=C+'PlaguebringerGoliath',au=C+'AstrumAureus',sk=N+'35';let checks=0;
const I=s.window.accessoryKnowledgeV133.build(D,L);assert.equal(I.issues.length,0);
for(const boss of [g,p]){
 const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));assert.equal(r.allowed.includes(g),boss===p);
 for(const world of L.worlds)for(const cleared of [[],[au],[sk],[au,sk],[g],r.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared));
  assert.equal(proof(C+'HeavenfallenStardisk'),cleared.includes(au)&&cleared.includes(sk));checks++;
  for(const id of ['1122','1258','1295','1248','3337']){
   assert.equal(proof(T+id),boss===p&&cleared.includes(g)&&(id!=='3337'||world!=='classic'),boss+' '+world+' '+id);checks++;
  }
  for(const j of L.jobs){assert.ok(r.weapons[j].standard.some(proof));assert.ok(r.armor[j].some(x=>x.ids.every(proof)));checks+=2;}
 }
}
console.log(JSON.stringify({bosses:2,checks,errors:0}));
