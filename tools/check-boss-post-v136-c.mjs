import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',T='Terraria/items/',N='Terraria/npcs/',boss=C+'DevourerofGodsHead',r=L.hardRecords[boss],I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);assert.equal(I.issues.length,0);let checks=0;
const ids=[T+'1845',T+'1167',T+'1864',C+'StatisBlessing',C+'StatisCurse',C+'SilencingSheath',C+'DarkMatterSheath',T+'936',T+'1343',T+'3015',T+'4005'];
for(const world of L.worlds){const has=(id,cleared)=>!!L.proof(D,boss,id,world,new Set(),new Set(cleared));for(const id of ids){assert.ok(has(id,r.allowed),world+' full '+id);assert.ok(r.accessoryCandidates.includes(id),id);checks+=2;}
for(const [id,gate] of [[T+'1845',N+'262'],[C+'StatisBlessing',N+'262'],[C+'StatisCurse',N+'493'],[C+'DarkMatterSheath',N+'439'],[T+'936',N+'134'],[T+'1343',N+'245'],[T+'4005',N+'262']]){assert.ok(!has(id,r.allowed.filter(k=>k!==gate)),world+' gate '+id);checks++;}
for(const [id,flag] of [[C+'StatisBlessing','pumpkinMoon'],[C+'StatisCurse','hardGoblinArmy'],[C+'StatisBlessing','jungleWitchDoctor'],[C+'StatisBlessing','dryad']]){assert.equal(R.evaluate(id,{boss,world,cleared:r.allowed,flags:{[flag]:false},evil:'both'}).state,'blocked');checks++;}
for(const gate of [N+'13',N+'266']){assert.ok(has(C+'SilencingSheath',[gate]));checks++;}assert.ok(!has(C+'SilencingSheath',[]));checks++;}
for(const [a,b] of [[C+'StatisCurse',C+'StatisBlessing'],[C+'StatisCurse',T+'1158'],[C+'DarkMatterSheath',C+'RuinMedallion'],[T+'1343',T+'936']]){assert.equal(R.recommendationPair(a,b).allowed,false);checks++;}
console.log(JSON.stringify({items:ids.length,checks,errors:0}));