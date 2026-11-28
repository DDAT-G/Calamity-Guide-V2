import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);
const T='Terraria/items/',C='CalamityMod/',sk='Terraria/npcs/35',ids=[T+'3016',T+'3992',T+'4002',C+'RaidersTalisman',C+'MirageMirror'];let checks=0,ready=0;
assert.ok(Object.keys(L.accessoryMeta).length>=71);assert.equal(I.issues.length,0);
for(const id of ids){assert.ok(D.items[id].categories.includes('accessory'));assert.ok(R.details(id).effect);checks+=2;}
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const world of L.worlds)for(const cleared of [[],r.allowed,r.allowed.filter(x=>x!==sk)])for(const evil of ['corruption','crimson','both','unknown'])for(const workshop of [true,false,undefined]){
 const flags={goblinArmy:workshop,tinkerer:workshop,workshop},ctx={boss,world,cleared,flags,evil};
 const work=workshop===true?'route-ready':workshop===false?'blocked':'conditional';
 const evilCr=evil==='corruption'?'blocked':evil==='unknown'?'conditional':'route-ready';
 const glove=work==='blocked'||evilCr==='blocked'?'blocked':work==='conditional'||evilCr==='conditional'?'conditional':'route-ready';
 const expected=[r.hardmode?evilCr:'blocked',r.hardmode?glove:'blocked',r.hardmode?work:'blocked',evil==='unknown'?'conditional':'route-ready',boss!==sk&&cleared.includes(sk)?work:'blocked'];
 for(let i=0;i<ids.length;i++){const q=R.evaluate(ids[i],ctx);assert.equal(q.state,expected[i],boss+' '+world+' '+ids[i]+' '+evil+' '+workshop+' '+JSON.stringify(cleared));checks++;if(q.state==='route-ready')ready++;}
}
for(const id of [T+'1321',T+'4002'])for(const type of ['arrow','stake','any','bullet','other']){assert.equal(R.weaponFit(id,'ranged',type),['arrow','stake','any'].includes(type));checks++;}
assert.equal(R.recommendationPair(T+'1321',T+'4002').allowed,false);assert.equal(R.recommendationPair(T+'897',T+'3992').allowed,false);checks+=2;
assert.ok(ready>0);console.log(JSON.stringify({newCandidates:5,checks,ready,errors:0},null,2));
