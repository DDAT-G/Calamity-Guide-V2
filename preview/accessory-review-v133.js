/* V133-B1: structured conditions for existing accessory routes; qualitative effect evidence separated. */
(function(root){
"use strict";
const T="Terraria/items/", C="CalamityMod/", V="https://terraria.wiki.gg/wiki/", W="https://calamitymod.wiki.gg/wiki/";
const flagInfo={
 goblinArmy:{label:"고블린 부대 격퇴",source:V+"Goblin_Army"},
 tinkerer:{label:"고블린 땜장이 구출",source:V+"Goblin_Tinkerer"},
 workshop:{label:"땜장이의 작업대 확보",source:V+"Tinkerer's_Workshop"},
 merchant:{label:"상인 입주",source:V+"Merchant"},
 witchDoctor:{label:"주술사 입주",source:V+"Witch_Doctor"},
 night:{label:"밤에 구매",source:V+"Pygmy_Necklace"}
};
const localFlags={
 [T+"128"]:["goblinArmy","tinkerer"],[T+"110"]:["merchant"],[T+"1158"]:["witchDoctor","night"]
};
const localEvil={[T+"111"]:"corruption"};
const effects={
 [T+"54"]:["달리기 최고 속도 보조",["sprint"],V+"Hermes_Boots"],
 [T+"53"]:["공중에서 추가 점프",["doubleJump"],V+"Cloud_in_a_Bottle"],
 [T+"158"]:["낙하 피해 방지",["fallImmunity"],V+"Lucky_Horseshoe"],
 [T+"405"]:["달리기 및 짧은 비행",["sprint","shortFlight"],V+"Spectre_Boots"],
 [T+"898"]:["빠른 달리기 및 짧은 비행",["sprint","shortFlight"],V+"Lightning_Boots"],
 [T+"1862"]:["달리기·짧은 비행과 얼음 위 이동",["sprint","shortFlight","iceMobility"],V+"Frostspark_Boots"],
 [T+"223"]:["마나 소비 감소",["manaCost"],V+"Nature%27s_Gift"],
 [T+"555"]:["마나 소비 감소 및 포션 자동 사용",["manaCost","autoManaPotion"],V+"Mana_Flower"],
 [T+"4000"]:["마나 포션 자동 사용 및 마나 별 수집 보조",["manaCost","autoManaPotion","manaPickup"],V+"Magnet_Flower"],
 [T+"4001"]:["마나 포션 자동 사용 및 마나 별 생성 효과",["manaCost","autoManaPotion","manaStars"],V+"Mana_Cloak"],
 [T+"5107"]:["이동 속도와 가속·감속 보조",["moveSpeed","acceleration"],V+"Magiluminescence"],
 [T+"211"]:["근접 공격 속도 보조",["meleeSpeed"],V+"Feral_Claws"],
 [T+"897"]:["근접 공격 속도 보조",["meleeSpeed"],V+"Power_Glove"],
 [C+"ScionsCurio"]:["원거리 공격의 방사능 디버프 운용 보조",["irradiatedRanged"],W+"Scions_Curio"],
 [C+"SpiritGlyph"]:["영혼 효과를 통한 소환 공격 보조",["summonSpirit"],W+"Spirit_Glyph"],
 [C+"JellyChargedBattery"]:["미니언 공격으로 추가 에너지 구체 발생",["minionExtraHit"],W+"Jelly-Charged_Battery"],
 [C+"FrostFlare"]:["체력이 절반을 초과할 때 공격력 보조",["conditionalDamage"],W+"Frost_Flare"],
 [C+"CorrosiveSpine"]:["황산 중독 완화와 이동 보조",["sulphurProtection","moveSpeed"],W+"Corrosive_Spine"],
 [C+"RoseStone"]:["별도 공격 소환체 제공",["defensiveMinion"],W+"Rose_Stone"]
};
const sharedSource=W+"Vanilla_changes";
function create(D,legacy,index){
 const records=Object.create(null);
 const validFlags=Object.keys(flagInfo);
 const arr=x=>Array.isArray(x)?x:[];
 const exact=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const uniq=x=>[...new Set(x)];
 function routes(id,seen=new Set()){
  const p=legacy.proofs[id];if(!p||seen.has(id))return [];
  const next=new Set(seen).add(id);
  const base={item:id,kind:p.kind,source:p.source,allBosses:arr(p.prerequisites),anyBosses:arr(p.any),minMechs:p.minMechs||0,worlds:p.worlds||legacy.worlds,
   flags:uniq([...(localFlags[id]||[]),...(arr(p.tiles).includes("Terraria/TinkerersWorkbench")?["goblinArmy","tinkerer","workshop"]:[])]),evil:localEvil[id]||null,lootConditions:p.exactConditions||null,materials:[],recipe:null,note:p.note};
  if(p.kind!=="recipe")return [base];
  return [p,...(p.alternate?[p.alternate]:[])].map(q=>{
   const recipe=D.recipes[q.rid];
   if(!recipe||!D.items[id]?.recipes.includes(q.rid)||!exact(recipe.ingredients.map(i=>[i.id,i.stack]),q.ingredients))throw Error("Recipe mismatch "+id+"/"+q.rid);
   const materials=q.ingredients.map(([mat,quantity])=>{
    const choices=[mat];
    for(const [g,ids] of Object.entries(p.groupAlternatives||{}))if(D.groups[g]?.members.includes(mat))for(const alt of ids)if(D.groups[g].members.includes(alt))choices.push(alt);
    return {quantity,choices:uniq(choices).map(k=>({id:k,routes:routes(k,next)}))};
   });
   return {...base,recipe:q.rid,materials};
  });
 }
 for(const [id,m] of Object.entries(legacy.accessoryMeta)){
  if(!index.nodes[id]?.isAccessory||!legacy.proofs[id])throw Error("Missing legacy accessory "+id);
  const r=routes(id),e=effects[id];
  records[id]={id,routeStatus:"catalog-and-legacy-route",routes:r,effectStatus:e?"qualitative-index-evidence":"legacy-summary-only",effect:e?{summary:e[0],tags:e[1],sources:[e[2],...(id.startsWith(T)?[sharedSource]:[])],values:null,versionExact:false}:null,
   // No automatic new candidate approval; numerical effects and compatibility still require review.
   recommendationStatus:"legacy-candidate",family:m.family};
 }
 // Conditions are three-state. A possible route with unknown requirements is conditional, never ready.
 function evaluate(id,ctx){
  const rec=records[id];if(!rec)return {state:"unreviewed",missing:[],unknown:[]};
  if(!legacy.worlds.includes(ctx.world)||!ctx.boss||!legacy.proof(D,ctx.boss,id,ctx.world,new Set(),new Set(ctx.cleared||[])))return {state:"blocked",missing:["선행 보스·난이도·도감 경로"],unknown:[]};
  function one(route){
   let missing=[],unknown=[];
   for(const f of route.flags){const val=ctx.flags?.[f];if(val===false)missing.push(f);else if(val!==true)unknown.push(f);}
   if(route.evil&&ctx.evil!==route.evil&&ctx.evil!=="both"){if(!ctx.evil||ctx.evil==="unknown")unknown.push("evil:"+route.evil);else missing.push("evil:"+route.evil);}
   for(const mat of route.materials){
    const choices=mat.choices.flatMap(c=>c.routes.map(one));
    const best=choose(choices);missing.push(...best.missing);unknown.push(...best.unknown);
   }
   return {state:missing.length?"blocked":unknown.length?"conditional":"route-ready",missing:uniq(missing),unknown:uniq(unknown)};
  }
  function choose(choices){
   if(!choices.length)return {state:"conditional",missing:[],unknown:["material-route"]};
   return choices.sort((a,b)=>({"route-ready":0,conditional:1,blocked:2}[a.state]-{"route-ready":0,conditional:1,blocked:2}[b.state])||a.unknown.length-b.unknown.length||a.missing.length-b.missing.length)[0];
  }
  return choose(rec.routes.map(one));
 }
 function label(k){return flagInfo[k]?.label||(k==="evil:corruption"?"오염지대 그림자 구체 획득 경로":k==="material-route"?"재료 세부 획득 경로":k);}
 return {records,evaluate,label,flags:flagInfo};
}
root.accessoryReviewV133={create};
})(typeof window==="undefined"?globalThis:window);
