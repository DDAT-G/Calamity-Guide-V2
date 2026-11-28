import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',N='Terraria/npcs/',g=N+'245',c=N+'439',d=C+'AstrumDeusHead',m=N+'396',p=['517','422','507','493'].map(k=>N+k),I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);let checks=0;assert.equal(I.issues.length,0);
for(const boss of [d,m]){
 const a=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!a.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[g],[c],[d],[g,c],[g,d],[c,d],[g,c,d],[c,...p],a.allowed]){
  const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared));
  const gate=boss===m&&cleared.includes(d),craft=gate&&cleared.includes(c)&&cleared.includes(g);
  assert.equal(proof(C+'AstralOre'),gate&&cleared.includes(g));checks++;
  for(const key of ['AstralBar','AstralHelm','AstralBreastplate','AstralLeggings','AstralPike','AstralBlaster','AstralStaff']){assert.equal(proof(C+key),craft,boss+' '+world+' '+key);checks++;}
  for(const key of ['TheMicrowave','StarSputter','StarShower','StarspawnHelixStaff','RegulusRiot','HideofAstrumDeus']){assert.equal(proof(C+key),gate&&(key!=='HideofAstrumDeus'||world!=='classic'),boss+' '+world+' '+key);checks++;}
  for(const [i,ids] of [['3473','3543'],['3475','3540'],['3476','3542'],['3474','3531']].entries())for(const id of ids){assert.equal(proof(T+id),cleared.includes(c)&&cleared.includes(p[i]));checks++;}
  for(const job of L.jobs){assert.ok(a.weapons[job].standard.some(proof));assert.ok(a.armor[job].some(x=>x.ids.every(proof)));checks+=2;}
  assert.deepEqual(Array.from(L.accessoryBounds(boss,world)),world==='classic'?[5,5]:world==='expert'?[5,6]:[6,7]);assert.equal(L.slotRules(world,'hard',{heart:true,onion:true}).onion,false);checks+=2;
 }
}
assert.deepEqual(Array.from(L.accessoryMeta[C+'HideofAstrumDeus'].jobs),['melee']);
console.log(JSON.stringify({bosses:2,checks:checks+1,errors:0}));
