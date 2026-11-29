/* V142-B2: source-specific reviewed gates. Never treat a raw report rate as a usable probability. */
(function(root){
"use strict";
const entries=[
 {item:"CalamityMod/StarbusterCore",npc:"CalamityMod/StellarCulex",boss:"CalamityMod/AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"지하 아스트랄 감염지",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Starbuster_Core",enemySource:"https://calamitymod.wiki.gg/wiki/Stellar_Culex"},
 {item:"CalamityMod/HivePod",npc:"CalamityMod/Astraglomerate",boss:"CalamityMod/AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"지하 아스트랄 감염지",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Hive_Pod",enemySource:"https://calamitymod.wiki.gg/wiki/Astraglomerate"},
 {item:"CalamityMod/AbyssShocker",npc:"CalamityMod/MirageJelly",boss:"Terraria/npcs/35",condition:"스켈레트론 처치 이후에만 드롭",location:"심연 3층",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Abyss_Shocker",enemySource:"https://calamitymod.wiki.gg/wiki/Mirage_Jelly"}
];
const lambda="CalamityMod.DropHelper+LambdaDropRuleCondition";
function lookup(item,npc,r){
 const e=entries.find(x=>x.item===item&&x.npc===npc);
 return e&&r?.conditions?.length===1&&r.conditions[0]===lambda&&Math.abs(r.rate-e.rate)<1e-8?e:null;
}
function unresolved(r,labels){
 const conditions=Array.isArray(r?.conditions)?r.conditions:[];
 return conditions.some(c=>c===lambda||!Object.prototype.hasOwnProperty.call(labels||{},c))||r?.simple!==true;
}
// Only share exact source + exact condition matches. Recommendation prerequisites may be conservative, not universal.
function recommendationEvidence(item,npc,r,proofs){
 const p=proofs?.[item],c=r?.conditions||[];
 if(!p||p.kind!=="enemy"||p.npc!==npc||!Array.isArray(p.exactConditions)||c.includes(lambda)||p.exactConditions.length!==c.length||!c.every(k=>p.exactConditions.includes(k)))return null;
 return {note:p.note,source:p.source,prerequisites:p.prerequisites||[]};
}
function message(e){return "필수 조건: "+e.condition+" · 처치 전 0% / 처치 후 "+(e.rate*100)+"% · "+e.location;}
root.dropReviewV142={entries,lookup,unresolved,message,recommendationEvidence};
})(typeof window==="undefined"?globalThis:window);
