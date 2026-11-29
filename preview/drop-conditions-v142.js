/* V142-B2: source-specific reviewed gates. Never treat a raw report rate as a usable probability. */
(function(root){
"use strict";
const C="CalamityMod/", W="https://calamitymod.wiki.gg/wiki/", lambda="CalamityMod.DropHelper+LambdaDropRuleCondition", classic="Terraria.GameContent.ItemDropRules.Conditions+NotExpert", expert="This is an Expert Mode drop rate";
const entries=[
 {item:"CalamityMod/StarbusterCore",npc:"CalamityMod/StellarCulex",boss:"CalamityMod/AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"지하 아스트랄 감염지",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Starbuster_Core",enemySource:"https://calamitymod.wiki.gg/wiki/Stellar_Culex"},
 {item:"CalamityMod/HivePod",npc:"CalamityMod/Astraglomerate",boss:"CalamityMod/AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"지하 아스트랄 감염지",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Hive_Pod",enemySource:"https://calamitymod.wiki.gg/wiki/Astraglomerate"},
 {item:"CalamityMod/AbyssShocker",npc:"CalamityMod/MirageJelly",boss:"Terraria/npcs/35",condition:"스켈레트론 처치 이후에만 드롭",location:"심연 3층",rate:0.1,source:"https://calamitymod.wiki.gg/wiki/Abyss_Shocker",enemySource:"https://calamitymod.wiki.gg/wiki/Mirage_Jelly"},
 ...[
 ["AbandonedSlimeStaff","AstralSlime","Abandoned_Slime_Staff","Astral_Slime","아스트랄 감염지"],
 ["AstralScythe","Mantis","Astral_Scythe","Mantis","아스트랄 감염지"],
 ["AstralachneaStaff","AstralachneaGround","Astralachnea_Staff","Astralachnea","지하 아스트랄 감염지"],
 ["AstralachneaStaff","AstralachneaWall","Astralachnea_Staff","Astralachnea","지하 아스트랄 감염지"]
 ].map(([item,npc,slug,enemy,location])=>({item:C+item,npc:C+npc,boss:C+"AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location,rate:.1,source:W+slug,enemySource:W+enemy})),
 ...[[classic,.02,"클래식"],[expert,.025,"전문가 이상"]].map(([mode,rate,difficulty])=>({item:C+"AbyssShocker",npc:C+"BoxJellyfish",boss:"Terraria/npcs/35",condition:"스켈레트론 처치 이후에만 드롭",location:"바다 또는 심연 1층",rate,conditions:[lambda,mode],difficulty,source:W+"Abyss_Shocker",enemySource:W+"Box_Jellyfish"})),
 ...[[classic,"클래식",8,12],[expert,"전문가 이상",11,16]].map(([mode,difficulty,min,max])=>({item:C+"AstralOre",npc:C+"AstralSlime",boss:C+"AstrumDeusHead",condition:"아스트럼 데우스 처치 이후에만 드롭",location:"아스트랄 감염지",rate:1,conditions:[lambda,mode],difficulty,min,max,source:W+"Astral_Ore",enemySource:W+"Astral_Slime"})),
 ...[
 ["TitanArm","Atlas","Titan_Arm","Atlas"],
 ["StellarKnife","Aries","Stellar_Knife","Aries"]
 ].map(([item,npc,slug,enemy])=>({item:C+item,npc:C+npc,boss:C+"AstrumAureus",condition:"아스트럼 아우레우스 처치 이후에만 드롭",location:"아스트랄 감염지",rate:.1,source:W+slug,enemySource:W+enemy})),
 {item:C+"StellarCannon",npc:C+"Nova",boss:C+"AstrumAureus",condition:"아스트럼 아우레우스 처치 이후 노바가 자폭하기 전에 직접 처치",location:"아스트랄 감염지",rate:.1,conditions:[lambda,lambda],rateLabel:"조건 충족 시 10% · 자폭한 경우 해당 드롭 없음",source:W+"Stellar_Cannon",enemySource:W+"Nova"},
 {item:C+"GloriousEnd",npc:C+"Nova",condition:"노바가 자폭해야 드롭 · 아스트럼 아우레우스 선행 처치 불필요",location:"아스트랄 감염지",rate:.1,rateLabel:"자폭 시 10% · 자폭 전 직접 처치 시 해당 드롭 없음",source:W+"Glorious_End",enemySource:W+"Nova"},
 ...[
 ["AshenStalactite","24","Ashen_Stalactite","Fire_Imp",.04,.083333336,"4%","8.33%"],
 ["BladecrestOathsword","62","Bladecrest_Oathsword","Demon",.02,.06666667,"2%","6.67%"],
 ["BladecrestOathsword","66","Bladecrest_Oathsword","Voodoo_Demon",.02,.06666667,"2%","6.67%"]
 ].flatMap(([item,npc,slug,enemy,pre,post,preText,postText])=>[
 {item:C+item,npc:"Terraria/npcs/"+npc,bosses:["Terraria/npcs/13","Terraria/npcs/266"],condition:"세상을 먹는 자 또는 크툴루의 뇌 처치 전에도 획득 가능",location:"지옥",rate:pre,rateLabel:"두 보스 모두 미처치: "+preText,source:W+slug,enemySource:W+enemy},
 {item:C+item,npc:"Terraria/npcs/"+npc,bosses:["Terraria/npcs/13","Terraria/npcs/266"],condition:"세상을 먹는 자 또는 크툴루의 뇌 중 하나를 처치하면 확률 상승",location:"지옥",rate:post,rateLabel:"둘 중 하나 처치 후: "+postText,source:W+slug,enemySource:W+enemy}
 ]),
 {item:C+"CausticCroakerStaff",npc:C+"NuclearToad",condition:"산성비 1단계 핵 두꺼비 드롭",location:"황산 바다 · 산성비 이벤트",rate:.05,rateLabel:"1단계 5% · 공식 위키의 2·3단계 1%는 도감 원본에 대응 행이 없어 별도 검증 필요",source:W+"Caustic_Croaker_Staff",enemySource:W+"Nuclear_Toad"},
 // V143-D: verified item/NPC-specific progression gates; match the original row, not a name alone.
 ...[
 ["HadarianWings","Hadarian","Hadarian_Wings","Hadarian","CalamityMod/AstrumAureus","아스트럼 아우레우스","아스트랄 감염지",.1],
 ["Hellkite","RenegadeWarlock","Hellkite","Renegade_Warlock","Terraria/npcs/262","플랜테라","던전",.125],
 ["MantisClaws","MantisShrimp","Mantis_Claws","Mantis_Shrimp","Terraria/npcs/262","플랜테라","바다",.2]
 ].map(([item,npc,slug,enemy,boss,label,location,rate])=>({item:C+item,npc:C+npc,boss,condition:label+" 처치 이후에만 드롭",location,rate,source:W+slug,enemySource:W+enemy})),
 ...[
 ["EidolicWail","Eidolic_Wail"],["EidolonStaff","Eidolon_Staff"],["GrandDad","Grand_Dad"]
 ].map(([item,slug])=>({item:C+item,npc:C+"EidolonWyrmHead",boss:C+"Polterghast",condition:"폴터가스트 처치 이후 에이돌론 웜 드롭",location:"심연",rate:.33333334,conditions:[lambda,lambda],rateLabel:"해당 몬스터: 처치 전 0% / 처치 후 약 33.33% · 개별 무기 확률, 동시 획득 여부 미검증",source:W+slug,enemySource:W+"Eidolon_Wyrm"})),
 ...[[.04,"세상을 먹는 자 또는 크툴루의 뇌 처치 전에도 획득 가능","두 보스 모두 미처치: 4%"],[.125,"세상을 먹는 자 또는 크툴루의 뇌 중 하나 처치 후 확률 상승","둘 중 하나 처치 후: 12.5%"]].map(([rate,condition,rateLabel])=>({item:C+"OldLordClaymore",npc:"Terraria/npcs/39",bosses:["Terraria/npcs/13","Terraria/npcs/266"],condition,location:"지옥",rate,rateLabel,source:W+"Old_Lord_Claymore",enemySource:"https://terraria.wiki.gg/wiki/Bone_Serpent"})),
 {item:"Terraria/items/2270",npc:C+"Trasher",boss:"Terraria/npcs/113",condition:"하드모드 진입 이후에만 이 몬스터에게서 드롭 · 다른 구매 경로와 별개",location:"황산 바다",rate:.1,source:W+"Trasher",enemySource:W+"Trasher"},
 // V143-E: exact material-drop rows, including non-boss conditions.
 ...[["WulfrumDrone","Wulfrum_Drone"],["WulfrumGyrator","Wulfrum_Gyrator"],["WulfrumHovercraft","Wulfrum_Hovercraft"],["WulfrumRover","Wulfrum_Rover"]].map(([npc,slug])=>({item:C+"EnergyCore",npc:C+npc,condition:"울프럼 증폭기 범위에서 강화된 적을 처치해야 드롭 · 강화되지 않은 해당 적은 드롭하지 않음",location:"지표 · 증폭기 주변",rate:1,min:1,max:1,rateLabel:"강화 상태로 처치 시 100% · 1개",source:W+"Energy_Core",enemySource:W+slug})),
 ...[["FlakCrab","Flak_Crab"],["Orthocera","Orthocera"],["SulphurousSkater","Sulphurous_Skater"],["Trilobite","Trilobite"]].map(([npc,slug])=>({item:C+"CorrodedFossil",npc:C+npc,boss:C+"AquaticScourgeHead",condition:"수중의 무법자 처치 이후 · 산성비 2단계부터 등장하는 해당 적의 드롭",location:"황산 바다 · 산성비",rate:.33333334,min:1,max:3,source:W+"Corroded_Fossil",enemySource:W+slug})),
 ...[["ChaoticPuffer","Chaotic_Puffer",10,26],["DevilFish","Devil_Fish",3,9],["DevilFishAlt","Devil_Fish",3,9]].map(([npc,slug,min,max])=>({item:C+"ScoriaOre",npc:C+npc,boss:"Terraria/npcs/245",condition:"골렘 처치 이후에만 이 몬스터에게서 드롭 · 광석 채광 경로와 별개",location:"심연",rate:1,min,max,source:W+"Scoria_Ore",enemySource:W+slug})),
 ...[[classic,"클래식",8,12],[expert,"전문가 이상",11,16]].map(([mode,difficulty,min,max])=>({item:C+"ExodiumCluster",npc:C+"ShockstormShuttle",boss:"Terraria/npcs/396",condition:"달의 군주 처치 이후에만 드롭",location:"우주",rate:1,conditions:[lambda,mode],difficulty,min,max,source:W+"Exodium_Cluster",enemySource:W+"Shockstorm_Shuttle"})),
 {item:"Terraria/items/2860",npc:C+"ShockstormShuttle",boss:"Terraria/npcs/245",condition:"골렘 처치 이후에만 이 몬스터에게서 드롭",location:"우주",rate:1,min:10,max:30,source:W+"Vanilla_changes/Drops",enemySource:W+"Shockstorm_Shuttle"},
 ...[["Terraria/npcs/48","Harpy",["Drops: In hardmode",lambda]], [C+"Sunskater","Sunskater",[lambda]]].map(([npc,slug,conditions])=>({item:C+"EssenceofSunlight",npc,boss:"Terraria/npcs/113",condition:"하드모드 진입 이후에만 해당 적에게서 드롭",location:"하늘·우주",rate:.5,min:1,max:1,conditions,rateLabel:"하드모드 이전 0% / 하드모드 50% · 1개",source:W+"Essence_of_Sunlight",enemySource:W+slug})),
 {item:C+"MolluskHusk",npc:C+"Clam",boss:"Terraria/npcs/113",condition:"하드모드 진입 이후 일반 조개에게서 드롭 · 거대 조개 보상과 별개",location:"침몰한 바다",rate:.5,min:1,max:1,rateLabel:"하드모드 이전 0% / 하드모드 50% · 1개",source:W+"Mollusk_Husk",enemySource:W+"Clam"},
 {item:"Terraria/items/1328",npc:C+"Gnasher",boss:"Terraria/npcs/113",condition:"하드모드 진입 이후에만 이 몬스터에게서 드롭",location:"황산 바다",rate:.1,min:1,max:1,rateLabel:"하드모드 이전 0% / 하드모드 10% · 1개",source:W+"Gnasher",enemySource:W+"Gnasher"},
 ...["AstralachneaGround","AstralachneaWall"].flatMap(npc=>[[.5,"클래식",2,3],[1,"전문가 이상",1,4]].map(([rate,difficulty,min,max])=>({item:C+"StarblightSoot",npc:C+npc,condition:"하드모드 아스트랄 감염지의 성간거미 드롭 · 아우레우스 선행 처치 불필요",location:"아스트랄 감염지",rate,min,max,difficulty,rateLabel:difficulty+" "+(rate*100)+"% · "+min+"–"+max+"개",source:W+"Starblight_Soot",enemySource:W+"Astralachnea"}))),
 ...[[classic,"클래식",2,3],[expert,"전문가 이상",3,4]].map(([mode,difficulty,min,max])=>({item:C+"StarblightSoot",npc:C+"Nova",condition:"노바 자폭 전에 직접 처치해야 드롭 · 아우레우스 선행 처치 불필요",location:"지표 아스트랄 감염지",rate:1,conditions:[lambda,mode],min,max,difficulty,rateLabel:difficulty+" · 직접 처치 시 100% · "+min+"–"+max+"개",source:W+"Starblight_Soot",enemySource:W+"Nova"})),
 // V143-F: ordinary naturally spawned abyss enemies, not summons during Primordial Wyrm.
 ...[
 ["EidolonWyrmHead","Eidolon_Wyrm",[lambda,lambda],6,8,8,11,"심연 4층"],
 ["Eidolist","Eidolist",[lambda,"Drops: After defeating the Leviathan and Anahita"],8,10,10,14,"심연 3·4층"]
 ].flatMap(([npc,slug,conditionArray,cmin,cmax,emin,emax,location])=>[[classic,"클래식",cmin,cmax],[expert,"전문가 이상",emin,emax]].map(([mode,difficulty,min,max])=>({item:C+"Lumenyl",npc:C+npc,boss:C+"Anahita",condition:"레비아탄과 아나히타 처치 이후 자연 등장한 해당 적 사냥",location,rate:1,conditions:[...conditionArray,mode],difficulty,min,max,source:W+"Lumenyl",enemySource:W+slug,caveat:"태고의 웜이 소환한 개체의 드롭 판정은 별도 미검증"}))),
 ...[
 ["EidolonWyrmHead","Eidolon_Wyrm","Terraria.GameContent.ItemDropRules.Conditions+DownedPlantera",8,12,"심연 4층"],
 ["Eidolist","Eidolist","Drops: After defeating Plantera",3,5,"심연 3·4층"]
 ].map(([npc,slug,c,min,max,location])=>({item:"Terraria/items/1508",npc:C+npc,boss:"Terraria/npcs/262",condition:"플랜테라 처치 이후 자연 등장한 해당 적 사냥 · 던전 스피릿 경로와 별개",location,rate:1,conditions:[lambda,c],min,max,source:W+slug,enemySource:W+slug,caveat:"태고의 웜이 소환한 개체의 드롭 판정은 별도 미검증"})),
 {item:C+"Voidstone",npc:C+"EidolonWyrmHead",condition:"자연 등장한 에이돌론 웜 처치 · 공식 위키에 별도 선행 보스 조건 없음 · 채광과 별개",location:"심연 4층",rate:1,min:30,max:40,rateLabel:"100% · 30–40개",source:W+"Voidstone",enemySource:W+"Eidolon_Wyrm",caveat:"태고의 웜이 소환한 개체의 드롭 판정은 별도 미검증"},
 {item:C+"AbyssShellFossil",npc:C+"EidolonWyrmHead",condition:"자연 등장한 에이돌론 웜 처치 · 공식 위키에 별도 선행 보스 조건 없음",location:"심연 4층",rate:.02,min:1,max:1,rateLabel:"2% · 1개 · 심연 4층 화석에서 얻는 별도 경로도 있음",source:W+"Abyss_Shell_Fossil",enemySource:W+"Eidolon_Wyrm",caveat:"태고의 웜이 소환한 개체의 드롭 판정은 별도 미검증"},
 {item:C+"EidolonTablet",npc:C+"Eidolist",condition:"달의 이벤트가 진행 중이지 않을 때 자연 등장한 에이돌리스트 처치",location:"심연 3·4층",rate:.25,min:1,max:1,conditions:[lambda,lambda],rateLabel:"조건 충족 시 25% · 달의 이벤트 진행 중 0% · 골렘 선행 처치 불필요",source:W+"Eidolon_Tablet",enemySource:W+"Eidolist",caveat:"태고의 웜이 소환한 개체의 드롭 판정은 별도 미검증"},
 {item:C+"GrandScale",npc:C+"GreatSandShark",boss:"Terraria/npcs/262",condition:"플랜테라 처치 이후 거대 모래 상어 사냥 · 이 기록은 전문가 이상 추가 1개 보상",location:"사막 · 모래폭풍 또는 소환 아이템",rate:.33333334,min:1,max:1,rateLabel:"공식 위키 기준 기본 1개 100% · 전문가 이상 추가 1개 33.33%",source:W+"Grand_Scale",enemySource:W+"Great_Sand_Shark",caveat:"원본 33.33% 행은 추가 보상과 일치하며 기본 보상 행은 별도 대조 대상"},
 // V143-G: multi-boss encounter rules. These are not individual kill drops.
 ...[
 ["AresExoskeleton","아레스",1],["PhotonRipper","아레스",1],["TheJailor","아레스",1],
 ["SurgeDriver","아르테미스·아폴로",1],["TheAtomSplitter","아르테미스·아폴로",1],
 ["SpineOfThanatos","타나토스",1],["AtlasMunitionsBeacon","타나토스",1],["RefractionRotor","타나토스",1],
 ["AresMask","아레스",.2857143],["ArtemisMask","아르테미스·아폴로",.2857143],["ApolloMask","아르테미스·아폴로",.2857143],["ThanatosMask","타나토스",.2857143]
 ].flatMap(([item,mech,rate])=>["Apollo","AresBody","ThanatosHead","DraedonBag"].map(npc=>({item:C+item,npc:C+npc,condition:"엑소 메카 전체 전투 종료 · "+mech+"를 마지막에 처치한 이력이 있어야 보상 목록에 포함",location:"엑소 메카 전투",rate,min:1,max:1,conditions:npc==="DraedonBag"?[lambda]:[lambda,classic,lambda],rateLabel:(npc==="DraedonBag"?"전문가 이상 보물 상자 개봉":"클래식 직접 드롭")+" · 해당 기체 보상 해금 시 "+(rate===1?"100%":"28.57%"),caveat:"이전 마지막 처치 이력도 유지됨. 개별 기체 중간 처치에는 드롭하지 않음. 같은 전투 보상 행을 합산하지 않음.",source:W+"Exo_Mechs"}))),
 ...[["AresTrophy","아레스"],["ArtemisTrophy","아르테미스·아폴로"],["ApolloTrophy","아르테미스·아폴로"],["ThanatosTrophy","타나토스"]].flatMap(([item,mech])=>["Apollo","AresBody","ThanatosHead"].map(npc=>({item:C+item,npc:C+npc,condition:"이번 엑소 메카 전투에서 "+mech+"를 마지막에 처치해야 드롭",location:"엑소 메카 전투",rate:1,min:1,max:1,conditions:[lambda,lambda],rateLabel:"이번 마지막 처치 조건 충족 시 100%",caveat:"트로피는 무기·가면과 달리 이전 전투의 해금 이력이 유지되지 않음.",source:W+"Exo_Mechs"}))),
 ...["Apollo","AresBody","ThanatosHead"].flatMap(npc=>[
 {item:C+"ExoPrism",npc:C+npc,condition:"엑소 메카 전체 처치 · 마지막 기체 종류 무관",location:"엑소 메카 전투",rate:1,min:25,max:30,conditions:[lambda,classic],rateLabel:"클래식 전체 클리어 100% · 25–30개",source:W+"Exo_Mechs"},
 {item:C+"ExoThrone",npc:C+npc,condition:"엑소 메카 전체 처치 · 마지막 기체 종류 무관",location:"엑소 메카 전투",rate:1,min:1,max:1,conditions:[lambda,classic],rateLabel:"클래식 전체 클리어 100%",source:W+"Exo_Mechs"},
 {item:C+"ExoArmamentsKit",npc:C+npc,condition:"엑소 메카 전체 처치 · 리벤전스 또는 마스터 모드",location:"엑소 메카 전투",rate:.25,min:1,max:1,conditions:["Drops: In Revengeance Mode or in Master Mode",lambda],rateLabel:"해당 난이도 전체 클리어 25%",source:W+"Exo_Mechs"},
 {item:C+"DraedonRelic",npc:C+npc,condition:"엑소 메카 전체 처치 · 리벤전스 또는 마스터 모드",location:"엑소 메카 전투",rate:1,min:1,max:1,conditions:["Drops: In Revengeance Mode or in Master Mode",lambda],rateLabel:"해당 난이도 전체 클리어 100%",source:W+"Exo_Mechs"},
 {item:C+"LoreExoMechs",npc:C+npc,condition:"엑소 메카 첫 전체 처치 한정",location:"엑소 메카 전투",rate:1,min:1,max:1,conditions:[lambda,"Drops only on the first kill"],rateLabel:"첫 전체 클리어 100% · 재처치 보상 아님",source:W+"Exo_Mechs"}
 ]),
 ...["Anahita","Leviathan"].flatMap(npc=>[
 ...["AnahitasArpeggio","Atlantis","GastricBelcherStaff","Greentide","LeviathanTeeth","Leviatitan","Whitewater"].map(item=>({item:C+item,npc:C+npc,condition:"레비아탄과 아나히타 모두 처치해야 보상 획득 · 마지막 개체에 기록된 동일 전투 보상",location:"바다",rate:.26906914,min:1,max:1,conditions:[lambda,classic],rateLabel:"클래식 무기 보상 목록 · 등록 보고율 약 26.91%",caveat:"같은 전투의 양쪽 드롭 보고를 합산하지 않음. 개별 무기의 최종 확률과 동시 획득은 별도 검증 필요.",source:W+"Leviathan_and_Anahita",partial:true})),
 ...[["DeepSeaAnchor",.1],["PearlofEnthrallment",.25],["TheCommunity",.1],["AnahitaMask",.14285715],["LeviathanMask",.14285715]].map(([item,rate])=>({item:C+item,npc:C+npc,condition:"레비아탄과 아나히타 모두 처치 · 마지막 개체 보상",location:"바다",rate,min:1,max:1,conditions:[lambda,classic],rateLabel:"클래식 등록 보고율 "+(rate*100).toLocaleString("ko-KR",{maximumFractionDigits:2})+"%",caveat:"동일 전투 보상이며 각 개체의 독립 획득 기회로 합산하지 않음.",source:W+"Leviathan_and_Anahita",partial:true})),
 {item:C+"LeviathanBag",npc:C+npc,condition:"레비아탄과 아나히타 모두 처치 · 전문가 이상",location:"바다",rate:1,min:1,max:1,conditions:[lambda,expert],rateLabel:"전문가 이상 전체 클리어 보물 가방 100%",source:W+"Leviathan_and_Anahita"},
 {item:C+"LeviathanAnahitaRelic",npc:C+npc,condition:"레비아탄과 아나히타 모두 처치 · 리벤전스 또는 마스터 모드",location:"바다",rate:1,min:1,max:1,conditions:["Drops: In Revengeance Mode or in Master Mode",lambda],rateLabel:"해당 난이도 전체 클리어 100%",source:W+"Leviathan_and_Anahita"}
 ]),
 ...["MeldBlob","Terraria/items/3456","Terraria/items/3457","Terraria/items/3458","Terraria/items/3459"].flatMap(item=>[[classic,"클래식",16,24],[expert,"전문가 이상",20,32]].map(([mode,difficulty,min,max])=>({item:item.startsWith("Terraria/")?item:C+item,npc:C+"AstrumDeusHead",condition:"아스트럼 데우스 분열 이후 전투 완전 종료 보상 · 분열 전 처치에는 정상 보상 없음",location:"아스트랄 감염지",rate:1,min,max,conditions:[lambda,mode],rateLabel:difficulty+" 완전 처치 100% · "+min+"–"+max+"개",source:W+"Astrum_Deus"}))),
 {item:C+"AstrumDeusBag",npc:C+"AstrumDeusHead",condition:"아스트럼 데우스 분열 이후 전투 완전 종료 · 전문가 이상",location:"아스트랄 감염지",rate:1,min:1,max:1,conditions:[lambda,expert],rateLabel:"전문가 이상 정상 클리어 100% · 분열 전 처치 시 보물 가방 없음",source:W+"Astrum_Deus"}
];

// Batch: source-specific gate descriptions backed by the original 2.2.4 report.
// Starter Bag world ore variants and multiplayer rewards are mutually contextual, not simultaneous.
for(const [ids,ore] of [[[3502,3498,740,3499],"주석"],[[3508,3504,739,3505],"구리"]])for(const id of ids)entries.push({item:"Terraria/items/"+id,npc:C+"StarterBag",condition:ore+" 광석으로 생성된 월드의 시작 가방 보상",location:"시작 가방 개봉",rate:1,min:1,max:1,rateLabel:"해당 월드 조건에서 1개 · 반대 광석 월드의 보상과 합산하지 않음",source:W+"Starter_Bag"});
entries.push({item:"Terraria/items/2997",npc:C+"StarterBag",condition:"멀티플레이에서 시작 가방 개봉",location:"시작 가방 개봉",rate:1,min:3,max:3,rateLabel:"멀티플레이 조건에서 3개 · 싱글플레이 제외",source:W+"Starter_Bag"});
// Bag contents depend on progression at opening, not when the bag was acquired.
for(const [key,condition,boss] of [["FleshyGeode","프로비던스 처치 전 가방 개봉",null],["NecromanticGeode","프로비던스 처치 이후 가방 개봉",C+"Providence"],["BloodflareCore","프로비던스 처치 이후 가방 개봉",C+"Providence"],["InfernalBlood","리벤전스 모드 보상",null]])entries.push({item:C+key,npc:C+"RavagerBag",boss:boss||undefined,condition,location:"궤멸자 보물 가방",rate:1,min:1,max:1,rateLabel:"해당 조건의 등록 수량 1개 · 다른 조건 분기와 합산하지 않음",partial:key==="InfernalBlood",source:W+"Ravager",caveat:key==="InfernalBlood"?"마스터·데스 조합의 정확한 내부 판정은 미검증":"가방을 얻은 시점이 아니라 개봉 시점의 진행도를 확인"});
entries.push({item:C+"FleshyGeode",npc:C+"RavagerBody",condition:"프로비던스 처치 전 궤멸자 전투 완료 · 클래식 직접 보상",location:"궤멸자",rate:1,min:1,max:1,conditions:[classic,lambda],rateLabel:"클래식 해당 조건 1개",source:W+"Ravager"});
// Early Hardmode Progression Rework: known progression gate, exact predicate ordering not inspected.
for(const id of ["125","126","127","134"])entries.push({item:"Terraria/items/1225",npc:"Terraria/npcs/"+id,condition:"초기 하드모드 진행 개편 활성화 시 기계 보스 3종 처치 진행도가 필요 · 쌍둥이는 전투 전체 종료 기준",location:"기계 보스 클래식 직접 보상",rate:1,min:15,max:30,conditions:[classic,lambda],rateLabel:"조건부 원본 등록 수량 15–30개 · 개별 보상 확률 미확정",partial:true,source:W+"Vanilla_changes",caveat:"진행 개편 비활성화 경로 및 세 번째 처치 직전/직후 판정 순서는 별도 확인 필요"});
for(const id of ["3325","3326","3327"])entries.push({item:"Terraria/items/1225",npc:"Terraria/items/"+id,condition:"초기 하드모드 진행 개편 활성화 시 기계 보스 3종 처치 진행도가 필요",location:"기계 보스 보물 가방",rate:1,min:20,max:35,rateLabel:"조건부 원본 등록 수량 20–35개 · 개별 보상 확률 미확정",partial:true,source:W+"Vanilla_changes",caveat:"진행 개편 비활성화 및 가방 개봉 판정의 정확한 분기 미확인"});

function lookup(item,npc,r){
 const c=r?.conditions;
 if(!Array.isArray(c)||!Number.isFinite(r.rate))return null;
 return entries.find(e=>{const expected=e.conditions||[lambda];return e.item===item&&e.npc===npc&&c.length===expected.length&&JSON.stringify(c.slice().sort())===JSON.stringify(expected.slice().sort())&&Math.abs(r.rate-e.rate)<1e-8&&(e.min==null||e.min===r.min&&e.max===r.max)})||null;
}
// V143-H: progression gates verified independently from unknown branch probabilities.
// Limit to known crate IDs from actual catalog and official crate implementation.
// Do not assign the public source's current branch to a particular 2.2.4 raw rule.
const crateSources=new Set(["3980","3981","3982","3983","3984","3985","3986","3987","4406","4408","4878","5003"].map(id=>"Terraria/items/"+id).concat(["AstralCrate","BrimstoneCrate","HydrothermalCrate","PrismCrate"].map(id=>C+id)));
const crateMetalTiers={Cobalt:0,Palladium:0,Mythril:1,Orichalcum:1,Adamantite:2,Titanium:2};
function crateEvidence(D,item,source,r){
 if(D?.version!=="2.2.4"||!crateSources.has(source)||!D.items?.[source]||!item.startsWith("Terraria/items/")||!Array.isArray(r?.conditions)||!r.conditions.length||!r.conditions.every(c=>c===lambda)||!Number.isFinite(r.rate)||r.rate<=0)return null;
 const m=/^(Cobalt|Palladium|Mythril|Orichalcum|Adamantite|Titanium) (Ore|Bar)$/.exec(D.items?.[item]?.en||"");
 if(!m)return null;
 const minMechs=crateMetalTiers[m[1]];
 return {item,source,minMechs,partial:true,condition:"초기 하드모드 진행 개편 설정 활성화 시: "+(minMechs?"기계 보스 "+minMechs+"종 이상 처치 이후":"하드모드 진입 이후")+" 개봉 보상 후보",caveat:"진행 개편 설정을 끈 경우 기계 보스 조건이 달라집니다. 이 조건은 해당 크레이트 개봉 경로에만 적용됩니다. 개별 광석·주괴의 최종 확률 및 조건 분기별 원본 보고율은 미검증이며 합산하지 않습니다.",wiki:W+"Vanilla_changes"};
}
// Official public source commit 1a8cebd... has build.txt version 2.2.2, not 2.2.4.
// Reconstruct only reported rule probabilities; these are not certified live 2.2.4 probabilities.
// Standard crate sequential rules can select bars only after the ore branch fails.
const crateSourceProof={version:"2.2.2",commit:"1a8cebd27ec5615316b78f71973446b5528d2b78",url:"https://github.com/CalamityTeam/CalamityModPublic/blob/1a8cebd27ec5615316b78f71973446b5528d2b78/Utilities/DropHelper.cs"};
function crateReference(D,item,source,rows){
 const metal=/^(Cobalt|Palladium|Mythril|Orichalcum|Adamantite|Titanium) (Ore|Bar)$/.exec(D?.items?.[item]?.en||"");
 if(!metal||!crateSources.has(source)||!rows.length||!rows.every(r=>crateEvidence(D,item,source,r)))return null;
 const tier=crateMetalTiers[metal[1]],bar=metal[2]==="Bar",type=source==="Terraria/items/3980"?"mythril":source==="Terraria/items/3981"?"titanium":"biome";
 const states=[];
 for(let stage=0;stage<3;stage++){
  const pool=type==="biome"?stage===0?[0]:stage===1?[0,1]:[0,1,2]:type==="mythril"?stage===0?[0]:[0,1]:stage===0?[0]:stage===1?[1]:[1,2];
  if(!pool.includes(tier)){states.push({stage,eligible:false,referenceRate:0});continue}
  const n=pool.length*2;
  // For sequential standard crate pools, bar probability depends on the preceding ore/fallback rules.
  // Biome ore/bar rules are separate. The bar rule is 1/4 * 2/3 before choosing one item.
  const rate=type==="biome"?(bar?1/6:1/14)/n:bar?null:(type==="mythril"?1/12:1/10)/n;
  const qty=type==="biome"?(bar?[5,16]:[20,35]):type==="mythril"?(bar?[3,7]:[12,21]):bar?[8,11]:[25,34];
  const matches=rate!==null&&rows.some(r=>Math.abs(r.rate-rate)<1e-7&&r.min===qty[0]&&r.max===qty[1]);
  states.push({stage,eligible:true,referenceRate:rate,min:qty[0],max:qty[1],matches});
 }
 return {type,states,version:crateSourceProof.version,url:crateSourceProof.url,verifiedVersion:false};
}
function crateGateText(e){return e.condition+" · "+e.caveat;}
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
function rateText(e,separator=" / "){if(e.rateLabel)return e.rateLabel+" · "+e.location;return "처치 전 0%"+separator+"처치 후 "+(e.rate*100).toLocaleString("ko-KR",{maximumFractionDigits:5})+"%"+(e.difficulty?" ("+e.difficulty+")":"")+(e.min!=null?" · 수량 "+e.min+"–"+e.max+"개":"")+" · "+e.location;}
function message(e){return (e.boss&&!e.rateLabel?"필수 조건: ":"획득 조건: ")+e.condition+" · "+rateText(e)+(e.caveat?" · "+e.caveat:"");}
root.dropReviewV142={entries,lookup,unresolved,message,rateText,recommendationEvidence,crateEvidence,crateGateText,crateSources,crateReference,crateSourceProof};
})(typeof window==="undefined"?globalThis:window);
