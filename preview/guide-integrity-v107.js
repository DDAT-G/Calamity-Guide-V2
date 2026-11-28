/* V107: light structural and catalog-reference audit. No fuzzy name scan. */
(()=>{
function inspect(w,s,e,r,d=null){
 const out={chapters:0,steps:0,topics:0,structured:Object.keys(s).length,anchors:Object.keys(r).length,refs:0,targets:0,catalogChecked:!!d,issues:[],ignoredLegacyAdvancedDetails:0};
 const fail=(type,location)=>out.issues.push({type,location});
 const own=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
 const modes=['beginner','normal','advanced'];
 for(const m of modes){
  const cs=w[m];if(!Array.isArray(cs)||cs.length!==6){fail('chapter-count',m);continue}
  out.chapters+=cs.length;
  for(const [ch,c] of cs.entries()){
   if(!Array.isArray(c.sections)||!c.sections.length){fail('empty-chapter',m+'/'+ch);continue}
   const stepNames=new Set();
   for(const [j,q] of c.sections.entries()){
    const loc=[m,ch,j].join('/');out.steps++;
    if(!q.title||stepNames.has(q.title))fail('step-title',loc);stepNames.add(q.title);
    if(!Array.isArray(q.refs)||!Array.isArray(q.lines)||!q.lines.length){fail('section-shape',loc);continue}
    for(const x of q.refs){out.refs++;if(!Array.isArray(x)||x.length!==2||!['items','npcs'].includes(x[0])||typeof x[1]!=='string'||!x[1])fail('reference-shape',loc);else if(d&&!own(d[x[0]],x[1]))fail('missing-catalog',loc+' '+x.join(':'))}
    const labels=new Set();
    for(const [t,line] of q.lines.entries()){
     out.topics++;const key=loc+'/'+t;
     if(typeof line.label!=='string'||!line.label.trim()||labels.has(line.label)||typeof line.text!=='string'||!line.text.trim())fail('topic',key);labels.add(line.label);
     if(!s[key]&&(m==='advanced'||!Array.isArray(e[m]?.[ch]?.[j]?.[t])||!e[m][ch][j][t][1]))fail('missing-detail',key);
    }
   }
  }
 }
 for(const [key,page] of Object.entries(s)){
  const [m,ch,j,t]=key.split('/');
  if(!w[m]?.[ch]?.sections[j]?.lines[t])fail('orphan-page',key);
  if(!Array.isArray(page.blocks)||!page.blocks.length){fail('empty-blocks',key);continue}
  for(const b of page.blocks){
   if(!['table','steps','list','note'].includes(b.type))fail('block-type',key+' '+b.title);
   if(b.type==='table'&&(!Array.isArray(b.columns)||!Array.isArray(b.rows)||b.rows.some(row=>!Array.isArray(row)||row.length!==b.columns.length)))fail('table-width',key+' '+b.title);
   if(['list','steps'].includes(b.type)&&(!Array.isArray(b.items)||!b.items.length))fail('empty-list',key+' '+b.title);
   if(b.type==='note'&&(typeof b.text!=='string'||!b.text.trim()))fail('empty-note',key+' '+b.title);
  }
 }
 for(const [key,ts] of Object.entries(r)){
  const [p,bt,...rest]=key.split('|'),a=rest.join('|'),matches=s[p]?.blocks.filter(b=>b.title===bt)||[];
  if(matches.length!==1||!(matches[0].rows?.some(row=>row[0]===a)||matches[0].items?.includes(a)))fail('anchor',key);
  if(!Array.isArray(ts)||!ts.length){fail('empty-target',key);continue}
  for(const t of ts){out.targets++;const q=w[t.mode]?.[t.ch]?.sections.filter(x=>x.title===t.step)||[];if(q.length!==1||q[0].lines.filter(l=>l.label===t.topic).length!==1)fail('target',key+' '+JSON.stringify(t))}
 }
 for(const cs of e.advanced||[])for(const pages of cs||[])out.ignoredLegacyAdvancedDetails+=pages.length;
 out.ok=out.issues.length===0;return out;
}
 window.guideIntegrityV107=()=>inspect(walkthroughModesV52,guideStructuredV89,guideExtraV89,guideRefsV89,D);
 window.guideIntegrityCheckV107=inspect;
})();