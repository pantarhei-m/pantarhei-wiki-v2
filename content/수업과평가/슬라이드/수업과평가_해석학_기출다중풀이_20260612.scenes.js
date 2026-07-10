/* ════════════════════════════════════════════════════════════════
   해석학 기출 다중풀이 덱 — JSXGraph 장면 정의
   공용 로직은 pantarhei-anim.js(PA)에, 이 파일은 문항별 장면만.
   각 장면: PA.scene(슬라이드 셀렉터, ({el}) => ({play, stop}))
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const C = PA.color;

  /* ──────────────────────────────────────────────────────────────
     장면 1 · 2025 수능 21 — 근의 사상 T(α)=2α+1 발산
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p1', () => {
    const b = PA.board('jxg-map', [-7.5, 3.2, 9.5, -3.2], {
      defaultAxes: { x: { ticks: { insertTicks: false, ticksDistance: 2 } },
                     y: { visible: false } },
    });
    // 고정점 -1
    b.create('point', [-1, 0], { name: '-1 (고정점)', size: 6, fillColor: C.gold,
      strokeColor: C.gold, fixed: true, label: { fontSize: 15, offset: [-30, -22] } });
    b.create('text', [3.2, 2.6, 'T(α) = 2α + 1'], { fontSize: 18, color: C.primary, fixed: true });

    const orbits = [[0.6, 2.2, 5.4], [-2.2, -3.4, -5.8]]; // 시작점별 반복 궤도
    const marks = [], arrows = [];
    const dot = b.create('point', [0.6, 0], { name: '', size: 5,
      fillColor: C.accent, strokeColor: C.accent, fixed: true, visible: !PA.skipAnim });

    function staticFinal() {            // print/축소모션: 전 궤도 정적 표시
      orbits.forEach((o) => {
        o.forEach((x, i) => {
          marks.push(b.create('point', [x, 0], { name: '', size: 4,
            fillColor: C.accent, strokeColor: C.accent, fixed: true }));
          if (i < o.length - 1) drawArrow(x, o[i + 1]);
        });
      });
      b.update();
    }
    function drawArrow(x1, x2) {
      const mid = (x1 + x2) / 2, h = 0.9 + Math.abs(x2 - x1) * 0.12;
      arrows.push(b.create('curve',
        [(t) => x1 + (x2 - x1) * t, (t) => h * Math.sin(Math.PI * t), 0, 1],
        { strokeColor: C.secondary, strokeWidth: 2, dash: 1, lastArrow: true }));
    }
    if (PA.skipAnim) { staticFinal(); return {}; }

    let handle = null, timer = null;
    function clearOrbit() {
      marks.forEach((m) => b.removeObject(m)); arrows.forEach((a) => b.removeObject(a));
      marks.length = 0; arrows.length = 0;
    }
    function hop(orbit, i, done) {
      if (i >= orbit.length - 1) return done();
      const x1 = orbit[i], x2 = orbit[i + 1], h = 0.9 + Math.abs(x2 - x1) * 0.12;
      drawArrow(x1, x2);
      handle = PA.tween({ from: 0, to: 1, dur: 900, onUpdate(p) {
          dot.setPosition(JXG.COORDS_BY_USER, [x1 + (x2 - x1) * p, h * Math.sin(Math.PI * p)]);
          b.update();
        }, onDone() {
          marks.push(b.create('point', [x2, 0], { name: '', size: 4,
            fillColor: C.accent, strokeColor: C.accent, fixed: true }));
          hop(orbit, i + 1, done);
        } });
    }
    function playOrbit(k) {
      const o = orbits[k % orbits.length];
      dot.setPosition(JXG.COORDS_BY_USER, [o[0], 0]);
      marks.push(b.create('point', [o[0], 0], { name: '', size: 4,
        fillColor: C.accent, strokeColor: C.accent, fixed: true }));
      b.update();
      hop(o, 0, () => { timer = setTimeout(() => { if (k % 2 === 1) clearOrbit(); playOrbit(k + 1); }, 1400); });
    }
    return {
      play() { clearOrbit(); playOrbit(0); },
      stop() { handle && handle.cancel(); clearTimeout(timer); },
    };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 2 · 2022 수능 22 — 창문 [t, t+2] 슬라이딩 + g(t) 추적
     f(x) = ½x³ − 3x² + 9/2·x − 1,  f'의 근: 1, 3
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p2b', () => {
    const f = (x) => 0.5 * x ** 3 - 3 * x ** 2 + 4.5 * x - 1;
    const ROOTS = [1, 3];
    const T0 = -2.4, T1 = 4.2;                       // 슬라이딩 범위
    const top = PA.board('jxg-win-top', [-2.7, 3.6, 5.9, -3.4]);
    const bot = PA.board('jxg-win-bot', [-2.7, 2.9, 5.9, -0.9], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    top.create('functiongraph', [f, -2.6, 5.8], { strokeColor: C.primary, strokeWidth: 3 });

    const slider = top.create('slider', [[-2, 3.1], [4, 3.1], [T0, T0, T1]], {
      name: 't', snapWidth: 0.01, strokeColor: C.primary, fillColor: C.secondary,
      label: { fontSize: 15 } });
    const T = () => slider.Value();
    const inWin = (x) => T() <= x && x <= T() + 2;
    const gOf = (t) => ROOTS.reduce((n, r) => n + (t <= r && r <= t + 2 ? 1 : 0), 0);

    // 창문 띠 + 임계점 점등
    top.create('polygon',
      [[() => T(), -3.4], [() => T() + 2, -3.4], [() => T() + 2, 3.6], [() => T(), 3.6]],
      { fillColor: C.gold, fillOpacity: 0.16, withLines: false, vertices: { visible: false } });
    [[1, 'α = 1'], [3, 'β = 3']].forEach(([r, nm]) => {
      top.create('point', [r, 0], { name: nm, size: 5, fixed: true,
        fillColor: () => (inWin(r) ? C.accent : '#B9C2D6'),
        strokeColor: () => (inWin(r) ? C.accent : '#B9C2D6'),
        label: { fontSize: 14, offset: [-12, 18] } });
      top.create('point', [r, f(r)], { name: '', size: 3, fixed: true,
        fillColor: C.secondary, strokeColor: C.secondary });
    });
    top.create('text', [-2.3, 2.5, () => `g(t) = ${gOf(T())}`],
      { fontSize: 22, color: C.accent, cssStyle: 'font-weight:700;' });

    // g(t) 계단 — 진행분만 그린다 (T까지 클리핑, print에서는 전체)
    const CLIP = PA.skipAnim ? () => 99 : T;
    const segs = [[-2.7, -1, 0], [-1, 1, 1], [1, 3, 1], [3, 5.9, 0]];
    segs.forEach(([a, bx, y]) => {
      bot.create('curve', [(u) => a + (Math.min(bx, Math.max(CLIP(), a)) - a) * u, () => y, 0, 1],
        { strokeColor: C.primary, strokeWidth: 3 });
    });
    bot.create('point', [1, 2], { name: '(1, 2)', size: 4, fixed: true,
      fillColor: () => (T() >= 1 ? C.accent : 'transparent'),
      strokeColor: () => (T() >= 1 ? C.accent : 'transparent'),
      label: { fontSize: 14, offset: [10, 10],
               visible: () => T() >= 1 } });
    bot.create('point', [() => Math.min(T(), 5.8), () => gOf(Math.min(T(), 5.8))],
      { name: '', size: 5, fillColor: C.gold, strokeColor: C.gold });
    bot.create('text', [4.0, 2.45, 'g(t) = 2 는 t = 1 한 점뿐'],
      { fontSize: 15, color: C.primary });

    function setT(v) { slider.setValue(v); top.update(); bot.update(); }
    if (PA.skipAnim) { setT(1.0); return {}; }       // print: g=2 순간 고정

    let handle = null, timer = null, paused = false;
    slider.on('drag', () => { paused = true; handle && handle.cancel(); clearTimeout(timer); top.update(); bot.update(); });
    function run() {
      setT(T0);
      handle = PA.tween({ from: T0, to: T1, dur: 9000, ease: 'linear',
        onUpdate: setT,
        onDone() { timer = setTimeout(() => { if (!paused) run(); }, 1200); } });
    }
    return {
      play() { paused = false; run(); },
      stop() { paused = true; handle && handle.cancel(); clearTimeout(timer); },
    };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 3 · 2022 수능 22 — α = 1 vs α = 2 케이스 판정
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p2c', ({ el }) => {
    const f1 = (x) => 0.5 * x ** 3 - 3 * x ** 2 + 4.5 * x - 1;   // α = 1 (생존)
    const f2 = (x) => 0.5 * x ** 3 - 4.5 * x ** 2 + 12 * x - 6;  // α = 2 (탈락)
    const b = PA.board('jxg-case', [-1.2, 7.2, 5.9, -7.2]);
    b.create('functiongraph', [f1, -1.1, 5.8], { strokeColor: C.primary, strokeWidth: 3 });
    b.create('line', [[0, 1], [1, 1]], { strokeColor: C.primary, strokeWidth: 1, dash: 2 });
    [[1, 1], [4, 1]].forEach((p) => b.create('point', p,
      { name: '', size: 4, fixed: true, fillColor: C.primary, strokeColor: C.primary }));
    const okDot = b.create('point', [0, -1], { name: 'f(0) = -1 ✓', size: 5, fixed: true,
      fillColor: C.green, strokeColor: C.green, label: { fontSize: 15, offset: [12, -6] }, visible: false });

    const g2 = b.create('functiongraph', [f2, -1.1, 5.8],
      { strokeColor: '#9AA6BC', strokeWidth: 2, dash: 2, visible: false });
    const l2 = b.create('line', [[0, 2], [1, 2]],
      { strokeColor: '#9AA6BC', strokeWidth: 1, dash: 2, visible: false });
    const badDot = b.create('point', [0, -6], { name: 'f(0) = -6 ✗', size: 5, fixed: true,
      fillColor: C.accent, strokeColor: C.accent, label: { fontSize: 15, offset: [12, -6] }, visible: false });

    // 프래그먼트: 0 step4 / 1 line / 2 step5 / 3 line / 4 step6 / 5 badges
    PA.fragments(el, [
      null, null,
      (on) => { [g2, l2, badDot].forEach((o) => o.setAttribute({ visible: on })); b.update(); },
      null,
      (on) => {
        g2.setAttribute({ strokeOpacity: on ? 0.25 : 1 });
        okDot.setAttribute({ visible: on });
        b.update();
      },
      null,
    ]);
    return {};
  });

  /* ──────────────────────────────────────────────────────────────
     장면 4 · 2023 수능 22 — 현의 기울기 = 접선의 기울기 (MVT)
     f(x) = x³ − 6x² + 12x − 3,  g(x) = 2 + √((x²−5x+7)/3)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p3', () => {
    const f = (x) => x ** 3 - 6 * x ** 2 + 12 * x - 3;
    const fp = (x) => 3 * (x - 2) ** 2;
    const gx = (x) => 2 + Math.sqrt((x * x - 5 * x + 7) / 3);
    const b = PA.board('jxg-mvt', [-0.6, 15.5, 4.9, -5.5]);
    b.create('functiongraph', [f, -0.5, 4.8], { strokeColor: C.primary, strokeWidth: 3 });
    b.create('point', [1, f(1)], { name: 'A(1, f(1))', size: 5, fixed: true,
      fillColor: C.primary, strokeColor: C.primary, label: { fontSize: 14, offset: [-58, 12] } });

    const st = { x: 3.6 };
    const B = b.create('point', [() => st.x, () => f(st.x)], { name: 'B', size: 5,
      fillColor: C.accent, strokeColor: C.accent, label: { fontSize: 14, offset: [10, -4] } });
    b.create('segment', [[1, f(1)], B], { strokeColor: C.accent, strokeWidth: 2, dash: 2 });
    const Cpt = b.create('point', [() => gx(st.x), () => f(gx(st.x))],
      { name: 'g(x)', size: 5, fillColor: C.gold, strokeColor: C.gold,
        label: { fontSize: 14, offset: [10, -16] } });
    b.create('curve', [
      (u) => gx(st.x) + (u - 0.5) * 1.7,
      (u) => f(gx(st.x)) + fp(gx(st.x)) * (u - 0.5) * 1.7, 0, 1,
    ], { strokeColor: C.gold, strokeWidth: 2.5 });
    b.create('text', [0.0, 13.8, () => {
      const m = (f(st.x) - f(1)) / (st.x - 1);
      return `현 AB 기울기 = 접선 기울기 = ${m.toFixed(2)}`;
    }], { fontSize: 16, color: C.primary, cssStyle: 'font-weight:700;' });

    if (PA.skipAnim) { st.x = 4.0; b.update(); return {}; }
    let handle = null;
    return {
      play() {
        handle = PA.loop({ from: 1.45, to: 4.45, dur: 5200,
          onUpdate(v) { st.x = v; b.update(); } });
      },
      stop() { handle && handle.cancel(); },
    };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 5 · 2024 수능 22 — 정수 격자 부호와 근의 이동
     위반 배치 (근 −0.45, 0.55, 1.7) → 합법 배치 (−5/8, 0, 1)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p4', () => {
    const BAD = [-0.45, 0.55, 1.7], GOOD = [-0.625, 0, 1];
    const st = { p: 0 }; // 0 = BAD, 1 = GOOD 보간
    const root = (i) => BAD[i] + (GOOD[i] - BAD[i]) * st.p;
    const f = (x) => (x - root(0)) * (x - root(1)) * (x - root(2));
    const b = PA.board('jxg-grid', [-3.3, 4.2, 3.5, -3.6]);
    b.create('functiongraph', [f, -3.2, 3.4], { strokeColor: C.primary, strokeWidth: 3 });

    const sgnColor = (v) => (Math.abs(v) < 1e-9 ? C.gold : v > 0 ? C.green : C.accent);
    for (let k = -3; k <= 3; k++) {
      b.create('point', [k, () => Math.max(-3.4, Math.min(4.0, f(k)))], {
        name: '', size: 5, fixed: true,
        fillColor: () => sgnColor(f(k)), strokeColor: () => sgnColor(f(k)) });
      b.create('segment', [[k, 0], [k, () => Math.max(-3.4, Math.min(4.0, f(k)))]],
        { strokeColor: '#C7CFE0', strokeWidth: 1, dash: 1 });
    }
    const viol = () => {
      for (let k = -2; k <= 2; k++) if (f(k - 1) * f(k + 1) < -1e-9) return k;
      return null;
    };
    b.create('text', [-3.0, 3.6, () => {
      const k = viol();
      return k === null ? '✓ 모든 정수 k:  f(k−1)f(k+1) ≥ 0'
                        : `✗ 위반!  k = ${k}:  f(${k - 1})f(${k + 1}) < 0`;
    }], { fontSize: 17, color: () => (viol() === null ? C.green : C.accent),
          cssStyle: 'font-weight:700;' });
    b.create('text', [1.1, -3.2, () => `근: ${root(0).toFixed(2)}, ${root(1).toFixed(2)}, ${root(2).toFixed(2)}`],
      { fontSize: 13, color: '#667' });

    if (PA.skipAnim) { st.p = 1; b.update(); return {}; }
    let handle = null, timer = null;
    function cycle() {
      st.p = 0; b.update();
      timer = setTimeout(() => {
        handle = PA.tween({ from: 0, to: 1, dur: 2600,
          onUpdate(v) { st.p = v; b.update(); },
          onDone() { timer = setTimeout(cycle, 2600); } });
      }, 2200);
    }
    return { play: cycle, stop() { handle && handle.cancel(); clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 6 · 2024 미적 29 — 부분합 수렴 (r = −½, s = ¼)
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p5', () => {
    const SA = (n) => (1 - (-0.5) ** n) / 1.5;   // → 2/3
    const SB = (n) => (1 - 0.25 ** n) / 0.75;    // → 4/3
    const b = PA.board('jxg-series', [-0.6, 1.75, 14.8, -0.35], {
      defaultAxes: { x: { ticks: { ticksDistance: 2, insertTicks: false } },
                     y: { ticks: { ticksDistance: 0.5, insertTicks: false } } },
    });
    b.create('line', [[0, 2 / 3], [1, 2 / 3]], { strokeColor: C.primary, strokeWidth: 1, dash: 2 });
    b.create('line', [[0, 4 / 3], [1, 4 / 3]], { strokeColor: C.gold, strokeWidth: 1, dash: 2 });
    b.create('text', [13.2, 0.58, 'a: 2/3'], { fontSize: 14, color: C.primary });
    b.create('text', [13.2, 1.42, 'b: 4/3'], { fontSize: 14, color: C.gold });

    const st = { n: 14 };
    for (let n = 1; n <= 14; n++) {
      b.create('point', [n, SA(n)], { name: '', size: 3,
        fillColor: C.primary, strokeColor: C.primary, fixed: true,
        visible: () => n <= st.n });
      b.create('point', [n, SB(n)], { name: '', size: 3,
        fillColor: C.gold, strokeColor: C.gold, fixed: true,
        visible: () => n <= st.n });
    }
    if (PA.skipAnim) return {};
    let handle = null, timer = null;
    function run() {
      handle = PA.tween({ from: 1, to: 14, dur: 4200, ease: 'linear',
        onUpdate(v) { st.n = Math.floor(v); b.update(); },
        onDone() { timer = setTimeout(run, 1800); } });
    }
    return { play: run, stop() { handle && handle.cancel(); clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 7 · 2024 미적 30 — 접선 스위프와 관통점
     f(x) = ±½sin²x (구간별 부호),  f'(x) = |sin x|cos x
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p6', () => {
    const f = (x) => (Math.floor(x / Math.PI) % 2 === 0 ? 0.5 : -0.5) * Math.sin(x) ** 2;
    const fp = (x) => Math.abs(Math.sin(x)) * Math.cos(x);
    const PTS = [Math.PI / 4, 3 * Math.PI / 4, Math.PI, 5 * Math.PI / 4, 7 * Math.PI / 4, 2 * Math.PI];
    const LBL = ['a₁', 'a₂', 'a₃', 'a₄', 'a₅', 'a₆'];
    const st = { a: 0.2, hit: PA.skipAnim ? PTS.length : 0 };

    const b = PA.board('jxg-sweep', [-0.45, 0.95, 7.05, -0.95], {
      defaultAxes: { x: { ticks: { ticksDistance: Math.PI / 4, insertTicks: false,
        generateLabelText: () => '' } }, y: { ticks: { ticksDistance: 0.5, insertTicks: false } } },
    });
    b.create('functiongraph', [f, 0, 6.9], { strokeColor: C.primary, strokeWidth: 3 });
    PTS.forEach((x, i) => {
      b.create('point', [x, f(x)], { name: LBL[i], size: () => (st.hit > i ? 5 : 3), fixed: true,
        fillColor: () => (st.hit > i ? C.accent : '#B9C2D6'),
        strokeColor: () => (st.hit > i ? C.accent : '#B9C2D6'),
        label: { fontSize: 15, offset: [-8, i % 2 ? -20 : 20],
                 visible: () => st.hit > i } });
    });
    b.create('point', [() => st.a, () => f(st.a)],
      { name: '', size: 5, fillColor: C.gold, strokeColor: C.gold });
    b.create('curve', [
      (u) => st.a + (u - 0.5) * 2.4,
      (u) => f(st.a) + fp(st.a) * (u - 0.5) * 2.4, 0, 1,
    ], { strokeColor: C.gold, strokeWidth: 2.5 });
    b.create('text', [0.2, 0.82, () => `a = ${(st.a / Math.PI).toFixed(2)}π   관통 ${Math.min(st.hit, 6)} / 6`],
      { fontSize: 17, color: C.primary, cssStyle: 'font-weight:700;' });

    if (PA.skipAnim) { st.a = 2 * Math.PI; b.update(); return {}; }
    let handle = null, timer = null;
    function run() {
      st.hit = 0;
      handle = PA.tween({ from: 0.2, to: 6.6, dur: 9000, ease: 'linear',
        onUpdate(v) {
          st.a = v;
          while (st.hit < PTS.length && v >= PTS[st.hit]) st.hit++;
          b.update();
        },
        onDone() { timer = setTimeout(run, 2000); } });
    }
    return { play: run, stop() { handle && handle.cancel(); clearTimeout(timer); } };
  });

  /* ──────────────────────────────────────────────────────────────
     장면 8 · 2022 미적 30 — 역함수 넓이 대칭 (프래그먼트 동기)
     f: [1,2] 1+(x−1)³ · [2,4] 2+2·∛((x−2)/2) · [4,8] 4+4((x−4)/4)³
     ────────────────────────────────────────────────────────────── */
  PA.scene('#s-p7', ({ el }) => {
    const f = (x) => x <= 2 ? 1 + (x - 1) ** 3
            : x <= 4 ? 2 + 2 * Math.cbrt((x - 2) / 2)
            : 4 + 4 * ((x - 4) / 4) ** 3;
    const g = (x) => x <= 2 ? 1 + Math.cbrt(x - 1)
            : x <= 4 ? 2 + 2 * ((x - 2) / 2) ** 3
            : 4 + 4 * Math.cbrt((x - 4) / 4);
    const b = PA.board('jxg-inv', [-0.8, 9.4, 9.8, -0.8], {
      defaultAxes: { x: { ticks: { ticksDistance: 1, insertTicks: false } },
                     y: { ticks: { ticksDistance: 1, insertTicks: false } } },
    });
    b.create('line', [[0, 0], [1, 1]], { strokeColor: '#B9C2D6', strokeWidth: 1.5, dash: 2 });
    b.create('functiongraph', [f, 1, 8], { strokeColor: C.primary, strokeWidth: 3 });
    b.create('functiongraph', [g, 1, 8], { strokeColor: C.gold, strokeWidth: 3 });
    b.create('text', [7.6, 8.7, 'y = f(x)'], { fontSize: 15, color: C.primary });
    b.create('text', [8.3, 5.6, 'y = g(x)'], { fontSize: 15, color: C.gold });

    function area(fn, x0, x1, opts) {        // 곡선 아래 영역 폴리곤
      const pts = [[x0, 0]];
      for (let i = 0; i <= 40; i++) { const x = x0 + (x1 - x0) * i / 40; pts.push([x, fn(x)]); }
      pts.push([x1, 0]);
      return b.create('polygon', pts, Object.assign({
        withLines: false, vertices: { visible: false }, fillOpacity: 0, highlight: false }, opts));
    }
    const diag = [[1, 1], [2, 2], [4, 4], [8, 8]].map(([x, y]) =>
      b.create('point', [x, y], { name: `(${x},${y})`, size: 4, fixed: true,
        fillColor: C.green, strokeColor: C.green, visible: false,
        label: { fontSize: 13, offset: [-34, 12] } }));
    const regG  = area(g, 1, 8, { fillColor: C.gold });                 // 목표 ∫g
    const regF2 = area(f, 1, 2, { fillColor: C.secondary });            // ∫₁²f (직사각형 항등식)
    const rect  = b.create('polygon', [[0, 0], [2, 0], [2, 2], [0, 2]], {
      withLines: true, borders: { strokeColor: C.accent, strokeWidth: 2, dash: 2 },
      vertices: { visible: false }, fillOpacity: 0, visible: false, highlight: false });
    const regF4 = area(f, 1, 4, { fillColor: C.green });                // 4∫₁⁴f 환원

    const fade = (obj, to) => PA.tween({ from: 0, to, dur: 700,
      onUpdate(v) { obj.setAttribute({ fillOpacity: v }); b.update(); } });

    // 프래그먼트 인덱스: 0 step1 / 2 step2 / 4 step3 / 6 step4
    PA.fragments(el, [
      (on) => { diag.forEach((d) => d.setAttribute({ visible: on })); b.update(); },
      null,
      (on) => { on ? fade(regG, 0.35) : regG.setAttribute({ fillOpacity: 0 }); b.update(); },
      null,
      (on) => { rect.setAttribute({ visible: on }); on ? fade(regF2, 0.45) : regF2.setAttribute({ fillOpacity: 0 }); b.update(); },
      null,
      (on) => { on ? fade(regF4, 0.3) : regF4.setAttribute({ fillOpacity: 0 }); b.update(); },
    ]);
    return {};
  });

  /* ── 부트스트랩 ── */
  PA.init();
})();
