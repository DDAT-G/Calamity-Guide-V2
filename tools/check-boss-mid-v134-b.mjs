import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,T='Terraria/items/',C='CalamityMod/',lev=C+'Anahita',au=C+'AstrumAureus',pl='Terraria/npcs/262',I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);let checks=0;
assert.equal(I.issues.length,0);
for(const boss of [lev,au]){const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);for(const world of L.worlds)for(const cleared of [[],L.mechs,[pl], [...L.mechs,pl], [...L.mechs,pl,lev],r.allowed]){
const set=new Set(cleared),proof=id=>!!L.proof(D,boss,id,world,new Set(),set),p=cleared.includes(pl),m=L.mechs.every(k=>cleared.includes(k));
for(const id of ['3018','1255','758','1155','1178','1157'].map(k=>T+k)){assert.equal(proof(id),p,boss+' '+world+' '+id);checks++;}
for(const id of ['PerennialBar','ReaverHeadTank','ReaverHeadMobility','ReaverScaleMail','ReaverCuisses'].map(k=>C+k)){assert.equal(proof(id),p&&m,boss+' '+world+' '+id);checks++;}
assert.equal(proof(T+'674'),m);assert.equal(proof(T+'3336'),p&&world!=='classic');checks+=2;
for(const id of ['Greentide','Leviatitan','Atlantis','GastricBelcherStaff','LeviathanTeeth','PearlofEnthrallment','TheCommunity'].map(k=>C+k)){const expected=boss===au&&cleared.includes(lev);assert.equal(proof(id),expected,boss+' '+world+' '+id);if(L.accessoryMeta[id])assert.equal(R.evaluate(id,{boss,world,cleared,flags:{},evil:'unknown'}).state,expected?'route-ready':'blocked');checks++;}
for(const j of L.jobs){assert.ok(r.weapons[j].standard.some(proof));assert.ok(r.armor[j].some(x=>x.ids.every(proof)));checks+=2;}
}}
console.log(JSON.stringify({bosses:2,checks,errors:0}));
