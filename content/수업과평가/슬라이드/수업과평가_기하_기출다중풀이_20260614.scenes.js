/* ════════════════════════════════════════════════════════════════
   기하 기출 다중풀이 덱 — JSXGraph 장면 정의
   공용 로직 pantarhei-anim.js(PA). 본문 수식 $...$ (auto-render).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const C = PA.color;

  /* ──────────────────────────────────────────────────────────────
     장면 1 · 2024수능27 — 포물선 y²=8x, 초점 F(2,0), 준선 x=-2
     A=(16,8√2), B=(-2,8√2), C=(1,2√2), D=(4,-4√2)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q1', () => {
    const b = PA.board('jxg-q1', [-4, 13, 18, -9], {
      defaultAxes: { x: { ticks: { ticksDistance: 4, insertTicks: false } },
                     y: { ticks: { ticksDistance: 4, insertTicks: false } } },
    });
    b.create('functiongraph', [(x) => Math.sqrt(8 * x), 0, 17], { strokeColor: C.primary, strokeWidth: 2.5 });
    b.create('functiongraph', [(x) => -Math.sqrt(8 * x), 0, 17], { strokeColor: C.primary, strokeWidth: 2.5 });
    b.create('line', [[-2, -9], [-2, 13]], { strokeColor: C.gold, strokeWidth: 2, dash: 2, straightFirst:false, straightLast:false });
    b.create('text', [-3.6, 11.5, '준선 x=-2'], { fontSize: 13, color: '#B8860B' });
    const F = b.create('point', [2, 0], { name: 'F', size: 4, fixed: true, fillColor: C.accent, strokeColor: C.accent, label:{fontSize:14} });
    const A = [16, 8 * Math.SQRT2], B = [-2, 8 * Math.SQRT2], D = [4, -4 * Math.SQRT2], Cp = [1, 2 * Math.SQRT2];
    const mk = (p, nm, col, off) => b.create('point', p, { name: nm, size: 4, fixed: true,
      fillColor: col, strokeColor: col, label: { fontSize: 14, offset: off || [8, 6] } });
    mk(A, 'A', C.primary, [8,6]); mk(B, 'B', C.secondary, [-22,6]); mk(D, 'D', C.primary, [8,-6]); mk(Cp, 'C', '#B8860B', [8,8]);
    // 삼각형 ABD
    b.create('polygon', [A, B, D], { fillColor: C.accent, fillOpacity: 0.10, withLines: true,
      borders: { strokeColor: C.accent, strokeWidth: 2 }, vertices: { visible: false } });
    // 직선 BF (C,D 통과)
    b.create('line', [B, F], { strokeColor: '#778', strokeWidth: 1.5, dash: 1, straightFirst:false, straightLast:true });
    // 수선 AB (준선)
    b.create('segment', [A, B], { strokeColor: C.secondary, strokeWidth: 1.5, dash: 2 });
    b.create('text', [4.5, 11.8, 'AB = 18,  높이 = 12√2'], { fontSize: 13, color: C.accent });
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 2 · 2023수능28 — 쌍곡선 (a=9/8, b²=2a=9/4, b=3/2, c=5a/3=15/8)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q2', () => {
    const a = 9 / 8, b2 = 2 * a, bb = Math.sqrt(b2), c = 5 * a / 3;
    const h = bb * c / a; // A=(0,h)
    const bd = PA.board('jxg-q2', [-3.2, 3.4, 3.2, -2.2], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    // 쌍곡선 x²/a² − y²/b² = 1  (오른쪽·왼쪽 가지)
    const yhi = 2.6;
    bd.create('curve', [(t) => a * Math.cosh(t), (t) => bb * Math.sinh(t), -2, 2], { strokeColor: C.primary, strokeWidth: 2.5 });
    bd.create('curve', [(t) => -a * Math.cosh(t), (t) => bb * Math.sinh(t), -2, 2], { strokeColor: C.primary, strokeWidth: 2.5 });
    // 점근선 y=±(b/a)x
    [1, -1].forEach((s) => bd.create('line', [[0, 0], [a, s * bb]],
      { strokeColor: C.gold, strokeWidth: 1.3, dash: 2 }));
    bd.create('text', [1.9, 3.0, '점근선 y=±(b/a)x'], { fontSize: 12, color: '#B8860B' });
    // 초점·A·P·P'
    const F = [c, 0], Fp = [-c, 0], A = [0, h];
    const xP = (a * a + c * c) / (2 * c), yP = bb ** 3 / (2 * a * c);
    const P = [xP, yP], Pp = [-xP, yP];
    const mk = (p, nm, col, off) => bd.create('point', p, { name: nm, size: 4, fixed: true,
      fillColor: col, strokeColor: col, label: { fontSize: 13, offset: off || [6, 6] } });
    mk(F, 'F', C.accent, [6,-12]); mk(Fp, "F'", C.accent, [-18,-12]); mk(A, 'A', C.primary, [6,8]);
    mk(P, 'P', C.secondary, [8,2]); mk(Pp, "P'", C.secondary, [-20,2]);
    bd.create('line', [A, F], { strokeColor: '#556', strokeWidth: 1.6, straightFirst:false, straightLast:false });
    bd.create('line', [A, Fp], { strokeColor: '#556', strokeWidth: 1.6, straightFirst:false, straightLast:false });
    bd.create('segment', [P, Pp], { strokeColor: C.secondary, strokeWidth: 2 });
    bd.create('text', [-3.0, -1.9, 'AF ∥ 점근선 ⇒ 한 점 P'], { fontSize: 12, color: C.primary });
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 3 · 2026수능29 — 포물선(p=9, 준선 x=-9) + 타원(F,A,H 통과), s=1
     A=(1, 2√9·1=6), H=(-9,6), F=(9,0)
     타원 중심 h0=(s-p)/2=-4, 2a=3p-s=26 → a_e=13, F=(9,0) 우꼭짓점
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q3', () => {
    const p = 9, s = 1;
    const yA = 2 * Math.sqrt(p * s);  // =6
    const A = [s, yA], H = [-p, yA], F = [p, 0];
    const h0 = (s - p) / 2;           // -4
    const ae = (3 * p - s) / 2;       // 13
    // 타원: (x-h0)²/ae² + y²/be²=1, A 통과로 be² 결정
    const be2 = (yA * yA) / (1 - ((A[0] - h0) ** 2) / (ae * ae));
    const be = Math.sqrt(be2);
    const cc = Math.sqrt(ae * ae - be2); // 초점거리
    const B = [h0 + cc, 0];
    const bd = PA.board('jxg-q3', [-12, 9.5, 18, -8], {
      defaultAxes: { x: { ticks: { ticksDistance: 4, insertTicks: false } },
                     y: { ticks: { ticksDistance: 4, insertTicks: false } } },
    });
    // 포물선 y²=4·9·x → y=±6√(x/9)... y²=36x
    bd.create('functiongraph', [(x) => Math.sqrt(36 * x), 0, 17], { strokeColor: C.primary, strokeWidth: 2 });
    bd.create('functiongraph', [(x) => -Math.sqrt(36 * x), 0, 17], { strokeColor: C.primary, strokeWidth: 2 });
    bd.create('line', [[-9, -8], [-9, 9.5]], { strokeColor: C.gold, strokeWidth: 1.6, dash: 2, straightFirst:false, straightLast:false });
    bd.create('text', [-11.5, 8.3, '준선 x=-9'], { fontSize: 12, color: '#B8860B' });
    // 타원
    bd.create('curve', [(t) => h0 + ae * Math.cos(t), (t) => be * Math.sin(t), 0, 2 * Math.PI],
      { strokeColor: C.secondary, strokeWidth: 2 });
    // 점들
    const mk = (q, nm, col, off) => bd.create('point', q, { name: nm, size: 4, fixed: true,
      fillColor: col, strokeColor: col, label: { fontSize: 13, offset: off || [6, 6] } });
    mk(A, 'A', C.primary, [8,4]); mk(H, 'H', C.primary, [-16,4]); mk(F, 'F', C.accent, [6,-12]); mk(B, 'B', C.accent, [6,-12]);
    bd.create('polygon', [A, H, B], { fillColor: C.accent, fillOpacity: 0.10, withLines: true,
      borders: { strokeColor: C.accent, strokeWidth: 1.8 }, vertices: { visible: false } });
    bd.create('segment', [A, H], { strokeColor: C.secondary, strokeWidth: 1.5, dash: 2 });
    bd.create('text', [-3, -7.4, 'p=9, s=1 ⇒ k²=4·9·10=360'], { fontSize: 13, color: C.primary });
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 4 · 2024수능30 — 정삼각형 + D,E,F + P,Q,R 원 위 정렬
     A=(0,0),B=(4,0),C=(2,2√3); D=(1,0),E=(3.5,√3/2),F=(1.5,3√3/2)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q4', () => {
    const A = [0, 0], B = [4, 0], Cc = [2, 2 * Math.sqrt(3)];
    const D = [1, 0], E = [3.5, Math.sqrt(3) / 2], F = [1.5, 3 * Math.sqrt(3) / 2];
    const bd = PA.board('jxg-q4', [-1.5, 4.6, 5.5, -1.6], { keepaspectratio: true,
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } } });
    bd.create('polygon', [A, B, Cc], { fillColor: C.primary, fillOpacity: 0.05, withLines: true,
      borders: { strokeColor: C.primary, strokeWidth: 1.5 }, vertices: { visible: false } });
    [['A',A,[-14,-6]],['B',B,[8,-6]],['C',Cc,[8,6]]].forEach(([nm,q,o]) =>
      bd.create('point', q, { name: nm, size: 3, fixed: true, fillColor: C.primary, strokeColor: C.primary, label:{fontSize:13,offset:o} }));
    // D,E,F 원(반지름 1)
    [['D',D],['E',E],['F',F]].forEach(([nm,q]) => {
      bd.create('point', q, { name: nm, size: 3, fixed: true, fillColor: '#778', strokeColor: '#778', label:{fontSize:12} });
      bd.create('circle', [q, 1], { strokeColor: C.gold, strokeWidth: 1, dash: 1, fillOpacity: 0 });
    });
    // 단위벡터 방향 θ (회전), P,Q,R = D,E,F + e
    const st = { th: PA.skipAnim ? 0.9 : 0.4 };
    const e = () => [Math.cos(st.th), Math.sin(st.th)];
    const P = () => [D[0] + e()[0], D[1] + e()[1]];
    const Q = () => [E[0] + e()[0], E[1] + e()[1]];
    const R = () => [F[0] + e()[0], F[1] + e()[1]];
    const pP = bd.create('point', [() => P()[0], () => P()[1]], { name: 'P', size: 4, fillColor: C.accent, strokeColor: C.accent, label:{fontSize:13} });
    const pQ = bd.create('point', [() => Q()[0], () => Q()[1]], { name: 'Q', size: 4, fillColor: C.accent, strokeColor: C.accent, label:{fontSize:13} });
    const pR = bd.create('point', [() => R()[0], () => R()[1]], { name: 'R', size: 4, fillColor: C.accent, strokeColor: C.accent, label:{fontSize:13} });
    bd.create('polygon', [pP, pQ, pR], { fillColor: C.accent, fillOpacity: 0.16, withLines: true,
      borders: { strokeColor: C.accent, strokeWidth: 2 }, vertices: { visible: false } });
    // 단위벡터 화살표
    [D,E,F].forEach((q) => bd.create('arrow', [q, [() => q[0]+e()[0], () => q[1]+e()[1]]],
      { strokeColor: C.secondary, strokeWidth: 1.5 }));
    bd.create('text', [-1.4, 4.3, '세 단위벡터 같은 방향 ⇒ △PQR ≅ △DEF (넓이 7√3/4)'],
      { fontSize: 12, color: C.primary });

    if (PA.skipAnim) return {};
    let handle = null;
    return { play() { handle = PA.loop({ from: 0, to: 2 * Math.PI, dur: 7000, ease: 'linear',
        onUpdate(v){ st.th = v; bd.update(); } }); },
      stop() { handle && handle.cancel(); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 5 · 2023수능30 — 단면(현 AB)으로 P 찾기 + 정사영 각
     단면: 원 반지름 6 중심 O, A=(0,6√2), B=(6,0), P=(2,4√2) (t=1/3)
     접평면 α ⊥ OP. △PQR 평면(z일정)과 α 사잇각 cosθ=2√2/3
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q5', () => {
    const O = [0, 0], A = [0, 6 * Math.SQRT2], B = [6, 0], P = [2, 4 * Math.SQRT2];
    const bd = PA.board('jxg-q5', [-7.5, 9.5, 7.5, -7.5], { keepaspectratio: true,
      defaultAxes: { x: { ticks: { ticksDistance: 3, insertTicks: false } },
                     y: { ticks: { ticksDistance: 3, insertTicks: false } } } });
    // 구의 단면 원 (반지름 6)
    bd.create('circle', [O, 6], { strokeColor: C.primary, strokeWidth: 2, fillColor: C.secondary, fillOpacity: 0.04 });
    const mk = (q, nm, col, off) => bd.create('point', q, { name: nm, size: 4, fixed: true,
      fillColor: col, strokeColor: col, label: { fontSize: 14, offset: off || [8, 4] } });
    mk(O, 'O', '#778', [-6,-14]); mk(A, 'A', C.primary, [-16,2]); mk(B, 'B', C.primary, [8,-6]); mk(P, 'P', C.accent, [10,2]);
    // 현 AB, OP, 접평면 α(P에서 OP에 수직인 직선=단면상의 접선)
    bd.create('segment', [A, B], { strokeColor: '#556', strokeWidth: 1.6 });
    bd.create('arrow', [O, P], { strokeColor: C.gold, strokeWidth: 2 });
    bd.create('text', [2.4, 4.9, 'OP'], { fontSize: 12, color: '#B8860B' });
    // 접선 (α의 단면): P에서 OP에 수직
    const perp = [-P[1], P[0]];
    bd.create('line', [[P[0] - perp[0]*0.8, P[1] - perp[1]*0.8], [P[0] + perp[0]*0.8, P[1] + perp[1]*0.8]],
      { strokeColor: C.accent, strokeWidth: 1.8, dash: 1 });
    bd.create('text', [3.6, 7.2, 'α: 접평면 (⊥ OP)'], { fontSize: 12, color: C.accent });
    // PQR 평면 단면(수평선 z=const → 단면상 P를 지나는 수평선)
    bd.create('line', [[-7.5, P[1]], [7.5, P[1]]], { strokeColor: C.secondary, strokeWidth: 1.2, dash: 2, straightFirst:false, straightLast:false });
    bd.create('text', [-7.2, P[1]+0.5, 'PQR 평면 (∥ BCD)'], { fontSize: 11, color: C.secondary });
    bd.create('text', [-7.2, -6.6, 'P는 A에서 1/3 (t=1/3) · cosθ = 2√2/3 ⇒ k²=24'],
      { fontSize: 12, color: C.primary });
    return {};
  });

  /* ── 부트스트랩 ── */
  PA.init();
})();
