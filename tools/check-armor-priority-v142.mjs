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
const diagnosticNames=/spooky (helmet|breastplate|leggings)|fathom swarmer|spooky wood|turtle shell|turtle (helmet|scale mail|leggings)|beetle |shroomite |spectre |plaguebringer armor|plaguebringer (helmet|carapace|greaves)|bee (headgear|breastplate|greaves)|obsidian (outlaw hat|longcoat|pants)|necromancer|necro (helmet|breastplate|greaves)|jungle (hat|shirt|pants)|snow ruffian|mollusk |forbidden |frost (helmet|breastplate|leggings)|brimflame/i;
const details=Object.entries(D.items).filter(([id,x])=>diagnosticNames.test(x.en||'')).map(([id,x])=>({id,en:x.en,ko:x.ko,registered:!!L.proofs[id],recipes:x.recipes?.map(rid=>({rid,recipe:D.recipes[rid]})),loot:x.loot?.slice(0,8)}));
for(const x of details)console.log(JSON.stringify({armorDiagnostic:x}));
fs.mkdirSync('audit-v142',{recursive:true});
fs.writeFileSync('audit-v142/armor-inventory.json',JSON.stringify({version:D.version,summary:counts,items:catalog.map(([id,x])=>({id,en:x.en,ko:x.ko,stats:x.stats,recipes:x.recipes,loot:x.loot,proof:!!L.proofs[id],listed:seen.has(id)})),details},null,2));
console.log(JSON.stringify({summary:counts,catalogArmor:catalog.length,listedArmor:seen.size,scope:'role ordering and acquisition only; class effect and performance completeness pending'}));

const bSets=[
 ['summon',T+'1832',N+'262','pumpkinMoon'],
 ['summon',C+'FathomSwarmerVisage',C+'Anahita','abyssHunt'],
 ['magic',T+'2189',N+'262',null],['magic',T+'1503',N+'262',null],
 ['ranged',T+'1546',N+'262','autohammer'],['ranged',T+'1547',N+'262','autohammer'],['ranged',T+'1548',N+'262','autohammer']
];
let armorBChecks=0;
for(const [job,head,gate,flag] of bSets)for(const boss of [N+'245',C+'PlaguebringerGoliath',N+'636',N+'370'])for(const world of L.worlds){
 const r=records[boss],ctx={boss,world,evil:'both',flags,cleared:r.allowed},set=r.armor[job].find(a=>a.ids[0]===head);
 assert.ok(set,boss+' '+head);assert.equal(L.armorRole(set,job),'class');
 for(const id of set.ids){assert.equal(R.evaluateGear(id,ctx).state,'route-ready',boss+' '+id+' '+world);assert.equal(R.evaluateGear(id,{...ctx,cleared:ctx.cleared.filter(k=>k!==gate)}).state,'blocked');armorBChecks+=2;
 if(flag){assert.equal(R.evaluateGear(id,{...ctx,flags:{...flags,[flag]:false}}).state,'blocked');armorBChecks++;}}
}
const ammoSets=records[N+'245'].armor.ranged.filter(a=>a.ammo);
for(const type of ['arrow','stake','bullet','other']){assert.equal(ammoSets.filter(a=>L.armorWeaponFit(a,'ranged',type)).length,1);armorBChecks++;}
assert.equal(ammoSets.filter(a=>L.armorWeaponFit(a,'ranged','any')).length,3);
const weaponJobs=new Map();let accessoryJobChecks=0;
for(const [boss,r] of Object.entries(records))for(const job of L.jobs)for(const id of new Set(Object.values(r.weapons[job]).flat())){if(!weaponJobs.has(id))weaponJobs.set(id,new Set());weaponJobs.get(id).add(job);}
const crossJob=[...weaponJobs].filter(([id,j])=>j.size>1).map(([id,j])=>({id,ko:D.items[id]?.ko,jobs:[...j]}));
for(const x of crossJob)console.log(JSON.stringify({crossJobWeapon:x}));
for(const [boss,r] of Object.entries(records))for(const job of L.jobs)for(const world of L.worlds){
 const ctx={boss,world,evil:'both',flags,cleared:r.allowed},bounds=L.accessoryBounds(boss,world);
 for(const type of job==='ranged'?['any','arrow','stake','bullet','other']:['any']){
 const plan=L.accessoryPlan(D,boss,world,job,'standard',bounds[1],new Set(ctx.cleared),id=>R.evaluate(id,ctx).state==='route-ready'&&R.weaponFit(id,job,type),R.recommendationPair,{style:'balanced',effort:'normal'});
 assert.ok(plan);for(const id of [...plan.slots.filter(Boolean),...plan.alternatives]){assert.ok(L.accessoryMeta[id].jobs.includes(job),boss+' '+job+' '+id);assert.ok(R.weaponFit(id,job,type));accessoryJobChecks+=2;}
 }
}
console.log(JSON.stringify({armorBChecks,accessoryJobChecks,crossJobWeapons:crossJob.length,scope:'registered weapon cross-job diagnostics and accessory job/weapon fit; not independent full damage-class proof'}));
