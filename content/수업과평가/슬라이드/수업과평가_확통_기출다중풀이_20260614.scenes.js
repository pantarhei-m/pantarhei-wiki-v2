/* ════════════════════════════════════════════════════════════════
   확률과통계 기출 다중풀이 덱 — JSXGraph 장면 정의
   공용 로직 pantarhei-anim.js(PA). 본문 수식 $...$ (auto-render).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const C = PA.color;

  /* ──────────────────────────────────────────────────────────────
     장면 1 · 2025수능28 — 비감소 계단이 띠 안에서 (예시 (1,3): 띠 [2,6])
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q1', () => {
    const L = 2, U = 6;  // (f1,f6)=(1,3) 예시: 띠 [2f1, min(2f6,6)]=[2,6]
    const b = PA.board('jxg-q1', [0.3, 7.2, 6.7, -0.6], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    ['f(2)','f(3)','f(4)','f(5)'].forEach((nm,i)=>
      b.create('text',[2+i, -0.35, nm],{fontSize:12,anchorX:'middle',color:'#778',fixed:true}));
    // 띠 [L,U]
    b.create('polygon', [[0.5, L], [6.5, L], [6.5, U], [0.5, U]],
      { fillColor: C.secondary, fillOpacity: 0.10, withLines: false, vertices: { visible: false } });
    b.create('line', [[0.5, L], [6.5, L]], { strokeColor: C.secondary, strokeWidth: 1.5, dash: 2, straightFirst:false, straightLast:false });
    b.create('line', [[0.5, U], [6.5, U]], { strokeColor: C.secondary, strokeWidth: 1.5, dash: 2, straightFirst:false, straightLast:false });
    b.create('text', [0.4, L, '하한 2f(1)=2'], { fontSize: 12, color: C.secondary, anchorY:'top' });
    b.create('text', [0.4, U, '상한 min(2f(6),6)=6'], { fontSize: 12, color: C.secondary, anchorY:'bottom' });

    // 비감소 계단 (애니메이션으로 여러 예시 순환)
    const examples = [[2,3,4,5],[2,2,4,6],[3,3,3,3],[2,4,6,6],[2,2,2,2]];
    const st = { e: 0 };
    const xs = [2, 3, 4, 5];
    const pts = xs.map((x, i) => b.create('point', [x, () => examples[st.e % examples.length][i]],
      { name: '', size: 5, fillColor: C.accent, strokeColor: C.accent, fixed: true }));
    for (let i = 0; i < 3; i++)
      b.create('segment', [pts[i], pts[i + 1]], { strokeColor: C.accent, strokeWidth: 2.5 });
    b.create('text', [3.5, 6.7, '비감소 4항 — C(8,4)=70가지 (n=5)'],
      { fontSize: 14, color: C.primary });

    if (PA.skipAnim) return {};
    let timer = null;
    function tick() { st.e++; b.update(); timer = setTimeout(tick, 1500); }
    return { play() { timer = setTimeout(tick, 1500); }, stop() { clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 2 · 2026수능30 — 10칸 주머니 배치 (예시 순환, 2의 양옆 0)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q2', () => {
    const b = PA.board('jxg-q2', [-0.6, 2.4, 10.6, -1.4], {
      axis: false, defaultAxes: {},
      grid: false, showInfobox: false,
    });
    b.removeGrids && b.removeGrids();
    // b=6(c=1) 예시들과 b=4(c=2) 예시들 순환 — 모두 (나) 만족
    const EX = [
      { lbl: 'b=6, c=1 (끝 2)',  arr: [2,0,1,1,1,1,1,1,0,0] },
      { lbl: 'b=6, c=1 (내부 2)', arr: [1,0,2,0,1,1,1,1,0,1] },
      { lbl: 'b=4, c=2 (분리)',  arr: [2,0,1,1,0,2,0,1,1,0] },
      { lbl: 'b=4, c=2 (거리2, 0공유)', arr: [0,2,0,2,0,1,1,1,1,0] },
    ];
    const st = { e: 0 };
    const cur = () => EX[st.e % EX.length];
    const colorOf = (v) => (v === 2 ? C.accent : v === 1 ? C.secondary : '#E3E8F2');
    const cells = [];
    for (let i = 0; i < 10; i++) {
      const x0 = i, y0 = 0;
      b.create('polygon', [[x0 + 0.05, y0], [x0 + 0.95, y0], [x0 + 0.95, y0 + 0.9], [x0 + 0.05, y0 + 0.9]],
        { fillColor: () => colorOf(cur().arr[i]), fillOpacity: 0.85, withLines: true,
          borders: { strokeColor: '#C7CFE0', strokeWidth: 1 }, vertices: { visible: false }, highlight: false });
      b.create('text', [x0 + 0.5, y0 + 0.45, () => String(cur().arr[i])],
        { fontSize: 18, anchorX: 'middle', anchorY: 'middle', cssStyle: 'font-weight:700;',
          color: () => (cur().arr[i] === 0 ? '#99A' : '#FFF') });
    }
    b.create('text', [0, 1.7, () => cur().lbl], { fontSize: 17, color: C.primary, cssStyle: 'font-weight:700;' });
    b.create('text', [0, -0.9, '빨강 2의 양옆은 항상 0 (조건 나) · 합 8 · 각 칸 ≤ 2'],
      { fontSize: 13, color: '#778' });

    if (PA.skipAnim) return {};
    let timer = null;
    function tick() { st.e++; b.update(); timer = setTimeout(tick, 2000); }
    return { play() { timer = setTimeout(tick, 2000); }, stop() { clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 3 · 2023수능29 — 조건부확률 면적 막대 (108 중 39)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q3', ({ el }) => {
    const b = PA.board('jxg-q3', [-0.6, 6.0, 6.4, -1.2], { axis: false, grid: false, showInfobox: false });
    // 전체 216 → 합 짝수 108 (절반) → 그 안 39 강조
    // 막대 1: 전체 표본공간 216 (셋같음18? 실제 분류: 셋같음6, 둘같음 90, 셋다름 120)
    function bar(x, w, h, color, op, label, lblColor) {
      b.create('polygon', [[x, 0], [x + w, 0], [x + w, h], [x, h]],
        { fillColor: color, fillOpacity: op, withLines: true,
          borders: { strokeColor: color, strokeWidth: 1 }, vertices: { visible: false }, highlight: false });
      if (label) b.create('text', [x + w / 2, h + 0.25, label],
        { fontSize: 13, anchorX: 'middle', color: lblColor || '#445' });
    }
    // 좌: 합 짝수(S 홀수) 108 — 분모
    const evenBox = b.create('polygon', [[0.2, 0], [2.8, 0], [2.8, 5], [0.2, 5]],
      { fillColor: C.secondary, fillOpacity: 0.16, withLines: true,
        borders: { strokeColor: C.secondary, strokeWidth: 1.5 }, vertices: { visible: false }, highlight: false });
    b.create('text', [1.5, 5.3, '합 짝수 = 108 (분모)'], { fontSize: 14, anchorX: 'middle', color: C.secondary });
    // 그 안에서 39 강조 (1이 한 번 ∧ S 홀수)
    const num = b.create('polygon', [[0.2, 0], [2.8, 0], [2.8, 5 * 39 / 108], [0.2, 5 * 39 / 108]],
      { fillColor: C.accent, fillOpacity: 0.55, withLines: false, vertices: { visible: false },
        visible: false, highlight: false });
    const numLbl = b.create('text', [1.5, 5 * 39 / 108 + 0.25, '1이 한 번 = 39'],
      { fontSize: 13, anchorX: 'middle', color: C.accent, visible: false });
    // 우: 결과 비율
    const resLbl = b.create('text', [4.6, 3.0, '39 / 108 = 13 / 36'],
      { fontSize: 20, anchorX: 'middle', color: C.primary, cssStyle: 'font-weight:700;', visible: false });
    const ppq = b.create('text', [4.6, 1.8, 'p+q = 49'],
      { fontSize: 16, anchorX: 'middle', color: C.accent, cssStyle: 'font-weight:700;', visible: false });

    // 프래그먼트: 0 step1 / 2 step2(분모 강조) / 4 step3(분자+결과)
    PA.fragments(el, [
      null, null,
      (on) => { evenBox.setAttribute({ fillOpacity: on ? 0.28 : 0.16 }); b.update(); },
      null,
      (on) => { [num, numLbl, resLbl, ppq].forEach((o) => o.setAttribute({ visible: on })); b.update(); },
    ]);
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 4 · 2023수능28 — 삼각형 pdf, 넓이 음영 (프래그먼트)
     a=4, b=5/2, c=1/2
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q4', ({ el }) => {
    const A = 4, B = 2.5, Cc = 0.5, RT = Math.sqrt(5);
    const pdf = (x) => x <= B ? (Cc / B) * x : Cc * (A - x) / (A - B);
    const bd = PA.board('jxg-q4', [-0.5, 0.75, 4.6, -0.18], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 0.25, insertTicks: false } } },
    });
    bd.create('functiongraph', [pdf, 0, A], { strokeColor: C.primary, strokeWidth: 3 });
    [[0,0,'O'],[B,Cc,'(b, c)'],[A,0,'a']].forEach(([x,y,nm]) =>
      bd.create('point', [x,y], { name: nm, size: 3, fixed: true, fillColor: C.primary,
        strokeColor: C.primary, label: { fontSize: 13 } }));
    bd.create('line', [[B, 0], [B, Cc]], { strokeColor: '#C7CFE0', strokeWidth: 1, dash: 1, straightFirst:false, straightLast:false });

    function shade(x0, x1, color, vis) {
      const pts = [[x0, 0]];
      for (let i = 0; i <= 30; i++) { const x = x0 + (x1 - x0) * i / 30; pts.push([x, pdf(x)]); }
      pts.push([x1, 0]);
      return bd.create('polygon', pts, { fillColor: color, fillOpacity: 0, withLines: false,
        vertices: { visible: false }, highlight: false });
    }
    const left = shade(0, B, C.secondary);   // P(X≤b)=5/8
    const rt5  = shade(0, RT, C.gold);        // P(X≤√5)=1/2
    const lblL = bd.create('text', [1.4, 0.12, 'P(X≤b) = 5/8'], { fontSize: 13, color: C.secondary, visible: false });
    const lblR = bd.create('text', [0.55, 0.36, 'P(X≤√5)=1/2'], { fontSize: 13, color: '#B8860B', visible: false });
    const fade = (o, to) => PA.tween({ from: 0, to, dur: 600, onUpdate(v){ o.setAttribute({fillOpacity:v}); bd.update(); } });

    // 0 step1(좌측 5/8) / 2 step2(√5 1/2) / 4 step3
    PA.fragments(el, [
      (on) => { on ? fade(left, 0.3) : left.setAttribute({fillOpacity:0}); lblL.setAttribute({visible:on}); bd.update(); },
      null,
      (on) => { on ? fade(rt5, 0.32) : rt5.setAttribute({fillOpacity:0}); lblR.setAttribute({visible:on}); bd.update(); },
      null,
      null,
    ]);
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 5 · 2025수능29 — 두 정규곡선 X~N(20,25), Y~N(10,25)
     음영 P(15≤X≤20), P(15≤Y≤20) — 표준화하면 [0,1]+[1,2]=[0,2]
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q5', () => {
    const sig = 5;
    const norm = (m) => (x) => Math.exp(-((x - m) ** 2) / (2 * sig * sig)) / (sig * Math.sqrt(2 * Math.PI));
    const fX = norm(20), fY = norm(10);
    const b = PA.board('jxg-q5', [0, 0.105, 36, -0.02], {
      defaultAxes: { x: { ticks: { ticksDistance: 5, insertTicks: false } }, y: { visible: false } },
    });
    b.create('functiongraph', [fX, 4, 36], { strokeColor: C.primary, strokeWidth: 2.5 });
    b.create('functiongraph', [fY, -2, 26], { strokeColor: C.gold, strokeWidth: 2.5 });
    b.create('text', [22, 0.088, 'X ~ N(20, 5²)'], { fontSize: 13, color: C.primary });
    b.create('text', [3.5, 0.088, 'Y ~ N(10, 5²)'], { fontSize: 13, color: '#B8860B' });

    function shade(fn, x0, x1, color, op) {
      const pts = [[x0, 0]];
      for (let i = 0; i <= 40; i++) { const x = x0 + (x1 - x0) * i / 40; pts.push([x, fn(x)]); }
      pts.push([x1, 0]);
      return b.create('polygon', pts, { fillColor: color, fillOpacity: op, withLines: false,
        vertices: { visible: false }, highlight: false });
    }
    // P(15≤X≤20): 표준화 [0,1].  P(15≤Y≤20): 표준화 [1,2]
    const sX = shade(fX, 15, 20, C.primary, 0.28);
    const sY = shade(fY, 15, 20, C.gold, 0.30);
    b.create('text', [17.5, -0.012, '[15,20]'], { fontSize: 12, anchorX: 'middle', color: '#556' });
    // 표준화 화살표 설명
    b.create('text', [10, 0.066, () => 'P(15≤X≤20)=P(0≤Z≤1)'], { fontSize: 12, color: C.primary });
    b.create('text', [10, 0.058, () => 'P(15≤Y≤20)=P(1≤Z≤2)'], { fontSize: 12, color: '#B8860B' });
    b.create('text', [10, 0.046, () => '합 = P(0≤Z≤2) = 0.4772'], { fontSize: 13, color: C.accent, cssStyle:'font-weight:700;' });

    // 살짝 맥동(음영 강조) — 비-print만
    if (PA.skipAnim) return {};
    let handle = null;
    return {
      play() { handle = PA.loop({ from: 0.18, to: 0.42, dur: 1600,
        onUpdate(v){ sX.setAttribute({fillOpacity:v}); sY.setAttribute({fillOpacity:v}); b.update(); } }); },
      stop() { handle && handle.cancel(); },
    };
  });

  /* ── 부트스트랩 ── */
  PA.init();
})();
