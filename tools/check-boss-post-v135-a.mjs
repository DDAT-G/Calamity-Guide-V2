import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',g=C+'ProfanedGuardianCommander',f=C+'Dragonfolly',m=N+'396',c=N+'439',p=['517','422','507','493'].map(k=>N+k),I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);let checks=0;assert.equal(I.issues.length,0);
for(const boss of [m,g,f]){
 const a=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!a.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[m],[g],[c],...p.map(k=>[c,k]),[c,...p],a.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared)),post=boss!==m,craft=post&&cleared.includes(c);
  for(const id of ['3460','3063','3065','3389','1553','3930','3541','3570','3569','3571'].map(k=>T+k).concat(C+'UtensilPoker')){assert.equal(proof(id),post,boss+' '+world+' '+id);checks++;}
  assert.equal(proof(T+'4954'),post&&world!=='classic');assert.equal(proof(T+'3467'),craft);assert.equal(proof(C+'UnholyEssence'),post);assert.equal(proof(C+'ProfanedShard'),craft);checks+=4;
  assert.equal(proof(C+'WarbanneroftheRighteous'),boss===f&&cleared.includes(g)&&world!=='classic');checks++;
  for(const [i,head] of [2763,2757,2760,3381].entries())for(let n=0;n<3;n++){assert.equal(proof(T+String(head+n)),craft&&cleared.includes(p[i]),boss+' '+world+' armor '+head);checks++;}
  assert.deepEqual(Array.from(L.accessoryBounds(boss,world)),post?(world==='classic'?[5,6]:world==='expert'?[5,7]:[6,7]):(world==='classic'?[5,5]:world==='expert'?[5,6]:[6,7]));checks++;
  for(const job of L.jobs){assert.ok(a.weapons[job].standard.some(proof));assert.ok(a.armor[job].some(x=>x.ids.every(proof)));checks+=2;}
 }
}
assert.equal(R.recommendationPair(T+'4954',T+'2609').allowed,false);
const opts=L.slotOptions('expert','postMoon');assert.equal(opts.find(x=>x.value==='6-onion').onion,true);assert.equal(opts.find(x=>x.value==='6').heart,true);
console.log(JSON.stringify({bosses:3,checks:checks+3,errors:0}));
