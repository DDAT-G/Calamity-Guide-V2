import assert from 'node:assert/strict';
import {indexEvidence} from './index-evidence.mjs';
// Synthetic fixture: tests schema and isolation, never evidence about real gameplay.
const item='CalamityMod/StarbusterCore',npc='CalamityMod/StellarCulex',lambda='CalamityMod.DropHelper+LambdaDropRuleCondition';
const D={schema:2,calamityVersion:'2.2.4',calamityModule:'fixture',tmlAssembly:'fixture',tmlInformationalVersion:'fixture',loadedMods:[{name:'CalamityMod',version:'2.2.4'}],errors:[],graphWarnings:[],itemIds:[{type:9000,key:item}],sources:[{kind:'npc',key:npc,roots:[0]},{kind:'npc',key:'Other',roots:[4]}],nodes:[
 {id:0,kind:'rule',type:'LeadingConditionRule',fields:{condition:{node:1}},chains:[{node:2}]},
 {id:1,kind:'condition',type:lambda,fields:{delegate:{node:5}}},
 {id:2,kind:'chain',type:'OnSuccess',next:{node:3}},
 {id:3,kind:'rule',type:'CommonDrop',fields:{'CommonDrop::itemId':9000},chains:[]},
 {id:4,kind:'rule',type:'OtherRule',fields:{'OtherRule::chanceDenominator':9000}},
 {id:5,kind:'delegate',type:'Func',methods:[{ilHex:'2A'}]}
]};
const catalog={version:'2.2.4',items:{[item]:{loot:[{kind:'npc',source:npc,rate:.1,conditions:[lambda]},{kind:'npc',source:'Other',rate:.1,conditions:[lambda]}]}}};
let result=indexEvidence(D,catalog);assert.equal(result.summary.candidateRows,1);assert.equal(result.summary.unmatchedRows,1);assert.equal(result.summary.verifiedPredicates,0);assert.deepEqual(result.candidates[0].leafNodes,[3]);assert.deepEqual(result.candidates[0].sourceConditionNodes,[1]);
assert.throws(()=>indexEvidence({...D,calamityVersion:'2.2.2'},catalog),/version mismatch/);
assert.throws(()=>indexEvidence({...D,nodes:D.nodes.slice(0,-1)},catalog),/dangling node/);
assert.equal(indexEvidence({...D,loadedMods:[...D.loadedMods,{name:'Unreviewed',version:'1'}]},catalog).summary.blockers.length,1);
assert.equal(indexEvidence({...D,graphWarnings:['truncated']},catalog).summary.blockers.length,1);
assert.equal(indexEvidence({...D,nodes:D.nodes.map(n=>n.id===3?{...n,chains:[{node:2}]}:n)},catalog).summary.candidateRows,1);
console.log('Synthetic fixture passed: version, source isolation, exact item field, missing edge, extra mod, warning, cycle, no verification promotion.');
