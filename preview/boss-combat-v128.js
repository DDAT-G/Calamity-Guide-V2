/* V128 boss combat page; shares canonical roadmap entries and existing catalog IDs. */
(()=>{
const data=window.bossCombatDataV128||{},early=window.bossEarlyV131,C='CalamityMod/',stages=['하드모드 이전','하드모드','문 로드 이후','최종 전투'];
const road=$('view-roadmap'),records=new Map();
for(const [i,s] of [...road.querySelectorAll('.road-stage-v46')].entries())for(const card of s.querySelectorAll('[data-boss]')){
 const id=card.dataset.boss,x=D.npcs[id];if(!x)continue;
 records.set(id,{id,x,stage:i,label:card.querySelector('.road-name-v46 strong')?.textContent||name(x),branch:card.querySelector('.road-name-v46 small')?.textContent||'',card});
}
function resolve(id){return records.has(id)?id:records.has(encounterRoot(id))?encounterRoot(id):null}
// V141-G2: optional farming routes are assumed available in the UI; proof and engine remain strict.
const assumedFlags=()=>Object.fromEntries(Object.keys(window.accessoryReviewIndexV133?.flags||{}).map(k=>[k,true]));
const defaults=()=>({id:null,world:'expert',difficulty:'revengeance',job:'melee',profile:'standard',part:null,phase:'pending',compare:false,slotCounts:{},slotUnlocksV133:{},earlyAccessorySlots:{},earlyCleared:[],accessoryConditionsV133:{flags:assumedFlags(),evil:'both',style:'balanced',effort:'normal',rangedWeapon:'any'},origin:null,catalogReturn:false});
let state=defaults();
const world=[['classic','클래식'],['expert','전문가'],['master','마스터']],diff=[['normal','기본'],['revengeance','리벤전스'],['death','데스']],jobs=[['melee','근접'],['ranged','원거리'],['magic','마법'],['summon','소환'],['rogue','로그']];
const profiles=[['standard','표준 추천'],['farm','고성능 파밍'],['alternative','대체 장비']];
const profileNotes={standard:'일반 진행으로 확보 가능한 첫 처치용 기준 세팅',farm:'추가 파밍 또는 희귀 드롭이 필요한 첫 처치 전 고성능 선택지',alternative:'파밍 부담을 줄이는 기존·대체 장비'};
// Calamity 2.1.0+ difficulty restrictions: expert/revengeance and master/death only.
const validDiff=(w,d)=>d==='normal'||w==='expert'&&d==='revengeance'||w==='master'&&d==='death';
const selectedLabel=(a,v)=>a.find(x=>x[0]===v)?.[1]||'미확인';
const nav=document.querySelector('.side-nav'),navButton=node('button');navButton.dataset.view='bosscombat';navButton.title='보스 전투 공략';navButton.setAttribute('aria-label',navButton.title);add(navButton,'span','⚔').setAttribute('aria-hidden','true');add(navButton,'span',navButton.title,'side-label');nav.insertBefore(navButton,nav.querySelector('[data-view="roadmap"]').nextSibling);
const root=node('section',undefined,'view');root.id='view-bosscombat';root.hidden=true;$('main').append(root);
const list=add(root,'div',undefined,'bc-list'),listhead=add(list,'div',undefined,'bc-head'),head=add(listhead,'div');add(head,'div','BOSS COMBAT GUIDE','kicker');add(head,'h1','보스 전투 공략');add(head,'p','진행 구간별 보스를 선택해 전투 준비 정보를 확인하세요.','muted');
const tools=add(list,'div',undefined,'bc-toolbar'),search=add(tools,'input');search.type='search';search.placeholder='보스 이름 검색';search.setAttribute('aria-label','보스 전투 공략 검색');const stageSelect=add(tools,'select');stageSelect.setAttribute('aria-label','진행 구간 필터');for(const [v,label] of [['all','전체 구간'],...stages.map((x,i)=>[String(i),x])]){const o=add(stageSelect,'option',label);o.value=v}const count=add(list,'p',undefined,'bc-searchstatus muted');count.setAttribute('role','status');const results=add(list,'div',undefined,'bc-list');
const detailHost=add(root,'div',undefined,'bc-detail');detailHost.hidden=true;
function btn(p,label,fn,cls){const b=add(p,'button',label,cls);b.type='button';b.onclick=fn;return b}
function tabs(p,label,arr,value,change,allowed=()=>true){const g=add(p,'div',undefined,'bc-tabs');g.setAttribute('role','group');g.setAttribute('aria-label',label);for(const [id,t] of arr){const b=btn(g,t,()=>change(id));b.setAttribute('aria-pressed',String(value===id));b.disabled=!allowed(id)}return g}
function renderList(){results.replaceChildren();let n=0;const q=search.value.trim().toLowerCase();for(let i=0;i<stages.length;i++){if(stageSelect.value!=='all'&&stageSelect.value!==String(i))continue;const rows=[...records.values()].filter(r=>r.stage===i&&[r.label,r.x.ko,r.x.en,r.branch].some(v=>String(v||'').toLowerCase().includes(q)));if(!rows.length)continue;const s=add(results,'section',undefined,'panel bc-stage');add(s,'h2',stages[i]);const grid=add(s,'div',undefined,'bc-grid');for(const r of rows){const b=btn(grid,undefined,()=>open(r.id,false),'bc-boss');b.dataset.combatBoss=r.id;sprite(b,r.x,'mini');const z=add(b,'span');add(z,'strong',r.label);add(z,'small',[r.branch,early?.hardRecords?.[r.id]?'하드모드 장비 경로 후보 · '+early.hardRecords[r.id].revision:early?.records[r.id]?'하드모드 이전 장비 경로 검수 · '+early.records[r.id].revision:data[r.id]?'장비 및 전투 후보 등록':'도감 등록값 · 세부 검수 예정'].filter(Boolean).join(' · '));n++}}count.textContent=n+'개 보스';if(!n)add(results,'p','검색 결과가 없습니다.','muted')}
search.oninput=stageSelect.onchange=renderList;
function section(p,title){const s=add(p,'section',undefined,'bc-section');add(s,'h2',title);return s}
function choose(key,value){state[key]=value;if(key==='world'&&!validDiff(value,state.difficulty))state.difficulty='normal';renderDetail()}
function parts(r,d){if(d?.parts)return d.parts.map(([l,id])=>[C+id,l]).filter(([id])=>D.npcs[id]);const grouped=(npcGroups[npcRoot(r.id)]||[]).map(p=>[p.id,p.label||name(D.npcs[p.id])]).filter(([id])=>D.npcs[id]);return grouped.length?grouped:[[r.id,'대표 개체']]}
function item(p,id){if(!D.items[id])return;const b=btn(p,undefined,()=>{},'link');b.dataset.gearItem=id;sprite(b,D.items[id],'mini');add(b,'span',name(D.items[id]));b.onclick=null;window.guideMiniV64.bind(b,'items',id)}
// Additional candidates are optional pre-target encounters; fail closed on unknown conditions.
function extraAccessoryProof(boss,id,w){
 const d=data[boss],a=d?.acquisition,c=d?.extraAccessories?.find(x=>x.id===id),item=D.items[id];
 if(!a||a.version!==D.version||a.target!==boss||!c||c.hold||!item||!c.worlds.includes(w)||!item.categories?.includes('accessory'))return null;
 const npcIds=new Set(Object.entries(D.npcs).filter(([k,x])=>k!==boss&&k.startsWith(C)&&c.bossNames.includes(x.en)).map(([k])=>k));
 const loot=(x,kind,test)=>x?.loot?.filter(l=>l.kind===kind&&l.rate>0&&test(l))||[];
 const normal=l=>l.conditions?.length===1&&l.conditions[0].endsWith('+NotExpert');
 const expert=l=>l.conditions?.length===1&&l.conditions[0]==='This is an Expert Mode drop rate';
 let matches=[];
 if(w==='classic')matches=loot(item,'npc',l=>npcIds.has(l.source)&&normal(l)).map(l=>({npc:l.source}));
 else for(const l of loot(item,'item',l=>!(l.conditions||[]).length&&l.source.startsWith(C)&&l.source.endsWith('Bag'))){
  for(const b of loot(D.items[l.source],'npc',b=>npcIds.has(b.source)&&expert(b)))matches.push({npc:b.source,bag:l.source});
 }
 if(matches.length!==1)return null;
 return {...c,...matches[0],prerequisites:[matches[0].npc],review:'acquisition-only',kind:'optionalBossDrop'};
}
function extraChoices(boss,w,job,profile){
 return (data[boss]?.extraAccessories||[]).filter(c=>c.jobs.includes(job)&&c.profiles.includes(profile)&&extraAccessoryProof(boss,c.id,w));
}
// V129-3: exact English display-name matching avoids assuming renamed internal IDs.
const specialistNorm=s=>String(s||'').normalize('NFKC').replace(/[’‘]/g,"'").trim().toLowerCase();
const specialistIndex=new Map();
function specialistIds(table,en){
 if(!specialistIndex.has(table)){const index=new Map();for(const [id,x] of Object.entries(D[table]||{})){const k=specialistNorm(x.en);if(!k)continue;if(!index.has(k))index.set(k,[]);index.get(k).push(id)}specialistIndex.set(table,index)}
 return specialistIndex.get(table).get(specialistNorm(en))||[];
}
function specialistId(en){const ids=specialistIds('items',en);return ids.length===1?ids[0]:null}
function specialistDropProof(boss,id,w){
 const d=data[boss],a=d?.acquisition,x=D.items[id];
 if(!a||a.target!==boss||a.version!==D.version||!x||!['classic','expert','master'].includes(w))return null;
 const p=d.specialistDrops?.find(c=>specialistId(c.en)===id);
 if(!p||!p.source)return null;
 const enemyIds=specialistIds('npcs',p.enemy);
 const gates=p.gateBoss?specialistIds('npcs',p.gateBoss):[];
 if(!enemyIds.length||p.gateBoss&&!gates.length||gates.includes(boss))return null;
 const matching=(x.loot||[]).filter(l=>l.kind==='npc'&&l.rate>0&&enemyIds.includes(l.source)&&l.source!==boss&&(p.modeDrop?
 (l.conditions||[]).length===1&&(w==='classic'?l.conditions[0].endsWith('+NotExpert'):l.conditions[0]==='This is an Expert Mode drop rate'):
 JSON.stringify(l.conditions||[])===JSON.stringify(p.conditions)));
 if(!matching.length)return null;
 return {...p,id,kind:'specialistEnemyDrop',npc:matching[0].source,review:'acquisition-only'};
}
function specialistChoices(boss,w,job,profile){
 if(profile!=='alternative')return [];
 return (data[boss]?.specialistDrops||[]).filter(p=>p.job===job).map(p=>specialistId(p.en)).filter(id=>id&&specialistDropProof(boss,id,w));
}
function specialistConflict(boss,left,right){
 if(!left||!right)return false;
 const a=specialistNorm(D.items[left]?.en),b=specialistNorm(D.items[right]?.en);
 if(!a||!b)return false;
 // First entry is the upgraded item, not a declaration of conflicts among all lower items.
 return (data[boss]?.specialistGroups||[]).some(g=>{const [head,...lower]=g.map(specialistNorm);return a===head&&lower.includes(b)||b===head&&lower.includes(a)});
}
// Read-only dependency audit: expand alternatives without treating any unverified leaf as available.
function specialistTrace(id,depth=0,path=[],budget={left:120}){
 if(!id||!D.items[id])return {id,reason:'missing-item'};
 if(path.includes(id))return {id,reason:'cycle'};
 if(depth>=5||budget.left--<=0)return {id,reason:'trace-limit'};
 const x=D.items[id],recipes=(x.recipes||[]).map(key=>({key,r:D.recipes[key]})).filter(v=>v.r);
 const note=data[C+'DevourerofGodsHead']?.specialistLeafNotes?.[x.en]||null;
 return {id,en:x.en,note,loot:x.loot||[],recipes:recipes.slice(0,4).map(({key,r})=>({key,amount:r.stack,tiles:r.tiles,conditions:r.conditions,groups:r.groups,ingredients:(r.ingredients||[]).map(i=>({stack:i.stack,node:specialistTrace(i.id,depth+1,[...path,id],budget)}))})),omitted:Math.max(0,recipes.length-4),verified:false};
}
function specialistRecipeAudit(boss){
 const d=data[boss],rows=[];
 for(const [job,list] of Object.entries(d?.specialistReview||{}))for(const c of list){
  const recipes=c.recipes.map(([en,station,amount,ingredients])=>{
   const id=specialistId(en),expected=ingredients.map(([n,q])=>[specialistId(n),q]);
   const canonical=arr=>JSON.stringify(arr.slice().sort((a,b)=>String(a[0]).localeCompare(String(b[0]))));
   const actual=(D.items[id]?.recipes||[]).map(key=>({key,r:D.recipes[key]})).filter(v=>v.r);
   const matched=!!id&&expected.every(([k])=>k)&&actual.some(({r})=>r.stack===amount&&canonical(r.ingredients.map(i=>[i.id,i.stack]))===canonical(expected)&&r.tiles?.length===1&&r.tiles[0]==='Terraria/'+station&&!(r.conditions||[]).length&&!(r.groups||[]).length);
   return {en,id,station,matched,actual:actual.map(({key,r})=>({key,amount:r.stack,ingredients:r.ingredients.map(i=>({id:i.id,en:D.items[i.id]?.en,stack:i.stack})),tiles:r.tiles,conditions:r.conditions,groups:r.groups}))};
  });
  const recipeNames=new Set(c.recipes.map(r=>r[0]));
  const leaves=[...new Set(c.recipes.flatMap(r=>r[3].map(x=>x[0])))].filter(n=>!recipeNames.has(n)).map(en=>{const id=specialistId(en),x=D.items[id];return {en,id,recipes:x?.recipes||[],loot:x?.loot||[],note:d.specialistLeafNotes?.[en]||null}});
  rows.push({job,en:c.en,id:specialistId(c.en),recipes,leaves,ready:!!specialistId(c.en)&&world.every(([w])=>!!acquisitionProof(boss,specialistId(c.en),w)),pending:c.pending});
 }
 return {rows,blocked:(d?.specialistBlocked||[]).map(c=>({...c,id:specialistId(c.en)})),drops:(d?.specialistDrops||[]).map(c=>({...c,id:specialistId(c.en),matched:world.map(([w])=>w).filter(w=>{const id=specialistId(c.en);return id&&specialistDropProof(boss,id,w)})}))};
}
function acquisitionProof(boss,id,w){
 if(boss!==C+'DevourerofGodsHead'&&(early?.records[boss]||early?.hardRecords?.[boss]))return early.proof(D,boss,id,w);
 const a=data[boss]?.acquisition,p=a?.proofs?.[id.startsWith(C)?id.slice(C.length):id],x=D.items[id];
 if(!['classic','expert','master'].includes(w)||!a||a.version!==D.version||a.target!==boss||!x)return null;
 if(!p)return extraAccessoryProof(boss,id,w)||specialistDropProof(boss,id,w);
 if(p.review!=='acquisition-only'||!p.source)return null;
 const allowed=new Set(a.prerequisiteBosses||[]);
 if(p.worlds&&!p.worlds.includes(w))return null;
 if(!p.prerequisites?.length||p.prerequisites.some(k=>k===boss||!allowed.has(k)||!D.npcs[k]))return null;
 const loot=(item,source,kind,cond)=>item?.loot?.some(r=>r.source===source&&r.kind===kind&&r.rate>0&&cond(r.conditions||[]));
 const notExpert=c=>c.length===1&&c[0].endsWith('+NotExpert'),expert=c=>c.length===1&&c[0]==='This is an Expert Mode drop rate';
 const dropPath=(item,npc,bag)=>w==='classic'?loot(item,npc,'npc',notExpert):loot(item,bag,'item',c=>c.length===0)&&loot(D.items[bag],npc,'npc',expert);
 if(p.kind==='drop')return p.prerequisites.includes(p.npc)&&p.npc!==boss&&dropPath(x,p.npc,p.bag)?p:null;
 if(p.kind==='expertDirect')return w!=='classic'&&p.prerequisites.includes(p.npc)&&loot(x,p.npc,'npc',expert)?p:null;
 if(p.kind==='direct')return p.prerequisites.includes(p.npc)&&loot(x,p.npc,'npc',c=>c.length===0)?p:null;
 if(p.kind==='expertBag')return w!=='classic'&&p.prerequisites.includes(p.npc)&&loot(x,p.bag,'item',c=>c.length===0)&&loot(D.items[p.bag],p.npc,'npc',expert)?p:null;
 if(p.kind==='gatedEnemy')return p.npc===C+'ColossalSquid'&&p.prerequisites.includes(C+'Polterghast')&&p.condition==='Drops: After defeating the Polterghast'&&D.npcs[p.npc]&&loot(x,p.npc,'npc',c=>c.length===1&&c[0]===p.condition)?p:null;
 const T='Terraria/items/',N='Terraria/npcs/';
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const exact=(item,rid,stack,ingredients,tiles,conditions=[])=>{
   const r=D.recipes[rid];
   return D.items[item]?.recipes?.includes(rid)&&r&&r.stack===stack&&same(r.ingredients.map(i=>[i.id,i.stack]),ingredients)&&same(r.tiles,tiles)&&same(r.conditions||[],conditions)&&!r.groups?.length&&ingredients.every(([i,n])=>D.items[i]&&n>0);
 };
 const workbench='Terraria/TinkerersWorkbench';
 const twinPath=w==='classic'?loot(D.items[T+'549'],N+'125','npc',c=>same(c,['Terraria.GameContent.ItemDropRules.Conditions+MissingTwin','Terraria.GameContent.ItemDropRules.Conditions+NotExpert'])):loot(D.items[T+'549'],T+'3326','item',c=>c.length===0)&&loot(D.items[T+'3326'],N+'125','npc',c=>c.includes('This is an Expert Mode drop rate')&&c.every(x=>x==='This is an Expert Mode drop rate'||x.endsWith('+MissingTwin')));
 const avengerPath=()=>exact(T+'935',2923,1,[[T+'490',1],[T+'548',5],[T+'549',5],[T+'547',5]],[workbench])&&
    dropPath(D.items[T+'490'],N+'113',T+'3324')&&dropPath(D.items[T+'548'],N+'134',T+'3325')&&
    dropPath(D.items[T+'547'],N+'127',T+'3327')&&twinPath&&D.items[T+'398'];
 const sandPath=()=>avengerPath()&&exact(C+'SandSharkToothNecklace',3190,1,[[T+'3212',1],[T+'935',1],[C+'GrandScale',1]],[workbench])&&
    loot(D.items[T+'3212'],N+'65','npc',w==='classic'?notExpert:expert)&&loot(D.items[C+'GrandScale'],C+'GreatSandShark','npc',c=>c.length===0);
 const req=keys=>keys.every(k=>p.prerequisites.includes(k));
 if(p.kind==='avengerChain')return req([N+'113',N+'134',N+'125',N+'127'])&&avengerPath()?p:null;
 if(p.kind==='sandChain')return req([N+'113',N+'134',N+'125',N+'127',N+'262',C+'GreatSandShark'])&&sandPath()?p:null;
 if(p.kind==='reaperChain')return req([N+'113',N+'134',N+'125',N+'127',N+'262',C+'GreatSandShark',C+'Anahita',C+'Polterghast'])&&sandPath()&&
    exact(id,3187,1,[[C+'SandSharkToothNecklace',1],[C+'ReaperTooth',6],[C+'DepthCells',20]],[workbench])&&
    loot(D.items[C+'ReaperTooth'],C+'ReaperShark','npc',c=>same(c,['Drops: After defeating the Polterghast']))&&
    loot(D.items[C+'DepthCells'],C+'ColossalSquid','npc',c=>c.length===2&&c.includes('Drops: After defeating the Leviathan and Anahita')&&(w==='classic'?c.some(x=>x.endsWith('+NotExpert')):c.includes('This is an Expert Mode drop rate')))?p:null;
 if(p.kind==='badgeChain')return req([N+'113',N+'134',N+'125',N+'127',C+'Providence'])&&
    exact(id,3130,1,[[T+'490',1],[C+'UelibloomBar',12]],['Terraria/MythrilAnvil'])&&
    exact(C+'UelibloomBar',3542,1,[[C+'UelibloomOre',4]],['Terraria/AdamantiteForge'])&&
    dropPath(D.items[T+'490'],N+'113',T+'3324')&&loot(D.items[C+'UelibloomOre'],C+'BloomSlime','npc',c=>c.length===0)&&
    D.stationsV41?.tiles?.['Terraria/AdamantiteForge']?p:null;
 if(p.kind==='specialistRoute'){
   const station=k=>!!D.stationsV41?.tiles?.['Terraria/'+k];
   const R=(item,rid,ingredients,tile,amount=1,conditions=[])=>exact(item,rid,amount,ingredients,tile?['Terraria/'+tile]:[],conditions);
   const direct=(id,npc)=>loot(D.items[id],npc,'npc',c=>c.length===0);
   const modeLoot=(id,npc)=>loot(D.items[id],npc,'npc',w==='classic'?notExpert:expert);
   const container=(id,bag)=>loot(D.items[id],bag,'item',c=>c.length===0);
   const mech=[N+'113',N+'134',N+'125',N+'127'],golem=[...mech,N+'262',N+'245'],lunar=[...golem,N+'439',N+'35'];
   const scoria=()=>req(golem)&&R(C+'ScoriaBar',3539,[[C+'ScoriaOre',4]],'AdamantiteForge')&&D.items[C+'ScoriaOre']&&dropPath(D.items[T+'1294'],N+'245',T+'3329')&&station('AdamantiteForge');
   const manipulator=()=>req(lunar)&&direct(T+'3549',N+'439')&&station('LunarCraftingStation');
   if(id===T+'1343')return scoria()&&avengerPath()&&R(id,2891,[[T+'1322',1],[T+'936',1],[C+'ScoriaBar',8]],'TinkerersWorkbench')&&
     R(T+'936',2890,[[T+'897',1],[T+'935',1]],'TinkerersWorkbench')&&R(T+'897',2889,[[T+'536',1],[T+'211',1]],'TinkerersWorkbench')&&
     direct(T+'1322',N+'60')&&loot(D.items[T+'536'],N+'85','npc',c=>same(c,['Terraria.GameContent.ItemDropRules.Conditions+NotRemixSeed']))&&container(T+'211',T+'3987')&&station('TinkerersWorkbench')?p:null;
   if(id===T+'4005')return req([...mech,N+'262'])&&R(id,3110,[[T+'1300',1],[T+'3015',1]],'TinkerersWorkbench')&&modeLoot(T+'1300',N+'291')&&direct(T+'3015',N+'473')&&direct(T+'3016',N+'474')&&R(T+'3015',3060,[[T+'3016',1]],'TinkerersWorkbench',1,['In a Graveyard biome'])&&station('TinkerersWorkbench')?p:null;
   if(id===C+'SigilofCalamitas')return scoria()&&req([C+'CalamitasClone'])&&acquisitionProof(boss,T+'2220',w)&&
     R(id,3193,[[T+'2220',1],[C+'ScoriaBar',8],[C+'AshesofCalamity',15]],'MythrilAnvil')&&dropPath(D.items[C+'AshesofCalamity'],C+'CalamitasClone',C+'CalamitasCloneBag')&&station('MythrilAnvil')?p:null;
   if(id===C+'StatisCurse')return manipulator()&&req([N+'222'])&&R(id,3201,[[C+'StatisBlessing',1],[C+'TheFirstShadowflame',1],[T+'3459',6]],'LunarCraftingStation')&&
     R(C+'StatisBlessing',3200,[[T+'1864',1],[T+'1158',1],[T+'2998',1],[T+'422',30],[C+'EssenceofSunlight',5]],'MythrilAnvil')&&
     R(T+'1864',2892,[[T+'1845',1],[T+'1167',1]],'TinkerersWorkbench')&&acquisitionProof(boss,T+'1845',w)&&acquisitionProof(boss,T+'2998',w)&&
     D.npcs[N+'228']&&D.items[T+'1167']&&D.items[T+'1158']&&D.items[T+'369']&&D.npcs[N+'20']&&
     R(T+'422',176,[[T+'126',10],[T+'501',2],[T+'369',1]],null,10)&&R(T+'126',174,[[T+'31',1]],null,1,['Near water'])&&R(T+'31',173,[[T+'170',1]],'Furnaces',2)&&D.items[T+'169']&&
     direct(T+'501',N+'75')&&modeLoot(C+'EssenceofSunlight',N+'87')&&modeLoot(C+'TheFirstShadowflame',N+'471')&&modeLoot(T+'3459',N+'493')&&station('MythrilAnvil')&&station('TinkerersWorkbench')&&station('Furnaces')?p:null;
   if(id===C+'StarTaintedGenerator')return scoria()&&req([C+'Cryogen',C+'DesertScourgeHead',C+'SlimeGodCore',C+'AquaticScourgeHead',C+'AstrumAureus'])&&
     R(id,3199,[[C+'JellyChargedBattery',1],[C+'NuclearFuelRod',1],[C+'StarbusterCore',1],[C+'LifeAlloy',3]],'MythrilAnvil')&&
     R(C+'JellyChargedBattery',3166,[[C+'WulfrumBattery',1],[C+'VoltaicJelly',1],[C+'PurifiedGel',10],[C+'StormlionMandible',2]],'Anvils')&&
     direct(C+'WulfrumBattery',C+'WulfrumRover')&&loot(D.items[C+'VoltaicJelly'],C+'GhostBell','npc',c=>same(c,['Drops: After defeating the Desert Scourge']))&&dropPath(D.items[C+'PurifiedGel'],C+'SlimeGodCore',C+'SlimeGodBag')&&direct(C+'StormlionMandible',C+'Stormlion')&&direct(C+'NuclearFuelRod',C+'CragmawMire')&&
     loot(D.items[C+'StarbusterCore'],C+'StellarCulex','npc',c=>same(c,['CalamityMod.DropHelper+LambdaDropRuleCondition']))&&
     R(C+'LifeAlloy',3536,[[C+'CryonicBar',1],[C+'PerennialBar',1],[C+'ScoriaBar',1]],'MythrilAnvil')&&R(C+'CryonicBar',3535,[[C+'CryonicOre',4]],'AdamantiteForge')&&R(C+'PerennialBar',3538,[[C+'PerennialOre',4]],'AdamantiteForge')&&direct(C+'CryonicOre',C+'CryoSlime')&&direct(C+'PerennialOre',C+'PerennialSlime')&&station('Anvils')&&station('MythrilAnvil')?p:null;
   if(id===C+'DarkMatterSheath'){
    const grouped=(item,key,ingredients,tile,groups)=>{
     const r=D.recipes[key];
     return D.items[item]?.recipes?.includes(key)&&r&&r.stack===1&&same(r.ingredients.map(i=>[i.id,i.stack]),ingredients)&&same(r.tiles,['Terraria/'+tile])&&same(r.groups,groups)&&!(r.conditions||[]).length&&ingredients.every(([i,n])=>D.items[i]&&n>0)&&station(tile);
    };
    const group=(k,members)=>same(D.groups?.[k]?.members,members);
    const evilMaterial=(item,npc)=>loot(D.items[item],npc,'npc',c=>w==='master'?same(c,['This is a Master Mode drop rate']):c.length===2&&c.some(x=>x.endsWith('+NotMasterMode'))&&c.some(x=>w==='classic'?x.endsWith('+NotExpert'):x==='This is an Expert Mode drop rate'));
    // Both native evil branches have independently documented early-boss material paths.
    const corruption=dropPath(D.items[T+'57'],C+'HiveMind',C+'HiveMindBag')&&evilMaterial(T+'86',N+'13');
    const crimson=dropPath(D.items[T+'1257'],C+'PerforatorHive',C+'PerforatorBag')&&evilMaterial(T+'1329',N+'267');
    return manipulator()&&req([C+'BrimstoneElemental'])&&R(id,3141,[[C+'SilencingSheath',1],[C+'RuinMedallion',1],[C+'MeldBlob',14]],'LunarCraftingStation')&&
      grouped(C+'SilencingSheath',3194,[[T+'57',8],[T+'225',10],[T+'86',3]],'TinkerersWorkbench',[31,38])&&grouped(C+'CoinofDeceit',3138,[[T+'20',12],[T+'57',8]],'Anvils',[25,31])&&
      group(25,[T+'20',T+'703'])&&group(31,[T+'57',T+'1257'])&&group(38,[T+'86',T+'1329'])&&corruption&&crimson&&D.npcs[N+'266']&&
      R(T+'225',1946,[[T+'150',7]],'Loom')&&D.items[T+'150']&&container(T+'20',T+'3979')&&container(T+'703',T+'3979')&&
      R(C+'RuinMedallion',3189,[[C+'CoinofDeceit',1],[C+'UnholyCore',4],[C+'EssenceofHavoc',2]],'MythrilAnvil')&&
      R(C+'UnholyCore',3543,[[C+'InfernalSuevite',3],[T+'174',2]],'Hellforge')&&direct(C+'InfernalSuevite',C+'InfernalCongealment')&&direct(C+'EssenceofHavoc',C+'InfernalCongealment')&&D.items[T+'174']&&modeLoot(C+'MeldBlob',N+'402')&&station('Loom')&&station('Hellforge')&&station('MythrilAnvil')?p:null;
   }
   return null;
 }
 if(p.kind==='classicSurvivalChain'){
   const mimic=item=>loot(D.items[item],N+'85','npc',c=>same(c,['Terraria.GameContent.ItemDropRules.Conditions+NotRemixSeed']));
   const crate=item=>loot(D.items[item],T+'3981','item',c=>c.length===0);
   if(!req([N+'113'])||!D.stationsV41?.tiles?.[workbench])return null;
   if(id===T+'860')return exact(id,2897,1,[[T+'49',1],[T+'535',1]],[workbench])&&mimic(T+'535')&&crate(T+'49')?p:null;
   if(id===T+'862')return exact(id,2901,1,[[T+'532',1],[T+'554',1]],[workbench])&&mimic(T+'532')&&mimic(T+'554')?p:null;
   return null;
 }
 if(p.kind==='vampiricChain')return req([N+'113',N+'134',N+'125',N+'127',N+'262',C+'CalamitasClone'])&&
    exact(id,3217,1,[[C+'RaidersTalisman',1],[C+'RottenDogtooth',1],[C+'SolarVeil',10],[T+'1520',1]],['Terraria/MythrilAnvil'])&&
    exact(C+'RaidersTalisman',3185,1,[[T+'259',5],[T+'5070',5],[T+'173',20]],['Terraria/Anvils'])&&
    loot(D.items[C+'RottenDogtooth'],C+'Rotdog','npc',c=>c.length===0)&&loot(D.items[T+'259'],C+'Rimehound','npc',c=>c.length===0)&&
    loot(D.items[T+'5070'],N+'185','npc',w==='classic'?notExpert:expert)&&loot(D.items[C+'SolarVeil'],N+'158','npc',c=>same(c,['Drops: After defeating Calamitas Clone']))&&
    loot(D.items[T+'1520'],N+'158','npc',c=>c.length===0)&&D.items[T+'173']&&D.stationsV41?.tiles?.['Terraria/MythrilAnvil']&&D.stationsV41?.tiles?.['Terraria/Anvils']?p:null;
 if(p.kind==='quiver')return req([N+'113'])&&loot(x,N+'110','npc',c=>c.length===0)?p:null;
 if(p.kind==='celestialChain')return req([N+'113',N+'134',N+'125',N+'127'])&&avengerPath()&&
    exact(id,2896,1,[[T+'2219',1],[T+'935',1]],[workbench])&&loot(D.items[T+'2219'],T+'3206','item',c=>c.length===0)?p:null;
 if(p.kind==='pumpkinScroll')return req([N+'262'])&&exact(T+'1844',3011,1,[[T+'1725',30],[T+'1508',5]],['Terraria/MythrilAnvil'])&&
    loot(D.items[T+'1508'],N+'288','npc',c=>c.length===0)&&loot(x,N+'325','npc',c=>same(c,['Drop rate varies by Wave']))?p:null;
 const bloodOrb=()=>loot(D.items[C+'BloodOrb'],N+'53','npc',c=>same(c,['Drops: After defeating the Eye of Cthulhu']));
 if(p.kind==='bloodOrbPotion'){
   return p.prerequisites.includes(N+'4')&&p.prerequisites.includes(N+'35')&&Number.isInteger(p.orbs)&&p.orbs>0&&
    exact(id,p.recipe,1,[[T+'126',1],[C+'BloodOrb',p.orbs]],['Terraria/AlchemyTable'])&&
    exact(T+'126',174,1,[[T+'31',1]],[],['Near water'])&&exact(T+'31',173,2,[[T+'170',1]],['Terraria/Furnaces'])&&
    D.items[T+'169']&&D.items[T+'3000']&&bloodOrb()?p:null;
 }
 if(p.kind==='supremePotion'){
   const frag=['3457','3458','3459','3456'];
   const enemies=['420','412','402','422'];
   const fragmentPaths=frag.every((n,i)=>loot(D.items[T+n],N+enemies[i],'npc',w==='classic'?notExpert:expert));
   return p.prerequisites.includes(N+'396')&&p.prerequisites.includes(C+'Providence')&&
    exact(id,p.recipe,4,[[T+'3544',4],[C+'Bloodstone',3]],['Terraria/Bottles'])&&
    exact(T+'3544',183,4,[[T+'499',4],...frag.map(n=>[T+n,1])],['Terraria/Bottles'])&&fragmentPaths&&
    loot(D.items[T+'499'],N+'473','npc',c=>c.length===0)&&loot(D.items[C+'Bloodstone'],C+'CalamityEye','npc',c=>same(c,['Drops: After defeating Providence']))?p:null;
 }
 if(p.kind==='recipe'){
   const r=D.recipes[p.recipe],equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
   if(!x.recipes?.includes(p.recipe)||!r||r.stack!==1||!equal(r.tiles,[p.station])||r.conditions?.length||r.groups?.length||!equal(r.ingredients.map(i=>[i.id,i.stack]),p.ingredients))return null;
   // The pilot's material paths are explicitly reviewed, not inferred from a stage number.
   const paths=loot(D.items[C+'Bloodstone'],C+'CalamityEye','npc',c=>equal(c,['Drops: After defeating Providence']))&&
      loot(D.items[C+'BloodOrb'],'Terraria/npcs/53','npc',c=>equal(c,['Drops: After defeating the Eye of Cthulhu']))&&
      dropPath(D.items[C+'RuinousSoul'],C+'Polterghast',C+'PolterghastBag')&&p.ingredients.every(([i,n])=>D.items[i]&&n>0)&&D.stationsV41?.tiles?.[p.station];
   return paths?p:null;
 }
 return null;
}
// V129 checkpoint: plan only from acquisition-reviewed items; not a simulated equipment check.
function slotBounds(w){const x=early?.slotRules(w,'postMoon');return x?[x.base,x.max]:null}
function slotCountFor(w,counts){const b=slotBounds(w),n=counts?.[w];return Number.isInteger(n)&&n>=b[0]&&n<=b[1]?n:b[0]}
function slotPlan(boss,w,job,profile,n){
 const d=data[boss],bounds=slotBounds(w);
 if(!d?.slotGuide||!bounds||!Number.isInteger(n)||n<bounds[0]||n>bounds[1]||!jobs.some(x=>x[0]===job)||!profiles.some(x=>x[0]===profile))return null;
 const verified=id=>id&&!!acquisitionProof(boss,id,w);
 const fallback=d.classFallbacks?.[job]?.find(verified);
 const upgraded=(d.classUpgrades?.[job]||[]).filter(verified);
 const preferred={melee:'Terraria/items/1343',ranged:'Terraria/items/4005',magic:C+'SigilofCalamitas',summon:C+'StatisCurse',rogue:C+'DarkMatterSheath'};
 const primary=profile==='alternative'?fallback:profile==='farm'&&upgraded.includes(preferred[job])?preferred[job]:job==='rogue'?(upgraded.find(id=>id===C+'VampiricTalisman')||fallback):upgraded[0]||fallback;
 const secondary=upgraded.find(id=>id!==primary&&!specialistConflict(boss,id,primary));
 const off=profile==='farm'?C+'ReaperToothNecklace':profile==='alternative'?C+'SandSharkToothNecklace':null;
 const entries=[C+'ElysianWings',C+'ElysianAegis',primary,off||secondary,w==='classic'?null:C+'Affliction',off?secondary:null,null];
 if(profile==='alternative'&&job==='melee')entries[5]=null;
 // Fill only empty slots with verified candidates; do not displace prior verified entries.
 const extras=[...specialistChoices(boss,w,job,profile).map(id=>({id,role:'직업 대안'})),...extraChoices(boss,w,job,profile)];
 for(const i of [4,3,5,6])if(i<n&&!entries[i]){
  const candidate=extras.find(c=>!entries.includes(c.id)&&(i!==4||c.role.includes('체력')));
  if(candidate)entries[i]=candidate.id;
 }
 // Conservative recommendation groups: avoid lower and upper variants in one suggested build.
 // These groups do not assert that the game itself prohibits every pair.
 const groups=[['Terraria/items/490',C+'BadgeofBravery'],['Terraria/items/935',C+'SandSharkToothNecklace',C+'ReaperToothNecklace'],['Terraria/items/935','Terraria/items/2220']];
 const seen=new Set();
 const eligible=id=>verified(id)&&!seen.has(id)&&![...seen].some(k=>specialistConflict(boss,id,k))&&!groups.some(g=>g.includes(id)&&g.some(k=>seen.has(k)));
 const reserved=new Set(entries.slice(0,n).filter(Boolean));
 return entries.slice(0,n).map((id,i)=>{
  if(!eligible(id))id=null;
  // Only fill unresolved slots with reviewed survival alternatives; reserve later primary picks.
  if(!id&&i>=3&&w==='classic')id=(d.commonFallbacks||[]).find(k=>!reserved.has(k)&&eligible(k))||null;
  if(id)seen.add(id);
  return {slot:i+1,role:d.slotGuide.roles[i],id:id||null};
 });
}
function weaponComparison(boss,job,w){
 const d=data[boss],rows=d?.weaponComparison?.[job]||[];
 if(d?.acquisition?.version!==D.version)return [];
 return rows.flatMap(([key,source,expected,mechanic,tactic,measure])=>{
  const id=C+key,x=D.items[id],proof=acquisitionProof(boss,id,w);
  if(!x?.categories?.includes('weapon')||!proof||x.stats?.['공격력']!==expected)return [];
  return [{id,source,damage:expected,mana:x.stats?.['마나']??null,mechanic,tactic,measure,proof:proof.note}];
 });
}
function gearRouteStatus(id){const review=window.accessoryReviewIndexV133,conditions=state.accessoryConditionsV133||{};return review?.evaluateGear(id,{boss:state.id,world:state.world,cleared:new Set(state.earlyCleared),flags:assumedFlags(),evil:"both"});}
function showAssumedGearConditions(parent,id,accessory=false){
 const review=window.accessoryReviewIndexV133;if(!review)return;
 const context={boss:state.id,world:state.world,cleared:new Set(state.earlyCleared),flags:{},evil:"unknown"};
 const q=accessory?review.evaluate(id,context):review.evaluateGear(id,context);
 if(q.state==="conditional"&&q.unknown.length)add(parent,'p','추가 획득 조건 · '+q.unknown.map(review.label).join(' · ')+' (충족 가정)','bc-note');
}
function card(p,title,ids,note){
 const box=add(p,'div',undefined,'bc-gear');add(box,'h3',title);let shown=0;
 for(const id of ids||[]){const shared=early?.records[state.id]||early?.hardRecords?.[state.id];const proof=shared?early.proof(D,state.id,id,state.world,new Set(),new Set(state.earlyCleared)):acquisitionProof(state.id,id,state.world);if(!proof)continue;const status=shared?gearRouteStatus(id):null;if(status?.state==="blocked")continue;item(box,id);shown++;if(status?.state==="conditional")add(box,"p","조건부 획득 · "+status.unknown.map(window.accessoryReviewIndexV133.label).join(", "),"bc-note");else if(status?.state==="unreviewed")add(box,"p","추가 획득 조건 미검토","bc-note");else if(status?.state==="route-ready")showAssumedGearConditions(box,id);const review=shared?.weaponReview?.[id]||data[state.id]?.gearReview?.[id.startsWith(C)?id.slice(C.length):id]||data[state.id]?.extraAccessories?.find(x=>x.id===id)||data[state.id]?.specialistDrops?.find(x=>specialistId(x.en)===id);if(review){add(box,'strong',review.role,'bc-label');add(box,'p',review.reason,'bc-note');sourceLink(box,'전투 특성 근거',review.source)}add(box,'p','획득 경로 확인 · '+proof.note,'bc-note');sourceLink(box,'획득 근거 문서',proof.source)}
 if(note)add(box,'p',note,'bc-note');if(!shown)add(box,'p','검증 완료 전 표시하지 않음','bc-note');
}
function stat(p,label,val,desc,suffix=''){const s=add(p,'div',undefined,'bc-stat');add(s,'small',label);add(s,'strong',val==null?'—':Number(val).toLocaleString('ko-KR')+suffix);add(s,'small',desc,'muted')}
function combatValues(d,part,w,diff){const c=d?.combat,p=c?.parts?.[part?.replace(C,'')];if(c?.version!==D.version||!p)return [null,null,null,null];return [diff==='normal'?c.normalLife[w]:null,diff==='normal'?p.contact[w]:null,diff==='normal'?p.defense:null,diff==='normal'?(p.dr??null):null]}
function sourceLink(p,label,url){const a=add(p,'a',label,'bc-note');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function renderEarly(p,r,e,pilot=false){
 const info=section(p,'소환 및 권장 진행');
 if(!pilot)add(info,'p',e.spawn);add(info,'p',e.route,'bc-note');sourceLink(info,'보스 문서',e.source);if(pilot){item(info,C+'CosmicWorm');add(info,'p',early.proof(D,r.id,C+'CosmicWorm',state.world,new Set(),new Set(state.earlyCleared))?'선택한 선행 조건에서 소환 아이템 제작 경로 확인':'현재 선택한 선행 조건에서 확인된 제작 경로 없음','bc-note');}
 if(e.allowed.length){
  const gates=add(info,'div',undefined,'bc-sub bc-gates');add(gates,'h3','실제 선행 보스 처치 상태');
  add(gates,'p','보스 카드를 눌러 처치 여부를 변경하세요. 여러 보스를 잡았다면 구간별 선택을 이용하세요.','bc-note');
  const selected=new Set(state.earlyCleared),visible=[...new Set(e.allowed)].filter(id=>id!==r.id&&(!e.hardmode||id!=='Terraria/npcs/113')&&(!e.postMoon||id!=='Terraria/npcs/396'));
  const evilGroups=[{key:'corruption',label:'오염지대 보스',ids:['Terraria/npcs/13',C+'HiveMind']},{key:'crimson',label:'진홍지대 보스',ids:['Terraria/npcs/266',C+'PerforatorHive']}];
  const branchIds=new Set(evilGroups.flatMap(g=>g.ids)),common=visible.filter(id=>!branchIds.has(id));
  const order=new Map([...records.keys()].map((id,i)=>[id,i]));
  const sortIds=ids=>ids.slice().sort((a,b)=>(order.get(a)??Infinity)-(order.get(b)??Infinity)||visible.indexOf(a)-visible.indexOf(b));
  const setSelection=(ids,value,focusKey)=>{const next=new Set(state.earlyCleared);for(const id of ids)if(value)next.add(id);else next.delete(id);choose('earlyCleared',[...next]);const control=[...detailHost.querySelectorAll('[data-gate-key]')].find(el=>el.dataset.gateKey===focusKey);control?.focus({preventScroll:true});};
  const summary=add(gates,'div',undefined,'bc-gate-summary');
  const n=visible.filter(id=>selected.has(id)).length;
  const counter=add(summary,'strong','처치 완료 '+n+' / '+visible.length+'종');counter.setAttribute('role','status');
  const bar=add(summary,'div',undefined,'bc-gate-actions');
  function action(parent,text,ids,value,key){const b=btn(parent,text,()=>setSelection(ids,value,key),'bc-gate-action');b.dataset.gateKey=key;b.disabled=!ids.some(id=>selected.has(id)!==value);return b;}
  action(bar,'공통 보스 전체 선택',common,true,'all-common');
  action(bar,'표시된 보스 전체 해제',visible,false,'clear-visible');
  const progress=add(gates,'progress',undefined,'bc-gate-progress');progress.max=Math.max(1,visible.length);progress.value=n;progress.setAttribute('aria-label','선행 보스 선택 진행률');
  add(gates,'p','일괄 선택은 실제로 처치한 경우에만 사용하세요. 공통 보스 전체 선택은 오염지대·진홍지대 보스를 제외합니다.','bc-note');
  function group(key,label,ids){
   if(!ids.length)return;
   const box=add(gates,'div',undefined,'bc-gate-group');box.dataset.gateGroup=key;
   const head=add(box,'div',undefined,'bc-gate-group-head');add(head,'strong',label+' · '+ids.filter(id=>selected.has(id)).length+'/'+ids.length);
   const controls=add(head,'div',undefined,'bc-gate-actions');action(controls,'구간 선택',ids,true,key+'-select');action(controls,'해제',ids,false,key+'-clear');
   const grid=add(box,'div',undefined,'bc-gate-grid');
   for(const id of sortIds(ids)){
    const active=selected.has(id),label=e.gateLabels?.[id]||records.get(id)?.label||name(D.npcs[id]);
    const b=btn(grid,undefined,()=>setSelection([id],!active,id),'bc-gate-card');b.dataset.gateKey=id;b.dataset.gateBoss=id;b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',label+' 선행 처치 완료');
    sprite(b,D.npcs[id],'mini');const copy=add(b,'span',undefined,'bc-gate-copy');add(copy,'strong',label);add(copy,'small',active?'처치 완료':'미선택');add(b,'span',active?'✓':'○','bc-gate-mark').setAttribute('aria-hidden','true');
   }
  }
  for(let i=0;i<stages.length;i++){
   group('stage-'+i,stages[i],common.filter(id=>records.get(id)?.stage===i));
   if(i===0)for(const g of evilGroups)group(g.key,g.label,visible.filter(id=>g.ids.includes(id)));
  }
  group('other','기타 선행 보스',common.filter(id=>!Number.isInteger(records.get(id)?.stage)||records.get(id).stage<0||records.get(id).stage>=stages.length));
  if(e.allowed.includes(C+'HiveMind')&&e.allowed.includes(C+'PerforatorHive'))add(gates,'p','에어리얼라이트는 하이브 마인드 또는 퍼포레이터 중 하나를 처치하면 해금됩니다.','bc-note');
  add(gates,'p','선택하지 않은 보스의 보상과 해당 제작 장비는 숨깁니다. 실제 보유 여부는 별도입니다.','bc-note');
 }
 if(e.hardmode){const n=early.mechs.filter(id=>id!==r.id&&state.earlyCleared.includes(id)).length;add(info,'p','월 오브 플레시 처치는 기본 전제입니다. 현재 선택한 기계 보스: '+n+'종 · 동일 보스 반복 처치 및 현재 도전 보스는 제외. 진행 개편 비활성화 월드는 이 추천 기준을 적용하지 않습니다.','bc-note');sourceLink(info,'광석 해금 규칙','https://calamitymod.wiki.gg/wiki/Configuration_options');}
 if(!pilot){const stats=section(p,'난이도 및 능력치');
 tabs(stats,'월드 난이도',world,state.world,v=>choose('world',v));tabs(stats,'칼라미티 난이도',diff,state.difficulty,v=>choose('difficulty',v),v=>validDiff(state.world,v));
 add(stats,'p','월드·칼라미티 난이도 조합별 실제 능력치는 검증 전이며 아래 값은 게임 등록값입니다.','bc-note');
 const raw=add(stats,'div',undefined,'bc-stat-grid');for(const label of ['기본 체력','기본 공격력','기본 방어력'])stat(raw,label,r.x.stats?.[label], '도감 등록값 · 실전 최종 능력치 아님');
 }const gear=section(p,'직업별 추천 장비 세트');tabs(gear,'직업',jobs,state.job,v=>choose('job',v));tabs(gear,'세팅 유형',profiles,state.profile,v=>choose('profile',v));
 const selected=e.weapons[state.job][state.profile],cleared=new Set(state.earlyCleared),allowed=id=>!!early.proof(D,r.id,id,state.world,new Set(),cleared)&&gearRouteStatus(id)?.state!=="blocked";
 const gg=add(gear,"div",undefined,"bc-gear-grid");gg.dataset.gearRecommendations='true';const gearStatus=add(gear,"div",undefined,"bc-note");
 function updateGear(){gg.replaceChildren();gearStatus.replaceChildren();
 const actual=[...new Set(selected.filter(allowed))],baseline=[...new Set(e.weapons[state.job].standard.filter(allowed))];
 const selectedCount=new Set(selected).size,conditionalCount=actual.filter(id=>gearRouteStatus(id)?.state==="conditional").length;
 add(gearStatus,'p','선택한 추천 유형 · 표시 '+actual.length+'/'+selectedCount+'개 · 조건부 '+conditionalCount+'개 · 현재 조건에서 제외 '+(selectedCount-actual.length)+'개','bc-note');
 if(conditionalCount)add(gearStatus,'p','조건부 후보는 실제 획득 확정이 아닙니다. 각 장비의 획득 경로를 확인하세요.','bc-note');

 add(gearStatus,'p','획득 경로 확인 후보 · 실제 DPS 및 최적 조합 미검증. 광석 장비는 해당 광석과 필요한 채굴 도구·제작대를 먼저 확보하세요.','bc-note');
 const randomRoute=id=>['bossDrop','enemy','natural'].includes(early.proofs[id]?.kind);
 if(state.profile==='farm'){
  const extra=actual.filter(id=>!baseline.includes(id)||randomRoute(id));
  const common=baseline.filter(id=>!extra.includes(id));
  if(extra.length)card(gg,'추가 탐험·파밍 무기',extra,'추가 탐색·드롭 또는 별도 제작 후보입니다. 높은 DPS나 희귀도 순위를 확정한 것은 아닙니다.');
  else add(gearStatus,'p','현재 선행 처치 상태에서 별도 파밍 후보가 확인되지 않았습니다. 기준 무기를 확인하세요.','bc-note');
  if(common.length)card(gg,'함께 고려할 기준 무기',common,'표준 추천에도 포함되는 후보 · 별도 파밍 등급 아님');
 }else if(state.profile==='alternative'){
  if(actual.length)card(gg,'기존 장비 대안',actual,'추가 파밍 부담을 줄이려는 후보입니다. 표준 추천과 일부 중복될 수 있습니다.');
  else {add(gearStatus,'p','현재 조건에서 별도 대체 무기가 확인되지 않았습니다.','bc-note');if(baseline.length)card(gg,'기준 무기 참고',baseline,'대체 장비로 검증한 목록은 아닙니다.');}
 }else{
  card(gg,'기준 무기 후보',actual,'첫 처치 전 획득 경로가 확인된 후보입니다. 보스 드롭이나 상자 발견은 확정 획득이 아닙니다.');
 }
 if(!actual.length&&!baseline.length)add(gearStatus,'p','현재 조건에서 검증된 무기가 없습니다. 선행 처치 상태와 월드 난이도를 확인하세요.','bc-note');
 add(gearStatus,'p','현재 목록은 2.2.4 도감에서 획득 경로가 검증된 일부 후보입니다. 전체 무기 누락 및 실전 적합성 재검토 진행 중이며 최적 세팅을 보장하지 않습니다.','bc-note');
 sourceLink(gearStatus,e.hardmode?'공식 하드모드 직업별 세팅 참고':'공식 하드모드 이전 직업별 세팅 참고','https://calamitymod.wiki.gg/wiki/Guide:Class_setups/'+(e.hardmode?'Hardmode':'Pre-Hardmode'));
 const availableArmor=e.armor[state.job].filter(a=>a.ids.length&&a.ids.every(allowed)&&early.armorWeaponFit(a,state.job,state.accessoryConditionsV133?.rangedWeapon||'any'));
 const classArmor=availableArmor.filter(a=>early.armorRole(a,state.job)==='class');
 const commonArmor=availableArmor.filter(a=>early.armorRole(a,state.job)==='common');
 const unreviewedArmor=availableArmor.filter(a=>early.armorRole(a,state.job)==='unreviewed');
 function armorGroup(label,sets,role,description){
  const section=add(gg,'section',undefined,'bc-armor-group');section.dataset.armorRole=role;
  add(section,'h3',label);add(section,'p',description,'bc-note');
  const grid=add(section,'div',undefined,'bc-armor-grid');
  for(const a of sets)card(grid,a.label,a.ids,(a.note?a.note+' · ':'')+'완성 세트 기준 · 실제 성능 순위 미측정');
  if(!sets.length)add(section,'p','현재 조건에서 확인된 직업 전용 세트가 없습니다. 공용 방어구는 임시 대안으로 참고하세요.','bc-note');
 }
 armorGroup('직업 전용 방어구 · 우선 추천',classArmor,'class','현재 직업의 전용 세트를 먼저 비교하세요. 세트 순서는 진행도 기준 후보이며 실측 성능 순위가 아닙니다.');
 if(commonArmor.length)armorGroup('공용 방어구 · 생존·기동 등 대안',commonArmor,'common','직업 공격 세트를 대체하는 기본 추천이 아닙니다. 생존·기동 또는 직업 전용 장비가 없는 경우에만 비교하세요.');
 if(unreviewedArmor.length)armorGroup('직업 적합성 검토 중',unreviewedArmor,'unreviewed','획득 경로만 확인된 후보입니다. 직업 전용 추천과 분리합니다.');
 card(gg,'공통 버프 물약',e.buffs.filter(allowed),'낚시·재료 수급에 따라 선택. 실제 보유를 보장하지 않습니다.');const ammoType=state.accessoryConditionsV133?.rangedWeapon||'any';const classPotions=(e.classBuffs?.[state.job]||[]).filter(id=>allowed(id)&&(id!=='Terraria/items/303'||['arrow','stake','any'].includes(ammoType)));if(classPotions.length)card(gg,'직업별 버프 물약',classPotions,'선택한 직업 및 탄종에 맞춘 준비 후보');card(gg,'회복 물약',e.healing.filter(allowed));
 }
 updateGear();
 const acc=add(gear,'div',undefined,'bc-sub');add(acc,'h3','직업별 장신구 슬롯 추천');
 const knowledge=window.accessoryIndexV133;
 if(knowledge){
  const summary=add(acc,'details',undefined,'bc-sub');
  add(summary,'summary','장신구 공통 데이터 · '+knowledge.stats.accessories+'종');
  add(summary,'p','기존 추천 후보 '+knowledge.stats.legacyCandidates+'종 · 추가 검토 대상 '+knowledge.stats.held+'종 · 관련 제작식 '+knowledge.stats.recipes+'개','bc-note');
  add(summary,'p','전체 장신구를 색인했지만, 효과·획득 조건이 검토되지 않은 항목은 추천에 추가하지 않습니다. 합성 관계만으로 획득 가능 여부 또는 동시 착용 가능 여부를 판정하지 않습니다.','bc-note');
  const input=add(summary,'input');input.type='search';input.placeholder='한글 또는 영어 장신구 검색';input.setAttribute('aria-label','장신구 공통 데이터 검색');
  const result=add(summary,'div',undefined,'bc-note');
  function showKnowledge(){
   result.replaceChildren();const q=input.value.trim();if(!q){add(result,'p','장신구 이름을 입력하면 등록된 합성 관계와 검토 상태를 확인할 수 있습니다.');return;}
   const rows=knowledge.search({query:q});add(result,'p',rows.length+'종 검색됨'+(rows.length>12?' · 처음 12종 표시':''));
   for(const n of rows.slice(0,12)){
    const row=add(result,'div',undefined,'bc-slot');item(row,n.id);
    add(row,'p',n.recommendation.status==='legacy-candidate'?'기존 추천 후보 · 세부 효과 및 호환성 검토 중':'추천 보류 · 등록 효과는 아래에서 확인, 획득 및 중첩 검토 필요','bc-note');
    const rawTip=D.guideDescriptions?.[n.id]?.tooltip;
    if(Array.isArray(rawTip)&&rawTip.length){const tip=add(row,'details');add(tip,'summary','게임 정적 툴팁');for(const line of rawTip)if(typeof line==='string'&&line.trim())add(tip,'p',line);add(tip,'small','등록 텍스트 · 실제 효과 중첩 및 획득 가능 여부를 보장하지 않음','muted');}
    const evidence=window.accessoryReviewIndexV133?.details(n.id);
    if(evidence?.effect){add(row,'p','정성 효과: '+evidence.effect.summary+' · 정확한 버전별 수치 검토 중','bc-note');for(const url of evidence.effect.sources)sourceLink(row,'효과 참고',url);}
    for(const rel of (window.accessoryReviewIndexV133?.relationships||[]).filter(q=>q.a===n.id||q.b===n.id)){
     const other=rel.a===n.id?rel.b:rel.a;
     add(row,'p',(D.items[other]?.ko||other)+' · '+rel.effect,'bc-note');sourceLink(row,'관계 참고',rel.source);
    }
    add(row,'p','도감 등록 제작식 '+n.recipes.length+'개 · 직접 재료로 사용되는 제작식 '+new Set((knowledge.reverse[n.id]||[]).filter(e=>e.kind==='exact').map(e=>e.recipe)).size+'개(장신구 관련 그래프 범위)','bc-note');
   }
  }
  input.addEventListener('input',showKnowledge);showKnowledge();
 }
 const review=window.accessoryReviewIndexV133;
 const conditions=state.accessoryConditionsV133??=copyAccessoryConditions();conditions.flags=assumedFlags();conditions.evil="both";
 const prefPanel=add(acc,'div',undefined,'bc-sub');
 add(prefPanel,'h3','내 플레이 성향과 파밍 부담');
 function preference(label,options,key,fallback){
  const wrap=add(prefPanel,'label',label+' '),control=add(wrap,'select');control.setAttribute('aria-label',label);
  for(const [v,l] of options){const o=add(control,'option',l);o.value=v;}
  control.value=options.some(x=>x[0]===conditions[key])?conditions[key]:fallback;
  control.addEventListener('change',()=>{conditions[key]=control.value;updateAccessories()});
 }
 preference('장신구 플레이 성향',[['balanced','균형형 · 보스 기본 추천'],['damage','공격 중심'],['survival','생존 중심'],['mobility','기동성 중심']],'style','balanced');
 preference('장신구 파밍 부담',[['normal','기본'],['low','추가 파밍 최소화'],['high','추가 파밍 허용']],'effort','normal');
 add(prefPanel,'p','성향은 역할 우선순위를 바꾸고, 파밍 부담은 기존 후보의 분류와 합성 여부에 따라 추천 순서를 조정합니다. 드롭률·제작 시간 실측이 아닌 정성 기준이며 선행 보스와 난이도 제한은 그대로 적용합니다.','bc-note');
 const flags=conditions.flags;
 const assumption=add(gear,'p','일반 시드 기준 · 추가 이벤트·탐험·파밍·상점 및 양쪽 악 지형의 획득 경로는 이용 가능하다고 가정합니다. 선행 보스 처치와 난이도 제한은 그대로 적용하며, 실제 아이템 보유를 뜻하지 않습니다.','bc-note bc-assumed-conditions');
 assumption.dataset.assumedConditions='true';gear.insertBefore(assumption,gg);
 if(review&&state.job==='ranged'){
  const label=add(acc,'label','주력 원거리 무기 유형 ');
  const weapon=add(label,'select');weapon.setAttribute('aria-label','주력 원거리 무기 유형');
  for(const [v,l] of [['any','미정·혼합 사용'],['arrow','활·화살 사용'],['stake','말뚝 사용'],['bullet','총기·총알 사용'],['other','기타 원거리 무기']]){const o=add(weapon,'option',l);o.value=v;}
  weapon.value=conditions.rangedWeapon||'any';
  weapon.addEventListener('change',()=>{conditions.rangedWeapon=weapon.value;updateGear();updateAccessories()});
  add(acc,'p','화살집과 쉬루마이트 머리 장비는 선택한 탄종에 맞춰 표시합니다. 미정·혼합에서는 각 탄종 후보를 구분해 비교하세요.','bc-note');
 }
 const routeStatus=id=>review?.evaluate(id,{boss:r.id,world:state.world,cleared,flags,evil:conditions.evil});
 function showRouteStatus(parent,id){
  const q=routeStatus(id);if(!q)return;
  add(parent,'p',q.state==='route-ready'?'획득 경로 확인 · 추가 조건 충족 가정':q.state==='conditional'?'조건부 획득 · '+q.unknown.map(review.label).join(', '):'조건 미충족 · '+q.missing.map(review.label).join(', '),'bc-note');
  if(q.state==='route-ready')showAssumedGearConditions(parent,id,true);
  if(['Terraria/items/1321','Terraria/items/4002'].includes(id)&&state.job==='ranged'&&(!conditions.rangedWeapon||conditions.rangedWeapon==='any'))add(parent,'p','화살·말뚝 사용 무기에서만 비교할 후보','bc-note');
  const effect=review.records[id]?.effect;if(effect){add(parent,'p','효과 근거(정성 확인): '+effect.summary,'bc-note');for(const u of effect.sources)sourceLink(parent,'효과 참고',u);}
 }
 const bounds=early.accessoryBounds(r.id,state.world);
 const select=add(acc,'select');select.setAttribute('aria-label','현재 사용 가능한 장신구 슬롯 수');
 const stage=e.postMoon?'postMoon':e.hardmode?'hard':'pre',choices=early.slotOptions(state.world,stage);
 for(const x of choices){const o=add(select,'option',x.count+'개 슬롯 · '+x.label);o.value=x.value}
 const key='early:'+state.world+':'+stage,prior=state.earlyAccessorySlots?.[key],saved=e.postMoon?state.slotUnlocksV133?.[state.world]:null;
 select.value=choices.some(x=>x.value===saved)?saved:choices.find(x=>x.count===prior)?.value||choices[0].value;
 add(acc,'p',e.postMoon?'문 로드 처치가 기본 전제입니다. 악마의 심장·천상의 양파 사용 여부를 선택하세요. 전문가 최대 7개, 마스터 최대 7개, 클래식 최대 6개. 일반 단일 월드 기준.':'현재 보스 첫 처치 전 확보 가능한 슬롯만 표시합니다. 악마의 심장 사용 여부를 선택하세요. 클래식에서는 심장 슬롯이 비활성화됩니다. 일반 단일 월드 진행 기준이며 실제 최적 성능은 미측정입니다.','bc-note');
 const roles={speed:'수평 이동',vertical:'수직 회피',flight:'비행',dash:'대시',survival:'생존',offense:'공격',mana:'마나',summon:'소환'};
 const status=add(acc,'p',undefined,'bc-note');status.setAttribute('role','status');const cells=add(acc,'div',undefined,'bc-gear-grid');
 const alternatives=add(acc,'div',undefined,'bc-gear-grid');
 function updateAccessories(){
  cells.replaceChildren();alternatives.replaceChildren();const chosen=choices.find(x=>x.value===select.value)||choices[0],n=chosen.count;(state.earlyAccessorySlots??={})[key]=n;if(e.postMoon){(state.slotUnlocksV133??={})[state.world]=chosen.value;state.slotCounts[state.world]=n;}
  const plan=early.accessoryPlan(D,r.id,state.world,state.job,state.profile,n,cleared,id=>routeStatus(id)?.state!=='blocked'&&(!review||review.weaponFit(id,state.job,state.job==='ranged'?(conditions.rangedWeapon||'any'):'any')),review?.recommendationPair||null,{style:conditions.style,effort:conditions.effort});if(!plan){status.textContent='검증된 슬롯 계획이 없습니다.';return}
  status.textContent='추천 후보 '+plan.slots.filter(Boolean).length+'/'+n+'개 · 조건부 '+plan.slots.filter(id=>id&&routeStatus(id)?.state==='conditional').length+'개 · 보스 우선 역할: '+plan.focus.map(k=>roles[k]).join(' → ');
  plan.slots.forEach((id,i)=>{const box=add(cells,'div',undefined,'bc-slot');add(box,'h3',(i+1)+'번 슬롯 · '+(id?roles[early.accessoryMeta[id].role]:'미확정'));if(!id){add(box,'p','검증된 후보 부족 · 보유 장비로 보완','bc-note');return}const m=early.accessoryMeta[id],q=early.proof(D,r.id,id,state.world,new Set(),cleared);item(box,id);add(box,'p',m.reason,'bc-note');if(m.secondaryRoles?.length)add(box,'p','보조 역할: '+m.secondaryRoles.map(k=>roles[k]).join(' · '),'bc-note');add(box,'p',q.note,'bc-note');sourceLink(box,'획득 근거',q.source);showRouteStatus(box,id);if(review)for(const other of plan.slots.slice(0,i).filter(Boolean)){const q=review.recommendationPair(id,other);if(q.kind==='effect-stacks'&&q.allowed&&!q.scope){add(box,'p','중첩 근거: '+(D.items[other]?.ko||other)+' · '+q.effect,'bc-note');if(q.source)sourceLink(box,'중첩 참고',q.source);}}});
  const alt=add(alternatives,'div',undefined,'bc-slot');add(alt,'h3','교체 후보 · 동시에 전부 착용하지 않음');
  for(const id of plan.alternatives){const m=early.accessoryMeta[id],q=early.proof(D,r.id,id,state.world,new Set(),cleared);item(alt,id);add(alt,'p',roles[m.role]+(m.secondaryRoles?.length?' / 보조: '+m.secondaryRoles.map(k=>roles[k]).join(' · '):'')+' · '+m.reason+' · '+q.note,'bc-note');sourceLink(alt,'획득 근거',q.source);showRouteStatus(alt,id);if(review)for(const other of plan.slots.filter(Boolean)){const rel=review.recommendationPair(id,other);if(!rel.allowed){const reason=rel.kind==='equip-conflict'?'동시 착용 제한':rel.kind==='effect-nonstack'?'효과 중첩 제한 · 착용 금지와 다름':'같은 계열 · 중첩 미확인';add(alt,'p',(D.items[other]?.ko||other)+'와 교체 비교: '+reason+(rel.effect?' · '+rel.effect:''),'bc-note');if(rel.source)sourceLink(alt,'관계 참고',rel.source);}}}
  if(!plan.alternatives.length)add(alt,'p','별도 교체 후보 없음','bc-note');
 }
 select.addEventListener('change',updateAccessories);updateAccessories();
 add(acc,'p','상자·희귀 드롭은 실제 보유 여부를 확인하세요. 확인된 동시 착용 제한과 효과 중첩 제한을 구분해 추천에 반영합니다. 같은 계열에서 중첩 근거가 없는 조합은 보수적으로 제외하며, 다른 계열도 실제 동시 착용을 전수 확인한 것은 아닙니다. 교체 후보는 기존 슬롯과 바꿔 사용합니다.','bc-note');
 sourceLink(acc,'장신구 슬롯 규칙','https://calamitymod.wiki.gg/wiki/Accessories');
 add(gear,'h3','선택한 직업의 전투 운용');add(gear,'p',e.classTips[state.job]);
 if(pilot){add(gear,'p','V136-A · 공통 추천 엔진 적용. 기존 상세 전투 정보는 아래에서 확인할 수 있습니다.','bc-note');return gear;}
 const combat=section(p,'전투 패턴 및 회피');
 for(const tip of e.pattern)add(combat,'p',tip);
 const mode=state.difficulty;add(combat,'h3',selectedLabel(diff,mode)+' · 난이도별 참고');
 add(combat,'p',mode==='death'?e.death:mode==='revengeance'?e.revenge:'공통 행동을 기준으로 연습합니다. 난이도 조합별 상세 수치는 미확정입니다.','bc-note');
 if(mode!=='normal')sourceLink(combat,'난이도 변경표','https://calamitymod.wiki.gg/wiki/'+(mode==='death'?'Death_Mode':'Revengeance_Mode')+'/Boss_AI_Changes');
 sourceLink(combat,'칼라미티 보스 변경 문서',r.id.startsWith('Terraria/')?'https://calamitymod.wiki.gg/wiki/Bosses/Vanilla_Boss_Additions':e.source);
 const arena=section(p,'아레나 설계');add(arena,'p',e.arena);add(arena,'p','배치·길이·클리어 성능은 실제 플레이 미검증. 회피 공간을 먼저 확보하세요.','bc-note');
 add(p,'p',e.revision+' · 2.2.4 분할 도감 제작식·드롭 검수 / 문서 기반 자연 획득 / 실전 및 난이도별 세팅 미검증','bc-note');
}

// Whole-roster editorial practice suggestions, not game measurements.
// Source context: existing encounter-specific pattern and arena descriptions.
const bossPracticeBatch=Object.fromEntries([["Terraria/npcs/50","킹 슬라임","점프가 끝나는 곳이 아니라 다음 이동할 방향의 빈 공간을 확인한다.","점프 직후 착지 위치에서 벗어난 상태에서 공격한다.","순간이동이나 점프에 갇힌다면 플랫폼 끝에서 일찍 방향을 전환하고 착지할 자리를 남긴다."],["CalamityMod/DesertScourgeHead","사막의 무법자","머리가 들어오는 방향을 보고 몸통과 교차하지 않는 경로를 잡는다.","머리를 피한 후 몸통에 안전하게 맞는 무기를 사용한다.","지형에 막히거나 몸통과 겹친다면 사막 안에서 상하 이동 공간을 넓힌다."],["Terraria/npcs/4","크툴루의 눈","돌진 직전에 공격을 멈추고 눈의 이동 방향을 확인한다.","돌진이 지나간 뒤 몸을 돌려 짧게 공격한다.","연속 돌진에 맞는다면 대시와 점프를 동시에 소모하지 말고 다음 회피 수단을 남긴다."],["CalamityMod/Crabulon","크래뷸론","버섯 지형의 높낮이와 점프 착지 경로를 함께 확인한다.","보스가 지나간 뒤 안전한 위치에서 공격하고 소환 적도 관리한다.","천장이나 벽에 막히면 버섯 지형 판정을 유지하며 이동 통로를 정리한다."],["Terraria/npcs/13","세상을 먹는 자","머리와 분리된 몸통의 위치를 구분해 교차 경로를 피한다.","관통 공격이 실제로 유효한 상황에서 거리를 유지한다.","여러 머리 사이에 갇히면 공격을 중단하고 탈출할 방향부터 확보한다."],["Terraria/npcs/266","크툴루의 뇌","크리퍼와 본체, 분신이 있는 구간의 이동 신호를 구분한다.","현재 공격 가능한 실제 대상에 집중한다.","혼란스러운 구간에서 맞는다면 조준보다 본체를 식별하고 거리를 확보하는 연습부터 한다."],["CalamityMod/HiveMind","하이브 마인드","소환 적과 투사체가 쌓이는 쪽을 피하고 본체 위치 변화를 확인한다.","안전한 사거리에서 본체를 공격하며 소환 적을 정리한다.","적이 이동 공간을 막는다면 한 방향에 고정되지 말고 회피 경로를 넓힌다."],["CalamityMod/PerforatorHive","퍼포레이터","혈액 투사체와 나타나는 벌레의 이동 경로를 구분한다.","벌레 머리를 피하며 현재 공격할 대상을 집중한다.","여러 개체에 둘러싸인다면 본체만 쫓지 말고 먼저 빈 공간으로 이탈한다."],["Terraria/npcs/222","여왕벌","수평 돌진 경로와 벌·침 투사체를 번갈아 확인한다.","돌진이 지난 뒤 공격하고 다음 돌진에 대비해 높이를 조절한다.","정글 밖으로 밀리거나 벽에 닿으면 정글 판정이 유지되는 이동 공간을 다시 준비한다."],["Terraria/npcs/668","디어클롭스","지면 공격이 발생하는 방향과 그림자 공격의 위치를 확인한다.","지상 공격을 피한 뒤 사거리를 유지하며 공격한다.","높이나 거리만 벌려 해결하려 하지 말고 다음 공격에 대응할 발판을 확보한다."],["Terraria/npcs/35","스켈레트론","손의 접근과 머리 회전 방향을 따로 관찰한다.","공격 가능한 부위에 집중하고 회전하는 머리의 경로에서 벗어난다.","밤 시간이 부족하면 시작 시각과 명중률을 먼저 개선한다."],["CalamityMod/SlimeGodCore","슬라임 갓","여러 슬라임 개체의 접근 방향과 작은 적을 함께 확인한다.","한쪽에 갇히지 않는 위치에서 공격 가능한 개체를 집중한다.","이동 경로가 막히면 소환 적 관리와 상하 이동을 우선한다."],["Terraria/npcs/113","월 오브 플레시","진행 방향 앞쪽의 장애물과 레이저를 먼저 살핀다.","뒤처지지 않는 속도를 유지하면서 눈이나 입을 공격한다.","용암·지형 또는 달리기 속도 때문에 막힌다면 다리와 회복 준비를 보완한다."],["Terraria/npcs/657","퀸 슬라임","지상 점프와 공중 이동을 구분하고 소환 슬라임의 위치를 확인한다.","공중에서 이동을 유지하면서 안전한 사거리에서 공격한다.","소환 적과 투사체가 쌓이면 같은 발판에 오래 머물지 않는다."],["CalamityMod/Cryogen","크라이오젠","얼음 투사체 사이의 빈 공간과 돌진 방향을 확인한다.","회피 후 짧은 공격을 반복하고 패턴 변화에 대비한다.","설원 경계를 벗어나거나 얼음 투사체에 갇힌다면 아레나 폭과 시야를 개선한다."],["Terraria/npcs/125","쌍둥이","두 눈의 위치와 공격 방향을 구별한다.","한쪽에 집중하면서 다른 개체의 돌진·레이저를 확인한다.","두 개체가 양쪽에서 압박하면 공격보다 상하 방향 전환을 우선한다."],["Terraria/npcs/134","파괴자","머리의 접근과 몸통 레이저, 프로브를 함께 확인한다.","머리 접촉을 피한 뒤 관통 후보를 비교하고 프로브를 관리한다.","몸통에 포위되면 제자리에서 계속 공격하지 말고 열린 쪽으로 이동한다."],["Terraria/npcs/127","스켈레트론 프라임","회전하는 머리와 각 팔의 공격 방향을 구분한다.","머리 접근을 피하면서 공격 가능한 부위를 집중한다.","아침이 가까워질 때 체력이 많이 남으면 이동 중 명중률과 장비를 먼저 점검한다."],["CalamityMod/AquaticScourgeHead","수중의 무법자","몸통의 회전 경로와 독성 투사체의 밀집 위치를 확인한다.","머리를 피하고 안전한 거리에서 몸통을 공격한다.","바다 지형을 벗어나거나 몸통에 갇히면 회피 방향을 미리 정하고 공간을 늘린다."],["CalamityMod/BrimstoneElemental","브림스톤 엘레멘탈","순간이동 후 위치와 방어 자세, 투사체를 구분한다.","공격 가능한 구간에 집중하고 방어 자세 중 무리하게 접근하지 않는다.","용암이나 벽에 몰리면 지형을 정리하고 방향 전환 지점을 확보한다."],["CalamityMod/CalamitasClone","칼라미타스 클론","본체와 함께 등장하는 개체 및 탄막의 방향을 나누어 확인한다.","안전한 공격 가능 구간에서 집중하고 탄막 밀집 시 공격을 줄인다.","본체에만 시선을 고정해 맞는다면 주변 개체와 다음 이동 경로를 먼저 확인한다."],["Terraria/npcs/262","플랜테라","좁은 지하 정글에서 덩굴과 본체의 접근 경로를 확인한다.","본체와 거리를 유지하며 회전 이동 중 공격한다.","모서리에 끼거나 격노한다면 지하 정글 판정을 보존한 상태에서 공간을 늘린다."],["CalamityMod/Anahita","레비아탄과 아나히타","아나히타의 얼음 방패와 레비아탄의 접근을 각각 확인한다.","현재 공격 가능한 대상에 집중하고 두 개체의 이동이 겹치지 않는 곳에서 공격한다.","한쪽 보스만 추적하다 피격된다면 바다 안의 넓은 회피 경로를 유지한다."],["CalamityMod/AstrumAureus","아스트럼 아우레우스","점프 착지 지점과 불꽃·레이저, 소환 적의 위치를 확인한다.","착지 경로 바깥에서 공격하며 정지 구간을 활용한다.","착지 충돌이 반복되면 보스 아래를 지나가지 말고 더 일찍 수평 이동한다."],["Terraria/npcs/245","골렘","주먹·머리·몸체와 반사되는 투사체의 위치를 나눈다.","분리된 머리의 공격을 피하며 현재 공격 가능한 몸체에 집중한다.","사원 내부에서 움직일 수 없다면 함정과 장애물을 정리하고 상하 발판을 조정한다."],["CalamityMod/PlaguebringerGoliath","역병인도자 골리앗","돌진과 미사일의 경로를 분리해서 확인한다.","돌진이 끝난 뒤 공격하고 미사일 집중 구간은 회피를 우선한다.","미사일이 이동 경로를 막으면 정글 판정 안에서 수직 회피 공간을 늘린다."],["Terraria/npcs/636","빛의 여제","유도 광탄·검 탄막·돌진의 서로 다른 이동 신호를 확인한다.","탄막 사이의 빈 공간을 확보한 후 짧게 공격한다.","낮의 특수 도전과 일반 야간 첫 처치를 혼동하지 말고, 야간부터 패턴을 연습한다."],["Terraria/npcs/370","듀크 피시론","연속 돌진의 방향과 샤크네이도 위치를 확인한다.","돌진이 지나간 방향을 추적해 공격하면서 다음 회피 방향을 남긴다.","시야 밖 돌진에 맞는다면 바다 경계를 유지하며 고도를 바꾸는 연습을 한다."],["CalamityMod/RavagerBody","궤멸자","머리·팔다리 및 착지 위치를 먼저 확인하고 기둥의 생성을 관찰한다.","부위가 남아 있을 때 공격 가능한 부위를 집중하고 몸체가 열린 뒤 공격한다.","기둥과 착지 사이에 갇히면 넓은 지표에서 방향 전환을 더 일찍 한다."],["Terraria/npcs/439","광신도","분신 의식과 일반 탄막을 구분하고 실제 광신도를 식별한다.","의식 중 무분별한 범위 공격을 피하며 정확하게 조준한다.","잘못된 분신을 공격한다면 공격 입력을 멈추고 식별 연습부터 한다."],["CalamityMod/AstrumDeusHead","아스트럼 데우스","분리 전후 머리의 수와 지뢰가 놓인 위치를 확인한다.","두 머리의 교차 경로 바깥에서 몸통 관통과 안전한 명중을 비교한다.","한쪽 몸통을 피하다 다른 머리에 맞으면 화면 가장자리까지 포함해 이동 경로를 정한다."],["Terraria/npcs/396","문 로드","손·이마 눈의 개방과 환영 광선 전조를 함께 관찰한다.","열린 눈을 공격하고 핵이 노출된 뒤에는 핵에 집중한다.","환영 광선에 맞는다면 수직 회피 경로와 비행 회복 지점을 보완한다."],["CalamityMod/ProfanedGuardianCommander","불경한 수호자","치유·방어·사령관 개체를 구분하고 현재 공격 가능한 대상을 확인한다.","개체의 역할과 공격 가능 여부에 맞춰 목표를 바꾼다.","복수 개체의 돌진에 끼이면 신성지대나 지하세계 안에서 회피 공간을 늘린다."],["CalamityMod/Dragonfolly","드래곤폴리","빠른 돌진의 방향과 번개 오라가 생기는 위치를 확인한다.","오라를 피하고 돌진 경로 밖에서 공격한다.","오라를 피해 반대 방향으로 급전환하다 충돌하면 우회 경로부터 확보한다."],["CalamityMod/Providence","프로비던스","현재 공격 구간의 투사체 방향과 이동 제한을 관찰한다.","안전한 공격 가능 시간에 집중하고 위험 구간에는 회피를 우선한다.","신성지대 또는 지하세계 경계를 벗어나지 않도록 아레나 위치와 고도를 점검한다."],["CalamityMod/StormWeaverHead","폭풍의 방직공","갑옷이 남은 상태와 벗겨진 뒤의 공격 가능 부위를 구분한다.","갑옷 상태에서는 꼬리 약점을 노리고 이후에는 공격 가능 부위에 맞춰 조준한다.","몸통을 맞혀도 피해가 부족하다면 무기 교체보다 먼저 타격 위치를 확인한다."],["CalamityMod/CeaselessVoid","끝없는 공허","암흑 에너지와 본체, 끌어당기는 방향을 구분한다.","현재 공격 가능한 에너지나 본체를 확인하고 집중한다.","벽에 끌려 갇히면 던전 판정을 유지하는 넓은 공간에서 이동한다."],["CalamityMod/Signus","시그너스","순간이동 후 돌진 방향과 지뢰·등불의 위치를 확인한다.","위험한 설치물을 피해 사거리를 유지하면서 공격한다.","순간이동에 대응하지 못하면 보스가 사라졌을 때 공격을 멈추고 빈 공간을 확보한다."],["CalamityMod/Polterghast","폴터가스트","본체의 돌진과 환영·투사체가 향하는 방향을 확인한다.","돌진이 지나간 뒤 안전한 위치에서 공격한다.","던전 모서리에 몰린다면 던전 판정을 유지하면서 상하 회피 공간을 조정한다."],["CalamityMod/OldDuke","늙은 공작","연속 돌진과 투사체가 진행 경로를 막는 위치를 확인한다.","돌진이 지나간 뒤 공격하고 다음 방향 전환에 필요한 비행 시간을 남긴다.","황산 바다의 지형과 물 때문에 이동이 막히면 아레나를 정리하고 왕복 경로를 확보한다."],["CalamityMod/DevourerofGodsHead","신들의 포식자","머리의 접근 방향과 포털·광선 구간을 따로 확인한다.","머리와 몸통 접촉을 피하고 공격 가능 구간을 선택한다.","포털 출현 또는 광선에서 사망하면 아래 상세 페이즈별 연습과 사망 원인 점검을 사용한다."],["CalamityMod/Yharon","야론","돌진과 순간이동, 화염 회오리 및 양쪽 경계를 함께 살핀다.","돌진을 피한 직후 짧게 공격하고 다음 이동 방향을 확보한다.","경계 화염 또는 회오리에 갇히면 정글 안에서 양쪽 방향 전환 지점을 조정한다."],["CalamityMod/AresBody","엑소 메카","현재 공격 가능한 기체와 다른 기체의 탄막·레이저 방향을 함께 확인한다.","기체별 공격 가능 부위와 움직임에 따라 무기를 비교한다.","한 기체만 추적하다 다른 공격에 맞으면 전체 화면을 관찰하며 공격 시간을 줄인다."],["CalamityMod/SupremeCalamitas","슈프림 칼라미타스","탄막 집중 구간과 소환 적·심장 등 단계별 목표를 구분한다.","탄막 회피를 우선하고 공격 가능한 목표가 확인되면 집중한다.","제한된 전투 공간에서 과도한 이동으로 탄막에 부딪히면 짧고 통제된 회피를 연습한다."]].map(([id,label,cue,attack,diagnosis])=>[id,{label,cue,attack,diagnosis}]));
bossPracticeBatch[C+'PrimordialWyrmHead']={label:'원시 고룡',cue:'머리의 접근 방향과 몸통 회전, 번개 및 얼음 투사체 사이의 빈 공간을 확인한다.',attack:'머리와 교차하지 않는 위치에서 공격하고 호흡과 수중 이동을 유지한다.',diagnosis:'심연 4층을 벗어나 격노했거나 혼돈 상태가 남아 다시 소환되는지 확인한다.'};
function renderBatchPractice(p,r){
 const guide=bossPracticeBatch[r.id];if(!guide)return;
 const box=section(p,'실전 연습 및 실패 원인 점검');
 box.dataset.bossPractice=r.id;
 add(box,'p','기존 문서 기반 전투 패턴을 활용한 연습 제안입니다. 실제 게임 플레이로 검증한 공략이나 난이도별 정확한 수치가 아닙니다.','bc-note');
 for(const [label,value] of [['회피 연습',guide.cue],['공격 기회',guide.attack],['실패 원인 점검',guide.diagnosis]]){
 const card=add(box,'div',undefined,'bc-sub');add(card,'h3',label);add(card,'p',value);
 }
 const modes={normal:'먼저 생존과 회피를 유지한 채 공격 기회를 찾아보세요.',revengeance:'기본 난이도의 공격 타이밍을 그대로 적용하지 말고 실제 공격 간격과 회피 공간을 확인하세요.',death:'리벤전스에서 익힌 고정 이동을 그대로 반복하기보다 다음 공격 신호를 확인하고 회피 여유를 확보하세요.'};
 add(box,'h3','선택한 난이도의 연습 목표');add(box,'p',modes[state.difficulty]||modes.normal,'bc-note');
 const role={melee:'현재 무기의 사거리 안에서 안전하게 타격할 수 있는지 확인하세요. 접촉형 무기로 피해를 받는다면 투사체형 대안을 비교하세요.',ranged:'이동 중 명중률과 탄약을 확인하세요. 표적의 이동 방향과 무기 탄종에 맞춰 조준하세요.',magic:'마나가 부족해 공격이 끊기는지 확인하고, 이동 중 명중을 유지할 수 있는 마법을 비교하세요.',summon:'소환수의 실제 표적과 추적을 확인하고, 채찍을 사용하려다 접촉 피해를 받지 않도록 하세요.',rogue:'연속 공격과 스텔스 일격 중 해당 전투에서 안전하게 맞힐 수 있는 방식을 비교하세요.'};
 add(box,'h3','선택한 직업의 연습 목표');add(box,'p',role[state.job]||'공격 유지와 회피를 함께 연습하세요.','bc-note');
}

function renderDetail(){const r=records.get(state.id);if(!r){detailHost.hidden=true;list.hidden=false;renderList();return}window.guideMiniV64.close();list.hidden=true;detailHost.hidden=false;detailHost.replaceChildren();const d=data[r.id],p=detailHost;
const actions=add(p,'div',undefined,'bc-actions');btn(actions,'← 보스 목록',()=>{state.id=null;renderDetail();window.scrollTo(0,0)});if(state.origin)btn(actions,'← 이전 화면으로',returnOrigin);
const hero=add(p,'div',undefined,'bc-hero');sprite(hero,r.x,'hero-sprite');const title=add(hero,'div');add(title,'div',stages[r.stage]+' · '+(r.branch||'BOSS COMBAT GUIDE'),'kicker');add(title,'h1',r.label);add(title,'p',r.x.en||'','muted');btn(hero,'보스 도감',()=>openCatalog('npcs',r.id));
renderBatchPractice(p,r);
const e=early?.records[r.id]||early?.hardRecords?.[r.id];const integrated=r.id===C+'DevourerofGodsHead'&&e?.version===D.version;if(e?.version===D.version&&!integrated){renderEarly(p,r,e);return}
const c=d?.combat?.version===D.version?d.combat:null;if(c){const spawn=section(p,'소환 및 권장 진행');add(spawn,'p',c.spawn.description);if(D.items[c.spawn.item])item(spawn,c.spawn.item);add(spawn,'p',c.spawn.route,'bc-note');sourceLink(spawn,'공식 보스 문서',c.source)}
const stats=section(p,'난이도 및 보스 능력치');add(stats,'h3','월드 난이도');tabs(stats,'월드 난이도',world,state.world,v=>choose('world',v));add(stats,'h3','칼라미티 난이도');tabs(stats,'칼라미티 난이도',diff,state.difficulty,v=>choose('difficulty',v),v=>validDiff(state.world,v));const panel=add(stats,'div',undefined,'bc-sub');add(panel,'div',selectedLabel(world,state.world)+' · '+selectedLabel(diff,state.difficulty),'bc-label');const ps=parts(r,d);if(!ps.some(x=>x[0]===state.part))state.part=ps[0][0];if(ps.length>1)tabs(panel,'보스 부위',ps,state.part,v=>choose('part',v));const grid=add(panel,'div',undefined,'bc-stat-grid');const values=combatValues(d,state.part,state.world,state.difficulty);['최대 체력','접촉 공격력','방어력','피해 감소율'].forEach((label,i)=>stat(grid,label,values[i],values[i]==null?'검증 전 · 미확인':i===0?'기본 난이도 보스 전체 체력':i===1?'기본 난이도 접촉 피해':'일반 월드 문서 기본값',i===3?'%':''));if(c){add(panel,'p',c.scope,'bc-note');sourceLink(panel,'능력치 출처',c.source);add(panel,'span',' · ');sourceLink(panel,'2.2.0 변경 기록',c.patch);}const raw=D.npcs[state.part]?.stats||{};const rawbox=add(panel,'details');add(rawbox,'summary','게임 등록 기본값 보기 (실전 난이도 수치 아님)');const rawgrid=add(rawbox,'div',undefined,'bc-stat-grid');for(const label of ['기본 체력','기본 공격력','기본 방어력'])stat(rawgrid,label,raw[label],'도감 등록값 · 합산 금지');add(rawbox,'p','부위 등록 체력은 실제 공유 체력이나 난이도별 최종 체력을 뜻하지 않습니다.','bc-note');btn(panel,state.compare?'난이도 비교 접기':'난이도별 능력치 비교',()=>choose('compare',!state.compare));if(state.compare){const w=add(panel,'div',undefined,'bc-table'),t=add(w,'table'),tr=add(t,'tr');for(const l of ['난이도','체력','공격력','방어력','피해 감소율'])add(tr,'th',l);for(const [wk,wl] of world)for(const [dk,dl] of diff){if(!validDiff(wk,dk))continue;const row=add(t,'tr');for(const v of [wl+' · '+dl,...combatValues(d,state.part,wk,dk).map((n,i)=>n==null?'—':n.toLocaleString('ko-KR')+(i===3?'%':''))])add(row,'td',v)}add(panel,'p','—는 0이 아니라 미확인입니다. 방어력과 피해 감소율은 일반 월드 문서 기본값이며 조합별 실제 보정값으로 확정하지 않습니다.','bc-note')}
let gear,g,gg;if(integrated){gear=renderEarly(p,r,e,true);g=add(gear,'div',undefined,'bc-sub');add(g,'p','기존 상세 비교 자료 · 현재 선택된 선행 조건에 맞는 무기만 표시. 상위 장신구 진단은 검토 참고이며 현재 슬롯 추천과 구분합니다.','bc-note');}else{gear=section(p,'직업별 추천 장비 세트');tabs(gear,'직업',jobs,state.job,v=>choose('job',v));tabs(gear,'세팅 유형',profiles,state.profile,v=>choose('profile',v));g=add(gear,'div',undefined,'bc-sub');add(g,'strong',selectedLabel(jobs,state.job)+' · '+selectedLabel(diff,state.difficulty)+' · '+selectedLabel(profiles,state.profile));add(g,'p',d?.profileReview?.[state.profile]||profileNotes[state.profile],'bc-note');add(g,'p','획득 경로가 확인된 후보만 표시합니다. 표준·고성능·대체 등급과 전투 적합성은 검증 전이며 완성 세팅이 아닙니다.','bc-note');add(g,'p',d?d.readiness+' · 난이도별 최적화는 검증 예정':'해당 보스의 첫 처치 전 획득 조건 및 장비 후보 검증 예정','bc-note');gg=add(g,'div',undefined,'bc-gear-grid'),j=d?.classes[state.job],profileWeapons=d?.buildProfiles?.[state.job]?.[state.profile]||[];const ids=a=>(a||[]).map(id=>id.includes('/')?id:C+id);
card(gg,state.profile==='standard'?'기준 무기 후보':state.profile==='alternative'?'기존 장비 대안':'추가 파밍 후보',ids(profileWeapons),state.profile==='farm'?(d?.farmWeaponJobs?.includes(state.job)?'추가 파밍 무기 후보이며 상위 성능 확정 아님':'별도 추가 파밍 무기 미확정 · 기준 무기 유지'):null);card(gg,'방어구 세트',j?ids([j.helmet,'BloodflareBodyArmor','BloodflareCuisses']):[]);card(gg,'장신구',ids([...(j&&state.world!=='classic'?d?.expertAccessories||[]:[]),...(j?d?.classFallbacks?.[state.job]||[]:[]),...(j?d?.classUpgrades?.[state.job]||[]:[]),...(j&&state.profile==='farm'?['ReaperToothNecklace']:j&&state.profile==='alternative'?['SandSharkToothNecklace','Terraria/items/935']:[])]),j?'직업 문장과 상위 직업 장신구는 선택 후보이며 모두 동시에 착용할 필요는 없습니다.':null);if(j&&d?.extraAccessories)card(gg,'선택 파밍 장신구',extraChoices(state.id,state.world,state.job,state.profile).map(x=>x.id),'추가 보스 처치가 필요한 후보. 도감 드롭 경로가 일치하지 않거나 복합 조건이 남은 장비는 제외.');if(j&&state.world==='classic'&&d?.commonFallbacks)card(gg,'클래식 생존 대안',d.commonFallbacks,'전문가 전용 장신구 대신 선택 가능한 기존 생존 장비. 실전 최적 성능 미확정.');if(j&&state.profile==='farm'&&d?.farmRouteNote)add(g,'p',d.farmRouteNote,'bc-note');card(gg,'버프 물약',ids(j?[...(d?.buffCommon||[]),...(d?.buffByClass?.[state.job]||[])]:[]));card(gg,'회복 물약',ids(j?d?.healing:[]));card(gg,'이동 장비',ids(j?d?.movement:[]));card(gg,'대체 장비',[],j?'이미 보유한 이전 장비와 실제 생존·명중 성능을 비교하세요.':null);
}
if(d?.weaponComparison?.[state.job]){
 const wc=add(g,'details',undefined,'bc-sub');wc.classList.add('bc-weapon-comparison');add(wc,'summary','직업별 무기 비교 · 전투 운용');
 add(wc,'p',d.weaponCompareScope,'bc-note');add(wc,'p',d.classCombat[state.job]);
 for(const row of weaponComparison(state.id,state.job,state.world).filter(x=>!integrated||(early.proof(D,state.id,x.id,state.world,new Set(),new Set(state.earlyCleared))&&gearRouteStatus(x.id)?.state!=="blocked"))){
  const panel=add(wc,'div',undefined,'bc-sub bc-weapon-entry');item(panel,row.id);
  add(panel,'p','등록 공격력 '+row.damage+(row.mana==null?'':' · 등록 마나 '+row.mana),'bc-note');
  add(panel,'p','공격 방식: '+row.mechanic);add(panel,'p','운용 제안: '+row.tactic);add(panel,'p','비교 기준: '+row.measure,'bc-note');sourceLink(panel,'무기 문서',row.source);
 }
 add(wc,'p','실측 DPS·클리어 시간·최적 순위는 아직 미확정입니다.','bc-note');
}
if(d?.specialistReview?.[state.job]){
 const sp=add(g,'details',undefined,'bc-sub');sp.classList.add('bc-specialist-review');add(sp,'summary','직업별 상위 장신구 · 검증 중');
 const a=specialistRecipeAudit(state.id);
 for(const c of d.specialistReview[state.job]){
  const row=a.rows.find(x=>x.en===c.en),box=add(sp,'div',undefined,'bc-note');const id=row?.id;add(box,'strong',id?name(D.items[id]):c.en);add(box,'p',c.summary);
  add(box,'p','문서 제작식과 도감 일치 '+row.recipes.filter(r=>r.matched).length+'/'+row.recipes.length+(row.ready?' · 획득 경로 확인 · ':' · 전체 획득 경로 미확정 · ')+c.pending);
  for(const leaf of row.leaves.filter(x=>x.note)){const p=add(box,'p',(leaf.id?name(D.items[leaf.id]):leaf.en)+' — '+leaf.note.text,'bc-note');sourceLink(p,'재료 획득 문서',leaf.note.source)}sourceLink(box,'검토 문서',c.source);
 }
 for(const c of d.specialistBlocked.filter(x=>x.job===state.job)){const id=specialistId(c.en);add(sp,'p',(id?name(D.items[id]):c.en)+' — 첫 처치 전 추천 제외. '+c.reason,'bc-note');sourceLink(sp,'획득 시점 근거',c.source)}
}
if(!integrated&&state.profile==='alternative'&&d?.specialistDrops?.some(x=>x.job===state.job))card(gg,'직업별 기존 장신구 대안',specialistChoices(state.id,state.world,state.job,state.profile),'상위 장신구가 준비되기 전 선택지. 최상급 성능을 의미하지 않습니다.');
if(d?.slotGuide&&!integrated){const sl=add(g,'div',undefined,'bc-sub');add(sl,'h3','실제 장신구 슬롯 구성 · 준비용 초안');add(sl,'p',d.slotGuide.note,'bc-note');const [lo,hi]=slotBounds(state.world);const choices=early.slotOptions(state.world,'postMoon');const select=add(sl,'select');select.setAttribute('aria-label','현재 사용 가능한 장신구 슬롯 수');for(const x of choices){const o=add(select,'option',x.count+'개 슬롯 · '+x.label);o.value=x.value}const saved=state.slotUnlocksV133?.[state.world];const earlyCount=state.earlyAccessorySlots?.['early:'+state.world+':hard'];const oldCount=state.slotCounts?.[state.world]??earlyCount;select.value=choices.some(x=>x.value===saved)?saved:choices.find(x=>x.count===oldCount)?.value||choices[0].value;add(sl,'p','문 로드 이후 기준. 전문가에서는 양파만 사용해도 6개이며 두 아이템을 사용하면 7개입니다. 마스터에서는 2.1.0 이후 심장 슬롯을 양파로 대체 해금할 수 있지만 총 7개를 넘지 않습니다.','bc-note');const status=add(sl,'p',undefined,'bc-note');status.setAttribute('role','status');const cells=add(sl,'div',undefined,'bc-gear-grid');const slots=()=>{cells.replaceChildren();const chosen=choices.find(x=>x.value===select.value)||choices[0];const n=chosen.count;state.slotCounts[state.world]=n;(state.slotUnlocksV133??={})[state.world]=chosen.value;const plan=slotPlan(state.id,state.world,state.job,state.profile,n)||[];const filled=plan.filter(x=>x.id).length;status.textContent='획득 경로 확인 후보 '+filled+'/'+n+'개 · 미확정 '+(n-filled)+'개 · 동시 착용 및 전투 실측 미검증';for(const entry of plan){const box=add(cells,'div',undefined,'bc-slot');add(box,'h3',entry.slot+' · '+entry.role);if(entry.id){item(box,entry.id);add(box,'p','획득 확인 후보 · 최적 조합 미확정','bc-note')}else add(box,'p','미확정 · 검증 후 채움','bc-note')}};select.addEventListener('change',slots);slots();add(sl,'p',d.slotGuide.roleNote||'고성능·대체 목걸이는 선택 슬롯으로 비교.','bc-note');add(sl,'p','서로 다른 합성 장비에 같은 재료가 들어가면 별도로 확보해야 합니다. 후보 조합은 실제 동시 착용을 확인한 결과가 아닙니다.','bc-note');for(const u of d.slotGuide.sources)sourceLink(sl,'슬롯 규칙 출처',u)}
 if(d?.reforge){const rf=add(g,'div',undefined,'bc-sub');add(rf,'h3','장신구 재련 방향');for(const tip of d.reforge.common)add(rf,'p',tip,'bc-note');if(state.job==='rogue')add(rf,'p',d.reforge.rogue,'bc-note');add(rf,'p',d.reforge.note,'bc-note');sourceLink(rf,'수식어 근거',d.reforge.source)}if(d?.dropRateReview)add(g,'p',d.dropRateReview,'bc-note');if(d)add(g,'p','근거: 기존 심화 공략 '+d.source+' · 2.2.4 도감 등록값과 공식 위키의 획득 경로 대조. 실측 전투 성능 미검증.','bc-note');
const fight=section(p,'페이즈별 전투 패턴');if(c){if(!c.phases.some(x=>x.id===state.phase))state.phase='first';tabs(fight,'페이즈',c.phases.map(x=>[x.id,x.label]),state.phase,v=>choose('phase',v));}const f=add(fight,'div',undefined,'bc-sub');if(c){const ph=c.phases.find(x=>x.id===state.phase);add(f,'strong',ph.label+' · 문서 기반 공통 정보');add(f,'p',ph.text);sourceLink(f,'공식 보스 문서',c.source)}else add(f,'strong','페이즈 및 전환 조건 검증 예정');if(c?.patternReview?.[state.phase]){
 const patterns=add(f,'div',undefined,'bc-pattern-review');
 for(const a of c.patternReview[state.phase]){const b=add(patterns,'div',undefined,'bc-gear');add(b,'h3',a.cue);add(b,'p','문서상 패턴: '+a.fact);add(b,'p','회피 제안: '+a.avoid);add(b,'p','공격·준비 기회: '+a.attack);}
 const difficulty=c.difficultyReview?.[state.difficulty];
 if(difficulty){add(f,'h3',difficulty.label+' · 추가 확인');add(f,'p',difficulty.text,'bc-note');if(difficulty.source)sourceLink(f,'난이도 변경 문서',difficulty.source)}
 add(f,'p','정확한 공격 횟수·타이밍과 실제 회피 성공률은 검증 중입니다.','bc-note');
}else for(const label of ['난이도별 추가 패턴','공격 전조 및 회피 방법','공격하기 좋은 타이밍'])add(f,'p',label+' · 세부 검증 예정','bc-note');if(d)add(f,'p','기존 공략의 공통 전투 판단: '+d.strategy);
const pair=add(p,'div',undefined,'bc-pair');for(const [label,desc] of [['약점 및 내성',d?.weakness],['아레나 설계',d?.arena]]){const s=section(pair,label);add(s,'p',desc||'세부 데이터 검증 예정','muted');if(label==='아레나 설계'&&c?.arenaReview){for(const step of c.arenaReview.steps)add(s,'p','• '+step);add(s,'p',c.arenaReview.status,'bc-note');sourceLink(s,'설계 참고 문서 (구버전 경고)',c.arenaReview.source)}}if(c?.arenaReview?.practice){const pr=section(p,'실전 연습 및 사망 원인 점검');add(pr,'p','공격 패턴을 바탕으로 구성한 연습 제안 · 실제 게임 실측 미검증','bc-note');const grid=add(pr,'div',undefined,'bc-pattern-review bc-gear-grid');for(const a of c.arenaReview.practice){const b=add(grid,'div',undefined,'bc-practice');add(b,'h3',a.title);add(b,'p','확인할 신호: '+a.cue);add(b,'p','연습 방법: '+a.action)}const diag=add(pr,'details',undefined,'bc-diagnosis');add(diag,'summary','사망 원인별 점검 방법');for(const [cause,tip] of c.arenaReview.diagnosis){add(diag,'h3',cause);add(diag,'p',tip)}add(pr,'h3','선택한 직업의 실전 운용');add(pr,'p',d.classCombat[state.job]);add(pr,'p',d.strategy,'bc-note')}if(c){const review=section(p,'검증 범위 및 남은 항목');for(const l of c.limitations)add(review,'p',l,'bc-note');sourceLink(review,'피해 감소율 근거',c.drSource)}add(p,'p',(integrated?e.revision:d?.revision||'V128')+' 개발 단계 · 문서 및 등록 데이터 대조 · 실제 게임 플레이 미검증','bc-note');
}
function origin(){if(currentView==='guides')return {view:'guides',mode:uiV43.mode,chapter:uiV43.chapters[uiV43.mode],y:window.scrollY,reader:window.guideReaderV91?.capture()||null};if(currentView==='roadmap')return {view:'roadmap',y:window.scrollY,roadY:$('roadScrollV59').scrollTop};if(currentView==='catalog'&&currentEntry)return {view:'catalog',entry:{...currentEntry}};return null}
function copyAccessoryConditions(raw){const x=raw||{},flags=assumedFlags();const pick=(v,values,fallback)=>values.includes(v)?v:fallback;return {flags,evil:'both',rangedWeapon:pick(x.rangedWeapon,['any','arrow','stake','bullet','other'],'any'),style:pick(x.style,['balanced','damage','survival','mobility'],'balanced'),effort:pick(x.effort,['normal','low','high'],'normal')}}
 function open(id,keep=true){id=resolve(id);if(!id)return false;const o=keep?origin():state.origin;state={...defaults(),world:state.world,difficulty:state.difficulty,job:state.job,profile:state.profile,slotCounts:{...state.slotCounts},slotUnlocksV133:{...state.slotUnlocksV133},earlyAccessorySlots:{...state.earlyAccessorySlots},earlyCleared:[...state.earlyCleared],accessoryConditionsV133:copyAccessoryConditions(state.accessoryConditionsV133),id,origin:o};window.guideMiniV64.close();showView('bosscombat');return true}
function returnOrigin(){const o=state.origin;state.origin=null;if(!o)return;if(o.view==='guides'){uiV43.mode=o.mode;uiV43.chapters[o.mode]=o.chapter;showView('guides',false);window.scrollTo(0,o.y||0);if(o.reader)window.guideReaderV91?.restore(o.reader)}else if(o.view==='roadmap'){showView('roadmap',false);$('roadScrollV59').scrollTop=o.roadY||0;window.scrollTo(0,o.y||0)}else if(o.view==='catalog'&&D[o.entry?.table]?.[o.entry?.id])openRef(o.entry.table,o.entry.id)}
function openCatalog(t,id){if(!D[t]?.[id])return;window.guideMiniV64.close();guideReturnV43=null;window.roadReturnV100.clear();state.catalogReturn=true;openRef(t,id)}
const prevShow=showView;showView=function(v,scroll=true){if(v==='bosscombat'){if(currentView!=='bosscombat')prevShow('home',false);currentView=v;for(const s of $('main').querySelectorAll(':scope > .view'))s.hidden=s!==root;setMobileSideV43(false);syncNavV43();state.catalogReturn=false;renderDetail();if(scroll)window.scrollTo({top:0,behavior:'instant'});return}root.hidden=true;if(v!=='catalog')state.catalogReturn=false;window.guideMiniV64.close();return prevShow(v,scroll)};
const prevDetail=detail;detail=function(id){prevDetail(id);const p=$('detail');if(state.catalogReturn&&state.id)btn(p,'← 보스 전투 공략으로 돌아가기',()=>showView('bosscombat',false),'guide-return-v43 bc-return-catalog');if(table==='npcs'){const boss=resolve(id);if(boss){const bar=node('div',undefined,'bc-linkbar');btn(bar,'보스 전투 공략 보기 →',()=>open(boss));p.prepend(bar)}}};
navButton.onclick=()=>{state={...defaults(),world:state.world,difficulty:state.difficulty,job:state.job,profile:state.profile,earlyCleared:[...state.earlyCleared],slotCounts:{...state.slotCounts},slotUnlocksV133:{...state.slotUnlocksV133},earlyAccessorySlots:{...state.earlyAccessorySlots},accessoryConditionsV133:copyAccessoryConditions(state.accessoryConditionsV133)};showView('bosscombat')};
for(const r of records.values()){const acts=r.card.querySelector('.road-actions-v46');if(acts)btn(acts,'전투 공략',()=>open(r.id))}
function addGuideLinks(host,refs){if(!host)return;const ids=[...new Set((refs||[]).filter(x=>x[0]==='npcs').map(x=>resolve(x[1])).filter(Boolean))];if(!ids.length)return;const bar=add(host,'div',undefined,'bc-linkbar');for(const id of ids)btn(bar,records.get(id).label+' · 전투 공략 →',()=>open(id))}
function snapshot(){return JSON.parse(JSON.stringify(state))}
function restore(raw){const a=defaults();if(raw&&typeof raw==='object'){a.id=records.has(raw.id)?raw.id:null;a.world=world.some(x=>x[0]===raw.world)?raw.world:a.world;a.difficulty=diff.some(x=>x[0]===raw.difficulty)&&validDiff(a.world,raw.difficulty)?raw.difficulty:'normal';a.job=jobs.some(x=>x[0]===raw.job)?raw.job:a.job;a.phase=typeof raw.phase==='string'?raw.phase:a.phase;a.profile=profiles.some(x=>x[0]===raw.profile)?raw.profile:a.profile;a.part=typeof raw.part==='string'?raw.part:null;a.compare=raw.compare===true;for(const [w] of world){const b=slotBounds(w),n=raw.slotCounts?.[w];if(Number.isInteger(n)&&n>=b[0]&&n<=b[1])a.slotCounts[w]=n;const v=raw.slotUnlocksV133?.[w];if(early.slotOptions(w,'postMoon').some(x=>x.value===v))a.slotUnlocksV133[w]=v;}for(const w of ['classic','expert','master'])for(const stage of ['pre','hard','postMoon']){const key='early:'+w+':'+stage,n=raw.earlyAccessorySlots?.[key],{base:lo,max:hi}=early.slotRules(w,stage);if(Number.isInteger(n)&&n>=lo&&n<=hi)a.earlyAccessorySlots[key]=n;}a.earlyCleared=Array.isArray(raw.earlyCleared)?[...new Set(raw.earlyCleared.filter(id=>typeof id==='string'&&(records.has(id)||Object.values(early.hardRecords).some(r=>r.allowed.includes(id)))))]:raw.earlyDesertCleared===true?['CalamityMod/DesertScourgeHead']:[];a.accessoryConditionsV133=copyAccessoryConditions(raw.accessoryConditionsV133);a.catalogReturn=raw.catalogReturn===true;a.origin=raw.origin&&['guides','roadmap','catalog'].includes(raw.origin.view)?raw.origin:null}state=a}
window.bossCombatV128={earlyAudit:()=>{const result={checks:0,failures:[],worldExclusions:0};for(const [boss,r] of Object.entries(early?.records||{}))for(const w of early.worlds)for(const id of new Set([...Object.values(r.weapons).flatMap(x=>Object.values(x).flat()),...Object.values(r.armor).flatMap(x=>x.flatMap(a=>a.ids)),...r.accessories,...r.buffs,...r.healing,...Object.values(r.classAccessories||{}).flat()])){result.checks++;const expected=!early.proofs[id]?.worlds||early.proofs[id].worlds.includes(w);if(!expected)result.worldExclusions++;if(Boolean(early.proof(D,boss,id,w))!==expected)result.failures.push({boss,w,id,expected})}return result},has:id=>!!resolve(id),open,openCatalog,addGuideLinks,snapshot,restore,count:()=>records.size,acquisitionProof,slotPlan,weaponComparison,specialistConflict:(boss,a,b)=>specialistConflict(boss,a,b),specialistAudit:()=>specialistRecipeAudit(C+'DevourerofGodsHead'),specialistTrace:en=>specialistTrace(specialistId(en)),extraAccessoryAudit:()=>{const boss=C+'DevourerofGodsHead';return (data[boss]?.extraAccessories||[]).map(c=>({id:c.id,hold:!!c.hold,expected:c.worlds,matched:world.map(([w])=>w).filter(w=>!!extraAccessoryProof(boss,c.id,w))}))},combatValues:(id,part,w,diff)=>combatValues(data[id],part,w,diff),audit:()=>{const pilot=data[C+'DevourerofGodsHead'],ids=[...Object.values(pilot.classes).flatMap(j=>[...j.weapons,j.helmet,...j.accessories]),...pilot.movement,...pilot.expertAccessories,'BloodflareBodyArmor','BloodflareCuisses'];return {bosses:records.size,missingItems:[...new Set(ids)].filter(id=>!D.items[C+id]),missingParts:pilot.parts.filter(x=>!D.npcs[C+x[1]]),acquisition:{checked:Object.keys(pilot.acquisition.proofs).length,failures:Object.keys(pilot.acquisition.proofs).flatMap(id=>world.filter(([w])=>Boolean(acquisitionProof(C+'DevourerofGodsHead',id.includes('/')?id:C+id,w))!==(pilot.acquisition.proofs[id].worlds?pilot.acquisition.proofs[id].worlds.includes(w):(id!=='Affliction'||w!=='classic'))).map(([w])=>({id,w}))) }}}};
renderList();
})();
