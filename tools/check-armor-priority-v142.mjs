import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,R=s.window.accessoryReviewV133.create(D,L,s.window.accessoryKnowledgeV133.build(D,L)),records={...L.records,...L.hardRecords},flags=Object.fromEntries(Object.keys(R.flags).map(k=>[k,true]));
const C='CalamityMod/',T='Terraria/items/',N='Terraria/npcs/',counts={bosses:Object.keys(records).length,builds:0,classSets:0,commonSets:0,unreviewedSets:0,wrongClass:0,orderingErrors:0,contexts:0,noClassAvailable:0},seen=new Set();
for(const [boss,r] of Object.entries(records))for(const job of L.jobs){
 counts.builds++;const list=r.armor[job];let last=-1;
 for(const a of list){const role=L.armorRole(a,job),rank=['class','common','unreviewed'].indexOf(role);
 if(role==='wrong-class')counts.wrongClass++;if(rank<last)counts.orderingErrors++;last=rank;
 counts[role==='class'?'classSets':role==='common'?'commonSets':'unreviewedSets']++;
 if(role==='unreviewed')console.log(JSON.stringify({unknownArmor:{boss,job,ids:a.ids,label:a.label}}));
 a.ids.forEach(id=>seen.add(id));
 }
 for(const world of L.worlds)for(const phase of ['minimal','full']){counts.contexts++;const ctx={boss,world,evil:'both',flags,cleared:phase==='full'?r.allowed:[]};if(!list.some(a=>L.armorRole(a,job)==='class'&&a.ids.every(id=>L.proof(D,boss,id,world,new Set(),new Set(ctx.cleared))&&R.evaluateGear(id,ctx).state==='route-ready'))){counts.noClassAvailable++;console.log(JSON.stringify({classGap:{boss,job,world,phase}}));}}
}
const golem=N+'245',r=records[golem],tiki=[T+'1159',T+'1160',T+'1161'];
for(const world of L.worlds){const ctx={boss:golem,world,evil:'both',flags,cleared:r.allowed};assert.ok(r.armor.summon.some(a=>a.ids.join('|')===tiki.join('|')&&a.role==='class'));for(const id of tiki){assert.equal(R.evaluateGear(id,ctx).state,'route-ready');assert.equal(R.evaluateGear(id,{...ctx,cleared:ctx.cleared.filter(k=>k!==N+'262')}).state,'blocked');assert.equal(R.evaluateGear(id,{...ctx,cleared:ctx.cleared.filter(k=>k!==N+'222')}).state,'blocked');}}
assert.equal(L.armorRole(r.armor.summon.find(a=>a.ids[0]===C+'ReaverHeadTank'),'summon'),'common');
assert.equal(counts.wrongClass,0);assert.equal(counts.orderingErrors,0);
const catalog=Object.entries(D.items).filter(([id,x])=>x.categories?.includes('armor'));
const diagnosticNames=/spooky (helmet|breastplate|leggings)|fathom swarmer|spooky wood|turtle (helmet|scale mail|leggings)|beetle |shroomite |spectre |plaguebringer armor|plaguebringer (helmet|carapace|greaves)|bee (headgear|breastplate|greaves)|obsidian (outlaw hat|longcoat|pants)|necromancer|necro (helmet|breastplate|greaves)|jungle (hat|shirt|pants)|snow ruffian|mollusk |forbidden |frost (helmet|breastplate|leggings)|brimflame/i;
const details=Object.entries(D.items).filter(([id,x])=>diagnosticNames.test(x.en||'')).map(([id,x])=>({id,en:x.en,ko:x.ko,registered:!!L.proofs[id],recipes:x.recipes?.map(rid=>({rid,recipe:D.recipes[rid]})),loot:x.loot?.slice(0,8)}));
for(const x of details)console.log(JSON.stringify({armorDiagnostic:x}));
fs.mkdirSync('audit-v142',{recursive:true});
fs.writeFileSync('audit-v142/armor-inventory.json',JSON.stringify({version:D.version,summary:counts,items:catalog.map(([id,x])=>({id,en:x.en,ko:x.ko,stats:x.stats,recipes:x.recipes,loot:x.loot,proof:!!L.proofs[id],listed:seen.has(id)})),details},null,2));
console.log(JSON.stringify({summary:counts,catalogArmor:catalog.length,listedArmor:seen.size,scope:'role ordering and acquisition only; class effect and performance completeness pending'}));
