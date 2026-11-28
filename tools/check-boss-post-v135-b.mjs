import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',g=C+'ProfanedGuardianCommander',f=C+'Dragonfolly',p=C+'Providence',m=N+'396',c=N+'439',I=s.window.accessoryKnowledgeV133.build(D,L);assert.equal(I.issues.length,0);let checks=0;
for(const boss of [m,g,f,p]){
 const a=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!a.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[m],[c],[g],[f],[p],[c,...L.mechs],[c,...L.mechs,N+'245',N+'262',C+'Cryogen',N+'507',f],a.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared)),post=boss!==m,craft=post&&cleared.includes(c);
  for(const key of ['EmpyreanMask','EmpyreanCloak','EmpyreanCuisses','LunarKunai']){assert.equal(proof(C+key),craft,boss+' '+world+' '+key);checks++;}
  assert.equal(proof(C+'ClockworkBow'),craft&&L.mechs.some(k=>cleared.includes(k)));checks++;
  assert.equal(proof(C+'TacticalPlagueEngine'),craft&&cleared.includes(C+'PlaguebringerGoliath'));checks++;
  for(const key of ['GildedProboscis','GoldenEagle','RougeSlash','EffulgentFeather']){assert.equal(proof(C+key),boss===p&&cleared.includes(f),boss+' '+world+' '+key);checks++;}
  assert.equal(proof(C+'ProfanedCore'),[f,p].includes(boss)&&cleared.includes(g));checks++;
  for(const key of ['UelibloomOre','UelibloomBar','Bloodstone','DivineGeode','HolyCollider','MoltenAmputator']){assert.equal(proof(C+key),false);checks++;}
  for(const job of L.jobs){assert.ok(a.weapons[job].standard.some(proof));assert.ok(a.armor[job].some(x=>x.ids.every(proof)));checks+=2;}
 }
}
for(const key of ['UelibloomOre','UelibloomBar','Bloodstone','DivineGeode','HolyCollider','MoltenAmputator'])assert.ok(L.proofs[C+key].prerequisites.includes(p));
for(const key of ['Swordsplosion','UnstableCastersGauntlet','LifeAlloy'])assert.ok(L.proof(D,p,C+key,'expert',new Set(),new Set(L.hardRecords[p].allowed)),key);
console.log(JSON.stringify({bosses:4,checks:checks+9,errors:0}));
