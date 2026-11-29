import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/preview/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!window.bossCombatV128&&!!window.accessoryReviewIndexV133,{},{timeout:120000});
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
 assert.equal(errors.length,0,errors.join('\n'));
 console.log(JSON.stringify({browser:'chromium',checks:'preview load, real boss detail, optional condition assumption, migration of old false flags, no condition controls, sidebar round trip, list snapshot restore, real boss gate, mobile',errors}));
}finally{await browser.close();}
