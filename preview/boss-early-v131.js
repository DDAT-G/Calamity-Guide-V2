/* V131 early-boss batch A. Exact catalog recipes + explicit leaf acquisition; no stage-only inference. */
(()=>{
const C="CalamityMod/",T="Terraria/items/",N="Terraria/npcs/",W="https://calamitymod.wiki.gg/wiki/",V="https://terraria.wiki.gg/wiki/";
const proofs={},records={},worlds=["classic","expert","master"],jobs=["melee","ranged","magic","summon","rogue"];
const A="Terraria/Anvils",F="Terraria/Furnaces",L="Terraria/Loom",B="Terraria/Bottles",WB="Terraria/WorkBenches";
const natural=(id,url,note)=>proofs[id]={kind:"natural",source:url,note,prerequisites:[]};
const recipe=(id,rid,ingredients,tile,source,note,prerequisites=[],stack=1,conditions=[])=>proofs[id]={kind:"recipe",rid,ingredients,tiles:tile?[tile]:[],source,note,prerequisites,stack,conditions};
const drop=(id,npc,source,note,mode=false,gate=[])=>proofs[id]={kind:"enemy",npc,mode,source,note,prerequisites:gate};
const bossdrop=(id,boss,bag,source,note)=>proofs[id]={kind:"bossDrop",npc:boss,bag,source,note,prerequisites:[boss]};
for(const [id,url,note] of [["13","Gold_Ore","지하 금 광석 채굴"],["702","Platinum_Ore","지하 백금 광석 채굴"],["12","Copper_Ore","구리 광석 채굴"],["699","Tin_Ore","주석 광석 채굴"],["11","Iron_Ore","철 광석 채굴"],["700","Lead_Ore","납 광석 채굴"],["180","Topaz","지하 토파즈 채굴"],["181","Amethyst","지하 자수정 채굴"],["150","Cobweb","지하 거미줄 채집"],["331","Jungle_Spores","지하 정글에서 빛나는 포자 채집"],["620","Rich_Mahogany","정글 나무 벌목"],["169","Sand_Block","사막 모래 채굴"],["313","Daybloom","지표 태양꽃 채집"],["315","Blinkroot","지하 점멸뿌리 채집"],["276","Cactus","사막 선인장 채집"],["5","Mushroom","지표 버섯 채집"]])natural(T+id,V+url,note);
natural(T+"53",V+"Cloud_in_a_Bottle","지하 황금 상자 탐색 · 상자 생성은 확정 아님");
natural(T+"54",V+"Hermes_Boots","지하 황금 상자 탐색 · 상자 생성은 확정 아님");
natural(T+"49",V+"Band_of_Regeneration","지하 황금 상자 탐색 · 상자 생성은 확정 아님");
natural(T+"65",V+"Starfury","하늘섬 하늘 상자 탐색 · 해당 상자의 획득은 확정 아님. 보스 이후 제작식은 사용하지 않음");
for(const [id,ore,rid,n] of [["19","13",2226,4],["706","702",2243,4],["20","12",2133,3],["703","699",2146,3]])recipe(T+id,rid,[[T+ore,n]],F,V+"Bars","월드의 해당 광석을 채굴하여 용광로에서 제련");
drop(C+"WulfrumMetalScrap",C+"WulfrumRover",W+"Wulfrum_Metal_Scrap","지표 울프럼 로버 사냥");
drop(C+"EnergyCore",C+"WulfrumAmplifier",W+"Energy_Core","지표 울프럼 증폭기 사냥 · 다른 울프럼의 조건부 드롭에 의존하지 않음");
drop(C+"StormlionMandible",C+"Stormlion",W+"Stormlion","지하 사막 스톰라이언 사냥");
drop(T+"5070",N+"185",V+"Flinx_Fur","설원 지하 스노우 플링스 사냥",true);
drop(T+"209",N+"42",V+"Stinger","지하 정글 말벌 사냥",true);
drop(T+"210",N+"43",V+"Vine","지하 정글 맨 이터 사냥",true);
drop(T+"216",N+"3",V+"Shackle","밤의 좀비 드롭 · 도감 등록 2% · 필수 아님");
drop(T+"3212",N+"65",W+"Vanilla_changes/Drops","바다 상어 드롭 · 클래식 4%, 전문가 이상 도감 등록 6.67% · 블러드 문 필요 없음",true);
drop(T+"4061",C+"Stormlion",W+"Stormlion","지하 사막 스톰라이언 드롭 · 도감 등록 4%");
drop(T+"4062",C+"Stormlion",W+"Vanilla_changes/Drops","지하 사막 스톰라이언 드롭 · 도감 등록 4%");
for(const [id,rid,slug] of [["WulfrumBlunderbuss",4829,"Wulfrum_Blunderbuss"],["WulfrumProsthesis",4602,"Wulfrum_Prosthesis"],["WulfrumController",4962,"Wulfrum_Controller"],["WulfrumKnife",4913,"Wulfrum_Knife"]])recipe(C+id,rid,[[C+"WulfrumMetalScrap",10]],A,W+slug,"울프럼 금속 조각 10개 · 철/납 모루 · 보스 처치 필요 없음");
for(const [id,rid,bar,count,slug] of [["3520",2230,"19",8,"Gold_Broadsword"],["3484",2247,"706",8,"Platinum_Broadsword"],["3516",2232,"19",7,"Gold_Bow"],["3480",2249,"706",7,"Platinum_Bow"],["92",2234,"19",20,"Gold_armor"],["83",2235,"19",30,"Gold_armor"],["79",2236,"19",25,"Gold_armor"],["696",2251,"706",20,"Platinum_armor"],["697",2252,"706",30,"Platinum_armor"],["698",2253,"706",25,"Platinum_armor"]])recipe(T+id,rid,[[T+bar,count]],A,V+slug,"해당 월드 광석 제련 후 철/납 모루 제작 · 금과 백금은 월드별 대체 선택");
recipe(T+"190",2341,[[T+"209",12],[T+"331",15],[T+"210",3]],A,V+"Blade_of_Grass","지하 정글 말벌·포자·맨 이터 재료 · 철/납 모루");
recipe(T+"3281",2344,[[T+"620",8],[T+"209",12],[T+"210",1],[T+"331",9]],A,V+"Amazon","정글 나무·말벌·맨 이터·포자 · 철/납 모루");
recipe(T+"739",2140,[[T+"20",10],[T+"181",8]],A,V+"Amethyst_Staff","구리 주괴 10 + 자수정 8 · 철/납 모루");
recipe(T+"740",2153,[[T+"703",10],[T+"180",8]],A,V+"Topaz_Staff","주석 주괴 10 + 토파즈 8 · 철/납 모루");
recipe(T+"5069",294,[[T+"5070",6],[T+"19",10]],WB,V+"Flinx_Staff","설원 지하 플링스 모피 6 + 금 주괴 10 · 작업대 (백금 대체 제작식도 있음)");
proofs[T+"5069"].alternate={rid:295,ingredients:[[T+"5070",6],[T+"706",10]]};
for(const [id,rid,n] of [["WulfrumHat",3392,10],["WulfrumJacket",3393,20],["WulfrumOveralls",3394,15]])recipe(C+id,rid,[[C+"WulfrumMetalScrap",n],[C+"EnergyCore",1]],A,W+"Wulfrum_armor","울프럼 금속 조각 "+n+" + 에너지 코어 1 · 철/납 모루");
recipe(T+"225",1946,[[T+"150",7]],L,V+"Silk","거미줄 7 · 베틀 (제재소에서 제작)");
for(const [id,rid,n,silk] of [["DesertProwlerHat",3294,2,8],["DesertProwlerShirt",3295,3,10],["DesertProwlerPants",3296,1,5]])recipe(C+id,rid,[[C+"StormlionMandible",n],[T+"225",silk]],L,W+"Desert_Prowler_armor","스톰라이언 턱뼈 "+n+" + 비단 "+silk+" · 베틀 · 로그 전용");
recipe(T+"170",574,[[T+"169",2]],F,V+"Glass","모래 2개 · 용광로");
proofs[T+"170"].groups=[20];
recipe(T+"22",2159,[[T+"11",3]],F,V+"Iron_Bar","철 광석 3 · 용광로");
recipe(T+"704",2172,[[T+"700",3]],F,V+"Lead_Bar","납 광석 3 · 용광로");
recipe(T+"85",2197,[[T+"22",1]],A,V+"Chain","철 또는 납 주괴 1 · 모루 · 사슬 15개 제작",[],15);
proofs[T+"85"].groups=[21];proofs[T+"85"].groupAlternatives={21:[T+"22",T+"704"]};
recipe(C+"WulfrumAcrobaticsPack",3234,[[C+"WulfrumMetalScrap",10],[C+"EnergyCore",1],[T+"85",3]],A,W+"Wulfrum_Acrobatics_Pack","금속 조각 10 + 에너지 코어 1 + 사슬 3 · 모루 · 갈고리 이동 보조");
drop(T+"23",N+"1",V+"Gel","일반 파랑 슬라임 사냥");
recipe(T+"28",179,[[T+"5",1],[T+"23",2],[T+"31",2]],B,V+"Lesser_Healing_Potion","버섯 1 + 젤 2 + 병 2 · 설치한 병",[],2);
natural(T+"183",V+"Glowing_Mushroom","발광 버섯 지대에서 채집");
recipe(T+"188",181,[[T+"28",2],[T+"183",1]],B,V+"Healing_Potion","소형 치유 포션 2 + 발광 버섯 1 · 설치한 병");
recipe(T+"31",173,[[T+"170",1]],F,V+"Bottle","유리 1개로 병 2개 제작",[],2);
recipe(T+"126",174,[[T+"31",1]],null,V+"Bottled_Water","물 근처에서 빈 병을 채움",[],1,["Near water"]);
recipe(T+"289",191,[[T+"126",1],[T+"313",1],[T+"5",1]],B,V+"Regeneration_Potion","병에 담은 물·태양꽃·버섯 · 설치한 병");
recipe(T+"290",193,[[T+"126",1],[T+"315",1],[T+"276",1]],B,V+"Swiftness_Potion","병에 담은 물·점멸뿌리·선인장 · 설치한 병");
recipe(T+"292",197,[[T+"126",1],[T+"313",1],[T+"11",1]],B,V+"Ironskin_Potion","병에 담은 물·태양꽃·철 광석(납 광석 대체) · 설치한 병");
proofs[T+"292"].alternate={rid:199,ingredients:[[T+"126",1],[T+"313",1],[T+"700",1]]};
const desert=C+"DesertScourgeHead",bag=C+"DesertScourgeBag";
for(const [id,slug] of [["SaharaSlicers","Sahara_Slicers"],["Barinade","Barinade"],["SandstreamScepter","Sandstream_Scepter"],["BrittleStarStaff","Brittle_Star_Staff"],["ScourgeoftheDesert","Scourge_of_the_Desert"]])bossdrop(C+id,desert,bag,W+slug,"사막의 무법자 선행 처치 · 클래식 직접 / 전문가 이상 가방 · 개별 드롭 확정 아님");
proofs[C+"SaharaSlicers"].note+=" · 직접 접근이 필요한 진정한 근접 무기이므로 위험한 보스에서는 기존 사거리 무기를 우선 비교";
for(const [id,slug] of [[C+"PearlShard","Pearl_Shard"],[T+"275","Desert_Scourge"],[T+"2625","Desert_Scourge"],[T+"2626","Desert_Scourge"]])bossdrop(id,desert,bag,W+slug,"사막의 무법자 선행 처치 보상");
recipe(C+"SeaRemains",3540,[[C+"PearlShard",2],[T+"275",2],[T+"2626",2],[T+"2625",2]],F,W+"Sea_Remains","진주 조각·산호·불가사리·조개 각 2 · 용광로",[desert]);
for(const [id,rid,n] of [["VictideBreastplate",3385,5],["VictideGreaves",3386,4],["VictideHeadMagic",3387,3],["VictideHeadMelee",3388,3],["VictideHeadRanged",3389,3],["VictideHeadRogue",3390,3],["VictideHeadSummon",3391,3]])recipe(C+id,rid,[[C+"SeaRemains",n]],A,W+"Victide_armor","바다의 잔재 "+n+" · 사막의 무법자 선행 처치 후 제작",[desert]);
const baseWeapons={melee:{standard:[T+"190",T+"3281"],farm:[T+"4061",T+"65"],alternative:[T+"3520",T+"3484"]},ranged:{standard:[T+"3516",T+"3480"],farm:[C+"WulfrumBlunderbuss"],alternative:[T+"3516",T+"3480"]},magic:{standard:[C+"WulfrumProsthesis"],farm:[T+"4062"],alternative:[T+"739",T+"740"]},summon:{standard:[C+"WulfrumController"],farm:[T+"5069"],alternative:[T+"5069"]},rogue:{standard:[C+"WulfrumKnife"],farm:[C+"WulfrumKnife"],alternative:[C+"WulfrumKnife"]}};
const seaWeapons={melee:[C+"SaharaSlicers"],ranged:[C+"Barinade"],magic:[C+"SandstreamScepter"],summon:[C+"BrittleStarStaff"],rogue:[C+"ScourgeoftheDesert"]};
const baseArmor=[{label:"금 방어구 세트",ids:[T+"92",T+"83",T+"79"]},{label:"백금 방어구 세트",ids:[T+"696",T+"697",T+"698"]}];
const armor={melee:baseArmor,ranged:baseArmor,magic:baseArmor,summon:[{label:"울프럼 소환 방어구",ids:[C+"WulfrumHat",C+"WulfrumJacket",C+"WulfrumOveralls"]}],rogue:[{label:"사막의 약탈자 로그 방어구",ids:[C+"DesertProwlerHat",C+"DesertProwlerShirt",C+"DesertProwlerPants"]}]};
const accessories=[T+"54",T+"53",C+"WulfrumAcrobaticsPack",T+"49",T+"216",T+"3212"];
const classTips={melee:"접촉 피해를 피하며 사거리 있는 무기를 우선 비교. 검은 접근 가능할 때만, 아마존은 거리를 유지하며 사용.",ranged:"이동 중 활 조준 연습. 활에는 화살, 울프럼 나팔총에는 금속 조각 또는 은화가 필요합니다.",magic:"마나가 떨어지기 전에 공격을 멈추고 회피. 유도 여부나 공격력만으로 우열을 확정하지 않음.",summon:"미리 소환하고 회피를 유지. 울프럼 조종기와 플링스 지팡이의 실제 명중을 비교.",rogue:"사막 방어구로 로그 운용을 준비하고 스텔스 일격과 연속 투척을 비교. 회피 중 충전 시간을 고려."};
const register=(id,slug,spawn,route,pattern,arena,revenge,death,afterDesert=false)=>{
 const weapons=JSON.parse(JSON.stringify(baseWeapons));
 if(afterDesert)for(const job of jobs)weapons[job].farm.unshift(...seaWeapons[job]);
 const armors=JSON.parse(JSON.stringify(armor));
 if(afterDesert)for(const job of jobs){const head=job[0].toUpperCase()+job.slice(1);armors[job].unshift({label:"빅타이드 직업별 세트 · 사막의 무법자 이후",ids:[C+"VictideHead"+head,C+"VictideBreastplate",C+"VictideGreaves"]});}
 records[id]={revision:"V131-A",source:slug.startsWith("vanilla:")?V+slug.slice(8):W+slug,version:"2.2.4",allowed:afterDesert?[desert]:[],spawn,route,pattern,arena,revenge,death,weapons,armor:armors,accessories,buffs:[T+"289",T+"290",T+"292"],healing:[T+"188",T+"28"],classTips};
};
register(N+"50","vanilla:King_Slime","슬라임 왕관으로 소환하거나 슬라임 비에서 등장할 수 있습니다.","첫 보스 기준 · 선행 보스 보상 사용 안 함",["큰 점프와 접촉 피해: 착지 예상 위치에서 벗어나세요.","순간이동: 멀리 떨어져 있더라도 다시 나타날 수 있으므로 정지하지 마세요."],"평탄한 이동 공간과 발판을 만들고 착지 위치를 보며 반대편으로 이동.","리벤전스 변경표에 순간이동 빈도 증가가 기록됨. 순간이동을 피하기 위해 계속 움직이세요.","데스 변경표에는 특정 위치에서 순간이동 준비 시간 단축이 기록됨. 높은 곳에 고정하지 마세요.");
register(desert,"Desert_Scourge","사막에서 사막의 메달리온 사용.","첫 처치 전 · 사막의 무법자 보상 및 이후 빅타이드 방어구 제외",["지형을 통과하여 접근하므로 머리의 이동 방향을 먼저 확인.","땅속에서 튀어나오는 돌진과 모래탄을 함께 경계. 몸통 명중이 쉬워도 실제 관통 성능은 무기별 확인."],"사막에서 좌우 이동 및 상하 회피 공간을 확보. 사막 밖으로 벗어나는 경로는 권장하지 않음.","문서 기준 돌진 정점 모래탄 수가 전문가 18개에서 리벤전스 21개로 증가.","문서 기준 돌진 정점 모래탄 24개. 예고된 공격 경로를 확인.");
register(N+"4","vanilla:Eye_of_Cthulhu","밤에 수상해 보이는 눈을 사용.","사막의 무법자 선행 처치 권장 경로 · 미처치자는 기본 후보만 사용",["1페이즈의 소환된 적과 접근을 구분해 대응.","2페이즈의 연속 돌진에 대비해 이동 공간을 남기고 한 번 회피했다고 정지하지 마세요."],"밤에 수평 플랫폼에서 방향 전환 공간을 확보. 이동 장신구를 먼저 확보.","리벤전스에서 연쇄 돌진이 추가된다는 변경표를 참고. 세부 발동 체력은 미확정.","데스 변경표에서 수평 돌진 준비 거리 감소가 기록됨. 돌진 준비를 보고 일찍 회피.",true);
register(C+"Crabulon","Crabulon","발아한 진균 갑각류를 발광 버섯 지대에서 사용.","사막의 무법자 선행 처치 권장 · 크래뷸론 자신의 보상 제외",["점프 및 버섯 투사체의 이동 경로를 살피세요.","착지 지점과 날아오는 투사체를 동시에 확인하고 빈 공간으로 이동하세요."],"발광 버섯 지대 내부에서 좌우 이동·상하 회피 공간 확보. 천장이 낮으면 넓혀 주세요.","리벤전스 전용 세부 조건은 별도 검증 전입니다.","공식 데스 변경표에 체력 66% 미만의 3회 발구르기·수평 버섯탄 및 마지막 낙하 투사체가 기록됨. 2.2.2 점프 변경과 구분하세요.",true);
/* V131-B: mutually independent progression gates, including either-evil unlocks. */
const king=N+"50",eye=N+"4",crab=C+"Crabulon",eow=N+"13",brain=N+"266",hive=C+"HiveMind",perf=C+"PerforatorHive",bee=N+"222",deer=N+"668",skel=N+"35",slime=C+"SlimeGodCore",wall=N+"113";
const evil=[hive,perf],vanillaEvil=[eow,brain];
const labels={[king]:"킹 슬라임",[desert]:"사막의 무법자",[eye]:"크툴루의 눈",[crab]:"크래뷸론",[eow]:"세상을 먹는 자",[brain]:"크툴루의 뇌",[hive]:"하이브 마인드",[perf]:"퍼포레이터",[bee]:"여왕벌",[deer]:"디어클롭스",[skel]:"스켈레트론",[slime]:"슬라임 갓"};
const expertBag=(id,boss,bag,source,note)=>{bossdrop(id,boss,bag,source,note);proofs[id].worlds=["expert","master"];};
expertBag(T+"3097",eye,T+"3319",W+"Shield_of_Cthulhu","크툴루의 눈 전문가 이상 보물 가방 · 대시 선택지");
expertBag(T+"3224",eow,T+"3320",W+"Worm_Scarf","세상을 먹는 자 전문가 이상 보물 가방");
expertBag(T+"3223",brain,T+"3321",W+"Brain_of_Confusion","크툴루의 뇌 전문가 이상 보물 가방");
expertBag(C+"RottenBrain",hive,C+"HiveMindBag",W+"Rotten_Brain","하이브 마인드 전문가 이상 보물 가방");
expertBag(C+"BloodyWormTooth",perf,C+"PerforatorBag",W+"Bloody_Worm_Tooth","퍼포레이터 전문가 이상 보물 가방");
expertBag(C+"ManaPolarizer",slime,C+"SlimeGodBag",W+"Mana_Polarizer","슬라임 갓 전문가 이상 보물 가방 · 마법 후보");
const packs=[
 [crab,C+"CrabulonBag",{melee:["MycelialClaws"],ranged:["Fungicide"],magic:["HyphaeRod"],summon:["PuffShroom"],rogue:["InfestedClawmerang","Mycoroot"]}],
 [hive,C+"HiveMindBag",{melee:["PerfectDark"],ranged:["Shadethrower"],magic:["ShaderainStaff"],summon:["DankStaff"],rogue:["RotBall"]}],
 [perf,C+"PerforatorBag",{melee:["Aorta","VeinBurster"],ranged:["Eviscerator"],magic:["BloodBath"],summon:["FleshOfInfidelity"],rogue:["ToothBall"]}],
 [slime,C+"SlimeGodBag",{melee:[],ranged:["OverloadedBlaster"],magic:["AbyssalTome","EldritchTome"],summon:["BlightedSlimeStaff"],rogue:[]}]
];
for(const [boss,bag,pack] of packs)for(const id of Object.values(pack).flat()){const slug=id.replace(/([a-z])([A-Z])/g,"$1_$2").replace("Flesh_Of_Infidelity","Flesh_of_Infidelity");bossdrop(C+id,boss,bag,W+slug,labels[boss]+" 선행 처치 · 클래식 직접 / 전문가 이상 보물 가방 · 개별 보상 확정 아님");}
for(const [boss,bag,id,slug] of [[bee,"3322","1121","Bee_Gun"],[bee,"3322","1123","Bee_Keeper"],[bee,"3322","2888","The_Bee%27s_Knees"],[bee,"3322","1130","Beenade"],[deer,"5111","5117","Pew-matic_Horn"],[deer,"5111","5118","Weather_Pain"],[deer,"5111","5119","Houndius_Shootius"],[skel,"3323","1313","Book_of_Skulls"]])bossdrop(T+id,boss,T+bag,V+slug,labels[boss]+" 선행 처치 · 개별 드롭은 확정 아님");
natural(T+"56",V+"Demonite_Ore","오염지대 계열 광석 · 금/백금 곡괭이 이상으로 채굴");natural(T+"880",V+"Crimtane_Ore","진홍지대 계열 광석 · 금/백금 곡괭이 이상으로 채굴");
recipe(T+"57",2262,[[T+"56",3]],F,V+"Demonite_Bar","데모나이트 광석 3 · 용광로");recipe(T+"1257",2274,[[T+"880",3]],F,V+"Crimtane_Bar","크림테인 광석 3 · 용광로");
proofs[T+"86"]={kind:"segment",npc:eow,source:V+"Shadow_Scale",note:"세상을 먹는 자 부위 드롭 · 월드별 조건을 별도로 대조 · 이 공략은 안전하게 선행 처치 후 사용",prerequisites:[eow]};
proofs[T+"1329"]={kind:"segment",npc:N+"267",source:V+"Tissue_Sample",note:"크리퍼 드롭 · 이 공략은 크툴루의 뇌 선행 처치 후 사용",prerequisites:[brain]};
for(const [boss,bar,material,rows,slug] of [[eow,"57","86",[["102",2267,15,10],["101",2268,25,20],["100",2269,20,15],["103",2270,12,6]],"Shadow_armor"],[brain,"1257","1329",[["792",2279,15,10],["793",2280,25,20],["794",2281,20,15],["798",2282,12,6]],"Crimson_armor"]])for(const [id,rid,n,m] of rows)recipe(T+id,rid,[[T+bar,n],[T+material,m]],A,V+(id==="103"?"Nightmare_Pickaxe":id==="798"?"Deathbringer_Pickaxe":slug),labels[boss]+" 선행 처치 · 해당 광석 주괴 및 보스 재료",[boss]);
for(const [id,rid,bar,n,boss,slug] of [["44",2264,"57",8,eow,"Demon_Bow"],["46",2266,"57",10,eow,"Light%27s_Bane"],["795",2278,"1257",10,brain,"Blood_Butcherer"],["796",2276,"1257",8,brain,"Tendon_Bow"]])recipe(T+id,rid,[[T+bar,n]],A,V+slug,"해당 세계 악 지형 보스 처치 이후 주괴로 제작하는 보수적 추천 경로",[boss]);
natural(C+"AerialiteOre",W+"Aerialite_Ore","하이브 마인드 또는 퍼포레이터 처치 후 하늘섬에서 채굴");proofs[C+"AerialiteOre"].any=evil;
recipe(C+"AerialiteBar",3528,[[C+"AerialiteOre",3]],F,W+"Aerialite_Bar","에어리얼라이트 광석 3 · 용광로");proofs[C+"AerialiteBar"].any=evil;
drop(T+"320",N+"48",V+"Feather","하늘 하피 사냥");
for(const [id,rid,n,m] of [["AerospecBreastplate",3258,20,2],["AerospecLeggings",3261,15,2],["AerospecHeadMelee",3255,10,1],["AerospecHeadRanged",3257,10,1],["AerospecHeadMagic",3256,10,1],["AerospecHeadSummon",3259,10,1],["AerospecHeadRogue",3260,10,1]]){recipe(C+id,rid,[[C+"AerialiteBar",n],[T+"320",m]],A,W+"Aerospec_armor","에어리얼라이트 주괴 "+n+" + 깃털 "+m+" · 둘 중 한 악 지형 칼라미티 보스 처치 이후");proofs[C+id].any=evil;}
for(const [id,rid,n,slug] of [["GoldplumeSpear",4651,10,"Goldplume_Spear"],["WindBlade",4713,10,"Wind_Blade"],["SkyfringePickaxe",4470,15,"Skyfringe_Pickaxe"]]){recipe(C+id,rid,[[C+"AerialiteBar",n]],A,W+slug,"에어리얼라이트 주괴 "+n+" · 둘 중 한 악 지형 칼라미티 보스 처치 이후");proofs[C+id].any=evil;}
natural(T+"173",V+"Obsidian","물과 용암 접촉 지점에서 흑요석 채굴");
natural(T+"174",V+"Hellstone","지옥의 헬스톤 채굴 · 악 지형 곡괭이 또는 스카이프린지 곡괭이 필요");proofs[T+"174"].requiresAny=[T+"103",T+"798",C+"SkyfringePickaxe"];
recipe(T+"175",2354,[[T+"174",3],[T+"173",1]],"Terraria/Hellforge",V+"Hellstone_Bar","헬스톤 3 + 흑요석 1 · 지옥에서 확보한 지옥 용광로");
for(const [id,rid,n,slug] of [["121",2357,20,"Volcano"],["120",2356,15,"Molten_Fury"],["2365",2361,17,"Imp_Staff"],["231",2362,10,"Molten_armor"],["232",2363,20,"Molten_armor"],["233",2364,15,"Molten_armor"]])recipe(T+id,rid,[[T+"175",n]],A,V+slug,"헬스톤 주괴 "+n+" · 채굴 가능 곡괭이 및 지옥 용광로 필요");
drop(T+"272",N+"62",V+"Demon_Scythe","지옥 악마 드롭 · 도감 등록 5% · 선택 파밍");
for(const [id,slug] of [["165","Water_Bolt"],["164","Handgun"],["155","Muramasa"],["3019","Hellwing_Bow"],["112","Flower_of_Fire"]]){natural(T+id,V+slug,id==="165"?"스켈레트론 이후 던전 책장 탐색":id==="164"||id==="155"?"스켈레트론 이후 던전 잠긴 황금 상자 탐색":"스켈레트론 이후 던전에서 그림자 열쇠 확보, 지옥 그림자 상자 탐색");proofs[T+id].prerequisites=[skel];}
recipe(T+"219",2360,[[T+"164",1],[T+"175",10]],A,V+"Phoenix_Blaster","권총 + 헬스톤 주괴 10 · 스켈레트론 이후",[skel]);
bossdrop(T+"998",king,T+"3318",V+"Solidifier","킹 슬라임 선행 처치로 고형화기 확보");
bossdrop(C+"PurifiedGel",slime,C+"SlimeGodBag",W+"Purified_Gel","슬라임 갓 선행 처치 보상");
drop(C+"BlightedGel",C+"EbonianBlightSlime",W+"Blighted_Gel","오염 또는 진홍 역병 슬라임 사냥");proofs[C+"BlightedGel"].npcAlternatives=[C+"CrimulanBlightSlime"];
for(const [id,rid,n,slug] of [["StatigelArmor",3360,12,"Statigel_armor"],["StatigelGreaves",3361,10,"Statigel_armor"],["StatigelHeadMelee",3355,8,"Statigel_armor"],["StatigelHeadRanged",3356,8,"Statigel_armor"],["StatigelHeadMagic",3357,8,"Statigel_armor"],["StatigelHeadSummon",3358,8,"Statigel_armor"],["StatigelHeadRogue",3359,8,"Statigel_armor"],["GelDart",4855,14,"Gel_Dart"],["GeliticBlade",4650,14,"Gelitic_Blade"],["Goobow",4758,14,"Goobow"],["SlimePuppetStaff",4948,14,"Slime_Puppet_Staff"],["GunkShot",4759,14,"Gunk_Shot"]]){recipe(C+id,rid,[[C+"PurifiedGel",n],[C+"BlightedGel",n]],"Terraria/Solidifier",W+slug,"정화된 젤·역병 젤 각 "+n+" · 킹 슬라임 고형화기 및 슬라임 갓 처치 필요",[king,slime]);proofs[C+id].requiresAny=[T+"998"];}
const common=[king,desert,eye,crab],mid=[...common,eow,brain,hive,perf],late=[...mid,bee,deer,skel],modesUnknown="난이도별 전용 행동과 정확한 체력·시간 조건은 별도 검증 전입니다. 기본 행동을 동일한 횟수로 가정하지 마세요.";
const mk=(id,slug,spawn,allowed,pattern,arena)=>{
 register(id,slug,spawn,"권장 진행 기준 · 실제 처치한 선행 보스를 선택하세요. 반대 세계 악 지형은 별도 준비가 필요합니다.",pattern,arena,modesUnknown,modesUnknown,true);
 const r=records[id];r.revision="V131-B";r.allowed=allowed.filter(k=>k!==id);r.gateLabels=labels;r.accessories=[...r.accessories,...[T+"3097",T+"3224",T+"3223",C+"RottenBrain",C+"BloodyWormTooth"].filter(k=>proofs[k].prerequisites.every(b=>r.allowed.includes(b)))];
 if(id===wall)r.classAccessories={magic:[C+"ManaPolarizer"]};
 const add=(job,profile,ids)=>r.weapons[job][profile]=[...new Set([...ids,...r.weapons[job][profile]])];
 const group=(job,ids)=>{add(job,"standard",ids);add(job,"farm",ids)};
 for(const job of jobs){
   if(r.allowed.includes(desert))group(job,seaWeapons[job]);
   for(const [b,bag,p] of packs)if(r.allowed.includes(b))group(job,p[job].map(id=>C+id));
   for(const [b,set] of [[eow,[T+"102",T+"101",T+"100"]],[brain,[T+"792",T+"793",T+"794"]]])if(r.allowed.includes(b)&&job!=="summon"&&job!=="rogue")r.armor[job].unshift({label:labels[b]+" 이후 방어구",ids:set});
   if(evil.some(b=>r.allowed.includes(b))){const head=job[0].toUpperCase()+job.slice(1);r.armor[job].unshift({label:"에어로스펙 직업별 세트 · 두 악 지형 칼라미티 보스 중 하나",ids:[C+"AerospecHead"+head,C+"AerospecBreastplate",C+"AerospecLeggings"]});}
 }
 if(r.allowed.includes(eow)){group("melee",[T+"46"]);group("ranged",[T+"44"]);}
 if(r.allowed.includes(brain)){group("melee",[T+"795"]);group("ranged",[T+"796"]);}
 if(evil.some(b=>r.allowed.includes(b)))group("melee",[C+"GoldplumeSpear",C+"WindBlade"]);
 if([...evil,...vanillaEvil].some(b=>r.allowed.includes(b))){group("melee",[T+"121"]);group("ranged",[T+"120"]);group("summon",[T+"2365"]);r.armor.melee.unshift({label:"용암 방어구 · 헬스톤 채굴 이후",ids:[T+"231",T+"232",T+"233"]});}
 if([skel,slime,wall].includes(id))add("magic","farm",[T+"272"]);
 if(r.allowed.includes(bee)){group("melee",[T+"1123"]);group("ranged",[T+"2888"]);group("magic",[T+"1121"]);}
 if(r.allowed.includes(deer)){group("ranged",[T+"5117"]);group("magic",[T+"5118"]);group("summon",[T+"5119"]);}
 if(r.allowed.includes(skel)){group("melee",[T+"155"]);group("ranged",[T+"219",T+"3019"]);group("magic",[T+"165",T+"1313",T+"112"]);}
 if(r.allowed.includes(slime)){
   for(const job of jobs){const head=job[0].toUpperCase()+job.slice(1);r.armor[job].unshift({label:"스타티젤 직업별 세트 · 슬라임 갓 및 킹 슬라임 이후",ids:[C+"StatigelHead"+head,C+"StatigelArmor",C+"StatigelGreaves"]});}
   group("melee",[C+"GeliticBlade"]);group("ranged",[C+"Goobow",C+"GunkShot"]);group("summon",[C+"SlimePuppetStaff"]);group("rogue",[C+"GelDart"]);
 }
 r.classTips={...r.classTips,melee:"근접: "+(id===wall?"입과 눈을 노리며 전진 경로를 유지.":"접촉보다 사거리와 실제 명중을 우선.")+" 검·요요·창의 안전한 사거리를 비교하세요.",ranged:"원거리: 활과 총기의 탄약을 준비하고 이동 중 조준. "+(id===eow||id===perf?"몸통 관통과 실제 부위 명중을 비교하세요.":"회피를 우선하세요."),magic:"마법: 마나와 공격 지속 시간을 관리. "+(id===wall?"배고픈 자를 처리하면서 눈과 입에 공격을 집중.":"안전한 위치에서 주문을 사용."),summon:"소환: 전투 전 미니언을 소환하고 공격 대상 추적을 확인. 같은 슬롯 수에서 후보를 비교.",rogue:"로그: 스텔스 일격과 연속 투척을 비교하고 회피 중 스텔스 충전 시간을 확보."};
};
mk(eow,"vanilla:Eater_of_Worlds","오염지대에서 그림자 구체 3개 파괴 또는 벌레 먹이 사용.",common,["여러 부위를 가진 지렁이형 보스입니다. 몸통이 끊기면 개체가 분리될 수 있습니다.","머리와 분리된 개체의 접근을 살피며 관통 무기의 실제 명중을 비교하세요."],"오염지대 안에서 넓은 이동 공간과 위아래 회피 공간 확보.");
mk(brain,"vanilla:Brain_of_Cthulhu","진홍지대에서 진홍색 심장 3개 파괴 또는 피투성이 등뼈 사용.",common,["처음에는 크리퍼를 처치하고 이후 뇌의 이동과 순간이동을 경계합니다.","분신과 실제 공격 경로를 확인하고 근접 충돌을 피하세요."],"진홍지대 안에서 지형을 정리하고 좌우·상하 이동 공간 확보.");
mk(hive,"The_Hive_Mind","오염지대의 하이브 종양을 처치하여 첫 소환. 처치 후 테라토마로 재도전 가능.",[...common,eow],["첫 페이즈의 이동·소환체를 경계하고 소환된 적을 정리하세요.","이후 순간이동과 투사체의 경로를 확인하며 공격과 회피를 분리하세요."],"오염지대에서 지형과 시야를 정리하고 재등장 방향에 대비.");
mk(perf,"The_Perforators","진홍지대의 퍼포레이터 낭종을 처치하여 첫 소환. 처치 후 피투성이 벌레 먹이로 재도전 가능.",[...common,brain],["하이브와 소환되는 지렁이의 접근을 동시에 확인하세요.","하이브는 위쪽을 유지하는 경향이 있어 투사체 무기와 안전한 거리 유지가 중요합니다."],"진홍지대에서 위아래 이동 공간 확보. 지형을 통과하는 지렁이를 경계.");
mk(bee,"vanilla:Queen_Bee","지하 정글 벌집의 유충을 파괴하거나 정글에서 여왕벌 소환 아이템을 사용.",mid,["수평 돌진, 벌 소환, 독침 공격을 구분하여 대응하세요.","벌이 쌓이면 이동 공간이 좁아질 수 있으므로 안전할 때 정리하세요."],"지하 정글에 넓은 전투 공간 확보. 지표로 유도하는 방식은 권장하지 않음.");
mk(deer,"vanilla:Deerclops","설원에서 디어 씽 사용 또는 자연 소환 조건 충족.",mid,["얼음 가시와 그림자 손 공격 경로를 확인하세요.","멀리 떨어질 때의 공격 가능 여부를 확인하고, 무리한 접근보다 회피를 우선하세요."],"설원에 장애물을 정리한 평지 확보. 고정된 높이의 발판만 믿지 않음.");
mk(skel,"vanilla:Skeletron","밤에 던전 입구 노인과 대화하여 저주를 해제.",[...mid,bee,deer],["양손과 머리의 움직임을 구분하고 손 공격 경로를 피하세요.","회전하는 머리와 난이도별 투사체를 경계. 밤이 끝나기 전 처치를 목표로 합니다."],"던전 입구 주변에 왕복 가능한 플랫폼 확보.");
mk(slime,"The_Slime_God","과부하된 슬러지 사용. 장소·시간 제한 없음.",late,["여러 슬라임 개체와 코어의 공격 경로를 함께 확인합니다.","점프와 투사체가 겹치는 지점에서 벗어나고 이동을 멈추지 마세요."],"긴 수평 이동 공간과 위아래 회피 공간을 확보.");
mk(wall,"vanilla:Wall_of_Flesh","가이드가 살아 있을 때 지옥 용암에 가이드 부두 인형을 떨어뜨리는 경로.",[...late,slime],["눈과 입을 주요 공격 대상으로 삼고 배고픈 자를 경계하세요.","보스 접근 속도에 맞춰 진행 방향으로 이동하고 레이저를 피합니다."],"지옥에 긴 연속 통로를 준비하고 장애물·용암으로 이동이 끊기지 않게 정리.");
/* V131-C2: optional post-Skeletron Abyss chest route; never infer from an ungated crate. */
const abyssFarm=[
 ["melee","BallOFugu","Ball_O%27_Fugu"],
 ["ranged","Archerfish","Archerfish"],
 ["magic","BlackAnurian","Black_Anurian"],
 ["summon","HerringStaff","Herring_Staff"],
 ["rogue","Lionfish","Lionfish"]
];
for(const [job,key,slug] of abyssFarm){
 const id=C+key;
 natural(id,W+slug,"스켈레트론 선행 처치 후 심연 2층 고대 보물 상자 탐색 · 개별 무기 확정 획득 아님 · 상자 경로만 검토, 크레이트 경로는 미확정");
 proofs[id].prerequisites=[skel];
 proofs[id].sourceGate=W+"Ancient_Treasure_Chest";
 for(const boss of [slime,wall]){
  const r=records[boss];
  if(!r.allowed.includes(skel)||boss===skel)throw Error("Abyss progression mismatch");
  r.weapons[job].farm=[id,...r.weapons[job].farm.filter(k=>k!==id)];
  r.revision="V131-C2";
 }
}
/* Extend independent gate choices to the earlier two records without changing their candidates. */
for(const r of Object.values(records))r.gateLabels=labels;
/* V132-A: conservative early hardmode route, progression rework enabled. */
const hardRecords={},mechs=[N+"125",N+"134",N+"127"],queen=N+"657",cryo=C+"Cryogen",aquatic=C+"AquaticScourgeHead",brim=C+"BrimstoneElemental";
Object.assign(labels,{[wall]:"월 오브 플레시",[mechs[0]]:"쌍둥이",[mechs[1]]:"파괴자",[mechs[2]]:"스켈레트론 프라임",[queen]:"퀸 슬라임",[cryo]:"크라이오젠",[aquatic]:"바다의 무법자",[brim]:"브림스톤 엘레멘탈"});
const hardTiers=[["코발트",0,"364","381",2375,["483",2386],["435",2385],["CobaltKunai",4837],["372","373","371","374","375"],[2376,2377,2378,2379,2380]],["팔라듐",0,"1104","1184",2388,["1185",2399],["1187",2398],["PalladiumJavelin",4875],["1205","1206","1207","1208","1209"],[2389,2390,2391,2392,2393]],["미스릴",1,"365","382",2401,["484",2412],["436",2411],["MythrilKnife",4871],["377","378","376","379","380"],[2402,2403,2404,2405,2406]],["오리칼쿰",1,"1105","1191",2415,["1192",2426],["1194",2425],["OrichalcumSpikedGemstone",4874],["1210","1211","1212","1213","1214"],[2416,2417,2418,2419,2420]],["아다만타이트",2,"366","391",2429,["482",2440],["481",2439],["AdamantiteThrowingAxe",4830],["401","402","400","403","404"],[2430,2431,2432,2433,2434]],["티타늄",2,"1106","1198",2443,["1199",2454],["1201",2453],["TitaniumShuriken",4906],["1215","1216","1217","1218","1219"],[2444,2445,2446,2447,2448]]];
for(const [label,min,ore] of hardTiers){
 natural(T+ore,W+"Ores",label+" 광석 · 개편 활성화 기준 기계 보스 "+min+"종 이후 · 이전 단계 곡괭이 필요");
 proofs[T+ore].prerequisites=[wall];proofs[T+ore].minMechs=min;
}
for(const [id,rid,ingredients,tile,source,note,min,stack] of [["Terraria/items/381",2375,[["Terraria/items/364",3]],"Terraria/Furnaces","https://calamitymod.wiki.gg/wiki/Ores","코발트 광석 제련",0,1],["Terraria/items/483",2386,[["Terraria/items/381",8]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_Sword","코발트 주괴로 제작",0,1],["Terraria/items/435",2385,[["Terraria/items/381",10]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_Repeater","코발트 주괴로 제작",0,1],["CalamityMod/CobaltKunai",4837,[["Terraria/items/381",10]],"Terraria/Anvils","https://calamitymod.wiki.gg/wiki/Cobalt_Kunai","코발트 주괴로 제작",0,1],["Terraria/items/372",2376,[["Terraria/items/381",10]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_armor","코발트 직업별 방어구",0,1],["Terraria/items/373",2377,[["Terraria/items/381",10]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_armor","코발트 직업별 방어구",0,1],["Terraria/items/371",2378,[["Terraria/items/381",10]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_armor","코발트 직업별 방어구",0,1],["Terraria/items/374",2379,[["Terraria/items/381",20]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_armor","코발트 직업별 방어구",0,1],["Terraria/items/375",2380,[["Terraria/items/381",15]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Cobalt_armor","코발트 직업별 방어구",0,1],["Terraria/items/1184",2388,[["Terraria/items/1104",3]],"Terraria/Furnaces","https://calamitymod.wiki.gg/wiki/Ores","팔라듐 광석 제련",0,1],["Terraria/items/1185",2399,[["Terraria/items/1184",10]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_Sword","팔라듐 주괴로 제작",0,1],["Terraria/items/1187",2398,[["Terraria/items/1184",12]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_Repeater","팔라듐 주괴로 제작",0,1],["CalamityMod/PalladiumJavelin",4875,[["Terraria/items/1184",10]],"Terraria/Anvils","https://calamitymod.wiki.gg/wiki/Palladium_Javelin","팔라듐 주괴로 제작",0,1],["Terraria/items/1205",2389,[["Terraria/items/1184",12]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_armor","팔라듐 직업별 방어구",0,1],["Terraria/items/1206",2390,[["Terraria/items/1184",12]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_armor","팔라듐 직업별 방어구",0,1],["Terraria/items/1207",2391,[["Terraria/items/1184",12]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_armor","팔라듐 직업별 방어구",0,1],["Terraria/items/1208",2392,[["Terraria/items/1184",24]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_armor","팔라듐 직업별 방어구",0,1],["Terraria/items/1209",2393,[["Terraria/items/1184",18]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Palladium_armor","팔라듐 직업별 방어구",0,1],["Terraria/items/382",2401,[["Terraria/items/365",4]],"Terraria/Furnaces","https://calamitymod.wiki.gg/wiki/Ores","미스릴 광석 제련",1,1],["Terraria/items/484",2412,[["Terraria/items/382",8]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_Sword","미스릴 주괴로 제작",1,1],["Terraria/items/436",2411,[["Terraria/items/382",10]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_Repeater","미스릴 주괴로 제작",1,1],["CalamityMod/MythrilKnife",4871,[["Terraria/items/382",10]],"Terraria/MythrilAnvil","https://calamitymod.wiki.gg/wiki/Mythril_Knife","미스릴 주괴로 제작",1,1],["Terraria/items/377",2402,[["Terraria/items/382",10]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_armor","미스릴 직업별 방어구",1,1],["Terraria/items/378",2403,[["Terraria/items/382",10]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_armor","미스릴 직업별 방어구",1,1],["Terraria/items/376",2404,[["Terraria/items/382",10]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_armor","미스릴 직업별 방어구",1,1],["Terraria/items/379",2405,[["Terraria/items/382",20]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_armor","미스릴 직업별 방어구",1,1],["Terraria/items/380",2406,[["Terraria/items/382",15]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Mythril_armor","미스릴 직업별 방어구",1,1],["Terraria/items/1191",2415,[["Terraria/items/1105",4]],"Terraria/Furnaces","https://calamitymod.wiki.gg/wiki/Ores","오리칼쿰 광석 제련",1,1],["Terraria/items/1192",2426,[["Terraria/items/1191",10]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_Sword","오리칼쿰 주괴로 제작",1,1],["Terraria/items/1194",2425,[["Terraria/items/1191",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_Repeater","오리칼쿰 주괴로 제작",1,1],["CalamityMod/OrichalcumSpikedGemstone",4874,[["Terraria/items/1191",10]],"Terraria/MythrilAnvil","https://calamitymod.wiki.gg/wiki/Orichalcum_Spiked_Gemstone","오리칼쿰 주괴로 제작",1,1],["Terraria/items/1210",2416,[["Terraria/items/1191",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_armor","오리칼쿰 직업별 방어구",1,1],["Terraria/items/1211",2417,[["Terraria/items/1191",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_armor","오리칼쿰 직업별 방어구",1,1],["Terraria/items/1212",2418,[["Terraria/items/1191",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_armor","오리칼쿰 직업별 방어구",1,1],["Terraria/items/1213",2419,[["Terraria/items/1191",24]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_armor","오리칼쿰 직업별 방어구",1,1],["Terraria/items/1214",2420,[["Terraria/items/1191",18]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Orichalcum_armor","오리칼쿰 직업별 방어구",1,1],["Terraria/items/391",2429,[["Terraria/items/366",4]],"Terraria/AdamantiteForge","https://calamitymod.wiki.gg/wiki/Ores","아다만타이트 광석 제련",2,1],["Terraria/items/482",2440,[["Terraria/items/391",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_Sword","아다만타이트 주괴로 제작",2,1],["Terraria/items/481",2439,[["Terraria/items/391",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_Repeater","아다만타이트 주괴로 제작",2,1],["CalamityMod/AdamantiteThrowingAxe",4830,[["Terraria/items/391",10]],"Terraria/MythrilAnvil","https://calamitymod.wiki.gg/wiki/Adamantite_Throwing_Axe","아다만타이트 주괴로 제작",2,1],["Terraria/items/401",2430,[["Terraria/items/391",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_armor","아다만타이트 직업별 방어구",2,1],["Terraria/items/402",2431,[["Terraria/items/391",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_armor","아다만타이트 직업별 방어구",2,1],["Terraria/items/400",2432,[["Terraria/items/391",12]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_armor","아다만타이트 직업별 방어구",2,1],["Terraria/items/403",2433,[["Terraria/items/391",24]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_armor","아다만타이트 직업별 방어구",2,1],["Terraria/items/404",2434,[["Terraria/items/391",18]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Adamantite_armor","아다만타이트 직업별 방어구",2,1],["Terraria/items/1198",2443,[["Terraria/items/1106",4]],"Terraria/AdamantiteForge","https://calamitymod.wiki.gg/wiki/Ores","티타늄 광석 제련",2,1],["Terraria/items/1199",2454,[["Terraria/items/1198",13]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_Sword","티타늄 주괴로 제작",2,1],["Terraria/items/1201",2453,[["Terraria/items/1198",13]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_Repeater","티타늄 주괴로 제작",2,1],["CalamityMod/TitaniumShuriken",4906,[["Terraria/items/1198",10]],"Terraria/MythrilAnvil","https://calamitymod.wiki.gg/wiki/Titanium_Shuriken","티타늄 주괴로 제작",2,1],["Terraria/items/1215",2444,[["Terraria/items/1198",13]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_armor","티타늄 직업별 방어구",2,1],["Terraria/items/1216",2445,[["Terraria/items/1198",13]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_armor","티타늄 직업별 방어구",2,1],["Terraria/items/1217",2446,[["Terraria/items/1198",13]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_armor","티타늄 직업별 방어구",2,1],["Terraria/items/1218",2447,[["Terraria/items/1198",26]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_armor","티타늄 직업별 방어구",2,1],["Terraria/items/1219",2448,[["Terraria/items/1198",20]],"Terraria/MythrilAnvil","https://terraria.wiki.gg/wiki/Titanium_armor","티타늄 직업별 방어구",2,1],["Terraria/items/2551",2457,[["Terraria/items/2607",16]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Spider_Staff","하드모드 거미굴의 거미 송곳니로 제작",0,1],["Terraria/items/2370",2459,[["Terraria/items/2607",8]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Spider_armor","하드모드 거미굴의 거미 송곳니로 제작",0,1],["Terraria/items/2371",2460,[["Terraria/items/2607",16]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Spider_armor","하드모드 거미굴의 거미 송곳니로 제작",0,1],["Terraria/items/2372",2461,[["Terraria/items/2607",12]],"Terraria/Anvils","https://terraria.wiki.gg/wiki/Spider_armor","하드모드 거미굴의 거미 송곳니로 제작",0,1],["CalamityMod/TitanHeartMask",3372,[["CalamityMod/AstralMonolith",10],["CalamityMod/TitanHeart",1]],"Terraria/Anvils","https://calamitymod.wiki.gg/wiki/Titan_Heart_armor","아스트랄 감염지 재료로 제작",0,1],["CalamityMod/TitanHeartMantle",3373,[["CalamityMod/AstralMonolith",20],["CalamityMod/TitanHeart",1]],"Terraria/Anvils","https://calamitymod.wiki.gg/wiki/Titan_Heart_armor","아스트랄 감염지 재료로 제작",0,1],["CalamityMod/TitanHeartBoots",3374,[["CalamityMod/AstralMonolith",14],["CalamityMod/TitanHeart",1]],"Terraria/Anvils","https://calamitymod.wiki.gg/wiki/Titan_Heart_armor","아스트랄 감염지 재료로 제작",0,1]]){
 recipe(id,rid,ingredients,tile,source,note+" · 기계 보스 "+min+"종 이후(개편 활성화)",[wall],stack);
 proofs[id].minMechs=min;
}
drop(T+"2607",N+"163",V+"Spider_Fang","하드모드 거미굴 블랙 레크루즈 사냥",true,[wall]);
natural(T+"3209",V+"Crystal_Serpent","하드모드 신성지대 낚시 · 무작위 획득");proofs[T+"3209"].prerequisites=[wall];
natural(C+"AstralMonolith",W+"Astral_Monolith","아스트랄 감염지 모노리스 벌목");proofs[C+"AstralMonolith"].prerequisites=[wall];
drop(C+"TitanHeart",C+"Atlas",W+"Titan_Heart","하드모드 아스트랄 감염지 아틀라스 사냥",false,[wall]);
drop(C+"AncientIceChunk",C+"IceClasper",W+"Ancient_Ice_Chunk","하드모드 설원 지하 아이스 클래퍼 드롭",false,[wall]);
for(const [id,slug] of [["426","Breaker_Blade"],["434","Clockwork_Assault_Rifle"],["514","Laser_Rifle"],["4912","Firecracker"]])bossdrop(T+id,wall,T+"3324",V+slug,"월 오브 플레시 선행 처치 · 개별 보상 확정 아님");
for(const id of ["4982","4983","4984"])bossdrop(T+id,queen,T+"4957",V+"Crystal_Assassin_armor","퀸 슬라임 선행 처치 · 개별 보상 확정 아님");
const hardDefs=[
 [queen,"Queen_Slime","신성지대에서 젤라틴 크리스탈 사용.","지상 점프·소환 슬라임과 공중 이동을 구분하여 회피. 투사체가 누적되지 않게 이동.","신성지대 수평 플랫폼, 상하 이동 공간 확보."],
 [cryo,"Cryogen","설원 또는 얼음 지대에서 크라이오 키 사용.","얼음 투사체와 돌진, 페이즈 변화에 대비. 공격보다 이동 경로를 먼저 확보.","설원 범위 안에서 넓은 플랫폼과 시야 확보."],
 [mechs[0],"The_Twins","밤에 기계 눈 사용.","두 개체를 구분하고 돌진과 레이저를 피하며 한쪽씩 공격 집중.","밤 시간 내 장거리 이동 공간을 확보."],
 [mechs[1],"The_Destroyer","밤에 기계 벌레 사용.","머리 접촉과 몸통 레이저를 경계하고 프로브를 관리. 관통 성능은 무기별로 비교.","몸통 접근 경로를 볼 수 있는 플랫폼과 상하 회피 공간."],
 [mechs[2],"Skeletron_Prime","밤에 기계 해골 사용.","머리 회전과 팔의 공격을 구분하고 회피 우선. 아침 전 처치를 목표.","장거리 왕복 및 고도 조절이 가능한 플랫폼."],
 [aquatic,"Aquatic_Scourge","황산 바다에서 씨푸드 사용. 자연 등장 가능.","머리와 몸통, 독성 투사체를 경계. 몸통 관통 무기의 실제 성능을 비교.","바다·황산 바다 범위 내 넓은 이동 공간 확보."],
 [brim,"Brimstone_Elemental","브림스톤 크랙에서 차드 아이돌 사용.","순간이동, 투사체, 방어 자세를 구분해 회피. 방어 자세 중 무리한 접근 금지.","브림스톤 크랙 안에서 지형과 용암을 정리하고 이동 공간 확보."]
];
for(const [id,slug,spawn,pattern,arena] of hardDefs){
 const weapons={melee:{standard:[],farm:[T+"426"],alternative:[T+"426"]},ranged:{standard:[],farm:[T+"434"],alternative:[T+"434"]},magic:{standard:[T+"514"],farm:[T+"3209"],alternative:[T+"514"]},summon:{standard:[T+"2551"],farm:[C+"AncientIceChunk"],alternative:[T+"4912",T+"2551"]},rogue:{standard:[],farm:[],alternative:[]}};
 const armor={melee:[],ranged:[],magic:[],summon:[{label:"거미 방어구",ids:["2370","2371","2372"].map(k=>T+k)}],rogue:[{label:"타이탄 하트 방어구",ids:["TitanHeartMask","TitanHeartMantle","TitanHeartBoots"].map(k=>C+k)}]};
 for(const [label,min,ore,bar,br,m,r,rog,ar] of [...hardTiers].reverse()){
  for(const [job,k] of [["melee",T+m[0]],["ranged",T+r[0]],["rogue",C+rog[0]]]){
   weapons[job].standard.push(k);if(min===0)weapons[job].alternative.push(k);
  }
  for(const [i,job] of ["melee","ranged","magic"].entries())armor[job].push({label:label+" 직업별 세트 · 기계 보스 "+min+"종 이후",ids:[ar[i],ar[3],ar[4]].map(k=>T+k)});
 }
 if(id!==queen)for(const job of jobs)armor[job].unshift({label:"크리스탈 어쌔신 방어구 · 퀸 슬라임 이후",ids:["4982","4983","4984"].map(k=>T+k)});
 hardRecords[id]={revision:"V132-A",version:"2.2.4",hardmode:true,source:W+slug,allowed:[wall,...mechs,queen].filter(k=>k!==id),gateLabels:labels,spawn,route:"월 오브 플레시 처치 후 · 초기 하드모드 진행 개편 활성화 기준. "+(id===aquatic||id===brim?"권장 시기: 기계 보스 1종 이후.":"기계 보스 순서는 고정하지 않습니다."),pattern:[pattern],arena,revenge:modesUnknown,death:modesUnknown,weapons,armor,accessories:[T+"54",T+"53",T+"49"],buffs:[T+"289",T+"290",T+"292"],healing:[T+"188"],classTips:{...classTips}};
}
/* V132-B: source-gated optional boss rewards, ranged alternatives and Cryonic armor. */
const hardDrop=(id,npc,slug,note,mode=false)=>drop(T+id,N+npc,V+slug,note,mode,[wall]);
hardDrop("3030","475","Flying_Knife","하드모드 신성지대 미믹 사냥 · 직접 접촉 없이 조작 가능한 근접 무기");
hardDrop("3029","475","Daedalus_Stormbow","하드모드 신성지대 미믹 사냥 · 위에서 화살이 내려오는 활");
hardDrop("1244","250","Nimbus_Rod","하드모드 비 오는 날 앵그리 님버스 사냥 · 구름을 설치해 관통 빗방울 공격");
hardDrop("1306","154","Ice_Sickle","하드모드 지하 얼음 지대 얼음 거북 사냥 · 투사체를 활용하는 근접 후보");
hardDrop("3007","474","Dart_Pistol","하드모드 진홍지대 미믹 사냥 · 진홍지대 접근 필요");
hardDrop("3008","473","Dart_Rifle","하드모드 오염지대 미믹 사냥 · 오염지대 접근 필요");
hardDrop("575","87","Soul_of_Flight","하드모드 하늘 와이번 사냥",true);
drop(T+"1516",N+"48",V+"Giant_Harpy_Feather","하늘 하피 희귀 드롭",false);
recipe(T+"785",2611,[[T+"575",20],[T+"1516",1]],"Terraria/MythrilAnvil",V+"Harpy_Wings","비행의 영혼 20 + 거대 하피 깃털 1 · 기계 보스 1종 후 하드모드 모루 필요",[wall]);proofs[T+"785"].minMechs=1;
hardDrop("501","75","Pixie_Dust","하드모드 신성지대 픽시 사냥");
natural(T+"502",V+"Crystal_Shard","하드모드 지하 신성지대 수정 파편 채집");proofs[T+"502"].prerequisites=[wall];
recipe(T+"499",182,[[T+"126",3],[T+"501",3],[T+"502",1]],B,V+"Greater_Healing_Potion","병에 담은 물 3 + 픽시 가루 3 + 수정 파편 1 · 설치한 병 · 3개 제작",[wall],3);
natural(C+"CryonicOre",W+"Cryonic_Ore","크라이오젠 처치 후 설원 지하 생성 · 아다만타이트/티타늄 곡괭이 필요 · 기계 보스 2종 이후 채굴 경로만 사용");
proofs[C+"CryonicOre"].prerequisites=[wall,cryo];proofs[C+"CryonicOre"].minMechs=2;
recipe(C+"CryonicBar",3535,[[C+"CryonicOre",4]],"Terraria/AdamantiteForge",W+"Cryonic_Bar","크라이오닉 광석 4 · 하드모드 용광로",[wall,cryo]);proofs[C+"CryonicBar"].minMechs=2;
for(const [key,rid,n] of [["DaedalusHeadMelee",3284,12],["DaedalusHeadRanged",3285,12],["DaedalusHeadMagic",3286,12],["DaedalusHeadSummon",3287,12],["DaedalusHeadRogue",3288,12],["DaedalusBreastplate",3289,24],["DaedalusLeggings",3290,18]]){
 recipe(C+key,rid,[[C+"CryonicBar",n]],"Terraria/MythrilAnvil",W+"Daedalus_armor","크라이오닉 주괴 "+n+" · 크라이오젠 및 기계 보스 2종 처치 후 채굴하는 경로",[wall,cryo]);proofs[C+key].minMechs=2;
}
const hardRewardPacks=[
 [cryo,"CryogenBag",["melee:Avalanche","ranged:HoarfrostBow","magic:SnowstormStaff","rogue:Icebreaker"]],
 [aquatic,"AquaticScourgeBag",["melee:SubmarineShocker","ranged:Barinautical","magic:Downpour","summon:DeepseaStaff"]],
 [brim,"BrimstoneElementalBag",["melee:Brimlance","ranged:Hellborn","magic:SeethingDischarge","summon:DormantBrimseeker"]]
];
for(const [boss,bag,rows] of hardRewardPacks)for(const row of rows){
 const [job,key]=row.split(":"),slug=key.replace(/([a-z])([A-Z])/g,"$1_$2");
 bossdrop(C+key,boss,C+bag,W+slug,labels[boss]+" 선행 처치 · 개별 드롭 확정 아님");
 // Conservative intended route for aquatic/brimstone after one distinct mechanical boss.
 if(boss!==cryo)proofs[C+key].minMechs=1;
}
const hardTips={
 [queen]:["공중 페이즈에서 검 접촉보다 비행 중 명중할 수 있는 투사체를 비교.","공중 이동을 따라 조준하고 지상 소환체와 본체를 구분.","이동 중에도 공격이 유지되는 무기와 구름 위치를 비교.","공중의 본체를 실제로 따라잡는 소환체를 우선 비교.","스텔스 충전 중에도 공중 슬라임과 투사체를 회피."],
 [cryo]:["접근이 위험할 때 비접촉 투사체 후보를 비교.","빙결 투사체 사이 이동 중 명중을 유지.","돌진 중 마나와 회피를 우선하며 연속 공격은 안전할 때.","고속 이동을 따라가는지 거미와 원거리 소환체를 비교.","스텔스 일격을 위해 정지하지 말고 안전한 경로에서 투척."],
 [mechs[0]]:["두 눈과 거리를 유지하고 접근 의존 무기는 위험 구간에서 피함.","집중 공격할 눈을 정하고 수평 이동 중 명중 유지.","빠른 눈에는 설치형 구름만 의존하지 않고 직접 명중 후보 비교.","미니언 공격 대상이 분산되는지 확인.","돌진을 피해 스텔스 일격을 던질 수 있는 거리 확보."],
 [mechs[1]]:["얼음 낫·날아다니는 칼처럼 사거리가 있는 후보와 몸통 명중을 비교.","다이달로스 폭풍궁의 낙하 화살이 몸통에 닿는 위치 확보.","님버스 로드의 구름을 몸통이 지나가는 지점에 배치. 칼라미티의 관통 보정으로 실제 피해량은 달라질 수 있음.","프로브와 본체를 구분하고 미니언의 실제 타격 대상을 확인.","로그의 관통·다중 명중 후보를 실제 타격 기준으로 비교."],
 [mechs[2]]:["회전 중에는 무리한 접촉보다 사거리 있는 후보.","이동 중 머리와 팔을 구분해 조준.","팔의 공격을 피하며 지속 공격의 명중을 비교.","공중의 머리를 따라가는지 확인.","회전 돌진 직전에 투척하고 회피 경로 확보."],
 [aquatic]:["머리 접촉을 피하고 몸통 관통 후보 비교.","수평·상하 이동 중 몸통에 명중하는지 확인.","설치형 공격은 몸통 이동 경로에 배치. 실제 관통 보정은 미측정.","지상 의존 미니언보다 바다 위에서 추적 가능한 후보 비교.","독성 투사체를 피하면서 몸통 타격을 유지."],
 [brim]:["방어 자세 중 근접 접근을 자제하고 사거리 확보.","상대의 이동과 방어 자세를 구분해 조준.","투사체와 광선 회피를 우선하고 공격 지속력 비교.","방어 자세 중 무리하지 않고 소환체 추적 유지.","회피하면서 스텔스 충전하고 안전한 공격 구간 선택."]
};
for(const [id,r] of Object.entries(hardRecords)){
 r.revision="V132-B";
 r.allowed=[...new Set([...r.allowed,cryo,aquatic,brim])].filter(k=>k!==id);
 const add=(job,ids)=>r.weapons[job].farm=[...new Set([...ids,...r.weapons[job].farm])];
 add("melee",[T+"3030",T+"1306"]);
 add("ranged",[T+"3029",T+"3007",T+"3008"]);
 if(id===mechs[1]||id===aquatic)add("magic",[T+"1244"]);
 for(const [boss,bag,rows] of hardRewardPacks)if(id!==boss)for(const row of rows){
  const [job,key]=row.split(":");add(job,[C+key]);
 }
 if(id!==cryo)for(const job of jobs){
  const head=job[0].toUpperCase()+job.slice(1);
  r.armor[job].unshift({label:"다이달로스 직업별 세트 · 크라이오젠 + 기계 보스 2종 이후",ids:[C+"DaedalusHead"+head,C+"DaedalusBreastplate",C+"DaedalusLeggings"]});
 }
 r.accessories.unshift(T+"785");
 r.healing.unshift(T+"499");
 r.classTips=Object.fromEntries(jobs.map((job,i)=>[job,hardTips[id][i]+" "+classTips[job]]));
}
/* V132-C accessory candidate catalog; role-based loadouts are not measured best-in-slot. */
const accessoryMeta={};
const meta=(id,role,jobs0,reason,tier="standard",family=null)=>accessoryMeta[id]={role,jobs:jobs0,reason,tier,family:family||id};
const all=jobs;
const accNatural=(id,source,note,role,jobs0,reason,tier,family,gates=[])=>{natural(id,source,note);proofs[id].prerequisites=gates;meta(id,role,jobs0,reason,tier,family)};
accNatural(T+"211",V+"Feral_Claws","지하 정글 아이비 상자 탐색 · 상자 획득 경로만 사용","offense",["melee","summon"],"근접 공격 속도 또는 채찍 운용 보조","farm","glove");
accNatural(T+"223",V+"Nature%27s_Gift","지하 정글에서 자연의 선물 채집","mana",["magic"],"마나 소모를 줄여 주문 지속력 보조","standard");
accNatural(T+"111",V+"Band_of_Starpower","오염지대 그림자 구체에서 획득 · 첫 두 구체만 파괴해 보스 소환을 피할 수 있음","mana",["magic"],"최대 마나 증가 후보","farm");
accNatural(C+"ScionsCurio",W+"Scions_Curio","황산 바다 하부 녹슨 상자 탐색 · 크레이트 경로 사용하지 않음","offense",["ranged"],"원거리 공격과 방사능 디버프 운용 보조 · 해당 디버프 사용 시 비교","farm");
accNatural(T+"285",V+"Aglet","지표 상자 탐색","speed",all,"기존 장비로 달리기 및 이동 보조","alternative","minorSpeed");
accNatural(T+"159",V+"Shiny_Red_Balloon","하늘섬 상자 탐색","vertical",all,"점프 높이를 보완하는 비행 전 대안","farm","balloon");
accNatural(T+"158",V+"Lucky_Horseshoe","지하 황금 상자 탐색","survival",all,"낙하 피해 방지 · 직접 피해 감소 장비 아님","alternative");
accNatural(T+"1158",V+"Pygmy_Necklace","여왕벌 처치 후 주술사 입주 · 밤에 구매","summon",["summon"],"미니언 슬롯 추가","standard","pygmy",[bee]);
accNatural(T+"156",V+"Cobalt_Shield","스켈레트론 처치 후 던전 잠긴 황금 상자 탐색","survival",all,"넉백 면역 · 접촉 후 연속 피격 방지 보조","standard","shield",[skel]);
natural(T+"182",V+"Diamond","지하 다이아몬드 채집 · 보스 처치 불필요");
recipe(C+"SpiritGlyph",3197,[[T+"182",5],[T+"173",15]],A,W+"Spirit_Glyph","다이아몬드 5 + 흑요석 15 · 철/납 모루");
meta(C+"SpiritGlyph","summon",["summon"],"소환 공격으로 얻는 영혼 효과를 활용","standard","glyph");
recipe(C+"CoinofDeceit",3138,[[T+"20",12],[T+"57",8]],A,W+"Coin_of_Deceit","구리/주석 주괴 12 + 데모나이트/크림테인 주괴 8 · 철/납 모루");
proofs[C+"CoinofDeceit"].groups=[25,31];proofs[C+"CoinofDeceit"].groupAlternatives={25:[T+"20",T+"703"],31:[T+"57",T+"1257"]};
meta(C+"CoinofDeceit","offense",["rogue"],"로그 스텔스 운용을 보조하는 제작 후보","standard","coin");
drop(C+"WulfrumBattery",C+"WulfrumRover",W+"Wulfrum_Battery","지표 울프럼 로버 드롭");
meta(C+"WulfrumBattery","summon",["summon"],"소환 전용 초기 장신구","farm","battery");
drop(C+"ScuttlersJewel",C+"CrawlerAmethyst",W+"Scuttler%27s_Jewel","지하 자수정 크롤러 드롭 · 다른 보석 크롤러도 가능");
meta(C+"ScuttlersJewel","offense",["rogue"],"로그 스텔스 공격 추가 효과 후보","farm","jewel");
drop(T+"1322",N+"60",V+"Magma_Stone","지옥 헬뱃 드롭");
meta(T+"1322","offense",["melee"],"근접 공격에 화염 효과 부여 · 면역 대상에서는 효과 제한","farm","magma");
expertBag(C+"FungalClump",crab,C+"CrabulonBag",W+"Fungal_Clump","크래뷸론 전문가 이상 보물 가방");
meta(C+"FungalClump","survival",all,"독립 소환체의 공격 및 회복 보조","farm","clump");
drop(C+"VoltaicJelly",C+"GhostBell",W+"Voltaic_Jelly","사막의 무법자 처치 후 심연 유령 종 드롭",false,[desert]);proofs[C+"VoltaicJelly"].exactConditions=["Drops: After defeating the Desert Scourge"];
meta(C+"VoltaicJelly","summon",["summon"],"소환 전용 후속 후보","farm","battery");
recipe(C+"JellyChargedBattery",3166,[[C+"WulfrumBattery",1],[C+"VoltaicJelly",1],[C+"PurifiedGel",10],[C+"StormlionMandible",2]],A,W+"Jelly_Charged_Battery","울프럼 배터리 + 볼테익 젤리 + 정화된 젤 10 + 스톰라이언 턱뼈 2",[desert,slime]);
meta(C+"JellyChargedBattery","summon",["summon"],"울프럼 배터리·볼테익 젤리 상위 조합 · 하위 배터리와 중복 제외","standard","battery");
recipe(C+"SkylineWings",3229,[[C+"AerialiteBar",10],[T+"320",5]],A,W+"Skyline_Wings","에어리얼라이트 주괴 10 + 깃털 5 · 악 지형 칼라미티 보스 중 하나 처치 후");
proofs[C+"SkylineWings"].any=evil;meta(C+"SkylineWings","flight",all,"하드모드 이전 비행 후보","standard","wings");
recipe(C+"ShieldoftheOcean",3192,[[C+"SeaRemains",5],[T+"2626",5]],A,W+"Shield_of_the_Ocean","바다의 잔재 5 + 조개 5 · 사막의 무법자 처치 이후",[desert]);
meta(C+"ShieldoftheOcean","survival",all,"초기 방어력 및 생존 보조","standard","shield");
for(const [id,boss,bag,slug] of [[C+"FilthyGlove",hive,C+"HiveMindBag","Filthy_Glove"],[C+"BloodstainedGlove",perf,C+"PerforatorBag","Bloodstained_Glove"]]){
 bossdrop(id,boss,bag,W+slug,labels[boss]+" 선행 처치 보상");meta(id,"offense",["rogue"],"스텔스 로그 운용 보조 · 같은 계열 대체 후보","farm","rogueGlove");
}
meta(C+"ManaPolarizer","mana",["magic"],"슬라임 갓 전문가 이상 마법 장신구","farm");
for(const [job,id,slug] of [["melee",T+"490","Warrior_Emblem"],["ranged",T+"491","Ranger_Emblem"],["magic",T+"489","Sorcerer_Emblem"],["summon",T+"2998","Summoner_Emblem"],["rogue",C+"RogueEmblem","Rogue_Emblem"]]){
 bossdrop(id,wall,T+"3324",(job==="rogue"?W:V)+slug,"월 오브 플레시 선행 처치 · 직업 문장 확정 드롭 아님");
 meta(id,"offense",[job],"선택한 직업 공격력 보조","standard","emblem");
}
recipe(T+"761",2610,[[T+"575",20],[T+"501",99]],A,W+"Wings","비행의 영혼 20 + 픽시 가루 99 · 일반 모루 · 기계 보스 미처치 가능",[wall]);
meta(T+"761","flight",all,"기계 보스 이전에도 제작 가능한 비행 장비","standard","wings");
hardDrop("1321","110","Magic_Quiver","하드모드 지하 해골 궁수 드롭");
meta(T+"1321","offense",["ranged"],"화살 사용 무기 전용 보조 · 총에는 효과 제한","farm","quiver");
for(const [id,boss,bag,slug,role,reason] of [[C+"FrostFlare",cryo,C+"CryogenBag","Frost_Flare","survival","크라이오젠 선행 보상 생존 후보"],[C+"CorrosiveSpine",aquatic,C+"AquaticScourgeBag","Corrosive_Spine","speed","황산 바다 전투와 이동 보조"],[C+"RoseStone",brim,C+"BrimstoneElementalBag","Rose_Stone","survival","보조 소환체를 통한 공격 지원"]]){
 bossdrop(id,boss,bag,W+slug,labels[boss]+" 선행 처치 보상");if(boss!==cryo)proofs[id].minMechs=1;meta(id,role,all,reason,"farm");
}
for(const [id,role,reason,family] of [[T+"54","speed","수평 달리기","boots"],[T+"53","vertical","이단 점프","jump"],[C+"WulfrumAcrobaticsPack","vertical","갈고리 이동 보조","grapple"],[T+"49","survival","체력 재생 보조","regen"],[T+"216","survival","초기 방어력 보조","shackle"],[T+"3212","offense","방어 관통 · 낮은 피해의 다단 공격에서 비교","necklace"],[T+"3097","dash","전문가 이상 대시","dash"],[T+"3224","survival","전문가 이상 피해 감소 보조","evilDefense"],[T+"3223","survival","전문가 이상 회피 보조","evilDefense"],[C+"RottenBrain","survival","전문가 이상 생존 후보","evilDefense"],[C+"BloodyWormTooth","offense","근접 전용 공격 보조","wormTooth"],[T+"785","flight","하드모드 모루 제작 비행 장비","wings"]]){
 meta(id,role,id===C+"BloodyWormTooth"?["melee"]:all,reason,id===T+"216"?"alternative":"standard",family);
}
/* V132-C2: verified vanilla accessory upgrade branches, normal world route. */
const TW="Terraria/TinkerersWorkbench";
const goblin="고블린 부대를 물리친 뒤 지하 고블린 땜장이 구출 · 땜장이의 작업대 구매";
natural(T+"128",V+"Rocket_Boots",goblin+" 후 로켓 부츠 구매");
natural(T+"212",V+"Anklet_of_the_Wind","지하 정글 아이비 상자 탐색");
natural(T+"950",V+"Ice_Skates","설원 지하 얼음 상자 탐색");
natural(T+"110",V+"Lesser_Mana_Potion","상인 입주 후 소형 마나 포션 구매");
natural(T+"2219",V+"Celestial_Magnet","하늘섬 상자 또는 하늘 크레이트 낚시 · 작은 월드는 낚시 경로 이용");
recipe(T+"189",184,[[T+"110",2],[T+"183",1]],B,V+"Mana_Potion","소형 마나 포션 2 + 발광 버섯 1 · 설치한 병");
recipe(T+"193",2872,[[T+"173",20]],F,V+"Obsidian_Skull","흑요석 20 · 용광로");
proofs[T+"158"].note="하늘섬 하늘 상자 탐색 · 상자 생성은 확정 아님";
for(const [id,rid,ingredients,slug,note,role,classes,reason,family,gates] of [
 ["405",2865,[["54",1],["128",1]],"Spectre_Boots","헤르메스 부츠 + 로켓 부츠","speed",all,"달리기와 짧은 비행을 하나의 슬롯에 확보","boots",[]],
 ["898",2869,[["405",1],["212",1],["285",1]],"Lightning_Boots","유령의 부츠 + 바람의 발찌 + 애글릿","speed",all,"빠른 수평 이동 및 방향 전환용 부츠 상위 조합","boots",[]],
 ["1862",2870,[["898",1],["950",1]],"Frostspark_Boots","전광석화 부츠 + 아이스 스케이트","speed",all,"설원 이동을 겸하는 부츠 상위 조합 · 전광석화 부츠보다 일반 전투 이득은 제한적","boots",[]],
 ["555",2886,[["223",1],["189",1]],"Mana_Flower","자연의 선물 + 마나 포션","mana",["magic"],"자동 마나 포션 사용 및 마나 소모 감소 · 마나 병약 효과 주의","manaFlower",[]],
 ["4000",2824,[["555",1],["2219",1]],"Magnet_Flower","마나 꽃 + 천상의 자석","mana",["magic"],"자동 마나 포션과 마나 별 수집 범위 확대","manaFlower",[]],
 ["397",2842,[["156",1],["193",1]],"Obsidian_Shield","코발트 방패 + 흑요석 두개골","survival",all,"넉백 면역 및 뜨거운 블록 접촉 보호 · 용암 면역 아님","shield",[skel]],
 ["897",2889,[["536",1],["211",1]],"Power_Glove","거인의 장갑 + 야수의 발톱","offense",["melee","summon"],"근접 공격 및 채찍의 속도 운용 후보","glove",[wall]],
 ["4001",2825,[["555",1],["532",1]],"Mana_Cloak","마나 꽃 + 별의 망토","mana",["magic"],"자동 마나 포션 사용과 별의 망토 효과 · 마나 꽃 계열 중 하나 선택","manaFlower",[wall]]
]){
 recipe(T+id,rid,ingredients.map(([k,n])=>[T+k,n]),TW,V+slug,goblin+" · "+note,gates);
 meta(T+id,role,classes,reason,"farm",family);
 accessoryMeta[T+id].upgrade=true;
}
for(const [id,slug] of [["536","Titan_Glove"],["532","Star_Cloak"]]){
 hardDrop(id,"85",slug,"하드모드 일반 미믹 드롭 · 일반 시드 기준");
 proofs[T+id].exactConditions=["Terraria.GameContent.ItemDropRules.Conditions+NotRemixSeed"];
}
recipe(T+"5107",2273,[[T+"57",12],[T+"180",5]],A,V+"Magiluminescence","데모나이트 주괴 12 + 토파즈 5 · 철/납 모루 · 진홍지대는 크림테인 주괴 대체");
proofs[T+"5107"].alternate={rid:2286,ingredients:[[T+"1257",12],[T+"180",5]]};
meta(T+"5107","speed",all,"이동 가속과 방향 전환 보조 · 달리기 부츠와 역할이 다름","farm","acceleration");
accessoryMeta[T+"223"].family="manaFlower";
accessoryMeta[T+"285"].family="boots";
accessoryMeta[T+"898"].upgradeRank=3;
accessoryMeta[T+"1862"].upgradeRank=2;
accessoryMeta[T+"405"].upgradeRank=1;
accessoryMeta[T+"555"].upgradeRank=2;
accessoryMeta[T+"4000"].upgradeRank=3;
accessoryMeta[T+"4001"].upgradeRank=4;
accessoryMeta[T+"397"].upgradeRank=2;
accessoryMeta[T+"897"].upgradeRank=3;


/* V133-B3: four reviewed crafting routes; reversible evil accessory conversion is cycle-safe. */
natural(T+"2121",V+"Frog","정글 일반 개구리를 잠자리채로 포획 · 상인에게 잠자리채 구매");
recipe(T+"2423",3099,[[T+"2121",6]],A,W+"Vanilla_item_recipes","개구리 6 · 철/납 모루 · 낚시로도 획득 가능(이번 판정은 제작 경로)",[]);
meta(T+"2423","vertical",all,"점프와 상승 기동성 보조","standard","frogLeg");
natural(T+"521",V+"Soul_of_Night","하드모드 지하 악 지형에서 일반 적 사냥 · 밤의 영혼 드롭",[wall]);proofs[T+"521"].prerequisites=[wall];
natural(C+"InfernalSuevite",W+"Infernal_Suevite","기계 보스 1종 이후 미스릴/오리칼쿰 곡괭이로 브림스톤 바위 지대 채굴");proofs[C+"InfernalSuevite"].prerequisites=[wall];proofs[C+"InfernalSuevite"].minMechs=1;
recipe(C+"UnholyCore",3543,[[C+"InfernalSuevite",3],[T+"174",2]],"Terraria/Hellforge",W+"Unholy_Core","인퍼널 수에바이트 3 + 헬스톤 2 · 지옥 용광로",[wall]);proofs[C+"UnholyCore"].minMechs=1;
drop(C+"EssenceofHavoc",N+"156",W+"Essence_of_Havoc","하드모드 붉은 악마 드롭",false,[wall]);proofs[C+"EssenceofHavoc"].minMechs=1;
recipe(C+"RuinMedallion",3189,[[C+"CoinofDeceit",1],[C+"UnholyCore",4],[C+"EssenceofHavoc",2]],"Terraria/MythrilAnvil",W+"Ruin_Medallion","속임수 동전 + 부정한 코어 4 + 대혼란의 정수 2 · 기계 보스 1종 이후 하드모드 모루",[wall]);proofs[C+"RuinMedallion"].minMechs=1;
meta(C+"RuinMedallion","offense",["rogue"],"스텔스 일격 운용 · 속임수 동전과 비교","farm","coin");
for(const [id,rid,mat,vanilla,slug,role,classes,reason,family] of [
 ["BloodyWormScarf",3134,"BloodyWormTooth","3224","Bloody_Worm_Scarf","survival",all,"피해 감소 및 근접 공격 보조","bloodyScarf"],
 ["AmalgamatedBrain",3120,"RottenBrain","3223","Amalgamated_Brain","survival",all,"피격 대응 생존 후보","amalgamatedBrain"]
]){
 recipe(C+id,rid,[[C+mat,1],[T+vanilla,1],[T+"521",3]],A,W+slug,"전문가 이상 악 지형 보스 장신구 2종 + 밤의 영혼 3 · 철/납 모루 · 반대 지형 재료는 묘지 변환 가능",[wall]);
 proofs[C+id].worlds=["expert","master"];meta(C+id,role,classes,reason,"farm",family);
}
for(const [id,rid,mat] of [[T+"3224",3051,T+"3223"],[T+"3223",3050,T+"3224"],[C+"BloodyWormTooth",3135,C+"RottenBrain"],[C+"RottenBrain",3188,C+"BloodyWormTooth"]]){
 proofs[id].conversion={rid,material:mat,station:"Terraria/TinkerersWorkbench",conditions:["In a Graveyard biome"],source:W+"Vanilla_item_recipes"};
}

/* V133-C1: catalog 2.2.4 recipe IDs; conservative Corruption route for starpower. */
accessoryMeta[T+"111"].family="manaBand";
for(const [id,rid,ingredients,slug,reason] of [
 ["982",2893,[["111",1],["49",1]],"Mana_Regeneration_Band","최대 마나 및 마나 재생 보조 · 별의 밴드와 비교"],
 ["1595",2894,[["982",1],["216",1]],"Magic_Cuffs","피격 시 마나 회복 보조 · 회복을 위해 일부러 피격하지 않기"],
 ["2221",2895,[["2219",1],["1595",1]],"Celestial_Cuffs","피격 시 마나 회복과 마나 별 수집 범위 보조"]
]){
 recipe(T+id,rid,ingredients.map(([k,n])=>[T+k,n]),TW,V+slug,goblin+" · "+ingredients.map(([k,n])=>({"111":"별의 밴드","49":"재생의 밴드","982":"마나 재생 밴드","216":"족쇄","2219":"천상의 자석","1595":"마법의 수갑"}[k])+" "+n).join(" + ")+" · 현재 검토한 별의 밴드 획득 경로는 오염지대 그림자 구체 기준");
 meta(T+id,"mana",["magic"],reason,"farm","manaBand");
 accessoryMeta[T+id].upgrade=true;
}
bossdrop(T+"1132",bee,T+"3322",V+"Honey_Comb","여왕벌 선행 처치 후 직접 드롭 또는 전문가 이상 보물 가방 · 확정 드롭 아님");
meta(T+"1132","survival",all,"피격 시 벌 소환 및 꿀 버프 · 2.2.0 이후 벌의 독 부여 제거","farm","honey");
recipe(T+"4007",2837,[[T+"3212",1],[T+"1132",1]],TW,V+"Stinger_Necklace",goblin+" · 상어 이빨 목걸이 + 허니콤 · 여왕벌 선행 처치 후",[bee]);
meta(T+"4007","offense",all,"방어 관통 및 피격 시 벌·꿀 버프 · 하위 장신구와 중복 추천 보류","farm","necklace");
accessoryMeta[T+"4007"].upgrade=true;

/* V133-C2: mod-specific accessories, reviewed spawn and event gates. */
accNatural(C+"LuxorsGift",W+"Luxor%27s_Gift","지하 사막 사당의 사암 상자 탐색 · 판매 경로 제외","offense",all,"사용 무기 종류에 따른 추가 투사체 공격 · 모든 무기에 발동하는 것은 아님","farm","luxor");
drop(C+"RottenDogtooth",C+"Rotdog",W+"Rotten_Dogtooth","크툴루의 눈 처치 이후 밤 지표의 부패한 개 드롭",false,[eye]);
meta(C+"RottenDogtooth","offense",["rogue"],"스텔스 일격 피해 및 방어 약화 디버프 보조 · 일반 연사만 사용하면 이득 제한","farm","dogtooth");
drop(C+"TheFirstShadowflame",N+"471",W+"The_First_Shadowflame","하드모드 고블린 부대 이벤트의 고블린 워록 드롭",true,[wall]);
meta(C+"TheFirstShadowflame","summon",["summon"],"미니언 공격에 그림자불꽃 디버프 부여 · 면역 대상은 효과 제한","farm","shadowflame");
drop(C+"NuclearFuelRod",C+"CragmawMire",W+"Nuclear_Fuel_Rod","바다의 무법자 처치 이후 황산비 2단계 바위구멍 수렁 처치 · 본 가이드의 보수적 기계 보스 1종 이후 경로",false,[wall,aquatic]);
proofs[C+"NuclearFuelRod"].minMechs=1;
meta(C+"NuclearFuelRod","summon",["summon"],"미니언 슬롯과 추가 방사능 공격 보조 · 배터리 계열과 비교","farm","battery");

/* V133-C3: vanilla upgrades and rogue recipe chains, actual 2.2.4 catalog. */
drop(T+"3016",N+"474",V+"Flesh_Knuckles","하드모드 진홍지대 미믹 드롭 · 이번에는 제작 대체 경로 제외",false,[wall]);
meta(T+"3016","survival",all,"방어력·최대 체력 보조 및 적 어그로 증가 · 멀티플레이에서 특히 주의","farm","glove");
recipe(T+"3992",2833,[[T+"897",1],[T+"3016",1]],TW,V+"Berserker%27s_Glove",goblin+" · 파워 글러브 + 살점 너클 · 하드모드 진홍지대 미믹 필요",[wall]);
meta(T+"3992","offense",["melee","summon"],"근접·채찍 공격 속도 및 방어 보조 · 적 어그로 증가 · 일반 원거리/마법 공격 속도 장비가 아님","farm","glove");
accessoryMeta[T+"3992"].upgrade=true;accessoryMeta[T+"3992"].upgradeRank=4;
recipe(T+"4002",2839,[[T+"1321",1],[T+"1322",1]],TW,V+"Molten_Quiver",goblin+" · 마법의 화살집 + 마그마 스톤 · 하드모드",[wall]);
meta(T+"4002","offense",["ranged"],"화살집 효과와 칼라미티의 화살 헬파이어 부여 · 총기용 아님 · 기존 화살집과 비교","farm","quiver");
accessoryMeta[T+"4002"].upgrade=true;accessoryMeta[T+"4002"].upgradeRank=1;
drop(T+"68",N+"6",V+"Rotten_Chunk","오염지대 영혼을 먹는 자 드롭");
drop(T+"1330",N+"173",V+"Vertebra","진홍지대 크리메라 드롭");
recipe(T+"259",2045,[[T+"68",2]],"Terraria/WorkBenches",W+"Vanilla_item_recipes","썩은 덩어리 2 또는 척추뼈 2 · 작업대");
proofs[T+"259"].alternate={rid:3031,ingredients:[[T+"1330",2]]};
recipe(C+"RaidersTalisman",3185,[[T+"259",5],[T+"5070",5],[T+"173",20]],A,W+"Raider%27s_Talisman","가죽 5 + 플링스 털 5 + 흑요석 20 · 철/납 모루");
meta(C+"RaidersTalisman","offense",["rogue"],"스텔스 일격 후 일반 로그 공격의 치명타 보조 · 혼합 공격 운용 후보","farm","raider");
natural(T+"50",V+"Magic_Mirror","지하 황금 상자 탐색 · 이번 검토는 제작 경로 제외");
natural(T+"3199",V+"Ice_Mirror","설원 지하 얼음 상자 탐색");
drop(T+"236",N+"2",V+"Black_Lens","밤의 악마의 눈 희귀 드롭");
drop(T+"154",N+"31",V+"Bone","스켈레트론 이후 던전 성난 스켈레톤 드롭",true,[skel]);
recipe(C+"MirageMirror",3169,[[T+"50",1],[T+"236",1],[T+"154",50]],TW,W+"Mirage_Mirror",goblin+" · 마법 거울 또는 얼음 거울 + 검정 렌즈 1 + 뼈다귀 50 · 스켈레트론 이후",[skel]);
proofs[C+"MirageMirror"].alternate={rid:3170,ingredients:[[T+"3199",1],[T+"236",1],[T+"154",50]]};
meta(C+"MirageMirror","offense",["rogue"],"스텔스 재생 보조 · 로그 방어구 등 스텔스 사용 조건이 필요","farm","mirror");

/* V133-C4: mobility and survival paths, original 2.2.4 recipes. */
drop(C+"RoverDrive",C+"WulfrumRover",W+"Rover_Drive","지표 울프럼 로버 드롭 · 확정 획득 아님");
meta(C+"RoverDrive","survival",all,"재충전 가능한 보호막 · 상시 방어력 증가 장비가 아님","farm","barrier");
accNatural(T+"3200",V+"Sailfish_Boots","낚시로 나무/철 크레이트 확보 · 개봉 시 확률 획득","speed",all,"헤르메스 부츠의 달리기 대안","farm","boots");
recipe(T+"3990",2838,[[T+"3200",1],[T+"2423",1]],TW,V+"Amphibian_Boots",goblin+" · 돛새치 부츠 + 개구리 다리");
meta(T+"3990","speed",all,"달리기와 상승 기동성, 안전 낙하 거리 보조 · 탐사용 부츠와 전투 역할 비교","farm","boots");
accessoryMeta[T+"3990"].upgrade=true;accessoryMeta[T+"3990"].secondaryRoles=["vertical"];accessoryMeta[T+"3990"].upgradeRank=2;
recipe(T+"399",2845,[[T+"53",1],[T+"159",1]],TW,V+"Cloud_in_a_Balloon",goblin+" · 병 속의 구름 + 빛나는 붉은 풍선");
meta(T+"399","vertical",all,"공중 추가 점프와 점프 높이 보조 · 같은 점프 효과의 하위 장신구와 비교","farm","jump");
accessoryMeta[T+"399"].upgrade=true;
recipe(T+"1250",2850,[[T+"399",1],[T+"158",1]],TW,V+"Blue_Horseshoe_Balloon",goblin+" · 풍선 속의 구름 + 행운의 말굽");
meta(T+"1250","vertical",all,"추가 점프와 낙하 피해 면역 · 낙하 외 피해를 줄이는 장비는 아님","farm","jump");
accessoryMeta[T+"1250"].upgrade=true;accessoryMeta[T+"1250"].upgradeRank=1;
drop(T+"554",N+"85",V+"Cross_Necklace","하드모드 일반 미믹 드롭 · 일반 시드 기준",false,[wall]);proofs[T+"554"].exactConditions=["Terraria.GameContent.ItemDropRules.Conditions+NotRemixSeed"];
meta(T+"554","survival",all,"피격 후 무적 시간 연장 · 모든 공격이 같은 무적 시간 규칙을 쓰지는 않음","farm","iframes");
recipe(T+"862",2901,[[T+"532",1],[T+"554",1]],TW,V+"Star_Veil",goblin+" · 별의 망토 + 십자가 목걸이 · 하드모드",[wall]);
meta(T+"862","survival",all,"피격 후 무적 시간과 별 반격 · 피격을 의도적으로 유도하지 않기","farm","iframes");
accessoryMeta[T+"862"].upgrade=true;accessoryMeta[T+"862"].secondaryRoles=["offense"];

/* V134-A: mid-Hardmode first-clear records. Existing early bosses do not gain later boss gates. */
const clone=C+"CalamitasClone",plantera=N+"262";
Object.assign(labels,{[clone]:"칼라미타스 클론",[plantera]:"플랜테라"});
natural(C+"HallowedOre",W+"Hallowed_Ore","기계 보스 3종 처치 후 지하 신성지대에서 아다만타이트/티타늄 곡괭이 이상으로 채굴");
proofs[C+"HallowedOre"].prerequisites=[wall];proofs[C+"HallowedOre"].minMechs=3;
recipe(T+"1225",4229,[[C+"HallowedOre",4]],"Terraria/AdamantiteForge",W+"Hallowed_Ore","신성한 광석 4 · 하드모드 용광로 · 기계 보스 3종 이후",[wall]);proofs[T+"1225"].minMechs=3;
natural(T+"947",V+"Chlorophyte_Ore","지하 정글 녹조류 광석 · 기계 보스 3종 처치 후 곡괭이 도끼/드랙스로 채굴하는 일반 경로");
proofs[T+"947"].prerequisites=[wall];proofs[T+"947"].minMechs=3;
recipe(T+"1006",2498,[[T+"947",4]],"Terraria/AdamantiteForge",V+"Chlorophyte_Bar","녹조류 광석 4 · 하드모드 용광로",[wall]);proofs[T+"1006"].minMechs=3;
for(const [id,rid,bar,n,slug] of [
 ["368",2493,"1225",12,"Excalibur"],["578",2492,"1225",12,"Hallowed_Repeater"],["4678",2496,"1225",12,"Durendal"],
 ["559",2478,"1225",12,"Hallowed_armor"],["553",2479,"1225",12,"Hallowed_armor"],["558",2480,"1225",12,"Hallowed_armor"],["4873",2481,"1225",12,"Hallowed_armor"],["551",2482,"1225",24,"Hallowed_armor"],["552",2483,"1225",18,"Hallowed_armor"],
 ["1228",2513,"1006",12,"Chlorophyte_Partisan"],["1229",2510,"1006",12,"Chlorophyte_Shotbow"]
]){
 recipe(T+id,rid,[[T+bar,n]],"Terraria/MythrilAnvil",V+slug,(bar==="1225"?"신성한 주괴 ":"녹조류 주괴 ")+n+" · 하드모드 모루 · 기계 보스 3종 이후",[wall]);proofs[T+id].minMechs=3;
}
for(const [id,boss,bag,slug] of [["547",mechs[2],"3327","Soul_of_Fright"],["548",mechs[1],"3325","Soul_of_Might"],["549",mechs[0],"3326","Soul_of_Sight"]])bossdrop(T+id,boss,T+bag,V+slug,labels[boss]+" 처치 보상");
proofs[T+"549"].twinSoul=true;
drop(T+"38",N+"2",V+"Lens","밤의 악마의 눈 드롭");
hardDrop("526","86","Unicorn_Horn","하드모드 신성지대 유니콘 드롭");
natural(T+"520",V+"Soul_of_Light","하드모드 지하 신성지대 적 처치 · 빛의 영혼");proofs[T+"520"].prerequisites=[wall];
recipe(T+"495",2607,[[T+"502",10],[T+"526",2],[T+"501",10],[T+"520",8],[T+"549",15]],"Terraria/MythrilAnvil",V+"Rainbow_Rod","수정 파편 10 + 유니콘 뿔 2 + 픽시 가루 10 + 빛의 영혼 8 + 시야의 영혼 15 · 쌍둥이 선행",[wall,mechs[0]]);
recipe(T+"2535",2588,[[T+"236",1],[T+"38",2],[T+"549",20]],"Terraria/MythrilAnvil",V+"Optic_Staff","검정 렌즈 1 + 렌즈 2 + 시야의 영혼 20 · 쌍둥이 선행",[wall,mechs[0]]);
hardDrop("3783","541","Forbidden_Fragment","하드모드 사막 모래폭풍 중 모래 정령 드롭");
recipe(C+"SpearofPaleolith",4896,[[T+"3783",2],[T+"391",4]],"Terraria/MythrilAnvil",W+"Spear_of_Paleolith","금지된 파편 2 + 아다만타이트/티타늄 주괴 4 · 기계 보스 2종 이후",[wall]);proofs[C+"SpearofPaleolith"].groups=[37];proofs[C+"SpearofPaleolith"].groupAlternatives={37:[T+"391",T+"1198"]};proofs[C+"SpearofPaleolith"].minMechs=2;
for(const [key,slug] of [["Oblivion","Oblivion"],["Animosity","Animosity"],["LashesofChaos","Lashes_of_Chaos"],["AshesofCalamity","Ashes_of_Calamity"]])bossdrop(C+key,clone,C+"CalamitasCloneBag",W+slug,"칼라미타스 클론 선행 처치 보상");
recipe(C+"HallowedRune",3161,[[C+"SpiritGlyph",1],[T+"1225",18],[T+"547",5],[T+"548",5],[T+"549",5]],"Terraria/MythrilAnvil",W+"Hallowed_Rune","영혼의 문양 + 신성한 주괴 18 + 기계 보스 영혼 각 5 · 기계 보스 3종 이후",[wall,...mechs]);proofs[C+"HallowedRune"].minMechs=3;
meta(C+"HallowedRune","summon",["summon"],"미니언 공격에 따른 버프와 추가 공격 보조 · 영혼의 문양 상위 장비","standard","glyph");accessoryMeta[C+"HallowedRune"].upgrade=true;accessoryMeta[C+"HallowedRune"].secondaryRoles=["survival"];
for(const [id,slug,spawn,pattern,arena,tips] of [
 [clone,"Calamitas_Clone","황량한 눈을 사용하여 소환. 현재 문서 기준 시간 제한 없음.",["상단 체공 중 화염구 공격과 수평 위치에서의 탄막을 구분하고 이동 방향을 바꿀 여유를 확보하세요.","무적 탄막 구간은 공격을 중단하고 빈 공간을 찾아 회피합니다. 추가 소환 적이 등장하면 본체와 구분하여 처리하세요."],"넓은 지표 플랫폼을 여러 높이로 배치해 수평 이동과 상하 회피를 병행할 수 있게 준비하세요.",["요요 및 투사체 근접 무기로 위험한 본체 접촉 최소화.","이동하면서 본체와 소환 적을 구분해 조준.","유도 무기와 지속 공격을 비교하고 탄막 중 마나 및 회피 우선.","빠르게 이동하는 본체를 추적할 수 있는 소환체와 채찍을 비교.","탄막 회피 중 스텔스 충전, 무적 해제 후 일격을 사용."]],
 [plantera,"Plantera","지하 정글의 플랜테라 구근을 파괴하거나 정글에서 휴대용 구근 사용. 지표 전투는 피하세요.",["첫 단계의 씨앗 및 가시 공에 대비해 순환 이동 경로를 확보하세요.","후반의 촉수, 포자, 돌진을 구분하고 촉수에 둘러싸이지 않도록 넓게 돌아 회피하세요."],"지하 정글 판정이 유지되는 넓은 공간을 만들고 플랫폼과 돌출 지형을 정리하세요. 지표로 나가지 마세요.",["촉수와 본체를 함께 타격할 수 있는 사거리 후보 비교.","본체와 촉수의 위치를 확인하고 이동 중 화살 명중 유지.","유도 및 관통 무기로 촉수와 본체 타격을 비교.","안구 스태프 등 이동 추적 후보와 채찍의 실제 타격 유지율을 비교.","스텔스 일격을 위해 촉수나 돌진 경로에 정지하지 않기."]]
]){
 const template=hardRecords[brim],r=JSON.parse(JSON.stringify(template));
 Object.assign(r,{revision:"V134-A",source:W+slug,allowed:[...new Set([wall,...mechs,queen,cryo,aquatic,brim,...(id===plantera?[clone]:[])])],gateLabels:labels,spawn,route:"권장 진행: 기계 보스 3종 이후"+(id===plantera?" · 칼라미타스 클론 선행 권장(필수 소환 조건 아님).":" · 선행 보스 3종은 권장 준비 시점이며 소환 자체의 필수 조건이 아님."),pattern,arena,classTips:Object.fromEntries(jobs.map((j,i)=>[j,tips[i]+" "+classTips[j]]))});
 for(const [job,items] of Object.entries({melee:[T+"1228",T+"368"],ranged:[T+"1229",T+"578"],magic:[T+"495"],summon:[T+"2535",T+"4678"],rogue:[C+"SpearofPaleolith"]})){
  r.weapons[job].standard=[...new Set([...items,...r.weapons[job].standard])];
  r.weapons[job].farm=[...new Set([...items,...r.weapons[job].farm])];
 }
 if(id===plantera)for(const [job,key] of [["melee","Oblivion"],["ranged","Animosity"],["magic","LashesofChaos"]])r.weapons[job].farm.unshift(C+key);
 for(const [job,head] of [["melee","559"],["ranged","553"],["magic","558"],["summon","4873"]])r.armor[job].unshift({label:"신성한 직업별 방어구 · 기계 보스 3종 이후",ids:[T+head,T+"551",T+"552"]});
 hardRecords[id]=r;
}

/* V134-B: post-Plantera recommendations, paired encounter completion. */
const lev=C+"Anahita",aureus=C+"AstrumAureus";
Object.assign(labels,{[lev]:"레비아탄과 아나히타",[aureus]:"아스트럼 아우레우스"});
natural(C+"PerennialOre",W+"Perennial_Ore","플랜테라 처치 후 지하 동굴층 생성 · 곡괭이 도끼 또는 드랙스로 채굴");
proofs[C+"PerennialOre"].prerequisites=[wall,plantera];proofs[C+"PerennialOre"].minMechs=3;
recipe(C+"PerennialBar",3538,[[C+"PerennialOre",4]],"Terraria/AdamantiteForge",W+"Perennial_Bar","다년생 광석 4 · 하드모드 용광로",[wall,plantera]);proofs[C+"PerennialBar"].minMechs=3;
for(const [key,rid,n] of [["ReaverHeadTank",3343,10],["ReaverHeadMobility",3344,10],["ReaverScaleMail",3346,20],["ReaverCuisses",3347,15]]){
 recipe(C+key,rid,[[C+"PerennialBar",n]],"Terraria/MythrilAnvil",W+"Reaver_armor","다년생 주괴 "+n+" · 하드모드 모루 · 플랜테라 이후",[wall,plantera]);proofs[C+key].minMechs=3;
}
recipe(T+"674",2371,[[T+"368",1],[T+"1006",12]],"Terraria/MythrilAnvil",V+"True_Excalibur","엑스칼리버 + 녹조류 주괴 12 · 기계 보스 3종 이후",[wall]);proofs[T+"674"].minMechs=3;
for(const [id,slug] of [["3018","Seedler"],["1255","Venus_Magnum"],["758","Grenade_Launcher"],["1155","Wasp_Gun"],["1178","Leaf_Blower"],["1157","Pygmy_Staff"]])bossdrop(T+id,plantera,T+"3328",V+slug,"플랜테라 선행 처치 보상 · 개별 드롭 확정 아님");
bossdrop(C+"LivingShard",plantera,T+"3328",W+"Living_Shard","플랜테라 선행 처치 보상");
expertBag(T+"3336",plantera,T+"3328",V+"Spore_Sac","플랜테라 전문가 이상 보물 가방");
meta(T+"3336","offense",all,"주변 적을 추적하는 포자 공격 · 보스 이동 속도와 실제 명중에 따라 비교","farm","spore");
for(const [key,slug] of [["Greentide","Greentide"],["Leviatitan","Leviatitan"],["Atlantis","Atlantis"],["GastricBelcherStaff","Gastric_Belcher_Staff"],["LeviathanTeeth","Leviathan_Teeth"],["PearlofEnthrallment","Pearl_of_Enthrallment"],["TheCommunity","The_Community"]]){
 bossdrop(C+key,lev,C+"LeviathanBag",W+slug,"레비아탄과 아나히타 모두 선행 처치 · 마지막 처치 개체가 보상 드롭");
 proofs[C+key].pairedEncounter=true;
}
meta(C+"PearlofEnthrallment","summon",["summon"],"물의 정령 추가 공격 · 소환 피해 보너스와 비교","farm","waterElemental");
meta(C+"TheCommunity","survival",all,"보스 처치 진행도에 따라 공격·방어·이동 성능 증가 · 현재 효과 수치는 별도 확인","farm","community");
accessoryMeta[C+"TheCommunity"].secondaryRoles=["offense","speed"];
for(const [id,slug,spawn,pattern,arena,tips] of [
 [lev,"Leviathan_and_Anahita","바다에서 등장하는 ???를 처치해 전투 시작. 플랜테라 이후 권장이나 필수 소환 조건은 아님.",["아나히타의 원거리 공격과 돌진, 얼음 방패를 구분해 대응하세요. 방패가 있는 동안 안전한 공격 경로를 확보합니다.","레비아탄이 등장하면 큰 몸체와 소환 적을 경계합니다. 두 보스가 함께 공격하는 구간에서는 접근 경로를 분리해 회피하고 둘 모두 처치해야 합니다."],"바다 판정이 유지되는 넓은 수평 플랫폼과 상하 이동 공간. 바다 밖으로 이탈하면 격노할 수 있으므로 피하세요.",["레비아탄의 큰 몸체에 사거리 있는 근접 무기 비교.","두 본체 중 현재 공격 가능한 대상을 구분해 조준.","유도/지속 공격을 비교하며 투사체 회피 우선.","공중 이동을 따라갈 수 있는 소환체 비교.","돌진 방향을 피해 스텔스 일격을 투척."]],
 [aureus,"Astrum_Aureus","지표 아스트랄 감염지에서 아스트랄 덩어리 사용. 하늘의 큰 소행성 연구소 설계도 해독 및 하드모드 모루 제작 필요. 기계 보스 1종 이후 도전 가능, 플랜테라 이후 권장.",["큰 점프와 착지 경로를 피하고 레이저 및 아스트랄 불꽃 수정 투사체 사이 이동 공간 확보.","충전/정지 구간과 공격 구간을 구분하고 소환된 아우레우스 스폰을 경계. 난이도별 공격 횟수는 고정하지 않습니다."],"지표 아스트랄 감염지에 넓은 왕복 플랫폼을 구성하고 착지 지점과 상하 회피 공간 확보.",["점프 착지 경로에 들어가지 않는 사거리 근접 후보.","수평 이동을 유지하며 본체와 소환 적을 구분.","이동 중 유도 공격과 지속 공격을 비교.","점프하는 본체를 추적하는 미니언을 우선 비교.","착지 직전 이동 방향을 확보한 뒤 스텔스 투척."]]
]){
 const r=JSON.parse(JSON.stringify(hardRecords[plantera]));
 Object.assign(r,{revision:"V134-B",source:W+slug,allowed:[...new Set([wall,...mechs,queen,cryo,aquatic,brim,clone,plantera,...(id===aureus?[lev]:[])])],gateLabels:labels,spawn,route:"권장 진행: 플랜테라 이후 · 실제 소환 조건과 권장 시점은 구분합니다."+ (id===aureus?" 레비아탄과 아나히타 선행 처치 시 해양 보상 추가.":""),pattern,arena,classTips:Object.fromEntries(jobs.map((j,i)=>[j,tips[i]+" "+classTips[j]]))});
 for(const [job,items] of Object.entries({melee:[T+"674",T+"3018"],ranged:[T+"1255",T+"758"],magic:[T+"1155",T+"1178"],summon:[T+"1157"],rogue:[C+"SpearofPaleolith"]})){
  r.weapons[job].standard=[...new Set([...items,...r.weapons[job].standard])];
  r.weapons[job].farm=[...new Set([...items,...r.weapons[job].farm])];
 }
 if(id===aureus)for(const [job,key] of [["melee","Greentide"],["ranged","Leviatitan"],["magic","Atlantis"],["summon","GastricBelcherStaff"],["rogue","LeviathanTeeth"]])r.weapons[job].farm.unshift(C+key);
 for(const job of jobs.filter(k=>k!=="rogue"))for(const [head,label] of [["ReaverHeadTank","강탈자 생존형 · 직업 공격 세트와 비교"],["ReaverHeadMobility","강탈자 기동형 · 직업 공격 세트와 비교"]])r.armor[job].unshift({label,ids:[C+head,C+"ReaverScaleMail",C+"ReaverCuisses"]});
 hardRecords[id]=r;
}

/* V134-C: Golem and Plaguebringer Goliath first-clear records. */
const golem=N+"245",pbg=C+"PlaguebringerGoliath";
Object.assign(labels,{[golem]:"골렘",[pbg]:"역병인도자 골리앗"});
natural(C+"HeavenfallenStardisk",W+"Heavenfallen_Stardisk","아스트럼 아우레우스 처치 후 던전의 아스트랄 상자에서 획득 · 상자 접근 필요");
proofs[C+"HeavenfallenStardisk"].prerequisites=[aureus,skel];
for(const [id,slug] of [["1122","Possessed_Hatchet"],["1258","Stynger"],["1295","Heat_Ray"],["1248","Eye_of_the_Golem"]])bossdrop(T+id,golem,T+"3329",V+slug,"골렘 선행 처치 보상 · 개별 아이템 획득 확정 아님");
expertBag(T+"3337",golem,T+"3329",V+"Shiny_Stone","골렘 전문가 이상 보물 가방");
meta(T+"1248","offense",["melee","ranged","magic","rogue"],"치명타 확률 증가 · 소환 공격에는 일반 치명타 효과를 가정하지 않음","farm","golemEye");
meta(T+"3337","survival",all,"정지 중 체력 재생 증가 · 전투 중 계속 움직여야 하는 상황에서는 효율이 낮음","alternative","shinyStone");
for(const [id,slug,spawn,pattern,arena,tips] of [
 [golem,"Golem","플랜테라 처치 후 정글 사원 내부의 리자드 제단에 리자드 동력 전지를 사용.",["주먹과 머리의 공격을 구분하고 점프 착지 및 반사되는 화염구의 이동 경로에서 벗어나세요.","머리가 분리되면 몸체를 공격하면서 머리의 레이저를 회피하세요. 난이도별 추가 공격은 별도 확인이 필요합니다."],"정글 사원 내부에서 함정과 장애물을 정리하고 가능한 범위에서 상하 회피 공간을 확보하세요.",["접촉을 피하고 투사체가 있는 근접 무기를 비교.","좁은 공간에서 주먹과 본체의 위치를 구분해 조준.","관통과 유도 후보를 비교하면서 마나 관리.","본체 추적이 가능한 소환체와 채찍을 비교.","짧은 이동 공간에서 스텔스 일격을 안전하게 사용."]],
 [pbg,"The_Plaguebringer_Goliath","골렘 처치 후 정글의 역병 관련 적을 통해 소환 재료를 확보하고 정글 또는 지하 정글에서 Abombination 사용. 전체 제작식은 별도 검증 대상.",["수평 및 대각 돌진 경로를 피하고 미사일과 소환 적을 구분하세요.","역병 미사일 집중 공격 구간에는 딜 욕심보다 회피를 우선하고 안전한 이동 경로를 유지하세요."],"정글 판정이 유지되는 넓은 수평 플랫폼과 상하 회피 공간을 준비하세요. 좁은 지하 공간은 피하세요.",["유도 또는 원거리 투사체 근접 무기 비교.","돌진 방향과 미사일 경로를 피해 이동하며 조준.","유도·지속 피해 후보를 비교하고 마나 관리.","빠른 공중 이동을 추적하는 미니언 비교.","돌진 경로를 벗어난 뒤 스텔스 일격 사용."]]
]){
 const r=JSON.parse(JSON.stringify(hardRecords[aureus]));
 Object.assign(r,{revision:"V134-C",source:W+slug,allowed:[...new Set([...hardRecords[aureus].allowed,aureus,skel,...(id===pbg?[golem]:[])])],gateLabels:labels,spawn,route:id===golem?"필수 선행: 플랜테라 · 레비아탄 및 아스트럼 아우레우스는 추천 경로상의 선택 보스.":"권장 진행: 골렘 이후 · 스코리아 및 역병 재료는 골렘 처치 후 해금. 골렘 선행 드롭을 비교하세요.",pattern,arena,classTips:Object.fromEntries(jobs.map((j,i)=>[j,tips[i]+" "+classTips[j]]))});
 r.weapons.rogue.farm.unshift(C+"HeavenfallenStardisk");
 if(id===pbg)for(const [job,item] of [["melee","1122"],["ranged","1258"],["magic","1295"]])r.weapons[job].farm.unshift(T+item);
 hardRecords[id]=r;
}

/* V134-D: Scoria equipment and two optional post-Golem encounters. */
const empress=N+"636",fishron=N+"370";
Object.assign(labels,{[empress]:"빛의 여제",[fishron]:"듀크 피시론"});
natural(C+"ScoriaOre",W+"Scoria_Ore","골렘 이후 심연에서 채굴 (픽소 또는 동급 이상) 또는 악마 물고기·혼돈의 복어 드롭 · 일반 진행 기준");
proofs[C+"ScoriaOre"].prerequisites=[wall,golem];
recipe(C+"ScoriaBar",3539,[[C+"ScoriaOre",4]],"Terraria/AdamantiteForge",W+"Scoria_Bar","스코리아 광석 4 · 하드모드 용광로",[wall,golem]);proofs[C+"ScoriaBar"].minMechs=2;
for(const [key,rid,n] of [["HydrothermicHeadMelee",3315,10],["HydrothermicHeadRanged",3316,10],["HydrothermicHeadMagic",3317,10],["HydrothermicHeadSummon",3318,10],["HydrothermicHeadRogue",3319,10],["HydrothermicArmor",3320,20],["HydrothermicSubligar",3321,15]]){
 recipe(C+key,rid,[[C+"ScoriaBar",n]],"Terraria/MythrilAnvil",W+"Hydrothermic_armor","화산암 주괴 "+n+" · 하드모드 모루",[wall,golem]);
}
for(const [key,rid,slug] of [["HellfireFlamberge",4654,"Hellfire_Flamberge"],["FaultLine",4638,"Fault_Line"],["ContinentalGreatbow",4743,"Continental_Greatbow"],["Helstorm",4763,"Helstorm"],["SubductionSlicer",4900,"Subduction_Slicer"]]){
 recipe(C+key,rid,[[C+"ScoriaBar",10]],"Terraria/MythrilAnvil",W+slug,"화산암 주괴 10 · 하드모드 모루",[wall,golem]);
}
natural(T+"531",V+"Spell_Tome","하드모드 지하에서 마법사 구출 후 주문서 구매");proofs[T+"531"].prerequisites=[wall];
recipe(C+"ForbiddenSun",4536,[[T+"531",1],[C+"ScoriaBar",10]],"Terraria/Bookcases",W+"Forbidden_Sun","주문서 1 + 화산암 주괴 10 · 책장",[wall,golem]);
recipe(C+"HadalMantle",3224,[[T+"575",20],[C+"ScoriaBar",10]],"Terraria/MythrilAnvil",W+"Hadal_Mantle","비행의 영혼 20 + 화산암 주괴 10 · 하드모드 모루",[wall,golem]);
meta(C+"HadalMantle","flight",all,"골렘 이후 제작 가능한 날개 · 체공과 수평·수직 이동 비교","standard","wings");accessoryMeta[C+"HadalMantle"].upgrade=true;
for(const [key,slug] of [["Virulence","Virulence"],["Malevolence","Malevolence"],["PlagueStaff","Plague_Staff"],["FuelCellBundle","Fuel_Cell_Bundle"],["TheSyringe","The_Syringe"],["Malachite","Malachite"]])bossdrop(C+key,pbg,C+"PlaguebringerGoliathBag",W+slug,"역병인도자 골리앗 선행 처치 보상 · 개별 드롭 확정 아님");
for(const [id,slug] of [["4923","Starlight"],["4953","Eventide"],["4952","Nightglow"],["4715","Stellar_Tune"],["4914","Kaleidoscope"]])bossdrop(T+id,empress,T+"4782",V+slug,"빛의 여제 선행 처치 보상 · 개별 드롭 확정 아님");
expertBag(T+"4989",empress,T+"4782",V+"Soaring_Insignia","빛의 여제 전문가 이상 보물 가방 · 칼라미티에서는 무한 비행 없음");
meta(T+"4989","speed",all,"이동·점프·비행 보조 · 칼라미티 무한 비행 미제공 · 날개와 함께 사용","farm","insignia");accessoryMeta[T+"4989"].secondaryRoles=["flight"];
function addScoria(r){
 for(const [job,items] of Object.entries({melee:["HellfireFlamberge","FaultLine"],ranged:["ContinentalGreatbow","Helstorm"],magic:["ForbiddenSun"],rogue:["SubductionSlicer"]})){
  for(const tier of ["standard","farm"])r.weapons[job][tier]=[...new Set([...items.map(k=>C+k),...r.weapons[job][tier]])];
 }
 for(const [job,suffix] of [["melee","Melee"],["ranged","Ranged"],["magic","Magic"],["summon","Summon"],["rogue","Rogue"]])r.armor[job].unshift({label:"열수공 직업별 세트 · 골렘 이후",ids:[C+"HydrothermicHead"+suffix,C+"HydrothermicArmor",C+"HydrothermicSubligar"]});
}
addScoria(hardRecords[pbg]);hardRecords[pbg].revision="V134-D";
for(const [id,slug,spawn,pattern,arena,tips] of [
 [empress,"Empress_of_Light","하드모드 지표 신성지대 밤에 등장하는 오색 풀잠자리를 처치. 칼라미티에서는 플랜테라 선행 필수 아님. 첫 처치는 야간 권장.",["유도 광탄과 돌진을 구분하고 광탄이 모이는 곳을 피해 방향을 바꾸세요.","태양 춤과 검 탄막의 빈 공간을 확인하며 회피. 낮에는 격노하며 테라프리즈마 획득은 별도 도전 조건입니다."],"신성지대에 충분한 왕복·상하 이동 공간을 확보하고 날개 체공을 회복할 발판을 준비하세요.",["본체 접촉 없이 사거리 있는 투사체 우선 비교.","예측 조준과 이동 중 명중률을 비교.","유도 마법으로 회피와 공격을 병행.","추적형 소환체와 안전한 채찍 사거리 비교.","광탄 회피 후 스텔스 일격 투척."]],
 [fishron,"Duke_Fishron","지하 발광 버섯 지형에서 송로버섯 지렁이를 확보해 바다에서 낚시. 골렘 이후 권장이나 골렘 필수 소환 조건 아님.",["연속 돌진은 진행 방향을 관찰하고 수직 회피를 섞으세요. 거품 및 샤크네이도 생성 위치에 오래 머물지 않습니다.","난이도에 따라 추가 단계에서 시야 밖 돌진과 순간이동이 발생합니다. 고정 횟수로 단정하지 않고 돌진 신호를 확인하세요."],"바다 판정이 유지되는 넓은 발판과 수직 회피 공간. 바다 밖 격노를 피하고 샤크네이도와 겹치지 않게 이동하세요.",["돌진 경로를 피하고 원거리 근접 투사체 비교.","돌진 후 방향 전환을 예측해 조준.","유도 무기로 빠른 본체 추적.","이동 중 추적을 유지하는 소환체 비교.","돌진을 피한 뒤 스텔스 투척."]]
]){
 const r=JSON.parse(JSON.stringify(hardRecords[pbg]));
 Object.assign(r,{revision:"V134-D",source:W+slug,allowed:[...new Set([...hardRecords[pbg].allowed,pbg,...(id===fishron?[empress]:[])])],gateLabels:labels,spawn,route:"권장 진행: 골렘 이후 · 역병인도자 골리앗은 선택 선행. "+(id===fishron?"빛의 여제 선행 처치 시 추가 보상 후보.":"소환은 하드모드부터 가능."),pattern,arena,classTips:Object.fromEntries(jobs.map((j,i)=>[j,tips[i]+" "+classTips[j]]))});
 for(const [job,keys] of Object.entries({melee:["Virulence"],ranged:["Malevolence"],magic:["PlagueStaff"],summon:["FuelCellBundle"],rogue:["TheSyringe","Malachite"]}))r.weapons[job].farm.unshift(...keys.map(k=>C+k));
 if(id===fishron)for(const [job,ids] of Object.entries({melee:["4923"],ranged:["4953"],magic:["4952","4715"],summon:["4914"]}))r.weapons[job].farm.unshift(...ids.map(k=>T+k));
 hardRecords[id]=r;
}

/* V134-E: optional Ravager and pre-Moon Lord progression. */
const rav=C+"RavagerBody",cult=N+"439",deus=C+"AstrumDeusHead";
const pillars=[N+"517",N+"422",N+"507",N+"493"];
Object.assign(labels,{[rav]:"궤멸자 (레이바저)",[cult]:"미친 광신도",[deus]:"아스트럼 데우스",[pillars[0]]:"태양의 기둥",[pillars[1]]:"소용돌이의 기둥",[pillars[2]]:"성운의 기둥",[pillars[3]]:"소성단의 기둥"});
for(const [id,slug] of [["2611","Flairon"],["2624","Tsunami"],["2622","Razorblade_Typhoon"],["2623","Bubble_Gun"],["2621","Tempest_Staff"],["2609","Fishron_Wings"]]){
 bossdrop(T+id,fishron,T+"3330",V+slug,"듀크 피시론 선행 처치 보상 · 일반 월드 기준");
 proofs[T+id].normalSeedFishron=true;
}
bossdrop(C+"DukesDecapitator",fishron,T+"3330",W+"Duke%27s_Decapitator","듀크 피시론 선행 처치 보상 · 일반 월드 기준");proofs[C+"DukesDecapitator"].normalSeedFishron=true;
bossdrop(C+"BrinyBaron",fishron,T+"3330",W+"Briny_Baron","듀크 피시론 희귀 보상 · 도감 드롭 확률 10%");
meta(T+"2609","flight",all,"피시론 선행 드롭 날개 · 비행 이동 보조","farm","wings");accessoryMeta[T+"2609"].upgrade=true;
for(const [key,slug] of [["UltimusCleaver","Ultimus_Cleaver"],["RealmRavager","Realm_Ravager"],["Hematemesis","Hematemesis"],["SpikecragStaff","Spikecrag_Staff"],["CraniumSmasher","Cranium_Smasher"],["CorpusAvertor","Corpus_Avertor"],["FleshTotem","Flesh_Totem"]]){
 bossdrop(C+key,rav,C+"RavagerBag",W+slug,"궤멸자 선행 처치 보상 · 개별 획득 확정 아님");
}
expertBag(C+"BloodPact",rav,C+"RavagerBag",W+"Blood_Pact","궤멸자 전문가 이상 보물 가방");
meta(C+"BloodPact","survival",all,"최대 체력 및 회복 물약 회복량 증가 · 출혈 계열 면역","farm","bloodPact");
meta(C+"FleshTotem","mana",["magic"],"마나 저장 및 피격 시 유도 투사체 방출 · 마법 직업용","farm","fleshTotem");
drop(T+"3549",cult,V+"Ancient_Manipulator","미친 광신도 처치 보상 · 고대의 머니퓰레이터",false,[cult]);
for(const [i,id,slug] of [[0,"3458","Solar_Fragment"],[1,"3456","Vortex_Fragment"],[2,"3457","Nebula_Fragment"],[3,"3459","Stardust_Fragment"]]){
 drop(T+id,pillars[i],V+slug,"광신도 이후 해당 천체 기둥 처치 보상 · 이벤트 적 드롭 경로는 별도",true,[cult,pillars[i]]);
}
const lunarWeapons={melee:["3473","3543"],ranged:["3475","3540"],magic:["3476","3542"],summon:["3474","3531"]};
for(const [id,rid,frag,slug] of [["3473",2553,"3458","Solar_Eruption"],["3543",2554,"3458","Daybreak"],["3475",2563,"3456","Vortex_Beater"],["3540",2564,"3456","Phantasm"],["3476",2573,"3457","Nebula_Arcanum"],["3542",2574,"3457","Nebula_Blaze"],["3474",2583,"3459","Stardust_Cell_Staff"],["3531",2584,"3459","Stardust_Dragon_Staff"]]){
 recipe(T+id,rid,[[T+frag,18]],"Terraria/LunarCraftingStation",V+slug,"해당 천체 파편 18 · 고대의 머니퓰레이터",[cult]);proofs[T+id].requiresAny=[T+"3549"];
}
hardRecords[fishron].spawn="송로버섯 지렁이를 미끼로 바다에서 낚시. 하드모드 버섯 지형에서 채집 가능하며 칼라미티의 버섯 신전 상자 이용 시 하드모드 이전 소환도 가능. 골렘 이후는 권장 시점.";
for(const [id,slug,spawn,pattern,arena,tips] of [
 [rav,"Ravager","지표에서 죽음의 호각 사용. 낙하하여 등장할 공간 필요. 골렘 이후 권장.",["점프 착지와 주먹을 피하고 머리와 팔다리를 먼저 파괴하세요. 몸체는 부위가 남아 있는 동안 공격할 수 없습니다.","돌 기둥과 화염 기둥, 유도 미사일이 이동 경로를 막지 않도록 회피하세요. 프로비던스 이후 강화된 재도전은 별도 구간입니다."],"넓은 지표 플랫폼에 착지 및 기둥 회피 공간 확보. 밀폐된 천장과 좁은 지형 피하기.",["여러 부위를 공격할 사거리 후보 비교.","점프 착지 경로에서 벗어나 부위 조준.","관통 및 유도 마법으로 부위와 본체 비교.","부위 추적과 본체 공격이 가능한 소환체 비교.","착지 지점 밖에서 스텔스 투척."]],
 [cult,"Lunatic_Cultist","골렘 처치 후 던전 입구의 광신도 무리를 처치하거나 하드모드에 환상주의자가 드롭하는 Eidolon Tablet 사용. 천체 이벤트가 이미 진행 중일 때는 태블릿 사용 불가.",["화염구와 얼음 구체, 번개 공격을 구분하고 각 공격의 방향에서 벗어나세요.","분신 의식 중 진짜 광신도를 식별해 공격하고 가짜를 맞혀 추가 소환 적이 나타나지 않도록 주의하세요."],"던전 입구 주변에 넓은 수평 이동 및 상하 회피 공간을 준비하세요.",["접근이 위험한 본체에 원거리 근접 무기 비교.","분신 의식 중 조준을 우선하고 무분별한 연사 주의.","유도 및 범위 공격은 분신 의식 중 사용 주의.","소환체 추적과 분신 의식 시 공격 통제 비교.","스텔스 투척 전에 진짜 광신도를 확인."]],
 [deus,"Astrum_Deus","밤에 아스트랄 봉화에 타이탄 심장을 사용. 첫 처치 이후 제작 가능한 스타코어는 반복 소환용. 광신도 이후 권장이나 실제로 초기 하드모드 소환도 가능.",["긴 몸통과 머리의 이동 경로를 구분하고 레이저 및 지뢰에서 벗어나세요.","두 개체로 분리된 뒤 양쪽 머리 위치와 공격을 관찰해 교차 경로를 피하세요. 난이도별 종료·격노 조건은 별도 확인."],"아스트랄 봉화 주변에 넓은 수평·수직 회피 공간. 지뢰가 밀집한 위치는 피하세요.",["다중 부위 타격과 접촉 회피를 비교.","관통 무기와 움직이는 머리 조준을 비교.","관통·지속 마법을 비교하고 마나 관리.","긴 몸통에 지속 타격하는 소환체 비교.","관통 가능한 로그 무기와 스텔스 일격 비교."]]
]){
 const r=JSON.parse(JSON.stringify(hardRecords[fishron]));
 Object.assign(r,{revision:"V134-E",source:W+slug,allowed:[...new Set([...hardRecords[fishron].allowed,fishron,...(id===rav?[]:[rav]),...(id===deus?[cult,...pillars]:[])])],gateLabels:labels,spawn,route:id===deus?"권장: 광신도 이후 · 천체 기둥별 처치 여부로 제작 후보 해금 · 기둥 적 파밍 경로는 현재 미포함.":id===cult?"권장: 골렘 이후 선택 보스를 비교 · 광신도 첫 처치에는 천체 제작 장비 제외.":"권장: 골렘 이후 · 피시론 및 빛의 여제는 선택 선행.",pattern,arena,classTips:Object.fromEntries(jobs.map((j,i)=>[j,tips[i]+" "+classTips[j]]))});
 for(const [job,ids] of Object.entries({melee:[T+"2611",C+"BrinyBaron"],ranged:[T+"2624"],magic:[T+"2622",T+"2623"],summon:[T+"2621"],rogue:[C+"DukesDecapitator"]}))r.weapons[job].farm.unshift(...ids);
 if(id!==rav)for(const [job,keys] of Object.entries({melee:["UltimusCleaver"],ranged:["RealmRavager"],magic:["Hematemesis"],summon:["SpikecragStaff"],rogue:["CraniumSmasher","CorpusAvertor"]}))r.weapons[job].farm.unshift(...keys.map(k=>C+k));
 if(id===deus)for(const [job,ids] of Object.entries(lunarWeapons))for(const tier of ["standard","farm"])r.weapons[job][tier].unshift(...ids.map(k=>T+k));
 hardRecords[id]=r;
}

/* V134-F: Moon Lord first clear, Astrum Deus gear and crafting station gates. */
const moon=N+"396";
Object.assign(labels,{[moon]:"문 로드"});
drop(C+"StarblightSoot",C+"AstralSlime",W+"Starblight_Soot","하드모드 아스트랄 감염지 아스트랄 슬라임 등 처치",true,[wall]);
natural(C+"AstralOre",W+"Astral_Ore","아스트럼 데우스 처치 후 아스트랄 감염지 광석 채굴 · 곡괭이 위력 210% 이상 필요 · 골렘 이후 픽소 경로 기준");
proofs[C+"AstralOre"].prerequisites=[wall,deus,golem];
recipe(C+"AstralBar",3532,[[C+"AstralOre",2],[C+"StarblightSoot",3]],"Terraria/LunarCraftingStation",W+"Astral_Bar","아스트랄 광석 2 + 별빛 그을음 3 · 고대의 머니퓰레이터",[deus,cult]);proofs[C+"AstralBar"].requiresAny=[T+"3549"];
for(const [key,rid,n,slug] of [["AstralHelm",3262,12,"Astral_armor"],["AstralBreastplate",3263,24,"Astral_armor"],["AstralLeggings",3264,18,"Astral_armor"],["AstralPike",4610,12,"Astral_Pike"],["AstralBlaster",4728,12,"Astral_Blaster"],["AstralStaff",4519,12,"Astral_Staff"]]){
 recipe(C+key,rid,[[C+"AstralBar",n]],"Terraria/LunarCraftingStation",W+slug,"아스트랄 주괴 "+n+" · 고대의 머니퓰레이터",[deus,cult]);proofs[C+key].requiresAny=[T+"3549"];
}
for(const [key,slug] of [["TheMicrowave","The_Microwave"],["StarSputter","Star_Sputter"],["StarShower","Star_Shower"],["StarspawnHelixStaff","Starspawn_Helix_Staff"],["RegulusRiot","Regulus_Riot"]]){
 bossdrop(C+key,deus,C+"AstrumDeusBag",W+slug,"아스트럼 데우스 전투 완전 종료 후 선행 처치 보상 · 개별 획득 확정 아님");proofs[C+key].deusFinalDrop=true;
}
expertBag(C+"HideofAstrumDeus",deus,C+"AstrumDeusBag",W+"Hide_of_Astrum_Deus","아스트럼 데우스 전투 완전 종료 후 전문가 이상 보물 가방");
proofs[C+"HideofAstrumDeus"].deusFinalDrop=true;
meta(C+"HideofAstrumDeus","offense",["melee"],"트루 밀리 타격 시 별 공격 · 피격 시 폭발과 트루 밀리 강화 · 일반 투사체 근접 세팅과 구분","farm","astralHide");
const moonRecord=JSON.parse(JSON.stringify(hardRecords[deus]));
Object.assign(moonRecord,{revision:"V134-F",source:W+"Moon_Lord",allowed:[...new Set([...hardRecords[deus].allowed,deus])],gateLabels:labels,
spawn:"천체 이벤트의 네 기둥을 모두 파괴하면 문 로드 등장. 첫 처치 이후에는 천상의 인장으로 반복 소환 가능. 아스트럼 데우스는 권장 선행이지 필수 소환 조건 아님.",
route:"권장: 광신도 이후 천체 이벤트 및 아스트럼 데우스 장비 비교. 광신도·각 기둥·데우스의 선행 처치 여부를 개별 선택. 문 로드 처치 후 보상과 천상의 양파 슬롯은 첫 처치 추천에서 제외.",
pattern:["손과 이마의 눈이 열린 구간을 공격하고 이마의 환영 광선을 예고하는 동작에 대비해 수직 회피 경로를 확보하세요. 리벤전스 이상에서는 광선 회전이 빨라지므로 벽 뒤 정지만으로 회피하지 마세요.","세 눈을 처치한 뒤 노출된 핵을 공격. 분리된 진정한 크툴루의 눈의 탄막과 본체 공격을 동시에 관찰하고 순환 이동을 유지하세요."],
arena:"넓은 지표 왕복 및 상하 이동 공간을 구성하고 충분한 비행 회복 지점 확보. 환영 광선 회피를 위해 수직 이동과 방향 전환 여유를 두세요.",
classTips:{melee:"태양의 분출·여명과 아스트랄 파이크 등 사거리 후보를 비교. 트루 밀리 장신구는 실제 접촉형 무기와 사용할 때만 우선 고려.",ranged:"손과 이마의 눈이 열릴 때 집중 공격. 소용돌이 무기·별의 소리의 탄약과 실제 명중률 비교.",magic:"성운 무기와 아스트랄 지팡이·별의 폭포의 유도 및 공격 지속률 비교. 마나가 부족할 때는 회피 우선.",summon:"소성단 소환체와 별의 탄생 나선 지팡이의 추적 및 핵 타격 유지율 비교. 채찍 사용 중 광선 경로 주의.",rogue:"사자자리 폭동과 선행 로그 무기를 비교하고 스텔스 충전을 위해 위험한 위치에 정지하지 않기."}});
for(const [job,keys] of Object.entries({melee:["TheMicrowave"],ranged:["StarSputter"],magic:["StarShower"],summon:["StarspawnHelixStaff"],rogue:["RegulusRiot"]}))moonRecord.weapons[job].farm.unshift(...keys.map(k=>C+k));
for(const [job,key] of [["melee","AstralPike"],["ranged","AstralBlaster"],["magic","AstralStaff"]])for(const tier of ["standard","farm"])moonRecord.weapons[job][tier].unshift(C+key);
for(const job of jobs)moonRecord.armor[job].unshift({label:"아스트랄 공용 방어구 · 데우스·광신도 이후",ids:[C+"AstralHelm",C+"AstralBreastplate",C+"AstralLeggings"]});
hardRecords[moon]=moonRecord;

/* V135-A: post-Moon Lord records and stage-aware slots. */
const guardians=C+"ProfanedGuardianCommander",folly=C+"Dragonfolly";
Object.assign(labels,{[guardians]:"불경한 수호자",[folly]:"드래곤폴리 (어리석은 용)"});
for(const [id,slug] of [["3460","Luminite"],["3063","Meowmere"],["3065","Star_Wrath"],["3389","Terrarian"],["1553","S.D.M.G."],["3930","Celebration_Mk2"],["3541","Last_Prism"],["3570","Lunar_Flare"],["3569","Lunar_Portal_Staff"],["3571","Rainbow_Crystal_Staff"]]){
 bossdrop(T+id,N+"398",T+"3332",V+slug,"문 로드 핵 처치 보상 · 개별 드롭 확정 아님");proofs[T+id].prerequisites=[moon];
}
bossdrop(C+"UtensilPoker",N+"398",T+"3332",W+"Utensil_Poker","문 로드 선행 처치 로그 무기");proofs[C+"UtensilPoker"].prerequisites=[moon];
expertBag(T+"4954",N+"398",T+"3332",V+"Celestial_Starboard","문 로드 전문가 이상 보물 가방");proofs[T+"4954"].prerequisites=[moon];
meta(T+"4954","flight",all,"문 로드 이후 비행 및 호버 이동 · 날개 교체 후보","farm","wings");accessoryMeta[T+"4954"].upgrade=true;
recipe(T+"3467",2540,[[T+"3460",4]],"Terraria/LunarCraftingStation",V+"Luminite_Bar","루미나이트 4 · 고대의 머니퓰레이터",[moon,cult]);proofs[T+"3467"].requiresAny=[T+"3549"];
const lunarArmor={melee:["태양의 갑옷",2763,2547,"3458"],ranged:["소용돌이 갑옷",2757,2557,"3456"],magic:["성운 갑옷",2760,2567,"3457"],summon:["소성단 갑옷",3381,2577,"3459"]};
for(const [job,[label,id,rid,frag]] of Object.entries(lunarArmor)){
 const slug={melee:"Solar_Flare_armor",ranged:"Vortex_armor",magic:"Nebula_armor",summon:"Stardust_armor"}[job];
 for(const [i,n,b] of [[0,10,8],[1,20,16],[2,15,12]]){
  recipe(T+String(id+i),rid+i,[[T+frag,n],[T+"3467",b]],"Terraria/LunarCraftingStation",V+slug,"해당 천체 파편 "+n+" + 루미나이트 주괴 "+b+" · 고대의 머니퓰레이터",[moon,cult]);
  proofs[T+String(id+i)].requiresAny=[T+"3549"];
 }
}
drop(C+"UnholyEssence",C+"ImpiousImmolator",W+"Unholy_Essence","문 로드 이후 신성지대·지하세계 불경한 적 처치",false,[moon]);
recipe(C+"ProfanedShard",4434,[[T+"3467",5],[C+"UnholyEssence",25]],"Terraria/MythrilAnvil",W+"Profaned_Shard","루미나이트 주괴 5 + 불경한 정수 25 · 하드모드 모루",[moon,cult]);
drop(C+"WarbanneroftheRighteous",guardians,W+"Warbanner_of_the_Righteous","불경한 수호자 사령관 전문가 이상 보상 · 가까운 적에 대한 피해 보조",true,[guardians]);proofs[C+"WarbanneroftheRighteous"].worlds=["expert","master"];
meta(C+"WarbanneroftheRighteous","offense",all,"적과 가까울수록 피해 보조 · 근접 위험 및 사거리 운용과 비교","farm","warbanner");
for(const [id,slug,spawn,pattern,arena,focus] of [
 [guardians,"Profaned_Guardians","신성지대 또는 지하세계에서 불경한 파편 사용. 문 로드 이후 불경한 적을 처치해 정수를 확보하세요.",["치유·방어·사령관 개체의 역할을 구분하고 공격 가능한 대상을 먼저 처리하세요.","수호자의 돌진과 투사체를 구분하고 이동 경로를 겹치지 않게 유지하세요. 세 개체 전투가 완료되어야 다음 진행 보상을 확보할 수 있습니다."],"신성지대 또는 지하세계 판정이 유지되는 넓은 이동 공간. 좁은 통로를 피하고 상하 회피 지점 확보.",["flight","speed","survival","dash","offense"]],
 [folly,"Dragonfolly","정글 또는 지하 정글에서 이국적인 페로몬 사용. 고대의 머니퓰레이터에서 생명의 합금 5 + 태양의 파편 20으로 제작.",["빠른 돌진의 경로를 먼저 벗어나고 반대 방향으로 급하게 충돌하지 않도록 주의하세요.","붉은 번개 깃털과 번개 구체가 만드는 기둥형 오라를 구분하고 오라가 생긴 자리에 오래 머물지 마세요."],"정글 판정이 유지되는 넓은 왕복 플랫폼과 상하 이동 공간. 번개 오라를 우회할 경로 확보.",["flight","dash","speed","survival","offense"]]
]){
 const r=JSON.parse(JSON.stringify(hardRecords[moon]));
 Object.assign(r,{postMoon:true,revision:"V135-A",source:W+slug,allowed:[...new Set([...hardRecords[moon].allowed,moon,...(id===folly?[guardians]:[])])],gateLabels:labels,spawn,route:"문 로드 처치 이후 · "+(id===folly?"불경한 수호자 선택 선행.":"프로비던스 이전.")+" 천상의 양파와 악마의 심장 사용 여부를 선택하세요.",pattern,arena,classTips:{melee:"돌진과 접촉을 피하며 문 로드 보상 및 천체 근접 무기 비교.",ranged:"빠른 이동 중 실제 명중률과 탄약을 비교.",magic:"유도 마법과 마나 유지·회피를 병행.",summon:"추적형 미니언과 설치형 센트리의 역할을 구분하여 비교.",rogue:"문 로드 로그 보상과 아스트랄 장비를 비교하고 스텔스 충전 중 회피 우선."}});
 for(const [job,ids] of Object.entries({melee:[T+"3063",T+"3065",T+"3389"],ranged:[T+"1553",T+"3930"],magic:[T+"3541",T+"3570"],summon:[T+"3569",T+"3571"],rogue:[C+"UtensilPoker"]}))r.weapons[job].farm.unshift(...ids);
 for(const [job,[label,id]] of Object.entries(lunarArmor))r.armor[job].unshift({label:label+" · 문 로드 이후",ids:[T+String(id),T+String(id+1),T+String(id+2)]});
 hardRecords[id]=r;
}

/* V135-B: Providence and post-Moon Lord crafting chains. */
const prov=C+"Providence";
Object.assign(labels,{[prov]:"프로비던스"});
drop(C+"MeldBlob",N+"402",W+"Meld_Blob","광신도 처치 후 천체 이벤트 적 사냥 · 기둥 파괴 전에도 획득 가능",true,[cult]);
proofs[C+"MeldBlob"].npcAlternatives=["405","407","409","411","412","415","416","417","418","419","420","421","423","424","425","426","427","428","429","518"].map(k=>N+k);
for(const [key,rid,n,b] of [["EmpyreanMask",3297,10,8],["EmpyreanCloak",3298,20,16],["EmpyreanCuisses",3299,15,12]]){
 recipe(C+key,rid,[[C+"MeldBlob",n],[T+"3467",b]],"Terraria/LunarCraftingStation",W+"Empyrean_armor","융합 덩어리 "+n+" + 루미나이트 주괴 "+b+" · 고대의 머니퓰레이터",[moon,cult]);proofs[C+key].requiresAny=[T+"3549"];
}
recipe(C+"LunarKunai",4867,[[T+"3467",5]],"Terraria/LunarCraftingStation",W+"Lunar_Kunai","루미나이트 주괴 5 · 고대의 머니퓰레이터",[moon,cult]);proofs[C+"LunarKunai"].requiresAny=[T+"3549"];
recipe(C+"LifeAlloy",3536,[[C+"CryonicBar",1],[C+"PerennialBar",1],[C+"ScoriaBar",1]],"Terraria/MythrilAnvil",W+"Life_Alloy","크라이오닉·다년생·화산암 주괴 각 1 · 하드모드 모루",[cryo,plantera,golem]);
recipe(C+"UnstableCastersGauntlet",4594,[[T+"3467",5],[C+"LifeAlloy",5],[T+"3457",5]],"Terraria/MythrilAnvil",W+"Unstable_Caster%27s_Gauntlet","루미나이트 주괴 5 + 생명의 합금 5 + 성운의 파편 5 · 하드모드 모루",[moon,cult]);
if(!proofs[C+"BlackHawkRemote"])bossdrop(C+"BlackHawkRemote",wall,T+"3324",W+"Black_Hawk_Remote","월 오브 플레시 선행 처치 보상");
recipe(C+"TacticalPlagueEngine",4952,[[C+"BlackHawkRemote",1],[C+"FuelCellBundle",1],[T+"3467",5]],"Terraria/MythrilAnvil",W+"Tactical_Plague_Engine","블랙 호크 리모컨 + 연료 전지 묶음 + 루미나이트 주괴 5 · 하드모드 모루",[moon,pbg]);
natural(T+"1344",V+"Cog","기계 보스 처치 후 스팀펑커 입주 · 톱니 구매");proofs[T+"1344"].prerequisites=[wall];proofs[T+"1344"].minMechs=1;
recipe(C+"ClockworkBow",4740,[[T+"3467",5],[T+"1344",50]],"Terraria/MythrilAnvil",W+"Clockwork_Bow","루미나이트 주괴 5 + 톱니 50 · 하드모드 모루",[moon]);
for(const [key,slug] of [["GildedProboscis","Gilded_Proboscis"],["GoldenEagle","Golden_Eagle"],["RougeSlash","Rouge_Slash"],["EffulgentFeather","Effulgent_Feather"]])bossdrop(C+key,folly,C+"DragonfollyBag",W+slug,"드래곤폴리 선행 처치 보상");
recipe(C+"Swordsplosion",4694,[[T+"3467",5],[C+"LifeAlloy",10],[C+"EffulgentFeather",15]],"Terraria/MythrilAnvil",W+"Swordsplosion","루미나이트 주괴 5 + 생명의 합금 10 + 빛나는 깃털 15 · 드래곤폴리 선행 경로",[moon,folly]);
drop(C+"ProfanedCore",guardians,W+"Profaned_Core","불경한 수호자 전투 완료 보상",false,[guardians]);
for(const [id,rid,frag,slug] of [["2786",2550,"3458","Solar_Flare_Pickaxe"],["2776",2560,"3456","Vortex_Pickaxe"],["2781",2570,"3457","Nebula_Pickaxe"],["3466",2580,"3459","Stardust_Pickaxe"]]){
 recipe(T+id,rid,[[T+frag,12],[T+"3467",10]],"Terraria/LunarCraftingStation",V+slug,"해당 천체 파편 12 + 루미나이트 주괴 10 · 고대의 머니퓰레이터",[moon,cult]);proofs[T+id].requiresAny=[T+"3549"];
}
natural(C+"UelibloomOre",W+"Uelibloom_Ore","프로비던스 처치 후 지하 정글의 진흙에서 채굴 · 루미나이트 곡괭이 경로");proofs[C+"UelibloomOre"].prerequisites=[moon,prov];proofs[C+"UelibloomOre"].requiresAny=["2786","2776","2781","3466"].map(k=>T+k);
recipe(C+"UelibloomBar",3542,[[C+"UelibloomOre",4]],"Terraria/AdamantiteForge",W+"Uelibloom_Bar","율리블룸 광석 4 · 하드모드 용광로",[moon,prov]);
bossdrop(C+"DivineGeode",prov,C+"ProvidenceBag",W+"Divine_Geode","프로비던스 선행 처치 보상");
drop(C+"Bloodstone",C+"CalamityEye",W+"Bloodstone","프로비던스 처치 이후 유황 불지옥 적 처치",false,[prov]);proofs[C+"Bloodstone"].exactConditions=["Drops: After defeating Providence"];
for(const [key,slug] of [["BurningRevelation","Burning_Revelation"],["HolyCollider","Holy_Collider"],["TelluricGlare","Telluric_Glare"],["PurgeGuzzler","Purge_Guzzler"],["DazzlingStabberStaff","Dazzling_Stabber_Staff"],["MoltenAmputator","Molten_Amputator"],["BlissfulBombardier","Blissful_Bombardier"],["PristineFury","Pristine_Fury"]])bossdrop(C+key,prov,C+"ProvidenceBag",W+slug,"프로비던스 선행 처치 보상 · 개별 드롭 확정 아님");
for(const boss of [guardians,folly]){
 const r=hardRecords[boss];r.revision="V135-B";
 r.armor.rogue.unshift({label:"엠피리언 로그 세트 · 문 로드 이후",ids:["EmpyreanMask","EmpyreanCloak","EmpyreanCuisses"].map(k=>C+k)});
 for(const [job,key] of [["rogue","LunarKunai"],["ranged","ClockworkBow"],["magic","UnstableCastersGauntlet"],["summon","TacticalPlagueEngine"]])for(const tier of ["standard","farm"])r.weapons[job][tier].unshift(C+key);
}
const pr=JSON.parse(JSON.stringify(hardRecords[folly]));
Object.assign(pr,{revision:"V135-B",source:W+"Providence",allowed:[...new Set([...hardRecords[folly].allowed,folly])],gateLabels:labels,
spawn:"불경한 수호자를 처치해 불경한 핵을 얻고 신성지대 또는 지하세계에서 사용. 드래곤폴리는 권장 선행이며 필수 소환 조건은 아님.",
route:"문 로드 이후 · 불경한 수호자 필수 선행. 드래곤폴리 선택 선행 시 해당 보상 추가. 프로비던스 첫 처치에서 율리블룸·신성한 정동·혈석과 자신의 드롭 제외.",
pattern:["성스러운 불꽃과 폭탄, 결정 투사체의 이동 경로를 구분하세요. 고치 형태에서 받는 피해가 크게 감소하므로 별·창 탄막을 피하는 데 집중하세요.","성스러운 광선이 예고될 때 이동 방향을 확보하고 보스와 지나치게 멀어지지 않도록 합니다. 밤 또는 별도 격노 조건에서는 공격이 달라지므로 첫 처치는 낮에 권장합니다."],
arena:"신성지대 또는 지하세계 판정을 유지하는 넓은 왕복 공간. 수평 이동과 수직 회피를 병행하고 지하세계에서는 용암·돌출 지형을 정리하세요.",
classTips:{melee:"접촉형 금빛 주둥이와 사거리형 검의 위험도를 구분하세요. 고치 구간에는 무리하게 접근하지 않습니다.",ranged:"이동 중 본체 조준을 유지하고 고치에서는 회피 우선. 활·총기 탄약을 준비하세요.",magic:"지속 및 유도 공격을 비교하고 고치 구간에는 마나를 회복하세요.",summon:"이동 추적 미니언과 고치 공격 중단을 고려하세요. 회피에 집중합니다.",rogue:"엠피리언 방어구와 루나 쿠나이·문 로드 드롭 비교. 스텔스 일격을 위해 탄막 속에 정지하지 마세요."}});
for(const [job,keys] of Object.entries({melee:["Swordsplosion","GildedProboscis"],ranged:["GoldenEagle"],magic:["RougeSlash"]}))pr.weapons[job].farm.unshift(...keys.map(k=>C+k));
hardRecords[prov]=pr;


/* V135-C: Mark of Providence encounters. */
const weaver=C+"StormWeaverHead",voidBoss=C+"CeaselessVoid",signus=C+"Signus";
Object.assign(labels,{[weaver]:"폭풍의 방직공",[voidBoss]:"끝없는 공허",[signus]:"시그너스"});
recipe(C+"MarkofProvidence",4429,[[T+"3467",3],[C+"UnholyEssence",40],[T+"3458",5]],"Terraria/MythrilAnvil",W+"Mark_of_Providence","루미나이트 주괴 3 + 불경한 정수 40 + 태양의 파편 5 · 하드모드 모루",[moon]);
for(const [key,rid,b,g] of [["TarragonHeadMelee",3365,12,6],["TarragonHeadRanged",3366,12,6],["TarragonHeadMagic",3367,12,6],["TarragonHeadSummon",3368,12,6],["TarragonHeadRogue",3369,12,6],["TarragonBreastplate",3370,24,18],["TarragonLeggings",3371,18,12]])recipe(C+key,rid,[[C+"UelibloomBar",b],[C+"DivineGeode",g]],"Terraria/MythrilAnvil",W+"Tarragon_armor","율리블룸 주괴 "+b+" + 신성한 정동 "+g+" · 하드모드 모루",[prov]);
recipe(C+"TarragonThrowingDart",4902,[[C+"UelibloomBar",12]],"Terraria/MythrilAnvil",W+"Tarragon_Throwing_Dart","율리블룸 주괴 12 · 하드모드 모루",[prov]);
recipe(C+"TarragonWings",3231,[[T+"575",20],[C+"UelibloomBar",10]],"Terraria/MythrilAnvil",W+"Tarragon_Wings","비행의 영혼 20 + 율리블룸 주괴 10 · 하드모드 모루",[prov]);
for(const [key,slug,role,family,reason] of [["ElysianWings","Elysian_Wings","flight","wings","비행 및 이동 보조"],["ElysianAegis","Elysian_Aegis","dash","dash","돌진 및 방어 보조"]]){
 drop(C+key,prov,W+slug,"프로비던스 처치 보상 · 2.1.0 이후 소환 지형에 관계없이 획득",false,[prov]);
 meta(C+key,role,all,reason,"standard",family);
 accessoryMeta[C+key].upgrade=true;
}
meta(C+"TarragonWings","flight",all,"율리블룸 제작 날개 · 비행 및 느린 낙하","alternative","wings");accessoryMeta[C+"TarragonWings"].upgrade=true;
for(const [id,boss,bag,slug] of [["ArmoredShell",weaver,"StormWeaverBag","Armored_Shell"],["DarkPlasma",voidBoss,"CeaselessVoidBag","Dark_Plasma"],["TwistingNether",signus,"SignusBag","Twisting_Nether"]])bossdrop(C+id,boss,C+bag,W+slug,"해당 보스 선행 처치 보상");
for(const [id,slug,biome,pattern,arena] of [
 [weaver,"Storm_Weaver","우주",["갑옷이 남은 구간에는 꼬리 약점을 우선 노리세요. 갑옷이 벗겨진 뒤에는 공격 가능한 부위가 달라집니다.","돌진과 번개를 구분하고 방향을 바꿀 공간을 확보하세요."],"우주 판정이 유지되는 넓은 수평 이동 공간과 상하 회피 경로."],
 [voidBoss,"Ceaseless_Void","던전",["암흑 에너지와 본체를 구분하여 공격 가능한 대상에 집중하세요.","끌어당기는 움직임과 투사체에 대비해 벽이나 모서리에 갇히지 않도록 합니다."],"던전 내부의 넓은 공간을 활용하고 던전 판정을 벗어나지 않도록 이동 경로 확보."],
 [signus,"Signus","지하세계",["순간이동 후 공격 방향을 확인하고 낫 및 돌진 경로에서 벗어나세요.","우주 등불과 지뢰가 생기는 위치를 확인하고 접근하거나 갇히지 않도록 합니다."],"지하세계의 용암과 돌출 지형을 정리하고 수평·수직 회피 공간을 확보."]
]){
 const r=JSON.parse(JSON.stringify(pr));
 Object.assign(r,{revision:"V135-C",source:W+slug,allowed:[...new Set([...pr.allowed,prov,...[weaver,voidBoss,signus].filter(k=>k!==id)])],gateLabels:labels,
 spawn:biome+"에서 프로비던스의 표식 사용. 문 로드 이후 제작 가능하며 프로비던스 첫 처치 보상으로도 획득. 프로비던스 처치는 소환 필수 조건이 아닙니다.",
 route:"문 로드 이후 소환 가능 · 프로비던스 이후 도전 권장. 프로비던스 선행 체크 시 타라곤 방어구 및 보상 장비 추가. 자신의 첫 처치 보상 제외.",
 pattern,arena,classTips:{melee:"접촉을 강요하는 무기보다 공격 가능한 부위를 안정적으로 타격할 수 있는 사거리를 비교하세요.",ranged:"이동 중 명중률을 우선하고 회피 방향에 맞춰 탄약과 무기를 선택하세요.",magic:"유도·지속 공격과 마나 유지, 이동 중 명중률을 비교하세요.",summon:id===weaver?"눈부신 찌르기 지팡이는 폭풍의 방직공 상대 피해 감소가 있어 추천 우선순위에서 제외. 다른 추적형 미니언을 비교하세요.":"미니언의 실제 추적 성능과 공격 대상 전환을 확인하고 회피에 집중하세요.",rogue:"스텔스 충전과 공격 기회를 구분하고 무리하게 정지하지 마세요."}});
 for(const [job,key] of Object.entries({melee:"TarragonHeadMelee",ranged:"TarragonHeadRanged",magic:"TarragonHeadMagic",summon:"TarragonHeadSummon",rogue:"TarragonHeadRogue"}))r.armor[job].unshift({label:"타라곤 "+({melee:"근접",ranged:"원거리",magic:"마법",summon:"소환",rogue:"로그"}[job])+" 세트 · 프로비던스 이후",ids:[key,"TarragonBreastplate","TarragonLeggings"].map(k=>C+k)});
 for(const [job,keys] of Object.entries({melee:["BurningRevelation","HolyCollider"],ranged:["TelluricGlare","BlissfulBombardier","PristineFury"],magic:["PurgeGuzzler"],summon:id===weaver?[]:["DazzlingStabberStaff"],rogue:["MoltenAmputator"]}))r.weapons[job].farm.unshift(...keys.map(k=>C+k));
 r.weapons.rogue.standard.unshift(C+"TarragonThrowingDart");r.weapons.rogue.farm.unshift(C+"TarragonThrowingDart");
 hardRecords[id]=r;
}


/* V135-D: Polterghast, Bloodstone weapons and later Bloodflare prerequisites. */
const polter=C+"Polterghast";
labels[polter]="폴터가스트";
drop(C+"Necroplasm",C+"PhantomSpirit",W+"Necroplasm","문 로드 이후 던전 환영의 정령 처치 · 폴터가스트 처치 불필요",false,[moon]);
natural(T+"9",V+"Wood","일반 나무 벌목");
recipe(C+"NecroplasmicBeacon",4431,[[T+"9",25],[C+"Necroplasm",50]],"Terraria/MythrilAnvil",W+"Necroplasmic_Beacon","나무 25 + 네크로플라즘 50 · 하드모드 모루",[moon]);
proofs[C+"NecroplasmicBeacon"].groups=[19];
drop(C+"BloodOrb",N+"109",W+"Blood_Orb","하드모드 블러드 문 광대 처치 · 이벤트 필요",false,[wall]);
for(const [key,rid,slug] of [["Lacerator",4657,"Lacerator"],["TheMutilator",4701,"The_Mutilator"],["ArterialAssault",4727,"Arterial_Assault"],["BloodBoiler",4734,"Blood_Boiler"],["SanguineFlare",4573,"Sanguine_Flare"],["Viscera",4598,"Viscera"],["DragonbloodDisgorger",4924,"Dragonblood_Disgorger"],["ClaretCannon",4964,"Claret_Cannon"]])recipe(C+key,rid,[[C+"Bloodstone",25],[C+"BloodOrb",10]],"Terraria/MythrilAnvil",W+slug,"혈석 25 + 블러드 오브 10 · 프로비던스 이후 · 블러드 문 파밍 필요",[prov]);
bossdrop(C+"BloodflareCore",rav,C+"RavagerBag",W+"Bloodflare_Core","프로비던스 처치 이후 궤멸자 재전투 보상 · 방어 피해 회복 시 체력 회복");
proofs[C+"BloodflareCore"].prerequisites=[rav,prov];proofs[C+"BloodflareCore"].postProvidenceRavager=true;
meta(C+"BloodflareCore","survival",all,"넉백 면역 및 방어 피해 회복 시 체력 회복 · 방어 피해 증가의 대가가 있음","farm","bloodflareCore");
bossdrop(C+"RuinousSoul",polter,C+"PolterghastBag",W+"Ruinous_Soul","폴터가스트 선행 처치 보상");
for(const [key,rid,b,o,s] of [["BloodflareHeadMelee",3274,25,10,2],["BloodflareHeadRanged",3275,25,10,2],["BloodflareHeadMagic",3276,25,10,2],["BloodflareHeadSummon",3277,25,10,2],["BloodflareHeadRogue",3278,25,10,2],["BloodflareBodyArmor",3279,50,20,4],["BloodflareCuisses",3280,35,15,3]])recipe(C+key,rid,[[C+"Bloodstone",b],[C+"BloodOrb",o],[C+"RuinousSoul",s]],"Terraria/MythrilAnvil",W+"Bloodflare_armor","혈석 "+b+" + 블러드 오브 "+o+" + 파멸의 영혼 "+s+" · 폴터가스트 이후",[prov,polter]);
for(const [key,slug] of [["BansheeHook","Banshee_Hook"],["TerrorBlade","Terror_Blade"],["DaemonsFlame","Daemon%27s_Flame"],["FatesReveal","Fate%27s_Reveal"],["GhastlyVisage","Ghastly_Visage"],["EtherealSubjugator","Ethereal_Subjugator"],["GhoulishGouger","Ghoulish_Gouger"]])bossdrop(C+key,polter,C+"PolterghastBag",W+slug,"폴터가스트 선행 처치 보상 · 개별 드롭 확정 아님");
const polterRecord=JSON.parse(JSON.stringify(hardRecords[signus]));
Object.assign(polterRecord,{revision:"V135-D",source:W+"Polterghast",allowed:[...new Set([...hardRecords[signus].allowed,signus])],gateLabels:labels,
 spawn:"문 로드 이후 던전에서 네크로플라즈믹 송신기 사용(나무 25 + 네크로플라즘 50). 해당 월드 첫 처치 전 환영의 정령 30마리 처치 시에도 자동 소환됩니다.",
 route:"문 로드 이후 소환 가능 · 프로비던스 및 표식 보스 이후 권장. 세 표식 보스는 소환 필수 조건이 아닙니다. 선혈불 방어구와 파멸의 영혼은 폴터가스트 첫 처치에서 제외.",
 pattern:["본체의 돌진과 환영 투사체를 구분하고 돌진 예고 시 이동 방향을 확보하세요.","후반에 분신이 등장하면 본체와 분신의 돌진을 동시에 확인하세요. 붉은 돌진 예고를 보고 옆으로 회피하며 벽에 갇히지 않도록 합니다.","던전 밖으로 유도하지 말고 후반 가속에 대비하여 회피 여유를 확보하세요."],
 arena:"던전 지형 판정과 위험한 던전 벽을 유지하면서 장애물을 정리한 넓은 공간. 돌진에 대비하여 상하 이동 경로를 확보하세요.",
 classTips:{melee:"래서레이터처럼 거리를 유지하는 무기를 우선 비교하고 트루 밀리는 접촉 위험을 고려하세요.",ranged:"동맥 파열궁을 비교하고 블러드 보일러는 보조 디버프 후보로 고려하세요.",magic:"비세라와 선혈의 섬광을 비교하고 이동 중 조준 및 마나 관리를 병행하세요.",summon:"용혈 분출의 미니언 슬롯 배분과 추적 성능을 확인하세요.",rogue:"타라곤 다트와 프로비던스 로그 보상을 비교하되 스텔스 충전을 위해 돌진 경로에서 멈추지 마세요."}});
hardRecords[polter]=polterRecord;
for(const boss of [weaver,voidBoss,signus,polter]){
 const r=hardRecords[boss];r.revision="V135-D";
 for(const [j,keys] of Object.entries({melee:["Lacerator"],ranged:["ArterialAssault"],magic:["Viscera","SanguineFlare"],summon:["DragonbloodDisgorger"]}))for(const tier of ["standard","farm"])r.weapons[j][tier].unshift(...keys.map(k=>C+k));
 r.weapons.ranged.farm.push(C+"BloodBoiler");
 if(boss!==weaver)r.weapons.melee.farm.push(C+"TheMutilator");
 if(boss===weaver)r.classTips.ranged+=" 프리스틴 퓨리 보조 발사 피해 감소에 주의하세요.";
}


/* V135-E: Old Duke and post-Polterghast equipment. */
const oldDuke=C+"OldDuke";labels[oldDuke]="늙은 공작";
bossdrop(C+"Affliction",polter,C+"PolterghastBag",W+"Affliction","폴터가스트 보물 가방 · 전문가 이상");proofs[C+"Affliction"].worlds=["expert","master"];
meta(C+"Affliction","survival",all,"최대 체력·피해 감소·방어력·체력 재생과 공격 보조 · 팀원 버프","standard","affliction");accessoryMeta[C+"Affliction"].secondaryRoles=["offense"];
for(const [key,npc,slug] of [["CalamarisLament","ColossalSquid","Calamari%27s_Lament"],["DeepSeaDumbbell","ReaperShark","Deep_Sea_Dumbbell"],["Valediction","ReaperShark","Valediction"],["ReaperTooth","ReaperShark","Reaper_Tooth"]]){
 drop(C+key,C+npc,W+slug,"폴터가스트 처치 후 심연 하층 적 사냥 · 심연 생존 준비 필요",false,[polter]);proofs[C+key].exactConditions=["Drops: After defeating the Polterghast"];
}
for(const [key,slug] of [["CadaverousCarrion","Cadaverous_Carrion"],["FetidEmesis","Fetid_Emesis"],["InsidiousImpaler","Insidious_Impaler"],["MutatedTruffle","Mutated_Truffle"],["SepticSkewer","Septic_Skewer"],["TheOldReaper","The_Old_Reaper"],["ToxicantTwister","Toxicant_Twister"],["VitriolicViper","Vitriolic_Viper"]])bossdrop(C+key,oldDuke,C+"OldDukeBag",W+slug,"늙은 공작 선행 처치 보상 · 개별 드롭 확정 아님");
const oldRecord=JSON.parse(JSON.stringify(polterRecord));
Object.assign(oldRecord,{revision:"V135-E",source:W+"The_Old_Duke",allowed:[...new Set([...polterRecord.allowed,polter])],gateLabels:labels,
 spawn:"황산 바다에서 핏빛벌레를 미끼로 낚시(문 로드 이후 가능). 또는 폴터가스트 처치 후 황산비 3단계를 끝내 소환. 두 경로의 선행 조건은 서로 다릅니다.",
 route:"권장: 폴터가스트 이후. 문 로드 직후 낚시로 조기 도전할 수 있으나 선혈불 방어구, 심연 조건부 드롭, 폴터가스트 보상은 해당 선행 처치 전에는 제외.",
 pattern:["빠른 연속 돌진과 황산 투사체를 피하면서 다음 회피 방향을 확보하세요. 보스가 움직일 때 무리하게 추격하지 않습니다.","지친 상태에서는 방어력과 피해 감소가 사라지므로 집중 공격 기회로 활용하세요. 회복 후 재개되는 돌진에 대비해 미리 이탈합니다.","후반 돌진과 소환된 적을 구분하고 아레나 가장자리에서 방향 전환할 공간을 확보하세요."],
 arena:"황산 바다 판정이 유지되는 넓은 플랫폼과 상하 회피 공간. 독성 물과 지형 장애물을 피할 수 있도록 이동 경로를 확보하세요.",
 classTips:{melee:"공포의 검과 밴시의 갈고리를 비교하고 지친 구간에 집중 공격하세요.",ranged:"악마의 불길과 동맥 파열궁을 비교하고 연속 돌진 중 무리하게 조준하지 마세요.",magic:"운명의 계시와 무시무시한 낯짝의 명중률을 비교하고 마나를 관리하세요.",summon:"천상의 지배자와 식용 오징어의 한탄을 비교하고 회피를 우선하세요.",rogue:"병적인 협작꾼 및 심연의 고별사·덤벨을 비교하고 지친 구간에 스텔스 일격을 집중하세요."}});
for(const [j,key] of Object.entries({melee:"BloodflareHeadMelee",ranged:"BloodflareHeadRanged",magic:"BloodflareHeadMagic",summon:"BloodflareHeadSummon",rogue:"BloodflareHeadRogue"}))oldRecord.armor[j].unshift({label:"선혈불 "+({melee:"근접",ranged:"원거리",magic:"마법",summon:"소환",rogue:"로그"}[j])+" 세트 · 폴터가스트 이후",ids:[key,"BloodflareBodyArmor","BloodflareCuisses"].map(k=>C+k)});
for(const [j,keys] of Object.entries({melee:["TerrorBlade","BansheeHook"],ranged:["DaemonsFlame"],magic:["FatesReveal","GhastlyVisage"],summon:["EtherealSubjugator","CalamarisLament"],rogue:["GhoulishGouger","Valediction","DeepSeaDumbbell"]}))oldRecord.weapons[j].farm.unshift(...keys.map(k=>C+k));
hardRecords[oldDuke]=oldRecord;


/* V136-A: Devourer of Gods common progression record; detailed combat stays in pilot. */
const dog=C+"DevourerofGodsHead";labels[dog]="신들의 포식자";
bossdrop(C+"SpectralVeil",signus,C+"SignusBag",W+"Spectral_Veil","시그너스 보물 가방 · 전문가 이상");proofs[C+"SpectralVeil"].worlds=["expert","master"];
meta(C+"SpectralVeil","survival",["rogue"],"스텔스를 소모해 순간이동 및 일시 무적 · 로그 전용","standard","spectralVeil");accessoryMeta[C+"SpectralVeil"].secondaryRoles=["speed"];
recipe(C+"CosmicWorm",4420,[[C+"ArmoredShell",1],[C+"TwistingNether",1],[C+"DarkPlasma",1]],"Terraria/MythrilAnvil",W+"Cosmic_Worm","강화된 장갑·뒤틀린 황천·암흑 플라즈마 각 1 · 하드모드 모루. 다른 제작식도 있음",[moon]);
proofs[C+"CosmicWorm"].alternate={rid:4421,ingredients:[[T+"3467",40],[T+"3458",10],[T+"3456",10],[T+"3457",10],[T+"3459",10],[C+"MeldBlob",10],[C+"Necroplasm",40]]};
const dogRecord=JSON.parse(JSON.stringify(oldRecord));
Object.assign(dogRecord,{revision:"V136-A",source:W+"The_Devourer_of_Gods",allowed:[...new Set([...oldRecord.allowed,oldDuke])],gateLabels:labels,
 spawn:"전우주적 벌레 사용 · 시간 및 장소 제한 없음.",
 route:"권장: 표식 보스 3종·폴터가스트 이후. 전우주적 벌레는 표식 보스 재료 제작식 외 문 로드 이후 재료를 사용하는 대체 제작식도 있습니다. 늙은 공작은 선택 선행.",
 classTips:{melee:"몸통 접촉 위험을 고려하고 밴시의 갈고리·공포의 검과 머리/꼬리 타격 무기를 비교하세요.",ranged:"긴 몸체의 실제 명중률과 탄약을 고려해 악마의 불길·패혈성 꼬챙이 등을 비교하세요.",magic:"운명의 계시와 무시무시한 낯짝의 명중 방식 및 마나 소비를 비교하세요.",summon:"천상의 지배자·식용 오징어의 한탄과 선행 늙은 공작 보상을 비교하세요.",rogue:"병적인 협작꾼·고별사 등을 비교하고 스텔스 충전 중 돌진을 피하세요."}});
for(const [j,keys] of Object.entries({melee:["BansheeHook","TerrorBlade"],ranged:["DaemonsFlame"],magic:["GhastlyVisage","FatesReveal"],summon:["EtherealSubjugator"],rogue:["GhoulishGouger"]}))dogRecord.weapons[j].standard.unshift(...keys.map(k=>C+k));
for(const [j,keys] of Object.entries({melee:["InsidiousImpaler"],ranged:["SepticSkewer"],magic:["VitriolicViper"],summon:["MutatedTruffle"],rogue:["TheOldReaper"]}))dogRecord.weapons[j].farm.unshift(...keys.map(k=>C+k));
hardRecords[dog]=dogRecord;


/* V136-B: recursively verified specialist upgrades, shared across progression. */
recipe(T+"935",2923,[[T+"490",1],[T+"548",5],[T+"549",5],[T+"547",5]],"Terraria/TinkerersWorkbench",V+"Avenger_Emblem","직업 문장 및 기계 보스 영혼 각 5 · 땜장이 작업대",[wall,...mechs]);
meta(T+"935","offense",all,"모든 공격 피해 증가 · 직업 문장과 계열 비교","farm","emblem");
drop(C+"GrandScale",C+"GreatSandShark",W+"Grand_Scale","플랜테라 이후 거대 모래 상어 사냥 · 모래폭풍 또는 소환 아이템",false,[plantera]);
drop(C+"DepthCells",C+"ColossalSquid",W+"Depth_Cells","아나히타와 리바이어던 처치 이후 심연 대왕 오징어 사냥",true,[lev]);
proofs[C+"DepthCells"].modeAndCondition="Drops: After defeating the Leviathan and Anahita";
recipe(C+"SandSharkToothNecklace",3190,[[T+"3212",1],[T+"935",1],[C+"GrandScale",1]],"Terraria/TinkerersWorkbench",W+"Sand_Shark_Tooth_Necklace","상어 이빨 목걸이 + 복수자 문장 + 거대한 비늘 · 플랜테라 이후",[plantera]);
meta(C+"SandSharkToothNecklace","offense",all,"피해 및 방어 관통 증가 · 목걸이 계열 비교","farm","necklace");
recipe(C+"ReaperToothNecklace",3187,[[C+"SandSharkToothNecklace",1],[C+"ReaperTooth",6],[C+"DepthCells",20]],"Terraria/TinkerersWorkbench",W+"Reaper_Tooth_Necklace","모래 상어 이빨 목걸이 + 사신 이빨 6 + 심해 세포 20 · 폴터가스트·아나히타와 리바이어던 이후",[polter,lev]);
meta(C+"ReaperToothNecklace","offense",all,"피해 및 방어 관통 강화 · 방어 부담을 함께 고려","farm","necklace");accessoryMeta[C+"ReaperToothNecklace"].upgrade=true;accessoryMeta[C+"ReaperToothNecklace"].upgradeRank=3;
recipe(C+"BadgeofBravery",3130,[[T+"490",1],[C+"UelibloomBar",12]],"Terraria/MythrilAnvil",W+"Badge_of_Bravery","전사 문장 + 율리블룸 주괴 12 · 프로비던스 이후",[prov]);
meta(C+"BadgeofBravery","offense",["melee"],"근접 피해·치명타·공격 속도 보조","farm","emblem");
recipe(T+"2220",2896,[[T+"2219",1],[T+"935",1]],"Terraria/TinkerersWorkbench",V+"Celestial_Emblem","천상의 자석 + 복수자 문장 · 땜장이 작업대",[wall,...mechs]);
meta(T+"2220","offense",["magic"],"마법 피해 및 마나 별 수집 범위 증가","farm","emblem");
recipe(C+"SigilofCalamitas",3193,[[T+"2220",1],[C+"ScoriaBar",8],[C+"AshesofCalamity",15]],"Terraria/MythrilAnvil",W+"Sigil_of_Calamitas","천상의 문장 + 스코리아 주괴 8 + 칼라미타스의 재 15 · 골렘·클론 이후",[golem,clone]);
meta(C+"SigilofCalamitas","offense",["magic"],"마법 공격력 및 마나 운용 강화","farm","emblem");accessoryMeta[C+"SigilofCalamitas"].secondaryRoles=["mana"];
drop(C+"StarbusterCore",C+"StellarCulex",W+"Starbuster_Core","아스트럼 아우레우스 처치 이후 아스트랄 감염지 스텔라 큘렉스 드롭",false,[aureus]);proofs[C+"StarbusterCore"].exactConditions=["CalamityMod.DropHelper+LambdaDropRuleCondition"];
meta(C+"StarbusterCore","summon",["summon"],"미니언 슬롯 및 미니언 명중 시 추가 아스트랄 폭발","farm","battery");
recipe(C+"StarTaintedGenerator",3199,[[C+"JellyChargedBattery",1],[C+"NuclearFuelRod",1],[C+"StarbusterCore",1],[C+"LifeAlloy",3]],"Terraria/MythrilAnvil",W+"Star-Tainted_Generator","젤리 충전 배터리 + 핵연료봉 + 스타버스터 코어 + 생명 합금 3 · 모든 재료 조건 확인",[aureus,cryo,plantera,golem,desert,slime,aquatic]);
meta(C+"StarTaintedGenerator","summon",["summon"],"미니언 슬롯 증가 및 추가 타격 · 하위 배터리 효과 중첩 제한","farm","battery");accessoryMeta[C+"StarTaintedGenerator"].upgrade=true;accessoryMeta[C+"StarTaintedGenerator"].upgradeRank=3;
drop(T+"1520",N+"158",V+"Broken_Bat_Wing","하드모드 일식 흡혈귀 드롭",false,[wall,mechs[0]]);proofs[T+"1520"].prerequisites=[wall];proofs[T+"1520"].minMechs=1;
drop(C+"SolarVeil",N+"158",W+"Solar_Veil","칼라미타스 클론 이후 일식 흡혈귀 드롭",false,[clone]);proofs[C+"SolarVeil"].exactConditions=["Drops: After defeating Calamitas Clone"];
recipe(C+"VampiricTalisman",3217,[[C+"RaidersTalisman",1],[C+"RottenDogtooth",1],[C+"SolarVeil",10],[T+"1520",1]],"Terraria/MythrilAnvil",W+"Vampiric_Talisman","도굴꾼의 탈리스만 + 부패한 송곳니 + 태양의 장막 10 + 부러진 박쥐 날개 · 일식 및 클론 이후",[clone,plantera]);
meta(C+"VampiricTalisman","offense",["rogue"],"로그 치명타 생명력 흡수 및 스텔스 일격 이후 치명타 보조","farm","vampiric");accessoryMeta[C+"VampiricTalisman"].secondaryRoles=["survival"];
dogRecord.revision="V136-B1";


/* V136-C: remaining specialist chains. */
drop(T+"1845",N+"325",V+"Necromantic_Scroll","플랜테라 이후 호박 달 이벤트 탄식하는 나무 드롭 · 웨이브별 확률",false,[plantera]);proofs[T+"1845"].exactConditions=["Drop rate varies by Wave"];
natural(T+"1167",V+"Hercules_Beetle","플랜테라 이후 정글에서 주술사에게 구매");proofs[T+"1167"].prerequisites=[bee,plantera];
recipe(T+"1864",2892,[[T+"1845",1],[T+"1167",1]],"Terraria/TinkerersWorkbench",V+"Papyrus_Scarab","강령술 두루마리 + 헤라클레스 장수풍뎅이",[plantera,bee]);
natural(T+"369",V+"Hallowed_Seeds","하드모드 드라이어드 구매");proofs[T+"369"].prerequisites=[wall];
recipe(T+"422",176,[[T+"126",10],[T+"501",2],[T+"369",1]],null,V+"Holy_Water","물병 10 + 픽시 가루 2 + 신성한 씨앗 1 → 신성한 물 10",[wall],10);
drop(C+"EssenceofSunlight",N+"87",W+"Essence_of_Sunlight","하드모드 하늘 와이번 사냥",true,[wall]);
recipe(C+"StatisBlessing",3200,[[T+"1864",1],[T+"1158",1],[T+"2998",1],[T+"422",30],[C+"EssenceofSunlight",5]],"Terraria/MythrilAnvil",W+"Statis%27_Blessing","파피루스 스카라브 + 피그미 목걸이 + 소환사 문장 + 신성한 물 30 + 햇빛의 정수 5",[plantera,bee]);proofs[C+"StatisBlessing"].minMechs=1;
recipe(C+"StatisCurse",3201,[[C+"StatisBlessing",1],[C+"TheFirstShadowflame",1],[T+"3459",6]],"Terraria/LunarCraftingStation",W+"Statis%27_Curse","스태티스의 축복 + 최초의 그림자불꽃 + 소용돌이 아닌 스타더스트 파편 6 · 고대의 머니퓰레이터",[cult,N+"493"]);
recipe(C+"SilencingSheath",3194,[[T+"57",8],[T+"225",10],[T+"86",3]],"Terraria/TinkerersWorkbench",W+"Silencing_Sheath","데모나이트/크림테인 주괴 8 + 비단 10 + 그림자 비늘/조직 샘플 3");proofs[C+"SilencingSheath"].groups=[31,38];proofs[C+"SilencingSheath"].groupAlternatives={31:[T+"1257"],38:[T+"1329"]};
recipe(C+"DarkMatterSheath",3141,[[C+"SilencingSheath",1],[C+"RuinMedallion",1],[C+"MeldBlob",14]],"Terraria/LunarCraftingStation",W+"Dark_Matter_Sheath","침묵의 칼집 + 파멸의 메달 + 멜드 덩어리 14 · 고대의 머니퓰레이터",[cult]);
recipe(T+"936",2890,[[T+"897",1],[T+"935",1]],"Terraria/TinkerersWorkbench",V+"Mechanical_Glove","파워 글러브 + 복수자 문장",[wall,...mechs]);
recipe(T+"1343",2891,[[T+"1322",1],[T+"936",1],[C+"ScoriaBar",8]],"Terraria/TinkerersWorkbench",W+"Vanilla_item_recipes","마그마 스톤 + 기계 장갑 + 스코리아 주괴 8 · 골렘 이후",[golem]);
drop(T+"1300",N+"291",V+"Rifle_Scope","플랜테라 이후 던전 스켈레톤 저격수 드롭",true,[plantera]);
drop(T+"3015",N+"473",V+"Putrid_Scent","하드모드 오염지대 미믹 드롭",false,[wall]);proofs[T+"3015"].conversion={rid:3060,material:T+"3016",station:"Terraria/TinkerersWorkbench",conditions:["In a Graveyard biome"],source:W+"Vanilla_item_recipes"};
recipe(T+"4005",3110,[[T+"1300",1],[T+"3015",1]],"Terraria/TinkerersWorkbench",W+"Vanilla_item_recipes","라이플 스코프 + 부패한 향기 · 플랜테라 이후",[plantera]);
for(const [id,role,js,note,family,rank] of [
 [T+"1845","summon",["summon"],"미니언 슬롯 및 소환 피해 보조","statis",1],
 [T+"1167","offense",["summon"],"소환 피해 및 넉백 보조","statis",1],
 [T+"1864","summon",["summon"],"미니언 슬롯 및 소환 피해·넉백 보조","statis",2],
 [C+"StatisBlessing","summon",["summon"],"미니언 슬롯 및 소환 피해·넉백 보조","statis",3],
 [C+"StatisCurse","summon",["summon"],"미니언 슬롯 및 소환 피해 보조 · 그림자불꽃 부여와 면역 · 하위 효과 중첩 제한","statis",4],
 [C+"SilencingSheath","offense",["rogue"],"최대 스텔스 및 스텔스 재생 보조 · 로그 방어구 필요","stealthSheath",1],
 [C+"DarkMatterSheath","offense",["rogue"],"스텔스 최대치·재생 및 스텔스 일격 운용 보조 · 로그 방어구 필요","stealthSheath",2],
 [T+"936","offense",["melee"],"근접 공격력·공격 속도·넉백 보조","glove",4],
 [T+"1343","offense",["melee"],"근접 공격력·공격 속도 및 화염 효과 보조","glove",5],
 [T+"3015","offense",["melee","ranged","magic","rogue"],"공격 보조 및 적 어그로 감소","scope",1],
 [T+"4005","offense",["ranged"],"원거리 피해 증가 및 총기 조준 보조 · 적 어그로 감소","scope",2]
]){meta(id,role,js,note,"farm",family);accessoryMeta[id].upgrade=rank>1;accessoryMeta[id].upgradeRank=rank;}
dogRecord.revision="V136-C";


/* V137-A: Yharon first-clear gear; Cosmic Anvil dependency. */
const yharon=C+"Yharon",cosmicStation="CalamityMod/CalamityMod/CosmicAnvil";labels[yharon]="환생한 드래곤, 야론";
for(const [k,slug] of [["CosmiliteBar","Cosmilite_Bar"],["MawOfInfinity","Maw_of_Infinity"],["ThreadOfEradication","Thread_of_Eradication"],["HyperdeathRiftScepter","Hyperdeath_Rift_Scepter"],["VoidEaterMarionette","Void_Eater_Marionette"],["DimensionTearingDisk","Dimension-Tearing_Disk"],["TheObliterator","The_Obliterator"],["CosmicDischarge","Cosmic_Discharge"]])bossdrop(C+k,dog,C+"DevourerofGodsBag",W+slug,"신들의 포식자 선행 처치 보상 · 개별 무기 드롭 확정 아님");
bossdrop(C+"NebulousCore",dog,C+"DevourerofGodsBag",W+"Nebulous_Core","신들의 포식자 보물 가방 · 전문가 이상");proofs[C+"NebulousCore"].worlds=["expert","master"];
meta(C+"NebulousCore","survival",all,"치명적인 피해에서 부활 및 공격 보조 · 재사용 대기시간 존재","standard","revive");accessoryMeta[C+"NebulousCore"].secondaryRoles=["offense"];
for(const [k,n,slug,note] of [["NightmareFuel",325,"Nightmare_Fuel","호박 달 탄식하는 나무"],["EndothermicEnergy",345,"Endothermic_Energy","서리 달 얼음 여왕"],["DarksunFragment",158,"Darksun_Fragment","일식 흡혈귀"]]){drop(C+k,N+n,W+slug,"신들의 포식자 이후 "+note+" 파밍",false,[dog]);proofs[C+k].exactConditions=["Drops: After defeating the Devourer of Gods"];}
recipe(C+"AscendantSpiritEssence",3531,[[C+"Necroplasm",2],[C+"NightmareFuel",5],[C+"EndothermicEnergy",5],[C+"DarksunFragment",2]],"Terraria/MythrilAnvil",W+"Ascendant_Spirit_Essence","네크로플라즘 2 + 악몽 연료 5 + 흡열 에너지 5 + 암흑태양 파편 2",[dog]);
recipe(T+"525",2414,[[T+"382",10]],"Terraria/Anvils",V+"Mythril_Anvil","미스릴 주괴 10 · 하드모드 모루 경로",[wall]);
recipe(T+"1220",2428,[[T+"1191",10]],"Terraria/Anvils",V+"Mythril_Anvil","오리칼쿰 주괴 10 · 하드모드 모루 경로",[wall]);
natural(C+"ExodiumCluster",W+"Exodium_Cluster","문 로드 이후 우주 소행성 채굴 · 루나 계열 곡괭이 확보");proofs[C+"ExodiumCluster"].prerequisites=[moon];proofs[C+"ExodiumCluster"].requiresAny=[T+"3549"];
natural(C+"PlantyMush",W+"Planty_Mush","심연 2층 채굴 · 생존 장비 확보");
recipe(C+"CosmicAnvilItem",3652,[[T+"525",1],[C+"CosmiliteBar",10],[T+"3467",10],[C+"ExodiumCluster",20]],"Terraria/LunarCraftingStation",W+"Cosmic_Anvil","하드모드 모루 + 코스밀라이트 주괴 10 + 루미나이트 주괴 10 + 엑소디움 20 · 고대의 머니퓰레이터",[dog,cult]);proofs[C+"CosmicAnvilItem"].groups=[57];proofs[C+"CosmicAnvilItem"].groupAlternatives={57:[T+"1220"]};
for(const [k,r,b,e] of [["GodSlayerHeadMelee",3310,10,2],["GodSlayerHeadRanged",3311,10,2],["GodSlayerHeadRogue",3312,10,2],["GodSlayerChestplate",3313,20,4],["GodSlayerLeggings",3314,15,3]]){recipe(C+k,r,[[C+"CosmiliteBar",b],[C+"AscendantSpiritEssence",e]],cosmicStation,W+"God_Slayer_armor","코스밀라이트 "+b+" + 고대 영혼의 정수 "+e+" · 전우주의 모루",[dog]);proofs[C+k].requiresAny=[C+"CosmicAnvilItem"];}
for(const [k,r,m,f,e] of [["SilvaHeadMagic",3348,30,8,2],["SilvaHeadSummon",3349,30,8,2],["SilvaArmor",3350,90,12,4],["SilvaLeggings",3351,60,10,3]]){recipe(C+k,r,[[C+"PlantyMush",m],[C+"EffulgentFeather",f],[C+"AscendantSpiritEssence",e]],cosmicStation,W+"Silva_armor","심연 식물 "+m+" + 빛나는 깃털 "+f+" + 고대 영혼의 정수 "+e+" · 전우주의 모루",[dog,folly]);proofs[C+k].requiresAny=[C+"CosmicAnvilItem"];}
recipe(C+"SilvaWings",3228,[[T+"575",20],[C+"PlantyMush",45],[C+"EffulgentFeather",10],[C+"AscendantSpiritEssence",3]],cosmicStation,W+"Silva_Wings","비행의 영혼 20 + 심연 식물 45 + 깃털 10 + 고대 영혼의 정수 3",[dog,folly]);proofs[C+"SilvaWings"].requiresAny=[C+"CosmicAnvilItem"];
meta(C+"SilvaWings","flight",all,"비행 및 이동 보조 · 실바 방어구와 비교","farm","wings");
recipe(C+"DarkSunRing",3142,[[C+"UelibloomBar",10],[C+"DarksunFragment",20]],cosmicStation,W+"Dark_Sun_Ring","율리블룸 주괴 10 + 암흑태양 파편 20 · 일식 파밍",[dog,prov]);proofs[C+"DarkSunRing"].requiresAny=[C+"CosmicAnvilItem"];
meta(C+"DarkSunRing","survival",all,"넉백 면역 및 방어 보조","farm","darkSunRing");
recipe(C+"YharonEgg",4439,[[C+"LifeAlloy",10],[C+"EffulgentFeather",15]],"Terraria/MythrilAnvil",W+"Blessed_Phoenix_Egg","생명 합금 10 + 빛나는 깃털 15 · 드래곤폴리 이후 경로",[folly]);
bossdrop(C+"YharonSoulFragment",yharon,C+"YharonBag",W+"Yharon_Soul_Fragment","야론 선행 처치 보상");
bossdrop(C+"WingsofRebirth",yharon,C+"YharonBag",W+"Wings_of_Rebirth","야론 선행 처치 보상");
bossdrop(C+"YharimsGift",yharon,C+"YharonBag",W+"Yharim%27s_Gift","야론 보물 가방 · 전문가 이상");proofs[C+"YharimsGift"].worlds=["expert","master"];
const yRecord=JSON.parse(JSON.stringify(dogRecord));Object.assign(yRecord,{revision:"V137-A",source:W+"Yharon",allowed:[...new Set([...dogRecord.allowed,dog])],gateLabels:labels,spawn:"정글에서 축복받은 불사조의 알 사용 · 생명 합금 10 + 드래곤폴리 깃털 15.",route:"신들의 포식자 이후 권장. 드래곤폴리 이후 조기 도전 가능. 전우주의 모루와 신살자·실바 세트는 포식자 이후에만 추천.",pattern:["돌진과 불꽃 투사체의 이동 방향을 확인하고 다음 돌진 경로를 피하세요.","화염 회오리의 위치와 이동 가능한 공간을 확인하고 아레나 경계의 불꽃에 접근하지 않습니다.","체력 55%에서 두 번째 페이즈로 전환. 가속과 순간이동에 대비해 방향 전환 여유를 확보하세요."],arena:"정글에서 소환하고 양쪽 경계 화염을 고려한 넓은 상하 회피 공간을 확보하세요. 경계 밖으로 벗어나지 않도록 합니다.",revenge:"돌진 속도 및 패턴 변화에 대응해 공격보다 회피를 우선합니다.",death:"연속 돌진의 전조와 순간이동을 확인하고 공격 시간을 짧게 분리하세요.",classTips:{melee:"무한의 아가리 등 원거리 투사체를 활용하고 접촉을 피하세요.",ranged:"말살의 타래의 명중과 탄약 관리, 이동 중 공격을 비교하세요.",magic:"초사멸 균열 홀의 명중 및 마나 사용량을 비교하세요.",summon:"공허 포식자의 마리오네트 등 추적 소환수로 회피 중심 운영을 비교하세요.",rogue:"차원 절단 원반을 활용하며 스텔스 충전과 회피를 병행하세요."}});
for(const [j,k] of Object.entries({melee:"MawOfInfinity",ranged:"ThreadOfEradication",magic:"HyperdeathRiftScepter",summon:"VoidEaterMarionette",rogue:"DimensionTearingDisk"}))for(const tier of ["standard","farm"])yRecord.weapons[j][tier].unshift(C+k);
for(const [j,k] of Object.entries({melee:"GodSlayerHeadMelee",ranged:"GodSlayerHeadRanged",rogue:"GodSlayerHeadRogue",magic:"SilvaHeadMagic",summon:"SilvaHeadSummon"})){const god=k.startsWith("God");yRecord.armor[j].unshift({label:god?"신살자 세트 · 포식자 이후":"실바 세트 · 포식자 이후",ids:[C+k,C+(god?"GodSlayerChestplate":"SilvaArmor"),C+(god?"GodSlayerLeggings":"SilvaLeggings")]});}
hardRecords[yharon]=yRecord;

/* V138-A: two final encounters; verified Yharon drops and existing pre-Yharon alternatives. */
const exo=C+"AresBody",scal=C+"SupremeCalamitas";
labels[exo]="엑소 메카";labels[scal]="최고위 마녀, 칼라미타스";
const yDrops={melee:[["TheBurningSky","The_Burning_Sky"],["DragonRage","Dragon_Rage"]],ranged:[["ChickenCannon","Chicken_Cannon"],["DragonsBreath","Dragon%27s_Breath"]],magic:[["PhoenixFlameBarrage","Phoenix_Flame_Barrage"]],summon:[["YharonsKindleStaff","Yharon%27s_Kindle_Staff"]],rogue:[["TheFinalDawn","The_Final_Dawn"],["Wrathwing","Wrathwing"]]};
for(const pairs of Object.values(yDrops))for(const [k,slug] of pairs)bossdrop(C+k,yharon,C+"YharonBag",W+slug,"야론 처치 보상 · 개별 무기 드롭 확정 아님");
bossdrop(C+"YharimsCrystal",yharon,C+"YharonBag",W+"Yharim%27s_Crystal","야론의 별도 희귀 마법 무기 드롭 · 반복 파밍 후보");
meta(C+"WingsofRebirth","flight",all,"높은 비행 시간과 가속 · 다른 날개와 교체","standard","wings");
meta(C+"YharimsGift","survival",all,"넉백 면역 및 공격·생존 보조 · 전문가 이상","standard","yharimsGift");
accessoryMeta[C+"YharimsGift"].secondaryRoles=["offense"];
function finalRecord(id,other,details){
 const r=JSON.parse(JSON.stringify(yRecord));
 Object.assign(r,{revision:"V138-A",allowed:[...new Set([...yRecord.allowed,yharon,other])].filter(k=>k!==id),gateLabels:labels,...details});
 for(const [j,pairs] of Object.entries(yDrops)){
  r.weapons[j].standard.unshift(C+pairs[0][0]);
  r.weapons[j].farm.unshift(...pairs.map(([k])=>C+k));
 }
 r.weapons.magic.farm.unshift(C+"YharimsCrystal");
 hardRecords[id]=r;
}
finalRecord(exo,scal,{source:W+"Exo_Mechs",spawn:"해독 컴퓨터와 오릭 양자 냉각 셀까지 설치한 코드브레이커로 드레이돈에게 연락합니다. 야론 처치 이후 권장.",route:"야론 이후 최종 보스. 칼라미타스와 공략 순서는 선택 가능. 상대 최종 보스 보상 및 오릭 제작 장비는 별도 경로 검증 전 추천하지 않습니다.",pattern:["선택한 기체에 따라 전투가 시작됩니다. 여러 기체가 등장할 때 각각의 공격을 함께 살피세요.","아레스의 무장별 공격과 아르테미스·아폴로의 이동 경로를 확인하세요.","타나토스의 몸체를 무조건 따라가지 말고 공격 가능 상태와 회피 공간을 확인하세요."],arena:"넓은 수평·수직 이동 공간을 확보하고 비행 및 방향 전환을 연습하세요.",revenge:"여러 기체의 공격이 겹치는 상황을 우선 대비하세요.",death:"회피 경로를 미리 확보하고 공격에 오래 고정되지 않도록 합니다.",classTips:{melee:"기체별 사거리와 관통 공격의 효용을 비교하세요.",ranged:"빠른 표적에 대한 명중과 탄약 소모를 비교하세요.",magic:"이동 중 명중률과 마나 유지력을 비교하세요.",summon:"추적형 소환수와 회피 위주 운용을 비교하세요.",rogue:"스텔스 일격과 연속 공격을 기체별로 비교하세요."}});
finalRecord(scal,exo,{source:W+"Supreme_Calamitas",spawn:"저주받은 제단에서 칼라미타스의 재 또는 의식용 항아리로 소환합니다.",route:"야론 이후 최종 보스. 엑소 메카 선행 처치는 필수 아님. 상대 최종 보스 보상 및 오릭 제작 장비는 별도 경로 검증 전 추천하지 않습니다.",pattern:["제한된 전투 공간에서 탄막 사이의 안전한 이동 경로를 확보하세요.","소환되는 적과 브림스톤 심장 등 전투 단계별 목표를 확인하세요.","탄막 집중 구간에는 공격보다 회피와 위치 조정을 우선하세요."],arena:"제단을 중심으로 생성되는 전투 공간을 고려해 장애물을 정리하고 회피 공간을 확보하세요.",revenge:"탄막이 겹치는 구간에서 작은 이동과 방향 전환을 연습하세요.",death:"공격 기회와 회피 구간을 분리하고 무리한 접근을 피하세요.",classTips:{melee:"제한된 공간에서 안전하게 명중할 수 있는 무기를 비교하세요.",ranged:"이동 중 명중과 탄약 공급을 확인하세요.",magic:"탄막 회피 중 마나와 공격 유지력을 비교하세요.",summon:"소환수의 표적 선택을 확인하며 회피를 우선하세요.",rogue:"안전한 공격 기회에 스텔스 일격을 비교하세요."}});

/* V138-B: Auric Tesla armor with exact recipes and mining tool/forge dependency. */
natural(T+"221",V+"Hellforge","지하세계 지옥 용광로 회수");
recipe(T+"524",2442,[[T+"366",30],[T+"221",1]],"Terraria/MythrilAnvil",V+"Hardmode_Forges","아다만타이트 광석 30 + 지옥 용광로",[wall]);proofs[T+"524"].minMechs=2;
recipe(T+"1221",2456,[[T+"1106",30],[T+"221",1]],"Terraria/MythrilAnvil",V+"Hardmode_Forges","티타늄 광석 30 + 지옥 용광로",[wall]);proofs[T+"1221"].minMechs=2;
drop(T+"323",N+"69",V+"Antlion_Mandible","사막 개미귀신 드롭");
recipe(T+"934",3098,[[T+"225",10],[T+"323",2],[C+"PearlShard",5]],L,W+"Vanilla_item_recipes","비단 10 + 아래턱 칼날 2 + 진주 조각 5 · 베틀에서 비행 양탄자 제작",[desert]);
recipe(C+"BlossomPickaxe",4449,[[C+"UelibloomBar",18]],"Terraria/MythrilAnvil",W+"Blossom_Pickaxe","율리블룸 주괴 18 · 오릭 광석 채굴용",[prov]);proofs[C+"BlossomPickaxe"].requiresAny=[T+"525",T+"1220"];
natural(C+"AuricOre",W+"Auric_Ore","야론 처치 후 동굴층에 생성 · 꽃 곡괭이 이상으로 채굴");proofs[C+"AuricOre"].prerequisites=[yharon];proofs[C+"AuricOre"].requiresAny=[C+"BlossomPickaxe"];
recipe(C+"AuricBar",3533,[[C+"AuricOre",50],[C+"YharonSoulFragment",1]],"Terraria/AdamantiteForge",W+"Auric_Bar","오릭 광석 50 + 야론 영혼 조각 1 → 오릭 주괴 5 · 하드모드 용광로",[yharon],5);proofs[C+"AuricBar"].requiresAny=[T+"524",T+"1221"];
const auricHeads=[["melee","Melee","GodSlayerHeadMelee",3265],["ranged","Ranged","GodSlayerHeadRanged",3266],["magic","Magic","SilvaHeadMagic",3267],["summon","Summon","SilvaHeadSummon",3268],["rogue","Rogue","GodSlayerHeadRogue",3269]];
function auricArmor(k,rid,ingredients,note,alt=null){recipe(C+k,rid,ingredients,cosmicStation,W+"Auric_Tesla_armor",note,[yharon]);proofs[C+k].requiresAny=[C+"CosmicAnvilItem"];if(alt)proofs[C+k].alternate=alt;}
for(const [j,suffix,head,rid] of auricHeads)auricArmor("AuricTeslaHead"+suffix,rid,[[C+head,1],[C+"BloodflareHead"+suffix,1],[C+"TarragonHead"+suffix,1],[C+"AuricBar",10]],"직업별 신살자 또는 실바 투구 + 선혈불·타라곤 투구 + 오릭 주괴 10");
const chestTail=[[C+"BloodflareBodyArmor",1],[C+"TarragonBreastplate",1],[C+"AuricBar",20]],legTail=[[C+"BloodflareCuisses",1],[C+"TarragonLeggings",1],[T+"934",1],[C+"AuricBar",15]];
auricArmor("AuricTeslaBodyArmor",3270,[[C+"GodSlayerChestplate",1],...chestTail],"신살자 또는 실바 몸통 + 선혈불·타라곤 몸통 + 오릭 주괴 20",{rid:3271,ingredients:[[C+"SilvaArmor",1],...chestTail]});
auricArmor("AuricTeslaCuisses",3272,[[C+"GodSlayerLeggings",1],...legTail],"신살자 또는 실바 하의 + 선혈불·타라곤 하의 + 비행 양탄자 + 오릭 주괴 15",{rid:3273,ingredients:[[C+"SilvaLeggings",1],...legTail]});
for(const id of [exo,scal]){const r=hardRecords[id];r.revision="V138-B";r.route=r.route.replace("상대 최종 보스 보상 및 오릭 제작 장비는 별도 경로 검증 전 추천하지 않습니다.","야론 이후 오릭 테슬라 세트 추가. 상대 최종 보스 보상은 별도 검증 전 추천하지 않습니다.");for(const [j,suffix] of auricHeads)r.armor[j].unshift({label:"오릭 테슬라 세트 · 야론 이후 · 오릭 주괴 총 45",ids:[C+"AuricTeslaHead"+suffix,C+"AuricTeslaBodyArmor",C+"AuricTeslaCuisses"]});}

/* V138-C: verified Auric weapons, one or more for each class, and Rampart of Deities. */
drop(T+"1570",N+"477",V+"Broken_Hero_Sword","일식 모스론 사냥 · 기계 보스 3종 및 플랜테라 이후",true,[wall,plantera]);proofs[T+"1570"].modeAndCondition="Terraria.GameContent.ItemDropRules.Conditions+DownedAllMechBosses";proofs[T+"1570"].minMechs=3;
bossdrop(C+"BlossomFlux",plantera,T+"3328",W+"Blossom_Flux","플랜테라 희귀 드롭 · 확정 획득 아님");
drop(T+"1445",N+"285",V+"Inferno_Fork","플랜테라 이후 던전 디아볼리스트 드롭",true,[plantera]);
recipe(C+"VenusianTrident",4597,[[T+"1445",1],[C+"RuinousSoul",2],[C+"TwistingNether",1]],"Terraria/MythrilAnvil",W+"Venusian_Trident","지옥불 포크 + 파멸의 영혼 2 + 뒤틀린 황천 1",[plantera,polter,signus]);
drop(T+"2749",N+"395",V+"Xeno_Staff","골렘 이후 화성의 광기 이벤트의 화성인 우주선 드롭",false,[golem]);
drop(C+"Lumenyl",C+"LuminousCorvina",W+"Lumenyl","아나히타·레비아탄 이후 심연 빛나는 코르비나 드롭",false,[lev]);proofs[C+"Lumenyl"].exactConditions=["Drops: After defeating the Leviathan and Anahita"];
recipe(C+"ProfanedPartisan",4880,[[C+"SpearofPaleolith",1],[C+"UnholyEssence",25]],"Terraria/MythrilAnvil",W+"Profaned_Partisan","구석기 창 + 불경한 정수 25",[moon]);
recipe(C+"Vega",4910,[[C+"ProfanedPartisan",1],[C+"Lumenyl",8],[C+"RuinousSoul",4],[C+"ExodiumCluster",20]],"Terraria/MythrilAnvil",W+"Vega","불경한 파르티잔 + 루메닐 8 + 파멸의 영혼 4 + 엑소디움 20",[lev,polter]);
const auricWeapons=[
 ["melee","Ataraxia",4611,[[T+"1570",1],[C+"AuricBar",5],[C+"CosmiliteBar",8],[C+"AscendantSpiritEssence",2]],"Ataraxia","부러진 영웅의 검 + 오릭 주괴 5 + 코스밀라이트 8 + 고대 영혼 정수 2"],
 ["melee","TheOracle",4702,[[C+"BurningRevelation",1],[C+"TheObliterator",1],[C+"AuricBar",5]],"The_Oracle","불타는 계시 + 포식자 드롭 The Obliterator + 오릭 주괴 5"],
 ["ranged","Drataliornus",4749,[[C+"BlossomFlux",1],[C+"AuricBar",5],[C+"YharonSoulFragment",4],[C+"EffulgentFeather",12]],"Drataliornus","플랜테라 드롭 Blossom Flux + 오릭 주괴 5 + 야론 영혼 조각 4 + 깃털 12"],
 ["magic","HeliumFlash",4542,[[C+"VenusianTrident",1],[C+"ForbiddenSun",1],[C+"AuricBar",5],[T+"3458",10],[T+"3457",5]],"Helium_Flash","금성 삼지창 + 금지된 태양 + 오릭 주괴 5 + 태양 파편 10 + 성운 파편 5"],
 ["summon","MidnightSunBeacon",4939,[[T+"2749",1],[C+"AuricBar",5],[C+"DarksunFragment",15]],"Midnight_Sun_Beacon","제노 지팡이 + 오릭 주괴 5 + 암흑태양 파편 15"],
 ["rogue","EclipsesFall",4844,[[C+"Vega",1],[C+"AuricBar",5],[C+"DarksunFragment",15]],"Eclipse%27s_Fall","베가 + 오릭 주괴 5 + 암흑태양 파편 15"]
];
for(const [j,k,rid,ingredients,slug,note] of auricWeapons){recipe(C+k,rid,ingredients,cosmicStation,W+slug,note,[yharon]);proofs[C+k].requiresAny=[C+"CosmicAnvilItem"];for(const id of [exo,scal])hardRecords[id].weapons[j].farm.unshift(C+k);}
drop(T+"938",N+"290",V+"Paladin%27s_Shield","플랜테라 이후 던전 팔라딘 드롭",true,[plantera]);
drop(T+"1253",N+"154",V+"Frozen_Turtle_Shell","하드모드 지하 설원 얼음 거북이 드롭",false,[wall]);
natural(T+"1290",V+"Panic_Necklace","진홍지대 심장 또는 진홍지대 낚시 상자 탐색 · 이 경로는 진홍지대 필요");
recipe(T+"3997",2830,[[T+"938",1],[T+"1253",1]],"Terraria/TinkerersWorkbench",V+"Frozen_Shield","팔라딘의 방패 + 얼어붙은 거북이 등껍질",[plantera]);
recipe(T+"1578",2903,[[T+"1132",1],[T+"1290",1]],"Terraria/TinkerersWorkbench",V+"Sweetheart_Necklace","허니콤 + 공황 목걸이",[bee]);
recipe(C+"DeificAmulet",3145,[[T+"862",1],[T+"1578",1],[C+"AstralBar",10]],"Terraria/TinkerersWorkbench",W+"Deific_Amulet","별의 장막 + 스위트하트 목걸이 + 아스트랄 주괴 10 · 진홍지대 경로",[deus]);
recipe(C+"RampartofDeities",3186,[[T+"3997",1],[C+"DeificAmulet",1],[C+"AuricBar",5],[C+"AscendantSpiritEssence",4]],cosmicStation,W+"Rampart_of_Deities","얼어붙은 방패 + 신성한 아뮬렛 + 오릭 주괴 5 + 고대 영혼 정수 4",[yharon]);proofs[C+"RampartofDeities"].requiresAny=[C+"CosmicAnvilItem"];
meta(C+"RampartofDeities","survival",all,"넉백 면역 및 피격 후 생존 보조 · 검증된 진홍지대 제작 경로","farm","shield");accessoryMeta[C+"RampartofDeities"].upgrade=true;accessoryMeta[C+"RampartofDeities"].upgradeRank=3;
for(const id of [exo,scal])hardRecords[id].revision="V138-C";

/* V138-D: movement accessory chain; default wing-enabled recommendations. */
natural(T+"987",V+"Blizzard_in_a_Bottle","지하 설원 얼음 상자 또는 설원 낚시 크레이트 · 확률 획득");
natural(T+"857",V+"Sandstorm_in_a_Bottle","피라미드 상자 또는 오아시스 낚시 크레이트 · 확률 획득");
recipe(T+"1163",2846,[[T+"987",1],[T+"159",1]],"Terraria/TinkerersWorkbench",V+"Blizzard_in_a_Balloon","병 속의 눈보라 + 빛나는 붉은 풍선");
recipe(T+"983",2847,[[T+"857",1],[T+"159",1]],"Terraria/TinkerersWorkbench",V+"Sandstorm_in_a_Balloon","병 속의 모래폭풍 + 빛나는 붉은 풍선");
recipe(T+"1164",2856,[[T+"399",1],[T+"1163",1],[T+"983",1]],"Terraria/TinkerersWorkbench",V+"Bundle_of_Balloons","구름·눈보라·모래폭풍 풍선 각 1 · 붉은 풍선 총 3개 별도 확보");
recipe(T+"5331",2857,[[T+"1164",1],[T+"158",1]],"Terraria/TinkerersWorkbench",V+"Bundle_of_Horseshoe_Balloons","풍선 묶음 + 행운의 말굽");
natural(T+"748",V+"Jetpack","기계 보스 1종 처치 후 스팀펑커 입주 · 삭~차오르는 상현 전후 구매(40골드, 해당 달 위상 확인)");proofs[T+"748"].prerequisites=[wall];proofs[T+"748"].minMechs=1;
// V139-C: actual live recipe 3124, not stale recipe 3225.
natural(T+"863",V+"Water_Walking_Boots","물 상자 또는 바다·해변가 낚시 크레이트에서 확률 획득");
natural(T+"906",V+"Lava_Charm","용암 부근 지하 상자 또는 흑요석·지옥석 낚시 크레이트에서 확률 획득");
drop(T+"1323",N+"24",V+"Obsidian_Rose","지하세계 파이어 임프 드롭 · 도감 5%");
recipe(T+"907",2879,[[T+"863",1],[T+"193",1]],"Terraria/TinkerersWorkbench",V+"Obsidian_Water_Walking_Boots","물 위를 걷는 부츠 + 흑요석 두개골");
recipe(T+"908",2880,[[T+"907",1],[T+"906",1],[T+"1323",1]],"Terraria/TinkerersWorkbench",V+"Lava_Waders","흑요석 물 위를 걷는 부츠 + 용암 부적 + 흑요석 장미");
recipe(T+"5000",2871,[[T+"1862",1],[T+"908",1]],"Terraria/TinkerersWorkbench",V+"Terraspark_Boots","서리불꽃 부츠 + 용암 장화");
recipe(C+"HarpyRing",3162,[[C+"AerialiteBar",5],[T+"320",5]],A,W+"Harpy_Ring","에어리얼라이트 주괴 5 + 깃털 5");
recipe(C+"AngelTreads",3124,[[T+"5000",1],[C+"HarpyRing",1],[C+"EssenceofSunlight",5],[T+"547",1],[T+"548",1],[T+"549",1]],"Terraria/MythrilAnvil",W+"Angel_Treads","테라스파크 부츠 + 하피 반지 + 햇빛의 정수 5 + 기계 보스 영혼 각 1",[wall,...mechs]);proofs[C+"AngelTreads"].requiresAny=[T+"525",T+"1220"];
recipe(C+"MoonWalkers",3226,[[C+"AngelTreads",1],[T+"575",20],[T+"3467",10]],"Terraria/LunarCraftingStation",W+"Moon_Walkers","엔젤 트레드 + 비행의 영혼 20 + 루미나이트 주괴 10",[moon,cult]);proofs[C+"MoonWalkers"].requiresAny=[T+"3549"];
recipe(C+"VoidStriders",3233,[[C+"MoonWalkers",1],[C+"ArmoredShell",3],[C+"TwistingNether",3],[C+"DarkPlasma",3]],"Terraria/LunarCraftingStation",W+"Void_Striders","문 워커 + 강화된 장갑·뒤틀린 황천·암흑 플라즈마 각 3",[moon,cult,weaver,signus,voidBoss]);proofs[C+"VoidStriders"].requiresAny=[T+"3549"];
recipe(C+"SeraphTracers",3227,[[C+"VoidStriders",1],[C+"AuricBar",5],[C+"AscendantSpiritEssence",3]],cosmicStation,W+"Seraph_Tracers","보이드 스트라이더 + 오릭 주괴 5 + 고대 영혼 정수 3",[yharon]);proofs[C+"SeraphTracers"].requiresAny=[C+"CosmicAnvilItem"];
for(const [id,role,family,rank,note] of [
 [T+"1164","vertical","jump",2,"세 종류 추가 점프 · 붉은 풍선 3개 필요"],
 [T+"5331","vertical","jump",3,"추가 점프와 낙하 피해 면역"],
 [C+"AngelTreads","speed","boots",3,"달리기와 비행 보조 · 일반 날개와 병용 가능"],
 [C+"MoonWalkers","flight","wings",4,"날개와 달리기 통합 · Shift+우클릭으로 날개 끄기 가능(추천은 날개 켠 상태)"],
 [C+"VoidStriders","flight","wings",5,"날개와 달리기 통합 · Shift+우클릭으로 날개 끄기 가능(추천은 날개 켠 상태)"],
 [C+"SeraphTracers","flight","wings",6,"날개와 달리기 통합 · Shift+우클릭으로 날개 끄기 가능(추천은 날개 켠 상태)"]
]){meta(id,role,all,note,"farm",family);accessoryMeta[id].upgrade=true;accessoryMeta[id].upgradeRank=rank;if(role==="flight")accessoryMeta[id].secondaryRoles=["speed"];if(id===C+"AngelTreads")accessoryMeta[id].secondaryRoles=["vertical"];}
// V139-A: quarantine movement upgrades whose recipe differs from the live catalog.
// V139-C: verified actual live Angel Treads recipe restored; prerequisite chains retained.
meta(T+"5000","speed",all,"수평 이동과 용암·액체 이동 보조 · 상위 부츠 제작 재료","farm","boots");accessoryMeta[T+"5000"].upgrade=true;accessoryMeta[T+"5000"].upgradeRank=3;
meta(C+"HarpyRing","vertical",all,"비행 시간 및 기동성 보조 · 엔젤 트레드 제작 재료","farm","harpyRing");
delete accessoryMeta[C+"AngelTreads"].secondaryRoles;
accessoryMeta[C+"AngelTreads"].upgradeRank=4;
for(const id of [exo,scal])hardRecords[id].revision="V139-C";
for(const id of [exo,scal])hardRecords[id].revision="V139-A";
const exoDrops=[
 ["melee","SpineOfThanatos","Spine_of_Thanatos","타나토스"],
 ["ranged","TheJailor","The_Jailor","아레스"],
 ["ranged","SurgeDriver","Surge_Driver","아르테미스·아폴로"],
 ["summon","AresExoskeleton","Ares%27_Exoskeleton","아레스"],
 ["summon","AtlasMunitionsBeacon","Atlas_Munitions_Beacon","타나토스"],
 ["rogue","RefractionRotor","Refraction_Rotor","타나토스"]
];
for(const [j,k,slug,last] of exoDrops){bossdrop(C+k,exo,C+"DraedonBag",W+slug,"엑소 메카 전체 클리어 보상 · "+last+" 마지막 처치 경로 · 이전 클리어 이력에 따라 보상 가능");proofs[C+k].exoEncounter="weapon";hardRecords[scal].weapons[j].farm.unshift(C+k);}
bossdrop(C+"ExoPrism",exo,C+"DraedonBag",W+"Exo_Prism","엑소 메카 전체 클리어 보상 · 마지막 기체와 무관");proofs[C+"ExoPrism"].exoEncounter="material";
const scalDrops=[["melee","Violence"],["ranged","Condemnation"],["magic","Heresy"],["magic","Vehemence"],["summon","Perdition"],["summon","Vigilance"],["rogue","Sacrifice"]];
for(const [j,k] of scalDrops){bossdrop(C+k,scal,C+"CalamitasCoffer",W+k,"슈프림 칼라미타스 선행 처치 보상 · 개별 무기 획득 확정 아님");hardRecords[exo].weapons[j].farm.unshift(C+k);}
bossdrop(C+"AshesofAnnihilation",scal,C+"CalamitasCoffer",W+"Ashes_of_Annihilation","슈프림 칼라미타스 전체 클리어 보상");
for(const id of [exo,scal])hardRecords[id].route=hardRecords[id].route.replace("상대 최종 보스 보상은 별도 검증 전 추천하지 않습니다.","상대 최종 보스 처치 상태를 선택하면 해당 보상 무기가 추가됩니다. 엑소 메카 무기는 마지막 처치 기체별 조건을 확인하세요.");


/* V139-B: exact forge and Miracle Matter dependency chain. */
natural(T+"398",V+"Tinkerer%27s_Workshop","고블린 부대 격퇴 후 땜장이 구출·작업대 구매");
drop(C+"EssenceofEleum",N+"154",W+"Essence_of_Eleum","하드모드 지하 설원 얼음 거북이 드롭",false,[wall]);
drop(T+"1508",N+"288",V+"Ectoplasm","플랜테라 이후 던전 스피릿 드롭",false,[plantera]);
recipe(C+"CoreofCalamity",3534,[[C+"EssenceofSunlight",1],[C+"EssenceofHavoc",1],[C+"EssenceofEleum",1],[C+"AshesofCalamity",1],[T+"1508",1]],"Terraria/MythrilAnvil",W+"Core_of_Calamity","햇빛·대혼란·엘레움 정수 + 칼라미타스의 재 + 엑토플라즘 각 1",[clone,plantera]);
proofs[C+"CoreofCalamity"].requiresAny=[T+"525",T+"1220"];
const forgeTile="CalamityMod/CalamityMod/DraedonsForge";
recipe(C+"DraedonsForge",3653,[[C+"CosmicAnvilItem",1],[T+"524",1],[T+"398",1],[T+"3549",1],[C+"AuricBar",15],[C+"ExoPrism",12],[C+"AscendantSpiritEssence",15]],null,W+"Draedon%27s_Forge","전우주의 모루·하드모드 용광로·땜장이 작업대·고대의 머니퓰레이터 각 1 + 오릭 주괴 15 + 엑소 프리즘 12 + 고대 영혼 정수 15 · 손으로 제작",[exo]);proofs[C+"DraedonsForge"].groups=[58];proofs[C+"DraedonsForge"].groupAlternatives={58:[T+"1221"]};
recipe(C+"MiracleMatter",3537,[[C+"AuricBar",5],[C+"ExoPrism",5],[C+"LifeAlloy",1],[C+"AscendantSpiritEssence",1],[T+"3458",3],[T+"3456",3],[T+"3457",3],[T+"3459",3],[C+"MeldBlob",3],[C+"CoreofCalamity",1]],forgeTile,W+"Miracle_Matter","오릭 주괴 5 + 엑소 프리즘 5 + 생명 합금·고대 영혼 정수 각 1 + 천체 파편 4종 및 멜드 덩어리 각 3 + 칼라미타스 코어 1",[exo]);proofs[C+"MiracleMatter"].requiresAny=[C+"DraedonsForge"];

// V139-D: exact recipes from live catalog; keep final candidates quarantined until all leaves pass.
recipe(C+"Terratomere",4697,[[T+"757",1],[C+"UelibloomBar",18]],"Terraria/MythrilAnvil",W+"Terratomere","실제 도감 제작식 4697 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"Lightspeed",4659,[[T+"4923",1],[C+"Lucrecia",1],[T+"3467",5],[C+"LifeAlloy",5],[T+"3458",5]],"Terraria/MythrilAnvil",W+"Lightspeed","실제 도감 제작식 4659 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"Lucrecia",4660,[[C+"LifeAlloy",5],[T+"75",10],[T+"520",5],[T+"521",5]],"Terraria/MythrilAnvil",W+"Lucrecia","실제 도감 제작식 4660 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"EntropicClaymore",4633,[[C+"MeldBlob",18]],"Terraria/LunarCraftingStation",W+"Entropic_Claymore","실제 도감 제작식 4633 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"FlarefrostBlade",4640,[[C+"CryonicBar",10],[T+"175",10],[T+"520",10]],"Terraria/MythrilAnvil",W+"Flarefrost_Blade","실제 도감 제작식 4640 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"PlanetaryAnnihilation",4789,[[C+"VernalBolter",1],[T+"3029",1],[T+"3467",5],[C+"LifeAlloy",5],[T+"3456",5]],"Terraria/MythrilAnvil",W+"Planetary_Annihilation","실제 도감 제작식 4789 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"VernalBolter",4825,[[C+"LunarianBow",1],[T+"578",1],[C+"LivingShard",12]],"Terraria/MythrilAnvil",W+"Vernal_Bolter","실제 도감 제작식 4825 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"TheBallista",4814,[[T+"682",1],[T+"3783",1],[T+"1508",5]],"Terraria/MythrilAnvil",W+"The_Ballista","실제 도감 제작식 4814 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"Nucleosynthesis",4562,[[C+"Photosynthesis",1],[T+"3467",5],[C+"LifeAlloy",5],[T+"3457",5]],"Terraria/MythrilAnvil",W+"Nucleosynthesis","실제 도감 제작식 4562 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"Photosynthesis",4566,[[C+"NightsRay",1],[C+"ValkyrieRay",1],[C+"LivingShard",12]],"Terraria/MythrilAnvil",W+"Photosynthesis","실제 도감 제작식 4566 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"PhantasmalFury",4565,[[T+"1446",1],[C+"RuinousSoul",2],[C+"DarkPlasma",1]],"Terraria/MythrilAnvil",W+"Phantasmal_Fury","실제 도감 제작식 4565 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"ShadowboltStaff",4575,[[T+"1444",1],[C+"RuinousSoul",2],[C+"ArmoredShell",1]],"Terraria/MythrilAnvil",W+"Shadowbolt_Staff","실제 도감 제작식 4575 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"UltraLiquidator",4592,[[C+"InfernalRift",1],[T+"157",1],[T+"3467",5],[T+"3457",5]],"Terraria/MythrilAnvil",W+"Ultra_Liquidator","실제 도감 제작식 4592 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"InfernalRift",4546,[[T+"3787",1],[C+"ScoriaBar",10]],"Terraria/MythrilAnvil",W+"Infernal_Rift","실제 도감 제작식 4546 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"LegionofCelestia",4938,[[C+"PlantationStaff",1],[T+"4758",1],[T+"3467",5],[C+"LifeAlloy",5],[T+"3459",5]],"Terraria/MythrilAnvil",W+"Legion_of_Celestia","실제 도감 제작식 4938 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"PlantationStaff",4942,[[C+"EyeOfNight",1],[C+"LivingShard",12]],"Terraria/MythrilAnvil",W+"Plantation_Staff","실제 도감 제작식 4942 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"ReboundingRainbow",4884,[[C+"SamsaraSlicer",1],[T+"3467",5],[C+"LifeAlloy",5],[C+"MeldBlob",5]],"Terraria/MythrilAnvil",W+"Rebounding_Rainbow","실제 도감 제작식 4884 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"SamsaraSlicer",4885,[[C+"Equanimity",1],[C+"Brimblade",1],[C+"LivingShard",12]],"Terraria/MythrilAnvil",W+"Samsara_Slicer","실제 도감 제작식 4885 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"IronFrancisca",4862,[[T+"22",7]],"Terraria/Anvils",W+"Iron_Francisca","실제 도감 제작식 4862 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"LeadTomahawk",4865,[[T+"704",7]],"Terraria/Anvils",W+"Lead_Tomahawk","실제 도감 제작식 4865 · 하위 재료 및 획득 조건 재귀 확인");
recipe(C+"Exoblade",4636,[[C+"Terratomere",1],[C+"Lightspeed",1],[C+"EntropicClaymore",1],[C+"FlarefrostBlade",1],[C+"MiracleMatter",1]],"CalamityMod/CalamityMod/DraedonsForge",W+"Exoblade","엑소 메카 선행 처치 · 드레이돈의 대장간 · 하위 재료 및 획득 조건 재귀 확인",[exo]);proofs[C+"Exoblade"].requiresAny=[C+"DraedonsForge"];
recipe(C+"HeavenlyGale",4762,[[C+"PlanetaryAnnihilation",1],[C+"TelluricGlare",1],[C+"ClockworkBow",1],[C+"TheBallista",1],[C+"MiracleMatter",1]],"CalamityMod/CalamityMod/DraedonsForge",W+"Heavenly_Gale","엑소 메카 선행 처치 · 드레이돈의 대장간 · 하위 재료 및 획득 조건 재귀 확인",[exo]);proofs[C+"HeavenlyGale"].requiresAny=[C+"DraedonsForge"];
recipe(C+"VividClarity",4599,[[C+"Nucleosynthesis",1],[C+"PhantasmalFury",1],[C+"ShadowboltStaff",1],[C+"UltraLiquidator",1],[C+"MiracleMatter",1]],"CalamityMod/CalamityMod/DraedonsForge",W+"Vivid_Clarity","엑소 메카 선행 처치 · 드레이돈의 대장간 · 하위 재료 및 획득 조건 재귀 확인",[exo]);proofs[C+"VividClarity"].requiresAny=[C+"DraedonsForge"];
recipe(C+"CosmicImmaterializer",4921,[[C+"LegionofCelestia",1],[C+"EtherealSubjugator",1],[C+"Cosmilamp",1],[C+"CalamarisLament",1],[C+"MiracleMatter",1]],"CalamityMod/CalamityMod/DraedonsForge",W+"Cosmic_Immaterializer","엑소 메카 선행 처치 · 드레이돈의 대장간 · 하위 재료 및 획득 조건 재귀 확인",[exo]);proofs[C+"CosmicImmaterializer"].requiresAny=[C+"DraedonsForge"];
recipe(C+"Celestus",4836,[[C+"ReboundingRainbow",1],[C+"MoltenAmputator",1],[C+"SubductionSlicer",1],[C+"EnchantedAxe",1],[C+"MiracleMatter",1]],"CalamityMod/CalamityMod/DraedonsForge",W+"Celestus","엑소 메카 선행 처치 · 드레이돈의 대장간 · 하위 재료 및 획득 조건 재귀 확인",[exo]);proofs[C+"Celestus"].requiresAny=[C+"DraedonsForge"];

// V139-E: verified deeper recipes, normal collection and gated enemy routes.
natural(T+"75",V+"Fallen_Star","밤에 지표로 떨어진 별 채집");
recipe(T+"273",2368,[[T+"46",1],[T+"155",1],[T+"190",1],[T+"121",1],[C+"PurifiedGel",10]],"Terraria/DemonAltar",W+"Vanilla_item_recipes","악 지형 검 + 무라마사 + 풀의 칼날 + 볼케이노 + 정화된 젤 10",[slime,skel]);
proofs[T+"273"].alternate={rid:2369,ingredients:[[T+"795",1],[T+"155",1],[T+"190",1],[T+"121",1],[C+"PurifiedGel",10]]};
recipe(T+"675",2370,[[T+"273",1],[T+"547",3],[T+"548",3],[T+"549",3]],"Terraria/MythrilAnvil",V+"True_Night%27s_Edge","밤의 칼날 + 기계 보스 영혼 각 3",[wall,...mechs]);
recipe(T+"757",2372,[[T+"675",1],[T+"674",1],[T+"1570",1],[C+"LivingShard",12]],"Terraria/MythrilAnvil",W+"Vanilla_item_recipes","진정한 밤의 칼날 + 진정한 엑스칼리버 + 부러진 영웅의 검 + 생명의 파편 12",[plantera]);
recipe(C+"LunarianBow",4768,[[T+"44",1],[T+"2888",1],[T+"120",1],[C+"PurifiedGel",10]],"Terraria/DemonAltar",W+"Lunarian_Bow","악 지형 활 + 여왕벌 활 + 몰튼 퓨리 + 정화된 젤 10",[bee,slime]);
proofs[C+"LunarianBow"].alternate={rid:4769,ingredients:[[T+"796",1],[T+"2888",1],[T+"120",1],[C+"PurifiedGel",10]]};
drop(T+"682",N+"110",V+"Marrow","하드모드 지하 스켈레톤 궁수 사냥 · 2%",false,[wall]);
drop(T+"527",N+"79",V+"Dark_Shard","하드모드 악 지형 사막의 어둠의 미라 사냥",false,[wall]);
drop(T+"528",N+"80",V+"Light_Shard","하드모드 신성 사막의 빛의 미라 사냥",false,[wall]);
recipe(C+"FishboneBoomerang",4853,[[C+"SeaRemains",2]],A,W+"Fishbone_Boomerang","바다 잔해 2",[desert]);
recipe(C+"Equanimity",4848,[[C+"FishboneBoomerang",1],[T+"527",1],[T+"528",1],[T+"520",7],[T+"521",7]],A,W+"Equanimity","피시본 부메랑 + 어둠·빛의 조각 + 빛·밤의 영혼 각 7",[wall]);
recipe(C+"Brimblade",4835,[[C+"UnholyCore",8]],"Terraria/MythrilAnvil",W+"Brimblade","부정한 코어 8 · 하드모드 모루",[wall]);
recipe(C+"EnchantedAxe",4845,[[C+"IronFrancisca",1],[T+"75",5],[C+"PearlShard",10],[T+"154",30]],A,W+"Enchanted_Axe","철 프란시스카 또는 납 토마호크 + 별 5 + 진주 조각 10 + 뼈 30",[skel,desert]);
proofs[C+"EnchantedAxe"].alternate={rid:4846,ingredients:[[C+"LeadTomahawk",1],[T+"75",5],[C+"PearlShard",10],[T+"154",30]]};
drop(T+"1446",N+"281",V+"Spectre_Staff","플랜테라 이후 던전 누더기 캐스터 드롭",true,[plantera]);
drop(T+"1444",N+"283",V+"Shadowbeam_Staff","플랜테라 이후 던전 강령술사 드롭",true,[plantera]);
bossdrop(T+"4758",queen,T+"4957",V+"Blade_Staff","퀸 슬라임 선행 처치 보상 · 개별 드롭 확정 아님");
bossdrop(C+"Cosmilamp",signus,C+"SignusBag",W+"Cosmilamp","시그너스 선행 처치 보상 · 개별 드롭 확정 아님");
drop(C+"StaffOfNecrosteocytes",N+"32",W+"Staff_of_Necrosteocytes","스켈레트론 이후 던전 어둠의 캐스터 사냥",true,[skel]);
recipe(C+"VileFeeder",4957,[[T+"57",5],[T+"86",9],[T+"619",20]],A,W+"Vile_Feeder","데모나이트 5 + 그림자 비늘 9 + 에본우드 20",[eow]);
recipe(C+"ScabRipper",4946,[[T+"1257",5],[T+"1329",9],[T+"911",20]],A,W+"Scab_Ripper","크림테인 5 + 조직 샘플 9 + 쉐이드우드 20",[brain]);
recipe(C+"BelladonnaSpiritStaff",4916,[[T+"210",4],[T+"331",5],[T+"209",8],[T+"620",25]],A,W+"Belladonna_Spirit_Staff","정글 재료 및 리치 마호가니");
recipe(C+"EyeOfNight",4928,[[C+"VileFeeder",1],[C+"StaffOfNecrosteocytes",1],[C+"BelladonnaSpiritStaff",1],[T+"2365",1],[C+"PurifiedGel",10]],"Terraria/DemonAltar",W+"Eye_of_Night","악 지형 소환 무기 + 던전·정글·임프 소환 무기 + 정화된 젤 10",[slime,skel]);
proofs[C+"EyeOfNight"].alternate={rid:4929,ingredients:[[C+"ScabRipper",1],[C+"StaffOfNecrosteocytes",1],[C+"BelladonnaSpiritStaff",1],[T+"2365",1],[C+"PurifiedGel",10]]};
// Keep candidates fail-closed pending actual proof matrix. Do not assume seed-specific magic recipes.
for(const k of [T+"675",T+"757",C+"Terratomere",C+"Lightspeed",C+"Lucrecia",C+"FlarefrostBlade",C+"PlanetaryAnnihilation",C+"VernalBolter",C+"TheBallista",C+"Nucleosynthesis",C+"Photosynthesis",C+"PhantasmalFury",C+"ShadowboltStaff",C+"UltraLiquidator",C+"InfernalRift",C+"LegionofCelestia",C+"PlantationStaff",C+"ReboundingRainbow",C+"SamsaraSlicer",C+"Brimblade"])proofs[k].requiresAny=[T+"525",T+"1220"];

// V139-F: activate only candidates passing all three actual-catalog acquisition matrices.
natural(T+"619",V+"Woods","오염지대 에본우드 나무 벌목");
natural(T+"911",V+"Woods","진홍지대 쉐이드우드 나무 벌목");
natural(T+"178",V+"Ruby","지하 루비 보석 채굴");
natural(T+"113",V+"Magic_Missile","스켈레트론 이후 던전 잠긴 황금 상자 또는 황금 자물쇠 상자 탐색");proofs[T+"113"].prerequisites=[skel];
recipe(C+"ValkyrieRay",4595,[[T+"1225",12],[C+"AerialiteBar",6],[T+"178",1],[T+"547",1],[T+"548",1],[T+"549",1]],"Terraria/MythrilAnvil",W+"Valkyrie_Ray","신성한 주괴 12 + 에어리얼라이트 6 + 루비 + 기계 보스 영혼 각 1",[wall,...mechs]);proofs[C+"ValkyrieRay"].requiresAny=[T+"525",T+"1220"];
recipe(T+"3787",2470,[[T+"113",1],[T+"528",2],[T+"520",16]],"Terraria/MythrilAnvil",V+"Sky_Fracture","매직 미사일 + 빛의 조각 2 + 빛의 영혼 16",[wall,skel]);proofs[T+"3787"].requiresAny=[T+"525",T+"1220"];
// Vivid Clarity remains quarantined until seed-dependent Night's Ray and Aqua Scepter routes are modeled.
for(const [j,k] of [["melee","Exoblade"],["ranged","HeavenlyGale"],["rogue","Celestus"]])hardRecords[scal].weapons[j].farm.unshift(C+k);

// V139-G: summoner candidate passed all difficulties; seed-dependent magic stays quarantined.
hardRecords[scal].weapons.summon.farm.unshift(C+"CosmicImmaterializer");
natural(T+"64",V+"Vilethorn","오염지대 그림자 구체 파괴 또는 오염 낚시 크레이트");
natural(T+"1256",V+"Crimson_Rod","진홍지대 진홍 심장 파괴 또는 진홍 낚시 크레이트");
natural(T+"3069",V+"Wand_of_Sparking","지표·지하 상자 탐색 또는 해당 달 위상의 해골 상인 구매");
natural(T+"3380",V+"Sturdy_Fossil","지하 사막 사막 화석을 추출기에 투입해 단단한 화석 획득");
natural(T+"999",V+"Amber","사막 화석·실트·슬러시 추출기 사용 등 호박 보석 획득");
recipe(T+"3377",2333,[[T+"3380",15],[T+"999",8]],A,V+"Amber_Staff","단단한 화석 15 + 호박 8 · 이 도감 버전 제작식");
recipe(T+"5147",1595,[[T+"3069",1],[T+"974",99]],null,V+"Wand_of_Frosting","스파킹 완드 + 얼음 횃불 99");
recipe(C+"NightsRay",4557,[[T+"64",1],[T+"113",1],[T+"5147",1],[T+"3377",1],[C+"PurifiedGel",10]],"Terraria/DemonAltar",W+"Night%27s_Ray","일반 시드 전용 · 악 지형 마법 무기 + 매직 미사일 + 서리 완드 + 호박 지팡이 + 정화된 젤 10",[slime,skel],1,["Not in a Remix world"]);
proofs[C+"NightsRay"].alternate={rid:4558,ingredients:[[T+"1256",1],[T+"113",1],[T+"5147",1],[T+"3377",1],[C+"PurifiedGel",10]]};
// Only normal-seed acquisition is asserted here. Remix/Zenith must not silently reuse it.
natural(T+"157",V+"Aqua_Scepter","일반 시드 · 스켈레트론 이후 던전 잠긴 황금 상자 또는 황금 자물쇠 상자 탐색");proofs[T+"157"].prerequisites=[skel];

// V139-H: exact ice-torch chain from the live catalog, normal-seed mage candidate.
natural(T+"664",V+"Ice_Block","설원 지하 얼음 블록 채굴");
recipe(T+"8",0,[[T+"23",1],[T+"9",1]],null,V+"Torches","젤 1 + 나무 1 · 횃불 3개",[],3);proofs[T+"8"].groups=[19];
recipe(T+"974",1,[[T+"8",3],[T+"664",1]],null,V+"Ice_Torch","횃불 3 + 얼음 블록 1 · 얼음 횃불 3개",[],3);
hardRecords[scal].weapons.magic.farm.unshift(C+"VividClarity");
hardRecords[scal].revision="V139-H";hardRecords[exo].revision="V139-H";
hardRecords[scal].route+=" 엑소 메카 처치 이후 드레이돈의 대장간과 기적 물질 제작 가능 경로를 등록했습니다. 엑소 메카 처치 이후 직업별 엑소 제작 무기 5종을 추가 파밍 후보로 등록했습니다. 비비드 클래리티는 일반 시드 조건 확인이 필요하며 Remix·Zenith에서는 해당 경로를 추천하지 않습니다.";

// V141-A: add the omitted, wiki-reviewed pre-Golem summon candidate.
// Do not propagate it to earlier or much later bosses merely because it can be crafted.
for(const target of [lev,aureus,golem]){
 const r=hardRecords[target],id=C+"PlantationStaff";
 r.weapons.summon.standard=[id,...r.weapons.summon.standard.filter(k=>k!==id)];
 r.weapons.summon.farm=[id,...r.weapons.summon.farm.filter(k=>k!==id)];
 r.revision="V141-A";
 r.weaponReview={...(r.weaponReview||{}),[id]:{role:"플랜테라 이후 제작 소환 무기 · 슬롯 3칸",reason:"소환체 한 마리만 유지 가능. 여러 공격 방식으로 지상·다수 적에 유용하지만 빠른 공중 표적 추적에는 불리할 수 있어 다른 소환체와 비교하세요. 실제 DPS 순위는 미측정.",source:W+"Plantation_Staff"}};
}
// V141-B: reviewed post-Plantera upgrades and pre-Plantera alternatives.
// Candidate status means relevant to compare, not a measured DPS ranking.
const weaponReviewV141=[
 {id:T+"757",job:"melee",targets:[lev,aureus,golem],role:"플랜테라 이후 제작 · 근접 투사체",reason:"원거리 검기 공격으로 접촉을 줄일 수 있습니다. 부러진 영웅의 검을 위한 일식 조건을 확인하세요.",source:V+"Terra_Blade",tier:"standard"},
 {id:C+"VernalBolter",job:"ranged",targets:[lev,aureus,golem],role:"플랜테라 이후 제작 활",reason:"루나리안 보우의 상위 제작 무기입니다. 화살과 이동 중 명중을 비교하세요.",source:W+"Vernal_Bolter",tier:"standard"},
 {id:C+"Photosynthesis",job:"magic",targets:[lev,aureus,golem],role:"플랜테라 이후 제작 마법 무기",reason:"빔 계열 무기입니다. 일반 시드 제작 경로와 실제 명중·마나 효율을 비교하세요.",source:W+"Photosynthesis",tier:"standard"},
 {id:C+"SamsaraSlicer",job:"rogue",targets:[lev,aureus,golem],role:"플랜테라 이후 제작 로그 부메랑",reason:"스텔스 일격에서 느리게 이동하는 원반 주변에 작은 원반이 생성됩니다. 연속 투척과 스텔스 운영을 비교하세요.",source:W+"Samsara_Slicer",tier:"standard"},
 {id:T+"4758",job:"summon",targets:[plantera,lev,aureus,golem],role:"퀸 슬라임 선택 보상",reason:"다른 소환 무기와 공격 속도·실제 명중률을 비교하세요. 퀸 슬라임 처치와 무기 획득은 별개입니다.",source:V+"Blade_Staff",tier:"farm"},
 {id:T+"675",job:"melee",targets:[plantera,lev,aureus,golem],role:"기계 보스 3종 이후 제작",reason:"밤의 칼날 상위 제작 무기입니다. 근접 투사체가 필요한 상황에서 기존 장비와 비교하세요.",source:V+"True_Night%27s_Edge",tier:"standard"},
 {id:C+"ValkyrieRay",job:"magic",targets:[plantera,lev,aureus,golem],role:"기계 보스 3종 이후 제작 빔",reason:"충전 후 직선 빔을 발사하는 무기입니다. 이동이 빠른 보스에는 조준과 충전 시간을 고려하세요.",source:W+"Valkyrie_Ray",tier:"farm"}
];
for(const q of weaponReviewV141)for(const target of q.targets){
 const r=hardRecords[target],p=r.weapons[q.job];
 p[q.tier]=[q.id,...p[q.tier].filter(id=>id!==q.id)];
 if(q.tier==="standard")p.farm=[q.id,...p.farm.filter(id=>id!==q.id)];
 r.weaponReview={...(r.weaponReview||{}),[q.id]:{role:q.role,reason:q.reason+" 실측 DPS 순위는 미확정.",source:q.source}};
 r.revision="V141-B";
}
// V141-C: restore source-supported candidates whose routes already passed the full inventory audit.
for(const q of [
 {id:C+"BlossomFlux",job:"ranged",targets:[lev,aureus,golem],role:"플랜테라 희귀 드롭 활",reason:"추가 파밍으로 얻는 활 후보입니다. 기존 활과 탄약 사용 및 실제 명중률을 비교하세요.",source:W+"Blossom_Flux"},
 {id:C+"DormantBrimseeker",job:"summon",targets:[clone,plantera],role:"브림스톤 엘리멘탈 선택 보상",reason:"미니언 슬롯을 모두 사용한 상태에서 소환하면 오라를 생성하여 브림시커의 공격을 보조합니다. 오라 유지와 실제 명중을 고려하세요.",source:W+"Dormant_Brimseeker"}
])for(const target of q.targets){
 const r=hardRecords[target],p=r.weapons[q.job];p.farm=[q.id,...p.farm.filter(k=>k!==q.id)];
 r.weaponReview={...(r.weaponReview||{}),[q.id]:{role:q.role,reason:q.reason+" 실제 DPS 순위는 미측정.",source:q.source}};r.revision="V141-C";
}
// V141-D: new routes checked against live 2.2.4 recipe/drop diagnostics and individual wiki pages.
for(const [key,rid,slug] of [["BladedgeRailbow",4732,"Bladedge_Railbow"],["ViralSprout",4958,"Viral_Sprout"]]){
 recipe(C+key,rid,[[C+"PerennialBar",10]],"Terraria/MythrilAnvil",W+slug,"다년생 주괴 10 · 플랜테라 이후 · 하드모드 모루",[wall,plantera]);
 proofs[C+key].minMechs=3;proofs[C+key].requiresAny=[T+"525",T+"1220"];
}
drop(T+"4679",N+"269",V+"Morning_Star","플랜테라 처치 이후 던전의 무장 스켈레톤 드롭 · 확정 획득 아님",true,[plantera,skel]);
proofs[T+"4679"].npcAlternatives=["270","271","272","273","274"].map(k=>N+k);
drop(C+"DefectiveSphere",N+"467",W+"Defective_Sphere","플랜테라 이후 일식에 등장하는 치명적인 구체 드롭",true,[plantera]);
bossdrop(C+"BorealisBomber",aureus,C+"AstrumAureusBag",W+"Borealis_Bomber","아스트럼 아우레우스 선행 처치 보상 · 개별 드롭 확정 아님");
const reviewedV141D=[
 {id:C+"BladedgeRailbow",job:"ranged",targets:[lev,aureus,golem],tier:"standard",role:"다년생 주괴 제작 활",reason:"플랜테라 이후 광석을 채굴해 만드는 후보로 보스 희귀 드롭에 의존하지 않습니다.",source:W+"Bladedge_Railbow"},
 {id:C+"ViralSprout",job:"summon",targets:[lev,aureus,golem],tier:"standard",role:"다년생 주괴 제작 소환 무기",reason:"플랜테라 이후 제작 가능한 미니언 후보입니다. 플랜테이션 지팡이와 슬롯당 명중·공격 효율을 비교하세요.",source:W+"Viral_Sprout"},
 {id:T+"4679",job:"summon",targets:[lev,aureus,golem],tier:"farm",role:"플랜테라 이후 채찍",reason:"미니언과 함께 사용하는 채찍입니다. 소환 지팡이를 대체하는 무기가 아니며 던전 희귀 드롭을 확보해야 합니다.",source:V+"Morning_Star"},
 {id:C+"DefectiveSphere",job:"rogue",targets:[lev,aureus,golem],tier:"farm",role:"플랜테라 이후 일식 로그 무기",reason:"로그 부메랑 후보입니다. 일식에서 해당 적을 사냥해야 하며 기존 무기와 실전 명중을 비교하세요.",source:W+"Defective_Sphere"},
 {id:C+"BorealisBomber",job:"summon",targets:[golem,pbg,empress,fishron],tier:"farm",role:"아스트럼 아우레우스 보상",reason:"선택 보스의 소환 무기입니다. 아우레우스를 먼저 잡은 경우에만 비교하세요.",source:W+"Borealis_Bomber"},
 {id:T+"2749",job:"summon",targets:[pbg,empress,fishron],tier:"farm",role:"골렘 이후 화성의 광기 소환 무기",reason:"화성인 우주선 드롭을 확보하면 비교할 수 있는 미니언입니다.",source:V+"Xeno_Staff"}
];
for(const q of reviewedV141D)for(const target of q.targets){
 const r=hardRecords[target],p=r.weapons[q.job];p[q.tier]=[q.id,...p[q.tier].filter(k=>k!==q.id)];
 if(q.tier==="standard")p.farm=[q.id,...p.farm.filter(k=>k!==q.id)];
 r.weaponReview={...(r.weaponReview||{}),[q.id]:{role:q.role,reason:q.reason+" 실측 DPS 순위는 미확정.",source:q.source}};r.revision="V141-D";
}
// V141-E: independent monster/event routes, plus proven material chains.
for(const [id,npc,slug,note] of [["1802","327","Raven_Staff","호박 달 펌킹"],["1801","327","Bat_Scepter","호박 달 펌킹"],["1930","344","Razorpine","서리 달 에버스크림"]]){
 drop(T+id,N+npc,V+slug,"플랜테라 이후 "+note+" 드롭 · 웨이브별 확률",false,[plantera]);proofs[T+id].exactConditions=["Drop rate varies by Wave"];
}
drop(T+"2882",N+"381",V+"Charged_Blaster_Cannon","골렘 이후 화성의 광기 일반 적 희귀 드롭",false,[golem]);proofs[T+"2882"].npcAlternatives=[N+"382",N+"383"];
drop(C+"OrthoceraShell",C+"Orthocera",W+"Orthocera_Shell","수중의 무법자 이후 2단계 산성비 오르토세라스 드롭",false,[wall,aquatic]);
recipe(C+"DaedalusGolemStaff",4923,[[C+"CryonicBar",12]],"Terraria/MythrilAnvil",W+"Daedalus_Golem_Staff","크라이오닉 주괴 12 · 크라이오젠 및 기계 보스 2종 이후",[wall,cryo]);proofs[C+"DaedalusGolemStaff"].minMechs=2;proofs[C+"DaedalusGolemStaff"].requiresAny=[T+"525",T+"1220"];
recipe(C+"IgneousExaltation",4936,[[C+"UnholyCore",8],[C+"EssenceofHavoc",8]],"Terraria/MythrilAnvil",W+"Igneous_Exaltation","부정한 코어 8 + 대혼란의 정수 8 · 기계 보스 1종 이후",[wall]);proofs[C+"IgneousExaltation"].minMechs=1;proofs[C+"IgneousExaltation"].requiresAny=[T+"525",T+"1220"];
// Voidstone drop alternative: only the documented unconditional Bloatfish route is registered.
// These weapons require the pair encounter for Depth Cells; never recommend for its own first clear.
drop(C+"Voidstone",C+"Bloatfish",W+"Voidstone","심연 최하층 개복어치 드롭 · 심연 생존 준비 필요",false,[wall]);
for(const [key,rid,slug] of [["DreadmineStaff",4925,"Dreadmine_Staff"],["UndinesRetribution",4593,"Undine%27s_Retribution"]]){
 recipe(C+key,rid,[[C+"Voidstone",30],[C+"DepthCells",30]],"Terraria/MythrilAnvil",W+slug,"공허석 30 + 심해 세포 30 · 레비아탄과 아나히타 이후 심연 탐험",[wall,lev]);proofs[C+key].requiresAny=[T+"525",T+"1220"];
}
const reviewedV141E=[
 [T+"1802","summon",[lev,aureus,golem,pbg,empress,fishron],"farm","호박 달 소환 무기","펌킹 드롭 미니언. 이벤트 웨이브를 진행해야 하며 소환체의 명중을 비교하세요.",V+"Raven_Staff"],
 [T+"1801","magic",[lev,aureus,golem,pbg,empress,fishron],"farm","호박 달 마법 무기","펌킹 드롭. 유도 박쥐를 발사하는 후보로 이동 중 공격을 비교하세요.",V+"Bat_Scepter"],
 [T+"1930","magic",[lev,aureus,golem,pbg,empress,fishron],"farm","서리 달 마법 무기","에버스크림 드롭. 투사체 명중률 및 마나 소모를 고려하세요.",V+"Razorpine"],
 [T+"2882","magic",[pbg,empress,fishron],"farm","화성의 광기 일반 적 희귀 드롭","충전형 마법 무기입니다. 충전 시간과 보스 이동을 비교하세요.",V+"Charged_Blaster_Cannon"],
 [C+"OrthoceraShell","summon",[clone,plantera],"farm","산성비 2단계 센트리","미니언과 별도의 센트리 슬롯을 사용합니다. 오르토세라스 사냥 및 배치 위치를 고려하세요.",W+"Orthocera_Shell"],
 [C+"DaedalusGolemStaff","summon",[clone,plantera],"standard","크라이오닉 주괴 제작 소환 무기","크라이오젠 보상 경로 및 광석 채굴 후 확보할 수 있는 후보입니다.",W+"Daedalus_Golem_Staff"],
 [C+"IgneousExaltation","summon",[clone,plantera],"standard","부정한 코어 제작 소환 무기","여러 부위를 가진 적 등 반복 명중 상황에서 비교할 후보입니다.",W+"Igneous_Exaltation"],
 [C+"DreadmineStaff","summon",[aureus,golem,pbg,empress,fishron],"farm","레비아탄 이후 심연 제작","심연 재료를 모아 제작하는 소환 무기입니다. 기존 미니언 및 배치형 무기와 비교하세요.",W+"Dreadmine_Staff"],
 [C+"UndinesRetribution","magic",[aureus,golem,pbg,empress,fishron],"farm","레비아탄 이후 심연 제작","심연 재료를 모아 제작하는 마법 무기입니다. 실제 명중 및 마나 효율을 비교하세요.",W+"Undine%27s_Retribution"]
];
for(const [id,job,targets,tier,role,reason,source] of reviewedV141E)for(const target of targets){
 const r=hardRecords[target],p=r.weapons[job];p[tier]=[id,...p[tier].filter(k=>k!==id)];
 if(tier==="standard")p.farm=[id,...p.farm.filter(k=>k!==id)];
 r.weaponReview={...(r.weaponReview||{}),[id]:{role,reason:reason+" 실측 DPS 순위는 미확정.",source}};r.revision="V141-E";
}
// V141-F: explicit chest, rare-monster and recursive crafting routes.
drop(T+"3794",N+"524",V+"Ancient_Cloth","하드모드 지하 사막 구울 드롭",false,[wall]);proofs[T+"3794"].npcAlternatives=["525","526","527"].map(k=>N+k);
recipe(C+"ForgottenApexWand",4932,[[T+"391",5],[T+"3783",2],[T+"181",4]],"Terraria/MythrilAnvil",W+"Forgotten_Apex_Wand","아다만타이트/티타늄 주괴 5 + 금지된 파편 2 + 자수정 4 · 기계 보스 2종 이후",[wall]);proofs[C+"ForgottenApexWand"].groups=[37];proofs[C+"ForgottenApexWand"].groupAlternatives={37:[T+"391",T+"1198"]};proofs[C+"ForgottenApexWand"].minMechs=2;proofs[C+"ForgottenApexWand"].requiresAny=[T+"525",T+"1220"];
recipe(C+"SandSharknadoStaff",4944,[[C+"ForgottenApexWand",1],[T+"3794",2],[C+"GrandScale",1]],"Terraria/MythrilAnvil",W+"Sand_Sharknado_Staff","잊혀진 정점의 지팡이 + 고대의 옷감 2 + 거대한 비늘 1 · 플랜테라 이후",[wall,plantera]);proofs[C+"SandSharknadoStaff"].requiresAny=[T+"525",T+"1220"];
drop(T+"2161",N+"243",V+"Frost_Core","하드모드 설원 눈보라 중 얼음 골렘 드롭",false,[wall]);
recipe(T+"4911",2468,[[T+"520",8],[T+"521",8],[T+"2161",1]],A,V+"Cool_Whip","빛의 영혼 8 + 밤의 영혼 8 + 서리 코어 1 · 철/납 모루",[wall]);
drop(C+"HivePod",C+"Astraglomerate",W+"Hive_Pod","아스트럼 아우레우스 처치 이후 아스트랄 감염지 아스트라글로머레이트 드롭",false,[aureus]);proofs[C+"HivePod"].exactConditions=["CalamityMod.DropHelper+LambdaDropRuleCondition"];
drop(T+"1611",N+"205",V+"Butterfly_Dust","기계 보스 1종 이상 처치 이후 지하 정글 나방 드롭",false,[wall]);proofs[T+"1611"].minMechs=1;proofs[T+"1611"].exactConditions=["Drops after defeating any Mech Boss"];
recipe(C+"ResurrectionButterfly",4943,[[C+"LifeAlloy",5],[T+"1611",2],[T+"225",40],[T+"1508",5]],L,W+"Resurrection_Butterfly","생명 합금 5 + 나비 가루 2 + 비단 40 + 엑토플라즘 5 · 베틀",[wall,plantera,golem,cryo,skel]);
for(const [id,slug,note] of [["4607","Desert_Tiger_Staff","사막 열쇠로 던전 사막 상자 개방"],["1572","Staff_of_the_Frost_Hydra","얼어붙은 열쇠로 던전 얼음 상자 개방"],["1260","Rainbow_Gun","신성한 열쇠로 던전 신성 상자 개방"],["1569","Vampire_Knives","진홍색 열쇠로 진홍 상자 개방 · 반대 악 지형의 하늘섬 상자도 확인"]]){
 natural(T+id,V+slug,"일반 시드 · 플랜테라 처치 이후 "+note+" · 해당 열쇠 및 상자 접근 필요");proofs[T+id].prerequisites=[wall,plantera,skel];
}
const reviewedV141F=[
 [C+"ForgottenApexWand","summon",[clone,plantera],"farm","모래폭풍 재료 제작 미니언","금지된 파편 및 하드모드 광석을 모아 제작. 접촉 공격의 실제 명중을 비교하세요.",W+"Forgotten_Apex_Wand"],
 [C+"SandSharknadoStaff","summon",[lev,aureus,golem,pbg,empress,fishron],"farm","거대 모래 상어 재료 제작 미니언","잊혀진 정점의 지팡이의 상위 무기. 모래폭풍과 거대 모래 상어 파밍, 구울 드롭이 필요합니다.",W+"Sand_Sharknado_Staff"],
 [T+"4911","summon",[clone,plantera],"farm","설원 눈보라 재료 제작 채찍","미니언과 병행하는 채찍. 얼음 골렘 사냥으로 서리 코어를 확보하세요.",V+"Cool_Whip"],
 [C+"HivePod","summon",[golem,pbg,empress,fishron],"farm","아우레우스 이후 일반 적 드롭 센트리","아스트랄 감염지에서 드롭을 확보하고 미니언과 별도 슬롯으로 활용하세요.",W+"Hive_Pod"],
 [C+"ResurrectionButterfly","summon",[pbg,empress,fishron],"farm","골렘 이후 복합 제작 미니언","생명 합금 및 나방 드롭 등을 확보해야 합니다. 듀크 피시론 상대 후보로도 비교하세요.",W+"Resurrection_Butterfly"],
 [T+"4607","summon",[lev,aureus,golem],"farm","사막 생물군계 상자 미니언","사막 열쇠 확보 후 사용. 추가 슬롯을 투입해 강화하는 단일 소환체 후보입니다.",V+"Desert_Tiger_Staff"],
 [T+"1572","summon",[lev,aureus,golem],"farm","얼음 생물군계 상자 센트리","얼어붙은 열쇠 확보 후 배치형 공격 후보로 비교하세요.",V+"Staff_of_the_Frost_Hydra"],
 [T+"1260","magic",[lev,aureus,golem,pbg,empress,fishron],"farm","신성 생물군계 상자 마법 무기","지속 공격이 필요한 구간에서 비교할 후보입니다.",V+"Rainbow_Gun"],
 [T+"1569","melee",[lev,aureus,golem],"farm","진홍 생물군계 상자 근접 무기","생명력 흡수와 실전 공격 효율을 함께 비교하세요.",V+"Vampire_Knives"]
];
for(const [id,job,targets,tier,role,reason,source] of reviewedV141F)for(const target of targets){
 const r=hardRecords[target],p=r.weapons[job];p[tier]=[id,...p[tier].filter(k=>k!==id)];
 r.weaponReview={...(r.weaponReview||{}),[id]:{role,reason:reason+" 실측 DPS 순위는 미확정.",source}};r.revision="V141-F";
}
// V141-G: source-reviewed early hardmode invasion candidates.
// The actual catalog proof must still match the declared NPC and exact loot conditions.
const earlyHardTargets=[queen,cryo,...mechs,aquatic,brim,clone,plantera];
for(const [id,job,slug,role,reason] of [
 ["3054","melee","Shadowflame_Knife","그림자불꽃 단검","근접 피해의 투척형 무기로 접촉을 줄이는 후보입니다."],
 ["3052","ranged","Shadowflame_Bow","그림자불꽃 활","화살을 사용하는 원거리 후보입니다."],
 ["3053","magic","Shadowflame_Hex_Doll","그림자불꽃 인형","짧은 공격 거리와 실제 명중을 고려할 마법 후보입니다."]
]){
 drop(T+id,N+"471",V+slug,"하드모드 고블린 부대 고블린 워록 드롭 · 확정 획득 아님",true,[wall]);
 for(const target of earlyHardTargets){
  const r=hardRecords[target],p=r.weapons[job];p.farm=[T+id,...p.farm.filter(k=>k!==T+id)];r.weaponReview={...(r.weaponReview||{}),[T+id]:{role,reason:reason+" 실측 DPS 순위는 미확정.",source:V+slug}};r.revision="V141-G";
 }
}
drop(T+"2584",N+"214",V+"Pirate_Staff","하드모드 해적 침공의 해적 드롭 · 희귀 획득",false,[wall]);proofs[T+"2584"].npcAlternatives=["212","213","215","216","491"].map(k=>N+k);
for(const target of earlyHardTargets){
 const r=hardRecords[target],id=T+"2584",p=r.weapons.summon;p.farm=[id,...p.farm.filter(k=>k!==id)];r.weaponReview={...(r.weaponReview||{}),[id]:{role:"해적 침공 희귀 소환 무기",reason:"지상과 공중 표적에 대한 소환체 추적 효율을 비교하세요. 실측 DPS 순위는 미확정.",source:V+"Pirate_Staff"}};r.revision="V141-G";
}
for(const [id,job,slug,role] of [["3852","magic","Tome_of_Infinite_Wisdom","무한한 지혜의 고서"],["3854","ranged","Phantom_Phoenix","팬텀 피닉스"]]){
 drop(T+id,N+"576",V+slug,"고대의 군단 2단계 오거 드롭 · 기계 보스 최소 1종 선행",true,[wall]);proofs[T+id].minMechs=1;
 for(const target of [...mechs,aquatic,brim,clone,plantera]){
  const r=hardRecords[target],p=r.weapons[job];p.farm=[T+id,...p.farm.filter(k=>k!==T+id)];r.weaponReview={...(r.weaponReview||{}),[T+id]:{role:role+" · 고대의 군단 2단계",reason:"기계 보스 1종 이후 이벤트 보상 후보입니다. 전투 상성과 파밍 부담을 비교하세요. 실측 DPS 순위는 미확정.",source:V+slug}};r.revision="V141-G";
 }
}
// V142-A: class-specific armor takes priority, independent of profile.
// Tiki is a documented shop acquisition, not an inferred drop or recipe.
for(const k of ["1159","1160","1161"]){natural(T+k,V+"Tiki_armor","플랜테라 이후 주술사에게 구매 · 주술사 입주에는 여왕벌 처치 필요");proofs[T+k].prerequisites=[wall,plantera,bee];}
for(const target of [lev,aureus,golem,pbg,empress,fishron,rav,cult,deus,moon]){
 const r=hardRecords[target];if(!r?.allowed.includes(plantera))continue;
 r.armor.summon.unshift({label:"티키 소환사 세트 · 플랜테라 이후",ids:["1159","1160","1161"].map(k=>T+k),note:"소환 피해·미니언 수 및 채찍 사거리 강화. 주술사에게 구매하는 전용 세트."});
}
const armorHeadClasses=Object.create(null);
const armorClass=(head,job)=>{armorHeadClasses[head]=job;};
for(const job of jobs)for(const prefix of ["Victide","Aerospec","Statigel","Daedalus","Hydrothermic","Tarragon","Bloodflare","AuricTesla"])armorClass(C+prefix+"Head"+job[0].toUpperCase()+job.slice(1),job);
for(const [label,min,ore,bar,br,m,r,rog,ar] of hardTiers)for(const [i,j] of ["melee","ranged","magic"].entries())armorClass(T+ar[i],j);
for(const [job,head] of [["melee","559"],["ranged","553"],["magic","558"],["summon","4873"]])armorClass(T+head,job);
for(const [job,[label,id]] of Object.entries(lunarArmor))armorClass(T+id,job);
for(const [head,job] of [[T+"231","melee"],[T+"2370","summon"],[T+"1159","summon"],[C+"WulfrumHat","summon"],[C+"DesertProwlerHat","rogue"],[C+"TitanHeartMask","rogue"],[C+"EmpyreanMask","rogue"],[C+"GodSlayerHeadMelee","melee"],[C+"GodSlayerHeadRanged","ranged"],[C+"GodSlayerHeadRogue","rogue"],[C+"SilvaHeadMagic","magic"],[C+"SilvaHeadSummon","summon"]])armorClass(head,job);
// V142-B: independently checked class sets, with exact recipe IDs from the shipped 2.2.4 catalog.
proofs[T+"1729"]={kind:"segment",npc:N+"325",source:V+"Spooky_Wood",note:"플랜테라 이후 호박 달 탄식하는 나무 드롭 · 난이도별 수량",prerequisites:[plantera]};
for(const [id,rid,n] of [["1832",1643,200],["1833",1644,300],["1834",1645,250]])recipe(T+id,rid,[[T+"1729",n]],WB,V+"Spooky_armor","으스스한 나무 "+n+" · 작업대",[plantera]);
for(const [id,rid,sea,mush,depth] of [["FathomSwarmerVisage",3300,6,25,10],["FathomSwarmerBreastplate",3301,12,75,20],["FathomSwarmerBoots",3302,9,50,15]]){
 recipe(C+id,rid,[[C+"SeaRemains",sea],[C+"PlantyMush",mush],[C+"DepthCells",depth]],"Terraria/MythrilAnvil",W+"Fathom_Swarmer_armor","바다의 잔재 "+sea+" + 심연 식물 "+mush+" + 심해 세포 "+depth+" · 레비아탄과 아나히타 이후",[wall,lev]);proofs[C+id].requiresAny=[T+"525",T+"1220"];
}
recipe(T+"3261",2530,[[T+"1006",2],[T+"1508",1]],"Terraria/AdamantiteForge",V+"Spectre_Bar","녹조류 주괴 2 + 엑토플라즘 1 → 유령 주괴 2",[wall,plantera],2);
for(const [id,rid,n] of [["2189",2531,12],["1503",2532,12],["1504",2533,24],["1505",2534,18]]){recipe(T+id,rid,[[T+"3261",n]],"Terraria/MythrilAnvil",V+"Spectre_armor","유령 주괴 "+n+" · 플랜테라 이후",[wall,plantera]);proofs[T+id].requiresAny=[T+"525",T+"1220"];}
recipe(T+"1552",2523,[[T+"1006",1],[T+"183",5]],"Terraria/Autohammer",V+"Shroomite_Bar","녹조류 주괴 1 + 발광 버섯 5 · 플랜테라 이후 트러플에게 자동망치 구매",[wall,plantera]);
for(const [id,rid,n] of [["1546",2524,12],["1547",2525,12],["1548",2526,12],["1549",2527,24],["1550",2528,18]]){recipe(T+id,rid,[[T+"1552",n]],"Terraria/MythrilAnvil",V+"Shroomite_armor","쉬루마이트 주괴 "+n+" · 플랜테라 이후",[wall,plantera]);proofs[T+id].requiresAny=[T+"525",T+"1220"];}
const armorV142B=[
 ["summon","으스스한 소환사 세트",["1832","1833","1834"].map(k=>T+k),"미니언 피해 중심 · 호박 달 재료 750개 필요",null,plantera],
 ["summon","수심 군단장 소환사 세트",["FathomSwarmerVisage","FathomSwarmerBreastplate","FathomSwarmerBoots"].map(k=>C+k),"소환 피해 및 미니언 슬롯 강화 · 액체 속 추가 효과는 지상 전투에서 가정하지 않음",null,lev],
 ["magic","유령 마스크 세트 · 공격형",["2189","1504","1505"].map(k=>T+k),"마법 명중 시 추가 공격 효과",null,plantera],
 ["magic","유령 후드 세트 · 회복형",["1503","1504","1505"].map(k=>T+k),"공격력 감소를 감수하고 회복 효과 활용",null,plantera],
 ["ranged","쉬루마이트 헤드기어 · 화살/말뚝",["1546","1549","1550"].map(k=>T+k),"활·화살 및 말뚝 강화",["arrow","stake"],plantera],
 ["ranged","쉬루마이트 마스크 · 총알",["1547","1549","1550"].map(k=>T+k),"총기·총알 강화",["bullet"],plantera],
 ["ranged","쉬루마이트 헬멧 · 기타 원거리",["1548","1549","1550"].map(k=>T+k),"다트·로켓 등 기타 비소모성 원거리 무기 강화",["other"],plantera]
];
for(const [job,label,ids,note,ammo,gate] of armorV142B){
 armorClass(ids[0],job);
 for(const target of [lev,aureus,golem,pbg,empress,fishron,rav,cult,deus,moon]){
  const r=hardRecords[target];if(!r.allowed.includes(gate))continue;
  r.armor[job].unshift({label,ids,note,ammo});r.revision="V142-B";
 }
}

// Whole-scope gear completion: independent runtime damage-class check and original recipes.
// Additional choices are alternatives, not measured rankings. Existing proof gates remain mandatory.
const batchEarly=[king,desert,eye,crab,eow,brain,hive,perf,bee,deer,skel,slime,wall];
const batchEarlyHard=[queen,cryo,...mechs,aquatic,brim,clone,plantera];
const batchLateHard=[lev,aureus,golem,pbg,empress,fishron,rav,cult,deus,moon];
const batchPostEarly=[guardians,folly,prov,weaver,voidBoss,signus];
const batchPostLate=[polter,oldDuke,dog];
const batchGearRows=[
 ["IronFrancisca","rogue",[king,desert,eye,crab,eow,brain],"초기 철 광석 월드의 제작 대안"],
 ["LeadTomahawk","rogue",[king,desert,eye,crab,eow,brain],"초기 납 광석 월드의 제작 대안"],
 ["BelladonnaSpiritStaff","summon",batchEarly,"정글 탐색 후 제작하는 소환 무기"],
 ["FishboneBoomerang","rogue",[eye,crab,eow,brain,hive,perf,bee,deer,skel,slime,wall],"사막의 무법자 이후 바다 재료 제작"],
 ["VileFeeder","summon",[hive,bee,deer,skel,slime,wall],"오염지대 보스 이후 소환 대안"],
 ["ScabRipper","summon",[perf,bee,deer,skel,slime,wall],"진홍지대 보스 이후 소환 대안"],
 ["StaffOfNecrosteocytes","summon",[slime,wall],"던전 사냥으로 얻는 소환 대안"],
 ["EnchantedAxe","rogue",[slime,wall],"던전 재료를 이용한 제작 대안"],
 ["LunarianBow","ranged",[wall,queen,cryo,...mechs],"슬라임 갓 이후 기존 활을 합성하는 원거리 대안"],
 ["EyeOfNight","summon",[wall,queen,cryo,...mechs],"슬라임 갓 이후 기존 소환 무기를 합성하는 대안"],
 ["NightsRay","magic",[wall,queen,cryo,...mechs],"일반 시드에서 슬라임 갓 이후 제작하는 대안"],
 ["BlackHawkRemote","summon",batchEarlyHard,"월 오브 플레시 보상 · 빠른 표적 추적 비교"],
 ["Equanimity","rogue",batchEarlyHard,"하드모드 재료와 기존 부메랑을 합성"],
 ["Brimblade","rogue",batchEarlyHard,"하드모드 모루 및 부정한 코어 제작 경로"],
 ["FlarefrostBlade","melee",[...mechs,aquatic,brim,clone,plantera],"크라이오젠 이후 재료 제작 대안"],
 ["EntropicClaymore","melee",[moon,...batchPostEarly],"멜드 재료 확보 후 제작 대안"],
 ["Lightspeed","melee",batchPostEarly,"직접 타격형 무기 · 접촉 위험을 고려"],
 ["PlanetaryAnnihilation","ranged",batchPostEarly,"문 로드 이후 제작 활 · 일반 나무 화살 운용 참고"],
 ["Nucleosynthesis","magic",batchPostEarly,"문 로드 이후 제작 마법 대안"],
 ["LegionofCelestia","summon",batchPostEarly,"기존 소환 무기와 문 로드 이후 재료 합성"],
 ["ReboundingRainbow","rogue",batchPostEarly,"문 로드 이후 제작 로그 대안"],
 ["Terratomere","melee",[weaver,voidBoss,signus,...batchPostLate],"프로비던스 이후 율리블룸 재료 제작"],
 ["Cosmilamp","summon",[weaver,voidBoss,polter,oldDuke,dog],"시그너스 선행 보상"],
 ["CadaverousCarrion","summon",[dog],"늙은 공작 선행 보상"],
 ["FetidEmesis","ranged",[dog],"늙은 공작 선행 보상"],
 ["ToxicantTwister","rogue",[dog],"늙은 공작 선행 보상"],
 ["TheObliterator","melee",[yharon],"신들의 포식자 선행 보상 · 요요 사거리 비교"],
 ["CosmicDischarge","melee",[yharon],"신들의 포식자 선행 보상 · 별도 희귀 획득"]
];
for(const [key,job,targets,reason] of batchGearRows){
 const id=C+key,p=proofs[id];if(!p)throw Error("Missing batch proof "+id);
 for(const target of targets){const r=records[target]||hardRecords[target];if(!r||target===p.npc&&p.kind==="bossDrop"||(p.prerequisites||[]).some(g=>g===target||!r.allowed.includes(g)))continue;
 const profile=r.weapons[job];if(Object.values(profile).flat().includes(id))continue;
 profile.alternative.push(id);
 r.weaponReview={...(r.weaponReview||{}),[id]:{role:"획득 경로가 있는 추가 대안",reason:reason+" · 실제 획득 조건을 충족하는 경우만 표시. 실측 성능 순위 미확정.",source:p.source}};
 }
}
// Integrated omission review: original game_ko 2.2.4 damageClass and tooltips; existing route evidence.
// Alternatives, not measured rankings. Keep the runtime proof and condition filters.
const integratedOmissionRows=[["CalamityMod/InfernalRift","magic",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"적중 시 추가 칼날 생성 · 스코리아 주괴 제작 조건"],["CalamityMod/Lucrecia","melee",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"검신 타격으로 에너지 충전, 우클릭 혜성 · 접촉 위험 고려"],["CalamityMod/PhantasmalFury","magic",["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"폭발 후 분열하는 환영 구체 · 파멸의 영혼 제작 조건"],["CalamityMod/ProfanedPartisan","rogue",["CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence"],"명중 시 작은 창 생성 · 스텔스 타격 후 별 파편"],["CalamityMod/ShadowboltStaff","magic",["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"반사 및 관통 시 피해가 증가하는 광선 · 열린 아레나에서는 반사 이점 제한"],["CalamityMod/TheBallista","ranged",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"나무 화살을 방어력 감소 및 파편을 발생시키는 거대 화살로 변환"],["CalamityMod/UltraLiquidator","magic",["CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence"],"적중 시 추가 칼날 생성 · 문 로드 이후 제작 경로"],["CalamityMod/Vega","rogue",["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"별 파편 및 스타버스트 생성, 20개 소모 우클릭 스텔스 공격"],["CalamityMod/VenusianTrident","magic",["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"폭발 후 불과 용암 파편 · 폴터가스트 및 시그너스 선행 조건"],["Terraria/items/113","magic",["CalamityMod/SlimeGodCore","Terraria/npcs/113"],"조종 가능한 미사일 · 던전 상자 획득, 상위 무기 제작 전 대안"],["Terraria/items/1130","ranged",["Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"],"소모성 폭발 및 벌 공격 · 여왕벌 선행 보상, 충분한 수량 필요"],["Terraria/items/1256","magic",["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon"],"피의 비 구름 지속 공격 · 진홍지대 획득 경로 및 보조 공격용"],["Terraria/items/1444","magic",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"벽에서 반사되는 광선 · 플랜테라 이후 던전"],["Terraria/items/1445","magic",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"지옥불 폭발 화염구 · 플랜테라 이후 던전"],["Terraria/items/1446","magic",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"표적을 추격하는 영혼 · 플랜테라 이후 던전"],["Terraria/items/157","magic",["CalamityMod/SlimeGodCore","Terraria/npcs/113"],"물줄기 공격 · 일반 시드 던전 상자 경로, 공격 거리 고려"],["Terraria/items/164","ranged",["CalamityMod/SlimeGodCore","Terraria/npcs/113"],"총알을 사용하는 권총 · 피닉스 블래스터 제작 전 임시 대안"],["Terraria/items/273","melee",["Terraria/npcs/113","Terraria/npcs/657","CalamityMod/Cryogen"],"트루 밀리 피해 유형 · 정화된 젤 필요, 접촉 위험 고려"],["Terraria/items/3069","magic",["Terraria/npcs/50","CalamityMod/DesertScourgeHead"],"초기 작은 불꽃 공격 · 더 나은 무기를 얻기 전 임시 선택"],["Terraria/items/3377","magic",["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon"],"호박석 지팡이 제작 대안 · 화석 및 호박 확보 필요"],["Terraria/items/3787","magic",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127"],"하드모드 제작 마법 무기 · 빛의 영혼 및 모루 필요"],["Terraria/items/5147","magic",["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4"],"작은 서리 공격 · 초기 제작 대안, 얼음 횃불 99개 필요"],["Terraria/items/64","magic",["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon"],"가시 공격 · 오염지대 획득 경로, 짧은 사거리 고려"],["Terraria/items/682","ranged",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127"],"화살을 사용하는 골수 활 · 하드모드 스켈레톤 궁수 희귀 드롭"]];
for(const [id,job,targets,note] of integratedOmissionRows){
 const p=proofs[id];if(!p)throw Error('Missing reviewed weapon proof '+id);
 for(const boss of targets){const r=records[boss]||hardRecords[boss];if(!r||!r.weapons[job]||p.kind==='bossDrop'&&p.npc===boss)throw Error('Invalid reviewed weapon target '+boss+' '+id);
 const profile=r.weapons[job];if(!Object.values(profile).flat().includes(id))profile.alternative.push(id);
 r.weaponReview={...(r.weaponReview||{}),[id]:{role:'시기별 추가 대안',reason:note+' · 실측 DPS 순위 미확정.',source:p.source}};
 }
}
// Integrated stage-gap review: near-stage alternatives and optional boss order.
// Targets derive from persisted actual catalog route evidence, not a global DPS claim.
const stageGapRows=[["CalamityMod/EyeOfNight","summon",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127"],"하드모드 신규 소환 무기 전환 전 · 기존 소환수 활용"],["CalamityMod/LunarianBow","ranged",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127"],"한 번에 화살 2발 · 하드모드 활 전환 전 기존 활 활용"],["CalamityMod/NightsRay","magic",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127"],"일반 시드에서 얻은 기존 광선 무기 · 하드모드 마법 무기 전환 전"],["CalamityMod/OverloadedBlaster","ranged",["Terraria/npcs/657","CalamityMod/Cryogen"],"슬라임 갓 이후 확보한 원거리 무기 · 하드모드 신규 무기 전환 전"],["CalamityMod/BlightedSlimeStaff","summon",["Terraria/npcs/657","CalamityMod/Cryogen"],"기존 소환 무기 활용 · 하드모드 신규 소환 무기 전환 전"],["CalamityMod/DaedalusGolemStaff","summon",["Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"크라이오젠 및 기계 보스 2종 선행 조건 · 골렘 병사의 원거리 공격"],["CalamityMod/ForgottenApexWand","summon",["Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 2종 선행 조건 · 광물 상어 소환"],["CalamityMod/IgneousExaltation","summon",["Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 1종 선행 조건 · 슬롯이 찼을 때 칼날 발사"],["CalamityMod/OrthoceraShell","summon",["Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/BrimstoneElemental","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"수중의 무법자 선행 · 센트리 슬롯 보조 공격"],["CalamityMod/SpearofPaleolith","rogue",["Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 2종 선행 조건 · 스텔스 타격 시 추가 화석 파편"],["CalamityMod/FlarefrostBlade","melee",["Terraria/npcs/657","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"크라이오젠 이후 제작 · 유도 화염서리 투사체"],["CalamityMod/ValkyrieRay","magic",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone"],"기계 보스 3종 선행 조건 · 광선 공격"],["Terraria/items/2535","summon",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"쌍둥이 선행 후 제작 · 남은 기계 보스 또는 선택 보스 대안"],["Terraria/items/4758","summon",["CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone"],"퀸 슬라임 선행 보상 · 방어력 관통 소환 무기 대안"],["Terraria/items/4911","summon",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"초기 하드모드 채찍 · 미니언과 병행"],["Terraria/items/495","magic",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"쌍둥이 선행 후 제작 · 남은 기계 보스 및 선택 보스"],["Terraria/items/1244","magic",["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/127","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"],"비 오는 날 얻는 설치형 지속 공격 · 고정된 표적에 보조 활용"],["Terraria/items/272","magic",["CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668"],"지옥 악마 선택 파밍 · 지옥 탐험 부담 고려"],["Terraria/items/3852","magic",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"기계 보스 1종 선행 및 고대의 군단 2단계 · 선택 파밍"],["Terraria/items/3854","ranged",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"기계 보스 1종 선행 및 고대의 군단 2단계 · 선택 파밍"],["CalamityMod/Brimlance","melee",["CalamityMod/CalamitasClone","Terraria/npcs/262"],"브림스톤 엘레멘탈 선행 보상 · 근접 대안"],["CalamityMod/Hellborn","ranged",["CalamityMod/CalamitasClone","Terraria/npcs/262"],"브림스톤 엘레멘탈 선행 보상 · 원거리 대안"],["CalamityMod/SeethingDischarge","magic",["CalamityMod/CalamitasClone","Terraria/npcs/262"],"브림스톤 엘레멘탈 선행 보상 · 마법 대안"],["CalamityMod/BladedgeRailbow","ranged",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 다년생 주괴 제작 활"],["CalamityMod/VernalBolter","ranged",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 제작 · 원거리 대안"],["CalamityMod/Photosynthesis","magic",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 제작 · 마법 대안"],["CalamityMod/SamsaraSlicer","rogue",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 제작 · 로그 대안"],["CalamityMod/PlantationStaff","summon",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 제작 · 소환체 한 마리, 슬롯 부담 및 추적 비교"],["CalamityMod/ViralSprout","summon",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 제작 · 영혼 수에 따라 디버프 강화"],["CalamityMod/BlossomFlux","ranged",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 희귀 보상 · 이미 확보했다면 활용"],["CalamityMod/DefectiveSphere","rogue",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"플랜테라 이후 일식 파밍 대안"],["CalamityMod/BorealisBomber","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"아스트럼 아우레우스 선행 보상 · 소환수 슬롯을 사용하지 않는 보조 공격"],["CalamityMod/DreadmineStaff","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"레비아탄과 아나히타 선행 · 센트리 기뢰 공격"],["CalamityMod/HivePod","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"아스트럼 아우레우스 선행 · 센트리 및 감염 디버프"],["CalamityMod/ResurrectionButterfly","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"골렘 등 선행 조건 및 제작 재료 충족 · 나비 한 쌍 소환"],["CalamityMod/UndinesRetribution","magic",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"레비아탄과 아나히타 선행 · 적을 추적하는 창 다발"],["CalamityMod/SandSharknadoStaff","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 제작 · 소환 대안"],["CalamityMod/EntropicClaymore","melee",["CalamityMod/AstrumDeusHead"],"멜드 재료 제작 · 적 또는 커서 추적 플라즈마"],["CalamityMod/DazzlingStabberStaff","summon",["CalamityMod/StormWeaverHead"],"프로비던스 선행 보상 · 단검 세 종류 소환"],["CalamityMod/TheMutilator","melee",["CalamityMod/StormWeaverHead"],"프로비던스 이후 혈석 제작 · 직접 타격과 혈액구 효과"]];
for(const [id,job,targets,note] of stageGapRows){
 const p=proofs[id];if(!p)throw Error('Missing stage gap proof '+id);
 for(const boss of targets){const r=records[boss]||hardRecords[boss];if(!r||!r.weapons[job]||p.kind==='bossDrop'&&p.npc===boss)throw Error('Invalid stage gap '+boss+' '+id);
 const profile=r.weapons[job];if(!Object.values(profile).flat().includes(id))profile.alternative.push(id);
 r.weaponReview={...(r.weaponReview||{}),[id]:{role:'진행 분기·시기별 추가 대안',reason:note+' · 실제 획득 조건에 따라 표시, 실측 DPS 순위 미확정.',source:p.source}};
 }
}
// Remaining baseline omission review: targeted stage alternatives; no indiscriminate copying.
const finalStageGapRows=[["CalamityMod/AbyssalTome","magic",["Terraria/npcs/657","CalamityMod/Cryogen"],"슬라임 갓 이후 확보한 무기 · 하드모드 마법 무기 교체 전"],["CalamityMod/Archerfish","ranged",["Terraria/npcs/657","CalamityMod/Cryogen"],"심연 상자에서 이미 확보했다면 하드모드 초기 임시 대안"],["CalamityMod/BlackAnurian","magic",["Terraria/npcs/657","CalamityMod/Cryogen"],"심연 상자에서 이미 확보했다면 하드모드 초기 임시 대안"],["CalamityMod/BlackHawkRemote","summon",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"월 오브 플레시 이후 확보한 소환 무기 · 플랜테라 이후 무기로 전환 전"],["CalamityMod/Brimblade","rogue",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"기존 하드모드 제작 로그 무기 · 플랜테라 이후 교체 전"],["CalamityMod/CadaverousCarrion","summon",["CalamityMod/Yharon"],"늙은 공작 선행 보상 · 신들의 포식자 이후 무기 확보 전"],["CalamityMod/CosmicDischarge","melee",["CalamityMod/AresBody","CalamityMod/SupremeCalamitas"],"신들의 포식자 선행 보상 · 야론 이후 장비 확보 전"],["CalamityMod/Cosmilamp","summon",["CalamityMod/Yharon"],"시그너스 보상 · 기존 소환수 활용 대안"],["CalamityMod/DormantBrimseeker","summon",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"브림스톤 엘레멘탈 보상 · 이전 단계에서 확보한 경우"],["CalamityMod/EldritchTome","magic",["Terraria/npcs/657","CalamityMod/Cryogen"],"슬라임 갓 이후 확보한 무기 · 하드모드 마법 무기 교체 전"],["CalamityMod/EnchantedAxe","rogue",["Terraria/npcs/657","CalamityMod/Cryogen"],"기존 던전 재료 제작 무기 · 하드모드 교체 전"],["CalamityMod/Equanimity","rogue",["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245"],"기존 하드모드 제작 로그 무기 · 플랜테라 이후 교체 전"],["CalamityMod/FetidEmesis","ranged",["CalamityMod/Yharon"],"늙은 공작 선행 보상 · 신들의 포식자 이후 무기 확보 전"],["CalamityMod/HerringStaff","summon",["Terraria/npcs/657","CalamityMod/Cryogen"],"심연 상자에서 이미 확보한 소환수 · 하드모드 초기 임시 대안"],["CalamityMod/LegionofCelestia","summon",["CalamityMod/Polterghast","CalamityMod/OldDuke"],"문 로드 이후 제작 · 폴터가스트 및 늙은 공작 단계 대안"],["CalamityMod/Lightspeed","melee",["CalamityMod/Polterghast","CalamityMod/OldDuke"],"문 로드 이후 제작 · 직접 타격 위험 고려"],["CalamityMod/Lionfish","rogue",["Terraria/npcs/657","CalamityMod/Cryogen"],"심연 상자에서 이미 확보한 로그 무기 · 초기 임시 대안"],["CalamityMod/Nucleosynthesis","magic",["CalamityMod/Polterghast","CalamityMod/OldDuke"],"문 로드 이후 제작 · 마법 대안"],["CalamityMod/PlanetaryAnnihilation","ranged",["CalamityMod/Polterghast","CalamityMod/OldDuke"],"문 로드 이후 제작 활 · 원거리 대안"],["CalamityMod/ReboundingRainbow","rogue",["CalamityMod/Polterghast","CalamityMod/OldDuke"],"문 로드 이후 제작 · 로그 대안"],["CalamityMod/StaffOfNecrosteocytes","summon",["Terraria/npcs/657","CalamityMod/Cryogen"],"던전에서 이미 확보한 소환수 · 하드모드 초기 임시 대안"],["CalamityMod/Terratomere","melee",["CalamityMod/Yharon"],"프로비던스 이후 제작 · 신들의 포식자 이후 장비 확보 전"],["CalamityMod/TheObliterator","melee",["CalamityMod/AresBody","CalamityMod/SupremeCalamitas"],"신들의 포식자 선행 보상 · 야론 이후 장비 확보 전"],["CalamityMod/ToxicantTwister","rogue",["CalamityMod/Yharon"],"늙은 공작 선행 보상 · 신들의 포식자 이후 무기 확보 전"],["Terraria/items/1228","melee",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 3종을 먼저 처치한 경우 · 녹조류 주괴 제작"],["Terraria/items/1229","ranged",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 3종을 먼저 처치한 경우 · 녹조류 주괴 제작"],["Terraria/items/1260","magic",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 신성 상자에서 이미 확보한 경우"],["Terraria/items/1569","melee",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 진홍 상자에서 이미 확보한 경우"],["Terraria/items/1572","summon",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 얼음 상자에서 이미 확보한 경우"],["Terraria/items/1801","magic",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"호박 달 이벤트 파밍 · 문 로드 전 대안"],["Terraria/items/1802","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"호박 달 이벤트 파밍 · 문 로드 전 소환 대안"],["Terraria/items/1930","magic",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"서리 달 이벤트 파밍 · 문 로드 전 대안"],["Terraria/items/2749","summon",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"골렘 이후 화성의 광기 보상 · 문 로드 전 소환 대안"],["Terraria/items/2882","magic",["CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"골렘 이후 화성의 광기 희귀 보상 · 문 로드 전 마법 대안"],["Terraria/items/368","melee",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 3종을 먼저 처치한 경우 · 신성한 주괴 제작"],["Terraria/items/4607","summon",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 사막 상자에서 이미 확보한 경우"],["Terraria/items/4678","summon",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 3종을 먼저 처치한 경우 · 신성한 주괴 제작"],["Terraria/items/4679","summon",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"플랜테라 이후 던전에서 이미 확보한 소환 무기"],["Terraria/items/578","ranged",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"기계 보스 3종을 먼저 처치한 경우 · 신성한 주괴 제작"],["Terraria/items/674","melee",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"],"기계 보스 3종을 먼저 처치한 경우 · 진정한 엑스칼리버 제작"],["Terraria/items/675","melee",["Terraria/npcs/657","CalamityMod/Cryogen","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"],"기계 보스 3종 선행 · 진정한 밤의 칼날 제작"],["Terraria/items/757","melee",["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"기존 테라 블레이드 제작 조건 충족 시 · 문 로드 전 대안"]];
for(const [id,job,targets,note] of finalStageGapRows){
 const p=proofs[id];if(!p)throw Error('Missing final stage proof '+id);
 for(const boss of targets){const r=records[boss]||hardRecords[boss];if(!r||!r.weapons[job]||p.kind==='bossDrop'&&p.npc===boss)throw Error('Invalid final stage gap '+boss+' '+id);
 const profile=r.weapons[job];if(!Object.values(profile).flat().includes(id))profile.alternative.push(id);
 r.weaponReview={...(r.weaponReview||{}),[id]:{role:'진행 분기·시기별 추가 대안',reason:note+' · 실측 DPS 순위 미확정.',source:p.source}};
 }
}
// Original game_ko recipe indices and game_loot source rows; no inferred rates.
bossdrop(T+"2431",bee,T+"3322",V+"Bee_Wax","여왕벌 처치 보상 · 클래식 직접 / 전문가 이상 가방");
drop(T+"1328",N+"153",V+"Turtle_Shell","하드모드 정글 거대 거북이 드롭 · 황산 바다 별도 경로는 이 제작 근거에 사용하지 않음",false,[wall]);
natural(T+"2503",V+"Boreal_Wood","설원 나무 벌목");
// Runtime tooltip evidence: Frost Flare has offense/survival by health; Rose Stone summons an offensive minion.
accessoryMeta[C+"FrostFlare"].reason="체력 50% 이상 공격 보조, 미만 방어·이동 보조 · 냉기 디버프 저항";
accessoryMeta[C+"FrostFlare"].secondaryRoles=["offense","speed"];
accessoryMeta[C+"RoseStone"].role="offense";
accessoryMeta[C+"RoseStone"].reason="브림스톤 엘레멘탈 공격 소환체 · 소환 피해 보너스의 영향, 직접적인 방어 효과 아님";
const batchArmor=[
 ["magic","정글 마법 방어구",[[T+"228",2346,[[T+"331",8]]],[T+"229",2347,[[T+"331",16],[T+"209",10]]],[T+"230",2348,[[T+"331",8],[T+"210",2]]]],A,V+"Jungle_armor",[],batchEarly,"초기 마법 피해 및 마나 운용 대안"],
 ["ranged","네크로 원거리 방어구",[[T+"151",2337,[[T+"154",40],[T+"150",40]]],[T+"152",2338,[[T+"154",60],[T+"150",50]]],[T+"153",2339,[[T+"154",50],[T+"150",45]]]],WB,V+"Necro_armor",[skel],[slime,wall],"스켈레트론 이후 원거리 전용 대안"],
 ["summon","벌 소환사 방어구",[[T+"2361",2350,[[T+"2431",8]]],[T+"2362",2351,[[T+"2431",12]]],[T+"2363",2352,[[T+"2431",10]]]],A,V+"Bee_armor",[bee],[deer,skel,slime,wall],"여왕벌 이후 소환 피해와 미니언 운용 대안"],
 ["ranged","설원의 무법자 원거리 방어구",[[C+"SnowRuffianMask",3352,[[T+"2503",10],[T+"225",4],[T+"5070",1]]],[C+"SnowRuffianChestplate",3353,[[T+"2503",20],[T+"225",6],[T+"5070",2]]],[C+"SnowRuffianGreaves",3354,[[T+"2503",15],[T+"225",5],[T+"5070",1]]]],A,W+"Snow_Ruffian_armor",[],batchEarly,"초기 원거리 전용 제작 대안 · 2.1 이후 직업 변경"],
 ["melee","거북 근접 방어구",[[T+"1316",2516,[[T+"1006",12],[T+"1328",1]]],[T+"1317",2517,[[T+"1006",24],[T+"1328",1]]],[T+"1318",2518,[[T+"1006",18],[T+"1328",1]]]],"Terraria/MythrilAnvil",V+"Turtle_armor",[wall],[clone,plantera,...batchLateHard],"기계 보스 3종 이후 녹조류와 거북 등껍질 · 방어 중심 대안"]
];
for(const [job,label,parts,station,url,gates,targets,note] of batchArmor){
 const ids=parts.map(x=>x[0]);armorClass(ids[0],job);
 for(const [id,rid,ingredients] of parts){recipe(id,rid,ingredients,station,url,note,gates);if(station==="Terraria/MythrilAnvil")proofs[id].requiresAny=[T+"525",T+"1220"];}
 for(const target of targets){const r=records[target]||hardRecords[target];if(!r||gates.some(g=>!r.allowed.includes(g)))continue;if(!r.armor[job].some(a=>a.ids[0]===ids[0]))r.armor[job].push({label,ids,note});}
}


// Entire roster support consumables: raw game_ko recipe records, documented gathering routes.
for(const [id,slug,note] of [
 ["314","Moonglow","밤에 정글에서 달빛꽃 채집"],["2358","Shiverthorn","설원에서 서리가시 채집"],["317","Waterleaf","사막에서 물잎 채집"],
 ["316","Deathweed","오염지대 또는 진홍지대에서 사망초 채집"],["2303","Armored_Cavefish","지하 동굴에서 낚시"],
 ["2310","Prismite","하드모드 신성지대 낚시"],["2319","Hemopiranha","진홍지대 낚시"],["2318","Ebonkoi","오염지대 낚시"],
 ["2305","Crimson_Tigerfish","진홍지대 낚시"],["2313","Double_Cod","정글 지표 낚시"],["2311","Variegated_Lardfish","지하 정글 낚시"],
 ["318","Fireblossom","지옥에서 화염초 채집"]
])if(!proofs[T+id])natural(T+id,V+slug,note);
proofs[T+"2310"].prerequisites=[wall];
const potionRows=[
 ["2346",254,["126","2303","315"],"Endurance_Potion","피해 감소 보조 · 동굴 낚시 재료",[],"all"],
 ["2345",252,["126","2310","314","2358","317"],"Lifeforce_Potion","최대 체력 증가 · 하드모드 신성지대 낚시",[wall],"hard"],
 ["2347",258,["126","2319","316"],"Rage_Potion","치명타 보조 · 진홍지대 낚시",[],"all"],
 ["2349",260,["126","2318","316"],"Wrath_Potion","공격 피해 보조 · 오염지대 낚시",[],"all"],
 ["2323",244,["126","2305","313"],"Heartreach_Potion","하트 수집 거리 보조 · 진홍지대 낚시",[],"all"],
 ["303",222,["126","313","38"],"Archery_Potion","활·화살 운용용",[],"ranged"],
 ["2344",250,["126","2313","314"],"Ammo_Reservation_Potion","탄약 소모 감소 · 정글 낚시",[],"ranged"],
 ["294",202,["126","314","316","75"],"Magic_Power_Potion","마법 공격력 보조",[],"magic"],
 ["293",200,["126","314","313","75"],"Mana_Regeneration_Potion","마나 회복 보조",[],"magic"],
 ["2328",248,["126","2311","314"],"Summoning_Potion","미니언 최대 수 보조 · 지하 정글 낚시",[],"summon"],
 ["295",204,["126","313","315","320"],"Featherfall_Potion","낙하 제어 · 이동 감각이 달라지므로 연습 후 사용",[],"mobility"],
 ["288",189,["126","318","317","173"],"Obsidian_Skin_Potion","용암 안전 보조 · 모든 화염 공격 면역 아님",[],"lava"]
];
for(const [id,rid,ingredients,slug,note,gates] of potionRows)recipe(T+id,rid,ingredients.map(k=>[T+k,1]),B,V+slug,note,gates);
recipe(T+"3544",183,[[T+"499",4],[T+"3457",1],[T+"3458",1],[T+"3459",1],[T+"3456",1]],B,V+"Super_Healing_Potion","상급 치유 물약 4 + 천체 파편 4종 · 4개 생산",[wall],4);
recipe(C+"SupremeHealingPotion",4409,[[T+"3544",4],[C+"Bloodstone",3]],B,W+"Supreme_Healing_Potion","슈퍼 치유 물약 4 + 혈석 3 · 프로비던스 이후",[prov],4);
recipe(C+"OmegaHealingPotion",4398,[[C+"SupremeHealingPotion",20],[C+"AscendantSpiritEssence",1]],B,W+"Omega_Healing_Potion","최상급 치유 물약 20 + 승천한 영혼 정수 1 · 20개 생산",[dog],20);
for(const [boss,r] of Object.entries({...records,...hardRecords})){
 r.classBuffs=Object.fromEntries(jobs.map(j=>[j,potionRows.filter(x=>x[6]===j).map(x=>T+x[0])]));
 const general=potionRows.filter(x=>x[6]==="all"||x[6]==="hard"&&r.hardmode||x[6]==="mobility"&&r.hardmode||x[6]==="lava"&&[wall,brim,prov,signus].includes(boss)).map(x=>T+x[0]);
 r.buffs=[...new Set([...r.buffs,...general])];
 if(boss===moon||r.postMoon)r.healing=[...new Set([T+"3544",...r.healing])];
 if(r.postMoon&&r.allowed.includes(prov))r.healing=[...new Set([C+"SupremeHealingPotion",...r.healing])];
 if(r.postMoon&&r.allowed.includes(dog))r.healing=[...new Set([C+"OmegaHealingPotion",...r.healing])];
}

function armorWeaponFit(set,job,type="any"){return job!=="ranged"||type==="any"||!set.ammo||set.ammo.includes(type);}
const commonArmorHeads=new Set([T+"92",T+"696",T+"102",T+"792",T+"4982",C+"AstralHelm",C+"ReaverHeadTank",C+"ReaverHeadMobility"]);
function armorRole(set,job){
 const head=set.ids[0],owner=armorHeadClasses[head];
 if(owner)return owner===job?"class":"wrong-class";
 if(commonArmorHeads.has(head))return "common";
 return "unreviewed";
}
for(const r of Object.values({...records,...hardRecords}))for(const job of jobs){
 const sets=r.armor[job];r.armor[job]=[...sets.filter(a=>armorRole(a,job)==="class"),...sets.filter(a=>armorRole(a,job)==="common"),...sets.filter(a=>armorRole(a,job)==="unreviewed")];
 // Record role explicitly without claiming an unmeasured DPS order within a class.
 for(const a of r.armor[job])a.role=armorRole(a,job);
}
// Batch candidates use actual static tooltip effects and existing route proofs; conservative family separation.
for(const [id,role,j,reason,family] of [["Terraria/items/938","survival","all","넉백 면역 · 팀원 피해 흡수는 멀티플레이 전용","shield"],["Terraria/items/1253","survival","all","체력 50% 이하에서 피해 감소 25% · 상시 효과 아님","shield"],["Terraria/items/3997","survival","all","넉백 면역 및 체력 50% 이하 피해 감소 25% · 팀원 피해 흡수는 멀티플레이 전용","shield"],["Terraria/items/1290","speed","all","피격 시 이동 속도 증가 · 상시 속도 증가 아님","honey"],["Terraria/items/1578","survival","all","피격 시 꿀 버프와 벌 방출, 이동 속도 증가","honey"],["CalamityMod/DeificAmulet","survival","all","피격 무적시간 증가 및 잃은 체력에 비례한 추가 무적시간 · 피격 반응 보조","honey"],["Terraria/items/857","vertical","all","추가 점프 · 피라미드 또는 낚시 획득 경로","balloon"],["Terraria/items/987","vertical","all","추가 점프 · 설원 상자 또는 낚시 획득 경로","balloon"],["Terraria/items/1163","vertical","all","추가 점프 및 점프 높이 증가","balloon"],["Terraria/items/983","vertical","all","추가 점프 및 점프 높이 증가","balloon"]])meta(id,role,j==="all"?all:[j],reason,"farm",family);
accessoryMeta[T+"3997"].upgrade=true;accessoryMeta[T+"3997"].upgradeRank=2;
accessoryMeta[C+"DeificAmulet"].upgrade=true;accessoryMeta[C+"DeificAmulet"].upgradeRank=2;
accessoryMeta[C+"RoseStone"].reason="브림스톤 엘레멘탈 공격 소환체 제공 · 소환 피해 보너스 적용 여부 미검증";
accessoryMeta[C+"RuinMedallion"].reason="스텔스 일격 시 최대 스텔스의 75% 소모 · 로그 공격력 및 치명타 확률 6% 증가 (정적 툴팁)";
accessoryMeta[C+"BloodyWormScarf"].reason="근접 공격력 및 피해 감소 10% (정적 툴팁)";
accessoryMeta[C+"StarTaintedGenerator"].reason="미니언 슬롯 +2, 소환 공격력 +7%, 아스트랄 폭발 · 하위 아이템 효과 중첩 제한 (정적 툴팁)";

// Integrated review found one roadmap-only hidden boss. The supported loadout is the recommended endgame route, not early hardmode challenge.
const wyrm=C+"PrimordialWyrmHead";
labels[wyrm]="원시 고룡";
const wyrmRecord=JSON.parse(JSON.stringify(hardRecords[scal]));
Object.assign(wyrmRecord,{revision:"통합 검수",source:W+"Primordial_Wyrm",allowed:[...new Set([...hardRecords[scal].allowed,...hardRecords[exo].allowed,exo,scal])].filter(id=>id!==wyrm),gateLabels:labels,
 spawn:"심연에서 혼돈 상태(Chaos State)가 적용되면 등장합니다. 불화의 지팡이 등 혼돈 상태를 부여하는 순간이동 도구가 원인입니다. 멀티플레이는 모든 플레이어가 같은 심연 층에 있을 때 적어도 한 명에게 혼돈 상태가 있어야 합니다.",
 route:"숨겨진 선택 보스. 최종 보스 2종 이후 도전을 권장하지만 엑소 메카·슈프림 칼라미타스 처치가 소환의 필수 조건은 아닙니다. 이 페이지의 장비·슬롯 계산은 권장 엔드게임 경로만 지원하며 조기 하드모드 도전 세팅은 검증하지 않았습니다.",
 pattern:["심연 4층 이외에서는 격노하므로 4층의 이동 공간에서 머리와 몸통의 교차 경로를 피하세요.","회전하며 몸통에서 발사하는 투사체와 번개·얼음 투사체의 빈 공간을 확인하세요. 소환 적에 갇히지 않게 이동 경로를 확보합니다.","전투 종료 후 혼돈 상태가 남아 있으면 다시 소환될 수 있으므로 상태를 확인하세요."],
 arena:"심연 4층의 넓은 공간에서 호흡·수중 이동 수단과 시야를 확보합니다. 다른 층으로 이탈하면 격노하는 점에 주의하세요.",
 revenge:"정확한 난이도별 공격 횟수·간격은 2.2.4 실측 미확인. 머리 위치와 탄막 사이의 여유를 확인하세요.",
 death:"고정 이동 반복보다 머리의 위치와 회전 투사체를 관찰하며 다음 회피 경로를 남기세요. 2.2.4 실전 성능 미검증.",
 classTips:{melee:"긴 몸통에 대한 투사체 공격과 접촉 피해 위험을 비교하세요.",ranged:"관통과 추적 능력, 탄약 보급을 비교하세요.",magic:"관통·지속 공격을 비교하면서 이동 중 마나를 관리하세요.",summon:"수중에서 긴 몸통을 추적할 수 있는 소환체를 비교하세요.",rogue:"관통 및 스텔스 일격의 실제 명중을 비교하세요."}});
for(const j of jobs){for(const t of ["standard","farm","alternative"])wyrmRecord.weapons[j][t]=[...new Set([...hardRecords[scal].weapons[j][t],...hardRecords[exo].weapons[j][t]])];const seen=new Set(wyrmRecord.armor[j].map(a=>a.ids.join("|")));for(const a of hardRecords[exo].armor[j])if(!seen.has(a.ids.join("|"))){wyrmRecord.armor[j].push(JSON.parse(JSON.stringify(a)));seen.add(a.ids.join("|"));}}
wyrmRecord.weaponReview={...hardRecords[exo].weaponReview,...hardRecords[scal].weaponReview};
hardRecords[wyrm]=wyrmRecord;

// Integrated accessory review: static tooltip + exact recipe paths; conservative stacking.
const integratedAccessoryRows=[{"id":"CalamityMod/AscendantInsignia","rid":3127,"role":"speed","jobs":["melee","ranged","magic","summon","rogue"],"reason":"날개 비행 시간 +4%, 이동·점프 속도 +15%, 가속 강화 · 단축키로 1.5초 무한 비행(재사용 4초)","family":"insignia","rank":2,"secondary":["flight"],"tags":["moveSpeed","wingFlight","ascent"],"source":"https://calamitymod.wiki.gg/wiki/Ascendant_Insignia","ingredients":[["Terraria/items/4989",1],["CalamityMod/EffulgentFeather",5],["CalamityMod/DivineGeode",5],["Terraria/items/575",10]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/AureateBooster","rid":3222,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 위 키로 빠르게 상승","family":"wings","rank":2,"secondary":["vertical"],"tags":["wingFlight","ascent"],"source":"https://calamitymod.wiki.gg/wiki/Aureate_Booster","ingredients":[["Terraria/items/575",20],["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/DeadshotBrooch","rid":3143,"role":"offense","jobs":["ranged"],"reason":"원거리 피해 +12%, 치명타 +7%, 탄약 소모 확률 -20% · 단축키로 현재 탄종의 탄약 순서 변경","family":"emblem","rank":2,"secondary":[],"tags":["rangedDamage","rangedCrit","ammoSave"],"source":"https://calamitymod.wiki.gg/wiki/Deadshot_Brooch","ingredients":[["Terraria/items/491",1],["CalamityMod/CoreofCalamity",2]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/ElementalGauntlet","rid":3151,"role":"offense","jobs":["melee"],"reason":"근접 피해·속도 +15%, 치명타 +5%, 트루 밀리 피해 +20% · 자동 공격, 크기, 넉백 및 원소 혼합 디버프 · 하위 아이템 중첩 불가","family":"glove","rank":6,"secondary":[],"tags":["meleeDamage","meleeSpeed","meleeCrit","trueMeleeDamage","meleeDebuff"],"source":"https://calamitymod.wiki.gg/wiki/Elemental_Gauntlet","ingredients":[["Terraria/items/1343",1],["CalamityMod/AscendantSpiritEssence",4]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","requiresAny":["CalamityMod/CosmicAnvilItem"],"stack":1},{"id":"CalamityMod/ExodusWings","rid":3223,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 엠피리언(최고천) 방어구 장착 시 전용 버프","family":"wings","rank":2,"secondary":[],"tags":["wingFlight"],"source":"https://calamitymod.wiki.gg/wiki/Exodus_Wings","ingredients":[["Terraria/items/575",20],["CalamityMod/MeldBlob",14],["Terraria/items/3467",10]],"tile":"Terraria/LunarCraftingStation","requiresAny":["Terraria/items/3549"],"stack":1},{"id":"CalamityMod/MOAB","rid":3225,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행·빠른 상승·점프 속도 +32%·자동 점프 및 3종 추가 점프 · 제트팩 효과 끄기 가능","family":"wings","rank":2,"secondary":["vertical"],"tags":["wingFlight","ascent","doubleJump"],"source":"https://calamitymod.wiki.gg/wiki/MOAB","ingredients":[["Terraria/items/2423",1],["Terraria/items/5331",1],["Terraria/items/748",1],["Terraria/items/547",1],["Terraria/items/548",1],["Terraria/items/549",1]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/NecklaceofVexation","rid":3173,"role":"offense","jobs":["melee","ranged","magic","summon","rogue"],"reason":"잃은 체력에 따라 피해 최대 +30% · 모든 공격에 맹독 부여, 낮은 체력을 일부러 유지하지 말 것","family":"emblem","rank":2,"secondary":[],"tags":["damage","lowHealthDamage","venom"],"source":"https://calamitymod.wiki.gg/wiki/Necklace_of_Vexation","ingredients":[["Terraria/items/935",1],["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/Nucleogenesis","rid":3174,"role":"summon","jobs":["summon"],"reason":"최대 미니언 슬롯 +4, 소환 피해 +15%, 소환 넉백 및 추가 불꽃·디버프 · 하위 아이템 중첩 불가","family":"battery","rank":5,"secondary":[],"tags":["minionCapacity","summonDamage","minionExtraHit"],"source":"https://calamitymod.wiki.gg/wiki/Nucleogenesis","ingredients":[["CalamityMod/StarTaintedGenerator",1],["CalamityMod/StatisCurse",1],["CalamityMod/AscendantSpiritEssence",4]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","requiresAny":["CalamityMod/CosmicAnvilItem"],"stack":1},{"id":"CalamityMod/OrnateShield","rid":3176,"role":"dash","jobs":["melee","ranged","magic","summon","rogue"],"reason":"돌진 제공 · 돌진으로 적을 들이받을 때 피해 없이 통과 가능","family":"dash","rank":2,"secondary":["survival"],"tags":["dash"],"source":"https://calamitymod.wiki.gg/wiki/Ornate_Shield","ingredients":[["CalamityMod/CryonicBar",12],["Terraria/items/502",20]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/RadiantOoze","rid":3184,"role":"survival","jobs":["melee","ranged","magic","summon","rogue"],"reason":"잃은 체력에 비례하여 체력 재생 +0.5~+2.5","family":"regen","rank":1,"secondary":[],"tags":["lifeRegen"],"source":"https://calamitymod.wiki.gg/wiki/Radiant_Ooze","ingredients":[["CalamityMod/BlightedGel",45],["CalamityMod/PurifiedGel",15]],"tile":"Terraria/Anvils","requiresAny":[],"stack":1},{"id":"CalamityMod/ShieldoftheHighRuler","rid":3191,"role":"dash","jobs":["melee","ranged","magic","summon","rogue"],"reason":"최대 체력 +10, 넉백·다수 디버프 면역, 강화 돌진 · 마주 보는 투사체 피해 15% 감소","family":"dash","rank":3,"secondary":["survival"],"tags":["dash","knockbackImmunity","projectileDamageReduction"],"source":"https://calamitymod.wiki.gg/wiki/Shield_of_the_High_Ruler","ingredients":[["Terraria/items/3097",1],["Terraria/items/156",1],["CalamityMod/LifeAlloy",4]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"CalamityMod/StarlightWings","rid":3230,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":2,"secondary":[],"tags":["wingFlight"],"source":"https://calamitymod.wiki.gg/wiki/Starlight_Wings","ingredients":[["Terraria/items/575",20],["CalamityMod/CryonicBar",10]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"Terraria/items/1301","rid":2928,"role":"offense","jobs":["melee","ranged","magic","summon","rogue"],"reason":"공격력 +10%, 치명타 확률 +8% (정적 툴팁)","family":"emblem","rank":2,"secondary":[],"tags":["damage","crit"],"source":"https://terraria.wiki.gg/wiki/Destroyer_Emblem","ingredients":[["Terraria/items/935",1],["Terraria/items/1248",1]],"tile":"Terraria/TinkerersWorkbench","requiresAny":[],"stack":1},{"id":"Terraria/items/3991","rid":2836,"role":"mana","jobs":["magic"],"reason":"마나 소모율 -8%, 마나 포션 자동 사용, 어그로 감소","family":"manaFlower","rank":2,"secondary":[],"tags":["manaCost","autoManaPotion"],"source":"https://terraria.wiki.gg/wiki/Arcane_Flower","ingredients":[["Terraria/items/555",1],["Terraria/items/3015",1]],"tile":"Terraria/TinkerersWorkbench","requiresAny":[],"stack":1},{"id":"Terraria/items/3998","rid":2831,"role":"survival","jobs":["melee","ranged","magic","summon","rogue"],"reason":"넉백 면역 · 체력 25% 이상이면 팀원 피해 25% 흡수 · 어그로 증가, 솔로에서는 팀 효과 없음","family":"shield","rank":2,"secondary":[],"tags":["knockbackImmunity","teamDamageRedirect"],"source":"https://terraria.wiki.gg/wiki/Hero_Shield","ingredients":[["Terraria/items/938",1],["Terraria/items/3016",1]],"tile":"Terraria/TinkerersWorkbench","requiresAny":[],"stack":1},{"id":"Terraria/items/4006","rid":2834,"role":"offense","jobs":["ranged"],"reason":"화살 피해 +10%, 탄속 증가, 20% 화살 절약, 어그로 감소","family":"quiver","rank":2,"secondary":[],"tags":["arrowWeapon","arrowDamage","ammoSave"],"source":"https://terraria.wiki.gg/wiki/Stalker%27s_Quiver","ingredients":[["Terraria/items/1321",1],["Terraria/items/3015",1]],"tile":"Terraria/TinkerersWorkbench","requiresAny":[],"stack":1},{"id":"Terraria/items/1165","rid":2616,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Bat_Wings","ingredients":[["Terraria/items/575",20],["Terraria/items/1520",1]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"Terraria/items/1866","rid":2622,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 아래 키 호버링","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Hoverboard","ingredients":[["Terraria/items/575",20],["Terraria/items/1552",18]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"Terraria/items/3468","rid":2623,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":3,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Solar_Wings","ingredients":[["Terraria/items/575",20],["Terraria/items/3458",14],["Terraria/items/3467",10]],"tile":"Terraria/LunarCraftingStation","requiresAny":["Terraria/items/3549"],"stack":1},{"id":"Terraria/items/3469","rid":2624,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 아래 키 호버링","family":"wings","rank":3,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Vortex_Booster","ingredients":[["Terraria/items/575",20],["Terraria/items/3456",14],["Terraria/items/3467",10]],"tile":"Terraria/LunarCraftingStation","requiresAny":["Terraria/items/3549"],"stack":1},{"id":"Terraria/items/3470","rid":2625,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 아래 키 호버링","family":"wings","rank":3,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Nebula_Mantle","ingredients":[["Terraria/items/575",20],["Terraria/items/3457",14],["Terraria/items/3467",10]],"tile":"Terraria/LunarCraftingStation","requiresAny":["Terraria/items/3549"],"stack":1},{"id":"Terraria/items/3471","rid":2626,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":3,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Stardust_Wings","ingredients":[["Terraria/items/575",20],["Terraria/items/3459",14],["Terraria/items/3467",10]],"tile":"Terraria/LunarCraftingStation","requiresAny":["Terraria/items/3549"],"stack":1},{"id":"Terraria/items/492","rid":2609,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Demon_Wings","ingredients":[["Terraria/items/320",10],["Terraria/items/575",20],["Terraria/items/521",15]],"tile":"Terraria/Anvils","requiresAny":[],"stack":1},{"id":"Terraria/items/493","rid":2608,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Angel_Wings","ingredients":[["Terraria/items/320",10],["Terraria/items/575",20],["Terraria/items/520",15]],"tile":"Terraria/Anvils","requiresAny":[],"stack":1},{"id":"Terraria/items/749","rid":2612,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Butterfly_Wings","ingredients":[["Terraria/items/575",20],["Terraria/items/1611",1]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"Terraria/items/823","rid":2620,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공","family":"wings","rank":1,"secondary":[],"tags":["wingFlight"],"source":"https://terraria.wiki.gg/wiki/Spectre_Wings","ingredients":[["Terraria/items/575",20],["Terraria/items/3261",10]],"tile":"Terraria/MythrilAnvil","requiresAny":["Terraria/items/525","Terraria/items/1220"],"stack":1},{"id":"Terraria/items/748","rid":null,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"비행 및 활공 · 위 키 빠른 상승 · 스팀펑커 구매 조건 확인","family":"wings","rank":1,"secondary":["vertical"],"tags":["wingFlight","ascent"],"source":"https://terraria.wiki.gg/wiki/Jetpack","ingredients":[],"tile":null,"requiresAny":[],"stack":1},{"id":"Terraria/items/934","rid":null,"role":"flight","jobs":["melee","ranged","magic","summon","rogue"],"reason":"몇 초간 체공 · 일반 날개와 동일한 지속 비행은 아님","family":"carpet","rank":1,"secondary":[],"tags":["hover"],"source":"https://terraria.wiki.gg/wiki/Flying_Carpet","ingredients":[],"tile":null,"requiresAny":[],"stack":1},{"id":"Terraria/items/536","rid":null,"role":"offense","jobs":["melee"],"reason":"근접 넉백 및 무기 크기 증가","family":"glove","rank":1,"secondary":[],"tags":["meleeKnockback","meleeSize"],"source":"https://terraria.wiki.gg/wiki/Titan_Glove","ingredients":[],"tile":null,"requiresAny":[],"stack":1},{"id":"Terraria/items/2219","rid":null,"role":"mana","jobs":["magic"],"reason":"마나 별 수집 범위 증가","family":"manaPickup","rank":1,"secondary":[],"tags":["manaPickup"],"source":"https://terraria.wiki.gg/wiki/Celestial_Magnet","ingredients":[],"tile":null,"requiresAny":[],"stack":1}];
for(const x of integratedAccessoryRows){
 if(x.rid!==null){recipe(x.id,x.rid,x.ingredients,x.tile,x.source,'도감 제작식 '+x.rid+' · 재료 및 제작대 조건 확인',[],x.stack);if(x.requiresAny.length)proofs[x.id].requiresAny=x.requiresAny;}
 meta(x.id,x.role,x.jobs,x.reason,'alternative',x.family);accessoryMeta[x.id].upgrade=x.rank>1;accessoryMeta[x.id].upgradeRank=x.rank;accessoryMeta[x.id].secondaryRoles=x.secondary;
}
const accessoryFocus={
 [wyrm]:["flight","speed","dash","survival","offense"],
 [exo]:["flight","speed","dash","survival","offense"],[scal]:["flight","dash","survival","speed","offense"],
 [yharon]:["flight","speed","dash","survival","offense"],
 [dog]:["flight","dash","speed","survival","offense"],
 [oldDuke]:["flight","dash","speed","survival","offense"],
 [polter]:["flight","dash","speed","survival","offense"],
 [weaver]:["flight","speed","dash","offense","survival"],[voidBoss]:["flight","dash","survival","speed","offense"],[signus]:["flight","speed","dash","survival","offense"],
 [prov]:["flight","speed","survival","dash","offense"],
 [guardians]:["flight","speed","survival","dash","offense"],[folly]:["flight","dash","speed","survival","offense"],
 [moon]:["flight","speed","dash","survival","offense"],
 [rav]:["flight","speed","survival","dash","offense"],[cult]:["flight","speed","dash","offense","survival"],[deus]:["flight","speed","dash","offense","survival"],
 [empress]:["flight","speed","dash","survival","offense"],[fishron]:["dash","flight","speed","survival","offense"],
 [golem]:["survival","dash","offense","speed","flight"],[pbg]:["flight","speed","dash","survival","offense"],
 [lev]:["flight","speed","dash","survival","offense"],[aureus]:["flight","speed","survival","dash","offense"],
 [clone]:["flight","speed","dash","offense","survival"],[plantera]:["flight","speed","survival","offense","dash"],
 [king]:["speed","vertical","survival","offense"],[desert]:["vertical","speed","offense","survival"],[eye]:["speed","dash","vertical","offense","survival"],[crab]:["vertical","speed","survival","offense"],
 [eow]:["vertical","speed","offense","survival"],[brain]:["dash","vertical","offense","survival","speed"],[hive]:["speed","vertical","offense","survival"],[perf]:["vertical","survival","speed","offense"],
 [bee]:["dash","speed","survival","vertical","offense"],[deer]:["speed","survival","vertical","offense"],[skel]:["flight","dash","speed","offense","survival","vertical"],[slime]:["flight","speed","dash","survival","offense"],[wall]:["speed","offense","survival","flight","dash"],
 [queen]:["flight","speed","dash","offense","survival"],[cryo]:["flight","speed","survival","dash","offense"],[mechs[0]]:["flight","speed","dash","offense","survival"],[mechs[1]]:["flight","offense","survival","speed","dash"],[mechs[2]]:["flight","speed","survival","offense","dash"],[aquatic]:["flight","speed","offense","survival","dash"],[brim]:["flight","survival","speed","dash","offense"]
};
for(const [id,r] of Object.entries({...records,...hardRecords})){
 if(r.hardmode)r.allowed=[...new Set([...r.allowed,desert,eye,crab,eow,brain,hive,perf,bee,skel,slime])].filter(k=>k!==id);
 if(id===crab)r.allowed=[...new Set([...r.allowed,eye])];
 r.accessoryCandidates=Object.keys(accessoryMeta).filter(k=>{const q=proofs[k];return q&&q.prerequisites.every(b=>r.allowed.includes(b))&&(!q.any||q.any.some(b=>r.allowed.includes(b)))&&(q.minMechs==null||r.hardmode)&&!(r.hardmode===false&&k===T+"761")});
}
// Normal single-world first-clear progression; no extra-slot mods or secret seed overrides.
function slotRules(w,stage,used={}){
 if(!worlds.includes(w)||!["pre","hard","postMoon"].includes(stage))return null;
 const base=w==="master"?6:5,heartAvailable=stage!=="pre"&&w!=="classic",onionAvailable=stage==="postMoon";
 const heart=heartAvailable&&used.heart===true,onion=onionAvailable&&used.onion===true;
 const count=base+(w==="classic"?Number(onion):w==="master"?Number(heart||onion):Number(heart)+Number(onion));
 const max=base+(w==="classic"?Number(onionAvailable):w==="master"?Number(heartAvailable||onionAvailable):Number(heartAvailable)+Number(onionAvailable));
 return {base,max,count,heartAvailable,onionAvailable,heart,onion};
}
function slotOptions(w,stage){
 const rule=slotRules(w,stage);if(!rule)return [];
 const variants=[{},...(rule.heartAvailable?[{heart:true}]:[]),...(rule.onionAvailable?[{onion:true}]:[]),...(rule.heartAvailable&&rule.onionAvailable&&w==="expert"?[{heart:true,onion:true}]:[])];
 return variants.map(used=>{const x=slotRules(w,stage,used);const label=x.heart&&x.onion?"악마의 심장 + 천상의 양파 사용":x.heart?"악마의 심장 사용":x.onion?(w==="master"?"천상의 양파로 미해금 심장 슬롯 해금":"천상의 양파 사용"):"추가 슬롯 미해금";return {value:String(x.count)+(x.onion&&!x.heart&&w!=="classic"?"-onion":""),count:x.count,label,heart:x.heart,onion:x.onion};});
}
function accessoryBounds(boss,w){const r=records[boss]||hardRecords[boss];if(!r)return null;const x=slotRules(w,r.postMoon?"postMoon":r.hardmode?"hard":"pre");return x?[x.base,x.max]:null}
function accessoryPlan(D,boss,w,job,profile,n,cleared=new Set(),eligible=null,pairPolicy=null,preferences=null){
 const r=records[boss]||hardRecords[boss],bounds=accessoryBounds(boss,w);
 if(!r||!bounds||!jobs.includes(job)||!["standard","farm","alternative"].includes(profile)||!Number.isInteger(n)||n<bounds[0]||n>bounds[1])return null;
 const focus=accessoryFocus[boss]||["speed","vertical","survival","offense"];
 const style=["balanced","damage","survival","mobility"].includes(preferences?.style)?preferences.style:"balanced";
 const effort=["normal","low","high"].includes(preferences?.effort)?preferences.effort:"normal";
 const mobility=["speed","vertical","flight","dash"],attack=["offense","summon","mana"];
 const priority=style==="damage"?attack:style==="survival"?["survival"]:style==="mobility"?mobility:[];
 const preferred=m=>priority.includes(m.role);
 const pool=r.accessoryCandidates.filter(id=>(!eligible||eligible(id))&&accessoryMeta[id].jobs.includes(job)&&D.items[id]?.categories?.includes("accessory")&&proof(D,boss,id,w,new Set(),cleared));
 const weight=id=>{const m=accessoryMeta[id];let s=m.jobs.length===1?35:m.jobs.length<5?18:0;s+=Math.max(0,18-focus.indexOf(m.role)*3);if(!focus.includes(m.role))s-=12;if(m.tier===profile)s+=profile==="alternative"?32:18;if(profile==="alternative"&&m.tier==="farm")s-=16;if(id===T+"761"&&r.hardmode)s+=10;if(id===C+"JellyChargedBattery")s+=25;if(m.upgrade){const early=[king,desert,eye,crab].includes(boss);s+=(m.upgradeRank||1)*(profile==="alternative"?0:5);if(early&&profile!=="farm")s-=25;else if(profile==="standard"&&!early)s+=12;}if(preferred(m))s+=32;else if(m.secondaryRoles?.some(role=>priority.includes(role)))s+=12;if(effort==="low"){if(m.tier==="farm")s-=42;if(m.tier==="alternative")s+=18;if(m.upgrade)s-=15;}else if(effort==="high"&&m.tier==="farm")s+=20;return s};
 pool.sort((a,b)=>weight(b)-weight(a)||a.localeCompare(b));
 const selected=[];
 const compatible=(a,b)=>a!==b&&(pairPolicy?pairPolicy(a,b)?.allowed===true:accessoryMeta[a].family!==accessoryMeta[b].family);
 const pick=test=>{const id=pool.find(k=>!selected.includes(k)&&selected.every(s=>compatible(s,k))&&test(accessoryMeta[k],k));if(id)selected.push(id)};
 const specialty=m=>m.jobs.length<5;
 // Preserve the original balanced selection; other styles reserve a boss-specific movement role where available.
 if(style==="balanced"){
  for(const role of focus.slice(0,2))pick(m=>m.role===role);
  if(selected.length<n)pick(specialty);
  if(selected.length<n)pick(m=>m.role==="survival");
 }else{
  const movement=focus.find(role=>mobility.includes(role));
  if(movement)pick(m=>m.role===movement);
  if(selected.length<n)pick(m=>preferred(m)&&specialty(m));
  if(selected.length<n)pick(preferred);
  if(selected.length<n)pick(preferred);
  if(selected.length<n)pick(m=>m.role==="survival");
 }
 for(const role of focus){if(selected.length>=n)break;pick(m=>m.role===role)}
 while(selected.length<n){const before=selected.length;pick(()=>true);if(before===selected.length)break}
 return {slots:Array.from({length:n},(_,i)=>selected[i]||null),alternatives:pool.filter(id=>!selected.includes(id)),focus,style,effort};
}
function proof(D,boss,id,w,seen=new Set(),cleared=null){
 const direct=directProof(D,boss,id,w,seen,cleared);if(direct)return direct;
 const p=proofs[id],c=p?.conversion,rec=records[boss]||hardRecords[boss];if(!c||!rec||D.version!==rec.version||!worlds.includes(w)||seen.has(id)||p.worlds&&!p.worlds.includes(w))return null;
 const r=D.recipes?.[c.rid];if(!D.items[id]?.recipes?.includes(c.rid)||!r||r.stack!==1||JSON.stringify(r.ingredients)!==JSON.stringify([{id:c.material,stack:1}])||JSON.stringify(r.tiles)!==JSON.stringify([c.station])||JSON.stringify(r.conditions)!==JSON.stringify(c.conditions)||r.groups?.length||!D.stationsV41?.tiles?.[c.station])return null;
 return proof(D,boss,c.material,w,new Set(seen).add(id),cleared)?{...p,kind:'conversion',source:c.source,note:'묘지의 땜장이 작업대에서 반대 악 지형 장신구 변환'}:null;
}
function directProof(D,boss,id,w,seen=new Set(),cleared=null){
 const rec=records[boss]||hardRecords[boss],p=proofs[id],x=D?.items?.[id];if(!rec||D.version!==rec.version||!worlds.includes(w)||!p||!x||seen.has(id)||p.worlds&&!p.worlds.includes(w))return null;const permitted=k=>k!==boss&&rec.allowed.includes(k)&&!!D.npcs?.[k]&&(!cleared||cleared.has(k)||(rec.hardmode&&k===wall)||(rec.postMoon&&k===moon));if(p.minMechs!=null&&(!rec.hardmode||mechs.filter(permitted).length<p.minMechs))return null;if(p.prerequisites.some(k=>!permitted(k))||p.any&&!p.any.some(permitted))return null;
 const next=new Set(seen).add(id),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),loot=(item,source,kind,cond)=>item?.loot?.some(l=>l.kind===kind&&l.source===source&&l.rate>0&&cond(l.conditions||[]));
 const mode=c=>c.length===1&&(w==="classic"?c[0].endsWith("+NotExpert"):c[0]==="This is an Expert Mode drop rate");
 if(p.requiresAny&&!p.requiresAny.some(k=>proof(D,boss,k,w,next,cleared)))return null;
 if(p.kind==="natural")return p; // World-generation/collection path reviewed from documents, not simulated.
 if(p.kind==="enemy")return [p.npc,...(p.npcAlternatives||[])].some(n=>n!==boss&&D.npcs?.[n]&&loot(x,n,"npc",p.modeAndCondition?c=>c.length===2&&c.includes(p.modeAndCondition)&&c.some(k=>w==='classic'?k.endsWith('+NotExpert'):k==='This is an Expert Mode drop rate'):p.exactConditions?c=>eq(c,p.exactConditions):p.mode?mode:c=>!c.length))?p:null;
 if(p.kind==="segment")return D.npcs?.[p.npc]&&loot(x,p.npc,"npc",c=>w==="master"?eq(c,["This is a Master Mode drop rate"]):c.length===2&&c.some(t=>t.endsWith("+NotMasterMode"))&&c.some(t=>w==="classic"?t.endsWith("+NotExpert"):t==="This is an Expert Mode drop rate"))?p:null;
 if(p.kind==="bossDrop"){
 if(p.exoEncounter){const mechIds=[C+"Apollo",C+"AresBody",C+"ThanatosHead"],lambda="CalamityMod.DropHelper+LambdaDropRuleCondition",weapon=p.exoEncounter==="weapon";const classic=c=>c.length===(weapon?3:2)&&c.filter(t=>t===lambda).length===(weapon?2:1)&&c.some(t=>t.endsWith("+NotExpert"));return w==="classic"?mechIds.every(n=>D.npcs?.[n]&&loot(x,n,"npc",classic))?p:null:loot(x,p.bag,"item",c=>weapon?eq(c,[lambda]):!c.length)&&mechIds.every(n=>D.npcs?.[n]&&loot(D.items[p.bag],n,"npc",mode))?p:null;}
 if(p.postProvidenceRavager)return w==="classic"?loot(x,p.npc,"npc",c=>c.length===2&&c.some(t=>t.endsWith("+NotExpert"))&&c.includes("Drops: After defeating Providence"))?p:null:loot(x,p.bag,"item",c=>eq(c,["CalamityMod.DropHelper+LambdaDropRuleCondition"]))&&loot(D.items[p.bag],p.npc,"npc",mode)?p:null;
 if(p.pairedEncounter){const both=[C+"Anahita",C+"Leviathan"];const dual=(c,expert)=>c.length===2&&c.includes("CalamityMod.DropHelper+LambdaDropRuleCondition")&&(expert?c.includes("This is an Expert Mode drop rate"):c.some(k=>k.endsWith("+NotExpert")));return w==="classic"?both.every(n=>loot(x,n,"npc",c=>dual(c,false)))?p:null:loot(x,p.bag,"item",c=>!c.length)&&both.every(n=>loot(D.items[p.bag],n,"npc",c=>dual(c,true)))?p:null;}
 if(p.deusFinalDrop){const final=(c,expert)=>c.length===2&&c.includes('CalamityMod.DropHelper+LambdaDropRuleCondition')&&(expert?c.includes('This is an Expert Mode drop rate'):c.some(k=>k.endsWith('+NotExpert')));return w==='classic'?loot(x,p.npc,'npc',c=>final(c,false))?p:null:loot(x,p.bag,'item',c=>!c.length)&&loot(D.items[p.bag],p.npc,'npc',c=>final(c,true))?p:null;}
 if(p.normalSeedFishron){const normal=c=>c.length===2&&c.some(k=>k.endsWith('+NotRemixSeed'))&&c.some(k=>k.endsWith('+NotExpert'));return w==='classic'?loot(x,p.npc,'npc',normal)?p:null:loot(x,p.bag,'item',c=>!c.length)&&loot(D.items[p.bag],p.npc,'npc',mode)?p:null;}
 if(p.twinSoul){const twinLoot=c=>c.length===2&&c.some(k=>k.endsWith("+MissingTwin"))&&c.some(k=>k.endsWith("+NotExpert"));return w==="classic"?loot(x,p.npc,"npc",twinLoot)?p:null:loot(x,p.bag,"item",c=>!c.length)&&loot(D.items[p.bag],p.npc,"npc",c=>mode(c)||c.length===2&&c.some(k=>k.endsWith("+MissingTwin"))&&c.includes("This is an Expert Mode drop rate"))?p:null;}
 return w==="classic"?loot(x,p.npc,"npc",mode)?p:null:loot(x,p.bag,"item",c=>!c.length)&&loot(D.items[p.bag],p.npc,"npc",mode)?p:null;
 }
 if(p.kind==="recipe"){
  const check=q=>{const r=D.recipes?.[q.rid];return x.recipes?.includes(q.rid)&&r&&r.stack===p.stack&&eq(r.ingredients.map(i=>[i.id,i.stack]),q.ingredients)&&eq(r.tiles,p.tiles)&&eq(r.conditions||[],p.conditions)&&eq(r.groups||[],p.groups||[])&&(p.groups||[]).every(g=>D.groups?.[g]?.members?.some(k=>q.ingredients.some(([id])=>id===k)))&&p.tiles.every(t=>D.stationsV41?.tiles?.[t])&&q.ingredients.every(([k,n])=>n>0&&(proof(D,boss,k,w,next,cleared)||Object.entries(p.groupAlternatives||{}).some(([g,ids])=>D.groups?.[g]?.members?.includes(k)&&ids.some(id=>D.groups[g].members.includes(id)&&proof(D,boss,id,w,next,cleared)))))};
  return check(p)||(p.alternate&&check(p.alternate))?p:null;
 }
 return null;
}
// New route registry: source-class verified direct classic and expert bag drops.
const newBossWeaponRoutes=[{"id":"CalamityMod/AegisBlade","job":"melee","slug":"Aegis_Blade","npc":"Terraria/npcs/245","bag":"Terraria/items/3329","targets":["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"note":"검신 타격으로 대지 폭발, 우클릭 볼트 · 진정한 근접 피해 유형"},{"id":"CalamityMod/AlulaAustralis","job":"magic","slug":"Alula_Australis","npc":"CalamityMod/AstrumAureus","bag":"CalamityMod/AstrumAureusBag","targets":["Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"note":"오로라에서 별의 비를 내리는 마법 무기"},{"id":"CalamityMod/AuroraBlazer","job":"ranged","slug":"Aurora_Blazer","npc":"CalamityMod/AstrumAureus","bag":"CalamityMod/AstrumAureusBag","targets":["Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"note":"젤을 소모하는 성운 줄기 · 화살 무기가 아님"},{"id":"CalamityMod/AuroradicalThrow","job":"rogue","slug":"Auroradical_Throw","npc":"CalamityMod/AstrumAureus","bag":"CalamityMod/AstrumAureusBag","targets":["Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"note":"분열 후 유도하는 별, 스텔스 타격 시 유성"},{"id":"CalamityMod/BlastBarrel","job":"rogue","slug":"Blast_Barrel","npc":"Terraria/npcs/113","bag":"Terraria/items/3324","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"note":"벽 충돌 시 폭발하는 통 · 지형과 스텔스 운용 고려"},{"id":"CalamityMod/Carnage","job":"melee","slug":"Carnage","npc":"Terraria/npcs/113","bag":"Terraria/items/3324","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"note":"진정한 근접 피해 유형 · 적 처치 시 피 폭발, 접촉 위험 고려"},{"id":"CalamityMod/CosmicKunai","job":"rogue","slug":"Cosmic_Kunai","npc":"CalamityMod/Signus","bag":"CalamityMod/SignusBag","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"짧은 사거리 수리검, 스텔스 타격 시 추적 낫"},{"id":"CalamityMod/DeathstareRod","job":"summon","slug":"Deathstare_Rod","npc":"Terraria/npcs/4","bag":"Terraria/items/3319","targets":["CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"],"note":"머리 위에서 공격하는 눈 · 하나만 소환 가능"},{"id":"CalamityMod/EntropysVigil","job":"summon","slug":"Entropy%27s_Vigil","npc":"CalamityMod/CalamitasClone","bag":"CalamityMod/CalamitasCloneBag","targets":["Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636"],"note":"칼라미타스와 형제 소환"},{"id":"CalamityMod/GlacialEmbrace","job":"summon","slug":"Glacial_Embrace","npc":"CalamityMod/Cryogen","bag":"CalamityMod/CryogenBag","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"],"note":"소환 슬롯에 따라 추가되는 방패 스파이크 및 우클릭 링 공격"},{"id":"CalamityMod/HardenedHoneycomb","job":"rogue","slug":"Hardened_Honeycomb","npc":"Terraria/npcs/222","bag":"Terraria/items/3322","targets":["Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"],"note":"벌집 투척 · 스텔스 타격 시 벌떼와 꿀 버프"},{"id":"CalamityMod/InfectedRemote","job":"summon","slug":"Infected_Remote","npc":"CalamityMod/PlaguebringerGoliath","bag":"CalamityMod/PlaguebringerGoliathBag","targets":["Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"note":"비릴리 소환 · 슬롯 3개, 1마리 제한"},{"id":"CalamityMod/LeonidProgenitor","job":"rogue","slug":"Leonid_Progenitor","npc":"CalamityMod/AstrumAureus","bag":"CalamityMod/AstrumAureusBag","targets":["Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"note":"혜성 폭발 및 우클릭 부채꼴 공격"},{"id":"CalamityMod/Meowthrower","job":"ranged","slug":"Meowthrower","npc":"Terraria/npcs/113","bag":"Terraria/items/3324","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental"],"note":"젤 소모 · 고양이 연기와 간헐적 유도 공격"},{"id":"CalamityMod/MirrorBlade","job":"melee","slug":"Mirror_Blade","npc":"CalamityMod/CeaselessVoid","bag":"CalamityMod/CeaselessVoidBag","targets":["CalamityMod/StormWeaverHead","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"진정한 근접 피해 유형 · 거울 파편 공격 및 방패"},{"id":"CalamityMod/Nebulash","job":"melee","slug":"Nebulash","npc":"CalamityMod/AstrumAureus","bag":"CalamityMod/AstrumAureusBag","targets":["Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody"],"note":"근접 피해 채찍검 · 입자 폭발"},{"id":"CalamityMod/SausageMaker","job":"melee","slug":"Sausage_Maker","npc":"CalamityMod/PerforatorHive","bag":"CalamityMod/PerforatorBag","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"],"note":"진정한 근접 피해 유형 · 타격 시 추적하는 피"},{"id":"CalamityMod/ScourgeoftheSeas","job":"rogue","slug":"Scourge_of_the_Seas","npc":"CalamityMod/AquaticScourgeHead","bag":"CalamityMod/AquaticScourgeBag","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"],"note":"방사능 구름을 내뿜는 창 · 스텔스 타격 강화"},{"id":"CalamityMod/SeasSearing","job":"ranged","slug":"Sea%27s_Searing","npc":"CalamityMod/AquaticScourgeHead","bag":"CalamityMod/AquaticScourgeBag","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"],"note":"거품 연쇄 공격 · 우클릭 거품 소용돌이"},{"id":"CalamityMod/SkytideDragoon","job":"melee","slug":"Skytide_Dragoon","npc":"CalamityMod/StormWeaverHead","bag":"CalamityMod/StormWeaverBag","targets":["CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"창끝 번개 충전 및 방출"},{"id":"CalamityMod/TeardropCleaver","job":"melee","slug":"Teardrop_Cleaver","npc":"Terraria/npcs/4","bag":"Terraria/items/3319","targets":["CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222"],"note":"진정한 근접 피해 유형 · 직접 접근 위험 고려"},{"id":"CalamityMod/TheStorm","job":"ranged","slug":"The_Storm","npc":"CalamityMod/StormWeaverHead","bag":"CalamityMod/StormWeaverBag","targets":["CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"하늘에서 화살비 · 나무 화살을 번개로 변환"},{"id":"CalamityMod/Vesuvius","job":"magic","slug":"Vesuvius","npc":"CalamityMod/RavagerBody","bag":"CalamityMod/RavagerBag","targets":["Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"note":"하늘 또는 지팡이에서 소행성 공격"},{"id":"CalamityMod/VoidConcentrationStaff","job":"summon","slug":"Void_Concentration_Staff","npc":"CalamityMod/CeaselessVoid","bag":"CalamityMod/CeaselessVoidBag","targets":["CalamityMod/StormWeaverHead","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"소환수 집중 공격 보조 · 일반 미니언과 병행"},{"id":"CalamityMod/Volterion","job":"magic","slug":"Volterion","npc":"CalamityMod/StormWeaverHead","bag":"CalamityMod/StormWeaverBag","targets":["CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"],"note":"고전압 줄기와 번개 구체 공격"},{"id":"CalamityMod/WalkingCane","job":"rogue","slug":"Walking_Cane","npc":"Terraria/npcs/668","bag":"Terraria/items/5111","targets":["Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"],"note":"지팡이 휘두르기 · 스텔스 타격 효과, 사거리 고려"},{"id":"Terraria/items/1259","job":"melee","slug":"Flower_Pow","npc":"Terraria/npcs/262","bag":"Terraria/items/3328","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"],"note":"플레이어와 표적 거리에 따라 철퇴 운용"},{"id":"Terraria/items/1296","job":"magic","slug":"Staff_of_Earth","npc":"Terraria/npcs/245","bag":"Terraria/items/3329","targets":["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"note":"바위를 발사하는 마법 무기 · 탄도 고려"},{"id":"Terraria/items/1297","job":"melee","slug":"Golem_Fist","npc":"Terraria/npcs/245","bag":"Terraria/items/3329","targets":["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"],"note":"주먹을 발사하는 철퇴형 무기 · 사거리 고려"},{"id":"Terraria/items/788","job":"magic","slug":"Nettle_Burst","npc":"Terraria/npcs/262","bag":"Terraria/items/3328","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"],"note":"관통 공격 · 실제 명중 비교"}];
for(const x of newBossWeaponRoutes){
 const url=(x.id.startsWith(C)?W:V)+x.slug;
 bossdrop(x.id,x.npc,x.bag,url,'선행 보스 처치 필요 · 클래식 직접 드롭 / 전문가 이상 보물 가방 · 개별 획득 확정 아님');
 for(const target of x.targets){const r=records[target]||hardRecords[target];if(!r||target===x.npc||!r.allowed.includes(x.npc))throw Error('Invalid new boss weapon target '+x.id);
  if(!Object.values(r.weapons[x.job]).flat().includes(x.id))r.weapons[x.job].farm.push(x.id);
  r.weaponReview={...(r.weaponReview||{}),[x.id]:{role:'선행 보스 보상 대안',reason:x.note+' · 실측 DPS 순위 미확정.',source:url}};
 }
}
// Exact recipe registry with recursive material and station gates, no inferred unlocks.
const newRecipeWeaponRoutes=[{"id":"CalamityMod/AdamantiteParticleAccelerator","job":"ranged","rid":4719,"ingredients":[["Terraria/items/391",10],["Terraria/items/520",3],["Terraria/items/521",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Adamantite_Particle_Accelerator","note":"극성이 다른 레이저 교대로 공격","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/AirSpinner","job":"melee","rid":4606,"ingredients":[["CalamityMod/AerialiteBar",10]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Air_Spinner","note":"깃털을 흩뿌리는 요요","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"CalamityMod/AnarchyBlade","job":"melee","rid":4607,"ingredients":[["Terraria/items/426",1],["CalamityMod/UnholyCore",8],["CalamityMod/CoreofCalamity",1]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Anarchy_Blade","note":"체력이 낮을수록 피해 증가 · 보스 즉사 효과 없음","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/AquasScepter","job":"summon","rid":4915,"ingredients":[["Terraria/items/1244",1],["Terraria/items/157",1],["CalamityMod/ArmoredShell",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Aqua's_Scepter","note":"폭풍 구름 센트리 · 일반 소환수와 병행","targets":["CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/AuguroftheVoid","job":"magic","rid":4520,"ingredients":[["Terraria/items/3053",1],["CalamityMod/EldritchTome",1],["Terraria/items/3467",5],["CalamityMod/LifeAlloy",5],["Terraria/items/3457",5]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Augur_of_the_Void","note":"속성 촉수 동시 소환","targets":["CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence","CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke"]},{"id":"CalamityMod/Biofusillade","job":"magic","rid":4521,"ingredients":[["Terraria/items/531",1],["CalamityMod/UelibloomBar",12]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Biofusillade","note":"농축 생명 에너지 발사","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/Brimlash","job":"melee","rid":4617,"ingredients":[["CalamityMod/UnholyCore",8],["CalamityMod/AshesofCalamity",8]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Brimlash","note":"적중 시 유황 볼트","targets":["Terraria/npcs/262"]},{"id":"CalamityMod/BrimroseStaff","job":"magic","rid":4522,"ingredients":[["CalamityMod/UnholyCore",8]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Brimrose_Staff","note":"퍼지는 유황 빛줄기","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/BrimstoneFury","job":"ranged","rid":4735,"ingredients":[["CalamityMod/UnholyCore",8]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Brimstone_Fury","note":"나무 화살을 유황 볼트 3개로 변환","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/BrimstoneSword","job":"melee","rid":4618,"ingredients":[["CalamityMod/UnholyCore",8]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Brimstone_Sword","note":"유황 간헐천과 우클릭 폭발 창","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/BurningSea","job":"magic","rid":4523,"ingredients":[["Terraria/items/531",1],["CalamityMod/UnholyCore",8]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Burning_Sea","note":"주변 화염구 · 오래 유지 시 재사용 대기 및 디버프","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/CleansingBlaze","job":"ranged","rid":4739,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Cleansing_Blaze","note":"젤 소모, 타일 관통 불꽃","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/Cnidarian","job":"summon","rid":4919,"ingredients":[["CalamityMod/SeaRemains",2]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Cnidarian","note":"전기 해파리 및 주변 스파크","targets":["Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"CalamityMod/CoralSpout","job":"magic","rid":4525,"ingredients":[["CalamityMod/SeaRemains",2],["Terraria/items/275",5]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Coral_Spout","note":"충전 시 산호 덩어리, 회수 시 마나 회복","targets":["Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222"]},{"id":"CalamityMod/CorvidHarbringerStaff","job":"summon","rid":4920,"ingredients":[["Terraria/items/1802",1],["CalamityMod/CosmiliteBar",8],["CalamityMod/NightmareFuel",20]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Corvid_Harbinger_Staff","note":"순간이동 및 돌진 까마귀","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/CosmicRainbow","job":"magic","rid":4526,"ingredients":[["Terraria/items/1260",1],["Terraria/items/3467",5],["Terraria/items/502",10],["Terraria/items/520",10]],"tile":"Terraria/LunarCraftingStation","stack":1,"requiresAny":["Terraria/items/3549"],"source":"https://calamitymod.wiki.gg/wiki/Cosmic_Rainbow","note":"무지개 및 추적 별가루","targets":["CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence","CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke"]},{"id":"CalamityMod/CosmicShiv","job":"melee","rid":4621,"ingredients":[["CalamityMod/Lightspeed",1],["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Cosmic_Shiv","note":"추적 별 및 추가 칼날","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/CosmicViperEngine","job":"summon","rid":4922,"ingredients":[["CalamityMod/TacticalPlagueEngine",1],["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Cosmic_Viper_Engine","note":"탄환을 사용하는 우주함선 · 탄약 준비","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/CrystalPiercer","job":"rogue","rid":4840,"ingredients":[["CalamityMod/CryonicBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Crystal_Piercer","note":"관통 수정 창 · 스텔스 시 수정 조각","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/Crystalline","job":"rogue","rid":4839,"ingredients":[["CalamityMod/WulfrumKnife",1],["Terraria/items/182",3],["Terraria/items/75",3]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Crystalline","note":"분열 투사체 · 스텔스 시 추가 수정","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"CalamityMod/DarkSpark","job":"magic","rid":4527,"ingredients":[["Terraria/items/3541",1],["CalamityMod/DarkPlasma",10],["CalamityMod/RuinousSoul",20],["CalamityMod/DivineGeode",30]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Dark_Spark","note":"기존 광선 무기 계열의 제작 대안","targets":["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/DarkechoGreatbow","job":"ranged","rid":4747,"ingredients":[["CalamityMod/CryonicBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Darkecho_Greatbow","note":"화살 2발 및 수정 다트","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/DarklightGreatsword","job":"melee","rid":4623,"ingredients":[["CalamityMod/CryonicBar",12],["Terraria/items/520",1],["Terraria/items/521",1]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Darklight_Greatsword","note":"분열하는 어둠 칼날","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/DeadSunsWind","job":"ranged","rid":4748,"ingredients":[["CalamityMod/MeldBlob",18]],"tile":"Terraria/LunarCraftingStation","stack":1,"requiresAny":["Terraria/items/3549"],"source":"https://calamitymod.wiki.gg/wiki/Dead_Sun's_Wind","note":"젤 소모 · 반사 및 추적 플라즈마","targets":["CalamityMod/AstrumDeusHead","Terraria/npcs/396","CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence"]},{"id":"CalamityMod/EndoHydraStaff","job":"summon","rid":4927,"ingredients":[["Terraria/items/1572",1],["CalamityMod/CosmiliteBar",8],["CalamityMod/EndothermicEnergy",20]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Endo_Hydra_Staff","note":"얼음 머리 추가 소환","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/EssenceFlayer","job":"melee","rid":4634,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Essence_Flayer","note":"정수 낫, 적 처치 시 치유 정령","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/ExecutionersBlade","job":"rogue","rid":4849,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Executioner's_Blade","note":"추적 칼날 · 스텔스 시 단두대","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/Exorcism","job":"rogue","rid":4850,"ingredients":[["Terraria/items/1225",20],["Terraria/items/547",3],["Terraria/items/548",3],["Terraria/items/549",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Exorcism","note":"떨어지는 신성 십자가 및 폭발","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"CalamityMod/FantasyTalisman","job":"rogue","rid":4851,"ingredients":[["CalamityMod/SolarVeil",10],["Terraria/items/225",10],["Terraria/items/1508",5]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Fantasy_Talisman","note":"부착된 부적이 영혼 방출","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/FeatherKnife","job":"rogue","rid":4852,"ingredients":[["CalamityMod/AerialiteBar",10]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Feather_Knife","note":"추적 깃털 생성","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"CalamityMod/FeralthornClaymore","job":"melee","rid":4639,"ingredients":[["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Feralthorn_Claymore","note":"직접 타격 시 가시 · 접촉 위험 고려","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/Galeforce","job":"ranged","rid":4757,"ingredients":[["CalamityMod/AerialiteBar",10]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Galeforce","note":"여러 갈래 깃털","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"CalamityMod/Genesis","job":"magic","rid":4539,"ingredients":[["Terraria/items/514",1],["Terraria/items/3467",5],["CalamityMod/LifeAlloy",5]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Genesis","note":"연속 발사 시 분산 감소 및 분열 광선","targets":["CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence","CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke"]},{"id":"CalamityMod/GildedDagger","job":"rogue","rid":4856,"ingredients":[["Terraria/items/19",12]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Gilded_Dagger","note":"도탄 단검 · 금 주괴 제작","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"CalamityMod/GleamingDagger","job":"rogue","rid":4857,"ingredients":[["Terraria/items/706",12]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Gleaming_Dagger","note":"도탄 단검 · 백금 주괴 제작","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"CalamityMod/GodsParanoia","job":"rogue","rid":4858,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Gods'_Paranoia","note":"유도 가시 공 부착 및 쿠나이 폭풍","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/HellionFlowerSpear","job":"melee","rid":4655,"ingredients":[["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Hellion_Flower_Spear","note":"창끝 꽃잎 · 치명타 추가 꽃잎","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/Hypothermia","job":"rogue","rid":4860,"ingredients":[["CalamityMod/CosmiliteBar",8],["CalamityMod/EndothermicEnergy",20],["CalamityMod/RuinousSoul",6]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Hypothermia","note":"얼음 파편 · 스텔스 시 얼음 덩어리","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/JawsOfOblivion","job":"rogue","rid":4863,"ingredients":[["CalamityMod/LeviathanTeeth",1],["CalamityMod/ReaperTooth",6],["CalamityMod/Lumenyl",15],["CalamityMod/RuinousSoul",2]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Jaws_of_Oblivion","note":"부착되는 독 송곳니","targets":["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/LifehuntScythe","job":"melee","rid":4658,"ingredients":[["CalamityMod/UelibloomBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Lifehunt_Scythe","note":"체력 회복 에너지 낫","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/MangroveChakram","job":"rogue","rid":4868,"ingredients":[["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Mangrove_Chakram","note":"스텔스 타격 시 궤적에 꽃","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/MarksmanBow","job":"ranged","rid":4772,"ingredients":[["Terraria/items/1508",13]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Marksman_Bow","note":"화살 3개 · 나무 화살을 광대 화살로 변환","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"CalamityMod/Mistlestorm","job":"magic","rid":4554,"ingredients":[["Terraria/items/1930",1],["Terraria/items/1178",1],["CalamityMod/UelibloomBar",10],["CalamityMod/DarkPlasma",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Mistlestorm","note":"솔잎 및 잎사귀 폭풍","targets":["CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/Mourningstar","job":"melee","rid":4665,"ingredients":[["Terraria/items/3473",1],["CalamityMod/DivineGeode",6],["CalamityMod/EssenceofSunlight",6],["CalamityMod/EssenceofHavoc",6]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Mourningstar","note":"폭발하는 태양 채찍검","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/NastyCholla","job":"rogue","rid":4873,"ingredients":[["Terraria/items/276",8]],"tile":"Terraria/WorkBenches","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Nasty_Cholla","note":"부착 가시 공 · 3초 후 폭발","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266"]},{"id":"CalamityMod/NebulousCataclysm","job":"magic","rid":4556,"ingredients":[["Terraria/items/3476",1],["Terraria/items/3542",1],["CalamityMod/CosmiliteBar",8],["CalamityMod/NightmareFuel",20]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Nebulous_Cataclysm","note":"성운 마법 무기 합성 대안","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/NettlevineGreatbow","job":"ranged","rid":4777,"ingredients":[["CalamityMod/UelibloomBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Nettlevine_Greatbow","note":"화살 4개와 추가 화살","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/Penumbra","job":"rogue","rid":4876,"ingredients":[["CalamityMod/CosmiliteBar",8],["CalamityMod/NightmareFuel",20],["CalamityMod/RuinousSoul",6]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Penumbra","note":"폭발 후 추적 영혼","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/PhantasmalRuin","job":"rogue","rid":4877,"ingredients":[["Terraria/items/3261",15],["Terraria/items/154",35]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Phantasmal_Ruin","note":"유령을 방출하는 폭발 창","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/Quagmire","job":"melee","rid":4675,"ingredients":[["CalamityMod/PerennialBar",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Quagmire","note":"포자 구름 요요","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/RecitationoftheBeast","job":"magic","rid":4571,"ingredients":[["Terraria/items/272",1],["CalamityMod/Bloodstone",20],["CalamityMod/EssenceofHavoc",8]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Recitation_of_the_Beast","note":"적을 우선 추적하는 낫","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/ReedBlowgun","job":"ranged","rid":4792,"ingredients":[["CalamityMod/SeaRemains",2]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Reed_Blowgun","note":"고압 기포 발사","targets":["Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222"]},{"id":"CalamityMod/Riftburst","job":"ranged","rid":4793,"ingredients":[["Terraria/items/3540",1],["CalamityMod/CosmiliteBar",8],["CalamityMod/Necroplasm",20],["CalamityMod/NightmareFuel",20]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Riftburst","note":"화살 5개와 유령 화살","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/SDFMG","job":"ranged","rid":4798,"ingredients":[["Terraria/items/1553",1],["CalamityMod/CosmiliteBar",8],["CalamityMod/EndothermicEnergy",20]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/SDFMG","note":"기존 총기 합성 대안","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/ShardofAntumbra","job":"rogue","rid":4890,"ingredients":[["CalamityMod/MeldBlob",18]],"tile":"Terraria/LunarCraftingStation","stack":1,"requiresAny":["Terraria/items/3549"],"source":"https://calamitymod.wiki.gg/wiki/Shard_of_Antumbra","note":"균열을 만드는 자벨린","targets":["CalamityMod/AstrumDeusHead","Terraria/npcs/396","CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence"]},{"id":"CalamityMod/ShiftingSands","job":"magic","rid":4576,"ingredients":[["Terraria/items/113",1],["Terraria/items/3794",2],["CalamityMod/GrandScale",1]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Shifting_Sands","note":"커서를 따라가는 모래 파편","targets":["CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/Shimmerspark","job":"melee","rid":4684,"ingredients":[["CalamityMod/CryonicBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Shimmerspark","note":"별을 발사하는 요요","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/SoulPiercer","job":"magic","rid":4578,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Soul_Piercer","note":"적중 시 추가 광선","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/SporeKnife","job":"rogue","rid":4897,"ingredients":[["Terraria/items/331",12],["Terraria/items/209",8]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Spore_Knife","note":"포자 구름 및 추적 봉오리","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"CalamityMod/StarnightLance","job":"melee","rid":4688,"ingredients":[["CalamityMod/CryonicBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Starnight_Lance","note":"스타나이트 광선","targets":["Terraria/npcs/657","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/StarofDestruction","job":"rogue","rid":4898,"ingredients":[["CalamityMod/MeldBlob",18]],"tile":"Terraria/LunarCraftingStation","stack":1,"requiresAny":["Terraria/items/3549"],"source":"https://calamitymod.wiki.gg/wiki/Star_of_Destruction","note":"합쳐지는 우주 볼트와 폭발","targets":["CalamityMod/AstrumDeusHead","Terraria/npcs/396","CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence"]},{"id":"CalamityMod/StellarTorusStaff","job":"summon","rid":4950,"ingredients":[["Terraria/items/2749",1],["Terraria/items/3459",6],["CalamityMod/ArmoredShell",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Stellar_Torus_Staff","note":"궤도 원반 및 광선","targets":["CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/StreamGouge","job":"melee","rid":4692,"ingredients":[["CalamityMod/CosmiliteBar",10]],"tile":"CalamityMod/CalamityMod/CosmicAnvil","stack":1,"requiresAny":["CalamityMod/CosmicAnvilItem"],"source":"https://calamitymod.wiki.gg/wiki/Stream_Gouge","note":"차원문을 이용하는 창 공격","targets":["CalamityMod/Yharon","CalamityMod/AresBody","CalamityMod/SupremeCalamitas"]},{"id":"CalamityMod/TerrorTalons","job":"rogue","rid":4903,"ingredients":[["Terraria/items/1006",5],["Terraria/items/259",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Terror_Talons","note":"스텔스 시 다단 타격 발톱","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"CalamityMod/TheGodsGambit","job":"melee","rid":4699,"ingredients":[["CalamityMod/PurifiedGel",14],["CalamityMod/BlightedGel",14]],"tile":"Terraria/Solidifier","stack":1,"requiresAny":["Terraria/items/998"],"source":"https://calamitymod.wiki.gg/wiki/The_God's_Gambit","note":"슬라임 줄기 요요","targets":["Terraria/npcs/113"]},{"id":"CalamityMod/TheMaelstrom","job":"ranged","rid":4816,"ingredients":[["CalamityMod/TheStorm",1],["CalamityMod/ReaperTooth",3],["CalamityMod/DivineGeode",20],["CalamityMod/Voidstone",50]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/The_Maelstrom","note":"물보라 사신 상어 발사","targets":["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/TheSwarmer","job":"magic","rid":4589,"ingredients":[["Terraria/items/1121",1],["Terraria/items/1155",1],["Terraria/items/3459",6]],"tile":"Terraria/LunarCraftingStation","stack":1,"requiresAny":["Terraria/items/3549"],"source":"https://calamitymod.wiki.gg/wiki/The_Swarmer","note":"벌과 말벌 떼","targets":["CalamityMod/AstrumDeusHead","Terraria/npcs/396","CalamityMod/ProfanedGuardianCommander","CalamityMod/Dragonfolly","CalamityMod/Providence","CalamityMod/StormWeaverHead"]},{"id":"CalamityMod/ThermoclineBlaster","job":"ranged","rid":4818,"ingredients":[["Terraria/items/219",1],["CalamityMod/EssenceofHavoc",5],["CalamityMod/EssenceofEleum",5]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Thermocline_Blaster","note":"불과 얼음 탄환 교대","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/TitaniumRailgun","job":"ranged","rid":4820,"ingredients":[["Terraria/items/1198",10],["Terraria/items/502",5]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Titanium_Railgun","note":"충전 시 크기·피해 증가","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"CalamityMod/Tradewinds","job":"magic","rid":4591,"ingredients":[["CalamityMod/AerialiteBar",10]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Tradewinds","note":"빠른 태양광 깃털","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"CalamityMod/Turbulance","job":"rogue","rid":4908,"ingredients":[["CalamityMod/AerialiteBar",10]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Turbulance","note":"바람 칼날 자벨린","targets":["Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"CalamityMod/TyphonsGreed","job":"melee","rid":4708,"ingredients":[["CalamityMod/Voidstone",30],["CalamityMod/DepthCells",30]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Typhon's_Greed","note":"추적 물의 정령","targets":["CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439"]},{"id":"CalamityMod/UrchinMace","job":"melee","rid":4709,"ingredients":[["CalamityMod/SeaRemains",3]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Urchin_Mace","note":"소용돌이 철퇴","targets":["Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222"]},{"id":"CalamityMod/ViridVanguard","job":"summon","rid":4959,"ingredients":[["CalamityMod/IgneousExaltation",1],["CalamityMod/ViralSprout",1],["CalamityMod/UelibloomBar",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Virid_Vanguard","note":"도끼와 검 소환 · 소환 수에 따른 보너스","targets":["CalamityMod/StormWeaverHead","CalamityMod/CeaselessVoid","CalamityMod/Signus","CalamityMod/Polterghast","CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead"]},{"id":"CalamityMod/VoidEdge","job":"melee","rid":4711,"ingredients":[["CalamityMod/HellfireFlamberge",1],["CalamityMod/Necroplasm",15],["CalamityMod/RuinousSoul",3]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Void_Edge","note":"영혼 발사 및 검신 추가 공격","targets":["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/VulcaniteLance","job":"melee","rid":4712,"ingredients":[["CalamityMod/ScoriaBar",10]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Vulcanite_Lance","note":"직접 타격 폭발 · 치명타 추적 불꽃","targets":["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"]},{"id":"CalamityMod/WarloksMoonFist","job":"summon","rid":4960,"ingredients":[["Terraria/items/1297",1],["CalamityMod/Lumenyl",8],["CalamityMod/RuinousSoul",4],["CalamityMod/ExodiumCluster",20]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://calamitymod.wiki.gg/wiki/Warloks'_Moon_Fist","note":"천상의 주먹 소환","targets":["CalamityMod/OldDuke","CalamityMod/DevourerofGodsHead","CalamityMod/Yharon"]},{"id":"CalamityMod/WebBall","job":"rogue","rid":4912,"ingredients":[["Terraria/items/150",30]],"tile":"","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Web_Ball","note":"거미줄 공 · 보스 감속 적용은 미확정","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266"]},{"id":"CalamityMod/WulfrumScrewdriver","job":"melee","rid":4714,"ingredients":[["CalamityMod/WulfrumMetalScrap",10]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://calamitymod.wiki.gg/wiki/Wulfrum_Screwdriver","note":"직접 타격과 나사 발사","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266"]},{"id":"Terraria/items/1226","job":"melee","rid":2512,"ingredients":[["Terraria/items/1006",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Chlorophyte_Claymore","note":"녹조류 구체 발사","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"Terraria/items/1227","job":"melee","rid":2511,"ingredients":[["Terraria/items/1006",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Chlorophyte_Saber","note":"포자 구름","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"Terraria/items/191","job":"melee","rid":2342,"ingredients":[["Terraria/items/331",6],["Terraria/items/209",9]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Thorn_Chakram","note":"가시 차크람","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222"]},{"id":"Terraria/items/2223","job":"ranged","rid":3108,"ingredients":[["Terraria/items/1552",16]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Pulse_Bow","note":"충전 화살","targets":["CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370","CalamityMod/RavagerBody","Terraria/npcs/439","CalamityMod/AstrumDeusHead","Terraria/npcs/396"]},{"id":"Terraria/items/2364","job":"summon","rid":2349,"ingredients":[["Terraria/items/2431",14]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Hornet_Staff","note":"말벌 소환","targets":["Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"Terraria/items/2366","job":"summon","rid":2458,"ingredients":[["Terraria/items/2607",24]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Queen_Spider_Staff","note":"여왕 거미 센트리","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"Terraria/items/3279","job":"melee","rid":2272,"ingredients":[["Terraria/items/57",12]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Malaise","note":"데모나이트 요요","targets":["CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"Terraria/items/3280","job":"melee","rid":2285,"ingredients":[["Terraria/items/1257",12]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Artery","note":"크림테인 요요","targets":["CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"Terraria/items/389","job":"melee","rid":2374,"ingredients":[["Terraria/items/527",1],["Terraria/items/528",1],["Terraria/items/521",7],["Terraria/items/520",7]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Dao_of_Pow","note":"혼란 효과 철퇴 · 보스 면역 고려","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"Terraria/items/4790","job":"melee","rid":2495,"ingredients":[["Terraria/items/1225",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Hallowed_Jousting_Lance","note":"이동 속도 기반 돌격 창","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"Terraria/items/4913","job":"summon","rid":2345,"ingredients":[["Terraria/items/209",15],["Terraria/items/210",3],["Terraria/items/331",12]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Snapthorn","note":"채찍 · 표적 지정 및 공격 속도","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"Terraria/items/5074","job":"summon","rid":2340,"ingredients":[["Terraria/items/154",90],["Terraria/items/150",55]],"tile":"Terraria/WorkBenches","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Spinal_Tap","note":"채찍 · 다수 적 공격","targets":["CalamityMod/SlimeGodCore","Terraria/npcs/113","Terraria/npcs/657","CalamityMod/Cryogen"]},{"id":"Terraria/items/518","job":"magic","rid":2930,"ingredients":[["Terraria/items/531",1],["Terraria/items/502",20],["Terraria/items/520",15]],"tile":"Terraria/Bookcases","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Crystal_Storm","note":"수정 조각 연사","targets":["Terraria/npcs/657","CalamityMod/Cryogen","Terraria/npcs/125","Terraria/npcs/134","Terraria/npcs/127","CalamityMod/AquaticScourgeHead","CalamityMod/BrimstoneElemental","CalamityMod/CalamitasClone","Terraria/npcs/262"]},{"id":"Terraria/items/5294","job":"melee","rid":2353,"ingredients":[["Terraria/items/2431",14]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Hive-Five","note":"벌 생성 요요","targets":["Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]},{"id":"Terraria/items/550","job":"melee","rid":2494,"ingredients":[["Terraria/items/1225",12]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Gungnir","note":"신성 주괴 창","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"Terraria/items/561","job":"melee","rid":2586,"ingredients":[["Terraria/items/1225",20],["Terraria/items/520",15],["Terraria/items/548",25]],"tile":"Terraria/MythrilAnvil","stack":1,"requiresAny":["Terraria/items/525","Terraria/items/1220"],"source":"https://terraria.wiki.gg/wiki/Light_Disc","note":"빛의 원반","targets":["CalamityMod/CalamitasClone","Terraria/npcs/262","CalamityMod/Anahita","CalamityMod/AstrumAureus","Terraria/npcs/245","CalamityMod/PlaguebringerGoliath","Terraria/npcs/636","Terraria/npcs/370"]},{"id":"Terraria/items/743","job":"magic","rid":2233,"ingredients":[["Terraria/items/19",10],["Terraria/items/178",8]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Ruby_Staff","note":"루비 지팡이","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"Terraria/items/744","job":"magic","rid":2250,"ingredients":[["Terraria/items/706",10],["Terraria/items/182",8]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/Diamond_Staff","note":"다이아몬드 지팡이","targets":["Terraria/npcs/50","CalamityMod/DesertScourgeHead","Terraria/npcs/4","CalamityMod/Crabulon","Terraria/npcs/13","Terraria/npcs/266","CalamityMod/HiveMind","CalamityMod/PerforatorHive"]},{"id":"Terraria/items/801","job":"melee","rid":2284,"ingredients":[["Terraria/items/1257",10],["Terraria/items/1329",5]],"tile":"Terraria/Anvils","stack":1,"requiresAny":[],"source":"https://terraria.wiki.gg/wiki/The_Meatball","note":"크림테인 철퇴","targets":["CalamityMod/PerforatorHive","Terraria/npcs/222","Terraria/npcs/668","Terraria/npcs/35","CalamityMod/SlimeGodCore","Terraria/npcs/113"]}];
for(const x of newRecipeWeaponRoutes){
 recipe(x.id,x.rid,x.ingredients,x.tile||null,x.source,'도감 제작식 '+x.rid+' · 재료 및 제작대 획득 조건 확인',[],x.stack);
 if(x.requiresAny.length)proofs[x.id].requiresAny=x.requiresAny;
 for(const b of x.targets){const r=records[b]||hardRecords[b];if(!Object.values(r.weapons[x.job]).flat().includes(x.id))r.weapons[x.job].alternative.push(x.id);r.weaponReview={...(r.weaponReview||{}),[x.id]:{role:'제작 무기 대안',reason:x.note+' · 실측 DPS 순위 미확정.',source:x.source}};}
}
window.bossEarlyV131={records,hardRecords,proofs,proof,jobs,worlds,mechs,armorRole,armorWeaponFit,accessoryMeta,accessoryBounds,accessoryPlan,slotRules,slotOptions};
})();
