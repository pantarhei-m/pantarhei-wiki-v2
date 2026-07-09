#!/usr/bin/env python3
"""기존 md 문서에 누락된 프론트매터 필드를 보강한다 (pantarhei-wiki 이행용).

사용법:
  python3 add_frontmatter.py <폴더>            # dry-run: 변경 예정만 출력
  python3 add_frontmatter.py <폴더> --apply    # 실제 적용 (.bak 백업 생성)

동작:
  - 프론트매터가 없으면 기본 블록을 새로 붙인다 (draft: true 포함)
  - 프론트매터가 있으면 '없는 키만' 추가한다 (기존 값은 절대 수정하지 않음)
  - 기본 추가 키: draft: true, domain, status: v1, aliases: [], related_items: [], model_used:
"""
import sys, re
from pathlib import Path

DEFAULTS = [
    ("draft", "true"),
    ("aliases", "[]"),
    ("domain", "수학교과"),
    ("status", "v1"),
    ("related_items", "[]"),
    ("model_used", ""),
]
FM_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.DOTALL)

def process(path: Path, apply: bool) -> str | None:
    text = path.read_text(encoding="utf-8")
    m = FM_RE.match(text)
    if m:
        fm = m.group(1)
        existing = {ln.split(":", 1)[0].strip() for ln in fm.splitlines() if ":" in ln}
        add = [f"{k}: {v}" for k, v in DEFAULTS if k not in existing]
        if not add:
            return None
        new_fm = fm + "\n" + "\n".join(add)
        new_text = "---\n" + new_fm + "\n---\n" + text[m.end():]
        note = f"필드 추가: {', '.join(a.split(':')[0] for a in add)}"
    else:
        title = path.stem
        block = "---\n" + f"title: {title}\n" + "\n".join(f"{k}: {v}" for k, v in DEFAULTS) + "\n---\n\n"
        new_text = block + text
        note = "프론트매터 신규 생성 (draft: true)"
    if apply:
        path.with_suffix(path.suffix + ".bak").write_text(text, encoding="utf-8")
        path.write_text(new_text, encoding="utf-8")
    return note

def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    folder = Path(sys.argv[1]); apply = "--apply" in sys.argv
    if not folder.is_dir():
        print(f"폴더가 없습니다: {folder}"); sys.exit(1)
    changed = 0
    for p in sorted(folder.rglob("*.md")):
        note = process(p, apply)
        if note:
            changed += 1
            print(f"[{'적용' if apply else '예정'}] {p}: {note}")
    mode = "적용 완료 (.bak 백업 생성됨)" if apply else "dry-run — 적용하려면 --apply"
    print(f"\n{changed}개 파일 대상. {mode}")

if __name__ == "__main__":
    main()
