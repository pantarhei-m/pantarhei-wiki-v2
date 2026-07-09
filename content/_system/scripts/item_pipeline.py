#!/usr/bin/env python3
"""문항 JSON 파이프라인 — AI가 출력한 문항_v1 JSON을 검증하고 볼트 문서로 변환한다.

사용 (저장소 루트에서):
  python3 content/_system/scripts/item_pipeline.py validate 문항.json
  python3 content/_system/scripts/item_pipeline.py render 문항.json [--out content/20_평가] [--exam]

validate — 문항_v1 스키마·제작 규칙 검사 (실패 시 exit 1, 파일 생성 안 함)
render   — validate 통과 후 마크다운 생성 (기본 draft: true)
--exam   — 정답·해설 없는 시험지 모드로 별도 파일 생성

입력 JSON은 마크다운 파일이어도 된다: 첫 ```json 코드블록을 자동 추출한다.
"""
import json, re, sys, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CIRC = ["①", "②", "③", "④", "⑤"]
STARS = {"하": "★", "중하": "★", "중": "★★", "중상": "★★", "상": "★★★"}

def load(path):
    t = Path(path).read_text(encoding="utf-8")
    if path.endswith(".md"):
        m = re.search(r"```json\s*\n(.*?)\n```", t, re.DOTALL)
        if not m:
            sys.exit(f"[차단] {path}: ```json 코드블록을 찾지 못함")
        t = m.group(1)
    try:
        return json.loads(t)
    except json.JSONDecodeError as e:
        sys.exit(f"[차단] JSON 파싱 실패: {e}")

def check_latex(s, where, errs):
    if "sqrt(" in s:
        errs.append(f"{where}: 텍스트 수식 'sqrt(' 사용 — LaTeX \\sqrt{{}} 필요")
    for op in (r"\sum", r"\int"):
        for m in re.finditer(re.escape(op), s):
            tail = s[m.end():m.end() + 30]
            if "_" not in tail.split(op)[0][:15]:
                errs.append(f"{where}: {op}에 위끝·아래끝(_{{}}^{{}}) 누락 의심")

def validate(d):
    errs, warns = [], []
    if not isinstance(d.get("session"), dict) or not isinstance(d.get("problems"), list):
        sys.exit("[차단] 최상위 키 session/problems 누락 — 문항_v1 스키마가 아님")
    s = d["session"]
    for k in ("unit", "field", "grade", "difficulty"):
        if not s.get(k):
            errs.append(f"session.{k} 누락")
    if s.get("field") not in ("해석학", "대수", "기하", "확률과통계"):
        errs.append(f"session.field 값 이상: {s.get('field')}")
    for p in d["problems"]:
        w = f"문항 {p.get('id', '?')}"
        for k in ("type", "difficulty", "stem", "answer", "solutions", "scoring"):
            if k not in p:
                errs.append(f"{w}: {k} 누락")
        if len(p.get("solutions", [])) < 2:
            errs.append(f"{w}: 풀이 2가지 미만 (교차 검산 불가)")
        if p.get("type") == "객관식":
            ch = p.get("choices", [])
            if len(ch) != 5 or any(not c.startswith(CIRC[i]) for i, c in enumerate(ch)):
                errs.append(f"{w}: 선택지는 ①~⑤ 5개여야 함")
            if p.get("answer") not in CIRC:
                errs.append(f"{w}: answer는 ①~⑤ 중 하나여야 함")
            if len(p.get("common_mistakes", [])) < 4:
                warns.append(f"{w}: 오답 오개념이 4개 미만 — 오답지-오개념 1:1 대응 확인 필요")
        if p.get("type") == "서술형" and not p.get("scoring", {}).get("partial"):
            errs.append(f"{w}: 서술형인데 scoring.partial(부분 배점) 누락")
        check_latex(p.get("stem", ""), f"{w} stem", errs)
        for sol in p.get("solutions", []):
            if not any("$" in st for st in sol.get("steps", [])):
                warns.append(f"{w} 풀이 '{sol.get('method', '?')}': 단계에 수식($)이 없음")
            for st in sol.get("steps", []):
                check_latex(st, f"{w} 풀이 단계", errs)
    return errs, warns

def render(d, out_dir, exam):
    s = d["session"]
    today = datetime.date.today().strftime("%Y%m%d")
    tag0 = (d["problems"][0].get("concept_tags") or [s["unit"]])[0]
    safe = lambda x: re.sub(r"[\s/\\]+", "-", x)
    name = f"문항_{safe(s['unit'])}-{safe(tag0)}_{today}" + ("_시험지" if exam else "") + ".md"
    lines = ["---", f"title: 문항 — {s['unit']} ({s['grade']}, {len(d['problems'])}문항)" + (" [시험지]" if exam else ""),
             f"date: {datetime.date.today()}", "draft: true", "aliases: []",
             f"tags: [문항, {s['unit']}, {s['grade']}]", f"grade: {s['grade']}", "achievement: \"[확인 필요]\"",
             "domain: 수학교과", "status: v1", "related_items: []", "model_used:", "---", ""]
    for p in d["problems"]:
        st = STARS.get(p.get("difficulty", "중"), "★★")
        lines.append(f"## 문항 {p['id']} ({st}, {p['scoring']['score']}점)\n")
        lines.append(p["stem"] + "\n")
        for c in p.get("choices", []):
            lines.append(c)
        lines.append("")
        if not exam:
            lines.append(f"> [!note]- 정답: {p['answer']}")
            for i, sol in enumerate(p["solutions"], 1):
                lines.append(f"> **풀이 {i} — {sol['method']}**")
                for j, step in enumerate(sol["steps"], 1):
                    lines.append(f"> {j}. {step}")
                lines.append(f"> ∴ {sol['conclusion']}  (핵심: {sol['key_concept']})")
                lines.append(">")
            if p.get("common_mistakes"):
                lines.append("> **오개념 체크**")
                for cm in p["common_mistakes"]:
                    lines.append(f"> - {cm}")
            lines.append("")
    out = ROOT / out_dir / name
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines), encoding="utf-8")
    return out

def main():
    if len(sys.argv) < 3 or sys.argv[1] not in ("validate", "render"):
        print(__doc__); sys.exit(1)
    cmd, src = sys.argv[1], sys.argv[2]
    exam = "--exam" in sys.argv
    out_dir = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else "content/20_평가"
    d = load(src)
    errs, warns = validate(d)
    for w in warns:
        print(f"[경고] {w}")
    if errs:
        for e in errs:
            print(f"[차단] {e}")
        print(f"\n검증 실패 {len(errs)}건 — 파일을 생성하지 않음"); sys.exit(1)
    print(f"검증 통과 (경고 {len(warns)}건)")
    if cmd == "render":
        out = render(d, out_dir, exam)
        try:
            shown = out.relative_to(ROOT)
        except ValueError:
            shown = out
        print(f"생성: {shown}  (draft: true — 발행은 별도 지시로만)")

if __name__ == "__main__":
    main()
