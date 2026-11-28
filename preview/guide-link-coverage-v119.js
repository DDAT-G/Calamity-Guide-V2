/* V116: full active-guide candidate coverage using the catalog loaded in the browser. */
window.guideLinkCoverageV117=function(){
 const mini=window.guideMiniV64,base=window.guideLinkAuditV92();
 const material={rows:0,exactLinked:0,partialLinked:0,unlinked:[]},npcCandidates=new Map();
 const fold=s=>String(s).replace(/[‘’ʼ]/g,"'").replace(/[‐‑]/g,'-').toLowerCase();
 const index=new Map();
 for(const [id,x] of Object.entries(D.npcs||{})){
  for(const a of new Set([x.ko,x.en].filter(v=>typeof v==='string'&&v.trim().length>=2))){
   const k=fold(a.trim());if(!index.has(k))index.set(k,new Set());index.get(k).add(id);
  }
 }
 const buckets=new Map();
 for(const [k,ids] of index)if(ids.size===1){const c=k[0];if(!buckets.has(c))buckets.set(c,[]);buckets.get(c).push({k,id:[...ids][0]})}
 for(const a of buckets.values())a.sort((a,b)=>b.k.length-a.k.length);
 const word=c=>!!c&&/[\p{L}\p{N}_]/u.test(c);
 const tailOK=s=>!word(s[0])||/^(?:을|를|이|가|은|는|의|에게|에서|와|과|도|만|이나|라는|이라는)(?![가-힣])/u.test(s);
 let fields=0;const reviewed=new Map();
 function scan(value,refs,loc){
  if(typeof value!=='string'||!value.trim())return;fields++;
  const s=fold(value),hits=mini.auditNames(value,refs);
  for(const h of mini.auditReviewed(value,refs,hits)){
   const key=h.t+'|'+h.text;let g=reviewed.get(key);if(!g){g={label:h.text,t:h.t,expected:h.expected,registered:h.registered,occurrences:0,linked:0,unlinked:[]};reviewed.set(key,g)}
   g.occurrences++;if(h.linked)g.linked++;else if(g.unlinked.length<4)g.unlinked.push({loc,value});
  }
  for(let i=0;i<s.length;i++){
   if(word(s[i-1]))continue;
   const hit=(buckets.get(s[i])||[]).find(v=>s.startsWith(v.k,i)&&tailOK(s.slice(i+v.k.length)));
   if(!hit)continue;if(hit.k==='dog'&&value.slice(i,i+hit.k.length)==='DoG'&&hits.some(h=>h.start===i&&h.entries.some(e=>e.id==='CalamityMod/DevourerofGodsHead'))){i+=hit.k.length-1;continue;}const end=i+hit.k.length,after=value.slice(end,end+30),before=value.slice(Math.max(0,i-25),i);
   if((/^(?:(?:을|를|이|가|은|는|의)\s*|\s*)(?:처치|격파|사냥|드롭|소환|출현|등장|깃털|보상)/.test(after)||/(?:처치|사냥|소환)\s*[:：]?\s*$/.test(before))&&!hits.some(h=>h.entries.some(e=>e.t==='npcs'&&e.id===hit.id))){
    const key=hit.id+'|'+hit.k;let group=npcCandidates.get(key);if(!group){group={label:value.slice(i,end),id:hit.id,count:0,examples:[]};npcCandidates.set(key,group)}group.count++;if(group.examples.length<3)group.examples.push({loc,value});
   }
   i=end-1;
  }
 }
 for(const [mode,chapters] of Object.entries(walkthroughModesV52))for(const [ch,chapter] of chapters.entries()){
  const base=mode+'/'+ch;scan(chapter.goal,[],base+'/goal');for(const t of chapter.done)scan(t,[],base+'/done');
  for(const [i,section] of chapter.sections.entries()){
   const loc=base+'/'+i,refs=section.refs||[];scan(section.title,refs,loc+'/title');
   for(const [j,line] of section.lines.entries()){
    const p=loc+'/'+j;scan(line.label,refs,p+'/label');scan(line.text,refs,p+'/text');
    const st=guideStructuredV89[p];
    if(st){scan(st.title,refs,p+'/title');scan(st.intro,refs,p+'/intro');for(const [bi,b] of st.blocks.entries()){
     scan(b.title,refs,p+'/block-title');for(const [ri,row] of (b.rows||[]).entries())for(const [ci,v] of row.entries()){
      scan(v,refs,p+'/cell/'+bi+'/'+ri+'/'+ci);
      if(b.links&&b.columns[0]==='재료'&&ci===0){material.rows++;const hits=mini.auditNames(v,refs,'material');if(hits.some(h=>h.text===v&&h.entries.length===1&&h.entries[0].t==='items'))material.exactLinked++;else if(hits.length)material.partialLinked++;else material.unlinked.push({loc:p+'/cell/'+bi+'/'+ri,value:v});}
     }
     for(const v of b.items||[])scan(v,refs,p+'/item');scan(b.text,refs,p+'/note');
    }}else if(mode!=='advanced'){const e=guideExtraV89[mode]?.[ch]?.[i]?.[j];if(e){scan(e[0],refs,p+'/extra-title');scan(e[1],refs,p+'/extra')}}
   }
   if(mode!=='advanced')for(const [j,e] of (guideExtraV89[mode]?.[ch]?.[i]||[]).entries())if(j>=section.lines.length&&e){scan(e[0],refs,loc+'/extra-title');scan(e[1],refs,loc+'/extra')}
  }
 }
 return {fields,material,reviewed:[...reviewed.values()],reviewedRegistry:mini.auditReviewedRegistry(),npcCandidates:[...npcCandidates.values()].sort((a,b)=>b.count-a.count),suppressedOccurrences:base.suppressedOccurrences,suppressed:base.suppressed,notes:['누락 후보는 문맥 검토가 필요하며 자동 연결하지 않습니다.','재료표의 일반 명칭과 묶음은 미연결이 정상일 수 있습니다.']};
};
