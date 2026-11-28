/* V133-A: catalog-derived accessory knowledge graph. Recipe evidence is not availability or effect evidence. */
(function(root){
"use strict";
const JOBS=["melee","ranged","magic","summon","rogue"];
const ROLES=["offense","survival","speed","vertical","flight","dash","mana","summon","utility"];
const STYLES=["balanced","attack","defense","mobility"];
const list=x=>Array.isArray(x)?x:[];
const sorted=x=>[...new Set(x)].sort();
const clone=x=>JSON.parse(JSON.stringify(x));
function build(D,legacy){
 if(!D||D.version!=="2.2.4"||!D.items||!D.recipes||!D.groups||!D.stationsV41?.tiles)throw Error("Unsupported accessory catalog");
 const items=D.items, ids=Object.keys(items).filter(id=>list(items[id].categories).includes("accessory")).sort();
 const accessoryIds=new Set(ids), nodes=Object.create(null), reverse=Object.create(null), issues=[];
 const legacyMeta=legacy?.accessoryMeta||{}, legacyProofs=legacy?.proofs||{};
 function issue(code,id,detail){issues.push({code,id,detail})}
 function getNode(id){
  if(nodes[id])return nodes[id];
  const x=items[id];if(!x)return null;
  const isAccessory=accessoryIds.has(id),m=legacyMeta[id],p=legacyProofs[id];
  const n=nodes[id]={id,name:x.ko||x.en||id,english:x.en||null,owner:x.owner||null,isAccessory,
   recipes:[],drops:list(x.loot).map(clone),catalogSources:list(x.wiki).map(clone),catalogFlags:list(x.flags),
   acquisition:{status:p?"legacy-route":"unreviewed",route:p?clone(p):null,reviewedRules:null},
   effects:{status:m?"legacy-role-only":"unreviewed",roles:m?[m.role]:[],jobs:m?list(m.jobs):[],summary:m?.reason||null,values:null},
   compatibility:{status:m?"legacy-family-only":"unreviewed",family:m?.family||null,conflicts:null,stacking:null},
   farming:{status:m?"legacy-tier-only":"unreviewed",tier:m?.tier||null,cost:null},
   recommendation:{status:m&&p?"legacy-candidate":"hold",reason:m&&p?"Existing reviewed candidate rules; no new recommendation authority.":"Effect and acquisition review required."}};
  for(const rid of list(x.recipes)){
   const r=D.recipes[rid];if(!r){issue("missing-recipe",id,rid);continue}
   const groups=list(r.groups).map(g=>({id:g,members:list(D.groups[g]?.members),keys:list(D.groups[g]?.keys)}));
   for(const g of groups)if(!D.groups[g.id]||!g.members.length)issue("missing-group",id,g.id);
   const ingredients=list(r.ingredients).map(i=>{
    if(!items[i.id])issue("missing-ingredient",id,{rid,item:i.id});
    if(!Number.isInteger(i.stack)||i.stack<1)issue("invalid-ingredient-stack",id,{rid,item:i.id});
    return {id:i.id,quantity:i.stack,groupMatches:groups.filter(g=>g.members.includes(i.id)).map(g=>g.id)};
   });
   for(const t of list(r.tiles))if(!D.stationsV41.tiles[t])issue("missing-station",id,{rid,t});
   if(!Number.isInteger(r.stack)||r.stack<1)issue("invalid-output-stack",id,rid);
   n.recipes.push({id:rid,output:r.stack,ingredients,groups,stations:list(r.tiles),conditions:list(r.conditions),status:"catalog-recorded"});
  }
  return n;
 }
 // Traverse the whole material closure, including recipe-group members.
 const queue=ids.slice(),visited=new Set();
 for(let pos=0;pos<queue.length;pos++){
  const id=queue[pos];if(visited.has(id))continue;visited.add(id);
  const n=getNode(id);if(!n)continue;
  for(const r of n.recipes)for(const i of r.ingredients){
   const add=(material,kind,group=null)=>{
    if(!items[material]){issue("missing-group-member",id,{recipe:r.id,material,group});return}
    (reverse[material]??=[]).push({result:id,recipe:r.id,quantity:i.quantity,kind,group});
    if(!visited.has(material))queue.push(material);
   };
   add(i.id,"exact");
   // Group association is derived from matching the recorded ingredient; not proof of a legal craft.
   for(const g of r.groups.filter(g=>i.groupMatches.includes(g.id)))for(const m of g.members)if(m!==i.id)add(m,"group-candidate",g.id);
  }
 }
 const accessories=ids.map(id=>nodes[id]);
 function upstream(id,{groups=false,maxNodes=10000}={}){
  const seen=new Set(),active=new Set(),cycles=new Set(),pending=[{id,exit:false}];let truncated=false;
  while(pending.length){
   const entry=pending.pop(),k=entry.id;
   if(entry.exit){active.delete(k);continue}
   if(active.has(k)){cycles.add(k);continue}
   if(seen.has(k)||!nodes[k])continue;
   if(seen.size>=maxNodes){truncated=true;break}
   seen.add(k);active.add(k);pending.push({id:k,exit:true});
   const next=new Set();
   for(const r of nodes[k].recipes)for(const i of r.ingredients){
    next.add(i.id);if(groups)for(const g of r.groups.filter(g=>i.groupMatches.includes(g.id)))for(const m of g.members)next.add(m);
   }
   for(const v of [...next].reverse())pending.push({id:v,exit:false});
  }
  seen.delete(id);return {ids:[...seen].sort(),cycles:[...cycles].sort(),truncated};
 }
 function search({job=null,role=null,status=null,query=""}={}){
  if(job&&!JOBS.includes(job)||role&&!ROLES.includes(role))return [];
  const q=String(query).trim().toLowerCase();
  return accessories.filter(n=>(!job||n.effects.jobs.includes(job))&&(!role||n.effects.roles.includes(role))&&(!status||n.recommendation.status===status)&&(!q||[n.id,n.name,n.english].some(v=>String(v||"").toLowerCase().includes(q))));
 }
 const stats={accessories:ids.length,nodes:Object.keys(nodes).length,accessoryRecipes:accessories.reduce((s,n)=>s+n.recipes.length,0),recipes:Object.values(nodes).reduce((s,n)=>s+n.recipes.length,0),exactEdges:Object.values(reverse).flat().filter(e=>e.kind==="exact").length,groupCandidateEdges:Object.values(reverse).flat().filter(e=>e.kind==="group-candidate").length,legacyCandidates:accessories.filter(n=>n.recommendation.status==="legacy-candidate").length,held:accessories.filter(n=>n.recommendation.status==="hold").length,issues:issues.length};
 return {schema:1,version:D.version,nodes,accessories,reverse,issues,stats,upstream,search,styles:STYLES.slice()};
}
root.accessoryKnowledgeV133={build,JOBS,ROLES,STYLES};
})(typeof window==="undefined"?globalThis:window);
