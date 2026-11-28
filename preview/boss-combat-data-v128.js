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

// V128 gear review: verified acquisition paths are independent of unmeasured combat rankings.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],p=d.acquisition.proofs,C="CalamityMod/";
 const prov=C+"Providence",polt=C+"Polterghast";
 const make=(npc,bag,source,note)=>({kind:"drop",prerequisites:[npc],npc,bag,source,note,review:"acquisition-only"});
 for(const [id,url] of [["HolyCollider","Holy_Collider"],["TelluricGlare","Telluric_Glare"],["DazzlingStabberStaff","Dazzling_Stabber_Staff"],["MoltenAmputator","Molten_Amputator"]])p[id]=make(prov,C+"ProvidenceBag","https://calamitymod.wiki.gg/wiki/Providence","프로비던스 보상 · 클래식 직접 드롭 / 전문가 이상 보물 가방 · 이미 보유하면 추가 파밍 없이 사용 가능");
 p.FatesReveal=make(polt,C+"PolterghastBag","https://calamitymod.wiki.gg/wiki/Fate%27s_Reveal","폴터가스트 보상 · 개별 무기 확정 드롭 아님");
 for(const [id,url] of [["ElysianWings","Elysian_Wings"],["ElysianAegis","Elysian_Aegis"]])p[id]={kind:"direct",prerequisites:[prov],npc:prov,source:"https://calamitymod.wiki.gg/wiki/"+url,note:"프로비던스 처치 보상 · 도감에서 조건 없는 직접 드롭 확인",review:"acquisition-only"};
 p.Affliction={kind:"expertBag",prerequisites:[polt],npc:polt,bag:C+"PolterghastBag",source:"https://calamitymod.wiki.gg/wiki/Affliction",note:"전문가 이상 월드에서 폴터가스트 보물 가방 · 클래식 현재 월드 내 획득 불가",review:"acquisition-only"};
 p.CalamarisLament={kind:"gatedEnemy",prerequisites:[polt],npc:C+"ColossalSquid",condition:"Drops: After defeating the Polterghast",source:"https://calamitymod.wiki.gg/wiki/Calamari%27s_Lament",note:"폴터가스트 처치 이후 심연 대왕 오징어 드롭 · 등록값과 문서 모두 약 33.33% · 심연 원정 필요",review:"acquisition-only"};
 d.buildProfiles={
  melee:{standard:["BansheeHook"],alternative:["HolyCollider"],farm:[]},
  ranged:{standard:["DaemonsFlame"],alternative:["TelluricGlare"],farm:[]},
  magic:{standard:["GhastlyVisage","FatesReveal"],alternative:[],farm:[]},
  summon:{standard:["EtherealSubjugator"],alternative:["DazzlingStabberStaff"],farm:["CalamarisLament"]},
  rogue:{standard:["GhoulishGouger"],alternative:["MoltenAmputator"],farm:[]}
 };
 d.gearReview={
  BansheeHook:{role:"근접 창 · 관통 공격 후보",reason:"2.2.0 패치에서 창 자체가 관통 저항 예외로 명시됨. 접근 시 머리 충돌 위험과 실제 명중률을 비교해야 함.",source:"https://calamitymod.wiki.gg/wiki/2.2.0"},
  DaemonsFlame:{role:"원거리 활",reason:"여러 화살과 폭발하는 화염을 발사. 이동 중 조준과 탄약을 고려하며, 몸통 관통만으로 성능을 판단하지 않음.",source:"https://calamitymod.wiki.gg/wiki/Daemon%27s_Flame"},
  GhastlyVisage:{role:"유도 마법",reason:"유도 에너지로 이동 중 조준 부담을 줄일 가능성이 있음. 등록 마나 비용 36으로 마나 관리와 머리·꼬리 명중 여부를 비교.",source:"https://calamitymod.wiki.gg/wiki/Ghastly_Visage"},
  FatesReveal:{role:"마법 화염",reason:"플레이어를 따라오는 화염을 생성. 실제 전투에서 원하는 부위에 명중하는지 확인 필요.",source:"https://calamitymod.wiki.gg/wiki/Fate%27s_Reveal"},
  EtherealSubjugator:{role:"소환 무기",reason:"미니언을 소환해 회피 중 공격을 유지할 수 있는 후보. 보스 부위별 실측 피해는 미검증.",source:"https://calamitymod.wiki.gg/wiki/Ethereal_Subjugator"},
  GhoulishGouger:{role:"로그 무기",reason:"2.2.0 공격력·발사 동작 변경 이력 확인. 스텔스 일격과 연속 투척의 실제 전투 효율 비교 필요.",source:"https://calamitymod.wiki.gg/wiki/History:Ghoulish_Gouger"},
  HolyCollider:{role:"기존 근접 대안",reason:"충전 공격과 잔류 화염을 활용하는 근거리 무기. 기존 보유 시 비교하며 접근 위험 때문에 상위 성능으로 단정하지 않음.",source:"https://calamitymod.wiki.gg/wiki/Holy_Collider"},
  CalamarisLament:{role:"추가 심연 파밍 소환 후보",reason:"폴터가스트 이후 선택 파밍. 기본 소환 무기보다 강하다고 확정하지 않으며 실측 비교 후 고성능 등급 결정.",source:"https://calamitymod.wiki.gg/wiki/Calamari%27s_Lament"},
  ElysianAegis:{role:"대시·넉백 방지",reason:"방어력 5와 대시 기능 제공. 대시 무적을 믿고 보스 머리를 향해 돌진하지 않도록 주의.",source:"https://calamitymod.wiki.gg/wiki/Elysian_Aegis"},
  ElysianWings:{role:"비행 이동",reason:"날개 슬롯용 이동 장비. 다른 날개와 중복 착용을 추천하지 않음.",source:"https://calamitymod.wiki.gg/wiki/Elysian_Wings"},
  Affliction:{role:"전문가 이상 생존·공격 보조",reason:"전문가 이상 보상이며 현재 월드 자체 획득 기준으로 클래식에서 숨김.",source:"https://calamitymod.wiki.gg/wiki/Affliction"}
 };
 d.movement=["ElysianWings","ElysianAegis"];
 d.readiness="프로비던스·폴터가스트 처치 이후, 신들의 포식자 첫 처치 전 기준 · 획득 경로 확인 / 최적 성능은 검증 중";
 d.dropRateReview="폴터가스트/프로비던스 선택 무기 확률: 공식 위키 25%·33.33%, 도감 추출값 약 26.91%·34.17%로 불일치. 확정 확률 표기 보류.";
})();

