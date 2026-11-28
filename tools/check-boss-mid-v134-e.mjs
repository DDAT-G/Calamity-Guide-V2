import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',f=N+'370',r=C+'RavagerBody',c=N+'439',d=C+'AstrumDeusHead',p=['517','422','507','493'].map(k=>N+k),I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);let checks=0;assert.equal(I.issues.length,0);
for(const boss of [f,r,c,d]){
 const a=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!a.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[f],[r],[c],...p.map(k=>[c,k]),p,[c,...p],a.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared));
  for(const id of ['2611','2624','2622','2623','2621','2609'].map(k=>T+k).concat([C+'DukesDecapitator',C+'BrinyBaron'])){assert.equal(proof(id),boss!==f&&cleared.includes(f),boss+' '+world+' '+id);checks++;}
  for(const key of ['UltimusCleaver','RealmRavager','Hematemesis','SpikecragStaff','CraniumSmasher','CorpusAvertor','FleshTotem','BloodPact']){assert.equal(proof(C+key),[c,d].includes(boss)&&cleared.includes(r)&&(key!=='BloodPact'||world!=='classic'),boss+' '+world+' '+key);checks++;}
  for(const [i,ids] of [['3473','3543'],['3475','3540'],['3476','3542'],['3474','3531']].entries())for(const id of ids){assert.equal(proof(T+id),boss===d&&cleared.includes(c)&&cleared.includes(p[i]),boss+' '+world+' '+id);checks++;}
  assert.equal(proof(T+'3549'),boss===d&&cleared.includes(c));checks++;
  for(const job of L.jobs){assert.ok(a.weapons[job].standard.some(proof));assert.ok(a.armor[job].some(x=>x.ids.every(proof)));checks+=2;}
 }
}
assert.equal(R.recommendationPair(T+'2609',C+'HadalMantle').allowed,false);
console.log(JSON.stringify({bosses:4,checks:checks+1,errors:0}));
