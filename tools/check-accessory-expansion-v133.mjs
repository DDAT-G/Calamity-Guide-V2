import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);
const T='Terraria/items/',bee='Terraria/npcs/222',mana=['982','1595','2221'].map(x=>T+x),honey=[T+'1132',T+'4007'],flags={goblinArmy:true,tinkerer:true,workshop:true};let checks=0,ready=0;
assert.equal(Object.keys(L.accessoryMeta).length,62);assert.equal(I.issues.length,0);
for(const id of [...mana,...honey]){assert.ok(D.items[id].categories.includes('accessory'));assert.ok(R.details(id).effect);checks+=2;}
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const world of L.worlds)for(const cleared of [[],r.allowed,r.allowed.filter(x=>x!==bee)])for(const evil of ['corruption','crimson','unknown'])for(const f of [flags,{...flags,workshop:false},{}]){
 const ctx={boss,world,cleared,flags:f,evil};
 for(const id of [...mana,...honey]){
  const q=R.evaluate(id,ctx),p=L.proof(D,boss,id,world,new Set(),new Set(cleared));checks++;
  if(q.state==='route-ready')ready++;
  if(!p)assert.equal(q.state,'blocked');
  if(mana.includes(id)){assert.deepEqual(Array.from(L.accessoryMeta[id].jobs),['magic']);const expected=evil==='crimson'||f.workshop===false?'blocked':evil==='unknown'||f.workshop!==true?'conditional':'route-ready';assert.equal(q.state,expected);checks++;}
  else {const permitted=boss!==bee&&r.allowed.includes(bee)&&cleared.includes(bee);const expected=!permitted?'blocked':id===T+'1132'?'route-ready':f.workshop===false?'blocked':f.workshop!==true?'conditional':'route-ready';assert.equal(q.state,expected);checks++;}
 }
}
assert.ok(ready>0);
assert.equal(R.recommendationPair(T+'1595',T+'2221').allowed,false);assert.equal(R.recommendationPair(T+'1132',T+'4007').allowed,false);assert.equal(R.recommendationPair(T+'3212',T+'4007').allowed,false);
console.log(JSON.stringify({newCandidates:5,checks:checks+3,ready,errors:0},null,2));
