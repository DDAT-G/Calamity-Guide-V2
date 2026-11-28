import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);
const T='Terraria/items/',C='CalamityMod/',ids=[C+'RoverDrive',T+'3200',T+'3990',T+'399',T+'1250',T+'554',T+'862'];let checks=0,ready=0;
assert.ok(Object.keys(L.accessoryMeta).length>=78);assert.equal(I.issues.length,0);
for(const id of ids){assert.ok(D.items[id].categories.includes('accessory'));assert.ok(R.details(id).effect);checks+=2;}
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const world of L.worlds)for(const cleared of [[],r.allowed])for(const workshop of [true,false,undefined]){
 const flags={goblinArmy:workshop,tinkerer:workshop,workshop,merchant:workshop},ctx={boss,world,cleared,flags,evil:'both'},work=workshop===true?'route-ready':workshop===false?'blocked':'conditional';
 const expected=['route-ready','route-ready',work,work,work,r.hardmode?'route-ready':'blocked',r.hardmode?work:'blocked'];
 for(let i=0;i<ids.length;i++){const q=R.evaluate(ids[i],ctx);assert.equal(q.state,expected[i],boss+' '+world+' '+ids[i]+' '+workshop);checks++;if(q.state==='route-ready')ready++;}
}
for(const [a,b] of [[T+'554',T+'862'],[T+'159',T+'399'],[T+'158',T+'1250'],[T+'54',T+'3990'],[T+'53',T+'399']]){assert.equal(R.recommendationPair(a,b).allowed,false);checks++;}
assert.ok(ready>0);console.log(JSON.stringify({newCandidates:7,checks,ready,errors:0},null,2));
