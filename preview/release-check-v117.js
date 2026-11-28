/* V111 release candidate: local read-only checks, no data upload. */
(()=>{
function collect(checks){
 const result={status:'pass',checks:[]};
 for(const [name,run] of checks){
  try{const detail=run();const ok=detail?.ok===true;result.checks.push({name,ok,detail});if(!ok)result.status='review'}
  catch(e){result.status='review';result.checks.push({name,ok:false,error:String(e?.message||e)})}
 }
 return result;
}
window.guideReleaseCollectV111=collect;
window.guideReleaseAuditV111=()=>{
 const ids=['view-home','view-catalog','view-guides','view-shelf','view-about','view-roadmap','view-search','walkDialogV64','results','detail','roadScrollV59','globalQueryV47'];
 const result=collect([
 ['catalog',()=>{const counts={items:Object.keys(D.items||{}).length,npcs:Object.keys(D.npcs||{}).length,recipes:Object.keys(D.recipes||{}).length};return {ok:D.version==='2.2.4'&&counts.items===8126&&counts.npcs===1058&&counts.recipes===4960,version:D.version,counts}}],
 ['guide-integrity',()=>window.guideIntegrityV107()],
 ['roadmap-alias-recipes',()=>window.guideCrossAuditV108()],
 ['enemy-name-links',()=>{const text='골렘 이후 Devil Fish·Chaotic Puffer 드롭도 가능합니다.',expected=['Devil Fish','Chaotic Puffer'];const hits=window.guideMiniV64.auditNames(text,[]).filter(h=>expected.includes(h.text)||h.text==='Fish'||h.text==='Puffer');const ok=hits.length===2&&expected.every(n=>hits.some(h=>h.text===n&&h.entries.length===1&&h.entries[0].t==='npcs'));return {ok,hits}}],
 ['expanded-enemy-name-links',()=>{const labels=["Devil Fish","Chaotic Puffer","Draconic Swarmer","Phantom Spirit","Ghost Bell","Aero Slime","Blight Slime","Dungeon Spirit","Hive Tumor","Perforator Cyst","Colossal Squid","Atlas","Guardian Healer","Guardian Defender","Guardian Commander","Soul Seekers","Sepulcher"],results=labels.map(label=>{const hits=window.guideMiniV64.auditNames(label,[]);return {label,ok:hits.length===1&&hits[0].text===label&&hits[0].entries.length===1&&hits[0].entries[0].t==='npcs',hits}});return {ok:results.every(r=>r.ok),results}}],
 ['localized-guide-labels',()=>{const terms=['Breaker Blade','Chain Guillotines'],results=terms.map(term=>{const hits=window.guideMiniV64.auditNames(term,[]);const h=hits.find(x=>x.text===term&&x.entries.length===1&&x.entries[0].t==='items');const expected=h?name(D.items[h.entries[0].id]):null;return {term,expected,display:h?.display||null,ok:!!h&&h.display===expected,hasKorean:!!h&&/[가-힣]/.test(h.display)}});return {ok:results.every(r=>r.ok),results}}],
 ['rendered-korean-links',()=>{const source='Perennial Ore를 캐고 Core of Calamity를 제작합니다. Mangrove Chakram과 Perennial Bar, Ectoplasm을 확인하세요.',host=document.createElement('p');host.textContent=source;window.guideMiniV64.inline(host,[]);const buttons=[...host.querySelectorAll('button[data-mini-id]')].map(b=>({original:b.dataset.guideOriginal||null,display:b.textContent,expected:name(D[b.dataset.miniTable]?.[b.dataset.miniId]),id:b.dataset.miniId}));return {ok:buttons.length===5&&buttons.every(b=>b.display===b.expected&&/[가-힣]/.test(b.display)),buttons,text:host.textContent}}],
 ['v116-missing-link-regression',()=>{const mini=window.guideMiniV64,tests=[['심령체','Ectoplasm','items','material'],['심령체를 얻습니다.','Ectoplasm','items'],['하피 등 하늘 관련 적 사냥.','Harpy','npcs'],['Harpy','Harpy','npcs']];const results=tests.map(([source,en,t,context])=>{const host=document.createElement('p');host.textContent=source;mini.inline(host,[],context);const buttons=[...host.querySelectorAll('button[data-mini-id]')].map(b=>({t:b.dataset.miniTable,id:b.dataset.miniId,label:b.textContent,en:D[b.dataset.miniTable]?.[b.dataset.miniId]?.en}));return {source,buttons,ok:buttons.some(b=>b.t===t&&b.en===en)}});return {ok:results.every(r=>r.ok),results}}],
 ['v117-reviewed-link-regression',()=>{const mini=window.guideMiniV64,tests=[['귀환 포션 3개','Recall Potion','items'],['픽시의 가루','Pixie Dust','items'],['개미귀신 턱 4개','Antlion Mandible','items'],['던전 슬라임은 황금 열쇠를 드롭합니다.','Dungeon Slime','npcs'],['하늘에서 와이번을 사냥','Wyvern','npcs'],['오염지대 미믹','Corrupt Mimic','npcs'],['신성 미믹','Hallowed Mimic','npcs'],['거대 조개','Giant Clam','npcs'],['Dark Energy','Dark Energy','npcs'],['Brimstone Hearts','Brimstone Heart','npcs']];const results=tests.map(([source,en,t])=>{const hits=mini.auditReviewed(source,[]);const h=hits.find(x=>x.t===t&&x.expected.includes(en));return {source,expected:en,ok:!!h&&h.linked,hit:h||null}});return {ok:results.every(x=>x.ok),results}}],
 ['required-ui',()=>{const missing=ids.filter(id=>!document.getElementById(id));return {ok:missing.length===0,missing}}]
 ]);
 return {release:'V117-RC7',...result,manualChecksRequired:true,notes:['등록 데이터와 구조 검사입니다. 실제 게임 플레이 검증은 별도입니다.','교차 검사 차이는 검토 대상으로 기록되며 자동으로 도감을 수정하지 않습니다.']};
};
const host=document.getElementById('view-about');if(!host)return;
const panel=add(host,'details',undefined,'panel');panel.id='releaseCheckV111';add(panel,'summary','배포 후보 점검 · V117 RC7');
add(panel,'p','현재 브라우저에 불러온 도감과 공략의 연결, 주요 제작법·명칭을 검사합니다. 결과는 이 브라우저에서만 생성되며 외부로 전송하지 않습니다.','muted');
const controls=add(panel,'div');const run=add(controls,'button','점검 실행');run.type='button';const copy=add(controls,'button','결과 복사');copy.type='button';copy.disabled=true;
const coverage=add(controls,'button','전체 링크 누락 후보 검사');coverage.type='button';
 const status=add(panel,'p','아직 점검하지 않았습니다.','muted');status.setAttribute('role','status');const output=add(panel,'textarea');output.readOnly=true;output.hidden=true;output.rows=10;output.setAttribute('aria-label','배포 후보 점검 결과');output.style.cssText='width:100%;max-width:100%;box-sizing:border-box;resize:vertical;font:12px monospace;margin-top:8px';
run.onclick=()=>{try{const result=window.guideReleaseAuditV111();output.value=JSON.stringify(result,null,2);output.hidden=false;copy.disabled=false;status.textContent=result.status==='pass'?'자동 검사 통과 · 수동 기능 검증은 별도':'검토 필요 · 아래 결과를 확인하세요.'}catch(e){status.textContent='점검 실패: '+String(e?.message||e)}};
coverage.onclick=()=>{try{const result=window.guideLinkCoverageV117();output.value=JSON.stringify(result,null,2);output.hidden=false;copy.disabled=false;status.textContent='전체 '+result.fields+'개 텍스트 필드 검사 · 재료표 '+result.material.rows+'행 · 누락 후보는 문맥 검토 필요'}catch(e){status.textContent='링크 검사 실패: '+String(e?.message||e)}};
 copy.onclick=async()=>{try{if(!navigator.clipboard?.writeText)throw Error('clipboard unavailable');await navigator.clipboard.writeText(output.value);status.textContent='점검 결과를 복사했습니다.'}catch(e){output.focus();output.select();status.textContent='자동 복사가 불가능합니다. 선택된 내용을 Ctrl+C로 복사하세요.'}};
})();