import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',g=N+'245',p=C+'PlaguebringerGoliath',e=N+'636',f=N+'370',I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);let checks=0;
assert.equal(I.issues.length,0);
const scoria=['ScoriaBar','HydrothermicHeadMelee','HydrothermicHeadRanged','HydrothermicHeadMagic','HydrothermicHeadSummon','HydrothermicHeadRogue','HydrothermicArmor','HydrothermicSubligar','HellfireFlamberge','FaultLine','ContinentalGreatbow','Helstorm','SubductionSlicer','ForbiddenSun','HadalMantle'];
for(const boss of [g,p,e,f]){
 const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[g],[p],[e],[...L.mechs,g],[...L.mechs,g,p],r.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared)),sc=boss!==g&&cleared.includes(g)&&L.mechs.filter(m=>cleared.includes(m)).length>=2;
  for(const id of scoria){assert.equal(proof(C+id),sc,boss+' '+world+' '+id);checks++;}
  for(const id of ['Virulence','Malevolence','PlagueStaff','FuelCellBundle','TheSyringe','Malachite']){assert.equal(proof(C+id),[e,f].includes(boss)&&cleared.includes(p),boss+' '+world+' '+id);checks++;}
  for(const id of ['4923','4953','4952','4715','4914','4989']){assert.equal(proof(T+id),boss===f&&cleared.includes(e)&&(id!=='4989'||world!=='classic'),boss+' '+world+' '+id);checks++;}
  for(const job of L.jobs){assert.ok(r.weapons[job].standard.some(proof));assert.ok(r.armor[job].some(a=>a.ids.every(proof)));checks+=2;}
 }
}
assert.equal(R.recommendationPair(C+'HadalMantle',T+'785').allowed,false);assert.equal(R.recommendationPair(C+'HadalMantle',T+'4989').allowed,true);
console.log(JSON.stringify({bosses:4,checks:checks+2,errors:0}));
