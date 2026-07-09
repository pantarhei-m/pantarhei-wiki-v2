#!/usr/bin/env python3
"""발행 안전 게이트 — 커밋(pre-commit 훅)·배포(CI) 전 자동 검사.

사용: 저장소 루트에서  python3 content/_system/scripts/publish_gate.py

차단(exit 1):
  1) quartz.config.yaml의 ignorePatterns에 '_system' 누락
  2) 발행 후보 문서(content/의 _system 밖)에 draft 필드 없음 — 발행은 명시적이어야 함
  3) draft: false 문서에 개인정보 위험 패턴(학생 기록 키워드·주민등록번호·휴대전화번호)
경고(통과):
  - baseUrl 자리표시 상태, '성적' 단어 포함 문서
패턴은 아래 HARD_PATTERNS / SOFT_PATTERNS에서 학교 상황에 맞게 수정한다.
"""
import re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CONTENT = ROOT / "content"
FM_RE = re.compile(r"\A---\s*\n(.*?)\n---", re.DOTALL)
HARD_PATTERNS = [
    (re.compile(r"세부능력|세특|학생부"), "학생 기록 키워드"),
    (re.compile(r"\b\d{6}-[1-4]\d{6}\b"), "주민등록번호 패턴"),
    (re.compile(r"01[016789]-?\d{3,4}-?\d{4}"), "휴대전화번호 패턴"),
]
SOFT_PATTERNS = [(re.compile(r"성적"), "'성적' 단어 (맥락 확인 권장)")]

def draft_state(text):
    """반환: True(draft)/False(발행)/None(필드 없음)/'nofm'(프론트매터 없음)"""
    m = FM_RE.match(text)
    if not m:
        return "nofm"
    d = re.search(r"^draft\s*:\s*(\S+)", m.group(1), re.M)
    return None if not d else d.group(1).lower() == "true"

def main():
    fails, warns = [], []
    cfg = (ROOT / "quartz.config.yaml").read_text(encoding="utf-8")
    ig = re.search(r"ignorePatterns:\n((?:\s+-.*\n)+)", cfg)
    if not ig or "_system" not in ig.group(1):
        fails.append("quartz.config.yaml: ignorePatterns에 '_system' 없음")
    b = re.search(r"baseUrl:\s*(\S+)", cfg)
    if b and any(k in b.group(1) for k in ("yourid", "example", "jzhao")):
        warns.append(f"baseUrl 자리표시 상태({b.group(1)}) — 배포 전 실제 주소로 수정")

    for p in sorted(CONTENT.rglob("*.md")):
        parts = p.relative_to(CONTENT).parts
        if parts[0] in ("_system", ".obsidian"):
            continue
        rel, text = p.relative_to(ROOT), p.read_text(encoding="utf-8")
        st = draft_state(text)
        if st == "nofm":
            fails.append(f"{rel}: 프론트매터 없음 → draft 미지정 상태로 발행됨"); continue
        if st is None:
            fails.append(f"{rel}: draft 필드 없음 (draft: true/false를 명시)"); continue
        if st:
            continue  # draft — 발행 안 됨
        for rx, name in HARD_PATTERNS:
            if rx.search(text):
                fails.append(f"{rel}: 발행 문서에 {name} 감지")
        for rx, name in SOFT_PATTERNS:
            if rx.search(text):
                warns.append(f"{rel}: {name}")

    for w in warns:
        print(f"[경고] {w}")
    if fails:
        for f in fails:
            print(f"[차단] {f}")
        print(f"\n발행 안전 게이트 실패: {len(fails)}건 — 커밋/배포 중단")
        sys.exit(1)
    print(f"발행 안전 게이트 통과 (경고 {len(warns)}건)")

if __name__ == "__main__":
    main()
