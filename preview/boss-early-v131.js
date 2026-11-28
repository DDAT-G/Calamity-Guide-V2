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
function proof(D,boss,id,w,seen=new Set()){
 const rec=records[boss],p=proofs[id],x=D?.items?.[id];if(!rec||D.version!==rec.version||!worlds.includes(w)||!p||!x||seen.has(id)||p.prerequisites.some(k=>k===boss||!rec.allowed.includes(k)||!D.npcs?.[k]))return null;
 const next=new Set(seen).add(id),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),loot=(item,source,kind,cond)=>item?.loot?.some(l=>l.kind===kind&&l.source===source&&l.rate>0&&cond(l.conditions||[]));
 const mode=c=>c.length===1&&(w==="classic"?c[0].endsWith("+NotExpert"):c[0]==="This is an Expert Mode drop rate");
 if(p.kind==="natural")return p; // World-generation/collection path reviewed from documents, not simulated.
 if(p.kind==="enemy")return p.npc!==boss&&D.npcs?.[p.npc]&&loot(x,p.npc,"npc",p.mode?mode:c=>!c.length)?p:null;
 if(p.kind==="bossDrop")return w==="classic"?loot(x,p.npc,"npc",mode)?p:null:loot(x,p.bag,"item",c=>!c.length)&&loot(D.items[p.bag],p.npc,"npc",mode)?p:null;
 if(p.kind==="recipe"){
  const check=q=>{const r=D.recipes?.[q.rid];return x.recipes?.includes(q.rid)&&r&&r.stack===p.stack&&eq(r.ingredients.map(i=>[i.id,i.stack]),q.ingredients)&&eq(r.tiles,p.tiles)&&eq(r.conditions||[],p.conditions)&&eq(r.groups||[],p.groups||[])&&(p.groups||[]).every(g=>D.groups?.[g]?.members?.some(k=>q.ingredients.some(([id])=>id===k)))&&p.tiles.every(t=>D.stationsV41?.tiles?.[t])&&q.ingredients.every(([k,n])=>n>0&&(proof(D,boss,k,w,next)||Object.entries(p.groupAlternatives||{}).some(([g,ids])=>D.groups?.[g]?.members?.includes(k)&&ids.some(id=>D.groups[g].members.includes(id)&&proof(D,boss,id,w,next)))))};
  return check(p)||(p.alternate&&check(p.alternate))?p:null;
 }
 return null;
}
window.bossEarlyV131={records,proofs,proof,jobs,worlds};
})();
