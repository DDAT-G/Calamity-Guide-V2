import fs from 'node:fs';
import vm from 'node:vm';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);vm.runInContext(fs.readFileSync('preview/boss-early-v131.js','utf8'),s);
const L=s.window.bossEarlyV131,records={...L.records,...L.hardRecords},bossIds=new Set(Object.keys(records)),items=[],sources=new Map(),listed=new Set(Object.values(records).flatMap(r=>[...L.jobs.flatMap(j=>[...Object.values(r.weapons[j]).flat(),...r.armor[j].flatMap(a=>a.ids)]),...r.accessoryCandidates]));
const summary={equipment:0,withLoot:0,withRecipes:0,withoutRecordedLootOrRecipe:0,npcSources:0,itemSources:0,otherSources:0,unreviewedLootEquipment:0};
for(const [id,x] of Object.entries(D.items)){
 if(!(x.categories||[]).some(c=>['weapon','armor','accessory'].includes(c)))continue;
 summary.equipment++;const loot=x.loot||[],recipes=x.recipes||[],registered=!!L.proofs[id];
 if(loot.length){summary.withLoot++;if(!registered)summary.unreviewedLootEquipment++;}
 if(recipes.length)summary.withRecipes++;if(!loot.length&&!recipes.length)summary.withoutRecordedLootOrRecipe++;
 const row={id,en:x.en,ko:x.ko,categories:x.categories,registered,listed:listed.has(id),recipes,loot:loot.map(l=>({source:l.source,kind:l.kind,conditions:l.conditions,rate:l.rate,label:l.label}))};
 items.push(row);
 for(const l of row.loot){const key=l.kind+'|'+l.source;if(!sources.has(key))sources.set(key,{kind:l.kind,source:l.source,label:l.label,knownBossRecord:bossIds.has(l.source),items:[]});sources.get(key).items.push({id,registered,listed:row.listed,conditions:l.conditions,rate:l.rate});}
}
for(const r of sources.values()){summary[r.kind==='npc'?'npcSources':r.kind==='item'?'itemSources':'otherSources']++;}
const grouped=[...sources.values()].map(r=>({...r,unreviewed:new Set(r.items.filter(i=>!i.registered).map(i=>i.id)).size})).sort((a,b)=>b.unreviewed-a.unreviewed);
fs.mkdirSync('audit-v141',{recursive:true});fs.writeFileSync('audit-v141/equipment-loot.json',JSON.stringify({version:D.version,summary,items,sources:grouped},null,2));
console.log(JSON.stringify({summary,topUnreviewedSources:grouped.slice(0,25).map(({items,...r})=>({...r,itemCount:new Set(items.map(i=>i.id)).size})),scope:'all catalog weapons/armor/accessories; distinct unreviewed items per source, not verified event or progression; missing loot/recipe means external acquisition still needs review'}));
