import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const f of ['boss-early-v131.js','accessory-knowledge-v133.js','accessory-review-v133.js'])vm.runInContext(fs.readFileSync('preview/'+f,'utf8'),s,{filename:f});
const L=s.window.bossEarlyV131,C='CalamityMod/',N='Terraria/npcs/',boss=C+'DevourerofGodsHead',r=L.hardRecords[boss],p=C+'Polterghast',v=C+'Providence',o=C+'OldDuke',sig=C+'Signus',sent=[C+'StormWeaverHead',C+'CeaselessVoid',sig],I=s.window.accessoryKnowledgeV133.build(D,L),R=s.window.accessoryReviewV133.create(D,L,I);assert.equal(I.issues.length,0);assert.ok(D.npcs[boss]&&!r.allowed.includes(boss));let checks=0;
for(const world of L.worlds)for(const cleared of [[],[p],[v],[p,v],[o],[sig],sent,[N+'439',N+'517',N+'422',N+'507',N+'493'],r.allowed,r.allowed.filter(k=>k!==o)]){
 const set=new Set(cleared),has=id=>!!L.proof(D,boss,C+id,world,new Set(),set);
 for(const k of ['BansheeHook','DaemonsFlame','GhastlyVisage','FatesReveal','EtherealSubjugator','GhoulishGouger']){assert.equal(has(k),set.has(p),k);checks++;}
 for(const k of ['InsidiousImpaler','SepticSkewer','VitriolicViper','MutatedTruffle','TheOldReaper']){assert.equal(has(k),set.has(o),k);checks++;}
 assert.equal(has('BloodflareHeadMelee'),set.has(p)&&set.has(v));assert.equal(has('SpectralVeil'),set.has(sig)&&world!=='classic');assert.equal(has('Affliction'),set.has(p)&&world!=='classic');assert.equal(has('CosmicWorm'),sent.every(k=>set.has(k))||[N+'439',N+'517',N+'422',N+'507',N+'493'].every(k=>set.has(k)));checks+=4;
 for(const j of L.jobs){assert.ok(r.weapons[j].standard.some(k=>L.proof(D,boss,k,world,new Set(),set)));assert.ok(r.armor[j].some(x=>x.ids.every(k=>L.proof(D,boss,k,world,new Set(),set))));checks+=2;}
}
console.log(JSON.stringify({bosses:1,checks,errors:0}));
