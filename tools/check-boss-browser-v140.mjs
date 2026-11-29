import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/preview/',{waitUntil:'domcontentloaded'});
 await page.locator('#loadNotice').waitFor({state:'detached',timeout:120000});
 await page.waitForFunction(()=>!!window.bossCombatV128&&!!window.accessoryReviewIndexV133&&!!window.supplementBatch,{},{timeout:120000});
 const boss='CalamityMod/SupremeCalamitas',exo='CalamityMod/AresBody';
 await page.evaluate(({boss,exo})=>{const api=window.bossCombatV128,L=window.bossEarlyV131;const flags=Object.fromEntries(Object.keys(window.accessoryReviewIndexV133.flags).map(k=>[k,false]));api.restore({...api.snapshot(),id:boss,world:'expert',job:'magic',profile:'farm',earlyCleared:L.hardRecords[boss].allowed,accessoryConditionsV133:{flags,evil:'corruption',style:'balanced',effort:'normal'}});api.open(boss,false);},{boss,exo});
 const notice=page.locator('[data-assumed-conditions]');await notice.waitFor({state:'visible'});
 assert.equal(await page.getByText('내 월드의 추가 획득 조건',{exact:true}).count(),0);
 assert.equal(await page.getByRole('combobox',{name:'일반 시드 사용 (Remix·Zenith 제외)',exact:true}).count(),0);
 assert.equal(await page.getByRole('combobox',{name:'월드 악 지형',exact:true}).count(),0);
 const gear=page.locator('[data-gear-recommendations]');assert.equal(await gear.count(),1);
 const mage=gear.locator('[data-gear-item="CalamityMod/VividClarity"]');assert.equal(await mage.count(),1);
 const after=await page.evaluate(()=>({snapshot:window.bossCombatV128.snapshot(),keys:Object.keys(window.accessoryReviewIndexV133.flags)}));
 assert.ok(after.keys.length>0);assert.ok(after.keys.every(k=>after.snapshot.accessoryConditionsV133.flags[k]===true));
 assert.equal(after.snapshot.accessoryConditionsV133.evil,'both');
 assert.ok((await gear.innerText()).includes('충족 가정'));
 // Navigate via actual sidebar and reopen: selected progression and profile must survive.
 await page.locator('[data-view="bosscombat"]').click();
 const list=await page.evaluate(()=>window.bossCombatV128.snapshot());
 assert.equal(list.id,null);assert.ok(list.earlyCleared.includes(exo));assert.equal(list.profile,'farm');
 await page.evaluate(()=>{const api=window.bossCombatV128;api.restore(api.snapshot());});
 const restored=await page.evaluate(()=>window.bossCombatV128.snapshot());
 assert.ok(restored.earlyCleared.includes(exo));assert.equal(restored.accessoryConditionsV133.flags.normalSeed,true);assert.equal(restored.accessoryConditionsV133.evil,'both');
 await page.evaluate(boss=>window.bossCombatV128.open(boss,false),boss);
 assert.equal(await page.evaluate(()=>window.bossCombatV128.snapshot().profile),'farm');
 // Gate cards: bulk actions do not select the other evil or the current boss.
 const gate=page.locator('[data-gate-boss]'),gateCount=await gate.count();assert.ok(gateCount>0);
 assert.equal(await page.locator('[data-gate-boss="'+boss+'"]').count(),0);
 await page.locator('[data-gate-key="clear-visible"]').click();
 assert.equal(await page.locator('[data-gate-boss][aria-pressed="true"]').count(),0);
 await page.locator('[data-gate-key="all-common"]').click();
 assert.ok(await page.locator('[data-gate-boss][aria-pressed="true"]').count()>0);
 assert.equal(await page.locator('[data-gate-group="corruption"] [data-gate-boss][aria-pressed="true"]').count(),0);
 assert.equal(await page.locator('[data-gate-group="crimson"] [data-gate-boss][aria-pressed="true"]').count(),0);
 await page.locator('[data-gate-key="corruption-select"]').click();
 assert.ok(await page.locator('[data-gate-group="corruption"] [data-gate-boss][aria-pressed="true"]').count()>0);
 assert.equal(await page.locator('[data-gate-group="crimson"] [data-gate-boss][aria-pressed="true"]').count(),0);
 const card=page.locator('[data-gate-boss="'+exo+'"]');assert.equal(await card.getAttribute('aria-pressed'),'true');await card.click();assert.equal(await card.getAttribute('aria-pressed'),'false');
 assert.equal(await page.evaluate(exo=>window.bossCombatV128.snapshot().earlyCleared.includes(exo),exo),false);
 assert.equal(await mage.count(),0);
 // Golem summoner: class armor must precede shared armor, and Tiki is class-specific.
 await page.evaluate(()=>{const api=window.bossCombatV128,boss='Terraria/npcs/245',r=window.bossEarlyV131.hardRecords[boss];api.restore({...api.snapshot(),id:boss,job:'summon',earlyCleared:r.allowed});api.open(boss,false);});
 const classArmor=page.locator('[data-armor-role="class"]'),commonArmor=page.locator('[data-armor-role="common"]');
 assert.equal(await classArmor.locator('[data-gear-item="Terraria/items/1159"]').count(),1);
 assert.equal(await classArmor.locator('[data-gear-item="CalamityMod/ReaverHeadTank"]').count(),0);
 assert.equal(await commonArmor.locator('[data-gear-item="CalamityMod/ReaverHeadTank"]').count(),1);
 assert.equal(await page.locator('.bc-armor-group').first().getAttribute('data-armor-role'),'class');
 await page.setViewportSize({width:390,height:844});
 assert.ok(await classArmor.isVisible());
 assert.equal(await page.locator('.bc-gates').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);
 // Item and enemy catalog must surface the Starbuster gate before any usable probability.
 await page.evaluate(()=>{showView('catalog');openRef('items','CalamityMod/StarbusterCore');});
 const gateNotice=page.locator('[data-drop-hero="CalamityMod/StarbusterCore"]');
 assert.ok(await gateNotice.isVisible());assert.ok((await gateNotice.innerText()).includes('처치 전 0% / 처치 후 10%'));
 const itemDrop=page.locator('[data-reviewed-drop="CalamityMod/StarbusterCore"]');assert.ok(await itemDrop.isVisible());
 assert.ok((await itemDrop.innerText()).includes('아스트럼 아우레우스 처치 이후에만 드롭'));
 await page.evaluate(()=>openRef('npcs','CalamityMod/StellarCulex'));
 const enemyDrop=page.locator('[data-reviewed-drop="CalamityMod/StarbusterCore"]');assert.ok(await enemyDrop.isVisible());assert.ok((await enemyDrop.innerText()).includes('처치 전 0%'));
 await page.evaluate(()=>{const r={rate:.1,min:1,max:1,simple:false,conditions:['CalamityMod.DropHelper+LambdaDropRuleCondition']};if(!window.dropReviewV142.unresolved(r,{}))throw Error('opaque condition must be unresolved');if(window.dropReviewV142.lookup('CalamityMod/StarbusterCore','CalamityMod/WrongNpc',r))throw Error('wrong NPC matched');});
 for(const [item,npc,bossText] of [['CalamityMod/HivePod','CalamityMod/Astraglomerate','아스트럼 아우레우스'],['CalamityMod/AbyssShocker','CalamityMod/MirageJelly','스켈레트론']]){
 await page.evaluate(item=>openRef('items',item),item);const hero=page.locator('[data-drop-hero="'+item+'"]');assert.ok(await hero.count()>0);for(const el of await hero.all())assert.ok(await el.isVisible());const heroText=(await hero.allTextContents()).join(' ');assert.ok(heroText.includes(bossText));assert.ok(heroText.includes('처치 전 0%'));
 await page.evaluate(npc=>openRef('npcs',npc),npc);const row=page.locator('[data-reviewed-drop="'+item+'"]');assert.ok(await row.first().isVisible());assert.ok((await row.first().innerText()).includes(bossText));
 }
 // Different enemies, different difficulty rules, and distinct astral progression gates.
 await page.evaluate(()=>openRef('items','CalamityMod/AbyssShocker'));
 const shock=page.locator('[data-drop-hero="CalamityMod/AbyssShocker"]');assert.ok(await shock.count()>=3);
 const shockText=(await shock.allTextContents()).join(' ');assert.ok(shockText.includes('2% (클래식)'));assert.ok(shockText.includes('2.5% (전문가 이상)'));assert.ok(shockText.includes('바다 또는 심연 1층'));assert.ok(shockText.includes('10%'));
 await page.evaluate(()=>openRef('items','CalamityMod/AstralOre'));
 const ore=page.locator('[data-drop-hero="CalamityMod/AstralOre"]');const oreText=(await ore.allTextContents()).join(' ');assert.ok(oreText.includes('아스트럼 데우스'));assert.ok(oreText.includes('8–12'));assert.ok(oreText.includes('11–16'));assert.ok(!oreText.includes('아스트럼 아우레우스'));
 await page.evaluate(()=>openRef('npcs','CalamityMod/AstralSlime'));
 assert.ok((await page.locator('[data-reviewed-drop="CalamityMod/AbandonedSlimeStaff"]').first().innerText()).includes('아스트럼 아우레우스'));
 assert.ok((await page.locator('[data-reviewed-drop="CalamityMod/AstralOre"]').first().innerText()).includes('아스트럼 데우스'));
 // Conditional probabilities are not always zero before a boss.
 await page.evaluate(()=>openRef('items','CalamityMod/BladecrestOathsword'));
 const swordText=(await page.locator('[data-drop-hero="CalamityMod/BladecrestOathsword"]').allTextContents()).join(' ');
 assert.ok(swordText.includes('2%'));assert.ok(swordText.includes('6.67%'));assert.ok(swordText.includes('미처치'));assert.ok(!swordText.includes('처치 전 0%'));
 await page.evaluate(()=>openRef('items','CalamityMod/GloriousEnd'));
 const endText=(await page.locator('[data-drop-hero="CalamityMod/GloriousEnd"]').allTextContents()).join(' ');assert.ok(endText.includes('자폭 시 10%'));assert.ok(endText.includes('선행 처치 불필요'));assert.ok(!endText.includes('처치 전 0%'));
 await page.evaluate(()=>openRef('items','CalamityMod/StellarCannon'));
 const cannonText=(await page.locator('[data-drop-hero="CalamityMod/StellarCannon"]').allTextContents()).join(' ');assert.ok(cannonText.includes('아스트럼 아우레우스'));assert.ok(cannonText.includes('자폭하기 전에'));
 // V143-D: mandatory gates, source isolation, and pre-boss probability.
 for(const [id,enemy,label,rate] of [['CalamityMod/HadarianWings','CalamityMod/Hadarian','아스트럼 아우레우스','10%'],['CalamityMod/Hellkite','CalamityMod/RenegadeWarlock','플랜테라','12.5%'],['CalamityMod/MantisClaws','CalamityMod/MantisShrimp','플랜테라','20%'],['CalamityMod/EidolonStaff','CalamityMod/EidolonWyrmHead','폴터가스트','33.33%'],['Terraria/items/2270','CalamityMod/Trasher','하드모드','10%']]){
  await page.evaluate(id=>openRef('items',id),id);
  const hero=page.locator('[data-drop-hero="'+id+'"]'),text=(await hero.allTextContents()).join(' ');
  assert.ok(await hero.count()>0,id);assert.ok(text.includes(label),id+' '+label);assert.ok(text.includes(rate),id+' '+rate);assert.ok(text.includes('처치 전 0%'),id);
  // For grouped monsters use the item direction and the exact reverse catalog row audit below.
  if(enemy!=='CalamityMod/EidolonWyrmHead'){await page.evaluate(enemy=>openRef('npcs',enemy),enemy);const row=page.locator('[data-reviewed-drop="'+id+'"]');assert.ok(await row.first().isVisible(),id);assert.ok((await row.first().innerText()).includes(label));}
 }
 await page.evaluate(()=>openRef('items','CalamityMod/OldLordClaymore'));
 const oldLordText=(await page.locator('[data-drop-hero="CalamityMod/OldLordClaymore"]').allTextContents()).join(' ');
 assert.ok(oldLordText.includes('4%'));assert.ok(oldLordText.includes('12.5%'));assert.ok(!oldLordText.includes('처치 전 0%'));
 // V143-E: material drop conditions must not be confused with their other acquisition paths.
 for(const [id,expected] of [['CalamityMod/EnergyCore',['강화된 적','100%','증폭기']],['CalamityMod/CorrodedFossil',['수중의 무법자','33.33333%']],['CalamityMod/ScoriaOre',['골렘','채광 경로와 별개','10–26','3–9']],['CalamityMod/ExodiumCluster',['달의 군주','8–12','11–16']],['CalamityMod/StarblightSoot',['자폭 전에','클래식','전문가 이상','아우레우스 선행 처치 불필요']]]){
 await page.evaluate(id=>openRef('items',id),id);
 const cards=page.locator('[data-drop-hero="'+id+'"]'),body=(await cards.allTextContents()).join(' ');
 assert.ok(await cards.count()>0,id);for(const e of expected)assert.ok(body.includes(e),id+' '+e);
 }
 // V143-F: abyss gates, lunar-event exclusion, and extra vs base loot.
 for(const [id,expected] of [['CalamityMod/Lumenyl',['레비아탄과 아나히타','6–8','8–11','10–14']],['Terraria/items/1508',['플랜테라','8–12','3–5']],['CalamityMod/Voidstone',['30–40개','채광과 별개']],['CalamityMod/AbyssShellFossil',['2%','화석']],['CalamityMod/EidolonTablet',['달의 이벤트 진행 중 0%','25%','골렘 선행 처치 불필요']],['CalamityMod/GrandScale',['기본 1개 100%','추가 1개 33.33%','플랜테라']]]){
 await page.evaluate(id=>openRef('items',id),id);const cards=page.locator('[data-drop-hero="'+id+'"]'),body=(await cards.allTextContents()).join(' ');
 assert.ok(await cards.count()>0,id);for(const e of expected)assert.ok(body.includes(e),id+' '+e);
 }
 await page.evaluate(()=>openRef('npcs','CalamityMod/Eidolist'));
 assert.ok((await page.locator('[data-reviewed-drop="CalamityMod/EidolonTablet"]').first().innerText()).includes('달의 이벤트'));
 // V143-G: encounter-wide rewards and container route.
 for(const [id,expected] of [['CalamityMod/AresExoskeleton',['아레스','마지막에 처치한 이력','전문가 이상 보물 상자','100%']],['CalamityMod/AresTrophy',['이번 엑소 메카','이전 전투의 해금 이력이 유지되지 않음']],['CalamityMod/LeviathanBag',['모두 처치','전문가 이상']],['CalamityMod/MeldBlob',['분열 이후','16–24','20–32']]]){
 await page.evaluate(id=>openRef('items',id),id);const cards=page.locator('[data-drop-hero="'+id+'"]'),body=(await cards.allTextContents()).join(' ');assert.ok(await cards.count()>0,id);for(const e of expected)assert.ok(body.includes(e),id+' '+e);
 }
 await page.evaluate(()=>openRef('items','CalamityMod/DraedonBag'));const bagRow=page.locator('[data-reviewed-drop="CalamityMod/AresExoskeleton"]');assert.ok(await bagRow.first().isVisible());assert.ok((await bagRow.first().innerText()).includes('아레스'));
 // V143-H: the same gate in both catalog directions, with raw branch rates hidden and never summed.
 await page.evaluate(()=>openRef('items','Terraria/items/1105'));
 const crateHero=page.locator('[data-crate-hero="Terraria/items/1105"]');assert.ok(await crateHero.isVisible());const crateText=await crateHero.innerText();assert.ok(crateText.includes('기계 보스 1종'));assert.ok(crateText.includes('설정'));assert.ok(crateText.includes('미검증'));
 const crateItem=page.locator('[data-crate-gate="Terraria/items/1105"][data-crate-source="CalamityMod/AstralCrate"]');assert.equal(await crateItem.count(),1);assert.equal(await crateItem.getAttribute('data-min-mechs'),'1');
 await page.evaluate(()=>openRef('items','CalamityMod/AstralCrate'));
 for(const [id,min] of [['Terraria/items/1104','0'],['Terraria/items/1105','1'],['Terraria/items/1106','2']]){const box=page.locator('[data-crate-gate="'+id+'"][data-crate-source="CalamityMod/AstralCrate"]');assert.equal(await box.count(),1);assert.ok(await box.isVisible());assert.equal(await box.getAttribute('data-min-mechs'),min);const raw=box.locator('[data-crate-raw]');assert.equal(await raw.count(),1);assert.equal(await raw.getAttribute('open'),null);assert.ok((await raw.locator('summary').innerText()).includes('확률 합산 금지'));const compare=box.locator('[data-crate-reference]');assert.equal(await compare.getAttribute('data-crate-reference'),'2.2.2');assert.equal(await compare.getAttribute('open'),null);assert.ok((await compare.locator('summary').innerText()).includes('2.2.4 확률 미확정'));}

 // Batch-specific smoke: restore desktop after the earlier mobile assertions.
 await page.setViewportSize({width:1440,height:900});
 const navTo=async(p,v)=>{if(await p.evaluate(()=>matchMedia('(max-width:1000px)').matches))await p.locator('#openMobileSide').click();await p.locator('#sidebar [data-view="'+v+'"]').click();await p.locator('#view-'+v).waitFor({state:'visible'});await p.waitForFunction(v=>history.state?.calamityNavigationV461?.s?.view===v,v);};
 // Real catalog and browser, not a mock DOM.
 const checks=[];
 const run=async(id,fn)=>{try{const detail=await fn();checks.push({id,state:'pass',detail});}catch(e){checks.push({id,state:'fail',error:String(e)});}};
 await run('GUIDE-03',async()=>{const result=await page.evaluate(()=>window.guideIntegrityV107());assert.equal(result.ok,true,JSON.stringify(result.issues));return {chapters:result.chapters,steps:result.steps,refs:result.refs}});
 await run('COMBAT-07',async()=>{const result=await page.evaluate(()=>{const api=window.bossCombatV128,L=window.bossEarlyV131,ids=Object.keys({...L.records,...L.hardRecords});return {count:api.count(),ids:ids.filter(id=>api.has(id))}});assert.equal(result.count,45);assert.equal(result.ids.length,45);for(const [world,difficulty,expected] of [['classic','death','normal'],['expert','death','normal'],['master','revengeance','normal'],['expert','revengeance','revengeance'],['master','death','death']]){const actual=await page.evaluate(({world,difficulty})=>{const api=window.bossCombatV128;api.restore({...api.snapshot(),world,difficulty});return api.snapshot().difficulty},{world,difficulty});assert.equal(actual,expected)};await page.evaluate(()=>window.bossCombatV128.open('CalamityMod/DesertScourgeHead',false));assert.equal(await page.locator('[data-boss-practice="CalamityMod/DesertScourgeHead"]').count(),1);await page.evaluate(()=>window.bossCombatV128.open('CalamityMod/PrimordialWyrmHead',false));assert.equal(await page.locator('[data-boss-practice="CalamityMod/PrimordialWyrmHead"]').count(),1);return {bosses:45,difficultyPairChecks:5}});
 await run('SHOPS-08',async()=>{await navTo(page,'shops');const view=page.locator('#view-shops');assert.ok(await view.isVisible());const cards=view.locator('[data-shop-npc]');assert.equal(await cards.count(),19);const input=view.getByRole('searchbox');await input.fill('M1 Garand');assert.equal(await view.locator('[data-shop-npc]').count(),1);await input.fill('');return {npcSections:await cards.count(),scope:'documentary reference, not shop-price certification'}});
 await run('MODS-09',async()=>{await navTo(page,'mods');const view=page.locator('#view-mods');assert.ok(await view.isVisible());assert.equal(await view.locator('[data-recommended-mod]').count(),7);return {cards:7}});
 await run('UI-10',async()=>{await page.goBack();await page.locator('#view-shops').waitFor({state:'visible'});await page.goForward();await page.locator('#view-mods').waitFor({state:'visible'});const mobile=await browser.newPage({viewport:{width:390,height:844}});try{await mobile.goto('http://127.0.0.1:8765/preview/',{waitUntil:'domcontentloaded'});await mobile.locator('#loadNotice').waitFor({state:'detached',timeout:120000});for(const view of ['shops','mods']){await navTo(mobile,view);assert.ok(await mobile.locator('#view-'+view).isVisible());const sizes=await mobile.evaluate(()=>({w:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth}));assert.ok(sizes.sw<=sizes.w+2,JSON.stringify(sizes))}await mobile.goBack();await mobile.locator('#view-shops').waitFor({state:'visible'});await mobile.goForward();await mobile.locator('#view-mods').waitFor({state:'visible'});}finally{await mobile.close()}return {history:true,mobile:true}});
 console.log(JSON.stringify({batchBrowser:checks}));
 assert.ok(checks.every(x=>x.state==='pass'),JSON.stringify(checks.filter(x=>x.state!=='pass')));

 assert.equal(errors.length,0,errors.join('\n'));
 console.log(JSON.stringify({browser:'chromium',checks:'preview load, real boss detail, optional condition assumption, migration of old false flags, no condition controls, sidebar round trip, list snapshot restore, real boss gate, mobile',errors}));
}finally{await browser.close();}
