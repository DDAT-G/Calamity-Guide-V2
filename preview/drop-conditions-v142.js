/* V142-B2: source-specific reviewed gates. Never treat a raw report rate as a usable probability. */
(function(root){
"use strict";
const entries=[
 {item:"CalamityMod/StarbusterCore",npc:"CalamityMod/StellarCulex",boss:"CalamityMod/AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"지하 아스트랄 감염지",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Starbuster_Core",enemySource:"https://calamitymod.wiki.gg/wiki/Stellar_Culex"}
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
function message(e){return "필수 조건: "+e.condition+" · 처치 전 0% / 처치 후 "+(e.rate*100)+"% · "+e.location;}
root.dropReviewV142={entries,lookup,unresolved,message};
})(typeof window==="undefined"?globalThis:window);