// V128: accessible fallback class accessories and preparation supplies.
// Full ID keys for vanilla items; short keys remain supported for Calamity.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],p=d.acquisition.proofs,C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/";
 const eye=N+"4",wall=N+"113",skeletron=N+"35",moon=N+"396",prov=C+"Providence";
 d.acquisition.prerequisiteBosses.push(wall,skeletron,moon);
 const emblem={melee:[T+"490","근접"],ranged:[T+"491","원거리"],magic:[T+"489","마법"],summon:[T+"2998","소환"],rogue:[C+"RogueEmblem","로그"]};
 d.classFallbacks={};
 for(const [job,[id,label]] of Object.entries(emblem)){
   const k=id.startsWith(C)?id.slice(C.length):id;
   d.classFallbacks[job]=[id];
   p[k]={kind:"drop",prerequisites:[wall],npc:wall,bag:T+"3324",source:job==="rogue"?"https://calamitymod.wiki.gg/wiki/Rogue_Emblem":"https://calamitymod.wiki.gg/wiki/Wall_of_Flesh",note:"월 오브 플레시 직접 드롭(클래식) 또는 보물 가방(전문가 이상) · 이미 보유한 직업 문장을 활용",review:"acquisition-only"};
   d.gearReview[k]={role:label+" 공격 보조 대안",reason:"해당 직업 공격력 보조. 현 시점 최종 장신구가 아니라 더 좋은 장신구가 준비되지 않았을 때 사용하는 기존 장비 대안.",source:p[k].source};
 }
 const buffs=[
  ["292",198,5,"방어 보조","방어력 보조로 피격 피해를 줄이는 준비 물약."],
  ["289",192,5,"체력 재생","회피 중 체력 재생을 보조."],
  ["290",194,5,"이동 보조","지상 이동 보조. 실제 이동 속도는 장비와 지형에 따라 다름."],
  ["2346",255,15,"피해 감소","피격 피해 완화. 칼라미티 피해 감소의 실제 합산 방식과 구분."],
  ["2345",253,15,"최대 체력","최대 체력 보조. 보스 공격 자체를 회피하는 것을 대체하지 않음."],
  ["2349",261,15,"공격력 보조","공격력 강화용. 블러드 오브 제작 경로는 월드 악성 지형에 따른 낚시 재료를 우회."],
  ["2347",259,15,"치명타 보조","치명타가 적용되는 공격에 사용. 일반 소환 미니언에는 일괄 추천하지 않음."],
  ["293",201,10,"마나 재생","마법 직업의 지속 공격 보조."],
  ["294",203,10,"마법 공격","마법 공격력 보조."],
  ["303",223,10,"활 공격","활과 화살 사용 시 후보. 총기에는 해당 효과를 기대하지 않음."],
  ["2344",251,5,"탄약 절약","탄약 소모 감소. 탄약 사용 무기에서 선택."],
  ["2328",249,15,"소환 슬롯","미니언 수 보조. 현재 소환 슬롯에 맞춰 다시 소환."]
 ];
 for(const [id,recipe,orbs,role,reason] of buffs){
   p[T+id]={kind:"bloodOrbPotion",recipe,orbs,prerequisites:[eye,skeletron],source:"https://calamitymod.wiki.gg/wiki/Blood_Orb",note:"병에 담은 물 1개 + 블러드 오브 "+orbs+"개 · 던전에서 확보하는 연금술 탁자 · 크툴루의 눈 이후 블러드 문 드롭 경로",review:"acquisition-only"};
   d.gearReview[T+id]={role,reason,source:"https://terraria.wiki.gg/wiki/Buff_potions"};
 }
 d.buffCommon=["292","289","290","2346","2345","2349"].map(x=>T+x);
 d.buffByClass={melee:[T+"2347"],ranged:[T+"2347",T+"303",T+"2344"],magic:[T+"2347",T+"293",T+"294"],summon:[T+"2328"],rogue:[T+"2347"]};
 p.SupremeHealingPotion={kind:"supremePotion",recipe:4409,prerequisites:[moon,prov],source:"https://calamitymod.wiki.gg/wiki/Supreme_Healing_Potion",note:"슈퍼 치유 물약 4 + Bloodstone 3 → 4개 · 설치된 병. 슈퍼 치유 물약은 상급 치유 물약과 천체 파편 4종으로 제작, Bloodstone은 프로비던스 이후 획득.",review:"acquisition-only"};
 d.gearReview.SupremeHealingPotion={role:"회복 물약",reason:"체력 250 회복. 피격 위험이 큰 전투에서 준비할 회복 수단. 회복 재사용 대기시간을 고려.",source:"https://calamitymod.wiki.gg/wiki/Recovery_potions"};
 d.healing=[C+"SupremeHealingPotion"];
 d.reforge={
 source:"https://calamitymod.wiki.gg/wiki/Modifiers",
 common:["피격으로 사망한다면 방어를 보조하는 Warding부터 비교.","회피가 안정적이면 Menacing의 공격력 보조를 비교. 모든 슬롯을 같은 옵션으로 맞추는 것을 강제하지 않음.","Lucky는 치명타 적용 공격에 한해 비교. 일반 소환 미니언에 일괄 적용하지 않음."],
 rogue:"스텔스 일격 위주라면 Silent 계열의 효과도 비교할 수 있음. 정확한 최적 비율은 실측 전 확정하지 않음.",
 note:"무기별 최고 수식어는 무기 유형 및 적용 가능한 옵션 검증 후 등록. 단일 재련을 최적으로 단정하지 않음."
 };
})();

// V128 chained accessory review: one complete, explicitly checked route per item.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],p=d.acquisition.proofs,C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/";
 const mech=[N+"113",N+"134",N+"125",N+"127"],sand=[...mech,N+"262",C+"GreatSandShark"],reaper=[...sand,C+"Anahita",C+"Polterghast"];
 d.acquisition.prerequisiteBosses.push(...new Set(reaper.filter(x=>!d.acquisition.prerequisiteBosses.includes(x))));
 p[T+"935"]={kind:"avengerChain",prerequisites:mech,source:"https://terraria.wiki.gg/wiki/Avenger_Emblem",note:"월 오브 플레시 직업 문장 1개 + 기계 보스 영혼 3종 각 5개 · 고블린 부대 격퇴 후 고블린 땜장이에게 구매한 작업대",review:"acquisition-only"};
 p.SandSharkToothNecklace={kind:"sandChain",prerequisites:sand,source:"https://calamitymod.wiki.gg/wiki/Recipes/Tinkerer%27s_Workshop",note:"상어 이빨 목걸이 + 복수자의 문장 + Grand Scale · 플랜테라 이후 거대 모래 상어 처치 및 땜장이 작업대 필요",review:"acquisition-only"};
 p.ReaperToothNecklace={kind:"reaperChain",prerequisites:reaper,source:"https://calamitymod.wiki.gg/wiki/RTN",note:"모래 상어 이빨 목걸이 + 사신의 이빨 6 + Depth Cells 20 · 레비아탄과 아나히타, 폴터가스트 이후 심연 파밍 및 플랜테라 이후 거대 모래 상어 · 땜장이 작업대",review:"acquisition-only"};
 d.gearReview[T+"935"]={role:"기존 공통 공격 장신구 대안",reason:"상위 합성 재료이기도 함. 이미 직업 문장을 합성에 소비했다면 동일 아이템을 별도 슬롯에 동시에 보유한다고 가정하지 않음.",source:p[T+"935"].source};
 d.gearReview.SandSharkToothNecklace={role:"기존 공격 장신구 대안",reason:"사신의 이빨 목걸이의 하위 장비. 상위 목걸이와 동시에 장착하도록 권장하지 않음.",source:p.SandSharkToothNecklace.source};
 d.gearReview.ReaperToothNecklace={role:"추가 파밍 공격 장신구",reason:"문서 및 2.1.0·2.2.0 패치 기준 공격력 20% 증가, 방어 관통 30. 방어 관통이 보스의 피해 감소율을 제거한다는 뜻은 아님. 2.2.2부터 Depth Cells 20개로 변경. 심연 탐사 비용과 생존 슬롯을 비교.",source:"https://calamitymod.wiki.gg/wiki/RTN"};
 d.slotGuide={sources:["https://calamitymod.wiki.gg/wiki/Accessories","https://calamitymod.wiki.gg/wiki/Celestial_Onion","https://calamitymod.wiki.gg/wiki/2.1.0","https://terraria.wiki.gg/wiki/Demon_Heart"],note:"일반 캐릭터·단일 월드의 문 로드 이후 기준. 실제 사용한 악마의 심장과 천상의 양파에 맞춰 선택하세요. 클래식 5~6, 전문가 5~7, 마스터 6~7. 2.1.0부터 마스터에서 심장 미사용 시 양파가 심장 슬롯을 해금할 수 있습니다.",roles:["비행","대시","직업 공격","추가 공격 또는 생존","생존 보조","추가 역할","추가 역할"],offense:[T+"935",C+"SandSharkToothNecklace",C+"ReaperToothNecklace"]};
})();

