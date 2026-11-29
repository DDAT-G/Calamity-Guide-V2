/* V133-B4: pair-specific recommendation policy. */
(function(root){
"use strict";
const T="Terraria/items/", C="CalamityMod/", V="https://terraria.wiki.gg/wiki/", W="https://calamitymod.wiki.gg/wiki/";
const flagInfo={
 autohammer:{label:"플랜테라 이후 트러플 입주 및 자동망치 구매",source:V+"Autohammer"},
 pirateInvasion:{label:"하드모드 해적 침공 전투 가능",source:V+"Pirate_Invasion"},
 oldOnesArmyTier2:{label:"고대의 군단 2단계 오거 사냥 가능",source:V+"Old_One%27s_Army"},

 blizzardHunt:{label:"하드모드 설원 눈보라 얼음 골렘 사냥 가능",source:V+"Ice_Golem"},
 desertChest:{label:"사막 열쇠 및 사막 상자 확보",source:V+"Biome_Chests"},
 iceChest:{label:"얼어붙은 열쇠 및 얼음 상자 확보",source:V+"Biome_Chests"},
 hallowChest:{label:"신성한 열쇠 및 신성 상자 확보",source:V+"Biome_Chests"},
 crimsonChest:{label:"진홍색 열쇠 및 진홍 상자 확보 (반대 악 지형 하늘섬 포함)",source:W+"Vanilla_changes"},

 normalSeed:{label:"일반 시드 사용 (Remix·Zenith 제외)",source:V+"Remix"},
 sandstorm:{label:"하드모드 사막 모래폭풍 사냥 가능",source:V+"Sandstorm"},
 lavaBootMaterials:{label:"용암 부적·물 위를 걷는 부츠 등 탐색·낚시 재료 확보 가능",source:V+"Guide:Crafting_Terraspark_Boots"},
 steampunker:{label:"스팀펑커 입주 및 제트팩 구매 가능",source:V+"Jetpack"},
 balloonMaterials:{label:"풍선 묶음용 붉은 풍선 3개 및 점프 병 재료 확보 가능",source:W+"Vanilla_item_recipes"},
 martianMadness:{label:"화성의 광기 이벤트 이용 가능",source:V+"Martian_Madness"},
 bloodMoon:{label:"블러드 문 이벤트 이용 가능",source:V+"Blood_Moon"},
 frostMoon:{label:"서리 달 이벤트 진행 가능",source:V+"Frost_Moon"},
 pumpkinMoon:{label:"호박 달 이벤트 진행 가능",source:V+"Pumpkin_Moon"},
 jungleWitchDoctor:{label:"정글에서 주술사에게 구매 가능",source:V+"Hercules_Beetle"},
 dryad:{label:"드라이어드 입주",source:V+"Dryad"},
 greatSandShark:{label:"거대 모래 상어 파밍 가능",source:W+"Great_Sand_Shark"},
 abyssHunt:{label:"심연 하층 탐험·사냥 가능",source:W+"Abyss"},
 eclipse:{label:"일식 이벤트 이용 가능",source:V+"Solar_Eclipse"},
 goblinArmy:{label:"고블린 부대 격퇴",source:V+"Goblin_Army"},
 tinkerer:{label:"고블린 땜장이 구출",source:V+"Goblin_Tinkerer"},
 workshop:{label:"땜장이의 작업대 확보",source:V+"Tinkerer's_Workshop"},
 merchant:{label:"상인 입주",source:V+"Merchant"},
 witchDoctor:{label:"주술사 입주",source:V+"Witch_Doctor"},
 night:{label:"밤에 구매",source:V+"Pygmy_Necklace"},
 hardGoblinArmy:{label:"하드모드 고블린 부대 이벤트 이용 가능",source:V+"Goblin_Army"},
 acidRainTier2:{label:"황산비 2단계 전투 가능",source:W+"Acid_Rain"},
 graveyard:{label:"묘지 환경 확보",source:W+"Vanilla_item_recipes"}
};
const localFlags={
 [T+"1729"]:["pumpkinMoon"],[T+"1552"]:["autohammer"],
 [T+"1159"]:["witchDoctor"],[T+"1160"]:["witchDoctor"],[T+"1161"]:["witchDoctor"],
 [T+"3052"]:["hardGoblinArmy"],[T+"3053"]:["hardGoblinArmy"],[T+"3054"]:["hardGoblinArmy"],
 [T+"2584"]:["pirateInvasion"],[T+"3852"]:["oldOnesArmyTier2"],[T+"3854"]:["oldOnesArmyTier2"],

 [T+"2161"]:["blizzardHunt"],[T+"4607"]:["normalSeed","desertChest"],[T+"1572"]:["normalSeed","iceChest"],[T+"1260"]:["normalSeed","hallowChest"],[T+"1569"]:["normalSeed","crimsonChest"],
 [T+"1802"]:["pumpkinMoon"],[T+"1801"]:["pumpkinMoon"],[T+"1930"]:["frostMoon"],[T+"2882"]:["martianMadness"],[C+"OrthoceraShell"]:["acidRainTier2"],[C+"Voidstone"]:["abyssHunt"],
 [C+"NightsRay"]:["normalSeed"],[T+"157"]:["normalSeed"],
 [T+"3783"]:["sandstorm"],[T+"1344"]:["steampunker"],[C+"CalamarisLament"]:["abyssHunt"],
 [T+"863"]:["lavaBootMaterials"],[T+"906"]:["lavaBootMaterials"],
 [T+"398"]:["goblinArmy","tinkerer","workshop"],
 [T+"748"]:["steampunker"],[T+"1164"]:["balloonMaterials"],
 [C+"DefectiveSphere"]:["eclipse"], [T+"1570"]:["eclipse"],[T+"2749"]:["martianMadness"],[C+"Lumenyl"]:["abyssHunt"],
 [C+"NightmareFuel"]:["pumpkinMoon"],[C+"EndothermicEnergy"]:["frostMoon"],[C+"DarksunFragment"]:["eclipse"],[C+"PlantyMush"]:["abyssHunt"],
 [T+"1845"]:["pumpkinMoon"],[T+"1167"]:["witchDoctor","jungleWitchDoctor"],[T+"369"]:["dryad"],
 [C+"GrandScale"]:["greatSandShark"],[C+"DepthCells"]:["abyssHunt"],[C+"ReaperTooth"]:["abyssHunt"],[T+"1520"]:["eclipse"],[C+"SolarVeil"]:["eclipse"],
 [C+"TheFirstShadowflame"]:["hardGoblinArmy"],
 [C+"NuclearFuelRod"]:["acidRainTier2"],
 [T+"128"]:["goblinArmy","tinkerer"],[T+"110"]:["merchant"],[T+"2121"]:["merchant"],[T+"1158"]:["witchDoctor","night"]
};
const localEvil={[T+"2319"]:"crimson",[T+"2305"]:"crimson",[T+"2318"]:"corruption",[T+"3007"]:"crimson",[T+"3008"]:"corruption",[T+"64"]:"corruption",[T+"1256"]:"crimson",[T+"619"]:"corruption",[T+"911"]:"crimson",[T+"46"]:"corruption",[T+"795"]:"crimson",[T+"44"]:"corruption",[T+"796"]:"crimson",[T+"1290"]:"crimson",[T+"3015"]:"corruption",[T+"111"]:"corruption",[T+"68"]:"corruption",[T+"1330"]:"crimson",[T+"3016"]:"crimson"};
const effects={
"Terraria/items/938":["넉백 면역 · 팀원 피해 흡수",["knockbackImmunity","teamDamageTransfer"],"https://terraria.wiki.gg/wiki/Paladin%27s_Shield"],
"Terraria/items/1253":["체력 절반 이하에서 피해 감소 25%",["conditionalDamageReduction"],"https://terraria.wiki.gg/wiki/Frozen_Turtle_Shell"],
"Terraria/items/3997":["넉백 면역 · 체력 절반 이하 피해 감소 25% · 팀원 피해 흡수",["knockbackImmunity","conditionalDamageReduction","teamDamageTransfer"],"https://terraria.wiki.gg/wiki/Frozen_Shield"],
"Terraria/items/1290":["피격 시 이동 속도 증가",["onHitMoveSpeed"],"https://terraria.wiki.gg/wiki/Panic_Necklace"],
"Terraria/items/1578":["피격 시 꿀 버프·벌·이동 속도",["onHitRetaliation","onHitMoveSpeed","honey"],"https://terraria.wiki.gg/wiki/Sweetheart_Necklace"],
"CalamityMod/DeificAmulet":["피격 무적시간 증가 · 잃은 체력에 비례하는 추가 무적시간",["invulnerabilityFrames","onHitRetaliation","honey"],"https://calamitymod.wiki.gg/wiki/Deific_Amulet"],
"Terraria/items/857":["추가 점프",["extraJump"],"https://terraria.wiki.gg/wiki/Sandstorm_in_a_Bottle"],
"Terraria/items/987":["추가 점프",["extraJump"],"https://terraria.wiki.gg/wiki/Blizzard_in_a_Bottle"],
"Terraria/items/1163":["추가 점프와 점프 높이",["extraJump","jumpHeight"],"https://terraria.wiki.gg/wiki/Blizzard_in_a_Balloon"],
"Terraria/items/983":["추가 점프와 점프 높이",["extraJump","jumpHeight"],"https://terraria.wiki.gg/wiki/Sandstorm_in_a_Balloon"],
 [T+"5000"]:["수평 이동 및 액체 이동 보조",["speed"],V+"Terraspark_Boots"],
 [C+"HarpyRing"]:["비행 시간 및 기동성 보조",["flight"],W+"Harpy_Ring"],
 [T+"1164"]:["세 가지 추가 점프",["extraJump"],V+"Bundle_of_Balloons"],
 [T+"5331"]:["추가 점프 및 낙하 피해 면역",["extraJump","fallImmunity"],V+"Bundle_of_Horseshoe_Balloons"],
 [C+"AngelTreads"]:["달리기 및 비행 보조",["speed","flight"],W+"Angel_Treads"],
 [C+"MoonWalkers"]:["비행·달리기 통합, 날개 전환 지원",["flight","speed"],W+"Moon_Walkers"],
 [C+"VoidStriders"]:["비행·달리기 통합, 날개 전환 지원",["flight","speed"],W+"Void_Striders"],
 [C+"SeraphTracers"]:["비행·달리기 통합, 날개 전환 지원",["flight","speed"],W+"Seraph_Tracers"],
 [C+"RampartofDeities"]:["넉백 면역과 피격 후 생존 보조",["knockbackImmunity","defense"],W+"Rampart_of_Deities"],
 [C+"WingsofRebirth"]:["비행 및 이동 보조",["flight"],W+"Wings_of_Rebirth"],
 [C+"YharimsGift"]:["넉백 면역 및 공격 보조",["knockbackImmunity","damage"],W+"Yharim%27s_Gift"],
 [C+"NebulousCore"]:["치명 피해 시 부활 · 공격 피해 보조",["revive","damage"],W+"Nebulous_Core"],
 [C+"SilvaWings"]:["비행 및 이동 보조",["flight"],W+"Wings"],
 [C+"DarkSunRing"]:["넉백 면역 및 방어 보조",["knockbackImmunity","defense"],W+"Dark_Sun_Ring"],
 [T+"1845"]:["미니언 슬롯 및 소환 피해 보조",["minionCapacity","summonDamage"],V+"Necromantic_Scroll"],
 [T+"1167"]:["소환 피해 및 넉백 보조",["summonDamage","summonKnockback"],V+"Hercules_Beetle"],
 [T+"1864"]:["미니언 슬롯 및 소환 피해·넉백 보조",["minionCapacity","summonDamage"],V+"Papyrus_Scarab"],
 [C+"StatisBlessing"]:["미니언 슬롯 및 소환 피해·넉백 보조",["minionCapacity","summonDamage"],W+"Statis%27_Blessing"],
 [C+"StatisCurse"]:["미니언 슬롯 및 소환 피해 보조 · 그림자불꽃 공격과 면역",["minionCapacity","summonDamage","minionDebuff"],W+"Statis%27_Curse"],
 [C+"SilencingSheath"]:["최대 스텔스 및 스텔스 재생 보조",["maxStealth","stealthRegen"],W+"Silencing_Sheath"],
 [C+"DarkMatterSheath"]:["스텔스 최대치·재생 및 스텔스 일격 운용 보조",["maxStealth","stealthRegen","stealthCost"],W+"Dark_Matter_Sheath"],
 [T+"936"]:["근접 피해·공격 속도·넉백 보조",["meleeDamage","meleeSpeed"],W+"Vanilla_changes"],
 [T+"1343"]:["근접 피해·공격 속도 및 화염 효과",["meleeDamage","meleeSpeed"],W+"Vanilla_changes"],
 [T+"3015"]:["공격 보조 및 적 어그로 감소",["damage","aggro"],V+"Putrid_Scent"],
 [T+"4005"]:["원거리 피해 및 총기 조준 보조",["rangedDamage","zoom"],W+"Vanilla_changes"],
 [T+"935"]:["모든 공격 피해 증가",["damage"],V+"Avenger_Emblem"],
 [C+"SandSharkToothNecklace"]:["피해 및 방어 관통 증가",["damage","armorPen"],W+"Sand_Shark_Tooth_Necklace"],
 [C+"ReaperToothNecklace"]:["피해·방어 관통 증가 및 방어 부담",["damage","armorPen"],W+"Reaper_Tooth_Necklace"],
 [C+"BadgeofBravery"]:["근접 피해·치명타·공격 속도 보조",["meleeDamage","criticalChance","meleeSpeed"],W+"Badge_of_Bravery"],
 [T+"2220"]:["마법 피해 및 마나 별 수집 범위 증가",["magicDamage","manaPickup"],V+"Celestial_Emblem"],
 [C+"SigilofCalamitas"]:["마법 피해 및 마나 운용 보조",["magicDamage","mana"],W+"Sigil_of_Calamitas"],
 [C+"StarbusterCore"]:["미니언 슬롯 및 추가 아스트랄 폭발",["minionCapacity","minionExtraHit"],W+"Starbuster_Core"],
 [C+"StarTaintedGenerator"]:["미니언 슬롯 및 추가 타격 · 하위 배터리와 슬롯 효과 중첩 제한",["minionCapacity","minionExtraHit"],W+"Star-Tainted_Generator"],
 [C+"VampiricTalisman"]:["로그 치명타 생명력 흡수 및 스텔스 일격 후 치명타 보조",["rogueCrit","lifesteal"],W+"Vampiric_Talisman"],
 [C+"SpectralVeil"]:["스텔스 소모 순간이동 및 일시 무적",["stealthCost","teleport","invulnerability"],W+"Spectral_Veil"],
 [C+"Affliction"]:["최대 체력·체력 재생·피해 감소·방어력·공격 및 팀원 보조",["maxLife","lifeRegen","damageReduction","defense","damage"],W+"Affliction"],
 [C+"BloodflareCore"]:["넉백 면역 및 방어 피해 회복 시 체력 회복 · 방어 피해 증가 대가",["knockbackImmunity","defenseDamageRecovery"],W+"Bloodflare_Core"],
 [C+"ElysianWings"]:["비행 및 느린 낙하",["flight"],W+"Elysian_Wings"],
 [C+"ElysianAegis"]:["돌진 및 방어 보조",["dash","defense"],W+"Elysian_Aegis"],
 [C+"TarragonWings"]:["비행 및 느린 낙하",["flight"],W+"Tarragon_Wings"],
 [T+"4954"]:["비행 및 호버 이동",["flight"],W+"Wings"],
 [C+"WarbanneroftheRighteous"]:["가까운 적에 대한 피해 보조",["damage"],W+"Warbanner_of_the_Righteous"],
 [C+"HideofAstrumDeus"]:["트루 밀리 타격 시 별 공격 · 피격 시 폭발 및 트루 밀리 강화",["trueMelee","extraProjectile"],W+"Hide_of_Astrum_Deus"],
 [T+"2609"]:["비행 이동 및 느린 낙하",["flight"],W+"Wings"],
 [C+"BloodPact"]:["최대 체력 및 회복 물약 회복량 증가 · 출혈 계열 면역",["maxLife","healing"],W+"Blood_Pact"],
 [C+"FleshTotem"]:["마나 저장 및 피격 시 유도 투사체 방출",["mana","extraProjectile"],W+"Flesh_Totem"],
 [C+"HadalMantle"]:["비행 및 느린 낙하 · 골렘 이후 제작",["flight"],W+"Hadal_Mantle"],
 [T+"4989"]:["이동·점프·비행 보조 · 무한 비행 없음",["speed","flight"],W+"Vanilla_Changes"],
 [T+"1248"]:["치명타 확률 증가 · 소환 공격의 일반 치명타는 가정하지 않음",["criticalChance"],V+"Eye_of_the_Golem"],
 [T+"3337"]:["정지 중 체력 재생 증가 · 이동 중 효율 제한",["lifeRegen"],V+"Shiny_Stone"],
 [T+"3336"]:["주변에 생성되는 포자가 적을 추적해 공격",["extraProjectile"],V+"Spore_Sac"],
 [C+"PearlofEnthrallment"]:["물의 정령 소환 공격 · 소환 피해 보너스 적용",["extraMinion"],W+"Pearl_of_Enthrallment"],
 [C+"TheCommunity"]:["선행 보스 처치 진행도에 따른 공격·생존·이동 능력 보조",["damage","defense","speed","flight"],W+"The_Community"],
 [C+"HallowedRune"]:["미니언 공격으로 발동하는 버프와 별 공격 보조",["summonBuff","extraProjectile"],W+"Hallowed_Rune"],
 [C+"RoverDrive"]:["피해를 흡수하는 재충전 보호막 · 상시 방어력 증가가 아님",["barrier"],W+"Rover_Drive"],
 [T+"3200"]:["달리기 속도 보조",["sprint"],V+"Sailfish_Boots"],
 [T+"3990"]:["달리기, 점프 속도 및 안전 낙하 거리 보조",["sprint","jumpSpeed","fallDistance"],V+"Amphibian_Boots"],
 [T+"399"]:["추가 점프 및 점프 높이 보조",["doubleJump","jumpHeight"],V+"Cloud_in_a_Balloon"],
 [T+"1250"]:["추가 점프, 점프 높이 및 낙하 피해 면역",["doubleJump","jumpHeight","fallImmunity"],V+"Blue_Horseshoe_Balloon"],
 [T+"554"]:["피격 후 무적 시간 연장",["iframes"],V+"Cross_Necklace"],
 [T+"862"]:["피격 후 무적 시간 연장 및 별 반격",["iframes","onHitStars"],V+"Star_Veil"],
 [T+"3016"]:["방어력·최대 체력 보조 및 적 어그로 증가",["defense","maxLife","aggro"],V+"Flesh_Knuckles"],
 [T+"3992"]:["근접·채찍 공격 속도 및 방어 보조 · 적 어그로 증가",["meleeSpeed","whipSpeed","defense","aggro"],V+"Berserker%27s_Glove"],
 [T+"4002"]:["화살집 효과 및 칼라미티의 화살 헬파이어 부여",["arrowDamage","arrowVelocity","ammoSave","hellfire"],W+"Vanilla_changes"],
 [C+"RaidersTalisman"]:["스텔스 일격 후 일반 로그 공격 치명타 보조",["rogueCrit","stealthStrike"],W+"Raider%27s_Talisman"],
 [C+"MirageMirror"]:["스텔스 재생 보조",["stealthRegen"],W+"Mirage_Mirror"],
 [C+"LuxorsGift"]:["무기 공격 종류에 따라 추가 투사체 발생 · 발동 제한 존재",["extraProjectile"],W+"Luxor%27s_Gift"],
 [C+"RottenDogtooth"]:["스텔스 일격 피해 증가 및 방어 약화 디버프 부여",["stealthDamage","stealthDebuff"],W+"Rotten_Dogtooth"],
 [C+"TheFirstShadowflame"]:["미니언 타격에 그림자불꽃 디버프 부여",["minionDebuff"],W+"The_First_Shadowflame"],
 [C+"NuclearFuelRod"]:["미니언 슬롯 증가 및 추가 방사능 공격",["minionCapacity","minionExtraHit"],W+"Nuclear_Fuel_Rod"],
 [T+"982"]:["최대 마나와 마나 재생 보조",["maxMana","manaRegen"],V+"Mana_Regeneration_Band"],
 [T+"1595"]:["최대 마나 증가 및 피격 시 마나 회복",["maxMana","manaOnHit"],V+"Magic_Cuffs"],
 [T+"2221"]:["피격 시 마나 회복과 마나 별 수집 범위 확대",["manaOnHit","manaPickup"],V+"Celestial_Cuffs"],
 [T+"1132"]:["피격 시 벌 소환 및 꿀 버프 · 칼라미티 2.2.0 이후 벌의 독 부여 없음",["onHitBees","honeyBuff"],W+"2.2.0"],
 [T+"4007"]:["방어 관통 및 피격 시 벌 소환·꿀 버프",["armorPen","onHitBees","honeyBuff"],V+"Stinger_Necklace"],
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
 [C+"ScionsCurio"]:["적 처치 또는 피격 시 방사능 폭발 발생 · 원거리 공격과 궁합",["irradiatedBlast"],W+"Scions_Curio"],
 [C+"SpiritGlyph"]:["영혼 효과를 통한 소환 공격 보조",["summonSpirit"],W+"Spirit_Glyph"],
 [C+"JellyChargedBattery"]:["미니언 공격으로 추가 에너지 구체 발생",["minionExtraHit"],W+"Jelly-Charged_Battery"],
 [C+"FrostFlare"]:["체력이 낮을 때 방어력 증가 및 공격에 동상 효과",["lowHealthDefense","frostbite"],W+"Combat_Accessories"],
 [C+"CorrosiveSpine"]:["황산 바다 독성 게이지 축적 완화 및 이동·디버프 보조",["sulphurMeter","moveSpeed","debuffDamage"],W+"2.1.0"],
 [C+"RoseStone"]:["공격 소환체 제공 · 소환 피해 보너스 적용 여부 미검증",["defensiveMinion"],W+"Rose_Stone"],

 [T+"111"]:["최대 마나 증가",["maxMana"],V+"Band_of_Starpower"],
 [T+"285"]:["이동 속도 증가",["moveSpeed"],V+"Aglet"],
 [T+"159"]:["점프 높이 보조",["jumpHeight"],V+"Shiny_Red_Balloon"],
 [T+"1158"]:["추가 미니언 슬롯 제공",["minionCapacity"],V+"Pygmy_Necklace"],
 [T+"156"]:["넉백 방지",["knockbackImmunity"],V+"Cobalt_Shield"],
 [C+"CoinofDeceit"]:["로그 치명타율 증가 및 스텔스 일격에 필요한 스텔스 감소",["rogueCrit","stealthCost"],W+"Coin_of_Deceit"],
 [C+"WulfrumBattery"]:["소환 공격력 증가 및 소환체 조명",["summonDamage","minionLight"],W+"Combat_Accessories"],
 [C+"ScuttlersJewel"]:["스텔스 일격 투사체의 명중 또는 소멸 시 보석 가시 발생",["stealthExtraHit"],W+"Scuttler%27s_Jewel"],
 [T+"1322"]:["근접 공격으로 지옥불 디버프 부여",["meleeDebuff"],V+"Magma_Stone"],
 [C+"FungalClump"]:["적에게 달라붙는 소환체가 공격하고 회복 구체 생성",["healingMinion"],W+"Fungal_Clump"],
 [C+"VoltaicJelly"]:["미니언 슬롯 증가 및 미니언 타격에 정전기 방전 효과",["minionCapacity","minionDebuff"],W+"Combat_Accessories"],
 [C+"SkylineWings"]:["하드모드 이전 비행 장비",["wingFlight"],W+"Skyline_Wings"],
 [C+"ShieldoftheOcean"]:["방어력 증가 및 액체에 잠겼을 때 추가 방어 보조",["defense","submergedDefense"],W+"Shields"],
 [C+"FilthyGlove"]:["스텔스 일격의 방어 관통 및 피해 증가",["stealthArmorPen","stealthDamage"],W+"Filthy_Glove"],
 [C+"BloodstainedGlove"]:["스텔스 일격의 방어 관통 및 회복 효과",["stealthArmorPen","stealthHealing"],W+"Bloodstained_Glove"],
 [C+"ManaPolarizer"]:["최대 마나 증가 (다른 효과 및 수치 검토 중)",["maxMana"],W+"Restorative_Accessories"],
 [T+"490"]:["근접 공격력 증가",["meleeDamage"],V+"Emblem"],
 [T+"491"]:["원거리 공격력 증가",["rangedDamage"],V+"Emblem"],
 [T+"489"]:["마법 공격력 증가",["magicDamage"],V+"Emblem"],
 [T+"2998"]:["소환 공격력 증가",["summonDamage"],V+"Emblem"],
 [C+"RogueEmblem"]:["로그 공격력 증가",["rogueDamage"],W+"Rogue_Emblem"],
 [T+"761"]:["비행 및 낙하 제어",["wingFlight"],W+"Wings"],
 [T+"1321"]:["화살 계열 무기 성능 보조 · 총기에는 적용되지 않음",["arrowWeapon"],V+"Magic_Quiver"],
 [C+"WulfrumAcrobaticsPack"]:["울프럼 새총형 갈고리 제공",["slingshotHook"],W+"Wulfrum_Acrobatics_Pack"],
 [T+"49"]:["체력 재생 보조",["lifeRegen"],V+"Band_of_Regeneration"],
 [T+"216"]:["방어력 증가",["defense"],V+"Shackle"],
 [T+"3212"]:["방어 관통 증가",["armorPen"],V+"Shark_Tooth_Necklace"],
 [T+"3097"]:["대시 이동 제공",["dash"],W+"Dash"],
 [T+"3224"]:["피해 감소 효과",["damageReduction"],V+"Worm_Scarf"],
 [T+"3223"]:["재사용 대기시간이 있는 회피 효과",["cooldownDodge"],W+"Dodge"],
 [C+"RottenBrain"]:["피격 시 공격하는 크리퍼 생성",["onHitRetaliation"],W+"Rotten_Brain"],
 [C+"BloodyWormTooth"]:["근접 공격력 증가",["meleeDamage"],W+"Bloody_Worm_Tooth"],
 [T+"785"]:["비행 및 낙하 제어",["wingFlight"],W+"Wings"],
 [T+"397"]:["넉백과 뜨거운 블록 접촉 피해 방지",["knockbackImmunity","burningImmunity"],V+"Obsidian_Shield"],
 [T+"2423"]:["점프 및 상승 기동성 보조",["jumpHeight","ascent"],V+"Frog_Leg"],
 [C+"RuinMedallion"]:["스텔스 일격에 필요한 스텔스 감소",["stealthCost"],W+"Ruin_Medallion"],
 [C+"BloodyWormScarf"]:["근접 공격 및 피해 감소 보조",["meleeDamage","damageReduction"],W+"Bloody_Worm_Scarf"],
 [C+"AmalgamatedBrain"]:["피격 대응 효과",["onHitRetaliation"],W+"Amalgamated_Brain"]

};
const integratedAccessoryEffects={"CalamityMod/AscendantInsignia":["날개 비행 시간 +4%, 이동·점프 속도 +15%, 가속 강화 · 단축키로 1.5초 무한 비행(재사용 4초)",["moveSpeed","wingFlight","ascent"],"https://calamitymod.wiki.gg/wiki/Ascendant_Insignia"],"CalamityMod/AureateBooster":["비행 및 활공 · 위 키로 빠르게 상승",["wingFlight","ascent"],"https://calamitymod.wiki.gg/wiki/Aureate_Booster"],"CalamityMod/DeadshotBrooch":["원거리 피해 +12%, 치명타 +7%, 탄약 소모 확률 -20% · 단축키로 현재 탄종의 탄약 순서 변경",["rangedDamage","rangedCrit","ammoSave"],"https://calamitymod.wiki.gg/wiki/Deadshot_Brooch"],"CalamityMod/ElementalGauntlet":["근접 피해·속도 +15%, 치명타 +5%, 트루 밀리 피해 +20% · 자동 공격, 크기, 넉백 및 원소 혼합 디버프 · 하위 아이템 중첩 불가",["meleeDamage","meleeSpeed","meleeCrit","trueMeleeDamage","meleeDebuff"],"https://calamitymod.wiki.gg/wiki/Elemental_Gauntlet"],"CalamityMod/ExodusWings":["비행 및 활공 · 엠피리언(최고천) 방어구 장착 시 전용 버프",["wingFlight"],"https://calamitymod.wiki.gg/wiki/Exodus_Wings"],"CalamityMod/MOAB":["비행·빠른 상승·점프 속도 +32%·자동 점프 및 3종 추가 점프 · 제트팩 효과 끄기 가능",["wingFlight","ascent","doubleJump"],"https://calamitymod.wiki.gg/wiki/MOAB"],"CalamityMod/NecklaceofVexation":["잃은 체력에 따라 피해 최대 +30% · 모든 공격에 맹독 부여, 낮은 체력을 일부러 유지하지 말 것",["damage","lowHealthDamage","venom"],"https://calamitymod.wiki.gg/wiki/Necklace_of_Vexation"],"CalamityMod/Nucleogenesis":["최대 미니언 슬롯 +4, 소환 피해 +15%, 소환 넉백 및 추가 불꽃·디버프 · 하위 아이템 중첩 불가",["minionCapacity","summonDamage","minionExtraHit"],"https://calamitymod.wiki.gg/wiki/Nucleogenesis"],"CalamityMod/OrnateShield":["돌진 제공 · 돌진으로 적을 들이받을 때 피해 없이 통과 가능",["dash"],"https://calamitymod.wiki.gg/wiki/Ornate_Shield"],"CalamityMod/RadiantOoze":["잃은 체력에 비례하여 체력 재생 +0.5~+2.5",["lifeRegen"],"https://calamitymod.wiki.gg/wiki/Radiant_Ooze"],"CalamityMod/ShieldoftheHighRuler":["최대 체력 +10, 넉백·다수 디버프 면역, 강화 돌진 · 마주 보는 투사체 피해 15% 감소",["dash","knockbackImmunity","projectileDamageReduction"],"https://calamitymod.wiki.gg/wiki/Shield_of_the_High_Ruler"],"CalamityMod/StarlightWings":["비행 및 활공",["wingFlight"],"https://calamitymod.wiki.gg/wiki/Starlight_Wings"],"Terraria/items/1301":["공격력 +10%, 치명타 확률 +8% (정적 툴팁)",["damage","crit"],"https://terraria.wiki.gg/wiki/Destroyer_Emblem"],"Terraria/items/3991":["마나 소모율 -8%, 마나 포션 자동 사용, 어그로 감소",["manaCost","autoManaPotion"],"https://terraria.wiki.gg/wiki/Arcane_Flower"],"Terraria/items/3998":["넉백 면역 · 체력 25% 이상이면 팀원 피해 25% 흡수 · 어그로 증가, 솔로에서는 팀 효과 없음",["knockbackImmunity","teamDamageRedirect"],"https://terraria.wiki.gg/wiki/Hero_Shield"],"Terraria/items/4006":["화살 피해 +10%, 탄속 증가, 20% 화살 절약, 어그로 감소",["arrowWeapon","arrowDamage","ammoSave"],"https://terraria.wiki.gg/wiki/Stalker%27s_Quiver"],"Terraria/items/1165":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Bat_Wings"],"Terraria/items/1866":["비행 및 활공 · 아래 키 호버링",["wingFlight"],"https://terraria.wiki.gg/wiki/Hoverboard"],"Terraria/items/3468":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Solar_Wings"],"Terraria/items/3469":["비행 및 활공 · 아래 키 호버링",["wingFlight"],"https://terraria.wiki.gg/wiki/Vortex_Booster"],"Terraria/items/3470":["비행 및 활공 · 아래 키 호버링",["wingFlight"],"https://terraria.wiki.gg/wiki/Nebula_Mantle"],"Terraria/items/3471":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Stardust_Wings"],"Terraria/items/492":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Demon_Wings"],"Terraria/items/493":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Angel_Wings"],"Terraria/items/749":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Butterfly_Wings"],"Terraria/items/823":["비행 및 활공",["wingFlight"],"https://terraria.wiki.gg/wiki/Spectre_Wings"],"Terraria/items/748":["비행 및 활공 · 위 키 빠른 상승 · 스팀펑커 구매 조건 확인",["wingFlight","ascent"],"https://terraria.wiki.gg/wiki/Jetpack"],"Terraria/items/934":["몇 초간 체공 · 일반 날개와 동일한 지속 비행은 아님",["hover"],"https://terraria.wiki.gg/wiki/Flying_Carpet"],"Terraria/items/536":["근접 넉백 및 무기 크기 증가",["meleeKnockback","meleeSize"],"https://terraria.wiki.gg/wiki/Titan_Glove"],"Terraria/items/2219":["마나 별 수집 범위 증가",["manaPickup"],"https://terraria.wiki.gg/wiki/Celestial_Magnet"]};
Object.assign(effects,integratedAccessoryEffects);
const sharedSource=W+"Vanilla_changes";
function create(D,legacy,index){
 const records=Object.create(null);
 const validFlags=Object.keys(flagInfo);
 const arr=x=>Array.isArray(x)?x:[];
 const exact=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const uniq=x=>[...new Set(x)];
 function routes(id,seen=new Set(),gear=false){
  const p=legacy.proofs[id];if(!p||seen.has(id))return [];
  const next=new Set(seen).add(id);
  const base={item:id,kind:p.kind,source:p.source,allBosses:arr(p.prerequisites),anyBosses:arr(p.any),minMechs:p.minMechs||0,worlds:p.worlds||legacy.worlds,
   flags:uniq([...(localFlags[id]||[]),...(gear&&id===C+"BloodOrb"?["bloodMoon"]:[]),...(arr(p.tiles).includes("Terraria/TinkerersWorkbench")?["goblinArmy","tinkerer","workshop"]:[])]),evil:localEvil[id]||null,lootConditions:p.exactConditions||null,materials:[],recipe:null,note:p.note};
  const conversion=p.conversion?[{...base,kind:"conversion",source:p.conversion.source,allBosses:[],anyBosses:[],minMechs:0,flags:["goblinArmy","tinkerer","workshop","graveyard"],recipe:p.conversion.rid,materials:[{quantity:1,choices:[{id:p.conversion.material,routes:routes(p.conversion.material,next,gear)}]}]}]:[];
  if((gear||integratedAccessoryEffects[id])&&p.requiresAny?.length)base.materials.push({quantity:null,choices:p.requiresAny.map(k=>({id:k,routes:routes(k,next,gear)}))});
  if(p.kind!=="recipe")return [base,...conversion];
  return [p,...(p.alternate?[p.alternate]:[])].map(q=>{
   const recipe=D.recipes[q.rid];
   if(!recipe||!D.items[id]?.recipes.includes(q.rid)||!exact(recipe.ingredients.map(i=>[i.id,i.stack]),q.ingredients))throw Error("Recipe mismatch "+id+"/"+q.rid);
   const materials=q.ingredients.map(([mat,quantity])=>{
    const choices=[mat];
    for(const [g,ids] of Object.entries(p.groupAlternatives||{}))if(D.groups[g]?.members.includes(mat))for(const alt of ids)if(D.groups[g].members.includes(alt))choices.push(alt);
    return {quantity,choices:uniq(choices).map(k=>({id:k,routes:routes(k,next,gear)}))};
   });
   return {...base,recipe:q.rid,materials:[...base.materials,...materials]};
  });
 }
 for(const [id,m] of Object.entries(legacy.accessoryMeta)){
  if(!index.nodes[id]?.isAccessory||!legacy.proofs[id])throw Error("Missing legacy accessory "+id);
  const r=routes(id,new Set(),[C+"RampartofDeities",C+"AngelTreads",C+"MoonWalkers",C+"VoidStriders",C+"SeraphTracers"].includes(id)),e=effects[id];
  records[id]={id,routeStatus:"catalog-and-legacy-route",routes:r,effectStatus:e?"qualitative-index-evidence":"legacy-summary-only",effect:e?{summary:e[0],tags:e[1],sources:[e[2],...(id.startsWith(T)?[sharedSource]:[])],values:null,versionExact:false}:null,
   // No automatic new candidate approval; numerical effects and compatibility still require review.
   recommendationStatus:"legacy-candidate",family:m.family};
 }

 // These are pair-specific statements, not blanket exclusions for all upgrades.
 const relationships=[
 ...[C+"StatisBlessing",T+"1864",T+"1845",T+"1158",C+"TheFirstShadowflame"].map(b=>({a:C+"StatisCurse",b,kind:"effect-nonstack",effect:"상위 소환 장신구의 하위 미니언 슬롯 또는 그림자불꽃 효과 중첩 제한",source:W+"Statis%27_Curse"})),
 {a:C+"DarkMatterSheath",b:C+"SilencingSheath",kind:"effect-nonstack",effect:"하위 스텔스 효과 중첩 제한",source:W+"Dark_Matter_Sheath"},
 {a:C+"DarkMatterSheath",b:C+"RuinMedallion",kind:"effect-nonstack",effect:"하위 스텔스 일격 소모 효과 중첩 제한",source:W+"Dark_Matter_Sheath"},
 {a:C+"StarTaintedGenerator",b:C+"StarbusterCore",kind:"effect-nonstack",effect:"미니언 슬롯 및 하위 효과 중첩 제한",source:W+"Star-Tainted_Generator"},
 {a:C+"StarTaintedGenerator",b:C+"NuclearFuelRod",kind:"effect-nonstack",effect:"하위 배터리 미니언 슬롯 중첩 제한",source:W+"Star-Tainted_Generator"},
 {a:T+"554",b:T+"862",kind:"effect-nonstack",effect:"피격 후 무적 시간 증가 효과 중첩 제한 · 바닐라 참고",source:V+"Star_Veil",scope:"vanilla-reference"},
 {a:T+"159",b:T+"399",kind:"effect-nonstack",effect:"풍선의 점프 보조 중복 추천 제외 · 바닐라 참고",source:V+"Cloud_in_a_Balloon",scope:"vanilla-reference"},
 {a:T+"159",b:T+"1250",kind:"effect-nonstack",effect:"풍선의 점프 보조 중복 추천 제외 · 바닐라 참고",source:V+"Blue_Horseshoe_Balloon",scope:"vanilla-reference"},
 {a:T+"158",b:T+"1250",kind:"effect-nonstack",effect:"낙하 피해 면역 중복",source:V+"Blue_Horseshoe_Balloon",scope:"vanilla-reference"},
 {a:T+"2423",b:T+"3990",kind:"effect-stacks",effect:"바닐라에서 점프 속도 및 안전 낙하 거리 중첩 가능 · 칼라미티 실측 미확인",source:V+"Amphibian_Boots",scope:"vanilla-reference"},
 {a:T+"1321",b:T+"4002",kind:"effect-stacks",effect:"바닐라 문서의 화살 피해 중첩 · 탄속·넉백·탄약 절약은 중첩되지 않음. 칼라미티 실측 전 같은 계열 보수 제외",source:V+"Magic_Quiver",scope:"vanilla-reference"},
 {a:C+"NuclearFuelRod",b:C+"JellyChargedBattery",kind:"effect-nonstack",effect:"방사능 오라가 배터리의 추가 구체 생성 효과를 대체함 · 다른 효과 전체가 중첩 불가하다는 뜻은 아님",source:W+"Nuclear_Fuel_Rod"},
 {a:C+"NuclearFuelRod",b:C+"StarTaintedGenerator",kind:"effect-nonstack",effect:"발전기 폭발이 핵연료봉 오라 효과를 대체함",source:W+"Star-Tainted_Generator"},
 {a:T+"1595",b:T+"2221",kind:"effect-nonstack",effect:"피격 시 마나 회복 효과 중첩 제한(바닐라 참고 · 칼라미티 실측 전 보수적 제외)",source:V+"Celestial_Cuffs",scope:"vanilla-reference"},
 {a:T+"1132",b:T+"4007",kind:"effect-nonstack",effect:"벌 소환 및 꿀 버프 중첩 제한(바닐라 참고 · 칼라미티 실측 전 보수적 제외)",source:V+"Stinger_Necklace",scope:"vanilla-reference"},
 {a:T+"3212",b:T+"4007",kind:"effect-stacks",effect:"방어 관통 중첩 가능(바닐라 참고 · 칼라미티 확인 전 같은 계열 제외 유지)",source:V+"Stinger_Necklace",scope:"vanilla-reference"},
 {a:C+"VoltaicJelly",b:C+"JellyChargedBattery",kind:"effect-nonstack",effect:"소환 관련 효과 중첩 제한",source:W+"Jelly-Charged_Battery"},
 {a:C+"VoltaicJelly",b:C+"StarTaintedGenerator",kind:"effect-nonstack",effect:"소환 관련 효과 중첩 제한",source:W+"Voltaic_Jelly"},
 {a:C+"JellyChargedBattery",b:C+"StarTaintedGenerator",kind:"effect-nonstack",effect:"소환 관련 효과 중첩 제한",source:W+"Jelly-Charged_Battery"},
 {a:T+"3224",b:C+"BloodyWormScarf",kind:"effect-stacks",effect:"피해 감소 효과 중첩 가능 · 칼라미티 피해 감소 계산 규칙 별도",source:W+"Bloody_Worm_Scarf"},
 {a:T+"159",b:T+"2423",kind:"effect-stacks",effect:"점프 보너스 중첩 (바닐라 문서 기준)",source:V+"Shiny_Red_Balloon",scope:"vanilla-reference"}
 ];
 const wings=Object.keys(legacy.accessoryMeta).filter(k=>legacy.accessoryMeta[k].family==='wings'&&![C+'MoonWalkers',C+'VoidStriders',C+'SeraphTracers',C+'MOAB'].includes(k));
 for(let i=0;i<wings.length;i++)for(let j=i+1;j<wings.length;j++)relationships.push({a:wings[i],b:wings[j],kind:"equip-conflict",effect:"날개 동시 장착 제한",source:W+"Wings"});
 // Hybrid movement gear is recommended in its wing-enabled default form; do not treat the toggle as an unconditional equip ban.
 const hybrids=[C+"MoonWalkers",C+"VoidStriders",C+"SeraphTracers"].filter(k=>legacy.accessoryMeta[k]);
 for(const a of hybrids)for(const b of Object.keys(legacy.accessoryMeta)){
  if(b===a||hybrids.includes(b)&&a>b)continue;
  const family=legacy.accessoryMeta[b].family;
  if(["wings","boots","harpyRing"].includes(family))relationships.push({a,b,kind:"family-conservative",effect:family==="wings"?"날개 활성 상태에서는 다른 날개와 병용 불가 · 날개 끄기 가능":"하위 이동 장신구와 효과 중복 검토 전 보수적으로 교체 추천",source:W+a.slice(C.length).replace(/([a-z])([A-Z])/g,"$1_$2")});
 }
 for(const a of [C+"AngelTreads",T+"1164",T+"5331"].filter(k=>legacy.accessoryMeta[k]))for(const b of Object.keys(legacy.accessoryMeta)){
  if(a===b||[C+"AngelTreads",T+"1164",T+"5331"].includes(b)&&a>b)continue;
  const family=legacy.accessoryMeta[b].family;
  if((a===C+"AngelTreads"&&["boots","harpyRing"].includes(family))||(a!==C+"AngelTreads"&&["jump","balloon"].includes(family)))relationships.push({a,b,kind:"family-conservative",effect:"이동 하위 효과 중복 검토 전 보수적으로 교체 추천",source:W+"Movement_Accessories"});
 }
 // Tooltip explicitly states descendant nonstacking, not equipment ban.
 for(const b of [C+'StarTaintedGenerator',C+'StatisCurse',C+'StatisBlessing',C+'StarbusterCore',C+'NuclearFuelRod',C+'VoltaicJelly',C+'JellyChargedBattery',T+'1864',T+'1845',T+'1158',C+'TheFirstShadowflame'])relationships.push({a:C+'Nucleogenesis',b,kind:'effect-nonstack',effect:'하위 소환 장신구 효과 중첩 제한 · 장착 금지와 구분',source:W+'Nucleogenesis'});
 for(const b of [T+'211',T+'536',T+'897',T+'936',T+'1343',T+'1322'])relationships.push({a:C+'ElementalGauntlet',b,kind:'effect-nonstack',effect:'하위 근접 장신구 효과 중첩 제한',source:W+'Elemental_Gauntlet'});
 for(const b of Object.keys(legacy.accessoryMeta).filter(k=>k!==C+'MOAB'&&['wings','jump','balloon'].includes(legacy.accessoryMeta[k].family)))relationships.push({a:C+'MOAB',b,kind:'family-conservative',effect:'제트팩 활성 또는 하위 점프 효과 중복 · 끄기 옵션 고려, 보수적 추천 제외',source:W+'MOAB'});
 for(const b of Object.keys(legacy.accessoryMeta).filter(k=>k!==C+'ShieldoftheHighRuler'&&['shield','dash'].includes(legacy.accessoryMeta[k].family)))relationships.push({a:C+'ShieldoftheHighRuler',b,kind:'family-conservative',effect:'돌진·넉백 면역 중복 가능성 · 보수적 추천 제외',source:W+'Shield_of_the_High_Ruler'});
 for(const b of [T+'555',T+'4000',T+'4001'])relationships.push({a:T+'3991',b,kind:'family-conservative',effect:'자동 마나 포션 및 마나 소비 감소 중복 검토 전 보수적 제외',source:V+'Arcane_Flower'});
 for(const b of [T+'1321',T+'4002'])relationships.push({a:T+'4006',b,kind:'family-conservative',effect:'화살집 효과 중첩 실측 전 보수적 제외',source:V+'Stalker%27s_Quiver'});
 const heldEffects={
 [C+"RuinMedallion"]:["스텔스 일격에 필요한 스텔스 감소",["stealthCost"],W+"Ruin_Medallion"],
 [C+"BloodyWormScarf"]:["근접 공격 및 피해 감소 보조",["meleeDamage","damageReduction"],W+"Bloody_Worm_Scarf"],
 [C+"AmalgamatedBrain"]:["피격 시 주변 혼란 및 공격 크리퍼 생성",["onHitRetaliation","confusion"],W+"Amalgamated_Brain"],
 [C+"StarTaintedGenerator"]:["소환 공격에 추가 폭발 효과",["minionExtraHit"],W+"Star-Tainted_Generator"],
 [T+"2423"]:["점프 성능 보조",["jumpHeight"],V+"Shiny_Red_Balloon"]
 };
 const held=Object.create(null);
 for(const [id,e] of Object.entries(heldEffects)){
  if(!index.nodes[id]?.isAccessory)throw Error("Held effect ID not in catalog: "+id);
  if(records[id])continue;
  held[id]={id,effect:{summary:e[0],tags:e[1],sources:[e[2]],values:null,versionExact:false},recommendationStatus:"hold",routeStatus:"unreviewed"};
 }
 for(const q of relationships)if(q.a===q.b||!index.nodes[q.a]?.isAccessory||!index.nodes[q.b]?.isAccessory)throw Error("Relationship endpoint not in catalog");
 function pair(a,b){if(a===b)return {kind:"duplicate",effect:"동일 아이템 중복",source:null};return relationships.find(q=>q.a===a&&q.b===b||q.a===b&&q.b===a)||{kind:"unreviewed",effect:null,source:null};}
 function recommendationPair(a,b){
  const rel=pair(a,b),sameFamily=!!legacy.accessoryMeta[a]&&!!legacy.accessoryMeta[b]&&legacy.accessoryMeta[a].family===legacy.accessoryMeta[b].family;
  if(['duplicate','equip-conflict','effect-nonstack','family-conservative'].includes(rel.kind))return {...rel,allowed:false}; // nonstack is recommendation exclusion, not equip ban
  if(rel.kind==='effect-stacks'&&!rel.scope)return {...rel,allowed:true};
  if(sameFamily)return {kind:'family-conservative',allowed:false,effect:'같은 계열 · 실제 중첩 미확인으로 추천에서 제외',source:null};
  return {...rel,allowed:true}; // no known conflict, not verified compatibility
 }
 function details(id){return records[id]||held[id]||null;}

 // Conditions are three-state. A possible route with unknown requirements is conditional, never ready.
 const gearRoutes=new Map();
 function evaluateGear(id,ctx){if(!gearRoutes.has(id))gearRoutes.set(id,{routes:routes(id,new Set(),true)});return evaluate(id,ctx,gearRoutes.get(id));}
 function evaluate(id,ctx,override=null){
  const rec=override||records[id];if(!rec||!rec.routes.length)return {state:"unreviewed",missing:[],unknown:[]};
  if(!legacy.worlds.includes(ctx.world)||!ctx.boss||!legacy.proof(D,ctx.boss,id,ctx.world,new Set(),new Set(ctx.cleared||[])))return {state:"blocked",missing:["선행 보스·난이도·도감 경로"],unknown:[]};
  const bossRecord=legacy.records[ctx.boss]||legacy.hardRecords[ctx.boss],clearedSet=new Set(ctx.cleared||[]);
  const permitted=k=>k!==ctx.boss&&bossRecord.allowed.includes(k)&&!!D.npcs?.[k]&&(clearedSet.has(k)||(bossRecord.hardmode&&k==="Terraria/npcs/113")||(bossRecord.postMoon&&k==="Terraria/npcs/396"));
  function one(route){
   let missing=[],unknown=[];
   if(!route.worlds.includes(ctx.world)||route.allBosses.some(k=>!permitted(k))||(route.anyBosses.length&&!route.anyBosses.some(permitted))||(route.minMechs&&legacy.mechs.filter(permitted).length<route.minMechs))missing.push("boss-route");
   for(const f of route.flags){const val=ctx.flags?.[f];if(val===false)missing.push(f);else if(val!==true)unknown.push(f);}
   if(route.evil&&ctx.evil!==route.evil&&ctx.evil!=="both"){if(!ctx.evil||ctx.evil==="unknown")unknown.push("evil:"+route.evil);else missing.push("evil:"+route.evil);}
   for(const mat of route.materials){
    const choices=mat.choices.flatMap(c=>c.routes.map(one));
    const best=choose(choices);missing.push(...best.missing);unknown.push(...best.unknown);
   }
   return {state:missing.length?"blocked":unknown.length?"conditional":"route-ready",missing:uniq(missing),unknown:uniq(unknown)};
  }
  function choose(choices){
   if(!choices.length)return {state:"blocked",missing:["material-route"],unknown:[]};
   return choices.sort((a,b)=>({"route-ready":0,conditional:1,blocked:2}[a.state]-{"route-ready":0,conditional:1,blocked:2}[b.state])||a.unknown.length-b.unknown.length||a.missing.length-b.missing.length)[0];
  }
  return choose(rec.routes.map(one));
 }
 function label(k){return flagInfo[k]?.label||(k==="boss-route"?"선행 보스 조건":null)||(k==="evil:corruption"?"오염지대 획득 경로":k==="evil:crimson"?"진홍지대 획득 경로":k==="material-route"?"재료 세부 획득 경로":k);}
 function weaponFit(id,job,type="any"){if(type==="any")return true;if(job==="ranged"&&[T+"1321",T+"4002",T+"4006"].includes(id))return type==="arrow"||type==="stake";return true;}
 return {records,held,relationships,pair,recommendationPair,details,evaluate,evaluateGear,label,weaponFit,flags:flagInfo};
}
root.accessoryReviewV133={create};
})(typeof window==="undefined"?globalThis:window);
