/* V128 pilot: existing V115 guide, advanced/4/2/0–2. No new difficulty or phase claims. */
window.bossCombatDataV128={
 "CalamityMod/DevourerofGodsHead":{
   source:"guide-structured-v115.js · advanced/4/2/0–2",
   readiness:"센티널·프로비던스·폴터가스트 등 선행 진행을 마친 경로 기준 · 획득 확인과 전투 성능 검증은 별도",
   parts:[["머리","DevourerofGodsHead"],["몸통","DevourerofGodsBody"],["꼬리","DevourerofGodsTail"]],
   classes:{
     melee:{weapons:["BansheeHook","HolyCollider"],helmet:"BloodflareHeadMelee",accessories:["ReaperToothNecklace"]},
     ranged:{weapons:["DaemonsFlame","TelluricGlare"],helmet:"BloodflareHeadRanged",accessories:["ReaperToothNecklace"]},
     magic:{weapons:["GhastlyVisage","FatesReveal"],helmet:"BloodflareHeadMagic",accessories:["ReaperToothNecklace"]},
     summon:{weapons:["EtherealSubjugator","DazzlingStabberStaff"],helmet:"BloodflareHeadSummon",accessories:["StarTaintedGenerator","StatisCurse"]},
     rogue:{weapons:["GhoulishGouger","MoltenAmputator"],helmet:"BloodflareHeadRogue",accessories:["VampiricTalisman","ReaperToothNecklace"]}
   },
   movement:["VoidStriders","ElysianWings","ElysianAegis"],
   expertAccessories:["Affliction"],
   strategy:"머리 충돌과 레이저가 사망 원인인지 구분해 이동과 회피를 점검합니다. 공격 성능은 약점 명중과 생존을 함께 비교합니다.",
   weakness:"기존 심화 공략은 몸통의 높은 피해 감소 때문에 머리와 꼬리를 주요 공격 대상으로 안내합니다. 정확한 피해 감소율 및 면역 목록은 별도 확인 필요.",
   arena:"긴 이동 공간과 대시·비행을 확보하고 머리와 레이저 회피를 고려합니다. 구체적인 크기 및 설치물은 검증 전입니다."
 }
};

// Acquisition review is scoped to Calamity 2.2.4 and the intended pre-DoG route.
// It is not a DPS ranking or a claim that a particular weapon drops every kill.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"];
 d.acquisition={
   version:"2.2.4", target:"CalamityMod/DevourerofGodsHead",
   prerequisiteBosses:["CalamityMod/Providence","CalamityMod/Polterghast","CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","Terraria/npcs/4"],
   routeSource:"https://calamitymod.wiki.gg/wiki/The_Devourer_of_Gods",
   proofs:{}
 };
 const p=d.acquisition.proofs;
 for(const id of ["BansheeHook","DaemonsFlame","GhastlyVisage","EtherealSubjugator","GhoulishGouger"]){
   p[id]={kind:"drop",prerequisites:["CalamityMod/Polterghast"],npc:"CalamityMod/Polterghast",bag:"CalamityMod/PolterghastBag",source:"https://calamitymod.wiki.gg/wiki/Polterghast",note:"폴터가스트 처치 보상 · 클래식 직접 드롭 / 전문가·마스터 보물 가방 · 개별 무기는 확정 드롭 아님",review:"acquisition-only"};
 }
 for(const [id,rid,a,b,c] of [["BloodflareHeadMelee",3274,25,10,2],["BloodflareHeadRanged",3275,25,10,2],["BloodflareHeadMagic",3276,25,10,2],["BloodflareHeadSummon",3277,25,10,2],["BloodflareHeadRogue",3278,25,10,2],["BloodflareBodyArmor",3279,50,20,4],["BloodflareCuisses",3280,35,15,3]]){
   p[id]={kind:"recipe",recipe:rid,ingredients:[["CalamityMod/Bloodstone",a],["CalamityMod/BloodOrb",b],["CalamityMod/RuinousSoul",c]],station:"Terraria/MythrilAnvil",prerequisites:["CalamityMod/Providence","CalamityMod/Polterghast","Terraria/npcs/4"],source:"https://calamitymod.wiki.gg/wiki/Bloodflare_armor",note:"프로비던스 이후 Bloodstone, 크툴루의 눈 이후 블러드 문 Blood Orb, 폴터가스트 Ruinous Soul · 하드모드 모루",review:"acquisition-only"};
 }
})();

// Document-reviewed facts, not runtime measurements. Do not extrapolate to secret seeds, Boss Rush, multiplayer or configuration overrides.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"];
 d.combat={
   version:"2.2.4",scope:"일반 월드·기본 설정 기준 문서값. 실제 게임 및 난이도 조합별 소스 검증 전.",
   source:"https://calamitymod.wiki.gg/wiki/The_Devourer_of_Gods",
   patch:"https://calamitymod.wiki.gg/wiki/2.2.0",
   drSource:"https://calamitymod.wiki.gg/wiki/Damage_reduction",
   spawn:{item:"CalamityMod/CosmicWorm",description:"우주 벌레로 소환. 시간대·장소 제한 없음.",route:"센티널 3종·폴터가스트 이후 권장. 권장 진행 순서는 필수 소환 조건과 다름."},
   normalLife:{classic:750000,expert:1200000,master:1530000},
   parts:{
     DevourerofGodsHead:{contact:{classic:235,expert:470,master:705},defense:50},
     DevourerofGodsBody:{contact:{classic:120,expert:240,master:360},defense:70,dr:92.5},
     DevourerofGodsTail:{contact:{classic:100,expert:200,master:300},defense:50}
   },
   phases:[
     {id:"first",label:"1페이즈",text:"소환 직후에는 공중을 선회하는 상태로 시작하며 이후 공격적으로 돌진하는 상태와 교대합니다."},
     {id:"transition",label:"전환 구간",text:"포털을 통한 전환이 있습니다. 전환 체력과 무적 시간은 버전별 자료 대조가 끝날 때까지 표시하지 않습니다."},
     {id:"final",label:"2페이즈",text:"포털에서 돌진하는 공격과 투사체·레이저 공격에 대응해야 합니다. 세부 반복 횟수와 체력별 변화는 검증 중입니다."}
   ],
   limitations:["공식 전략 문서는 현재 버전 미갱신 경고가 있어 전환 체력·최적 세팅 근거에서 제외.","부위별 등록 체력은 공유 보스 체력과 다르므로 합산하지 않음.","리벤전스·데스의 월드 조합별 수치는 미확정.","비밀 시드·보스 러시·멀티플레이 및 설정에 따른 보정은 별도."]
 };
 d.weakness="몸통은 기본 문서 기준 피해 감소율 92.5%이며 머리와 꼬리를 우선 조준하는 것이 유리합니다. 면역 및 무기별 별도 피해 보정은 검증 중입니다.";
})();