// V128 class-specific accessory candidates, independently reviewed acquisition routes.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],p=d.acquisition.proofs,C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/";
 const mech=[N+"113",N+"134",N+"125",N+"127"];
 const guardian=C+"ProfanedGuardianCommander",signus=C+"Signus",provi=C+"Providence";
 d.acquisition.prerequisiteBosses.push(...[guardian].filter(x=>!d.acquisition.prerequisiteBosses.includes(x)));
 const proof=(id,kind,prerequisites,source,note,extra={})=>p[id]={kind,prerequisites,source,note,review:"acquisition-only",...extra};
 proof("BadgeofBravery","badgeChain",[...mech,provi],"https://calamitymod.wiki.gg/wiki/Badge_of_Bravery","전사의 문장 1 + Uelibloom Bar 12 · 하드모드 모루. 프로비던스 이후 블룸 슬라임으로 광석 48개 확보 가능, 아다만타이트/티타늄 용광로에서 제련.");
 proof("WarbanneroftheRighteous","expertDirect",[guardian],"https://calamitymod.wiki.gg/wiki/Warbanner_of_the_Righteous","부정한 수호자 명령의 수호자 드롭 · 전문가 이상 전용.",{npc:guardian,worlds:["expert","master"]});
 proof(T+"1321","quiver",[N+"113"],"https://calamitymod.wiki.gg/wiki/Vanilla_changes","하드모드 스켈레톤 궁수 드롭. 칼라미티 변경표와 도감 등록값 5% 일치. 활 사용 시에만 선택.");
 proof(T+"2220","celestialChain",mech,"https://terraria.wiki.gg/wiki/Celestial_Emblem","천상의 자석(하늘/창공 크레이트) + 복수자의 문장 · 땜장이 작업대. 기계 보스 3종 처치 및 고블린 땜장이 확보.");
 proof(T+"1845","pumpkinScroll",[N+"262"],"https://terraria.wiki.gg/wiki/Necromantic_Scroll","플랜테라 이후 호박 달 이벤트 탄식하는 나무 드롭. 호박 30 + 엑토플라즘 5로 이벤트 소환 아이템 제작(2.2.4 등록법). 밤에 사용. 웨이브별 확률 차이로 고정 확률 미표기.");
 proof("SpectralVeil","expertBag",[signus],"https://calamitymod.wiki.gg/wiki/Spectral_Veil","시그너스 보물 가방 · 전문가 이상 전용.",{npc:signus,bag:C+"SignusBag",worlds:["expert","master"]});
 const r=d.gearReview;
 r.BadgeofBravery={role:"근접 공격 후보",reason:"근접 공격력과 치명타 확률을 각각 10% 보조하는 문서값. 전사의 문장을 소비하여 제작하므로 두 장비를 동시에 기본 구성에 넣지 않음.",source:p.BadgeofBravery.source};
 r.WarbanneroftheRighteous={role:"근거리 전투 선택 후보",reason:"적과의 거리에 따라 피해 보조 효과가 달라짐. 머리 충돌 회피를 우선하고 근접 유지가 불안정하면 다른 장신구 선택.",source:p.WarbanneroftheRighteous.source};
 r[T+"1321"]={role:"활 특화 공격 보조",reason:"화살을 쓰는 무기에 적용. 활이 아닌 원거리 무기를 사용하면 원거리 문장 등으로 교체.",source:"https://terraria.wiki.gg/wiki/Magic_Quiver"};
 r[T+"2220"]={role:"마법 공격·마나 별 회수",reason:"마법 공격 보조와 마나 별 회수 범위를 제공. 직접적인 회복이나 마나 무한 효과는 아님.",source:p[T+"2220"].source};
 r[T+"1845"]={role:"소환 슬롯·공격 보조",reason:"추가 미니언 슬롯을 사용하는 소환 직업 후보. 호박 달 파밍 비용을 고려.",source:p[T+"1845"].source};
 r.SpectralVeil={role:"로그 회피 선택 후보",reason:"전용 키로 최대 스텔스의 25%를 사용해 순간이동. 스텔스 공격과 자원을 공유하므로 무조건 사용할 장비는 아님.",source:p.SpectralVeil.source};
 d.classUpgrades={melee:[C+"BadgeofBravery",C+"WarbanneroftheRighteous"],ranged:[T+"1321"],magic:[T+"2220"],summon:[T+"1845"],rogue:[C+"SpectralVeil"]};
 d.slotGuide.roleNote="직업 공격 슬롯은 조건을 충족하는 전용 장신구 또는 기존 문장 중 하나를 선택. 추가 공격 슬롯에서 합성 하위 장비를 중복 권장하지 않으며, 빈 칸은 확정되지 않은 역할입니다.";
 d.combat.phases[2].text="포털 돌진과 투사체에 대응합니다. 레이저 공격 구간에는 어두운 보라색 배경 및 파란 예고 표식이 나타납니다. 표식이 예고하는 경로에서 벗어나는 것을 우선하고, 구체적 타이밍은 실측 전 확정하지 않습니다.";
 d.combat.arenaReview={source:"https://calamitymod.wiki.gg/wiki/Guide:The_Devourer_of_Gods_strategies",status:"설계 제안 · 구버전 전략 문서의 수치/패턴은 근거에서 제외 · 실제 플레이 미검증",steps:["좌우와 위아래로 이동할 수 있는 공간을 확보하고 충돌을 일으키는 지형을 정리합니다.","머리의 접근 방향을 살펴 반대편으로 이동할 공간을 남겨 두고, 무리하게 접근하여 공격하지 않습니다.","레이저 예고 표식을 볼 수 있도록 시야를 확보하고 장식이나 블록이 회피에 방해되지 않게 합니다.","보스의 실전 이동 범위 및 캐릭터 장비에 맞춰 공간을 넓힙니다. 검증되지 않은 고정 블록 수는 권장하지 않습니다."]};
})();

 // V129 next checkpoint: independently documented optional accessory candidates.
 // The live catalog must confirm the exact drop chain before any of these is recommended.
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"];
 d.extraAccessories=[
 {id:"CalamityMod/BloodPact",bossNames:["Ravager"],worlds:["expert","master"],jobs:["melee","ranged","magic","summon","rogue"],profiles:["standard","farm","alternative"],role:"체력·회복 보조",reason:"최대 체력 및 회복 물약 효과를 보조. 생존이 부족할 때 비교할 후보입니다. 과거 버전의 피격 치명타 위험 설명은 적용하지 않습니다.",source:"https://calamitymod.wiki.gg/wiki/Blood_Pact",note:"래비저 보물 가방 · 전문가 이상"},
 {id:"CalamityMod/DynamoStemCells",bossNames:["Dragonfolly","The Dragonfolly"],worlds:["expert","master"],jobs:["ranged"],profiles:["standard","farm","alternative"],role:"원거리 공격·이동 보조",reason:"원거리 공격과 이동을 보조하는 직업 전용 선택지. 실제 명중 성능은 실측 전입니다.",source:"https://calamitymod.wiki.gg/wiki/Dynamo_Stem_Cells",note:"드래곤폴리 보물 가방 · 전문가 이상"},
 {id:"CalamityMod/FleshTotem",bossNames:["Ravager"],worlds:["classic","expert","master"],jobs:["magic"],profiles:["standard","farm","alternative"],role:"마나 유지 보조",reason:"마법 공격에 필요한 마나를 저장하고 회복하는 효과가 있습니다. 과거 버전의 접촉 피해 감소 장신구 설명을 적용하지 않습니다.",source:"https://calamitymod.wiki.gg/wiki/Flesh_Totem",note:"래비저 직접 드롭 또는 보물 가방 · 확률 수치는 도감과 별도 대조 후 표시"},
 {id:"CalamityMod/VoidofCalamity",bossNames:["Calamitas Clone"],worlds:["expert","master"],jobs:["melee","ranged","magic","summon","rogue"],profiles:["standard","farm","alternative"],role:"공통 공격 보조",reason:"전체 공격력을 보조하며 피격 후 추가 공격이 발생합니다. 피격을 일부러 유도하지 않습니다.",source:"https://calamitymod.wiki.gg/wiki/Void_of_Calamity",note:"칼라미타스 클론 보물 가방 · 전문가 이상"},
 {id:"CalamityMod/TheCommunity",bossNames:["Leviathan","Anahita","The Leviathan"],worlds:["classic","expert","master"],jobs:["melee","ranged","magic","summon","rogue"],profiles:["farm"],role:"추가 파밍 복합 장신구",reason:"보스 처치 진행에 따라 공격·방어·이동 효과가 달라집니다. 최종 성장 수치를 첫 처치 전 수치로 사용하지 않습니다.",source:"https://calamitymod.wiki.gg/wiki/The_Community",note:"레비아탄과 아나히타 처치 보상 · 두 보스의 종료 조건은 별도 검토",hold:true}
 ];
})();

