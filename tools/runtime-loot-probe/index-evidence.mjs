import assert from 'node:assert/strict';
const lambda='CalamityMod.DropHelper+LambdaDropRuleCondition';
const allowedMods=new Set(['ModLoader','Terraria','CalamityMod','CalamityModMusic','CalamityLootProbe']);
export function indexEvidence(D,catalog){
 assert.equal(D.schema,2,'probe schema mismatch; rebuild current probe');
 assert.equal(D.calamityVersion,'2.2.4','target game version mismatch');
 assert.ok(D.calamityModule&&D.tmlAssembly&&D.tmlInformationalVersion,'version provenance missing');
 assert.ok(Array.isArray(D.loadedMods)&&D.loadedMods.some(m=>m.name==='CalamityMod'&&m.version==='2.2.4'));
 assert.ok(Array.isArray(D.errors)&&Array.isArray(D.graphWarnings));
 assert.ok(Array.isArray(D.nodes)&&D.nodes.length&&Array.isArray(D.sources)&&D.sources.length&&Array.isArray(D.itemIds));
 const nodes=new Map(D.nodes.map(n=>[n.id,n]));assert.equal(nodes.size,D.nodes.length,'duplicate node');
 const ids=new Map(D.itemIds.map(n=>[n.type,n.key]));assert.equal(ids.size,D.itemIds.length,'duplicate item numeric ID');
 const sourceMap=new Map(D.sources.map(s=>[s.kind+'|'+s.key,s]));assert.equal(sourceMap.size,D.sources.length,'duplicate source');
 const extraMods=D.loadedMods.filter(m=>!allowedMods.has(m.name));
 const blockers=[...D.errors.map(e=>'source error: '+e.key),...D.graphWarnings.map(w=>'graph warning: '+w),...extraMods.map(m=>'unreviewed mod: '+m.name)];
 const edges=new Map();
 function refs(v,found){if(!v||typeof v!=='object')return;if(Object.hasOwn(v,'node')){assert.ok(nodes.has(v.node),'dangling node '+v.node);found.add(v.node);return}for(const x of Object.values(v))refs(x,found)}
 for(const n of D.nodes){assert.ok(Number.isInteger(n.id)&&['rule','chain','condition','delegate'].includes(n.kind));const found=new Set();refs(n.fields,found);refs(n.chains,found);refs(n.next,found);edges.set(n.id,[...found]);}
 for(const src of D.sources){assert.ok(['npc','item','global'].includes(src.kind)&&Array.isArray(src.roots));for(const id of src.roots)assert.ok(nodes.get(id)?.kind==='rule','invalid root '+id);}
 // Only known item-ID field names on registered rule objects. No guessing from arbitrary integers.
 const leafIds=new Map();
 for(const n of D.nodes){if(n.kind!=='rule')continue;const found=new Set();for(const [k,v] of Object.entries(n.fields||{})){const field=k.split('::').at(-1);if(field==='itemId'&&Number.isInteger(v)&&ids.has(v))found.add(ids.get(v));if(field==='dropIds'&&Array.isArray(v))for(const id of v)if(Number.isInteger(id)&&ids.has(id))found.add(ids.get(id));}if(found.size)leafIds.set(n.id,[...found]);}
 // Reachability is evidence only: parents/failed branches/conditions may have different semantics.
 const bySource=new Map(),sourceSummaries=[];
 for(const src of D.sources){const seen=new Set(),stack=[...src.roots],leaves=new Map(),conditions=[];while(stack.length){const id=stack.pop();if(seen.has(id))continue;seen.add(id);const n=nodes.get(id);for(const item of leafIds.get(id)||[]){if(!leaves.has(item))leaves.set(item,[]);leaves.get(item).push(id)}if(n.kind==='condition'&&n.type?.includes('LambdaDropRuleCondition'))conditions.push(id);stack.push(...edges.get(id));}
 const k=src.kind+'|'+src.key;bySource.set(k,{leaves,conditions});if(conditions.length)sourceSummaries.push({kind:src.kind,key:src.key,conditionNodes:conditions,reachableItems:leaves.size});}
 const candidates=[],unmatched=[];if(catalog){assert.equal(catalog.version,'2.2.4');for(const [item,x] of Object.entries(catalog.items))for(const [rowIndex,r] of (x.loot||[]).entries()){if(!(r.conditions||[]).some(c=>c.startsWith(lambda)))continue;const k=r.kind+'|'+(r.kind==='global'?'global':r.source),src=bySource.get(k),leafNodes=src?.leaves.get(item)||[];const row={item,source:r.source,kind:r.kind,rowIndex,rate:r.rate,min:r.min,max:r.max,conditions:r.conditions};if(leafNodes.length&&src.conditions.length)candidates.push({...row,leafNodes,sourceConditionNodes:src.conditions,status:'source-level candidate only; rule path and predicate polarity not established'});else unmatched.push({...row,reason:!src?'source missing':!leafNodes.length?'known item-ID field not found':'opaque condition missing'});}}
 const methods=D.nodes.filter(n=>n.kind==='delegate').flatMap(n=>n.methods||[]);
 const summary={version:D.calamityVersion,sources:D.sources.length,nodes:D.nodes.length,opaqueSources:sourceSummaries.length,methodsWithIL:methods.filter(m=>m.ilHex).length,candidateRows:candidates.length,unmatchedRows:unmatched.length,blockers,verifiedPredicates:0,fixtureOrLive:'not established by JSON structure alone'};
 return {summary,sourceSummaries,candidates,unmatched};
}
