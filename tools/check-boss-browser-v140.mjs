import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/preview/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!window.bossCombatV128&&!!window.accessoryReviewIndexV133,{},{timeout:120000});
 const boss='CalamityMod/SupremeCalamitas',exo='CalamityMod/AresBody';
 await page.evaluate(({boss,exo})=>{const api=window.bossCombatV128,L=window.bossEarlyV131;const flags=Object.fromEntries(Object.keys(window.accessoryReviewIndexV133.flags).map(k=>[k,true]));api.restore({...api.snapshot(),id:boss,world:'expert',job:'magic',profile:'farm',earlyCleared:L.hardRecords[boss].allowed,accessoryConditionsV133:{flags,evil:'corruption',style:'balanced',effort:'normal'}});api.open(boss,false);},{boss,exo});
 const panel=page.getByText('내 월드의 추가 획득 조건',{exact:true});
 await panel.waitFor({state:'visible'});
 const gear=page.locator('#view-bosscombat .bc-gear-grid');
 assert.ok(await gear.count());
 const condition=page.getByRole('combobox',{name:'일반 시드 사용 (Remix·Zenith 제외)',exact:true});
 await panel.click();await condition.selectOption('no');
 const after=await page.evaluate(()=>window.bossCombatV128.snapshot());
 assert.equal(after.accessoryConditionsV133.flags.normalSeed,false);
 const visibleText=await gear.innerText();
 assert.ok(!visibleText.includes('일반 시드 · 스켈레트론 이후 던전 잠긴 황금 상자'));
 // Navigate via actual sidebar and reopen: selected progression and profile must survive.
 await page.locator('[data-view="bosscombat"]').click();
 const list=await page.evaluate(()=>window.bossCombatV128.snapshot());
 assert.equal(list.id,null);assert.ok(list.earlyCleared.includes(exo));assert.equal(list.profile,'farm');
 await page.evaluate(()=>{const api=window.bossCombatV128;api.restore(api.snapshot());});
 const restored=await page.evaluate(()=>window.bossCombatV128.snapshot());
 assert.ok(restored.earlyCleared.includes(exo));assert.equal(restored.accessoryConditionsV133.flags.normalSeed,false);
 await page.evaluate(boss=>window.bossCombatV128.open(boss,false),boss);
 assert.equal(await page.evaluate(()=>window.bossCombatV128.snapshot().profile),'farm');
 assert.equal(errors.length,0,errors.join('\n'));
 console.log(JSON.stringify({browser:'chromium',checks:'preview load, real boss detail, condition control, sidebar round trip, list snapshot restore',errors}));
}finally{await browser.close();}
