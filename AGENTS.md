# 칼라미티 공략집 — 작업 재개 규칙 (필독)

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
