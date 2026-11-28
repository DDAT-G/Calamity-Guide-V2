import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',N='Terraria/npcs/',p=C+'Providence',bosses=['StormWeaverHead','CeaselessVoid','Signus'].map(k=>C+k),I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);assert.equal(I.issues.length,0);let checks=0;
for(const boss of bosses){
 const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[p],[N+'439'],r.allowed,r.allowed.filter(k=>k!==p)]){
  const has=id=>!!L.proof(D,boss,C+id,world,new Set(),new Set(cleared));
  for(const id of ['TarragonHeadMelee','TarragonHeadRanged','TarragonHeadMagic','TarragonHeadSummon','TarragonHeadRogue','TarragonBreastplate','TarragonLeggings','TarragonWings','TarragonThrowingDart','ElysianWings','ElysianAegis','HolyCollider','BurningRevelation','TelluricGlare','BlissfulBombardier','PristineFury','PurgeGuzzler','DazzlingStabberStaff','MoltenAmputator']){
   if(!cleared.includes(p)||cleared===r.allowed){assert.equal(has(id),cleared===r.allowed,boss+' '+world+' '+id);checks++;}
  }
  assert.equal(has(({[bosses[0]]:'ArmoredShell',[bosses[1]]:'DarkPlasma',[bosses[2]]:'TwistingNether'})[boss]),false);checks++;
  for(const job of L.jobs){assert.ok(r.weapons[job].standard.some(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared))));assert.ok(r.armor[job].some(x=>x.ids.every(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared)))));checks+=2;}
 }
 for(const k of ['ElysianWings','ElysianAegis','TarragonWings'])assert.ok(r.accessoryCandidates.includes(C+k));
}
assert.equal(R.recommendationPair(C+'ElysianWings',C+'TarragonWings').allowed,false);
assert.ok(!L.hardRecords[bosses[0]].weapons.summon.farm.includes(C+'DazzlingStabberStaff'));
for(const k of ['TarragonHeadMelee','ElysianWings','ElysianAegis','TarragonWings'])assert.equal(!!L.proof(D,p,C+k,'expert',new Set(),new Set(L.hardRecords[p].allowed)),false);
console.log(JSON.stringify({bosses:3,checks,errors:0}));
