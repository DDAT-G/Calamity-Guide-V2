import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',clone=C+'CalamitasClone',plan='Terraria/npcs/262';let checks=0;
for(const boss of [clone,plan]){
 const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],L.mechs.slice(0,1),L.mechs.slice(0,2),L.mechs,[...r.allowed]]){
 const proof=id=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared)),num=L.mechs.filter(k=>cleared.includes(k)).length;
 for(const id of [T+'1225',T+'1006',T+'1228',T+'1229',T+'368',T+'578',T+'4678',T+'559',T+'553',T+'558',T+'4873',T+'551',T+'552',C+'HallowedRune']){assert.equal(proof(id),num===3,boss+' '+world+' '+id+' '+num);checks++;}
 for(const id of [T+'495',T+'2535']){assert.equal(proof(id),cleared.includes(L.mechs[0]),boss+' '+world+' '+id);checks++;}
 assert.equal(proof(C+'SpearofPaleolith'),num>=2);checks++;
 for(const id of ['Oblivion','Animosity','LashesofChaos'].map(k=>C+k)){assert.equal(proof(id),boss===plan&&cleared.includes(clone));checks++;}
 for(const job of L.jobs){assert.ok(r.weapons[job].standard.some(proof));assert.ok(r.armor[job].some(x=>x.ids.every(proof)));checks+=2;}
 }
}
console.log(JSON.stringify({bosses:2,checks,errors:0}));
