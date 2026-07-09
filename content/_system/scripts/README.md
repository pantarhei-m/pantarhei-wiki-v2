---
title: 자동화 파이프라인 스크립트
draft: true
tags: [system, scripts]
---
# 자동화 파이프라인 (저장소 루트에서 실행)

| 스크립트 | 역할 | 실행 시점 |
|---|---|---|
| `publish_gate.py` | 발행 안전 게이트: ignorePatterns·draft 명시·개인정보 패턴 검사 | **자동** — 커밋(pre-commit 훅) + 배포(CI). 수동 실행도 가능 |
| `item_pipeline.py` | 문항 JSON 검증(validate) → 볼트 문서 생성(render, `--exam` 시험지 모드) | AI가 문항 JSON을 출력한 직후 |
| `add_frontmatter.py` | 기존 문서 프론트매터 일괄 보강 (dry-run 기본, `--apply` 시 .bak 백업) | 구 볼트 이행 시 폴더 단위 |

## 표준 문항 워크플로
1. AI에게 문항 요청 (부팅프롬프트 + 문항제작 SKILL) → ```json 출력을 `임시.json` 또는 `.md`로 저장
2. `python3 content/_system/scripts/item_pipeline.py validate 임시.json` — 차단 항목은 AI에게 그대로 붙여 수정 요청
3. `python3 content/_system/scripts/item_pipeline.py render 임시.json` → `content/20_평가/`에 draft 문서 생성
4. 시험지 배포가 필요하면 `--exam`으로 해설 없는 판 추가 생성

## 게이트 우회·조정
- 비상시 커밋 우회: `git commit --no-verify` (사유를 커밋 메시지에 남길 것)
- 검사 패턴 조정: `publish_gate.py` 상단 HARD_PATTERNS / SOFT_PATTERNS
- 새 기기에서 클론 후 1회: `git config core.hooksPath .githooks`
