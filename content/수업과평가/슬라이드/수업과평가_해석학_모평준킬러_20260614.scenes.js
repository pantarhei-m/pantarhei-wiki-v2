/* ════════════════════════════════════════════════════════════════
   해석학 모평 준킬러 변형 덱 — JSXGraph 장면 정의
   공용 로직은 pantarhei-anim.js(PA). 본문 수식은 $...$ (auto-render).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const C = PA.color;

  /* ──────────────────────────────────────────────────────────────
     장면 1 · 2024 6월 20 — g=∫₀ˣf, 최소(x=4) + 영점(x=3)
     f(x)=(x−4)(x−6/5),  g(x)=∫₀ˣf = x³/3 − (26/5)x²/2 + (24/5)x
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q1', ({ el }) => {
    const r = 6 / 5;
    const f = (x) => (x - 4) * (x - r);
    const g = (x) => x ** 3 / 3 - (4 + r) * x ** 2 / 2 + 4 * r * x;
    const b = PA.board('jxg-q1', [-0.8, 5.2, 6.2, -3.2], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    // g 와 |g|
    b.create('functiongraph', [g, -0.7, 6.1], { strokeColor: C.primary, strokeWidth: 3 });
    const absG = b.create('functiongraph', [(x) => Math.abs(g(x)), 1, 6.1],
      { strokeColor: C.gold, strokeWidth: 2.5, dash: 2, visible: false });
    // 최소점 x=4, 영점 x=3
    const pMin = b.create('point', [4, g(4)], { name: 'x=4 (최소)', size: 5, fixed: true,
      fillColor: C.accent, strokeColor: C.accent, label: { fontSize: 14, offset: [8, -16] }, visible: false });
    const pZero = b.create('point', [3, 0], { name: 'x=3 (g=0)', size: 5, fixed: true,
      fillColor: C.green, strokeColor: C.green, label: { fontSize: 14, offset: [8, 16] }, visible: false });
    b.create('line', [[1, 0], [2, 0]], { strokeColor: '#C7CFE0', strokeWidth: 1, straightFirst: true, straightLast: true });

    // 프래그먼트: 0 step1(최소) / 2 step2(영점+|g|) / 4 step3
    PA.fragments(el, [
      (on) => { pMin.setAttribute({ visible: on }); b.update(); },
      null,
      (on) => { pZero.setAttribute({ visible: on }); absG.setAttribute({ visible: on }); b.update(); },
      null,
      null,
    ]);
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 2 · 2022 6월 20 — a 슬라이더로 극값 개수 (부호변화점 3,5,a)
     g'=f'·A, 부호변화 후보 {3,5,a}. a∈{3,5}일 때만 극값 1개.
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q2', () => {
    const b = PA.board('jxg-q2', [-1, 3.4, 9, -2.6], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { visible: false } },
    });
    // 고정 부호변화점 3, 5
    [3, 5].forEach((x) => b.create('point', [x, 0], { name: `${x}`, size: 5, fixed: true,
      fillColor: C.primary, strokeColor: C.primary, label: { fontSize: 15, offset: [-4, 20] } }));
    const slider = b.create('slider', [[0, 2.7], [8, 2.7], [-0.5, 0, 8]], {
      name: 'a', snapWidth: 0.01, strokeColor: C.gold, fillColor: C.gold,
      label: { fontSize: 16 } });
    const A = () => slider.Value();
    const pa = b.create('point', [() => A(), 0], { name: 'a', size: 6, fixed: true,
      fillColor: C.gold, strokeColor: C.gold, label: { fontSize: 15, offset: [-4, -22] } });

    // 극값 개수: 부호변화점 {3,5,a} 중 서로 다른 값의 개수가 그대로 극값 개수
    //  (a가 3 또는 5와 겹치면 그 점은 변화 죽어 개수 -1)
    const EPS = 0.06;
    const count = () => {
      const near3 = Math.abs(A() - 3) < EPS, near5 = Math.abs(A() - 5) < EPS;
      if (near3 || near5) return 1;   // 겹침 → 한 변화 소멸
      return 3;
    };
    b.create('text', [-0.8, 2.9, () => {
      const n = count();
      return `극값 개수: ${n}` + (n === 1 ? '  ✓ (오직 하나!)' : '');
    }], { fontSize: 18, cssStyle: 'font-weight:700;',
          color: () => (count() === 1 ? C.green : C.accent) });
    // 부호 띠 시각화: 세 점으로 나뉜 구간에 + / − 교대 표시 (도식)
    b.create('text', [3.7, -2.1, '※ {3, 5, a} 세 부호변화점'], { fontSize: 13, color: '#778' });

    function setA(v) { slider.setValue(v); b.update(); }
    if (PA.skipAnim) { setA(3); return {}; }   // print: a=3 (극값 1개) 상태

    let handle = null, timer = null, paused = false;
    slider.on('drag', () => { paused = true; handle && handle.cancel(); clearTimeout(timer); b.update(); });
    // 데모: a를 0→8 훑되 3,5 근처에서 잠깐 멈춰 "1개" 강조
    const stops = [[0, 3, 2200], [3, 3, 900], [3, 5, 2000], [5, 5, 900], [5, 8, 2200]];
    function seq(i) {
      if (paused) return;
      if (i >= stops.length) { timer = setTimeout(() => { if (!paused) { setA(0); seq(0); } }, 1200); return; }
      const [from, to, dur] = stops[i];
      handle = PA.tween({ from, to, dur, ease: 'linear',
        onUpdate: setA, onDone() { if (!paused) seq(i + 1); } });
    }
    return { play() { paused = false; setA(0); seq(0); },
             stop() { paused = true; handle && handle.cancel(); clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 3 · 2024 6월 22 — 창문 (k, k+3/2) 슬라이딩 + 정수 k 점등
     f(x)=x³+4x² (a=−2), 극점 0 과 −8/3. 구간 내부에 극점 → 비단조.
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q3', () => {
    const f = (x) => x ** 3 + 4 * x ** 2;
    const TURN = [0, -8 / 3];
    const K0 = -5, K1 = 0.5;
    const b = PA.board('jxg-q3', [-5.2, 7.0, 1.6, -3.0], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 2, insertTicks: false } } },
    });
    b.create('functiongraph', [f, -5.1, 1.5], { strokeColor: C.primary, strokeWidth: 3 });
    TURN.forEach((x) => b.create('point', [x, f(x)], { name: '', size: 4, fixed: true,
      fillColor: C.secondary, strokeColor: C.secondary }));
    b.create('text', [-5.0, 6.4, '극점 x = 0,  −8/3'], { fontSize: 14, color: C.secondary });

    const slider = b.create('slider', [[-5, -2.4], [0.5, -2.4], [K0, K0, K1]], {
      name: 'k', snapWidth: 0.01, strokeColor: C.primary, fillColor: C.gold, label: { fontSize: 15 } });
    const K = () => slider.Value();
    const contains = () => TURN.some((p) => K() < p && p < K() + 1.5);  // 내부에 극점?
    // 창문 띠
    b.create('polygon',
      [[() => K(), -3], [() => K() + 1.5, -3], [() => K() + 1.5, 7], [() => K(), 7]],
      { fillColor: () => (contains() ? C.gold : '#9AA6BC'),
        fillOpacity: () => (contains() ? 0.22 : 0.10),
        withLines: false, vertices: { visible: false } });
    b.create('text', [-5.0, 5.6, () => contains()
        ? `구간 (${K().toFixed(2)}, ${(K()+1.5).toFixed(2)}) — 극점 내부 ✓ 비단조`
        : `구간 (${K().toFixed(2)}, ${(K()+1.5).toFixed(2)}) — 단조 (조건 X)`],
      { fontSize: 14, cssStyle: 'font-weight:700;',
        color: () => (contains() ? C.green : '#778') });

    // 정수 k 점등: 유효한 정수(−4,−3,−1)를 x축 위에 표시
    const VALID = new Set([-4, -3, -1]);
    for (let k = -5; k <= 0; k++) {
      const valid = VALID.has(k);
      b.create('point', [k, 0], { name: () => (valid ? `k=${k}` : ''), size: valid ? 5 : 3, fixed: true,
        fillColor: valid ? C.accent : '#C7CFE0', strokeColor: valid ? C.accent : '#C7CFE0',
        label: { fontSize: 13, offset: [-6, -18] } });
    }
    b.create('text', [-5.0, 4.8, '유효 정수 k = −4, −3, −1  ⇒  곱 −12'],
      { fontSize: 13, color: C.accent });

    function setK(v) { slider.setValue(v); b.update(); }
    if (PA.skipAnim) { setK(-3); return {}; }   // print: k=−3 (극점 −8/3 품음)

    let handle = null, timer = null, paused = false;
    slider.on('drag', () => { paused = true; handle && handle.cancel(); clearTimeout(timer); b.update(); });
    function run() {
      setK(K0);
      handle = PA.tween({ from: K0, to: K1, dur: 8000, ease: 'linear',
        onUpdate: setK, onDone() { timer = setTimeout(() => { if (!paused) run(); }, 1400); } });
    }
    return { play() { paused = false; run(); },
             stop() { paused = true; handle && handle.cancel(); clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 4 · 2022 9월 22 — f 와 |f|: 단순근 코너 vs 이중근 접점
     f(x)=(x+1)²(x−2): 이중근 −1(매끄러움), 단순근 2(코너)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-q4', ({ el }) => {
    const f = (x) => (x + 1) ** 2 * (x - 2);
    const b = PA.board('jxg-q4', [-2.7, 5.2, 3.7, -3.2], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    b.create('functiongraph', [f, -2.6, 3.6], { strokeColor: C.primary, strokeWidth: 2.5 });
    const absF = b.create('functiongraph', [(x) => Math.abs(f(x)), -2.6, 3.6],
      { strokeColor: C.gold, strokeWidth: 3, visible: false });
    // 이중근 −1 (매끄러운 접점), 단순근 2 (코너)
    const pDouble = b.create('point', [-1, 0], { name: '이중근 −1', size: 5, fixed: true,
      fillColor: C.green, strokeColor: C.green, label: { fontSize: 13, offset: [-30, -20] }, visible: false });
    const pSimple = b.create('point', [2, 0], { name: '단순근 2 (코너)', size: 5, fixed: true,
      fillColor: C.accent, strokeColor: C.accent, label: { fontSize: 13, offset: [8, -20] }, visible: false });
    // g=0 네 근: q−3=−1, q−1=1, q=2, q+3=5  (q=2)
    const ROOTS = [-1, 1, 2, 5];
    const rootPts = ROOTS.map((x) => b.create('point', [x, 0], { name: '', size: 4, fixed: true,
      fillColor: C.secondary, strokeColor: C.secondary, visible: false }));

    // 0 path-cards(없음) / step1(0) D / step2(2) 코너+|f| / step3(4) 네 근
    PA.fragments(el, [
      (on) => { absF.setAttribute({ visible: on }); b.update(); },
      null,
      (on) => { pDouble.setAttribute({ visible: on }); pSimple.setAttribute({ visible: on }); b.update(); },
      null,
      (on) => { rootPts.forEach((p) => p.setAttribute({ visible: on })); b.update();
                if (on) b.create('text', [-2.5, 4.6, 'g=0 네 근: −1, 1, 2, 5 (합 7)'],
                  { fontSize: 14, color: C.secondary }); },
    ]);
    return {};
  });

  /* ── 부트스트랩 ── */
  PA.init();
})();
