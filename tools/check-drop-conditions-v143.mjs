import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const D=JSON.parse(fs.readFileSync('preview/catalog-data.json','utf8')),s={window:{},console};vm.createContext(s);
for(const path of ['drop-conditions-v142.js','boss-early-v131.js'])vm.runInContext(fs.readFileSync('preview/'+path,'utf8'),s,{filename:path});
const R=s.window.dropReviewV142,L=s.window.bossEarlyV131,lambda='CalamityMod.DropHelper+LambdaDropRuleCondition';
const core=fs.readFileSync('preview/catalog-core-v98.js','utf8');
const line=core.split('\n').find(l=>l.startsWith('const dropLabelsV37='));
const labels=vm.runInNewContext(line+'\ndropLabelsV37');
const counts={crateGateRows:0,crateGatePairs:0,partialGateRows:0,items:Object.keys(D.items).length,rows:0,conditionalRows:0,opaqueRows:0,reviewedRows:0,unresolvedRows:0,unknownConditionRows:0,explicitBossRows:0,linkedRecommendationRows:0},unknown=[],sources=new Map(),conditions=new Map(),items=new Set();
const cratePairs=new Map(),crateBySource=new Map();
for(const [id,x] of Object.entries(D.items))for(const r of x.loot||[]){
 counts.rows++;const c=r.conditions||[],opaque=c.includes(lambda),reviewed=R.lookup(id,r.source,r);
 if(c.length||r.simple!==true)counts.conditionalRows++;
 if(opaque)counts.opaqueRows++;
 if(reviewed&&!reviewed.partial)counts.reviewedRows++;if(reviewed?.partial)counts.partialGateRows++;
 const crate=r.kind==='item'&&R.crateEvidence(D,id,r.source,r);
 if(crate){assert.ok(!reviewed);const reverse=D.containerLootV40?.[r.source]?.rows;assert.ok(reverse?.some(z=>z.item===id&&z.rate===r.rate&&z.min===r.min&&z.max===r.max&&JSON.stringify(z.conditions||[])===JSON.stringify(r.conditions||[])),id+' crate reverse mismatch '+r.source);
 counts.crateGateRows++;const k=id+'|'+r.source;cratePairs.set(k,crate);crateBySource.set(r.source,(crateBySource.get(r.source)||0)+1);
 assert.equal(R.crateEvidence(D,id,'unknown',r),null);assert.equal(R.crateEvidence(D,id,r.source,{...r,conditions:[]}),null);assert.equal(R.crateEvidence({...D,version:'wrong'},id,r.source,r),null);
 }
 if(R.recommendationEvidence(id,r.source,r,L.proofs))counts.linkedRecommendationRows++;
 if(c.some(k=>/defeating|DownedAllMechBosses/i.test(k)&&labels[k]))counts.explicitBossRows++;
 if((!reviewed||reviewed.partial)&&R.unresolved(r,labels)){counts.unresolvedRows++;items.add(id);if(c.some(k=>!labels[k]||k===lambda))counts.unknownConditionRows++;
 const k=r.kind+'|'+r.source,source=sources.get(k)||{source:r.source,label:r.label,kind:r.kind,rows:0,items:new Set()};source.rows++;source.items.add(id);sources.set(k,source);
 unknown.push({id,ko:x.ko,en:x.en,categories:x.categories,source:r.source,kind:r.kind,rate:r.rate,min:r.min,max:r.max,conditions:c});
 for(const key of c){const group=conditions.get(key)||{condition:key,label:labels[key]||null,rows:0};group.rows++;conditions.set(key,group);}
 }
}
for(const e of R.entries){const rows=D.items[e.item]?.loot?.filter(r=>R.lookup(e.item,e.npc,r)===e)||[];assert.ok(rows.length,e.item+' item row missing');if(e.boss)assert.ok(D.npcs[e.boss],e.boss);for(const b of e.bosses||[])assert.ok(D.npcs[b],b);const reverse=D.npcs[e.npc]?D.npcLoot[e.npc]:D.containerLootV40?.[e.npc]?.rows;assert.ok(reverse?.some(r=>r.item===e.item&&R.lookup(e.item,e.npc,r)===e),e.item+' reverse row missing '+e.npc);assert.equal(R.lookup(e.item,'bad',rows[0]),null);assert.equal(R.lookup(e.item,e.npc,{...rows[0],rate:.99}),null);assert.equal(R.lookup(e.item,e.npc,{...rows[0],conditions:[]}),null);if(e.min!=null)assert.equal(R.lookup(e.item,e.npc,{...rows[0],min:e.min-1}),null);}
counts.crateGatePairs=cratePairs.size;assert.ok(counts.crateGateRows>0);assert.equal(crateBySource.size,R.crateSources.size);console.log(JSON.stringify({crateGateAudit:{rows:counts.crateGateRows,pairs:counts.crateGatePairs,sources:[...crateBySource],scope:'partial progression only; no rate assignment and no reduction of unresolved counts'}}));
const ranked=[...sources.values()].map(x=>({...x,items:[...x.items],uniqueItems:x.items.size})).sort((a,b)=>b.uniqueItems-a.uniqueItems),groups=[...conditions.values()].sort((a,b)=>b.rows-a.rows);
const opaquePriority=unknown.filter(x=>x.conditions.includes(lambda)&&x.categories?.some(c=>['weapon','armor','accessory','material'].includes(c)));
fs.mkdirSync('audit-v143',{recursive:true});fs.writeFileSync('audit-v143/drop-conditions.json',JSON.stringify({version:D.version,counts,unresolvedItems:items.size,sources:ranked,groups,unknown,opaquePriority,crateGatePairs:[...cratePairs.values()]},null,2));
console.log(JSON.stringify({counts,unresolvedItems:items.size,topSources:ranked.slice(0,15).map(({items,...x})=>x),topConditions:groups.slice(0,25),opaquePriority:opaquePriority.length,scope:'all item reverse loot rows, conditional/complex not synonymous with wrong; unresolved not verified'}));
for(const x of opaquePriority.slice(0,80))console.log(JSON.stringify({opaqueReview:x}));

