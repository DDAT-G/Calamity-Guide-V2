import fs from 'node:fs';
import assert from 'node:assert/strict';
const path=process.argv[2];if(!path)throw Error('Usage: node tools/runtime-loot-probe/check-export.mjs loot-probe.json');
const D=JSON.parse(fs.readFileSync(path,'utf8'));
assert.equal(D.schema,1);assert.equal(D.calamityVersion,'2.2.4','target game version mismatch');
assert.ok(D.calamityModule&&D.tmlAssembly);assert.ok(Array.isArray(D.loadedMods));assert.ok(D.loadedMods.some(m=>m.name==='CalamityMod'&&m.version==='2.2.4'));
assert.ok(Array.isArray(D.nodes)&&D.nodes.length);assert.ok(Array.isArray(D.sources)&&D.sources.length);assert.ok(Array.isArray(D.itemIds));
const nodes=new Map(D.nodes.map(n=>[n.id,n]));assert.equal(nodes.size,D.nodes.length);
function walk(v,seen,found){if(!v||typeof v!=='object')return;if(Object.hasOwn(v,'node')){assert.ok(nodes.has(v.node),'dangling node '+v.node);visit(v.node,seen,found);return}for(const x of Object.values(v))walk(x,seen,found)}
function visit(id,seen,found){assert.ok(nodes.has(id),'missing root');if(seen.has(id))return;seen.add(id);const n=nodes.get(id);if(n.kind==='condition')found.push(n);walk(n.fields,seen,found);}
const output=[];for(const src of D.sources){assert.ok(['npc','item','global'].includes(src.kind));assert.ok(Array.isArray(src.roots));const seen=new Set(),conditions=[];for(const id of src.roots)visit(id,seen,conditions);
const opaque=conditions.filter(n=>n.type?.includes('LambdaDropRuleCondition'));if(opaque.length)output.push({key:src.key,kind:src.kind,roots:src.roots,opaque:opaque.map(n=>({id:n.id,type:n.type,fields:n.fields}))});}
const delegates=D.nodes.filter(n=>n.kind==='delegate');const methods=delegates.flatMap(n=>n.methods||[]);
const summary={version:D.calamityVersion,sources:D.sources.length,nodes:D.nodes.length,opaqueSources:output.length,delegateMethods:methods.length,methodsWithIL:methods.filter(m=>m.ilHex).length,errors:D.errors||[],warnings:D.graphWarnings||[],loadedMods:D.loadedMods,verifiedPredicates:0};
console.log(JSON.stringify(summary,null,2));fs.writeFileSync(path+'.index.json',JSON.stringify({summary,opaqueSources:output},null,2));
assert.equal(summary.errors.length,0,'export contains source errors; inspect index');
