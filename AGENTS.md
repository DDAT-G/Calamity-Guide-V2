# 칼라미티 공략집 — 작업 재개 규칙 (필독)

## 현재 인수인계 (통합 작성 회차)
- **최신 체크포인트 INTEGRATED-07 (2026-11-30):** 이전 380쌍 실제 CI 통과 (2280 문맥, 오류 0; 46288325329 weapon-inventory-audit), Pages 2d943b4 성공. 별개 802종 미등록 획득 경로 정확한 목록 `catalog-audit/weapon-route-unreviewed-queue.json` 저장. 직접/가방 보스 드롭 30종·175쌍 추가, 실제 원본 shard 직접 검증 987건 오류 0. `catalog-audit/weapon-route-review-01.json` 참조. 신규 전체 CI `46289408793` 미확인. 남은 772종 경로 선별, 기준 176종 재검토 금지. 원본 피해 유형/툴팁 연결은 숫자 ID가 아니라 owner+key 사용. 활성 6개·근거 부족 3개 유지. `BATCH_RELEASE_QUEUE.json` 기준 재개, 정식 루트 유지.
- **[BATCH_RELEASE_QUEUE.json](BATCH_RELEASE_QUEUE.json)** 을 먼저 읽는다. phase=integrated-audit-remainder, 활성 6개, 완료 이력 10개(하위 검사 6개 + 통합 범위 4개), 근거 부족 3개. 1차 실제 도감 데이터 검수 완료. 통과한 GUIDE-03, MODS-09, ARMOR-05, UI-10은 변경 영향이 없는 한 재검수하지 않는다.
- 최신 개발판 batch3: 44보스 전투, 398 무기(누적 380쌍 CI 통과, 신규 30종·175쌍 전체 CI 확인 전), 142 장신구, 21 물약, 19 NPC 판매 섹션(문서 111행 + 기존 구매 경로 13), 추천 모드 7, 공략 한글화·도감 연동·난이도 제한 수정. 수정된 실제 브라우저 검사와 Pages 성공 확인, 상점 전체 등록 및 정확성은 미확인. 정식 루트 유지.
- 기존 Library에서 game_ko.zip (871968 bytes; SHA256 7e63a975df9785adb5bbfddfa920cea85c5e0e9765efa276418b4330a706833e), tooltips.json (1823709 bytes; SHA256 483a905a7e866cdb5c0e80b8c7c1c827c391af35862794aa9ddbc62222e0c582) 복구 확인. game_ko manifest: Calamity 2.2.4, 8126 items, 1058 NPCs, 4963 recipes, 665 buffs. 기존 데이터 재추출 금지.

## 최우선 작업 방식 — 사용자 지시 (2026-11-30)
- **부분별 작성→검수→다음 부분 방식 중단.** 현재 합의한 전체 공략집 범위의 미완성 항목을 먼저 하나의 통합 작업 목록으로 확정하고, 기존 구현/데이터를 재사용해 가능한 모든 빈 내용을 일괄 작성한다. 보스별/장비별 소규모 버전 반복 및 매번 사용자에게 "다음"을 요구하는 방식 금지.
- 현재 범위는 통합도감(획득/제작/드롭/번역), 초보·일반·심화 공략, 로드맵, 44보스의 5직업 장비(무기·방어구·장신구·버프/물약), 난이도별 전투 전략, UI/연동이다. NPC 판매/추천 모드 등 보류된 기능도 전체 목록에 명시하되 사용자가 포함시킨 범위만 작성한다. 이미 완료된 콘텐츠 재작성 금지.
- 전체 작성 단계에서는 구조/문법 검사 등 안전장치만 수행하고, 근거 부족 항목은 명시적으로 미확인 표시한다. 추측으로 빈칸을 채우거나 검증되지 않은 추천/확률을 공개 확정하지 않는다. 정식 배포는 통합 검수 통과 후.
- 작성 완료 후 한 번에 통합 검수한다. 검수 항목에는 고정 ID, 범위, 근거, 재현 가능한 통과 기준, 상태(pending/pass/fail/blocked), 관련 파일, 검사 결과를 기록한다. 검수 목록과 이력은 저장소에 지속 저장한다.
- PASS 항목은 활성 검수 대기열에서 제거하고 통과 이력에 보존한다. FAIL/미완료 항목만 수정 및 재검수한다. 수정으로 영향받는 PASS 항목만 의존성 근거를 기록하고 다시 열 수 있다. 전체를 처음부터 되풀이하지 않는다. BLOCKED 항목은 별도 분리하고 이유/영향/대안을 명시한다.
- 각 통합 검수 회차는 전체 수, 통과/실패/차단 수, 남은 활성 항목 수를 표시한다. 목표는 10→9→8→…→0처럼 남은 검수 항목이 줄어드는 것이며, 예시 숫자를 실제 측정값으로 사용하지 않는다.
- 가능한 최대 작업량을 한 회차에 수행한다. 도구/응답 한계로 한 번에 끝내지 못하면 완료한 변경과 미완료 목록을 저장하고 정확한 위치에서 재개한다. 실행하지 않은 작업/검사를 완료했다고 기록하지 않는다. 사용자 요청 없는 추가 기능/무한 검수는 금지.

