# CLAUDE.md — pantarhei-wiki (Obsidian + GitHub + Quartz 발행 저장소)

## 이 저장소의 성격 — 가장 먼저 알아야 할 사실
단순 노트 볼트가 아니라 **웹 발행 파이프라인**이다.
main에 푸시되면 GitHub Actions가 Quartz 빌드를 실행해 `content/`의 문서가 웹에 공개된다.
따라서 모든 파일 작업의 1번 질문은 "이 파일이 웹에 공개되어도 되는가"이다.

## 세션 시작 시 (순서대로)
1. `content/_system/MASTER.md`를 읽는다. 본 문서와 충돌하면 MASTER가 우선한다.
2. 작업 유형에 맞는 스킬 1개만 읽는다: `content/_system/skills/<유형>/SKILL.md`
   (문항제작 / 세특작성 / 슬라이드제작 / 행정문서)
3. `content/_system/examples/`에서 같은 유형의 모범 예시 1개를 읽어 톤·형식 기준으로 삼는다.

## 발행 안전 규칙 — 다른 모든 규칙보다 우선
1. 세특·성적·학생 개인정보·내부 행정 문서는 발행 경로에 두지 않는다.
   기본 위치는 `content/_system/private/`이며, 사용자가 별도 저장소를 지정하면 그곳을 쓴다.
2. 신규 문서의 프론트매터 기본값은 `draft: true`.
   발행(draft 제거)은 사용자가 그 문서에 대해 명시적으로 요청할 때만 수행한다.
3. `quartz.config.yaml`의 `ignorePatterns`에 `_system`이 포함되어 있는지 세션당 1회 확인하고, 빠져 있으면 즉시 보고한다.
4. `quartz/` 디렉터리는 절대 수정하지 않는다. `quartz.config.yaml`은 명시 요청 시에만 수정하고 변경 diff를 먼저 보여준다.

## 디렉터리 구조
- `content/` — 발행 후보 전체 (Obsidian 볼트 루트)
- `content/_system/` — AI 지침·스키마·스킬·예시·템플릿·비공개 작업 (발행 제외 구역)
- `content/10_수업/ 20_평가/ 40_연수/` — 공개 지식 문서
- `content/90_Archive/` — 수정 금지
- 루트의 `quartz*` — 엔진과 설정

## 작업 규칙
- **범위**: 요청된 파일·섹션만 수정. 다른 파일 수정이 필요하면 먼저 보고.
- **파일명**: `대분류_파일명_YYYYMMDD.md`. 파일명이 URL이 되므로,
  링크 가독성을 위해 프론트매터 `aliases`에 짧은 이름을 넣는다 (예: `aliases: [이차함수 표준형]`).
- **프론트매터 필수**: title, date, draft, tags, grade, achievement,
  domain(수학교과|행정업무), status, related_items, model_used
  (발행 문서는 description 1문장, aliases 추가)
- **수식**: 본문 수식은 KaTeX로 렌더되는 LaTeX만($...$, $$...$$).
  **TikZ/PGFPlots 코드는 수식이 아니라 ```latex 코드블록으로 저장**한다(Quartz는 TikZ를 렌더하지 못함).
  웹에서 그림으로 보여야 하면 SVG로 변환해 같은 폴더에 첨부하고 문서에서 임베드한다.
- **커밋**: 작업 단위당 1커밋, 메시지 `유형: 대상 (변경 요지)`. 커밋 시 발행 안전 게이트가 자동 실행된다.
- **문항 저장**: AI의 문항 JSON은 `_system/scripts/item_pipeline.py validate → render`로 검증 후 저장한다(수기 변환 금지).
- **로컬 미리보기**: 발행 문서를 수정했으면 `npx quartz build --serve`로 렌더 확인을 제안한다.

## 검증 게이트 — 출력·커밋 전 체크리스트 (1~2번이 최우선)
(1번과 draft 명시 여부는 `_system/scripts/publish_gate.py`가 pre-commit 훅·CI에서 자동 검사한다)
- [ ] **공개 판정**: draft/발행 상태가 문서 성격과 일치하는가 (세특·행정 = 비공개 확정)
- [ ] **diff에 quartz/·설정 파일·요청 범위 밖 변경이 없는가**
- [ ] 문항이면: 2가지 풀이 교차 검산 일치
- [ ] 수식: 전부 LaTeX, 시그마·적분 위끝·아래끝 누락 없음, TikZ는 코드블록 처리
- [ ] 파일명·프론트매터 규칙 준수 (aliases 포함)

## 하지 말 것
- draft 상태 임의 변경 (비공개 → 발행 전환은 명시 요청 시에만)
- `quartz/` 내부 수정, 요청 없는 config 변경
- 스키마 없는 문서 유형에 JSON 즉석 발명 — 마크다운으로
- 요청 없는 심화 내용·추가 문항·추가 섹션