const nextTargets=new Set(['CalamityMod/TitanArm','CalamityMod/StellarCannon','CalamityMod/StellarKnife','CalamityMod/GloriousEnd','CalamityMod/CausticCroakerStaff','CalamityMod/AshenStalactite','CalamityMod/BladecrestOathsword']);for(const x of unknown.filter(x=>nextTargets.has(x.id)))console.log(JSON.stringify({nextDropReview:x}));

const nextOrdinary=unknown.filter(x=>x.kind==='npc'&&x.conditions.includes(lambda)&&x.categories?.some(c=>['weapon','accessory','armor'].includes(c))&&!Object.keys({...L.records,...L.hardRecords}).includes(x.source));for(const x of nextOrdinary.slice(0,90))console.log(JSON.stringify({ordinaryDropReview:x}));

const encounterParts=new Set(['CalamityMod/Leviathan','CalamityMod/Apollo','CalamityMod/ThanatosHead','CalamityMod/AresBody','CalamityMod/Anahita','CalamityMod/AstrumDeusBody','CalamityMod/AstrumDeusTail']);
const nextOrdinaryAll=unknown.filter(x=>x.kind==='npc'&&x.conditions.includes(lambda)&&!Object.hasOwn({...L.records,...L.hardRecords},x.source)&&!encounterParts.has(x.source)&&!['Terraria/npcs/85','Terraria/npcs/629'].includes(x.source));
const groupsByNpc=new Map();for(const x of nextOrdinaryAll){if(!groupsByNpc.has(x.source))groupsByNpc.set(x.source,[]);groupsByNpc.get(x.source).push(x);}
for(const [npc,list] of [...groupsByNpc].sort((a,b)=>b[1].length-a[1].length).slice(0,50))console.log(JSON.stringify({ordinarySourceReview:{npc,name:D.npcs[npc]?.en,rows:list.slice(0,20),total:list.length}}));

const discrepancies=['CalamityMod/GrandScale','CalamityMod/EidolonTablet','CalamityMod/Voidstone','CalamityMod/Lumenyl','CalamityMod/AbyssShellFossil','Terraria/items/1508'];for(const x of unknown.filter(x=>discrepancies.includes(x.id)&&x.kind==='npc'&&x.conditions.includes(lambda)))console.log(JSON.stringify({remainingMaterialReview:x}));

const bossSources=new Set(Object.keys({...L.records,...L.hardRecords}));const encounterNames=new Set(['CalamityMod/Anahita','CalamityMod/Leviathan','CalamityMod/Apollo','CalamityMod/ThanatosHead','CalamityMod/AresBody','Terraria/npcs/126','Terraria/npcs/14','Terraria/npcs/15']);
const remainingBoss=unknown.filter(x=>x.conditions.includes(lambda)&&x.kind==='npc'&&(bossSources.has(x.source)||encounterNames.has(x.source)));
const byBoss=new Map();for(const x of remainingBoss){if(!byBoss.has(x.source))byBoss.set(x.source,[]);byBoss.get(x.source).push(x);}
for(const [npc,list] of [...byBoss].sort((a,b)=>b[1].length-a[1].length).slice(0,30))console.log(JSON.stringify({bossOpaqueReview:{npc,name:D.npcs[npc]?.en,total:list.length,rows:list.slice(0,20)}}));
const bagSources=new Map();for(const x of unknown.filter(x=>x.conditions.includes(lambda)&&x.kind==='item')){if(!bagSources.has(x.source))bagSources.set(x.source,[]);bagSources.get(x.source).push(x);}
for(const [source,list] of [...bagSources].sort((a,b)=>b[1].length-a[1].length).slice(0,20))console.log(JSON.stringify({containerOpaqueReview:{source,name:D.items[source]?.en,total:list.length,rows:list.slice(0,12)}}));

// Source reconstruction is an explicitly versioned comparison, not a reviewed-row increment.
let referenceMatched=0,referenceUnknown=0,referenceExcluded=0;const referencePairs=[];
for(const e of cratePairs.values()){const rows=D.items[e.item].loot.filter(r=>r.source===e.source&&R.crateEvidence(D,e.item,e.source,r));const ref=R.crateReference(D,e.item,e.source,rows);assert.ok(ref);assert.equal(ref.version,'2.2.2');assert.equal(ref.verifiedVersion,false);for(const st of ref.states){if(!st.eligible)referenceExcluded++;else if(st.matches){referenceMatched++;assert.ok(rows.some(r=>Math.abs(r.rate-st.referenceRate)<1e-7&&r.min===st.min&&r.max===st.max));}else referenceUnknown++;}referencePairs.push({item:e.item,source:e.source,...ref});}
fs.writeFileSync('audit-v143/crate-source-comparison.json',JSON.stringify({proof:R.crateSourceProof,referenceMatched,referenceUnknown,referenceExcluded,pairs:referencePairs},null,2));
console.log(JSON.stringify({crateSourceComparison:{referenceMatched,referenceUnknown,referenceExcluded,pairs:referencePairs.length,sourceVersion:'2.2.2',targetVersion:D.version,certifiedRates:0}}));
