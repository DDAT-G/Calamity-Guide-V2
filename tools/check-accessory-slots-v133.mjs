import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const s={window:{}};vm.createContext(s);vm.runInContext(fs.readFileSync('preview/boss-early-v131.js','utf8'),s);const L=s.window.bossEarlyV131;
const expected={"classic":{"pre":[5,5,5,5],"hard":[5,5,5,5],"postMoon":[5,5,6,6]},"expert":{"pre":[5,5,5,5],"hard":[5,6,5,6],"postMoon":[5,6,6,7]},"master":{"pre":[6,6,6,6],"hard":[6,7,6,7],"postMoon":[6,7,7,7]}};
let checks=0;
for(const w of L.worlds)for(const stage of ['pre','hard','postMoon']){const variants=[{}, {heart:true},{onion:true},{heart:true,onion:true}];for(let i=0;i<4;i++){assert.equal(L.slotRules(w,stage,variants[i]).count,expected[w][stage][i]);checks++;}const opts=L.slotOptions(w,stage);assert.equal(new Set(opts.map(x=>x.value)).size,opts.length);assert.equal(Math.min(...opts.map(x=>x.count)),expected[w][stage][0]);assert.equal(Math.max(...opts.map(x=>x.count)),Math.max(...expected[w][stage]));checks+=3;for(const opt of opts){assert.equal(L.slotRules(w,stage,opt).count,opt.count);checks++;}}
for(const [boss,r] of Object.entries({...L.records,...L.hardRecords}))for(const w of L.worlds){const a=L.accessoryBounds(boss,w),q=L.slotRules(w,r.postMoon?'postMoon':r.hardmode?'hard':'pre');assert.ok(a[0]===q.base&&a[1]===q.max);checks++;}
assert.equal(L.slotRules('invalid','hard'),null);assert.equal(L.slotRules('expert','invalid'),null);checks+=2;console.log(JSON.stringify({checks,errors:0}));
