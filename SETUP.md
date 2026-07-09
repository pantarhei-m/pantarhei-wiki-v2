# SETUP — pantarhei-wiki 설치 완료 리포트 & 남은 일

**상태: 이 저장소는 설치·검증이 완료된 상태다.** (Quartz **v5.0.0** — 설정이 v4의 quartz.config.ts에서 `quartz.config.yaml`로 바뀐 버전)

## 이미 완료된 것 (2026-07-09, 검증 통과)
- [x] Quartz 5.0.0 클론 + `quartz.config.yaml` 생성 (obsidian 템플릿 기반)
- [x] 설정 패치: `pageTitle: Pantarhei` · `locale: ko-KR` · `ignorePatterns`에 `"_system"` 추가
- [x] 볼트 패키지 26개 파일 설치 (`content/` + `CLAUDE.md` + `.cursorrules`)
- [x] Obsidian 템플릿 폴더 지정 (`content/.obsidian/templates.json` → `_system/templates`)
- [x] 커뮤니티 플러그인 46개 설치 (`npx quartz plugin install`) — Quartz 5는 이 단계가 빌드 전 필수
- [x] `og-image` 플러그인 비활성 (외부 폰트 의존으로 오프라인 빌드 차단 → 필요 시 `npx quartz plugin enable og-image`)
- [x] GitHub Pages 배포 워크플로 설치 (`.github/workflows/deploy.yml`, 공식 문서 발췌본)
- [x] **빌드 검증 4게이트 통과**: ① 발행 결과에 `_system` 0건 ② draft 문서 0건 노출 ③ KaTeX 수식 렌더 확인 ④ 한국어 로케일(`lang="ko"`) 적용

## 압축 해제 후 첫 실행 (3개 명령)
```bash
npm i                       # 의존성 (node >= 22 필요)
npx quartz plugin install   # 커뮤니티 플러그인 (lockfile 기준 재설치)
npx quartz build --serve    # http://localhost:8080 미리보기
```

## 배포 전 남은 일 (사용자 결정 필요)
1. `quartz.config.yaml`의 `baseUrl`을 실제 주소로 수정 (예: `아이디.github.io/pantarhei-wiki`) — **유일한 필수 수정 1곳**
2. GitHub에 새 저장소 생성 후 연결·푸시:
   ```bash
   git remote add origin <새 저장소 URL>
   git push -u origin v5   # 현재 브랜치명 확인: git branch
   ```
3. 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정
4. (권장) 세특·성적 원본은 별도 비공개 저장소로 분리 — `content/_system/private/`는 임시용

## 기존 볼트에서 콘텐츠 이행 (폴더 단위, 점진)
```bash
python3 content/_system/scripts/add_frontmatter.py content/10_수업          # dry-run
python3 content/_system/scripts/add_frontmatter.py content/10_수업 --apply  # 적용(.bak 백업)
```
- 발행할 문서만 사용자가 직접 `draft: false`로 전환
- 파일명 일괄 변경·폴더 전면 재분류는 하지 않는다 (URL·위키링크 파손)

## Quartz 5 운영 메모
- 설정 파일: `quartz.config.yaml` 하나 (v4의 quartz.config.ts·quartz.layout.ts 통합)
- 플러그인 관리: `npx quartz plugin enable|disable|list`
- draft 처리: `remove-draft` 활성(기본) = `draft: true`만 제외. 더 보수적으로 가려면
  `explicit-publish` 활성 = `publish: true`인 문서**만** 발행 (화이트리스트 방식)
- `.obsidian`은 git에서 제외됨(기본) — 새 기기에서는 Obsidian 템플릿 폴더(`_system/templates`)만 한 번 지정

## 자동화 파이프라인 (2026-07-09 추가, 전 항목 테스트 통과)
- **발행 안전 게이트** `_system/scripts/publish_gate.py`: draft 미명시·개인정보 패턴·ignorePatterns 누락을 차단.
  커밋 시 pre-commit 훅으로, 배포 시 CI(deploy.yml의 빌드 전 단계)로 **이중 자동 실행**된다.
  새 기기에서 클론하면 `git config core.hooksPath .githooks` 1회 실행.
- **문항 파이프라인** `_system/scripts/item_pipeline.py`: AI의 문항 JSON을 `validate`(스키마·풀이 2개·선택지 ①~⑤·
  LaTeX 위끝아래끝 검사) 후 `render`로 볼트 문서 생성. `--exam`이면 해설 없는 시험지 판.
- **이행 도구** `_system/scripts/add_frontmatter.py`: 구 볼트 문서 프론트매터 일괄 보강.
- **비공개 원본 저장소**: 동봉된 `pantarhei-private` 스캐폴드를 GitHub **Private** 저장소로 푸시해 세특·성적 원본 보관.
