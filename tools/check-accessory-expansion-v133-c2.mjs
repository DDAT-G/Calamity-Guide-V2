import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);
const C='CalamityMod/',eye='Terraria/npcs/4',aq=C+'AquaticScourgeHead',ids=['LuxorsGift','RottenDogtooth','TheFirstShadowflame','NuclearFuelRod'].map(x=>C+x);let checks=0,ready=0;
assert.ok(Object.keys(L.accessoryMeta).length>=66);assert.equal(I.issues.length,0);
for(const id of ids){assert.ok(D.items[id].categories.includes('accessory'));assert.ok(R.details(id).effect);checks+=2;}
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const world of L.worlds)for(const cleared of [[],r.allowed,r.allowed.filter(x=>x!==eye),r.allowed.filter(x=>x!==aq),r.allowed.filter(x=>!L.mechs.includes(x))])for(const event of [true,false,undefined]){
 const flags={hardGoblinArmy:event,acidRainTier2:event},ctx={boss,world,cleared,flags,evil:'unknown'};
 const expected=['route-ready',boss!==eye&&cleared.includes(eye)?'route-ready':'blocked',r.hardmode?(event===true?'route-ready':event===false?'blocked':'conditional'):'blocked',r.hardmode&&boss!==aq&&cleared.includes(aq)&&L.mechs.some(x=>cleared.includes(x))?(event===true?'route-ready':event===false?'blocked':'conditional'):'blocked'];
 for(let i=0;i<ids.length;i++){const q=R.evaluate(ids[i],ctx);assert.equal(q.state,expected[i],boss+' '+world+' '+ids[i]+' '+JSON.stringify(cleared));checks++;if(q.state==='route-ready')ready++;}
}
assert.ok(ready>0);assert.equal(R.recommendationPair(C+'NuclearFuelRod',C+'JellyChargedBattery').allowed,false);assert.equal(R.recommendationPair(C+'NuclearFuelRod',C+'StarTaintedGenerator').allowed,false);checks+=2;
console.log(JSON.stringify({newCandidates:4,checks,ready,errors:0},null,2));
