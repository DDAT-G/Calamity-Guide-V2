import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',p=C+'Polterghast',prov=C+'Providence',o=C+'OldDuke',I=s.window.accessoryKnowledgeV133.build(D,L);assert.equal(I.issues.length,0);let checks=0;
const drops=['TerrorBlade','BansheeHook','DaemonsFlame','FatesReveal','GhastlyVisage','EtherealSubjugator','GhoulishGouger','CalamarisLament','DeepSeaDumbbell','Valediction','ReaperTooth','RuinousSoul'];
const armor=['BloodflareHeadMelee','BloodflareHeadRanged','BloodflareHeadMagic','BloodflareHeadSummon','BloodflareHeadRogue','BloodflareBodyArmor','BloodflareCuisses'];
for(const boss of [p,o]){const r=L.hardRecords[boss];assert.ok(D.npcs[boss]);assert.ok(!r.allowed.includes(boss));
 for(const world of L.worlds)for(const cleared of [[],[p],[prov],[p,prov],r.allowed,r.allowed.filter(k=>k!==p)]){
 const has=id=>!!L.proof(D,boss,C+id,world,new Set(),new Set(cleared)),post=boss===o&&cleared.includes(p);
 for(const k of drops){assert.equal(has(k),post,boss+' '+world+' '+k);checks++;}
 for(const k of armor){assert.equal(has(k),post&&cleared.includes(prov),boss+' '+world+' '+k);checks++;}
 assert.equal(has('Affliction'),post&&world!=='classic');checks++;
 for(const k of ['CadaverousCarrion','FetidEmesis','InsidiousImpaler','MutatedTruffle','SepticSkewer','TheOldReaper','ToxicantTwister','VitriolicViper']){assert.equal(has(k),false);checks++;}
 for(const j of L.jobs){assert.ok(r.weapons[j].standard.some(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared))));assert.ok(r.armor[j].some(x=>x.ids.every(k=>L.proof(D,boss,k,world,new Set(),new Set(cleared)))));checks+=2;}
 }}
console.log(JSON.stringify({bosses:2,checks,errors:0}));