## 재개 지점
- 기준: main V143-L (6984e027c03ed24022c78fb2a744ad9213e735f9). 개발판 /preview/, 정식 루트 유지.
- 새 대화에서는 이 문서와 PROGRESS.md 마지막 절, 최신 커밋, 관련 CI 결과만 우선 확인한다. 과거 대화의 존재나 컨테이너 파일의 지속성을 가정하지 않는다.
- 완료 작업을 반복하지 않는다. 기존 자료를 먼저 복구하고, 변경분/실패한 검사에 한해 재검증한다. 기존 근거가 없다고 단정하기 전 Library의 기존 업로드와 PROJECT_STATE 기록을 확인한다.
- 사용자에게 기존 추출을 다시 요구하거나 새 모드를 설치하도록 안내하기 전에, 필요한 필드가 기존 원본에 없는지 증명하고 영향 범위 및 대안을 설명한다.

## 원본 확보 이력 (2026-11-30 실제 파일 복구 및 확인)
다음은 이전 대화의 ChatGPT 파일 라이브러리에 존재하며, 현재 저장소에 원본 ZIP이 업로드됐다는 의미는 아니다.
- game_loot.zip (358504 bytes), SHA256 d3e8f73ecdf3d36866de53c7b4fdb7d79cea9c4d0b4b05090402f71a2b408bf5.
  - npc-loot.json, item-loot.json, global-loot.json, manifest.json, review-errors.json.
  - manifest: 2026-11-26T15:48:16.7115036Z, Calamity 2.2.4, tModLoader v2026.9.3.1, schema 1; 1058 NPC, 8126 item, 96 item containers, 23 global rules, 10321 roots, 6750 reported rows, 0 export errors.
- CalamityLootExportSystem.cs, SHA256 7af44f179d5bcc8abd2bd317b5854fc90223fbe1ef4b7c7c4afb4a18c3566d64. Describe() records condition type and description; RuleGraph records public fields and chains. No private delegate/IL/predicate evaluation. This is the actual limitation, not absence of an original runtime export.
- PROJECT_STATE_V43.md, SHA256 dc280b2ad02f24a74de35d67b7647393e84150cb1606fa6de162bd2d137b3c7f. V37: 1440 anonymous Lambda rows already identified, 3572 item-side/2249 NPC-side conditional registrations compared (overlap). V40: 6442 in-scope positive rows exactly matched original multiset, 11952 item and 4232 NPC stat values matched; 96 container panels tested. Do not rerun this historical audit as a new milestone.
- game_ko.zip, tooltips.json and wiki XML archives are referenced by V43 state; retrieve and check if needed, do not assume current access or content before inspection.

## 다음 작업 — 범위 고정
1. V143-L 신규 설치/재추출은 보류. 기존 game_loot.zip public rule graph, source IDs, exact condition arrays and rates first; compare only unresolved rows with existing V143 reviewed records and wiki/version-specific source. Preserve source/rate/condition distinctions.
2. Anonymous predicate semantics that are truly unavailable remain explicitly unverified; never present a registered rate as unconditional probability. The new runtime probe is optional targeted evidence, not a prerequisite for finishing the static guide. Do not redo full export. If additional evidence is essential, specify exact missing field and affected rows; request user action once only after explaining why.
3. Finish high-impact guide/recommendation mistakes first (incorrect unlocks, wrong class, inaccessible equipment, misleading drop display). Current 44-boss recommendation implementation is not a full DPS or gameplay certification. Check changed candidates against acquisition routes; compare coverage by boss/class, not arbitrary candidate counts.
4. Freeze existing features after applicable tests pass; use explicit unresolved warnings for evidence gaps rather than endless version increments. Separate optional NPC shops/recommended mods and gameplay experiments from current static release. User decides when to expand scope.

## 완료 기준 / 작업 기록
- Each meaningful change: original evidence and changed paths, specific test results (not just test code added), known limitations, next task, latest commit/deploy state.
- No percentage estimates of correctness or project completion without a defined denominator. Never equate CI success with in-game accuracy.
- Update a short current checkpoint at the top of this file or a linked current-state file; PROGRESS.md is historical log, not the sole handoff. Keep next task and blockers explicit. If context resets, resume from checkpoint, not from scratch.
- Stop once release criteria for current scope are met: no known unaddressed critical misleading claims; changed-data checks and actual browser smoke pass; unresolved conditions clearly labeled; preview deployment verified. Unknown runtime details are documented separately, not silently certified.