/* V129-3: document-based recipe review. No candidate is a verified acquisition
   until its entire chain (including event, NPC, mining and station gates) is reviewed. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"];
 d.specialistReview={
 summon:[
 {en:"Statis' Curse",source:"https://calamitymod.wiki.gg/wiki/Statis%27_Curse",summary:"문서 기준 미니언 슬롯 +3, 소환 피해 +12%. 하위 장비와 슬롯 증가 효과가 중첩되지 않습니다.",recipes:[
 ["Statis' Curse","LunarCraftingStation",1,[["Statis' Blessing",1],["The First Shadowflame",1],["Stardust Fragment",6]]],
 ["Statis' Blessing","MythrilAnvil",1,[["Papyrus Scarab",1],["Pygmy Necklace",1],["Summoner Emblem",1],["Holy Water",30],["Essence of Sunlight",5]]]
 ],pending:"파피루스 스카라베 합성, 주술사 판매 조건, 성수 및 햇빛의 정수, 천체 기둥 보상과 제작대 확인이 남아 있습니다."},
 {en:"Star-Tainted Generator",source:"https://calamitymod.wiki.gg/wiki/Star-Tainted_Generator",summary:"문서 기준 미니언 슬롯 +2, 소환 피해 +7%, 추가 폭발. 하위 장비와 슬롯 증가 효과가 중첩되지 않으며 폭발 효과도 일부 하위 효과를 대체합니다.",recipes:[
 ["Star-Tainted Generator","MythrilAnvil",1,[["Jelly-Charged Battery",1],["Nuclear Fuel Rod",1],["Starbuster Core",1],["Life Alloy",3]]],
 ["Jelly-Charged Battery","Anvils",1,[["Wulfrum Battery",1],["Voltaic Jelly",1],["Purified Gel",10],["Stormlion Mandible",2]]],
 ["Life Alloy","MythrilAnvil",1,[["Cryonic Bar",1],["Perennial Bar",1],["Scoria Bar",1]]]
 ],pending:"산성비 2단계, 아스트룸 아우레우스 이후 드롭, 광석 채굴 조건과 하위 재료를 확인해야 합니다."}
 ],
 rogue:[
 {en:"Vampiric Talisman",source:"https://calamitymod.wiki.gg/wiki/Vampiric_Talisman",summary:"치명타에 따른 흡혈과 스텔스 일격 후 일반 공격 강화. 스텔스 일격과 연속 투척을 섞는 운용 후보이며 회복량과 보스 내성은 실측 전입니다.",recipes:[
 ["Vampiric Talisman","MythrilAnvil",1,[["Raider's Talisman",1],["Rotten Dogtooth",1],["Solar Veil",10],["Broken Bat Wing",1]]],
 ["Raider's Talisman","Anvils",1,[["Leather",5],["Flinx Fur",5],["Obsidian",20]]]
 ],pending:"가죽 제작 분기, 로트독, 일식 몬스터와 칼라미타스 클론 이후 태양 베일 드롭 조건을 확인해야 합니다."},
 {en:"Dark Matter Sheath",source:"https://calamitymod.wiki.gg/wiki/Dark_Matter_Sheath",summary:"스텔스 일격 요구량·소모량을 최대 스텔스의 절반으로 줄이는 문서 효과. 공격하지 않고 이동할 때의 충전을 보조합니다. 지속 투척의 최적 장비로 단정하지 않습니다.",recipes:[
 ["Dark Matter Sheath","LunarCraftingStation",1,[["Silencing Sheath",1],["Ruin Medallion",1],["Meld Blob",14]]],
 ["Ruin Medallion","MythrilAnvil",1,[["Coin of Deceit",1],["Unholy Core",4],["Essence of Havoc",2]]]
 ],pending:"Silencing Sheath의 악성 지형 재료 그룹, 하위 메달 제작, 천체 이벤트 재료 및 제작대 확인이 남아 있습니다."}
 ]};
 d.specialistBlocked=[
 {en:"Nucleogenesis",job:"summon",source:"https://calamitymod.wiki.gg/wiki/Nucleogenesis",reason:"일반 월드에서는 우주 모루 및 Ascendant Spirit Essence 필요."},
 {en:"Nanotech",job:"rogue",source:"https://calamitymod.wiki.gg/wiki/Nanotech",reason:"일반 월드에서는 우주 모루 및 Ascendant Spirit Essence 필요."},
 {en:"Eclipse Mirror",job:"rogue",source:"https://calamitymod.wiki.gg/wiki/Eclipse_Mirror",reason:"일반 월드에서는 우주 모루와 Darksun Fragment 필요."}
 ];
 d.specialistGroups=[
 ["Statis' Curse","Statis' Blessing","The First Shadowflame","Papyrus Scarab","Necromantic Scroll","Pygmy Necklace"],
 ["Statis' Curse","Summoner Emblem"],["Statis' Blessing","Summoner Emblem"],
 ["Star-Tainted Generator","Jelly-Charged Battery","Nuclear Fuel Rod","Starbuster Core","Voltaic Jelly","Wulfrum Battery"],
 ["Vampiric Talisman","Raider's Talisman","Rotten Dogtooth"],
 ["Dark Matter Sheath","Silencing Sheath","Ruin Medallion","Coin of Deceit"]
 ];
 // Conservative recommendation exclusions only: not a claim that all pairs cannot be equipped.
 // The verified drop candidates below use explicit enemy gates, not boss-name inference.
 d.specialistDrops=[
 {en:"The First Shadowflame",job:"summon",enemy:"Goblin Warlock",gateBoss:"Wall of Flesh",conditions:[],modeDrop:true,role:"기존 소환 슬롯 보조",reason:"문서 기준 미니언 슬롯 +1. 상위 저주 장신구가 준비되기 전 대안.",source:"https://calamitymod.wiki.gg/wiki/The_First_Shadowflame",note:"하드모드 고블린 부대의 고블린 흑마법사 처치"},
 {en:"Nuclear Fuel Rod",job:"summon",enemy:"Cragmaw Mire",gateBoss:"Aquatic Scourge",conditions:[],modeDrop:false,role:"기존 소환 슬롯 보조",reason:"문서 기준 미니언 슬롯 +1. 방사능 구름 효과는 상위 생성기의 폭발로 대체됩니다.",source:"https://calamitymod.wiki.gg/wiki/Nuclear_Fuel_Rod",note:"아쿠아틱 스커지 이후 산성비 이벤트 미니보스 처치"},
 {en:"Rotten Dogtooth",job:"rogue",enemy:"Rotdog",gateBoss:null,conditions:[],modeDrop:false,role:"기존 스텔스 일격 대안",reason:"스텔스 일격 피해와 방어 약화 효과를 보조하는 초기 장비. 상위 부적의 대안이지 최종 장비는 아닙니다.",source:"https://calamitymod.wiki.gg/wiki/Rotten_Dogtooth",note:"하드모드 이전 로트독 드롭"}
 ];
})();

/* V129-4: reviewed document signatures, still gated until catalog and full acquisition proof agree. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"];
 Object.assign(d.specialistReview,{
 melee:[{en:"Fire Gauntlet",source:"https://calamitymod.wiki.gg/wiki/Recipes/Tinkerer%27s_Workshop",summary:"근접 공격과 공격 속도를 보조하는 장신구. 칼라미티의 추가 제작 재료를 반영한 후보입니다.",recipes:[
 ["Fire Gauntlet","TinkerersWorkbench",1,[["Mechanical Glove",1],["Magma Stone",1],["Scoria Bar",8]]],
 ["Scoria Bar","AdamantiteForge",1,[["Scoria Ore",4]]]
 ],pending:"기계 장갑, 마그마 스톤, 골렘 이후 심연 광석 채굴 및 용광로 확보를 확인해야 합니다."}],
 ranged:[{en:"Recon Scope",source:"https://calamitymod.wiki.gg/wiki/2.2.0",summary:"원거리 장신구 후보. 2.2.0에서 제작 재료가 Sniper Scope에서 Rifle Scope로 변경되었습니다. 총기와 활의 운용 차이를 고려합니다.",recipes:[
 ["Recon Scope","TinkerersWorkbench",1,[["Rifle Scope",1],["Putrid Scent",1]]]
 ],pending:"플랜테라 이후 던전의 조준경 드롭, 악성 지형 미믹 및 대체 제작 경로 확인 필요."}],
 magic:[{en:"Sigil of Calamitas",source:"https://calamitymod.wiki.gg/wiki/Sigil_of_Calamitas",summary:"천상의 문장 상위 마법 장신구 후보. 2.2.4 도감 제작식 3193과 현재 아이템 문서에서 스코리아 주괴 8개 확인. 이전 제작 트리의 5개 표기는 사용하지 않습니다.",recipes:[
 ["Sigil of Calamitas","MythrilAnvil",1,[["Celestial Emblem",1],["Scoria Bar",8],["Ashes of Calamity",15]]],
 ["Scoria Bar","AdamantiteForge",1,[["Scoria Ore",4]]]
 ],pending:"제작식 버전 차이 해결, 칼라미타스 클론 드롭, 심연 채굴 경로 확인 필요."}]
 });
 d.specialistBlocked.push(
 {en:"Elemental Gauntlet",job:"melee",source:"https://calamitymod.wiki.gg/wiki/Elemental_Gauntlet",reason:"우주 모루 제작 장비. 신들의 포식자 보상의 코스밀라이트 주괴가 필요한 제작대를 첫 처치 전에 확보할 수 없습니다."},
 {en:"Planebreaker's Pouch",job:"ranged",source:"https://calamitymod.wiki.gg/wiki/Planebreaker%27s_Pouch",reason:"구 Elemental Quiver. 우주 모루 제작 장비로 첫 처치 전 제외."},
 {en:"Ethereal Talisman",job:"magic",source:"https://calamitymod.wiki.gg/wiki/Ethereal_Talisman",reason:"Sigil of Calamitas의 상위 장비. 우주 모루 제작 경로는 첫 처치 전 제외."}
 );
 d.specialistGroups.push(["Fire Gauntlet","Mechanical Glove"],["Sigil of Calamitas","Celestial Emblem"]);
 // Leaf acquisition evidence is intentionally separate from an exact recipe signature.
 d.specialistLeafNotes={
 "Scoria Ore":{source:"https://calamitymod.wiki.gg/wiki/Scoria_Ore",text:"심연 광석, 채굴력 210% 필요. 골렘 이후 곡괭이 경로 확인."},
 "Ashes of Calamity":{source:"https://calamitymod.wiki.gg/wiki/Ashes_of_Calamity",text:"칼라미타스 클론 보상 경로."},
 "Starbuster Core":{source:"https://calamitymod.wiki.gg/wiki/Astrum_Aureus",text:"아스트룸 아우레우스 처치 이후 Stellar Culex 드롭."},
 "Solar Veil":{source:"https://calamitymod.wiki.gg/wiki/Events",text:"칼라미타스 클론 이후 일식의 특정 적 드롭."},
 "Meld Blob":{source:"https://calamitymod.wiki.gg/wiki/Crafting_materials",text:"광신도 이후 천체 기둥 적 드롭."}
 };
})();

/* V129-5: live split catalog verified, one explicit pre-target rogue recipe route. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],C="CalamityMod/",N="Terraria/npcs/";
 const prereq=[N+"113",N+"134",N+"125",N+"127",N+"262",C+"CalamitasClone"];
 d.acquisition.prerequisiteBosses.push(...prereq.filter(x=>!d.acquisition.prerequisiteBosses.includes(x)));
 d.acquisition.proofs.VampiricTalisman={kind:"vampiricChain",prerequisites:prereq,source:"https://calamitymod.wiki.gg/wiki/Vampiric_Talisman",note:"습격자의 부적(가죽 5·플링스 털 5·흑요석 20), 부패한 개의 이빨, 태양 베일 10, 부러진 박쥐 날개 1 · 하드모드 모루. 가죽은 설원 Rimehound, 털은 지하 설원 Snow Flinx, 흑요석은 물·용암 접촉 후 채굴. 칼라미타스 클론 이후 일식의 뱀파이어를 사냥하여 베일 및 날개 확보.",review:"acquisition-only",sources:["https://calamitymod.wiki.gg/wiki/Rimehound","https://terraria.wiki.gg/wiki/Flinx_Fur","https://terraria.wiki.gg/wiki/Obsidian","https://calamitymod.wiki.gg/wiki/Events","https://terraria.wiki.gg/wiki/Broken_Bat_Wing"]};
 d.gearReview.VampiricTalisman={role:"로그 치명타·스텔스 혼합 운용",reason:"스텔스 일격과 일반 투척을 섞는 후보. 실제 보스전 회복량 및 최적 성능은 미확정.",source:d.acquisition.proofs.VampiricTalisman.source};
 d.classUpgrades.rogue.push(C+"VampiricTalisman");
 d.specialistReview.rogue.find(x=>x.en==="Vampiric Talisman").pending="분할 도감 및 문서에서 제작·드롭 경로 확인. 자연 채굴·일식 조건은 문서 근거이며 실제 게임 플레이 검증은 별도.";
})();

/* V129-6: reviewed acquisition routes, not best-in-slot rankings.
 * Optional bosses are listed explicitly; the actual player's flags are not known.
 */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/";
 const mech=[N+"113",N+"134",N+"125",N+"127"],golem=[...mech,N+"262",N+"245"],lunar=[...golem,N+"439",N+"35"];
 const add=(id,job,prerequisites,source,note,role,reason,sources)=>{
  const k=id.startsWith(C)?id.slice(C.length):id;
  d.acquisition.prerequisiteBosses.push(...prerequisites.filter(x=>!d.acquisition.prerequisiteBosses.includes(x)));
  d.acquisition.proofs[k]={kind:"specialistRoute",prerequisites,source,note,sources,review:"acquisition-only"};
  d.gearReview[k]={role,reason,source};
  d.classUpgrades[job].push(id);
 };
 add(T+"1343","melee",golem,"https://calamitymod.wiki.gg/wiki/Recipes/Tinkerer%27s_Workshop",
 "기계 장갑(힘의 장갑+복수자의 휘장), 마그마 스톤, 화산암 주괴 8개. 정글 낚시 크레이트의 야수의 발톱, 하드모드 미믹의 거인의 장갑, 지옥 박쥐의 마그마 스톤, 골렘 보상 픽쏘로 심연 광석 32개 채굴·제련. 고블린 땜장이 작업대 필요.",
 "근접 공격·속도 보조","근접 공격에 쓰는 장신구. 기존 전사의 휘장/기계 장갑과의 재료 중복 및 생존 슬롯을 고려.",
 ["https://terraria.wiki.gg/wiki/Feral_Claws","https://terraria.wiki.gg/wiki/Titan_Glove","https://calamitymod.wiki.gg/wiki/Scoria_Ore"]);
 add(T+"4005","ranged",[...mech,N+"262"],"https://calamitymod.wiki.gg/wiki/2.2.0",
 "플랜테라 이후 던전 스켈레톤 저격수의 소총 조준경 + 부패한 냄새. 오염 미믹 드롭 또는 진홍 미믹의 살점 너클을 묘지에서 합성 교환. 고블린 땜장이 작업대 필요.",
 "원거리 공격 보조","활 이외에도 비교할 공격 보조 후보. 조준경의 줌 기능이 모든 무기에 동일하게 적용되는 것은 아님.",
 ["https://terraria.wiki.gg/wiki/Skeleton_Sniper","https://terraria.wiki.gg/wiki/Putrid_Scent","https://calamitymod.wiki.gg/wiki/History:Vanilla_item_recipes"]);
 add(C+"SigilofCalamitas","magic",[...golem,C+"CalamitasClone"],"https://calamitymod.wiki.gg/wiki/Sigil_of_Calamitas",
 "천상의 휘장 + 화산암 주괴 8개 + 재앙의 잿가루 15개. 천상의 자석은 하늘 낚시 크레이트, 복수자의 휘장은 기계 보스 영혼 3종, 화산암은 골렘 이후 심연 채굴, 잿가루는 칼라미타스 클론 보상. 하드모드 모루.",
 "마법 공격·최대 마나 보조","2.2.0 이후 문서 기준 최대 마나 +60, 마법 피해 +15%. 천상의 휘장과 동시에 기본 구성에 넣지 않음.",
 ["https://calamitymod.wiki.gg/wiki/2.2.0","https://calamitymod.wiki.gg/wiki/Scoria_Ore","https://calamitymod.wiki.gg/wiki/Ashes_of_Calamity"]);
 add(C+"StatisCurse","summon",[...lunar,N+"222"],"https://calamitymod.wiki.gg/wiki/Statis%27_Curse",
 "스태티스의 축복 + 최초의 그림자불꽃 + 소성단 파편 6개. 축복: 파피루스 풍뎅이(강령술서+헤라클레스 딱정벌레), 피그미 목걸이, 소환사의 휘장, 성수 30, 태양광 정수 5. 플랜테라 이후 호박 달, 여왕벌 이후 주술사(정글에서 딱정벌레 구매, 밤에 목걸이 구매), 하드모드 드라이어드 씨앗·픽시 가루·물병, 와이번, 하드모드 고블린 부대, 광신도 이후 소성단 기둥 및 천체 조작기.",
 "소환 슬롯·공격 보조","문서 기준 미니언 +3. 축복과 강령술서 등 하위 장신구의 슬롯 증가를 중복 합산하지 않음.",
 ["https://calamitymod.wiki.gg/wiki/Statis%27_Blessing","https://terraria.wiki.gg/wiki/Hercules_Beetle","https://terraria.wiki.gg/wiki/Pygmy_Necklace","https://terraria.wiki.gg/wiki/Hallowed_Seeds","https://terraria.wiki.gg/wiki/Lunatic_Cultist"]);
 add(C+"StarTaintedGenerator","summon",[...golem,C+"Cryogen",C+"DesertScourgeHead",C+"SlimeGodCore",C+"AquaticScourgeHead",C+"AstrumAureus"],"https://calamitymod.wiki.gg/wiki/Star-Tainted_Generator",
 "젤리 충전 배터리(울프럼 배터리, 전기의 젤리, 정제된 젤, 스톰라이언 턱뼈) + 핵연료봉(아쿠아틱 스커지 이후 산성비) + 스타버스터 코어(아스트룸 아우레우스 이후 Stellar Culex) + 생명 합금괴 3. 냉동석은 크라이오젠과 기계 보스 2종 이후, 다년생은 플랜테라 이후 슬라임 드롭, 화산암은 골렘 이후 심연 채굴. 하드모드 모루 및 용광로.",
 "소환 슬롯·추가 공격 보조","문서 기준 미니언 +2. 하위 배터리·핵연료봉·스타버스터 코어의 대체 효과를 중복 합산하지 않음.",
 ["https://calamitymod.wiki.gg/wiki/Cryo_Slime","https://calamitymod.wiki.gg/wiki/Perennial_Slime","https://calamitymod.wiki.gg/wiki/Starbuster_Core","https://calamitymod.wiki.gg/wiki/Acid_Rain","https://calamitymod.wiki.gg/wiki/Scoria_Ore"]);
 add(C+"DarkMatterSheath","rogue",[...lunar,C+"BrimstoneElemental"],"https://calamitymod.wiki.gg/wiki/Dark_Matter_Sheath",
 "침묵의 칼집 + 파멸의 메달리온 + 멜드 점액질 14개. 칼집과 속임수 동전의 악성 지형 재료 그룹은 오염/진홍 각각의 재료로 제작 가능. 구리/주석 주괴 12, 악성 주괴 총 16, 비단 10, 그림자 비늘/조직 샘플 3. 부정한 코어 4(불지옥의 수베이트 12, 지옥석 8), 대혼란의 정수 2, 광신도 이후 천체 기둥 적의 멜드 점액질. 고블린 땜장이 작업대·모루·베틀·지옥 용광로·천체 조작기.",
 "로그 스텔스 일격 보조","스텔스 일격이 최대 스텔스의 절반을 사용. 일반 투척만 하는 운용과 구분.",
 ["https://calamitymod.wiki.gg/wiki/Silencing_Sheath","https://calamitymod.wiki.gg/wiki/Coin_of_Deceit","https://calamitymod.wiki.gg/wiki/Unholy_Core","https://calamitymod.wiki.gg/wiki/Infernal_Congealment","https://terraria.wiki.gg/wiki/Hellstone","https://terraria.wiki.gg/wiki/Lunatic_Cultist"]);
 d.specialistGroups.push(["Fire Gauntlet","Power Glove","Avenger Emblem"],["Statis' Blessing","Papyrus Scarab","Necromantic Scroll","Pygmy Necklace"],["Dark Matter Sheath","Coin of Deceit"]);
 for(const c of Object.values(d.specialistReview).flat())if(c.en!=="Vampiric Talisman")c.pending="문서와 분할 도감에서 지정 획득 경로가 일치할 경우 표시. NPC 판매·자연 채굴·이벤트 시작 조건은 문서 근거이며 실제 게임 플레이 검증은 별도.";
})();

