import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',N='Terraria/npcs/',p=C+'Providence',pol=C+'Polterghast',rav=C+'RavagerBody',bosses=['StormWeaverHead','CeaselessVoid','Signus','Polterghast'].map(k=>C+k),I=s.window.accessoryKnowledgeV133.build(D,L);assert.equal(I.issues.length,0);let checks=0;
for(const boss of bosses){const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[p],[rav],[p,rav],r.allowed,r.allowed.filter(k=>k!==p)]){
 const has=id=>!!L.proof(D,boss,C+id,world,new Set(),new Set(cleared));
 for(const k of ['Lacerator','TheMutilator','ArterialAssault','BloodBoiler','SanguineFlare','Viscera','DragonbloodDisgorger','ClaretCannon']){assert.equal(has(k),cleared.includes(p),boss+' '+world+' '+k);checks++;}
 assert.equal(has('BloodflareCore'),cleared.includes(p)&&cleared.includes(rav),boss+' '+world+' core');checks++;
 for(const k of ['RuinousSoul','BloodflareHeadMelee','BloodflareHeadRanged','BloodflareHeadMagic','BloodflareHeadSummon','BloodflareHeadRogue','BloodflareBodyArmor','BloodflareCuisses','BansheeHook','TerrorBlade','DaemonsFlame','FatesReveal','GhastlyVisage','EtherealSubjugator','GhoulishGouger']){assert.equal(has(k),false,boss+' '+k);checks++;}
 assert.equal(has('Necroplasm'),true);assert.equal(has('NecroplasmicBeacon'),true);checks+=2;
 for(const job of L.jobs){assert.ok(r.weapons[job].standard.some(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared))));assert.ok(r.armor[job].some(x=>x.ids.every(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared)))));checks+=2;}
 }}
console.log(JSON.stringify({bosses:4,checks,errors:0}));
