import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',T='Terraria/items/',N='Terraria/npcs/',boss=C+'DevourerofGodsHead',r=L.hardRecords[boss],I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);assert.equal(I.issues.length,0);let checks=0;
const ids=[T+'935',C+'SandSharkToothNecklace',C+'ReaperToothNecklace',C+'BadgeofBravery',T+'2220',C+'SigilofCalamitas',C+'StarbusterCore',C+'StarTaintedGenerator',C+'VampiricTalisman'];
for(const world of L.worlds){const has=(id,cleared)=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared));for(const id of ids){assert.ok(has(id,r.allowed),id+' '+world);assert.ok(!has(id,[]),id+' no gates');checks+=2;}
 for(const [id,gate] of [[T+'935',N+'134'],[C+'SandSharkToothNecklace',N+'262'],[C+'ReaperToothNecklace',C+'Polterghast'],[C+'ReaperToothNecklace',C+'Anahita'],[C+'BadgeofBravery',C+'Providence'],[C+'SigilofCalamitas',C+'CalamitasClone'],[C+'StarbusterCore',C+'AstrumAureus'],[C+'StarTaintedGenerator',C+'AstrumAureus'],[C+'StarTaintedGenerator',C+'AquaticScourgeHead'],[C+'VampiricTalisman',C+'CalamitasClone']]){assert.ok(!has(id,r.allowed.filter(k=>k!==gate)),id+' '+gate);checks++;}
 for(const [id,flag] of [[C+'SandSharkToothNecklace','greatSandShark'],[C+'ReaperToothNecklace','abyssHunt'],[C+'VampiricTalisman','eclipse'],[C+'StarTaintedGenerator','acidRainTier2']]){const q=R.evaluate(id,{boss,world,cleared:new Set(r.allowed),flags:{[flag]:false},evil:'both'});assert.equal(q.state,'blocked',id+' '+flag);checks++;}
}
for(const [a,b] of [[C+'ReaperToothNecklace',C+'SandSharkToothNecklace'],[C+'StarTaintedGenerator',C+'NuclearFuelRod'],[C+'StarTaintedGenerator',C+'StarbusterCore'],[C+'StarTaintedGenerator',C+'JellyChargedBattery']]){assert.equal(R.recommendationPair(a,b).allowed,false);checks++;}
// Rotten Dogtooth is a surface-night pre-hardmode drop, not a Solar Eclipse reward.
for(const world of L.worlds){
 const earlyBoss=C+'Crabulon',ctx={boss:earlyBoss,world,cleared:[N+'4'],flags:{eclipse:false},evil:'unknown'};
 assert.equal(R.evaluate(C+'RottenDogtooth',ctx).state,'route-ready','Rotdog must not require eclipse');checks++;
 const late={boss,world,cleared:r.allowed,flags:{eclipse:false},evil:'both'};
 assert.equal(R.evaluate(C+'VampiricTalisman',late).state,'blocked','Bat Wing and Solar Veil still require eclipse');checks++;
}
console.log(JSON.stringify({items:ids.length,checks,errors:0}));