/* V130-1: combat preparation and weapon comparison.
   Document facts are separate from proposed tactics and unmeasured performance. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],c=d.combat;
 const wiki="https://calamitymod.wiki.gg/wiki/";
 d.weaponComparison={
 melee:[
 ["BansheeHook","Banshee_Hook",250,"관통 저항 예외가 적용되는 창 자체와 별도 투사체를 구분해야 합니다.","보스 머리나 꼬리가 안전하게 접근할 때 찌르고 즉시 이탈. 몸통에 붙어 연속 공격하지 않습니다.","창 자체와 투사체의 약점 명중률, 접근 중 피격 횟수"],
 ["HolyCollider","Holy_Collider",2200,"공격 버튼을 눌러 충전한 뒤 놓으면 강한 베기를 합니다. 등록 공격력은 충전 공격의 성격을 고려해야 합니다.","보스가 멀어지는 구간에 충전을 준비하고 공격 기회가 없으면 회피를 우선합니다.","충전 완료 공격의 실제 명중 횟수와 실패한 충전 시간"]
 ],
 ranged:[
 ["DaemonsFlame","Daemon%27s_Flame",162,"화염 투사체와 일반 화살 여러 발을 발사하는 활입니다.","이동 중 머리·꼬리 쪽을 조준하고 화살을 충분히 준비합니다.","탄약 소모량, 실제 약점 명중률, 이동 중 피해"],
 ["TelluricGlare","Telluric_Glare",83,"격발 중 일부 화살을 관통하는 광휘 화살로 변환합니다. 나무 화살에는 별도 변환 효과가 있습니다.","나무 화살을 포함한 탄약별 효과를 비교하고, 관통만으로 몸통 공격을 우선하지 않습니다.","동일 탄약과 이동 조건에서의 명중률·피해"]
 ],
 magic:[
 ["GhastlyVisage","Ghastly_Visage",120,"유도 공격 후보. 등록 마나 소모 36.","회피 중 공격을 이어가되 마나가 부족해질 때 공격을 잠시 줄입니다.","마나 보충 전후의 공격 지속 시간, 약점 명중률"],
 ["FatesReveal","Fate%27s_Reveal",120,"플레이어를 따라오는 화염을 이용하는 후보. 등록 마나 소모 20.","화염이 머리나 꼬리에 닿는 위치를 확인하되 이를 위해 충돌 경로로 들어가지 않습니다.","이동 방향 변화에 따른 실제 화염 명중과 마나 지속 시간"]
 ],
 summon:[
 ["EtherealSubjugator","Ethereal_Subjugator",160,"팬텀 미니언을 소환합니다. 등록 공격력은 미니언의 실제 초당 피해와 다릅니다.","전투 전 미니언을 소환하고 이동 중 표적을 확인합니다.","보스 추적, 부위별 명중, 회피 중 공격 유지"],
 ["DazzlingStabberStaff","Dazzling_Stabber_Staff",69,"한 번에 단도 3개가 최대 3칸의 미니언 슬롯을 사용하며 단도 종류별 공격이 다릅니다.","남은 슬롯에 맞춰 소환하고 단도 수만으로 다른 소환 무기보다 강하다고 판단하지 않습니다.","같은 미니언 슬롯 수에서 소환 구성별 명중과 피해"],
 ["CalamarisLament","Calamari%27s_Lament",120,"폴터가스트 이후 심연에서 선택 파밍하는 미니언 무기입니다.","기존 소환 무기와 같은 슬롯 수로 비교합니다. 심연 탐사가 부담되면 기존 무기를 유지합니다.","심연 파밍 시간 대비 추적 및 공격 유지"]
 ],
 rogue:[
 ["GhoulishGouger","Ghoulish_Gouger",204,"일반 투척과 스텔스 일격을 비교하는 로그 무기. 2.2.0 변경 이력이 있습니다.","회피 중 스텔스를 모으는 방식과 계속 투척하는 방식을 각각 시험합니다.","스텔스 대기 포함 피해, 실제 명중, 피격 횟수"],
 ["MoltenAmputator","Molten_Amputator",200,"일반적인 스텔스 일격 대신 충분한 스텔스에서 우클릭하면 이후 30회 투척을 강화합니다.","강화 발동 이후 안전한 거리에서 투척을 이어가는 운용과 비교합니다.","강화 준비 시간 포함 명중률과 실제 강화 투척 사용량"]
 ]};
 for(const rows of Object.values(d.weaponComparison))for(const row of rows)row[1]=wiki+row[1];
 d.weaponCompareScope="2.2.4 도감의 등록 공격력과 공식 문서의 공격 방식. 발사 수·충전 시간·스텔스·소환 슬롯·관통 보정 때문에 등록 공격력을 DPS 순위로 사용하지 않습니다. 운용 조언은 실전 시험 전 제안입니다.";
 d.classCombat={
 melee:"공격 거리를 먼저 확보하고 머리의 진행 방향을 가로막지 않기. 근접 공격 기회가 짧다면 무리해서 붙지 않기.",
 ranged:"조준에 집중하다가 이동을 멈추지 않기. 활의 탄약 변환 특성에 맞는 탄약을 준비하기.",
 magic:"마나 소모와 회피를 함께 관리. 마나가 부족할 때는 공격을 강행하지 않기.",
 summon:"동일한 소환 슬롯으로 비교하고 재소환 후 미니언 수를 확인하기. 회피 중 실제 공격이 유지되는지 관찰하기.",
 rogue:"스텔스 일격 대기 시간까지 포함해 비교하기. 강화 투척형 무기는 일반 스텔스 일격형과 별도로 판단하기."
 };
 // Farm is a build profile, not a promise of a superior weapon.
 d.profileReview={
 standard:"선행 보스의 보상으로 확보한 기준 무기와 검증된 장신구부터 준비. 선택 무기 드롭은 확정이 아닙니다.",
 alternative:"이미 확보한 프로비던스·폴터가스트 무기가 있다면 추가 파밍 전에 비교합니다. 대체 무기가 따로 없는 직업은 기준 무기를 유지합니다.",
 farm:"상위 장신구 추가 제작 또는 심연 선택 파밍을 고려합니다. 별도 추가 파밍 무기가 없는 직업은 기준 무기를 유지합니다. 최상급 DPS 인증은 아닙니다."
 };
 for(const [job,p] of Object.entries(d.buildProfiles)){
  if(!p.alternative.length)p.alternative=p.standard.slice();
  if(!p.farm.length)p.farm=p.standard.slice();
 }
 d.farmWeaponJobs=["summon"];
 c.patternReview={
 first:[
 {cue:"푸른 배경의 추적 상태",fact:"1페이즈 시작은 비교적 느리고 정밀하게 추적하는 상태입니다.",avoid:"보스 머리 위치를 확인하면서 좌우 이동 공간을 남기세요. 끝까지 직선으로 도망치다 막히지 않도록 방향을 미리 준비하세요.",attack:"머리·꼬리가 사거리 안에 들어올 때 공격하고, 접근 위험이 커지면 중단하세요."},
 {cue:"공격적 추격으로 전환",fact:"보스는 추적 상태와 공격적 상태를 번갈아 사용합니다.",avoid:"머리의 예상 경로를 피해 수직·수평 이동을 조합하세요. 보스에게 향하는 대시는 피하세요.",attack:"회피에 필요한 대시와 비행을 먼저 남겨 두고 안전하게 돌아선 뒤 공격하세요."}
 ],
 transition:[
 {cue:"포털 및 보스의 일시적 이탈",fact:"1페이즈에서 2페이즈로 포털을 통해 전환합니다. 자료별 전환 체력 표기가 달라 숫자는 보류합니다.",avoid:"빈 공간으로 이동하고 보스가 다시 나타날 방향을 확인하세요. 같은 자리에 정지하지 마세요.",attack:"마나·회복 상태·소환 수를 점검하고 새 공격 대상이 확인될 때까지 자원을 낭비하지 마세요."}
 ],
 final:[
 {cue:"포털을 통한 재등장·돌진",fact:"2페이즈에서는 추격 상태와 포털 이동을 경계해야 합니다.",avoid:"포털 근처에 머물지 말고 회피할 수 있는 공간과 이동 수단을 남겨 두세요.",attack:"돌진 경로에서 벗어난 뒤 머리나 꼬리를 다시 조준하세요."},
 {cue:"어두운 보라색 배경과 파란 예고 표식",fact:"보스가 플레이어 주변을 돌며 예고된 경로에 즉시 발생하는 레이저 배열을 사용합니다.",avoid:"파란 표식이 만드는 공격선을 먼저 읽고 비어 있는 공간으로 이동하세요. 한 번 피했다고 공격 구간이 끝났다고 가정하지 마세요.",attack:"레이저 회피에 집중하고 안전한 이동 경로에서만 공격하세요."}
 ]
 };
 c.difficultyReview={
 normal:{label:"기본 난이도",text:"공통 패턴 설명을 사용합니다. 월드별 능력치와 칼라미티 추가 난이도 보정은 구분합니다."},
 revengeance:{label:"리벤전스",text:"추가 공격과 반복 조건을 버전별로 검토 중입니다. 기본 난이도와 같은 횟수·속도로 가정하지 마세요."},
 death:{label:"데스",text:"공식 데스 모드 AI 변경표에는 체력이 낮을 때 여러 레이저 배열이 연이어 나오는 변화가 기록되어 있습니다. 세부 횟수 및 월드 조합별 수치 확정 전에는 회피 후 다음 예고까지 확인하세요.",source:wiki+"Death_Mode/Boss_AI_Changes"}
 };
 c.arenaReview.steps=[
 "수평 이동을 이어갈 수 있는 구간과 위아래로 회피할 공간을 마련합니다. 전투에 방해되는 벽·지형을 정리합니다.",
 "출발점과 양쪽 끝에서 방향 전환을 연습하세요. 머리 충돌을 피할 여유 공간과 비행 시간을 확인합니다.",
 "어두운 배경에서 파란 레이저 예고 표식이 잘 보이는지 확인하세요. 시야를 방해하는 장식은 줄입니다.",
 "회복 물약과 직업별 버프를 준비하고 같은 장비로 몇 차례 시도해 아레나 크기를 조정합니다."
 ];
 c.arenaReview.status="준비 및 회피 연습 제안. 고정 블록 수, 무적 대시, 특정 설치물의 필수 여부는 실전 검증 전 확정하지 않습니다.";
 c.limitations.push("공식 문서 검색 결과에서 확인한 패턴 및 운용 제안. 직접 문서 접근 제한과 구버전 전략 문서의 차이로 세부 수치·타이밍은 보류.");
})();

/* V130-2: classic survival alternatives and optional pre-DoG farming.
   These are acquisition-reviewed candidates, not a measured performance ranking. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/",wiki="https://calamitymod.wiki.gg/wiki/";
 d.commonFallbacks=[T+"860",T+"862"];
 const addSurvival=(id,source,note,role,reason)=>{
  d.acquisition.proofs[id]={kind:"classicSurvivalChain",prerequisites:[N+"113"],source,note,review:"acquisition-only"};
  d.gearReview[id]={role,reason,source};
 };
 addSurvival(T+"860","https://terraria.wiki.gg/wiki/Charm_of_Myths","재생의 밴드(티타늄 크레이트 또는 지하 상자) + 현자의 돌(하드모드 미믹) · 고블린 땜장이 작업대","체력 회복 보조","체력 재생과 회복 물약 재사용 대기시간을 보조. 칼라미티 설정별 실제 회복량은 실측 전입니다.");
 addSurvival(T+"862","https://terraria.wiki.gg/wiki/Star_Veil","별의 망토 + 십자가 목걸이 · 일반 월드 하드모드 미믹 드롭 · 고블린 땜장이 작업대","피격 후 생존 보조","피격 후 무적 시간 및 별 공격을 활용하는 기존 장비 대안. 칼라미티의 별도 무적 시간 보정과 중첩 효과는 실측 전이며 연속 충돌을 허용한다는 뜻이 아닙니다.");
 d.specialistGroups.push(["Charm of Myths","Band of Regeneration","Philosopher's Stone"],["Star Veil","Cross Necklace","Star Cloak"]);
 const duke=C+"OldDuke",polt=C+"Polterghast",aqua=C+"AquaticScourgeHead";
 d.acquisition.prerequisiteBosses.push(...[duke,polt,aqua].filter(x=>!d.acquisition.prerequisiteBosses.includes(x)));
 const weapons=[
 ["melee","InsidiousImpaler","Insidious_Impaler",250,"늙은 공작의 근접 무기입니다.","공격 범위와 안전한 접근 기회를 확인하세요.","머리·꼬리 명중 및 접근 중 피격 횟수"],
 ["ranged","SepticSkewer","Septic_Skewer",933,"작살이 적에 박혔다가 빠져나오며 추가 공격을 일으키는 원거리 무기입니다.","이동 중 작살이 원하는 부위에 명중하는지 비교하세요.","동일 탄약 조건에서 명중 및 추가 공격 유지"],
 ["magic","VitriolicViper","Vitriolic_Viper",2626,"충전 후 짧은 사거리의 다수 송곳니를 발사하는 마법 무기입니다.","높은 등록 공격력만 보고 위험하게 접근하지 말고 충전 기회와 마나를 고려하세요.","충전 시간·마나·실제 명중을 포함한 성능"],
 ["summon","MutatedTruffle","Mutated_Truffle",250,"늙은 공작 보상의 소환 무기입니다. 문서 목록의 공격력과 도감 등록값은 일치하지 않아 등록값만 별도 표기합니다.","같은 소환 슬롯으로 기존 소환 구성과 비교하세요.","소환 슬롯당 공격 지속과 표적 추적"],
 ["rogue","TheOldReaper","The_Old_Reaper",1420,"늙은 공작의 희귀 로그 무기. 도감 및 변경 기록 기준 드롭률 10%, 2.2.1 이후 스텔스 일격 피해 배율 50%.","등록 공격력과 스텔스 일격 배율은 실제 보스 피해와 다릅니다. 연속 투척과 스텔스 일격을 비교하세요.","파밍 시간과 스텔스 대기를 포함한 실제 공격 효율"]
 ];
 for(const [job,id,url,damage,mechanic,tactic,measure] of weapons){
  d.acquisition.proofs[id]={kind:"drop",prerequisites:[polt,aqua,duke],npc:duke,bag:C+"OldDukeBag",source:wiki+url,note:"선택 파밍: 폴터가스트 이후 산성비 3단계 완료로 늙은 공작 소환 · 클래식 직접 드롭 / 전문가 이상 보물 가방"+(id==="TheOldReaper"?" · 도감 기준 10% 희귀 드롭":""),review:"acquisition-only"};
  d.gearReview[id]={role:id==="TheOldReaper"?"희귀 선택 파밍 무기":"선택 보스 파밍 무기",reason:mechanic+" "+tactic,source:wiki+url};
  d.weaponComparison[job].push([id,wiki+url,damage,mechanic,tactic,measure]);
  d.buildProfiles[job].farm=[...new Set([...(job==="summon"?d.buildProfiles[job].farm:[]),id,...d.buildProfiles[job].standard])];
 }
 d.farmWeaponJobs=Object.keys(d.buildProfiles);
 d.profileReview.farm="선택 보스 늙은 공작 또는 심연 추가 파밍으로 얻는 무기·상위 장신구 후보. 기존 기준 무기도 유지합니다. 희귀 드롭은 필수가 아니며 최상급 성능 인증이 아닙니다.";
 d.farmRouteNote="늙은 공작은 폴터가스트 이후 도전 가능한 선택 보스입니다. 신들의 포식자 소환의 필수 조건으로 오해하지 마세요.";
 d.combat.difficultyReview.revengeance={label:"리벤전스",text:"구버전 전략 문서에는 추가 화염 공격이 기록되어 있으나 현재 AI와 동일하다고 단정하지 않습니다. 머리 추격과 투사체를 분리해 회피하고 실제 추가 공격 여부를 확인하세요.",source:wiki+"Guide:The_Devourer_of_Gods_strategies"};
 d.combat.difficultyReview.death={label:"데스",text:"구버전 변경 기록에는 레이저 배열 밀도 및 반복 공격의 차이가 있습니다. 2.2.4의 정확한 반복 횟수와 순서는 미확정이므로 첫 회피 후 다음 예고까지 확인하세요.",source:wiki+"History:The_Devourer_of_Gods"};
 d.combat.arenaReview.steps.push("같은 난이도와 장비를 유지하며 첫 사망 원인을 머리 충돌, 투사체, 레이저, 이동 공간 부족으로 구분하세요. 한 번에 한 요소만 조정하면 개선 효과를 비교하기 쉽습니다.");
})();

/* V130-3: version-aware phase review. Wiki-index evidence, not gameplay testing. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],c=d.combat, wiki="https://calamitymod.wiki.gg/wiki/";
 c.phases.find(x=>x.id==="first").text="1페이즈는 정밀 추적 → 빠른 돌진 순서로 진행하며, 체력 90% 미만부터 레이저 구간도 반복에 포함됩니다. 체력 75% 미만에서는 정밀 추적 중에도 조준 화염탄을 발사할 수 있습니다.";
 c.phases.find(x=>x.id==="transition").text="문서 및 2.1.0 변경 기록 기준 전체 체력 65%에서 보스가 포털로 들어가며 2페이즈로 전환합니다. 이전 버전의 60% 조건과 구분하세요.";
 c.phases.find(x=>x.id==="final").text="2페이즈는 빠른 돌진 → 정밀 추적 → 레이저 → 포털 돌진 순으로 반복합니다. 체력 25%부터 강화된 행동을 사용합니다. 난이도별 차이는 아래 설명을 확인하세요.";
 c.patternReview.first.push({cue:"체력 90% 미만 · 레이저 예고",fact:"레이저 구간이 행동 순환에 추가됩니다.",avoid:"파란 예고선을 확인하고 비어 있는 공간으로 이동하세요. 데스 모드에서는 추가 반복에 대비하세요.",attack:"안전한 이동 경로에서만 공격하세요."},{cue:"체력 75% 미만 · 추적 중 화염탄",fact:"정밀 추적 상태에서도 머리에서 조준 화염탄을 발사할 수 있습니다.",avoid:"머리의 접근과 화염탄을 함께 살피며 피하세요.",attack:"투사체 경로를 벗어난 뒤 공격하세요."});
 c.patternReview.transition[0].fact="전체 체력 65%에서 공격할 수 없는 전환 상태로 들어갑니다. 현재 보스 문서와 2.1.0 변경 기록이 일치합니다.";
 c.patternReview.final[0].fact="포털에서 튀어나올 때 잠시 머리 외 부위를 공격할 수 없습니다. 포털이 화면 밖에 있다면 위치를 가리키는 화살표를 확인하세요.";
 c.patternReview.final.push({cue:"체력 25% · 강화 행동",fact:"기본 패턴에 플레이어를 겨냥하는 대형 광선이 추가되며 포털 돌진이 연속으로 발생합니다. 정확한 난이도별 반복은 아래 설명을 확인하세요.",avoid:"예고선과 포털 방향을 계속 확인하고 첫 회피 뒤 바로 멈추지 마세요.",attack:"연속 공격이 끝났는지 확인한 뒤 다시 조준하세요."});
 c.difficultyReview={
 normal:{label:"기본 난이도",text:"문서 기준 1페이즈 레이저는 2세트, 2페이즈는 3세트입니다. 체력 25% 강화 구간에서는 대형 조준 광선이 추가되고 포털 돌진이 3회 연속 발생합니다. 전문가 전용 설명에는 1페이즈 체력 10% 속도 증가가 있으나 현재 전환 조건과 모순되어 반영하지 않습니다.",source:wiki+"The_Devourer_of_Gods"},
 revengeance:{label:"리벤전스",text:"공식 보스 문서와 리벤전스 AI 변경표의 이 보스 전용 항목은 미작성 상태입니다. 공통 행동을 참고하되 레이저 수·돌진 횟수·추가 보정이 기본 난이도와 동일하다고 확정하지 않습니다. 구버전 전략의 추가 화염탄 설명은 현재 전용 패턴 근거에서 제외했습니다.",source:wiki+"Revengeance_Mode/Boss_AI_Changes"},
 death:{label:"데스",text:"공식 보스 문서와 데스 AI 변경표 기준 레이저가 더 촘촘하고 빠르며 1페이즈는 3세트입니다. 2페이즈에서는 처음부터 대형 조준 광선이 추가됩니다. 체력 25% 미만에서는 겹치는 레이저 패턴이 3회 연속 발생하고 포털 돌진은 5회 연속 발생합니다(마지막 돌진만 화염탄 고리 생성). 첫 회피 이후 다음 예고와 포털을 계속 확인하세요.",source:wiki+"Death_Mode/Boss_AI_Changes"}
 };
 c.limitations=c.limitations.filter(x=>!x.includes("전환 체력·최적 세팅")&&!x.includes("세부 수치·타이밍은 보류"));
 c.limitations.push("65% 전환과 25% 강화 구간은 현재 보스 문서 검색 색인 및 2.1.0 변경 기록에서 대조했습니다. 데스 전용 패턴은 보스 문서와 AI 변경표가 일치합니다. 위키 원문 직접 접근은 403으로 제한되었으며 2.2.4 실제 게임 및 AI 코드 검증은 별도입니다.","리벤전스 전용 AI 항목은 미작성입니다. 기본 난이도와의 동일 여부, 월드 조합별 실제 타이밍, 전문가 1페이즈 체력 10% 설명의 모순은 검증 보류합니다.");
 c.patternSources=[wiki+"The_Devourer_of_Gods",wiki+"2.1.0",wiki+"Death_Mode/Boss_AI_Changes",wiki+"Revengeance_Mode/Boss_AI_Changes"];
})();

/* V130-4: practical arena and combat rehearsal; advice, not measured optimal setups. */
(()=>{
 const d=window.bossCombatDataV128["CalamityMod/DevourerofGodsHead"],c=d.combat;
 d.arena="좌우 이동을 이어갈 긴 플랫폼과 상하 회피 공간을 함께 확보하세요. 고정 길이보다 현재 날개·대시로 끝에서 안전하게 방향을 전환할 수 있는지가 중요합니다.";
 c.arenaReview={
  source:"https://calamitymod.wiki.gg/wiki/Guide:The_Devourer_of_Gods_strategies",
  status:"실전 연습용 설계 제안 · 참고 전략 문서는 구버전 경고가 있음. 플랫폼 길이·간격·설치물의 필수 여부 및 실제 클리어 성능은 검증하지 않았습니다.",
  steps:[
   "넓은 평지 또는 공중에 끊기지 않는 수평 이동 구간을 준비합니다. 상하 이동을 막는 지형은 정리하고, 플랫폼 사이에 방향을 바꿀 공간을 둡니다.",
   "양쪽 끝에 도달하기 전에 방향 전환을 시작할 여유를 남깁니다. 보스 없이 현재 날개와 대시로 왕복하고 위아래로 빠지는 동작을 연습하세요.",
   "레이저 예고선이 잘 보이도록 불필요한 장식과 화면을 가리는 효과를 줄입니다. 파란 표식 사이 안전 공간을 먼저 찾는 연습을 하세요.",
   "전투 전 현재 월드에서 획득을 확인한 이동 장신구·회복 물약·직업별 버프를 준비합니다. 선택 보스나 희귀 드롭 장비는 필수가 아닙니다.",
   "피격 원인을 머리 충돌, 화염탄, 레이저, 포털 돌진 또는 이동 공간 부족으로 나눠 기록하고, 한 번에 한 가지 요소만 바꿔 비교하세요."
  ],
  practice:[
   {phase:"first",title:"1페이즈 · 이동 루트 익히기",cue:"머리 추적과 빠른 돌진, 파란 레이저 표식",action:"머리 접근 방향을 확인하고 빈 공간 쪽으로 회피합니다. 끝에 몰리기 전에 상하 이동 공간을 확보하고, 안전할 때 머리·꼬리를 조준합니다."},
   {phase:"transition",title:"65% 전환 · 재정비",cue:"포털 진입과 일시적 공격 불가 상태",action:"공격을 강행하지 말고 이동 공간을 확보합니다. 물약 재사용 대기시간, 마나, 미니언 수를 확인하고 재등장 방향에 대비합니다."},
   {phase:"final",title:"2페이즈 · 레이저와 포털 대응",cue:"보라색 배경, 파란 예고선, 포털과 화면 밖 위치 표시",action:"예고 경로를 벗어난 뒤 다음 공격이 있는지 확인합니다. 포털 돌진 경로를 피하고 공격 가능한 부위가 확인된 후 다시 공격합니다."}
  ],
  diagnosis:[
   ["머리 충돌로 사망","아레나 끝에서 급하게 반전하거나 머리 앞으로 대시하는 습관부터 점검합니다."],
   ["레이저로 사망","예고선을 먼저 확인하고 공격을 잠시 중단합니다. 첫 회피 뒤에도 다음 예고를 확인합니다."],
   ["포털 돌진으로 사망","포털 및 위치 표시를 살피고 비행·대시를 모두 공격에 쓰지 않습니다."],
   ["회복·마나 부족","물약 대기시간과 마나 소모를 확인하고 안전한 공격 기회에 집중합니다."],
   ["공격이 잘 들어가지 않음","몸통에만 명중하는지 확인하고, 공격 가능한 머리·꼬리의 실제 명중과 생존을 함께 비교합니다."]
  ]
 };
 d.classCombat={
  melee:"근접: 머리와 충돌하지 않는 거리에서 창·근접 무기의 사거리를 활용하세요. 접근이 불안정하면 회피를 우선하고 등록 공격력보다 실제 명중과 피격 횟수를 비교합니다.",
  ranged:"원거리: 이동하면서 머리·꼬리를 조준하고 탄약을 준비하세요. 활·작살 등 무기별 공격 방식에 맞는 장신구를 사용하고, 레이저 예고 중에는 조준보다 회피를 우선합니다.",
  magic:"마법: 전투 중 마나를 확인하고 유도·화염·충전형 무기의 명중 기회를 비교하세요. 충전형 무기를 위해 위험하게 접근하거나 정지하지 않습니다.",
  summon:"소환: 전투 전에 실제 미니언 슬롯에 맞춰 소환하고 회피 중 표적 추적을 확인하세요. 동일 슬롯 수에서 비교하며 무기별 공격력을 단순 합산하지 않습니다.",
  rogue:"로그: 안전한 이동 중 스텔스를 모으는 운용과 연속 투척을 비교하세요. 강화 투척형은 강화 준비 시간을 포함하고, 스텔스를 사용하는 회피 장신구의 자원 소모도 고려합니다."
 };
 c.patternReview.final[0].attack="돌진 경로를 벗어나고 공격 가능한 부위를 확인한 뒤 조준하세요. 꼬리는 다시 공격 가능해진 뒤 노립니다.";
 c.patternReview.final[2].fact="체력 25% 강화 구간에서 연속 포털 돌진이 발생합니다. 대형 조준 광선은 기본 난이도에서는 이 구간에 추가되며 데스에서는 2페이즈부터 등장합니다. 리벤전스 전용 보정은 미확정입니다.";
 d.strategy="첫 처치는 이동·회피 안정성을 먼저 확보하세요. 이후 동일 난이도에서 장비별 명중과 생존을 비교합니다. 희귀 파밍이나 높은 등록 공격력만으로 최적 세팅을 확정하지 않습니다.";
 c.limitations.push("아레나·직업별 회피 및 사망 원인 점검은 문서 패턴을 바탕으로 작성한 연습 제안이며 실제 클리어 실측이 아닙니다.");
 d.revision="V130-4";
})();
