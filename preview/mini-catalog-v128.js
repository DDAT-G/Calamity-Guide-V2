/* V54: compact contextual catalog popover. No copied catalog data. */
(()=>{
'use strict';
const root=$('view-guides');
const pop=node('section',undefined,'mini-catalog-v54');
pop.id='miniCatalogV58';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','false');pop.setAttribute('aria-labelledby','miniCatalogTitleV58');document.body.append(pop);
let anchor=null,entry=null,trail=[],choiceOrigin=null;
const boundTriggers=new WeakSet();
const allowed=(t,id)=>['items','npcs'].includes(t)&&!!D[t]?.[id];
const key=(t,id)=>t+'|'+id;
const short=(value,max=190)=>{if(typeof value!=='string')return '';let s=value.trim().replace(/\s+/g,' ');if(s.length<=max)return s;let p=s.lastIndexOf('. ',max);return p>max*.55?s.slice(0,p+1)+' …':s.slice(0,max).trimEnd()+'…'};
const aliases=(x)=>[x.ko,x.en,x.raw,name(x)].filter(v=>typeof v==='string'&&v.trim().length>=1&&v.length<90&&!/[<>\n]/.test(v)).map(v=>v.trim());
const extra={
'CalamityMod/CharredIdol':['Charred Idol','불타버린 우상'],
'CalamityMod/Seafood':['Seafood','해산물'],
'CalamityMod/InfernalSuevite':['Infernal Suevite','불지옥의 수베이트'],
'CalamityMod/RoseStone':['Rose Stone','장미석'],
'CalamityMod/DesertMedallion':['Desert Medallion','사막의 메달'],
'CalamityMod/StarterBag':['Starter Bag','스타터팩'],
'CalamityMod/AerialiteOre':['Aerialite Ore','창공석'],
'CalamityMod/CryonicOre':['Cryonic Ore','냉동석'],
'CalamityMod/AstralOre':['Astral Ore','아스트랄 광석'],
'CalamityMod/PurifiedGel':['Purified Gel','정제된 젤'],
'CalamityMod/AquaticScourgeHead':['Aquatic Scourge','수중의 무법자','바다의 무법자'],
'CalamityMod/BrimstoneElemental':['Brimstone Elemental','유황 정령','브림스톤 엘레멘탈'],
'CalamityMod/DesertScourgeHead':['Desert Scourge','사막의 무법자'],
'Terraria/npcs/396':['Moon Lord','문 로드','달의 군주'],
'Terraria/npcs/113':['Wall of Flesh','월 오브 플레시'],
'Terraria/items/29':['Life Crystal','생명 수정'],
'Terraria/items/54':['Hermes Boots','헤르메스 부츠'],
'Terraria/items/53':['Cloud in a Bottle','병 속 구름'],
'CalamityMod/SlimeGodCore':['The Slime God','슬라임 갓']
};
/* V63: use the full registered item index, not a length-limited subset. */
const fold=s=>s.replace(/[‘’ʼ]/g,"'").replace(/[‐‑]/g,'-').toLocaleLowerCase('en-US');
const word=c=>!!c&&/[\p{L}\p{N}_]/u.test(c);
const hangul=c=>!!c&&/[가-힣]/.test(c);
const particles=/^(?:뿐만|뿐|으로부터|에서부터|에게서는|에게서|에서는|에서도|에서만|에게도|에게만|으로는|으로도|으로만|까지는|까지도|부터는|부터도|에는|에도|에만|로는|로도|로만|와는|과는|와도|과도|이라면|이라도|이라서|이라고|이라든지|이라는|이라며|이라고도|이라|로부터|으로써|으로서|으로|에서|에게|한테|까지|부터|처럼|보다|하고|이나|이랑|랑|나|라도|이며|이고|인|이다|입니다|용으로|용도|용|은|는|이|가|을|를|의|에|와|과|도|만|로)(?![가-힣])/;
function boundary(text,start,end){
if(word(text[start-1]))return false;
 const connector=c=>!!c&&/['‘’ʼ‐‑-]/.test(c);
 if(connector(text[start-1])&&/[A-Za-z]/.test(text[start-2]||'')&&/[A-Za-z]/.test(text[start]||''))return false;
 if(connector(text[end])&&/[A-Za-z]/.test(text[end-1]||'')&&/[A-Za-z]/.test(text[end+1]||''))return false;
 return !word(text[end])||(hangul(text[end])&&particles.test(text.slice(end)));
}
const allItems=Object.entries(D.items||{}), enIndex=new Map(), added=new Map();
for(const [id,x] of allItems){if(typeof x.en!=='string')continue;const k=fold(x.en.trim());if(!enIndex.has(k))enIndex.set(k,[]);enIndex.get(k).push(id)}
function addAlias(id,a){if(!D.items[id]||!a)return;if(!added.has(id))added.set(id,new Set());added.get(id).add(a)}
/* Explicit alternate names used in the actual walkthrough, resolved by the registered
   English name. Never create a synthetic catalog entry or guess a numeric ID. */
const alternate={
'Ectoplasm':['심령체'],
'Wood':['목재','나무'],'Stone Block':['돌','돌 블록'],'Gel':['젤'],
'Torch':['횃불'],'Work Bench':['작업대'],'Iron Anvil':['철 모루','모루'],'Lead Anvil':['납 모루','모루'],
'Wood Platform':['나무 발판','발판'],'Wooden Platform':['나무 발판','발판'],'Rope':['밧줄'],
'Healing Potion':['회복 물약'],'Lesser Healing Potion':['하급 회복 물약'],'Recall Potion':['귀환 물약'],
'Fallen Star':['떨어진 별','떨어지는 별'],'Mana Crystal':['마나 수정'],'Life Crystal':['생명 수정'],'Life Fruit':['생명 열매'],
'Campfire':['모닥불'],'Heart Lantern':['하트 랜턴'],'Ironskin Potion':['철피부 물약'],'Regeneration Potion':['재생 물약'],'Swiftness Potion':['신속 물약'],
'Gravitation Potion':['중력 물약'],'Obsidian Skin Potion':['흑요석 피부 물약'],'Bottle':['병'],'Bottled Water':['물병','병에 담긴 물'],
'Wooden Door':['나무 문'],'Wooden Chair':['나무 의자'],'Chest':['상자'],'Gold Chest':['황금 상자'],'Frozen Chest':['설원 상자'],
'Iron Ore':['철 광석'],'Lead Ore':['납 광석'],'Gold Ore':['금 광석'],'Platinum Ore':['백금 광석'],
'Iron Bar':['철 주괴'],'Lead Bar':['납 주괴'],'Gold Bar':['금 주괴'],'Platinum Bar':['백금 주괴'],
'Gold Broadsword':['금 브로드소드'],'Platinum Broadsword':['백금 브로드소드'],
'Gold Bow':['금 활'],'Platinum Bow':['백금 활'],'Wooden Bow':['나무 활'],'Wooden Arrow':['나무 화살'],'Jester’s Arrow':['광대의 화살'],"Jester's Arrow":['광대의 화살'],
'Enchanted Sword':['마법의 검'],'Wand of Sparking':['반짝임의 완드'],'Amethyst Staff':['자수정 지팡이'],
'Flurry Boots':['플러리 부츠'],'Hermes Boots':['헤르메스 부츠'],'Cloud in a Bottle':['병 속 구름'],
'Cobweb':['거미줄'],'Silk':['비단'],'Loom':['베틀'],'Sand Block':['모래'],'Cactus':['선인장'],
'Lens':['렌즈'],'Suspicious Looking Eye':['수상한 눈'],'Shield of Cthulhu':['크툴루의 방패'],
'Slime Crown':['슬라임 왕관'],'Gold Crown':['금 왕관'],'Platinum Crown':['백금 왕관'],'Slime Hook':['슬라임 갈고리'],
'Coral':['산호'],'Seashell':['조개껍데기'],'Starfish':['불가사리'],'Glowing Mushroom':['발광 버섯'],
'Demonite Ore':['악마석'],'Crimtane Ore':['진홍석'],'Shadow Scale':['그림자 비늘'],'Tissue Sample':['조직 표본'],
'Nightmare Pickaxe':['악몽의 곡괭이','악몽 곡괭이'],'Deathbringer Pickaxe':['죽음의 인도자 곡괭이'],'Feather':['깃털'],'Bee Wax':['밀랍'],
'Golden Key':['황금 열쇠'],'Shadow Key':['그림자 열쇠'],'Shadow Chest':['그림자 상자'],
'Hellstone':['지옥석'],'Hellstone Bar':['지옥석 주괴'],'Obsidian':['흑요석'],'Hellforge':['지옥 화로'],
'Solidifier':['슬라임 제작대'],'Guide Voodoo Doll':['가이드 부두 인형'],'Demon Heart':['악마의 심장'],
'Gelatin Crystal':['젤라틴 크리스탈'],'Soul of Flight':['비행의 영혼'],'Soul of Light':['빛의 영혼'],'Soul of Night':['밤의 영혼'],'Soul of Sight':['시야의 영혼'],'Soul of Might':['힘의 영혼'],'Soul of Fright':['공포의 영혼'],
'Spider Fang':['거미 송곳니'],'Temple Key':['사원 열쇠'],'Lihzahrd Power Cell':['리자드 파워 셀'],'Picksaw':['픽소우'],'Beetle Husk':['딱정벌레 껍질'],
'Luminite':['루미나이트'],'Luminite Bar':['루미나이트 주괴'],'Ancient Manipulator':['고대의 매니퓰레이터'],
'Hallowed Bar':['신성한 주괴'],'Chlorophyte Ore':['녹조류 광석'],'Chlorophyte Bar':['녹조류 주괴'],
'Mechanical Eye':['기계 눈'],'Mechanical Worm':['기계 지렁이'],'Mechanical Skull':['기계 해골'],
'Power Cell':['파워 셀'],'Draedon Power Cell':['파워 셀'],'Draedon’s Power Cell':['파워 셀'],"Draedon's Power Cell":['파워 셀'],
'Wulfrum Metal Scrap':['울프럼 금속 파편','울프럼 파편'],'Energy Core':['에너지 코어'],
'Stormlion Mandible':['스톰라이언 턱'],'Aerialite Bar':['창공석 주괴'],'Pearl Shard':['진주 파편'],'Ashes of Calamity':['재앙의 잿가루'],
'Perennial Ore':['다년생 광석'],'Perennial Bar':['다년생 주괴'],'Hallowed Ore':['신성한 광석']
};
for(const [en,values] of Object.entries(alternate))for(const id of enIndex.get(fold(en))||[])for(const a of values)addAlias(id,a);
for(const [en,ko] of [['Cobalt','코발트'],['Palladium','팔라듐'],['Mythril','미스릴'],['Orichalcum','오리칼쿰'],['Adamantite','아다만타이트'],['Titanium','티타늄']]){
for(const suffix of ['Ore','Bar','Pickaxe','Anvil','Forge'])for(const id of enIndex.get(fold(en+' '+suffix))||[]){const korean={Ore:'광석',Bar:'주괴',Pickaxe:'곡괭이',Anvil:'모루',Forge:'제련로'}[suffix];addAlias(id,ko+' '+korean);if(suffix==='Ore'||suffix==='Bar')addAlias(id,ko)}
}
/* V80: prefer current registered English names; accept historic aliases only
   when one side resolves uniquely. No guessed internal IDs. */
const renamedPairs=[
 ["Moon Walkers","Celestial Tracers"],["Void Striders","Elysian Tracers"],
 ["Dimension-Tearing Disk","Eradicator"],["Sacred Strawberry","Dragonfruit"],
 ["Tainted Cloudberry","Elderberry"],["Void Eater Marionette","Staff of the Mechworm"],
 ["Thread of Eradication","Deathwind"],["Wulfrum Screwdriver","Wulfrum Blade"],
 ["Mark of Providence","Rune of Kos"]
];
for(const [current,legacy] of renamedPairs){
 const now=enIndex.get(fold(current))||[],old=enIndex.get(fold(legacy))||[];
 if(now.length===1&&old.length===0)addAlias(now[0],legacy);
 else if(old.length===1&&now.length===0)addAlias(old[0],current);
}
for(const id of enIndex.get(fold("Deathbringer Pickaxe"))||[])addAlias(id,"사신의 곡괭이");
const armorSets=[['Victide','빅타이드'],['Aerospec','창공석'],['Wulfrum','울프럼'],['Statigel','스태티젤'],['Desert Prowler','사막 방랑자'],['Daedalus','다이달로스'],['Reaver','리버'],['Crystal Assassin','크리스탈 암살자'],['Spider','거미'],['Bee','벌'],['Beetle','딱정벌레'],['Spectre','스펙터'],['Shroomite','쉬루마이트'],['Tiki','티키'],['Spooky','으스스'],['Hallowed','신성'],['Astral','아스트랄'],['Empyrean','엠피리언'],['Solar Flare','태양 플레어'],['Vortex','볼텍스'],['Nebula','성운'],['Stardust','스타더스트'],['Tarragon','타라곤'],['Bloodflare','블러드플레어'],['God Slayer','갓 슬레이어'],['Silva','실바'],['Auric Tesla','오릭 테슬라'],['Demonshade','데몬셰이드'],['Gem Tech','젬 테크'],['Titan Heart','타이탄 하트'],['Snow Ruffian','설원의 무법자']];
for(const [en,ko] of armorSets){const prefix=fold(en)+' ';for(const [id,x] of allItems){if(!Array.isArray(x.categories)||!x.categories.includes('armor')||!fold(x.en||'').startsWith(prefix))continue;for(const a of [en+' armor',en+' 방어구',ko+' 방어구',en+' 세트',ko+' 세트'])addAlias(id,a)}}
const bareArmorV124=new Set(['Victide','Aerospec','Statigel','Daedalus','Tarragon','Bloodflare','God Slayer','Auric Tesla','Demonshade','Gem Tech','Empyrean','Snow Ruffian','Silva'].map(fold));
for(const [en] of armorSets){if(!bareArmorV124.has(fold(en))||enIndex.has(fold(en)))continue;for(const [id,x] of allItems)if(x.categories?.includes('armor')&&fold(x.en||'').startsWith(fold(en)+' '))addAlias(id,en)}
for(const [en,alias] of [['Daedalus Stormbow','Stormbow'],['Celestial Sigil','Sigil'],['Celestial Onion','Onion'],['Rock','The Rock']]){const ids=enIndex.get(fold(en))||[];if(ids.length===1)addAlias(ids[0],alias)}
for(const [en,ko] of [['Solar','태양'],['Vortex','볼텍스'],['Nebula','성운'],['Stardust','스타더스트']])for(const id of enIndex.get(fold(en+' Fragment'))||[]){addAlias(id,en+' 파편');addAlias(id,ko+' 파편')}
const single=new Set(['젤','돌']);
const generic=new Set(['무기','방어구','장신구','재료','광석','주괴','도구','아이템','보스','몬스터','이벤트','물약','날개','곡괭이','도끼','검','활','화살','총','지팡이','탄약','머리','몸통','다리','손','눈','벽','문','의자','공격','회복','마법','소환','근접','원거리','로그','강화','정리','제작','탐험','선택','조건','사용','지상','지하','물','불','밤','낮','별']);
function names(t,id){const x=D[t]?.[id];if(!x)return[];const all=[...aliases(x),...(extra[id]||[]),...(t==='items'?[...(added.get(id)||[])]:[])];const out=new Set();for(const a of all){if(!a||!a.trim())continue;out.add(a.trim());if(/[가-힣]/.test(a)&&/ /.test(a)&&!/[A-Za-z]/.test(a))out.add(a.replace(/\s+/g,''))}return [...out]}
function insert(map,k,t,id,a){let v=map.get(k);if(!v){v={k,a,entries:[]};map.set(k,v)}if(!v.entries.some(e=>e.id===id&&e.t===t))v.entries.push({t,id})}
const bossByNameV93=new Map();
for(const [id,...values] of [["Terraria/npcs/4","크툴루의 눈","Eye of Cthulhu","The Eye of Cthulhu"],["Terraria/npcs/50","킹 슬라임","King Slime"],["Terraria/npcs/13","세상을 먹는 자","Eater of Worlds"],["Terraria/npcs/266","크툴루의 뇌","Brain of Cthulhu"],["Terraria/npcs/222","여왕벌","Queen Bee"],["Terraria/npcs/35","스켈레트론","Skeletron"],["Terraria/npcs/113","월 오브 플레시","Wall of Flesh"],["Terraria/npcs/657","여왕 슬라임","Queen Slime"],["Terraria/npcs/125","쌍둥이","The Twins"],["Terraria/npcs/134","파괴자","The Destroyer"],["Terraria/npcs/127","스켈레트론 프라임","Skeletron Prime"],["Terraria/npcs/262","플랜테라","Plantera"],["Terraria/npcs/245","골렘","Golem"],["Terraria/npcs/370","피시론 공작","듀크 피시론","Duke Fishron"],["Terraria/npcs/636","빛의 여제","Empress of Light"],["Terraria/npcs/439","광신도","Lunatic Cultist"],["Terraria/npcs/396","문 로드","달의 군주","Moon Lord"],["CalamityMod/DesertScourgeHead","사막의 무법자","Desert Scourge"],["CalamityMod/Crabulon","크래뷸론","Crabulon"],["CalamityMod/HiveMind","하이브 마인드","The Hive Mind"],["CalamityMod/PerforatorHive","퍼포레이터 하이브","퍼포레이터","Perforator Hive"],["CalamityMod/SlimeGodCore","슬라임 갓","The Slime God"],["CalamityMod/Cryogen","크라이오젠","Cryogen"],["CalamityMod/AquaticScourgeHead","수중의 무법자","바다의 무법자","Aquatic Scourge"],["CalamityMod/BrimstoneElemental","유황 정령","Brimstone Elemental"],["CalamityMod/CalamitasClone","칼라미타스 클론","Calamitas Clone"],["CalamityMod/AstrumAureus","아스트럼 아우레우스","Astrum Aureus"],["CalamityMod/PlaguebringerGoliath","역병 인도자 골리앗","역병을 부르는 골리앗","Plaguebringer Goliath"],["CalamityMod/RavagerBody","라바저","래비저","Ravager"],["CalamityMod/AstrumDeusHead","아스트럼 데우스","Astrum Deus"],["CalamityMod/ProfanedGuardianCommander","부정한 수호자들","Profaned Guardians"],["CalamityMod/Dragonfolly","드래곤폴리","Dragonfolly"],["CalamityMod/Providence","프로비던스","Providence"],["CalamityMod/StormWeaverHead","스톰 위버","Storm Weaver"],["CalamityMod/CeaselessVoid","시즈리스 보이드","Ceaseless Void"],["CalamityMod/Signus","시그너스","Signus"],["CalamityMod/Polterghast","폴터가스트","Polterghast"],["CalamityMod/OldDuke","올드 듀크","Old Duke"],["CalamityMod/DevourerofGodsHead","신들의 포식자","Devourer of Gods"],["CalamityMod/Yharon","야론","Yharon"],["CalamityMod/SupremeCalamitas","슈프림 칼라미타스","Supreme Calamitas"],["CalamityMod/PrimordialWyrmHead","태고의 고룡","Primordial Wyrm"]])if(allowed('npcs',id))for(const a of values)bossByNameV93.set(fold(a),[{t:'npcs',id}]);
const globalNames=new Map();
for(const [id] of allItems)for(const a of names('items',id)){const k=fold(a);if((k.length<2&&!single.has(a))||/^[\d\s\p{P}\p{S}]+$/u.test(k)||generic.has(a))continue;insert(globalNames,k,'items',id,a)}
function buckets(map){const b=new Map();for(const v of map.values()){const c=v.k[0];if(!b.has(c))b.set(c,[]);b.get(c).push(v)}for(const list of b.values())list.sort((a,b)=>b.k.length-a.k.length);return b}
for(const [k,entries] of bossByNameV93)for(const e of entries)insert(globalNames,k,e.t,e.id,k);
// V113: reserve documented enemy phrases; only catalog-backed targets.
// Encounter-specific IDs below already occur in the guide's explicit NPC references.
const enemyRulesV113=[["Harpy",["Harpy"],"Terraria/"],["하피",["Harpy"],"Terraria/"],["Devil Fish",["Devil Fish"],"CalamityMod/","CalamityMod/DevilFish"],["Chaotic Puffer",["Chaotic Puffer"]],["Draconic Swarmer",["Draconic Swarmer"],"CalamityMod/","CalamityMod/WildBumblebirb"],["Phantom Spirit",["Phantom Spirit"]],["Ghost Bell",["Ghost Bell"]],["Shockstorm Shuttle",["Shockstorm Shuttle"]],["Aero Slime",["Aero Slime"]],["Blight Slime",["Blight Slime"]],["Dungeon Spirit",["Dungeon Spirit"],"Terraria/"],["Hive Tumor",["Hive Tumor"]],["Perforator Cyst",["Perforator Cyst"]],["Colossal Squid",["Colossal Squid"]],["Atlas",["Atlas"]],["Guardian Healer",["Guardian Healer","Profaned Guardian Healer"]],["Guardian Defender",["Guardian Defender","Profaned Guardian Defender"]],["Guardian Commander",["Guardian Commander","Profaned Guardian Commander"],"CalamityMod/","CalamityMod/ProfanedGuardianCommander"],["Soul Seekers",["Soul Seeker","Soul Seekers"],"CalamityMod/","CalamityMod/SoulSeekerSupreme"],["Sepulcher",["Sepulcher"],"CalamityMod/","CalamityMod/SepulcherHead"]];
const curatedNpcV117=[["와이번",["Wyvern"],"Terraria/"],["Wyvern",["Wyvern"],"Terraria/"],["던전 슬라임",["Dungeon Slime"],"Terraria/"],["Dungeon Slime",["Dungeon Slime"],"Terraria/"],["Black Recluse",["Black Recluse"],"Terraria/","Terraria/npcs/163"],["오염 미믹",["Corrupt Mimic"],"Terraria/"],["오염지대 미믹",["Corrupt Mimic"],"Terraria/"],["신성 미믹",["Hallowed Mimic"],"Terraria/"],["거대 조개",["Giant Clam"],"CalamityMod/","CalamityMod/GiantClam"],["Giant Clam",["Giant Clam"],"CalamityMod/","CalamityMod/GiantClam"],["울프럼 증폭기",["Wulfrum Amplifier"],"CalamityMod/","CalamityMod/WulfrumAmplifier"],["Dark Energy",["Dark Energy"],"CalamityMod/"],["Brimstone Hearts",["Brimstone Heart","Brimstone Hearts"],"CalamityMod/"],["아나히타",["Anahita"],"CalamityMod/","CalamityMod/Anahita"],["Anahita",["Anahita"],"CalamityMod/","CalamityMod/Anahita"],["레비아탄",["Leviathan","The Leviathan"],"CalamityMod/"],["Leviathan",["Leviathan","The Leviathan"],"CalamityMod/"],["고블린 땜장이",["Goblin Tinkerer"],"Terraria/"],["의류상",["Clothier"],"Terraria/"],["대마법사",["Archmage"],"CalamityMod/"],["Ares",["XF-09 Ares"],"CalamityMod/","CalamityMod/AresBody"],["아레스",["XF-09 Ares"],"CalamityMod/","CalamityMod/AresBody"],["Artemis",["XS-01 Artemis"],"CalamityMod/","CalamityMod/Artemis"],["아르테미스",["XS-01 Artemis"],"CalamityMod/","CalamityMod/Artemis"],["Apollo",["XS-03 Apollo"],"CalamityMod/","CalamityMod/Apollo"],["아폴로",["XS-03 Apollo"],"CalamityMod/","CalamityMod/Apollo"],["Thanatos",["XM-05 Thanatos"],"CalamityMod/","CalamityMod/ThanatosHead"],["타나토스",["XM-05 Thanatos"],"CalamityMod/","CalamityMod/ThanatosHead"]];
curatedNpcV117.push(['던전 유령',['Dungeon Spirit'],'Terraria/','Terraria/npcs/288']);
curatedNpcV117.push(["울프럼 로버",["Wulfrum Rover"],"CalamityMod/","CalamityMod/WulfrumRover"]);
const namedEnemyV112=new Map();
for(const [label,registered,prefix='CalamityMod/',explicit] of enemyRulesV113){
 const k=fold(label),expected=new Set(registered.map(fold));
 const hits=Object.entries(D.npcs||{}).filter(([id,x])=>id.startsWith(prefix)&&typeof x?.en==='string'&&expected.has(fold(x.en.trim())));
 const entries=explicit&&allowed('npcs',explicit)?[{t:'npcs',id:explicit}]:hits.length===1?[{t:'npcs',id:hits[0][0]}]:[];
 namedEnemyV112.set(k,entries);
 globalNames.set(k,{k,a:label,entries});
}
// V116: verified guide terminology, resolved only against unique registered English names.
// V117: guide-reviewed aliases. A missing/ambiguous full name reserves the phrase,
// preventing an incorrect shorter link (e.g. a Lens inside Black Lens).
// V119: real-catalog variants; show choices rather than inventing a unique ID.
const npcVariantsV119=[["Phantom Spirit",["CalamityMod/PhantomSpirit","CalamityMod/PhantomSpiritS","CalamityMod/PhantomSpiritM","CalamityMod/PhantomSpiritL"],["Phantom Spirit"]],["Blight Slime",["CalamityMod/EbonianBlightSlime","CalamityMod/CrimulanBlightSlime"],["Ebonian Blight Slime","Crimulan Blight Slime"]],["DoG",["CalamityMod/DevourerofGodsHead"],["Devourer of Gods","The Devourer of Gods"]]];
for(const [label,ids,expected] of npcVariantsV119){
 const k=fold(label),entries=ids.every(id=>allowed('npcs',id)&&expected.some(en=>fold(en)===fold(D.npcs[id].en||'')))?ids.map(id=>({t:'npcs',id})):[];
 namedEnemyV112.set(k,entries);globalNames.set(k,{k,a:label,entries});
}
const curatedItemsV117=[["Ectoplasm",["심령체"]],["Recall Potion",["귀환 포션"]],["Pixie Dust",["픽시의 가루","픽시 가루"]],["Antlion Mandible",["개미귀신 턱"]],["Stormlion Mandible",["스톰라이언 턱"]],["Band of Regeneration",["재생의 밴드"]],["Black Lens",["검은 렌즈"]],["Bone",["뼈"]],["Cloud",["구름 블록"]],["Living Shard",["생명의 파편"]]];
const namedItemV116=new Map();
const reviewedNamesV117=new Map();
function registerReviewedV117(label,t,ids,expected){
 const k=fold(label),entries=ids.map(id=>({t,id}));
 reviewedNamesV117.set(k,{label,t,expected,entries});
 (t==='items'?namedItemV116:namedEnemyV112).set(k,entries);
 globalNames.set(k,{k,a:label,entries});
}
for(const [label,registered,prefix,explicit] of curatedNpcV117){
 const expected=new Set(registered.map(fold));
 const hits=Object.entries(D.npcs||{}).filter(([id,x])=>id.startsWith(prefix)&&typeof x.en==='string'&&expected.has(fold(x.en.trim())));
 const roots=[...new Set(hits.map(([id])=>typeof encounterRoot==='function'?encounterRoot(id):id))].filter(id=>allowed('npcs',id));
 const verifiedExplicit=explicit&&allowed('npcs',explicit)&&expected.has(fold(String(D.npcs[explicit].en||'').trim()));
 registerReviewedV117(label,'npcs',verifiedExplicit?[explicit]:roots.length===1?roots:[],registered);
}
for(const [en,labels] of curatedItemsV117){
 const ids=enIndex.get(fold(en))||[];
 for(const label of labels)registerReviewedV117(label,'items',ids.length===1?ids:[],[en]);
}
for(const [label,en] of [['심령체','Ectoplasm']]){
 const ids=enIndex.get(fold(en))||[];
 if(ids.length===1){const k=fold(label),entries=[{t:'items',id:ids[0]}];namedItemV116.set(k,entries);globalNames.set(k,{k,a:label,entries})}
}
function exactMaterialV116(text){
 const k=fold(text.trim());
 if(!k||generic.has(text.trim()))return null;
 const hits=(globalNames.get(k)?.entries||[]).filter(e=>e.t==='items');
 return hits.length===1?{start:text.indexOf(text.trim()),end:text.indexOf(text.trim())+text.trim().length,entries:hits}:null;
}
const byFirst=buckets(globalNames);
const reviewedBucketsV117=buckets(new Map([...reviewedNamesV117].map(([k,v])=>[k,{k,a:v.label,entries:v.entries}])));
function reviewedMentionsV117(text,refs=[],existingHits){
 const hits=existingHits||matches(text,localNames(refs),refs),lower=fold(text),out=[];
 for(let i=0;i<text.length;i++){
  if(word(text[i-1]))continue;
  const match=(reviewedBucketsV117.get(lower[i])||[]).find(v=>lower.startsWith(v.k,i)&&boundary(text,i,i+v.k.length));
  if(!match)continue;
  const end=i+match.k.length,rule=reviewedNamesV117.get(match.k);
  const actual=hits.find(h=>h.start===i&&h.end===end);
  if(rule.t==='npcs'&&hits.some(h=>h.start===i&&h.end>end&&h.entries.length===1&&h.entries[0].t==='items'&&fold(D.items[h.entries[0].id]?.en||'')===fold(text.slice(h.start,h.end))&&/^[\u0027\u2019]s?\s/i.test(text.slice(end,h.end)))){i=end-1;continue;}
  out.push({text:text.slice(i,end),start:i,end,t:rule.t,expected:rule.expected,registered:rule.entries,linked:!!actual&&rule.entries.length===1&&actual.entries.length===1&&actual.entries[0].t===rule.t&&actual.entries[0].id===rule.entries[0].id});
  i=end-1;
 }
 return out;
}
function localNames(refs){const map=new Map();for(const [t,id] of refs){if(!allowed(t,id))continue;for(const a of names(t,id)){const k=fold(a);if(k.length<2&&!single.has(a)||generic.has(a))continue;insert(map,k,t,id,a)}}return buckets(map)}
/* Shared suffix shorthand: e.g. 철피부·재생·신속 물약 or 금/백금 활.
   Link each displayed term only if every expanded name resolves in the catalog. */

function combinedEntries(k,localEntry,globalEntry){
 const entries=[...new Map([...(localEntry?.entries||[]),...(globalEntry?.entries||[])].map(e=>[key(e.t,e.id),e])).values()];
 if(/[a-z]/i.test(k)&&!/[가-힣]/.test(k)&&entries.every(e=>e.t==='items')){
  const exact=entries.filter(e=>typeof D.items[e.id]?.en==='string'&&fold(D.items[e.id].en.trim())===k);
  if(exact.length)return exact;
 }
 return entries;
}
function sharedNames(text,local){
const out=new Map();
// The same phrase is a lore item; preserve an explicit lore context.
for(const m of text.matchAll(/레비아탄과\s*아나히타/gu)){
 const start=m.index,end=start+m[0].length;
 if(!boundary(text,start,end))continue;
 const before=text.slice(Math.max(0,start-22),start),after=text.slice(end,end+25);
 if(/(?:로어|Lore|아이템명)\s*[:：]?\s*$/i.test(before)||/^\s*(?:의\s*)?(?:로어|Lore|기념품|트로피|가면|유물)/i.test(after))continue;
 const ids=['CalamityMod/Leviathan','CalamityMod/Anahita'];
 if(!ids.every(id=>allowed('npcs',id)))continue;
 const second=start+m[0].lastIndexOf('아나히타');
 out.set(start,{start,end:start+'레비아탄'.length,entries:[{t:'npcs',id:ids[0]}]});
 out.set(second,{start:second,end,entries:[{t:'npcs',id:ids[1]}]});
}
 for(const m of text.matchAll(/(?<![\p{L}\p{N}_])(빛|밤)\s*[\/·]\s*(빛|밤)의 영혼/gu)){
 if(m[1]===m[2]||!boundary(text,m.index,m.index+m[0].length))continue;
 const ids=[m[1],m[2]].map(k=>enIndex.get(fold(k==='빛'?'Soul of Light':'Soul of Night'))||[]);
 if(ids.some(a=>a.length!==1))continue;
 const a=m.index,b=m.index+m[0].lastIndexOf(m[2]);out.set(a,{start:a,end:a+1,entries:[{t:'items',id:ids[0][0]}]});out.set(b,{start:b,end:m.index+m[0].length,entries:[{t:'items',id:ids[1][0]}]});
 }
const re=/(?<![\p{L}\p{N}_])((?:[가-힣A-Za-z]+(?:\s*[·/]\s*|\s+또는\s+|\s+및\s+)){1,6}[가-힣A-Za-z]+)\s+(물약|광석|주괴|곡괭이|브로드소드|활|왕관|파편)(?![A-Za-z0-9_])/gu;
for(const m of text.matchAll(re)){if(!boundary(text,m.index,m.index+m[0].length))continue;const parts=[...m[1].matchAll(/[가-힣A-Za-z]+/g)].filter(x=>!['또는','및'].includes(x[0]));const resolved=parts.map(x=>{const k=fold(x[0]+' '+m[2]);const entries=combinedEntries(k,(local.get(k[0])||[]).find(v=>v.k===k),globalNames.get(k));return entries.length?{entries}:null});if(resolved.some(x=>!x))continue;
for(let j=0;j<parts.length;j++){const p=parts[j],start=m.index+p.index,end=j===parts.length-1?m.index+m[0].length:start+p[0].length;if(!boundary(text,start,end))continue;out.set(start,{start,end,entries:resolved[j].entries})}
}return out
}
function contextualEntries(text,start,end,entries){
 const exactItem=namedItemV116.get(fold(text.slice(start,end)));if(exactItem!==undefined)return exactItem;
 const exactEnemy=namedEnemyV112.get(fold(text.slice(start,end)));
 if(fold(text.slice(start,end))==='dog'&&text.slice(start,end)!=='DoG')return [];
 if(exactEnemy!==undefined)return exactEnemy;
 const boss=bossByNameV93.get(fold(text.slice(start,end)));
 if(boss){
 const after=text.slice(end,end+42),before=text.slice(Math.max(0,start-30),start);
 const itemContext=/^\s*(?:의\s*)?(?:트로피|기념품|가면|마스크|유물|조각상|로어|Lore|Trophy|Relic|Mask|Statue)/i.test(after)||/(?:로어|기념품|아이템명)\s*[:：]?\s*$/.test(before);
 const broad=/^(?:쌍둥이|파괴자|골렘|광신도|Golem|The Destroyer)$/i.test(text.slice(start,end));
 const context=/(?:보스|기계|전투|소환|처치|공략|해금|격파|드롭|이후|먼저|대상|패턴|준비|아레나)/.test(before+after);
 if(!itemContext&&(!broad||context))return boss;
 return [];
 }

 const term=text.slice(start,end),before=text.slice(Math.max(0,start-36),start),after=text.slice(end,end+38);
 const select=(t,id)=>allowed(t,id)?[{t,id}]:entries;
 const material={나무:'Wood',돌:'Stone Block',모래:'Sand Block',병:'Bottle'}[term];
 if(material&&/^\s*(?:\d+\s*개|[×x]\s*\d+)/.test(after)){const ids=enIndex.get(fold(material))||[];if(ids.length===1)return select('items',ids[0])}
 if(term==='돌'&&/^\s*계열/.test(after))return [];
 if(term==='소용돌이'&&/^\s*기둥/.test(after))return [];
 if(term==='황금 상자'&&(/(?:지하|잠긴)\s*$/.test(before)||/헤르메스 부츠|황금 열쇠/.test(after)))return select('items','Terraria/items/306');
 if(term==='설원 상자'&&/플러리 부츠/.test(before+after))return select('items','Terraria/items/681');
 if(term==='벌집'&&/퍼포레이터|진홍지대/.test(before)&&/지렁이/.test(after))return select('npcs','CalamityMod/PerforatorHive');
 const bosses={'사막의 무법자':'CalamityMod/DesertScourgeHead','크툴루의 눈':'Terraria/npcs/4','파괴자':'Terraria/npcs/134'};
 if(bosses[term]&&/^\s*(?:처치|소환|공략|또는\s*월 오브 플레시 처치)/.test(after))return select('npcs',bosses[term]);
 return entries;
}
// V92: a dictionary hit is not evidence of an item mention.
// Bare Korean common nouns need positive item evidence. Explicit catalog buttons
// are unaffected. Qualified names and verified shared-suffix names still work.
const safeBareKorean=new Set((
 '젤 목재 횃불 작업대 밧줄 모루 화로 용광로 베틀 비단 거미줄 선인장 렌즈 산호 조개껍데기 불가사리 악마석 진홍석 지옥석 흑요석 밀랍 루비 사파이어 에메랄드 토파즈 자수정 다이아몬드 호박 루미나이트 창공석 냉동석 유리블룸 엑소디엄 코스밀라이트 스코리아 아다만타이트 오리칼쿰 미스릴 팔라듐 코발트 티타늄 에어로젤 테라토마 픽소우 파워셀 스타터팩 아스트랄라이트 깃털 '+
 '킹슬라임 크래뷸론 크라이오젠 스켈레트론 플랜테라 골렘 듀크피시론 야론 프로비던스 폴터가스트 칼라미타스 아나히타 레비아탄 시그너스 올드듀크 라바저 퍼포레이터 아르테미스 아폴로 아레스 타나토스'
).split(/\s+/).filter(Boolean));
const commonKorean=new Set((
 '중심 핵심 기준 목표 목적 방법 방향 위치 공간 거리 범위 경로 순서 단계 조건 결과 상태 효과 기능 역할 종류 차이 비교 판단 전략 전술 전환 진행 준비 계획 선택 확인 확보 유지 관리 정리 집중 대응 조절 조정 설정 변경 반복 최적화 강화 성장 투자 활용 지원 보조 기본 일반 심화 초보 뉴비 전문 전문가 마스터 클래식 공격 방어 피해 회복 보호 이동 달리기 점프 비행 돌진 회피 명중 관통 탄막 폭발 유도 추적 발사 충전 해금 보상 획득 드롭 제작 채광 탐험 파밍 전투 생존 생명 체력 마나 분노 아드레날린 스텔스 심장 수정 영혼 그림자 귀환 유황 정글 사막 심연 설원 던전 우주 지옥 천체 태양 달빛 별빛 빛 어둠 밤 낮 물 불 바람 얼음 땅 구름 돌 나무 상자 발판 문 의자 병 유리 모래 눈 해골 두개골 뼈 벌집 기계 파편 코어 에너지 방패 날개 부츠 검 활 총 지팡이 무기 도구 장비 방어구 장신구 아이템 재료 광석 주괴 보스 몬스터 적 부하 머리 몸통 꼬리 손 다리 가이드 상인 악마 천사 폭풍 운명 혼돈 질서 균형 평화 희망 절망 기억 시간 공허 소용돌이 수호자 해방 파괴 복수 복귀 종말 마지막 처음 시작 끝 후보 구간 좌우 전후 순간 연결 집중력 포기 실전 실제 필요 우선 이후 이전 추가 공통 선행 영구 보관 수집'
).split(/\s+/));
const commonEnglish=new Set('on off in out a an the and or to of for is it at by from up down left right normal advanced beginner master expert classic revengeance death boss armor item damage attack defense core energy rage adrenaline stealth power life mana mode stage phase step page focus center centre'.split(' '));
function hasItemEvidence(text,start,end,entries,refs){
 const term=text.slice(start,end),before=text.slice(Math.max(0,start-48),start),after=text.slice(end,end+48);
 const local=entries.some(e=>refs.some(r=>r[0]===e.t&&r[1]===e.id));
 // An explicitly marked item name is accepted only when it also resolves
 // to a referenced entry, not just because a noun is quoted.
 const marked=(/아이템(?:명)?\s*[:：]?\s*["'‘“「『]?$/.test(before)&&/^(?:["'’”」』]|\s|은|는|이|가|을|를|의|$)/.test(after))||
  (/["'‘“「『]$/.test(before)&&/^["'’”」』]\s*(?:아이템|을\s*(?:제작|장착|획득)|를\s*(?:제작|장착|획득))/.test(after));
 if(local&&marked)return true;
 // These are intentionally context-sensitive even if a section references
 // the corresponding item: e.g. 나무 밑동 is not a Wood item mention.
 if(/^(?:나무|돌|모래|병|발판|상자|유리|벌집|심장|수정|코어|파편|영혼|부츠)$/.test(term)){
  if(/^(?:\s*계열|\s*밑동|\s*기둥|\s*중심|\s*모양|\s*부분|\s*주변)/.test(after))return false;
  return /^(?:\s*\d+\s*(?:개|장|병)|\s*[×x]\s*\d+|\s*제작\s*재료)/.test(after)||
    (local&&/^(?:을|를|은|는)?\s*(?:제작(?:합니다|하세요|할|하고|하기|해|법)?|장착(?:합니다|하세요|하고|할)?|획득(?:합니다|하세요|하고|할)?|드롭(?:합니다|률|되는)?|구매(?:합니다|하세요|하고)?|채굴(?:합니다|하세요|하고)?)(?![가-힣])/.test(after));
 }
 // For other ambiguous words use explicit local identity + a direct item action.
 // Common grammar/strategy vocabulary is never inferred from an action alone.
 if(commonKorean.has(term)||commonEnglish.has(fold(term)))return false;
 return local&&/^(?:을|를|은|는)?\s*(?:제작(?:합니다|하세요|할|하고|하기|해|법)?|장착(?:합니다|하세요|하고|할)?|획득(?:합니다|하세요|하고|할)?|드롭(?:합니다|률|되는)?|구매(?:합니다|하세요|하고)?|소환(?:합니다|하세요|하고)?|처치(?:합니다|하세요|하고|한|후)?)(?![가-힣])/.test(after);
}
function confidentMention(text,start,end,entries,refs){
 const term=text.slice(start,end),k=fold(term);
 if(!entries.length)return false;
 if(namedItemV116.get(k)?.some(e=>entries.some(v=>v.t===e.t&&v.id===e.id)))return true;
 // A resolved contextual NPC match from V90 is stronger than bare-noun matching.
 if(entries.every(e=>e.t==='npcs')&&(namedEnemyV112.has(k)||bossByNameV93.get(k)?.some(b=>entries.some(e=>e.id===b.id))))return true;
 if(entries.every(e=>e.t==='npcs')&&/^(?:벌집|파괴자)$/.test(term)&&/(?:퍼포레이터|진홍지대|지렁이|처치|소환|공략)/.test(text.slice(Math.max(0,start-36),end+38)))return true;
 if(/^[가-힣]+$/.test(term)){
  if(safeBareKorean.has(term)&&!commonKorean.has(term))return true;
  return hasItemEvidence(text,start,end,entries,refs);
 }
 if(/^[A-Za-z]+$/.test(term)&&commonEnglish.has(k))return hasItemEvidence(text,start,end,entries,refs);
 if(/^(?:공격 속도|이동 속도|비행 시간|최대 체력|최대 마나|치명타 확률|피해 감소|방어 무시|채광 속도|채광 능력|전투 준비|전투 공간|공격 패턴|공격 범위|소환 피해|근접 피해|마법 피해|원거리 피해|로그 피해|장비 교체|공통 준비|영구 강화)$/.test(term))return hasItemEvidence(text,start,end,entries,refs);
 // Reject ordinary full phrases even if an unusually named item uses them.
 if(/^(?:[가-힣]+\s+)?(?:중심(?:으로)?|핵심|기준|목표|준비|진행|전략|판단|전환|조건|단계|위치|방향|경로|방법|상태|순서|후보|최적화|실전)$/.test(term))return hasItemEvidence(text,start,end,entries,refs);
 return true;
}
function matches(text,local,refs=[],onSuppressed,context){if(context==='material'){const exact=exactMaterialV116(text);if(exact)return [exact]}const lower=fold(text),out=[],shared=sharedNames(text,local);
const oldBerry=/구\s+Elderberry\b/gi;for(const m of text.matchAll(oldBerry)){const ids=enIndex.get(fold('Tainted Cloudberry'))||[];if(ids.length===1){const start=m.index+m[0].toLowerCase().lastIndexOf('elderberry');shared.set(start,{start,end:start+'Elderberry'.length,entries:[{t:'items',id:ids[0]}]})}}for(let i=0;i<text.length;){if(shared.has(i)){const h=shared.get(i);out.push(h);i=h.end;continue}if(i>0&&word(text[i-1])){i++;continue}
let hit=null;
for(const v of [...(local.get(lower[i])||[]),...(byFirst.get(lower[i])||[])]){
 if(hit&&v.k.length<=hit.k.length)continue;
 if(lower.startsWith(v.k,i)&&boundary(text,i,i+v.k.length))hit=v;
}
if(hit){
 const end=i+hit.k.length,entries=contextualEntries(text,i,end,combinedEntries(hit.k,(local.get(lower[i])||[]).find(v=>v.k===hit.k),globalNames.get(hit.k)));
 if(entries.length&&confidentMention(text,i,end,entries,refs))out.push({start:i,end,entries});
 else if(onSuppressed)onSuppressed({start:i,end,entries:entries.length?entries:hit.entries});
 i=end;
}else i++}
return out}
function trigger(b,t,id){if(boundTriggers.has(b))return b;boundTriggers.add(b);b.type='button';b.dataset.miniTable=t;b.dataset.miniId=id;b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls',pop.id);b.setAttribute('aria-expanded','false');b.title='미니 도감 · '+name(D[t][id]);b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(anchor===b&&!pop.hidden){close(true);return}open(b,t,id)});return b}
// V95: deterministic geometry and bounded, reversible mini-reader navigation.
function intersectRect(a,b){
 const left=Math.max(a.left,b.left),top=Math.max(a.top,b.top),right=Math.min(a.right,b.right),bottom=Math.min(a.bottom,b.bottom);
 return right>left&&bottom>top?{left,top,right,bottom,width:right-left,height:bottom-top}:null;
}
function miniPlacement(a,w,h,v){
 const margin=Math.min(10,Math.max(0,Math.min(v.width,v.height)/8)),gap=9;
 const loX=v.left+margin,hiX=Math.max(loX,v.right-w-margin),loY=v.top+margin,hiY=Math.max(loY,v.bottom-h-margin);
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 const left=clamp(a.left,loX,hiX),below=a.bottom+gap,above=a.top-h-gap;
 const top=below<=hiY?Math.max(loY,below):above>=loY?Math.min(hiY,above):clamp(below,loY,hiY);
 return {left,top,side:top>=a.bottom?'below':top+h<=a.top?'above':'overlap',arrow:clamp(a.left+a.width/2-left,Math.min(12,w/2),Math.max(Math.min(12,w/2),w-16))};
}
function navigateTrail(current,history,target,scroll){
 if(current.t===target.t&&current.id===target.id)return {entry:current,trail:history,scroll,changed:false};
 const i=history.findIndex(f=>f.entry.t===target.t&&f.entry.id===target.id);
 if(i>=0)return {entry:history[i].entry,trail:history.slice(0,i),scroll:history[i].scroll,changed:true};
 return {entry:target,trail:[...history,{entry:current,scroll}].slice(-64),scroll:0,changed:true};
}
function miniScroll(){return pop.querySelector('.mini-content-v54')?.scrollTop||0}
function restoreMiniScroll(y){const body=pop.querySelector('.mini-content-v54');if(body)body.scrollTop=y}
function focusMini(){pop.querySelector('.mini-close-v54')?.focus({preventScroll:true})}
function navigateMini(t,id){
 if(!entry||!allowed(t,id))return;
 const state=navigateTrail(entry,trail,{t,id},miniScroll());if(!state.changed)return;
 entry=state.entry;trail=state.trail;paint();position();if(!pop.hidden){restoreMiniScroll(state.scroll);focusMini()}
}
function backMini(){
 if(!trail.length)return;
 const frame=trail.pop();entry=frame.entry;paint();position();if(!pop.hidden){restoreMiniScroll(frame.scroll);focusMini()}
}
function showChoices(){
 if(!choiceOrigin||!anchor)return;
 entry=null;trail=[];pop.replaceChildren();
 const h=add(pop,'header',undefined,'mini-head-v54'),names=add(h,'div',undefined,'mini-name-v54');
 const title=add(names,'h3',choiceOrigin.label);title.id='miniCatalogTitleV58';
 action(h,'×',()=>close(true),'mini-close-v54').setAttribute('aria-label','닫기');
 const body=add(pop,'div',undefined,'mini-content-v54');
 add(body,'p',choiceOrigin.isArmor?'방어구 세트 구성품을 선택하세요.':'관련 도감 항목을 선택하세요.','muted');
 for(const e of choiceOrigin.entries){
  if(!allowed(e.t,e.id))continue;
  const x=D[e.t][e.id],row=add(body,'div',undefined,'mini-choice-v63');sprite(row,x,'mini');
  const labels=add(row,'div',undefined,'mini-choice-label-v90');
  action(labels,name(x),()=>{choiceOrigin.scroll=miniScroll();entry=e;paint();position();if(!pop.hidden)focusMini()},'mini-material-v54');
  if(x.en&&x.en!==name(x))add(labels,'small',x.en,'muted');
  if(e.t==='npcs'&&choiceOrigin.entries.filter(v=>v.t==='npcs'&&name(D.npcs[v.id])===name(x)).length>1){const hp=x.stats?.['기본 체력'];if(Number.isFinite(hp))add(labels,'small','기본 체력 '+hp.toLocaleString('ko-KR'),'muted');}
  add(row,'small',e.t==='npcs'?'NPC':x.owner==='Terraria'?'바닐라':'칼라미티','muted');
 }
 pop.hidden=false;position();if(!pop.hidden){restoreMiniScroll(choiceOrigin.scroll||0);focusMini()}
}
function triggerChoices(b,entries){
 if(boundTriggers.has(b))return b;boundTriggers.add(b);
 b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls',pop.id);b.setAttribute('aria-expanded','false');b.title='도감 항목 선택';
 b.addEventListener('click',ev=>{
  ev.preventDefault();ev.stopPropagation();
  if(anchor===b&&!pop.hidden){close(true);return}
  close(false);anchor=b;b.setAttribute('aria-expanded','true');
  choiceOrigin={label:b.textContent,entries:entries.filter(e=>allowed(e.t,e.id)),isArmor:entries.length>1&&entries.every(e=>e.t==='items'&&D.items[e.id]?.categories?.includes('armor'))};
  showChoices();
 });
 return b;
}
// V114: localize display only; source anchors and resolved IDs remain intact.
function guideLabelV114(original,entries){
 if(!entries.length)return original;
 if(!/[A-Za-z]/.test(original)){const k=fold(original);if(entries.length===1&&(namedItemV116.has(k)||namedEnemyV112.has(k))){const e=entries[0],label=D[e.t]?.[e.id]?.ko;if(label&&/[가-힣]/.test(label))return label}return original;}
 const labels=[...new Set(entries.filter(e=>allowed(e.t,e.id)).map(e=>name(D[e.t][e.id])))];
 if(!labels.length)return original;
 if(entries.length===1||labels.length===1)return labels[0];
 const set=armorSets.find(([en])=>[en+' armor',en+' 방어구',en+' 세트',...(bareArmorV124.has(fold(en))?[en]:[])].some(a=>fold(a)===fold(original)));
 if(set&&entries.every(e=>e.t==='items'&&D.items[e.id]?.categories?.includes('armor')))return (set[0]==='Empyrean'?'최고천':set[1])+' 방어구';
 return labels.join(' / ');
}
function guideParticleV114(label,tail){
 const code=(label.at(-1)||'').charCodeAt(0);
 if(!(code>=0xac00&&code<=0xd7a3))return {text:'',length:0};
 const jong=(code-0xac00)%28;
 const p=tail.match(/^(으로|로|이나|나|이랑|랑|은|는|이|가|을|를|와|과)(?![가-힣])/);
 if(!p)return {text:'',length:0};
 const pair=[['은','는'],['이','가'],['을','를'],['과','와'],['이나','나'],['이랑','랑'],['으로','로']].find(a=>a.includes(p[0]));
 return {text:pair[0]==='으로'?(jong&&jong!==8?pair[0]:pair[1]):(jong?pair[0]:pair[1]),length:p[0].length};
}
function guidePlainV125(value){
 return value.replace(/\bChaos State\b(?:\s+상태)?/g,'혼돈 상태').replace(/\bBoss Rush\b/g,'보스 러시').replace(/\bBullet Hell\b/g,'탄막 회피').replace(/\bExo Mechs\b/g,'엑소 메카').replace(/개편 ON\b/g,'개편 켬').replace(/개편 OFF\b/g,'개편 끔');
}
function guideDisplayPartsV114(text,hits){
 const parts=[];let last=0;
 for(const hit of hits){
  if(hit.start<last)continue;
  if(hit.start>last)parts.push({text:guidePlainV125(text.slice(last,hit.start))});
  const original=text.slice(hit.start,hit.end),label=guideLabelV114(original,hit.entries);
  parts.push({text:label,original,entries:hit.entries});last=hit.end;
  if(label!==original){const p=guideParticleV114(label,text.slice(last));if(p.length){parts.push({text:p.text});last+=p.length}}
 }
 if(last<text.length)parts.push({text:guidePlainV125(text.slice(last))});
 return parts;
}
function guideLocalizedTextV114(text,refs=[]){return guideDisplayPartsV114(text,matches(text,localNames(refs),refs)).map(p=>p.text).join('')}
function renderText(p,refs=[],context){
const local=localNames(refs);const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
for(const n of nodes){if(n.parentElement?.closest('button,a,code,kbd'))continue;const text=n.nodeValue||'',hits=matches(text,local,refs,undefined,context);if(!hits.length&&guidePlainV125(text)===text)continue;const frag=document.createDocumentFragment();for(const part of guideDisplayPartsV114(text,hits)){if(!part.entries){frag.append(document.createTextNode(part.text));continue}const b=node('button',part.text,'mini-inline-v54');if(part.entries.length===1)trigger(b,part.entries[0].t,part.entries[0].id);else triggerChoices(b,part.entries);if(part.text!==part.original){b.dataset.guideOriginal=part.original;b.title+=' · 원문: '+part.original}frag.append(b)}n.replaceWith(frag)}
}
function decorate(){
close(false);
for(const sec of root.querySelectorAll('.walk-step-v49')){
const refs=[];for(const b of sec.querySelectorAll('[data-guide-ref-table][data-guide-ref-id]')){const t=b.dataset.guideRefTable,id=b.dataset.guideRefId;if(!allowed(t,id))continue;refs.push([t,id]);b.onclick=null;trigger(b,t,id);b.textContent=name(D[t][id])}
for(const p of sec.querySelectorAll(':scope > p,:scope > h3,:scope > ul li'))renderText(p,refs);
}
for(const p of root.querySelectorAll('.walk-done-v49 li,#guideChapterDescV43,#guideChapterTitleV43'))renderText(p,[]);
}
function action(parent,label,fn,cls){const b=add(parent,'button',label,cls);b.type='button';b.onclick=fn;return b}
function link(parent,t,id,label){if(!allowed(t,id)){add(parent,'span',label||id);return}const b=action(parent,label||name(D[t][id]),()=>navigateMini(t,id),'mini-material-v54');return b}
/* V120: presentation only; registered data and IDs are unchanged. */
const miniTextV120=(()=>{
 // V121: player-oriented wording and evidence-bounded NPC summaries.
 const names=new Map(),norm=s=>s.replace(/[‘’]/g,"'").toLowerCase();
 const singles=new Set(['providence','bloatfish','burrower','laserfish','polterghast','cryogen','plantera','anahita','leviathan','ectoplasm','necroplasm']);
 for(const t of ['items','npcs'])for(const x of Object.values(D[t]||{})){
  if(typeof x.en!=='string'||typeof x.ko!=='string'||!/[가-힣]/.test(x.ko))continue;
  const en=x.en.trim(),k=norm(en);if(!/^[A-Za-z][A-Za-z0-9 '’.-]*$/.test(en)||(!en.includes(' ')&&!singles.has(k)))continue;
  if(!names.has(k))names.set(k,new Set());names.get(k).add(x.ko.trim());
 }
 const phrases={'Teratoma':D.items['CalamityMod/Teratoma']?.ko,'Bloodworm':D.items['CalamityMod/BloodwormItem']?.ko,'Abombination':D.items['CalamityMod/Abombination']?.ko,'Brimstone Crag':'유황 바위 지형','Sunken Sea':'가라앉은 바다','Draconic Swarmer':D.npcs['CalamityMod/WildBumblebirb']?.ko,'Providence':D.npcs['CalamityMod/Providence']?.ko,'UFO':'미확인 비행체','DPS':'초당 피해량'};
 const buckets=new Map();function add(k,label){if(!label)return;const c=k[0];if(!buckets.has(c))buckets.set(c,[]);buckets.get(c).push({k,label})}
 for(const [k,labels] of names)if(labels.size===1&&!Object.keys(phrases).some(p=>norm(p)===k))add(k,[...labels][0]);
 for(const [k,label] of Object.entries(phrases))add(norm(k),label);
 for(const a of buckets.values())a.sort((a,b)=>b.k.length-a.k.length);
 const ascii=c=>!!c&&/[A-Za-z0-9_]/.test(c);
 function particle(label,tail){
  const cp=(label.at(-1)||'').charCodeAt(0);if(cp<0xac00||cp>0xd7a3||!Number.isFinite(cp))return null;
  const m=tail.match(/^(으로|로)(도|는|만|부터|써|서)?(?![가-힣])/)||tail.match(/^(이나|나|이랑|랑|은|는|이|가|을|를|와|과)(?![가-힣])/);if(!m)return null;
  const p=[['으로','로'],['이나','나'],['이랑','랑'],['은','는'],['이','가'],['을','를'],['와','과']].find(v=>v.includes(m[1])),j=(cp-0xac00)%28;
  return {length:m[0].length,text:(p[0]==='으로'?(j&&j!==8?p[0]:p[1]):(j?p[0]:p[1]))+(m[2]||'')};
 }
 function localize(value){
  if(typeof value!=='string')return '';
  let s=guidePlainV125(value).replace(/\bUI\b/g,'화면').replace(/\bnpc\b/g,'NPC').replace(/행동 유형를/g,'행동 유형을').replace(/감염를/g,'감염을').replace(/NPCName\.None/g,'대상 이름 미등록').replace(/\[KEY\]/g,'설정한 단축키').replace(/아이디어t? by /g,'아이디어 제공: ');
  s=s.replace(/재앙의 재(?=[,\s]|$)/g,'재앙의 잿가루').replace(/엑토플라즘/g,D.items['Terraria/items/1508']?.ko||'심령체');
  const lower=norm(s);let out='';
  for(let i=0;i<s.length;){
   if(ascii(s[i-1])){out+=s[i++];continue}
   const hit=(buckets.get(lower[i])||[]).find(h=>lower.startsWith(h.k,i)&&!ascii(s[i+h.k.length]));
   if(!hit){out+=s[i++];continue}
   out+=hit.label;i+=hit.k.length;const p=particle(hit.label,s.slice(i));if(p){out+=p.text;i+=p.length}
  }return out;
 }
 function playerNpcText(value){
  return localize(value)
   .replace(/tModLoader 문서와 추출 등록값이 일치하는 (.*?) AI\(\d+\) 개체입니다\./g,'등록 자료상 $1 유형입니다.')
   .replace(/같은 NPC 유형의 변형 등록 ID를 사용하며, 독립 생물로 간주하지 않습니다\./g,'같은 생명체의 변형이며 별개의 생명체로 보지 않습니다.')
   .replace(/마을 NPC와 주변 생물에 쓰이는 수동형 AI를 사용합니다\./g,'마을 주민이나 주변 생물에 쓰이는 수동형 행동을 보입니다.')
   .replace(/주문 투사체형 NPC AI를 사용합니다\./g,'주문 투사체와 같은 행동 유형입니다.')
   .replace(/탑승자 또는 탑재 장치에 사용되는 AI 계열입니다\./g,'탑승자 또는 탑재 장치와 관련된 행동 유형입니다.')
   .replace(/(슬라임 계열의 이동|지렁이형 이동|공중 이동형|지상 전투형|고대의 군단 지상 전투형|악마의 눈 계열의 비행|주문 시전형|피라냐 계열 수중 이동|공중을 떠다니는 전투형|새 계열|벌레형 소형 생물|유니콘 계열|잠자리 계열|맨이터 계열|해파리 계열 수중|대형 거북 계열|벽을 타는 거미 계열|고대의 군단 비행형|날치 계열|반딧불이 계열|나비 계열|오리 계열|천체 기둥|모래상어 계열|눈사람 계열|허플링 계열|마법 무기형 적|미믹 계열|달팽이 계열|별 세포 계열) AI를 사용합니다\./g,'등록 자료상 $1 행동 유형입니다.')
   .replace(/AI\(\d+\)/g,'행동 유형')
   .replace(/\bAI\b/g,'행동 유형')
   .replace(/행동 유형를/g,'행동 유형을')
   .replace(/실제 조건별 적용 여부는 검수 대상입니다\./g,'실제 획득 조건은 추가 확인이 필요합니다.')
   .replace(/원본 드롭 보고에 /g,'등록된 드롭에 ')
   .replace(/원본 드롭 보고: /g,'등록된 드롭: ')
   .replace(/조건별 실제 드롭(?: 여부| 적용 여부)?(?:는|은) 미검증입니다\./g,'실제 획득 조건은 추가 확인이 필요합니다.')
   .replace(/전투 구성 요소로 별도 독립 보스라고 간주하지 않습니다\./g,'독립 보스가 아닌 전투 구성 요소입니다.')
   .replace(/정확한 출현 조건과 세부 공격은 아직 확인되지 않았습니다\./g,'정확한 출현 조건과 공격은 미확인입니다.');
 }
 const gemNames={'Amber':'호박석','Amethyst':'자수정','Crystal':'수정','Diamond':'다이아몬드','Emerald':'에메랄드','Ruby':'루비','Sapphire':'사파이어','Topaz':'토파즈'};
 function npcSummary(id,e){
  if(typeof e.authored==='string'&&e.authored.trim()){
   let s=e.authored;
   if(id.startsWith('CalamityMod/Crawler'))for(const [en,ko] of Object.entries(gemNames))if(s.startsWith(en+' 계열의 보석 크롤러')){s=ko+s.slice(en.length);break}
   return playerNpcText(s);
  }
  if(typeof e.registrationV18?.text==='string'&&e.registrationV18.text.trim())return playerNpcText(e.registrationV18.text).replace('보스 플래그가 설정된 개체','보스로 분류된 개체');
  const regions=Array.isArray(e.environmentV11)?e.environmentV11.filter(v=>typeof v==='string'&&v.trim()):[];
  if(regions.length)return '도감상 관련 지역: '+regions.join(' / ')+'. 정확한 등장 조건과 공격 방식은 아직 확인되지 않았습니다.';
  return '게임에 등록된 생명체입니다. 정확한 역할과 등장 조건은 아직 확인되지 않았습니다.';
 }
 function npcDrops(id){
  const seen=new Set(),rows=[];
  for(const r of D.npcLoot?.[id]||[]){
   if(!r?.item||!D.items?.[r.item]||seen.has(r.item))continue;
   seen.add(r.item);rows.push({item:r.item,quantity:quantity(r),conditions:conditions(r),multiple:(D.npcLoot[id]||[]).filter(v=>v.item===r.item).length>1});
  }
  const priority={'CalamityMod/ReaperShark':['CalamityMod/ReaperTooth'],'CalamityMod/ColossalSquid':['CalamityMod/DepthCells'],'CalamityMod/WildBumblebirb':['CalamityMod/EffulgentFeather']};
  const wanted=priority[id]||[];
  return rows.sort((a,b)=>Number(wanted.includes(b.item))-Number(wanted.includes(a.item)));
 }
 const recipeConditions={
  'In a Graveyard biome':'묘지 지형에서 제작','Near water':'물 근처에서 제작','Near honey':'꿀 근처에서 제작','Near lava':'용암 근처에서 제작','Near shimmer':'쉬머(반짝이) 근처에서 제작','In a Snow biome':'설원 지형에서 제작','In a Zenith world':'제니스 특수 월드에서만 제작','In a Remix world':'리믹스 특수 월드에서만 제작','Not in a Remix world':'리믹스 특수 월드에서는 제작 불가',
  'Decrypt a schematic from the lab in the large planetoid in the sky':'하늘의 대형 행성체 연구소 설계도 해독 후 제작',
  'View an unencrypted schematic from the lab near the Sunken Sea':'가라앉은 바다 근처 연구소의 암호화되지 않은 설계도 확인 후 제작',
  'Decrypt a schematic from the lab deep within the jungle':'정글 깊은 곳 연구소 설계도 해독 후 제작',
  'Decrypt a schematic from the lab deep within the frozen caverns':'얼어붙은 동굴 깊은 곳 연구소 설계도 해독 후 제작',
  'Decrypt a schematic from the lab near the edges of the underworld':'지하세계 가장자리 연구소 설계도 해독 후 제작',
  'Place a schematic from the lab near the edges of the underworld in your inventory at least once':'지하세계 가장자리 연구소 설계도를 인벤토리에 한 번 이상 넣은 뒤 제작',
  'Place a schematic from the lab within the frozen caverns in your inventory at least once':'얼어붙은 동굴 연구소 설계도를 인벤토리에 한 번 이상 넣은 뒤 제작',
  'Place a schematic from the lab deep within the jungle in your inventory at least once':'정글 깊은 곳 연구소 설계도를 인벤토리에 한 번 이상 넣은 뒤 제작',
  'Place a schematic from the lab in the large planetoid in your inventory at least once':'대형 행성체 연구소 설계도를 인벤토리에 한 번 이상 넣은 뒤 제작',
  'Place a schematic from the lab near the Sunken Sea in your inventory at least once':'가라앉은 바다 근처 연구소 설계도를 인벤토리에 한 번 이상 넣은 뒤 제작'
 };
 const dropConditions={
  'This is an Expert Mode drop rate':'전문가 모드 드롭 기록','This is a Master Mode drop rate':'마스터 모드 드롭 기록',
  'Terraria.GameContent.ItemDropRules.Conditions+NotExpert':'전문가 모드가 아닌 경우의 드롭 기록',
  'Terraria.GameContent.ItemDropRules.Conditions+NotMasterMode':'마스터 모드가 아닌 경우',
  'Terraria.GameContent.ItemDropRules.Conditions+NotFromStatue':'조각상 소환 개체 제외',
  'Terraria.GameContent.ItemDropRules.Conditions+DownedPlantera':'플랜테라 처치 이후',
  'Terraria.GameContent.ItemDropRules.Conditions+DownedAllMechBosses':'기계 보스 모두 처치 이후',
  'Terraria.GameContent.ItemDropRules.Conditions+IsHardmode':'하드모드',
  'Drops: In hardmode':'하드모드','Drops only on the first kill':'최초 처치 시에만','Drops: In Revengeance Mode':'리벤전스 모드','Drops: In Revengeance Mode or in Master Mode':'리벤전스 또는 마스터 모드',
  'Drops: After defeating Moon Lord':'문 로드 처치 이후','Drops: After defeating Plantera':'플랜테라 처치 이후','Drops: After defeating Providence':'프로비던스 처치 이후','Drops: After defeating the Polterghast':'폴터가스트 처치 이후','Drops: After defeating the Leviathan and Anahita':'레비아탄과 아나히타 처치 이후','Drops: After defeating the Devourer of Gods':'신들의 포식자 처치 이후','Drops: After defeating Calamitas Clone':'칼라미타스 클론 처치 이후','Drops: After defeating Cryogen':'크라이오젠 처치 이후','Drops: After defeating the Eye of Cthulhu':'크툴루의 눈 처치 이후','Drops: After defeating the Desert Scourge':'사막의 무법자 처치 이후','Drops: After defeating the Aquatic Scourge':'바다의 무법자 처치 이후'
 };
 Object.assign(dropConditions,{
  "CalamityMod.DropHelper+LambdaDropRuleCondition": "별도 드롭 조건 있음 · 원본에 조건 상세 미기록",
  "Drop rate varies by Wave": "이벤트 진행 웨이브에 따라 드롭 확률 변동",
  "Drops on Windy Days": "바람 부는 날 드롭",
  "Drops after defeating any Mech Boss": "기계 보스 중 하나 이상 처치 이후",
  "After defeating both Draedon and Calamitas": "드레이돈과 칼라미타스 모두 처치 이후",
  "Drops on the first kill of the final Mechanical Boss": "마지막 남은 기계 보스 최초 처치 시",
  "Drops from uniquely named NPCs": "특정 고유 이름을 가진 NPC에서 드롭",
  "Drops if defeated after Catastrophic Construct": "카타스트로픽 컨스트럭트 처치 후 해당 개체 처치 시",
  "Drops if defeated after Cataclysmic Construct": "카타클리즈믹 컨스트럭트 처치 후 해당 개체 처치 시",
  "Drops: In a Zenith world": "제니스 특수 월드에서 드롭",
  "Drops: Not in a Remix world": "리믹스 특수 월드에서는 드롭되지 않음",
  "Drops: In a Remix world": "리믹스 특수 월드에서 드롭",
  "Drops if Providence was defeated only with the [i:CalamityMod/ProfanedSoulArtifact] Profaned Soul Artifact\nThis is an Expert Mode drop rate": "프로비던스를 불경한 영혼 유물(Profaned Soul Artifact)만 사용해 처치한 경우 · 전문가 모드 드롭 기록",
  "Drops during Christmas": "크리스마스 기간 드롭",
  "Only drops when in or above Wave 15": "15웨이브 이상에서만 드롭",
  "Drops if the Empress of Light is only attacked during daytime": "빛의 여제를 낮에만 공격하여 처치한 경우",
  "Drops in early gameplay during Halloween": "초반 진행 중 핼러윈 기간 드롭",
  "Drops during Halloween season": "핼러윈 기간 드롭",
  "Drops in early gameplay during Christmas": "초반 진행 중 크리스마스 기간 드롭",
  "Drops in the Crimson": "진홍지대에서 드롭",
  "Drops in the Corruption": "오염지대에서 드롭",
  "Drops in Hardmode Underworld": "하드모드 지하세계에서 드롭",
  "Drops after defeating Skeletron but before Hardmode": "스켈레트론 처치 이후, 하드모드 진입 이전",
  "Drops in Hardmode": "하드모드에서 드롭",
  "Drops after defeating Plantera": "플랜테라 처치 이후",
  "Drops in Underground Hallow": "지하 신성지대에서 드롭",
  "Drops in Underground Crimson or Corruption": "지하 진홍지대 또는 지하 오염지대에서 드롭",
  "Drops in the Hardmode Ocean": "하드모드 바다에서 드롭",
  "Drops in the Hardmode Jungle": "하드모드 정글에서 드롭",
  "Drops in the Hardmode Corruption": "하드모드 오염지대에서 드롭",
  "Drops in the Hardmode Crimson": "하드모드 진홍지대에서 드롭",
  "Drops in the Hardmode Hallow": "하드모드 신성지대에서 드롭",
  "Drops in the Hardmode Snow": "하드모드 설원에서 드롭",
  "Drops in the Hardmode Desert": "하드모드 사막에서 드롭",
  "Terraria.GameContent.ItemDropRules.Conditions+DontStarveIsUp": "돈 스타브 콜라보 특수 시드에서 드롭",
  "Terraria.GameContent.ItemDropRules.Conditions+DontStarveIsNotUp": "돈 스타브 콜라보 특수 시드가 아닌 경우",
  "Terraria.GameContent.ItemDropRules.Conditions+NotRemixSeed": "리믹스 특수 시드가 아닌 경우",
  "Terraria.GameContent.ItemDropRules.Conditions+RemixSeed": "리믹스 특수 시드에서 드롭",
  "Terraria.GameContent.ItemDropRules.Conditions+LegacyHack_IsABoss": "보스 판정 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+MissingTwin": "쌍둥이 보스 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+LegacyHack_IsBossAndNotExpert": "보스 판정 및 비전문가 모드 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+NeverTrue": "항상 거짓인 등록 조건 · 이 기록만으로 획득 가능 판단 불가",
  "Terraria.GameContent.ItemDropRules.Conditions+IsBloodMoonAndNotFromStatue": "블러드 문 진행 중 · 조각상 소환 개체 제외",
  "Terraria.GameContent.ItemDropRules.Conditions+RemixSeedHardmode": "리믹스 특수 시드의 하드모드",
  "Terraria.GameContent.ItemDropRules.Conditions+RemixSeedEasymode": "리믹스 특수 시드의 하드모드 이전",
  "Terraria.GameContent.ItemDropRules.Conditions+MechdusaKill": "메카두사 처치 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+IsCorruptionAndNotExpert": "오염 관련 조건 · 전문가 모드 제외",
  "Terraria.GameContent.ItemDropRules.Conditions+IsCrimsonAndNotExpert": "진홍 관련 조건 · 전문가 모드 제외",
  "Terraria.GameContent.ItemDropRules.Conditions+FrostMoonDropGateForTrophies": "프로스트 문 트로피 드롭 조건 · 세부 웨이브 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+PumpkinMoonDropGateForTrophies": "펌프킨 문 트로피 드롭 조건 · 세부 웨이브 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+TenthAnniversaryIsNotUp": "10주년 특수 시드가 아닌 경우",
  "Terraria.GameContent.ItemDropRules.Conditions+TenthAnniversaryIsUp": "10주년 특수 시드에서 드롭",
  "Terraria.GameContent.ItemDropRules.Conditions+NotUsedDemonHeart": "악마의 심장 미사용 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+NoPortalGun": "포탈 건 미보유 관련 조건 · 세부 적용 미확인",
  "Terraria.GameContent.ItemDropRules.Conditions+MechanicalBossesDummyCondition": "기계 보스 관련 내부 등록 조건 · 세부 적용 미확인"
});
 const recipeCondition=c=>recipeConditions[c]||'세부 제작 조건은 전체 도감에서 확인';
 const dropCondition=c=>dropConditions[c]||'미해석 드롭 조건 · 원본 확인 필요';
 function station(k){if(k==='CalamityMod/CalamityMod/SCalAltar')return '슈프림 칼라미타스 제단(설치 아이템 미확인)';return D.stationsV41?.tiles?.[k]?.label||'제작대 미확인 · 전체 도감 참고'}
 function use(t,id){
  const x=D[t]?.[id],e=D.editorial?.[id]||{};if(!x)return '';
  if(t==='npcs')return npcSummary(id,e);
  if(id.startsWith('CalamityMod/Lore')&&/[가-힣]/.test(x.ko||''))return x.ko+'에 관한 칼라미티 세계관 기록(로어)입니다.';
  if(id==='CalamityMod/CoreofCalamity')return '재앙의 잿가루, 심령체와 태양광·대혼란·혹한의 정수를 각각 1개씩 합쳐 만드는 제작 재료입니다.';
  if(id==='CalamityMod/PlasmaDriveCore')return '마법 무기 SHPC의 제작 재료입니다.';
  if(id==='CalamityMod/PurifiedGel')return '밤 계열 장비, 물약과 스태티젤 장비 제작에 사용하는 재료입니다.';
  if(id==='CalamityMod/ScoriaOre')return '화산암 주괴(스코리아 주괴)를 만드는 데 사용하는 광석입니다.';
  if(/^Terraria\/items\/375[789]$/.test(id))return '스트리머 Pedguin의 모습을 재현하는 치장용 의상입니다.';
  if(id==='Terraria/items/4237')return '낮 리믹스 음악을 재생하는 뮤직 박스입니다.';
  const summary=localize(e.usageV35?.use||e.acquisitionV34?.use||e.summaryV11||e.effectPreviewV11?.find(v=>typeof v==='string')||D.guideDescriptions?.[x.id]?.tooltip?.find(v=>typeof v==='string'&&v.trim())||e.base||e.authored||e.registrationV18?.text);
  if(/^(?:아이디어 제공:|.+가 제공$|.+ 각색$|['"].+['"] \(복원품\)$)/.test(summary)){
   if(x.categories?.includes('placeable'))return '월드에 배치할 수 있는 아이템입니다. 제작자 정보는 전체 도감에서 확인하세요.';
   if(/^Terraria\/items\/50(?:4[5-9]|5[0-8]|6[1-3])$/.test(id))return '외형을 꾸미는 치장용 의상입니다. 제작자 정보는 전체 도감에서 확인하세요.';
   return '등록 설명에는 제작자 정보만 있습니다. 구체적인 사용 효과는 미확인입니다.';
  }
  return summary;
 }
 function quantity(r){return Number.isFinite(r.min)&&Number.isFinite(r.max)?(r.min===r.max?r.min+'개':r.min+'~'+r.max+'개'):''}
 function conditions(r){return [...new Set((r.conditions||[]).map(dropCondition))].join(' / ')||((r.simple===false)?'조건부 드롭 · 원본에 조건 상세 미기록':'')}
function recipeGroups(r){return (r.groups||[]).map(id=>({id,members:(D.groups?.[id]?.members||[]).filter(m=>D.items?.[m]),matched:(r.ingredients||[]).filter(i=>D.groups?.[id]?.members?.includes(i.id)).map(i=>i.id)}))}
function lootSourceType(r){return r.kind==='global'?'조건에 해당하는 공통 드롭':r.kind==='item'?'개봉·아이템 획득 기록':r.kind==='npc'?'생명체 드롭':'획득처 유형 미확인'}
function sourceRows(rows){const map=new Map();for(const r of rows||[]){if(!r.source&&!r.label&&r.kind!=='global')continue;const k=r.kind+'|'+(r.source||r.label||'global');if(!map.has(k))map.set(k,[]);map.get(k).push(r)}return [...map.values()].map(variants=>({row:variants[0],count:variants.length,quantityVaries:new Set(variants.map(r=>r.min+'|'+r.max)).size>1}))}
 return {localize,use,recipeCondition,dropCondition,station,quantity,conditions,npcDrops,playerNpcText,recipeGroups,lootSourceType,sourceRows};
})();

function paragraph(p,label,value){const s=short(miniTextV120.localize(value));if(!s)return false;const r=add(p,'p');if(label)add(r,'strong',label+' · ');r.append(document.createTextNode(s));return true}
function recipe(p,x){
const rs=(x.recipes||[]).map(id=>D.recipes?.[id]).filter(Boolean);if(!rs.length)return false;
const r=rs[0];add(p,'h4','대표 등록 제작법'+(rs.length>1?' · 1/'+rs.length:''));
const list=add(p,'ul',undefined,'mini-recipe-v54');
for(const ing of (r.ingredients||[]).slice(0,8)){const li=add(list,'li');if(D.items[ing.id])sprite(li,D.items[ing.id],'mini');link(li,'items',ing.id,D.items[ing.id]?undefined:'재료 이름 미등록');add(li,'span','×'+ing.stack,'mini-qty-v54')}
if((r.ingredients||[]).length>8)add(p,'small','나머지 재료는 전체 도감에서 확인','muted');
const stations=(r.tiles||[]).map(k=>miniTextV120.station(k));paragraph(p,'제작대',stations.join(' / ')||'등록 제작대 없음 · 다른 제작 조건 확인');if(r.stack!==undefined&&r.stack!==1)paragraph(p,'제작 결과',String(r.stack)+'개');
if(r.conditions?.length)paragraph(p,'조건',r.conditions.map(miniTextV120.recipeCondition).join(' / '));if(r.groups?.length){for(const g of miniTextV120.recipeGroups(r)){const line=add(p,'div',undefined,'mini-loot-v54');add(line,'small','대체 재료 후보: ','muted');for(const m of g.members.slice(0,4))link(line,'items',m);if(g.members.length>4)add(line,'small',' 외 '+(g.members.length-4)+'종','muted');}add(p,'small','위 목록은 등록된 대체 재료 그룹입니다. 정확한 조합은 전체 도감 및 게임 제작창에서 확인하세요.','muted');}
if(rs.length>1)add(p,'small','다른 제작법 '+(rs.length-1)+'개는 전체 도감에서 확인','muted');
return true;
}
function loot(p,x){
 const rows=miniTextV120.sourceRows(x.loot);if(!rows.length)return false;
 add(p,'h4','등록 획득 경로');
 for(const group of rows.slice(0,3)){const r=group.row,line=add(p,'div',undefined,'mini-loot-v54'),t=r.kind==='npc'?'npcs':'items';
  if(r.kind==='global')add(line,'span',miniTextV120.lootSourceType(r));
  else if((r.kind==='npc'||r.kind==='item')&&allowed(t,r.source)){link(line,t,r.source);if(r.kind==='item')add(line,'small',' · 개봉·아이템 획득 기록','muted')}
  else add(line,'span',miniTextV120.localize(r.label)||'획득처 미확인');
  const e=window.dropReviewV142?.lookup(x.id,r.source,r),q=miniTextV120.quantity(r),c=e?window.dropReviewV142.message(e):miniTextV120.conditions(r);if(q)add(line,'small',' · '+(group.quantityVaries?'대표 수량 ':'')+q,'muted');
  const reviewed=[...new Set((x.loot||[]).filter(v=>v.kind===r.kind&&v.source===r.source).map(v=>window.dropReviewV142?.lookup(x.id,v.source,v)).filter(Boolean))];
  const crateRows=(x.loot||[]).filter(v=>v.kind==='item'&&v.source===r.source&&window.dropReviewV142?.crateEvidence(D,x.id,v.source,v));
  if(crateRows.length){const crate=window.dropReviewV142.crateEvidence(D,x.id,r.source,crateRows[0]);add(line,'strong',' · '+window.dropReviewV142.crateGateText(crate));}
  else if(reviewed.length){for(const e of reviewed)add(line,'strong',' · '+window.dropReviewV142.message(e));const remaining=(x.loot||[]).filter(v=>v.kind===r.kind&&v.source===r.source&&!window.dropReviewV142?.lookup(x.id,v.source,v)&&window.dropReviewV142?.unresolved(v,{}));if(remaining.length)add(line,'small',' · 같은 획득처의 다른 조건 기록 '+remaining.length+'건은 아직 미검증','muted');}
  else{if(c)add(line,'small',' · '+c,'muted');if(window.dropReviewV142?.unresolved(r,{}))add(line,'small',' · 파밍 전 조건 확인 필요','muted');}
  if(group.count>1)add(line,'small',' · 조건별 기록 '+group.count+'건 중 1건 표시','muted');
 }
 if(rows.length>3)add(p,'small','그 외 획득처 '+(rows.length-3)+'곳은 전체 도감에서 확인','muted');
 return true
}
function paint(){
const {t,id}=entry,x=D[t][id],e=D.editorial?.[id]||{};
pop.replaceChildren();
const header=add(pop,'header',undefined,'mini-head-v54');sprite(header,x,'mini');const namesBox=add(header,'div',undefined,'mini-name-v54');add(namesBox,'small','미니 도감','mini-kicker-v54');const title=add(namesBox,'h3',name(x));title.id='miniCatalogTitleV58';action(header,'×',()=>close(true),'mini-close-v54').setAttribute('aria-label','미니 도감 닫기');
const main=add(pop,'div',undefined,'mini-content-v54');
const use=miniTextV120.use(t,id);
if(!paragraph(main,t==='items'?'핵심 용도':'소개',use))add(main,'p','요약 설명은 아직 등록되지 않았습니다.','muted');
if(t==='items'){
if(e.miningV30){const v=e.miningV30;add(main,'h4','광석 획득');paragraph(main,'해금',v.generation);paragraph(main,'위치',v.location);paragraph(main,'채광',v.miningCondition)}
else if(e.acquisitionV34||e.acquisitionV14||e.usageV35?.where){add(main,'h4','획득 설명 · 수집 자료');paragraph(main,'조건',e.acquisitionV34?.gate);paragraph(main,'방법',e.acquisitionV34?.where||e.acquisitionV14||e.usageV35?.where)}
const made=recipe(main,x);loot(main,x);
const routeProof=window.bossEarlyV131?.proofs?.[x.id];if(routeProof?.note){add(main,'h4','검토한 획득 경로');paragraph(main,'방법',routeProof.note);add(main,'small','이 경로의 조건만 적용 · 다른 획득 방법과 구분','muted');}else if(!made&&!x.loot?.length&&!e.miningV30&&!e.acquisitionV34&&!e.acquisitionV14&&!e.usageV35?.where)add(main,'p','등록된 제작법·획득 정보가 아직 없음 · 실제 획득 불가를 뜻하지 않음','muted');
}else{
const related=(e.encounterItemsV12||[]).filter(id=>allowed('items',id)).slice(0,3);
if(e.conditions?.length)paragraph(main,'등장',e.conditions.slice(0,2).join(' / '));
if(related.length){add(main,'h4','관련 소환·해금 아이템');for(const id of related)link(main,'items',id)}
const drops=miniTextV120.npcDrops(id);if(drops.length){add(main,'h4','등록 드롭 아이템');for(const r of drops.slice(0,3)){const line=add(main,'div',undefined,'mini-loot-v54');link(line,'items',r.item);if(r.quantity)add(line,'small',' · '+r.quantity,'muted');if(r.conditions)add(line,'small',' · '+r.conditions,'muted');if(r.multiple)add(line,'small',' · 대표 기록 표시 · 다른 조건별 기록 있음','muted')}if(drops.length>3)add(main,'small','그 외 드롭은 전체 도감에서 확인','muted')}
}
const foot=add(pop,'footer',undefined,'mini-foot-v54');
if(trail.length)action(foot,'← 이전 항목',backMini);
else if(choiceOrigin)action(foot,'← 선택 목록',showChoices);
action(foot,'전체 도감 보기 →',()=>{if(!entry||!allowed(entry.t,entry.id))return;const {t,id}=entry;if(currentView==='bosscombat'){close(false);window.bossCombatV128.openCatalog(t,id);return}const mode=uiV43.mode,chapter=uiV43.chapters[mode],scroll=window.scrollY,reader=window.guideReaderV91?.capture()||null;close(false);guideReturnV43={mode,chapter,scroll,reader};openRef(t,id)},'mini-full-v54');
if(t==='npcs'&&window.bossCombatV128?.has(id))action(foot,'보스 전투 공략 →',()=>window.bossCombatV128.open(id));
add(pop,'small','도감 등록 자료 요약 · 실제 게임 검증 전','mini-note-v54');
}
function visibleViewport(){
 const vv=window.visualViewport, left=vv?.offsetLeft||0,top=vv?.offsetTop||0,width=vv?.width||window.innerWidth,height=vv?.height||window.innerHeight;
 return {left,top,width,height,right:left+width,bottom:top+height};
}
function visibleAnchor(el,v){
 let r=intersectRect(el.getBoundingClientRect(),v);if(!r)return null;
 for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){
  const s=getComputedStyle(p),clipX=/^(auto|scroll|hidden|clip)$/.test(s.overflowX),clipY=/^(auto|scroll|hidden|clip)$/.test(s.overflowY);
  if(!clipX&&!clipY)continue;
  const b=p.getBoundingClientRect(),left=b.left+p.clientLeft,top=b.top+p.clientTop;
  r=intersectRect(r,{left:clipX?left:v.left,right:clipX?left+p.clientWidth:v.right,top:clipY?top:v.top,bottom:clipY?top+p.clientHeight:v.bottom});if(!r)return null;
 }
 return r;
}
function position(){
 if(pop.hidden||!anchor)return;
 if(!anchor.isConnected||!['guides','bosscombat'].includes(currentView)){close(false);return}
 const v=visibleViewport(),a=visibleAnchor(anchor,v);if(!a){close(false);return}
 pop.style.maxWidth=Math.max(1,v.width-20)+'px';pop.style.maxHeight=Math.max(1,Math.min(510,v.height-20))+'px';
 const pos=miniPlacement(a,pop.offsetWidth,pop.offsetHeight,v);
 pop.style.left=pos.left+'px';pop.style.top=pos.top+'px';pop.style.setProperty('--mini-arrow-x',pos.arrow+'px');pop.dataset.side=pos.side;
}
function open(b,t,id){if(!allowed(t,id))return;close(false);anchor=b;entry={t,id};trail=[];b.setAttribute('aria-expanded','true');paint();pop.hidden=false;position();if(!pop.hidden)focusMini()}
function close(restore){const old=anchor;if(old)old.setAttribute('aria-expanded','false');anchor=null;entry=null;trail=[];choiceOrigin=null;pop.hidden=true;if(restore&&old?.isConnected)old.focus({preventScroll:true})}
document.addEventListener('pointerdown',e=>{
 if(pop.hidden||pop.contains(e.target)||anchor?.contains(e.target))return;
 const host=pop.parentElement;
 if(host?.tagName==='DIALOG'&&e.target===host){const r=host.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return}
 close(false)
},true);
document.addEventListener('keydown',e=>{if(!pop.hidden&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(true)}},true);
window.addEventListener('resize',position);window.addEventListener('scroll',e=>{if(!pop.contains(e.target instanceof Node?e.target:null))position()},{passive:true,capture:true});
window.visualViewport?.addEventListener('resize',position);window.visualViewport?.addEventListener('scroll',position);
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>{if(!pop.hidden)position()});observer.observe(pop)}

const style=node('style');style.textContent='.mini-inline-v54{display:inline!important;appearance:none;background:none!important;border:0!important;box-shadow:none!important;padding:0 1px!important;margin:0;color:#8ce3d1!important;font:inherit;text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer;white-space:normal;text-align:left;vertical-align:baseline}.mini-inline-v54:hover,.mini-inline-v54[aria-expanded=true]{color:#c4fff1!important;text-decoration:underline}.mini-inline-v54:focus-visible{outline:2px solid #8ce3d1;outline-offset:2px;border-radius:2px}.mini-catalog-v54[hidden]{display:none!important}.mini-catalog-v54{position:fixed;z-index:950;width:min(350px,calc(100vw - 20px));max-height:min(510px,calc(100dvh - 20px));display:flex;flex-direction:column;background:#172735;color:#eaf0fa;border:1px solid #528b83;border-radius:12px;box-shadow:0 12px 36px #000a;font-size:13px;line-height:1.6;isolation:isolate}.mini-catalog-v54[data-side=below]::before,.mini-catalog-v54[data-side=above]::before{content:"";position:absolute;left:var(--mini-arrow-x,22px);width:10px;height:10px;background:#172735;border-left:1px solid #528b83;border-top:1px solid #528b83;transform:rotate(45deg);top:-6px;z-index:-1}.mini-catalog-v54[data-side=above]::before{top:auto;bottom:-6px;transform:rotate(225deg)}.mini-head-v54{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #344652;flex:none}.mini-head-v54 .sprite{flex:none;width:40px;height:40px}.mini-name-v54{flex:1;min-width:0;overflow-wrap:anywhere}.mini-head-v54 h3{font-size:16px;margin:0;color:#c6f6ea;line-height:1.4}.mini-kicker-v54{font-size:9px;color:#8ce3d1;letter-spacing:.12em}.mini-close-v54{padding:3px 9px!important;align-self:flex-start;line-height:1.2;font-size:20px!important}.mini-content-v54{padding:12px 14px;overflow:auto;min-height:0;overscroll-behavior:contain}.mini-content-v54 p{margin:4px 0 8px;overflow-wrap:anywhere;word-break:keep-all}.mini-content-v54 h4{font-size:12px;color:#9ee3d2;margin:12px 0 5px}.mini-recipe-v54{margin:0 0 8px;padding:0;list-style:none}.mini-recipe-v54 li{display:flex;align-items:center;gap:6px;margin:4px 0}.mini-recipe-v54 .sprite{width:24px;height:24px;flex:none}.mini-material-v54{padding:0!important;background:none!important;border:0!important;color:#a9e5d4!important;white-space:normal;text-align:left;font-size:inherit!important;text-decoration:underline dotted;cursor:pointer}.mini-qty-v54{margin-left:auto;white-space:nowrap;color:#d4e6ef}.mini-loot-v54{margin:3px 0}.mini-foot-v54{padding:8px 14px;display:flex;gap:8px;align-items:center;justify-content:flex-end;border-top:1px solid #344652;flex:none}.mini-foot-v54 button{font-size:12px;padding:5px 8px}.mini-full-v54{color:#a9e5d4!important}.mini-note-v54{padding:0 14px 9px;font-size:10px;color:#aabccc;flex:none}';style.textContent+='.mini-choice-v63{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #344652}.mini-choice-v63 .sprite{width:30px;height:30px;flex:none}.mini-choice-v63 button{flex:1;text-align:left}.mini-choice-v63 small{font-size:10px;white-space:nowrap}';style.textContent+='.mini-choice-label-v90{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px;overflow-wrap:anywhere}.mini-choice-label-v90 small{white-space:normal;line-height:1.3}.mini-foot-v54{flex-wrap:wrap}.mini-catalog-v54{box-sizing:border-box;overflow-wrap:anywhere}.mini-material-v54{min-width:0;overflow-wrap:anywhere}.mini-foot-v54 button{max-width:100%}@media(max-height:360px){.mini-head-v54{padding:5px 8px}.mini-head-v54 .sprite{width:28px;height:28px}.mini-content-v54{padding:6px 8px}.mini-foot-v54{padding:4px 8px;gap:4px}.mini-note-v54{display:none}}';document.head.append(style);
// V64 bridge: the same mini catalog can operate inside a top-layer walkthrough dialog.
window.guideMiniV64={
 inline:renderText,
 localize:guideLocalizedTextV114,
 bind:trigger,
 close:()=>close(false),
 dismiss:()=>close(true),
 isOpen:()=>!pop.hidden,
 mount(host){close(false);host.append(pop)},
 unmount(){close(false);document.body.append(pop)},
 auditNames(text,refs=[],context){return matches(text,localNames(refs),refs,undefined,context).map(m=>({start:m.start,end:m.end,text:text.slice(m.start,m.end),display:guideLabelV114(text.slice(m.start,m.end),m.entries),entries:m.entries.map(e=>({t:e.t,id:e.id,en:D[e.t]?.[e.id]?.en,ko:D[e.t]?.[e.id]?.ko}))}))},
 auditTextV120:miniTextV120,
 auditReviewed(text,refs=[],hits){return reviewedMentionsV117(text,refs,hits)},
 auditReviewedRegistry(){return [...reviewedNamesV117.values()].map(v=>({label:v.label,t:v.t,expected:v.expected,registered:v.entries}))},
 auditMaterial(text){const m=exactMaterialV116(text);return m?{text:text.slice(m.start,m.end),entries:m.entries}:null},
 auditSuppressed(text,refs=[]){const out=[];matches(text,localNames(refs),refs,m=>out.push({text:text.slice(m.start,m.end),entries:m.entries.map(e=>({t:e.t,id:e.id,en:D[e.t]?.[e.id]?.en}))}));return out},
 related(text,refs){const result=new Map();for(const m of matches(text,localNames(refs),refs)){if(m.entries.length===1){const e=m.entries[0];result.set(key(e.t,e.id),[e.t,e.id])}}return [...result.values()]}
};
const previousRender=renderGuideV43;renderGuideV43=function(){previousRender();decorate()};
const previousShow=showView;showView=function(v,scroll=true){if(v!=='guides')close(false);previousShow(v,scroll)};
const notice=root.querySelector('.guide-notice');const tip=add(notice,'p','본문의 밑줄 친 아이템 이름을 클릭하면 미니 도감이 열립니다.','muted');
document.title='Calamity Guide · 한국어 종합 공략집 V63';$('version').textContent='Calamity '+D.version+' · V63';renderGuideV43();
})();
