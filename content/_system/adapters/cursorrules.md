---
title: 어댑터 — Cursor (.cursorrules)
draft: true
status: v2
tags: [system, adapter]
---
> 파생본. 수정은 MASTER.md에서만. (MASTER v2 / 2026-07-09 동기화)
> 아래 전체를 저장소 루트 `.cursorrules` 파일로 저장.

이 저장소는 Quartz 웹 발행 파이프라인이다. main 푸시 = 웹 공개.
1. 요청된 파일·섹션만 수정한다. diff에 요청 범위 밖 변경이 있으면 되돌린다.
2. quartz/ 디렉터리는 수정 금지. quartz.config.yaml은 명시 요청 시에만, diff 먼저 제시.
3. 신규 md 문서는 frontmatter draft: true 기본. draft 해제는 명시 요청 시에만.
4. 세특·성적·학생 정보·행정 문서는 content/_system/private/ 밖에 만들지 않는다.
5. 수식은 LaTeX($...$, $$...$$)만. TikZ는 ```latex 코드블록으로 저장(웹 렌더 불가).
6. 파일명 대분류_파일명_YYYYMMDD.md, frontmatter 필수 필드는 CLAUDE.md 참조.
7. 커밋: 작업 단위 1커밋, 메시지 "유형: 대상 (변경 요지)".
작업 절차: content/_system/MASTER.md → 해당 skills/ 1개 → examples/ 예시 1개 순으로 읽고 시작한다.
