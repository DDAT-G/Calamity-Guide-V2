(async()=>{
 const notice=document.getElementById('loadNotice');let stage='도감 데이터';
 function loadScript(path){return new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src=path;let failure=null,done=false;
 function onError(e){if(e.filename===s.src)failure=new Error('script execution: '+path+(e.message?' ('+e.message+')':''))}
 function finish(err){if(done)return;done=true;window.removeEventListener('error',onError);s.onload=s.onerror=null;err?reject(err):resolve()}
 window.addEventListener('error',onError);
 s.onload=()=>finish(failure);s.onerror=()=>finish(new Error('script load: '+path));
 try{document.body.appendChild(s)}catch(e){finish(e)}
})}
 try{
  const r=await fetch('catalog-data.json');if(!r.ok)throw Error('catalog data '+r.status);
  const data=await r.text(),bytes=new TextEncoder().encode(data);if(bytes.length!==18074128)throw Error('catalog size mismatch');
  if(globalThis.crypto?.subtle){const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');if(digest!=="d38082def8844e0e8e8c3b3f1832ede6a9b7db55061f12d4ae9ff312eaf39f13")throw Error('catalog hash mismatch')}
  document.getElementById('data').textContent=data;
  for(const path of ['drop-conditions-v142.js?v=batch3','catalog-core-v98.js?v=batch3','ui-v42-storage-v110.js?v=110','ui-v43-return-v99.js?v=99','ui-v44-v110.js?v=110','benefits-v108.js?v=108','ui-v46-scroll-v100.js?v=100','search-v98.js?v=98','scroll-v59.js?v=59','tutorial-pages-v48-1.js','tutorial-v48-3.js','walkthrough-data-v115.js?v=batch3','walkthrough-v58.js?v=58','mini-catalog-v128.js?v=batch3','reader-clean-v61.js?v=143.10','guide-details-data-v115.js?v=batch3','guide-structured-v115.js?v=batch3','guide-refs-v107.js?v=batch3','guide-step-dialog-v128.js?v=128','boss-combat-data-v128.js?v=143.10','boss-early-v131.js?v=batch3','accessory-knowledge-v133.js?v=143.10','accessory-review-v133.js?v=batch3','boss-combat-v128.js?v=batch3','supplement-batch.js?v=batch3','history-v128.js?v=batch1','guide-audit-v89.js?v=89','guide-link-audit-v92.js?v=92','guide-integrity-v107.js?v=107','guide-cross-audit-v108.js?v=108','guide-link-coverage-v119.js?v=119','release-check-v127.js?v=127']){stage=path;await loadScript(path);if(path.startsWith('accessory-knowledge-v133.js')){window.accessoryIndexV133=window.accessoryKnowledgeV133.build(D,window.bossEarlyV131);if(window.accessoryIndexV133.issues.length)console.warn('Accessory catalog review issues',window.accessoryIndexV133.issues)}if(path.startsWith('accessory-review-v133.js'))window.accessoryReviewIndexV133=window.accessoryReviewV133.create(D,window.bossEarlyV131,window.accessoryIndexV133)}
  stage='공략 연결 검사';const integrity=window.guideIntegrityV107();if(!integrity.ok)console.warn('Guide integrity issues',integrity);
  const home=document.querySelector('#view-home .home-hero p');if(home)home.textContent='장비, 보스, 광석, 제작법을 한곳에서 확인하세요. 뉴비·일반·심화 3가지 독립 공략으로 게임 시작부터 엔드게임까지 살펴보세요.';
  const guideButton=document.getElementById('homeGuideV44');if(guideButton){guideButton.textContent='진행 공략 열기';const card=guideButton.closest('article');if(card){card.querySelector('h3').textContent='세 가지 진행 공략';card.querySelector('p').textContent='처음부터 따라가는 뉴비, 핵심 진행 중심 일반, 장비·전략 중심 심화 공략 중 선택하세요.'}}
  document.title='Calamity Guide · 한국어 종합 공략집 통합 작성 개발판';document.getElementById('version').textContent='Calamity '+D.version+' · 통합 작성 개발판';notice.remove()
 }catch(e){console.error('Guide startup failed:',stage,e);notice.textContent='공략집을 불러오지 못했습니다. 실패 단계: '+stage+'. 새로고침 후 다시 시도하세요.'}
})();