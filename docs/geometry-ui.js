/* Geometry Lab — topic modules. Each workspace tab gets a scene + controls
   + the lecture's own questions with detailed solutions (قسم التطبيق). */
import { Graph3D } from './graph3d.js';

const $ = (s, c = document) => c.querySelector(s);
const fmt = n => {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};
/* Simplify √n -> {coef, rad} e.g. 56 -> 2√14 */
function surd(n) {
  if (n < 0) return { coef: 1, rad: n };
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) while (rad % (i * i) === 0) { rad /= i * i; coef *= i; }
  return { coef, rad };
}
const surdText = n => {
  const { coef, rad } = surd(n);
  if (rad === 1) return String(coef);
  return `${coef === 1 ? '' : coef}√${rad}`;
};

/* ============================================================
   Topic 1 — الإحداثيات والمسافة بين نقطتين ونقطة المنتصف
   ============================================================ */
const COORD_EXAMPLES = [
  {
    title: 'مثال 1 — من المحاضرة (Lec 1)',
    q: 'أوجد المسافة بين النقطتين <bdi dir="ltr">P<sub>1</sub>(1, 2, −1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(2, 0, 3)</bdi>.',
    steps: [
      'نكتب قانون المسافة بين نقطتين في الفراغ:',
      '<span class="math" dir="ltr">d = √[(x<sub>2</sub>−x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub>−y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub>−z<sub>1</sub>)<sup>2</sup>]</span>',
      'نعوّض بإحداثيات النقطتين:',
      '<span class="math" dir="ltr">d = √[(2−1)<sup>2</sup> + (0−2)<sup>2</sup> + (3−(−1))<sup>2</sup>] = √[1 + 4 + 16]</span>',
    ],
    answer: '<bdi dir="ltr">d = √21 ≈ 4.58</bdi> وحدة — والمسافة دائمًا كمية موجبة.',
    scene: { p1: [1, 2, -1], p2: [2, 0, 3] },
  },
  {
    title: 'مثال 2 — من المحاضرة (Lec 1)',
    q: 'أوجد المسافة بين النقطتين <bdi dir="ltr">P<sub>1</sub>(1, 2, −1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(2, 0, 4)</bdi>.',
    steps: [
      'نعوّض في قانون المسافة:',
      '<span class="math" dir="ltr">d = √[(2−1)<sup>2</sup> + (0−2)<sup>2</sup> + (4−(−1))<sup>2</sup>] = √[1 + 4 + 25]</span>',
    ],
    answer: '<bdi dir="ltr">d = √30 ≈ 5.48</bdi> وحدة.',
    flag: 'في الكراسة الناتج مكتوب √50، والصح √30 لأن مجموع المربعات 1 + 4 + 25 = 30.',
    scene: { p1: [1, 2, -1], p2: [2, 0, 4] },
  },
  {
    title: 'Section 1 — سؤال 1',
    q: 'أوجد المسافة <bdi dir="ltr">P<sub>1</sub>P<sub>2</sub></bdi> إذا كانت <bdi dir="ltr">P<sub>1</sub>(8, 5, 4)</bdi> و <bdi dir="ltr">P<sub>2</sub>(5, 2, 2)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">|P<sub>1</sub>P<sub>2</sub>| = √[(5−8)<sup>2</sup> + (2−5)<sup>2</sup> + (2−4)<sup>2</sup>] = √[9 + 9 + 4]</span>',
    ],
    answer: '<bdi dir="ltr">√22 ≈ 4.69</bdi> وحدة.',
    scene: { p1: [8, 5, 4], p2: [5, 2, 2] },
  },
  {
    title: 'Section 1 — سؤال 2',
    q: 'أوجد المسافة بين <bdi dir="ltr">P(2, 0, 3)</bdi> و <bdi dir="ltr">P<sub>2</sub>(1, 1, 1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(1−2)<sup>2</sup> + (1−0)<sup>2</sup> + (1−3)<sup>2</sup>] = √[1 + 1 + 4]</span>',
    ],
    answer: '<bdi dir="ltr">√6 ≈ 2.45</bdi> وحدة.',
    scene: { p1: [2, 0, 3], p2: [1, 1, 1] },
  },
  {
    title: 'Sheet — مسافة',
    q: 'أوجد المسافة بين <bdi dir="ltr">P<sub>1</sub>(3, 5, 7)</bdi> و <bdi dir="ltr">P<sub>2</sub>(4, 6, −8)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(4−3)<sup>2</sup> + (6−5)<sup>2</sup> + (−8−7)<sup>2</sup>] = √[1 + 1 + 225]</span>',
    ],
    answer: '<bdi dir="ltr">√227 ≈ 15.07</bdi> وحدة.',
    scene: { p1: [3, 5, 7], p2: [4, 6, -8] },
  },
  {
    title: 'Sheet — مسافة',
    q: 'أوجد المسافة بين <bdi dir="ltr">P<sub>1</sub>(−3, −2, 1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(3, 2, −1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(3−(−3))<sup>2</sup> + (2−(−2))<sup>2</sup> + (−1−1)<sup>2</sup>] = √[36 + 16 + 4] = √56</span>',
      'نبسّط الجذر: <span class="math" dir="ltr">√56 = 2√14</span>',
    ],
    answer: '<bdi dir="ltr">2√14 ≈ 7.48</bdi> وحدة.',
    scene: { p1: [-3, -2, 1], p2: [3, 2, -1] },
  },
  {
    title: 'مثال — نقطة المنتصف (Lec 1)',
    q: 'أوجد نقطة المنتصف بين <bdi dir="ltr">P<sub>1</sub>(−1, 2, −3)</bdi> و <bdi dir="ltr">P<sub>2</sub>(5, 2, 7)</bdi>.',
    steps: [
      'قانون نقطة المنتصف: متوسط الإحداثيات المتناظرة:',
      '<span class="math" dir="ltr">P = ( (x<sub>1</sub>+x<sub>2</sub>)/2 , (y<sub>1</sub>+y<sub>2</sub>)/2 , (z<sub>1</sub>+z<sub>2</sub>)/2 )</span>',
      '<span class="math" dir="ltr">P = ( (5+(−1))/2 , (2+2)/2 , (7+(−3))/2 )</span>',
    ],
    answer: 'نقطة المنتصف هي <bdi dir="ltr">(2, 2, 2)</bdi>.',
    scene: { p1: [-1, 2, -3], p2: [5, 2, 7], mid: true },
  },
  {
    title: 'Section 1 — سؤال 3 (أ)',
    q: 'أوجد نقطة المنتصف للقطعة الواصلة بين <bdi dir="ltr">P<sub>1</sub>(−4, 8, 6)</bdi> و <bdi dir="ltr">P<sub>2</sub>(6, −4, −2)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−4+6)/2 , (8+(−4))/2 , (6+(−2))/2 )</span>',
    ],
    answer: 'نقطة المنتصف هي <bdi dir="ltr">(1, 2, 2)</bdi>.',
    scene: { p1: [-4, 8, 6], p2: [6, -4, -2], mid: true },
  },
  {
    title: 'Section 1 — سؤال 3 (ب)',
    q: 'أوجد نقطة المنتصف للقطعة الواصلة بين <bdi dir="ltr">P<sub>1</sub>(5, −9, 7)</bdi> و <bdi dir="ltr">P<sub>2</sub>(1, 5, −9)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (5+1)/2 , (−9+5)/2 , (7+(−9))/2 )</span>',
    ],
    answer: 'نقطة المنتصف هي <bdi dir="ltr">(3, −2, −1)</bdi>.',
    scene: { p1: [5, -9, 7], p2: [1, 5, -9], mid: true },
  },
  {
    title: 'Sheet — نقطة المنتصف',
    q: 'أوجد نقطة المنتصف بين <bdi dir="ltr">A(−1, −3, −5)</bdi> و <bdi dir="ltr">B(7, 9, −11)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−1+7)/2 , (−3+9)/2 , (−5+(−11))/2 )</span>',
    ],
    answer: 'نقطة المنتصف هي <bdi dir="ltr">(3, 3, −8)</bdi>.',
    scene: { p1: [-1, -3, -5], p2: [7, 9, -11], mid: true },
  },
  {
    title: 'Sheet — نقطة المنتصف',
    q: 'أوجد نقطة المنتصف بين <bdi dir="ltr">C(−2, −4, 8)</bdi> و <bdi dir="ltr">D(−4, 8, 12)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−2+(−4))/2 , (−4+8)/2 , (8+12)/2 )</span>',
    ],
    answer: 'نقطة المنتصف هي <bdi dir="ltr">(−3, 2, 10)</bdi>.',
    scene: { p1: [-2, -4, 8], p2: [-4, 8, 12], mid: true },
  },
  {
    title: 'Assignment — واجب الكراسة (بحلّه)',
    q: 'أوجد إحداثيات النقطة التي تقسّم المسافة بين <bdi dir="ltr">P<sub>1</sub>(x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>)</bdi> و <bdi dir="ltr">P<sub>2</sub>(x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>)</bdi> بنسبة <bdi dir="ltr">m : n</bdi> من جهة P<sub>1</sub>.',
    steps: [
      'النقطة أقرب للنقطة الأثقل وزنًا في المتوسط المرجّح: نضرب إحداثيات P<sub>2</sub> في m وإحداثيات P<sub>1</sub> في n (أوزان متعاكسة)، ونقسم على m + n:',
      '<span class="math" dir="ltr">P = ( (m·x<sub>2</sub> + n·x<sub>1</sub>)/(m+n) , (m·y<sub>2</sub> + n·y<sub>1</sub>)/(m+n) , (m·z<sub>2</sub> + n·z<sub>1</sub>)/(m+n) )</span>',
      'تحقق: عند <bdi dir="ltr">m = n</bdi> ترجع الصيغة لقانون نقطة المنتصف بالضبط.',
    ],
    answer: 'صيغة التقسيم الداخلي بنسبة <bdi dir="ltr">m : n</bdi> كما في الخطوات — وهي تعميم لقانون نقطة المنتصف.',
  },
];

function initCoords() {
  const graph = new Graph3D($('#coords-graph'), { onPointMove: () => syncFromGraph() });
  const state = {
    P1: { x: 1, y: 2, z: -1 },
    P2: { x: 2, y: 0, z: 3 },
    M: null,
  };
  graph.addPoint('P1', state.P1, { color: '#7c5cd6', label: 'P₁' });
  graph.addPoint('P2', state.P2, { color: '#cf8342', label: 'P₂' });
  graph.addSegment('P1', 'P2', { color: '#cf8342' });
  graph.reset();

  const controls = $('#coords-controls');
  const cards = {};
  for (const [id, label, color] of [['P1', 'P₁', '#7c5cd6'], ['P2', 'P₂', '#cf8342']]) {
    const card = document.createElement('div');
    card.className = 'point-card';
    card.innerHTML = `
      <header><span class="dot" style="background:${color}"></span><strong>النقطة ${label}</strong></header>
      <div class="point-xyz">
        <label>x <input type="number" step="0.5" data-k="x" value="${state[id].x}"></label>
        <label>y <input type="number" step="0.5" data-k="y" value="${state[id].y}"></label>
        <label>z <input type="number" step="0.5" data-k="z" value="${state[id].z}"></label>
      </div>
      <div class="point-z"><span>الارتفاع z</span><input type="range" min="-6" max="10" step="0.5" value="${state[id].z}"></div>`;
    controls.appendChild(card);
    cards[id] = {
      inputs: Object.fromEntries([...card.querySelectorAll('input[type=number]')].map(i => [i.dataset.k, i])),
      zRange: card.querySelector('input[type=range]'),
    };
    for (const inp of Object.values(cards[id].inputs)) {
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value);
        if (Number.isFinite(v)) { state[id][inp.dataset.k] = v; if (inp.dataset.k === 'z') cards[id].zRange.value = v; pushToGraph(id); updateReadout(); }
      });
    }
    cards[id].zRange.addEventListener('input', () => {
      state[id].z = parseFloat(cards[id].zRange.value);
      cards[id].inputs.z.value = state[id].z;
      pushToGraph(id); updateReadout();
    });
  }

  function pushToGraph(id) { graph.setPoint(id, state[id]); refreshMid(); }
  function refreshMid() {
    if (state.M) {
      const mid = midOf(state.P1, state.P2);
      if (!graph.points.has('M')) graph.addPoint('M', mid, { color: '#3d9a50', label: 'M', draggable: false });
      else graph.setPoint('M', mid);
    }
  }
  function midOf(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 }; }
  function syncFromGraph() {
    for (const id of ['P1', 'P2']) {
      const p = graph.points.get(id).pos;
      state[id] = { ...p };
      for (const k of ['x', 'y', 'z']) cards[id].inputs[k].value = fmt(p[k]);
      cards[id].zRange.value = p.z;
    }
    refreshMid(); updateReadout();
  }
  function updateReadout() {
    const a = state.P1, b = state.P2;
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const rad = dx * dx + dy * dy + dz * dz;
    const mid = midOf(a, b);
    $('#coords-readout').innerHTML = `
      <div class="metric"><span>المسافة d(P₁, P₂)</span><strong dir="ltr">${surdText(rad)} ≈ ${fmt(Math.sqrt(rad))}</strong></div>
      <div class="metric"><span>نقطة المنتصف</span><strong dir="ltr">(${fmt(mid.x)}, ${fmt(mid.y)}, ${fmt(mid.z)})</strong></div>`;
  }

  const list = $('#coords-examples');
  for (const ex of COORD_EXAMPLES) {
    const card = document.createElement('article');
    card.className = 'example-card';
    card.innerHTML = `
      <h3>${ex.title}</h3>
      <p class="q">${ex.q}</p>
      <ol class="solution-steps">${ex.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      <div class="example-answer"><strong>الإجابة:</strong> ${ex.answer}</div>
      ${ex.flag ? `<div class="note-flag">⚠️ تنبيه من الكراسة: ${ex.flag}</div>` : ''}
      ${ex.scene ? '<button type="button" class="primary-button try-btn">جرّبها في الرسم</button>' : ''}`;
    if (ex.scene) {
      card.querySelector('.try-btn').addEventListener('click', () => {
        state.P1 = { x: ex.scene.p1[0], y: ex.scene.p1[1], z: ex.scene.p1[2] };
        state.P2 = { x: ex.scene.p2[0], y: ex.scene.p2[1], z: ex.scene.p2[2] };
        state.M = ex.scene.mid ? true : null;
        if (!ex.scene.mid && graph.points.has('M')) { graph.points.delete('M'); }
        graph.setPoint('P1', state.P1); graph.setPoint('P2', state.P2);
        syncFromGraph();
        $('#coords-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    list.appendChild(card);
  }
  updateReadout();
  return graph;
}

let coordsGraph = null;
function ensureCoords() { if (!coordsGraph) coordsGraph = initCoords(); else coordsGraph.reset(); }
if ($('#coords-lab') && !$('#coords-lab').hidden) ensureCoords();
document.querySelectorAll('[data-workspace]').forEach(b =>
  b.addEventListener('click', () => { if (b.dataset.workspace === 'coords') ensureCoords(); }));

/* ---------- shared helpers for the later topics ---------- */
const SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(name, attrs, parent) {
  const n = document.createElementNS(SVGNS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
}
function renderExamples(listEl, examples, onTry) {
  for (const ex of examples) {
    const card = document.createElement('article');
    card.className = 'example-card';
    card.innerHTML = `
      <h3>${ex.title}</h3>
      <p class="q">${ex.q}</p>
      <ol class="solution-steps">${ex.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      <div class="example-answer"><strong>الإجابة:</strong> ${ex.answer}</div>
      ${ex.flag ? `<div class="note-flag">⚠️ تنبيه من الكراسة: ${ex.flag}</div>` : ''}
      ${ex.scene ? '<button type="button" class="primary-button try-btn">جرّبها في الرسم</button>' : ''}`;
    if (ex.scene) card.querySelector('.try-btn').addEventListener('click', () => onTry(ex.scene));
    listEl.appendChild(card);
  }
}
function pointCard(container, { label, color, pos, onChange }) {
  const card = document.createElement('div');
  card.className = 'point-card';
  card.innerHTML = `
    <header><span class="dot" style="background:${color}"></span><strong>${label}</strong></header>
    <div class="point-xyz">
      <label>x <input type="number" step="0.5" data-k="x" value="${pos.x}"></label>
      <label>y <input type="number" step="0.5" data-k="y" value="${pos.y}"></label>
      <label>z <input type="number" step="0.5" data-k="z" value="${pos.z}"></label>
    </div>
    <div class="point-z"><span>الارتفاع z</span><input type="range" min="-6" max="10" step="0.5" value="${pos.z}"></div>`;
  container.appendChild(card);
  const inputs = Object.fromEntries([...card.querySelectorAll('input[type=number]')].map(i => [i.dataset.k, i]));
  const zRange = card.querySelector('input[type=range]');
  for (const inp of Object.values(inputs)) inp.addEventListener('input', () => {
    const v = parseFloat(inp.value);
    if (Number.isFinite(v)) { pos[inp.dataset.k] = v; if (inp.dataset.k === 'z') zRange.value = v; onChange(); }
  });
  zRange.addEventListener('input', () => { pos.z = parseFloat(zRange.value); inputs.z.value = pos.z; onChange(); });
  return { sync() { for (const k of ['x', 'y', 'z']) inputs[k].value = fmt(pos[k]); zRange.value = pos.z; } };
}
const sgn = (v, name) => v === 0 ? `${name}` : `(${name} ${v > 0 ? '−' : '+'} ${fmt(Math.abs(v))})`;
const signed = (coef, sym) => coef === 0 ? '' : ` ${coef > 0 ? '+' : '−'} ${fmt(Math.abs(coef))}${sym}`;

/* ============================================================
   Topic 2 — الكرة
   ============================================================ */
const SPHERE_EXAMPLES = [
  {
    title: 'مثال — من المحاضرة (Lec 1)',
    q: 'أوجد معادلة الكرة التي مركزها <bdi dir="ltr">(−1, 0, 2)</bdi> ونصف قطرها <bdi dir="ltr">r = 5</bdi>.',
    steps: [
      'نعوّض في الصورة القياسية <span class="math" dir="ltr">(x−a)² + (y−b)² + (z−c)² = r²</span> بالمركز <bdi dir="ltr">(a, b, c) = (−1, 0, 2)</bdi> و <bdi dir="ltr">r² = 25</bdi>:',
      '<span class="math" dir="ltr">(x+1)² + (y−0)² + (z−2)² = 25</span>',
    ],
    answer: '<bdi dir="ltr">(x+1)² + y² + (z−2)² = 25</bdi>',
    scene: { c: [-1, 0, 2], r: 5 },
  },
  {
    title: 'مثال 1 — الصورة العامة (Lec 2)',
    q: 'أوجد مركز ونصف قطر الكرة: <bdi dir="ltr">x² + y² + z² + 3x − 4z + 1 = 0</bdi>',
    steps: [
      'المعادلة تحقق شرطي الكرة: معاملات x² وy² وz² متساوية (1)، ولا توجد حدود xy أو yz أو xz.',
      'نقارن بالصورة العامة <span class="math" dir="ltr">x² + y² + z² + 2gx + 2fy + 2kz + d = 0</span>: إذن <span class="math" dir="ltr">2g = 3 → g = 3/2</span>، و <span class="math" dir="ltr">f = 0</span>، و <span class="math" dir="ltr">2k = −4 → k = −2</span>، و <span class="math" dir="ltr">d = 1</span>.',
      'المركز <span class="math" dir="ltr">(−g, −f, −k) = (−3/2, 0, 2)</span>.',
      'نصف القطر: <span class="math" dir="ltr">r = √(g² + f² + k² − d) = √(9/4 + 0 + 4 − 1) = √(21/4)</span>',
    ],
    answer: 'المركز <bdi dir="ltr">(−3/2, 0, 2)</bdi> ونصف القطر <bdi dir="ltr">r = √21/2 ≈ 2.29</bdi> وحدة.',
    scene: { c: [-1.5, 0, 2], r: 2.29 },
  },
  {
    title: 'مثال 2 — كرة تمر بنقطة (Lec 2)',
    q: 'كرة مركزها <bdi dir="ltr">(3, 8, 1)</bdi> وتمر بالنقطة <bdi dir="ltr">(4, 3, −1)</bdi>. ما معادلتها؟',
    steps: [
      'نصف القطر هو المسافة بين المركز والنقطة:',
      '<span class="math" dir="ltr">r = √[(4−3)² + (3−8)² + (−1−1)²] = √[1 + 25 + 4] = √30</span>',
      'نعوّض في الصورة القياسية مع <span class="math" dir="ltr">r² = 30</span>:',
    ],
    answer: '<bdi dir="ltr">(x−3)² + (y−8)² + (z−1)² = 30</bdi>',
    scene: { c: [3, 8, 1], r: 5.48 },
  },
  {
    title: 'Section 2 — سؤال 1 (قطر معلوم الطرفين)',
    q: 'أوجد معادلة الكرة التي قطرها القطعة الواصلة بين <bdi dir="ltr">P<sub>1</sub>(−2, 3, −1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(1, 4, −2)</bdi>.',
    steps: [
      'المركز هو نقطة منتصف القطر:',
      '<span class="math" dir="ltr">Center = ( (−2+1)/2 , (3+4)/2 , (−1−2)/2 ) = (−1/2, 3.5, −1.5)</span>',
      'نصف القطر هو المسافة من المركز لأي طرف:',
      '<span class="math" dir="ltr">r = √[(−1/2+2)² + (3.5−3)² + (−1.5+1)²] = √[9/4 + 1/4 + 1/4] = √(11/4) = √11/2</span>',
      'نعوّض في الصورة القياسية مع <span class="math" dir="ltr">r² = 11/4</span>:',
    ],
    answer: '<bdi dir="ltr">(x + 1/2)² + (y − 3.5)² + (z + 1.5)² = 11/4</bdi>',
    flag: 'في الكراسة المركز مكتوب (1/2, 3.5, −1.5) بإشارة موجبة، والصح −1/2 لأن (−2+1)/2 = −1/2 — وهو ما استُخدم فعلًا في حساب r. وكُتب r = √11/4 والصح √11/2.',
    scene: { c: [-0.5, 3.5, -1.5], r: 1.66 },
  },
  {
    title: 'Section 2 — سؤال 2 (قطر معلوم الطرفين)',
    q: 'أوجد معادلة الكرة التي قطرها القطعة الواصلة بين <bdi dir="ltr">(4, 8, −6)</bdi> و <bdi dir="ltr">(2, −2, 4)</bdi>.',
    steps: [
      'المركز هو نقطة المنتصف:',
      '<span class="math" dir="ltr">Center = ( (4+2)/2 , (8−2)/2 , (−6+4)/2 ) = (3, 3, −1)</span>',
      'نصف القطر:',
      '<span class="math" dir="ltr">r = √[(3−2)² + (3+2)² + (−1−4)²] = √[1 + 25 + 25] = √51</span>',
    ],
    answer: '<bdi dir="ltr">(x−3)² + (y−3)² + (z+1)² = 51</bdi>',
    flag: 'في الكراسة سطر حساب r مكتوب ناتجه √15، والصح √51 (1 + 25 + 25 = 51) — والمعادلة النهائية في الكراسة مكتوبة بـ 51 فعلًا.',
    scene: { c: [3, 3, -1], r: 7.14 },
  },
  {
    title: 'Section 2 — سؤال 3 (هل هي كرة؟)',
    q: 'حدّد إن كانت المعادلة تمثل كرة، وإن كانت كذلك أوجد المركز ونصف القطر: <bdi dir="ltr">x² + y² + z² + 8x − 10z + 5 = 0</bdi>',
    steps: [
      'نجمّع حدود كل متغير وننقل الحد المطلق:',
      '<span class="math" dir="ltr">(x² + 8x) + y² + (z² − 10z) = −5</span>',
      'نكمل المربع: نضيف 16 لحدود x و 25 لحدود z في الطرفين:',
      '<span class="math" dir="ltr">(x² + 8x + 16) + y² + (z² − 10z + 25) = −5 + 16 + 25</span>',
      '<span class="math" dir="ltr">(x + 4)² + y² + (z − 5)² = 36</span>',
    ],
    answer: 'نعم، كرة مركزها <bdi dir="ltr">(−4, 0, 5)</bdi> ونصف قطرها <bdi dir="ltr">r = 6</bdi>.',
    scene: { c: [-4, 0, 5], r: 6 },
  },
  {
    title: 'Section 2 — سؤال 4 (هل هي كرة؟)',
    q: 'حدّد إن كانت المعادلة تمثل كرة: <bdi dir="ltr">x² + y² + z² + 2x + 14y − 10z + 94 = 0</bdi>',
    steps: [
      'نجمّع وننقل الحد المطلق:',
      '<span class="math" dir="ltr">(x² + 2x) + (y² + 14y) + (z² − 10z) = −94</span>',
      'نكمل المربعات (1 و 49 و 25):',
      '<span class="math" dir="ltr">(x² + 2x + 1) + (y² + 14y + 49) + (z² − 10z + 25) = −94 + 1 + 49 + 25</span>',
      '<span class="math" dir="ltr">(x + 1)² + (y + 7)² + (z − 5)² = −19</span>',
      'مجموع مربعات لا يمكن أن يساوي عددًا سالبًا، فلا توجد نقاط حقيقية تحقق المعادلة.',
    ],
    answer: 'لا تمثل معادلة كرة (الطرف الأيمن سالب).',
  },
  {
    title: 'سؤال تفسيري — ما النقاط التي تحقق؟ (Lec 2)',
    q: 'ما النقاط التي تحقق المعادلتين معًا: <bdi dir="ltr">x² + y² = 1</bdi> و <bdi dir="ltr">z = 3</bdi>؟',
    steps: [
      '<span class="math" dir="ltr">x² + y² = 1</span> في المستوى هي دائرة الوحدة: مركزها الأصل ونصف قطرها 1.',
      '<span class="math" dir="ltr">z = 3</span> مستوى يوازي المستوى xy ويبعد عنه 3 وحدات.',
      'تقاطع الاثنين: دائرة واحدة نصف قطرها 1 عند الارتفاع z = 3.',
      'أما لو تُركت z حرة غير محددة، نحصل على عدد لا نهائي من الدوائر، واتحادها يعطي أسطوانة دائرية قائمة. وتذكّر: المنحنى (كالخط والدائرة) له معادلتان، والنقطة لها ثلاث.',
    ],
    answer: 'دائرة نصف قطرها 1 في المستوى <bdi dir="ltr">z = 3</bdi>.',
    scene: { c: [0, 0, 3], r: 1 },
  },
];

let sphereGraph = null;
function initSphere() {
  const state = { C: { x: 0, y: 1, z: 1 }, r: 3 };
  const graph = new Graph3D($('#sphere-graph'), { onPointMove: () => { Object.assign(state.C, graph.points.get('C').pos); card.sync(); update(); } });
  graph.addPoint('C', state.C, { color: '#7c5cd6', label: 'C' });
  graph.addExtra((g, project) => {
    const C = state.C, r = state.r;
    const ring = (plane) => {
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const t = (i / 48) * Math.PI * 2, co = Math.cos(t) * r, si = Math.sin(t) * r;
        const p = plane === 'xy' ? { x: C.x + co, y: C.y + si, z: C.z }
          : plane === 'xz' ? { x: C.x + co, y: C.y, z: C.z + si }
          : { x: C.x, y: C.y + co, z: C.z + si };
        const s = project(p);
        pts.push(`${s.x},${s.y}`);
      }
      return pts.join(' ');
    };
    svgEl('polyline', { points: ring('xy'), fill: 'none', stroke: '#7c5cd6', 'stroke-width': 1.6, opacity: .85 }, g);
    svgEl('polyline', { points: ring('xz'), fill: 'none', stroke: '#7c5cd6', 'stroke-width': 1.2, opacity: .45, 'stroke-dasharray': '5 5' }, g);
    const cc = project(C);
    svgEl('circle', { cx: cc.x, cy: cc.y, r: r * graph.scale * 0.92, fill: '#7c5cd614', stroke: '#7c5cd6', 'stroke-width': 2 }, g);
    const surf = project({ x: C.x + r, y: C.y, z: C.z });
    svgEl('line', { x1: cc.x, y1: cc.y, x2: surf.x, y2: surf.y, stroke: '#cf8342', 'stroke-width': 2.5 }, g);
    const t = svgEl('text', { x: (cc.x + surf.x) / 2, y: (cc.y + surf.y) / 2 - 8, class: 'point-label', fill: '#cf8342' }, g);
    t.textContent = `r = ${fmt(r)}`;
  });
  graph.reset();

  const controls = $('#sphere-controls');
  const card = pointCard(controls, {
    label: 'المركز C', color: '#7c5cd6', pos: state.C,
    onChange: () => { graph.setPoint('C', state.C); update(); },
  });
  const rWrap = document.createElement('div');
  rWrap.className = 'point-card';
  rWrap.innerHTML = `<header><span class="dot" style="background:#cf8342"></span><strong>نصف القطر r</strong></header>
    <div class="point-z"><span>r</span><input type="range" min="0.5" max="8" step="0.5" value="${state.r}"><strong dir="ltr" id="sphere-r-val">${fmt(state.r)}</strong></div>`;
  controls.appendChild(rWrap);
  const rRange = rWrap.querySelector('input[type=range]');
  rRange.addEventListener('input', () => { state.r = parseFloat(rRange.value); $('#sphere-r-val').textContent = fmt(state.r); graph.render(); update(); });

  function update() {
    const { x: a, y: b, z: c } = state.C, r = state.r;
    const std = `${sgn(a, 'x')}² + ${sgn(b, 'y')}² + ${sgn(c, 'z')}² = ${fmt(r * r)}`;
    const d = a * a + b * b + c * c - r * r;
    const gen = `x² + y² + z²${signed(-2 * a, 'x')}${signed(-2 * b, 'y')}${signed(-2 * c, 'z')}${signed(d, '')} = 0`;
    $('#sphere-readout').innerHTML = `
      <div class="metric"><span>الصورة القياسية</span><strong dir="ltr" style="font-size:.95rem">${std}</strong></div>
      <div class="metric"><span>الصورة العامة</span><strong dir="ltr" style="font-size:.95rem">${gen}</strong></div>`;
  }
  renderExamples($('#sphere-examples'), SPHERE_EXAMPLES, (scene) => {
    Object.assign(state.C, { x: scene.c[0], y: scene.c[1], z: scene.c[2] });
    state.r = scene.r;
    graph.setPoint('C', state.C);
    card.sync(); rRange.value = state.r; $('#sphere-r-val').textContent = fmt(state.r);
    graph.render(); update();
    $('#sphere-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureSphere() { if (!sphereGraph) sphereGraph = initSphere(); else sphereGraph.reset(); }
document.querySelectorAll('[data-workspace="sphere"]').forEach(b => b.addEventListener('click', ensureSphere));

/* ============================================================
   Topic 3 — المتجهات: القياسي والاتجاهي والثلاثي
   ============================================================ */
const VECTOR_EXAMPLES = [
  {
    title: 'مثال 1 — عمليات على المتجهات (Lec 2)',
    q: 'إذا كان <bdi dir="ltr">u(−1, 3, 1)</bdi> و <bdi dir="ltr">v(4, 7, 0)</bdi>، أوجد: <bdi dir="ltr">2u + 3v</bdi> و <bdi dir="ltr">u − v</bdi> و <bdi dir="ltr">|½u|</bdi>.',
    steps: [
      '<span class="math" dir="ltr">2u + 3v = (−2, 6, 2) + (12, 21, 0) = (10, 27, 2)</span>',
      '<span class="math" dir="ltr">u − v = (−1, 3, 1) − (4, 7, 0) = (−5, −4, 1)</span>',
      '<span class="math" dir="ltr">½u = (−1/2, 3/2, 1/2)</span>، إذن <span class="math" dir="ltr">|½u| = √(1/4 + 9/4 + 1/4) = √(11/4)</span>',
    ],
    answer: '<bdi dir="ltr">2u + 3v = (10, 27, 2)</bdi>، <bdi dir="ltr">u − v = (−5, −4, 1)</bdi>، <bdi dir="ltr">|½u| = √11/2</bdi> وحدة.',
    scene: { a: [-1, 3, 1], b: [4, 7, 0] },
  },
  {
    title: 'مثال — الكتابة كتركيب خطي (Lec 2)',
    q: 'اكتب المتجه <bdi dir="ltr">x = (−1, 2, 4)</bdi> على صورة تركيب خطي من متجهات الوحدة i و j و k.',
    steps: [
      'أي متجه <span class="math" dir="ltr">(U<sub>1</sub>, U<sub>2</sub>, U<sub>3</sub>)</span> يُكتب: المركبة الأولى × i + الثانية × j + الثالثة × k:',
      '<span class="math" dir="ltr">x = −1·i + 2·j + 4·k</span>',
    ],
    answer: '<bdi dir="ltr">x = −i + 2j + 4k</bdi>',
    scene: { a: [-1, 2, 4], b: [0, 0, 0] },
  },
  {
    title: 'مثال 2 — متجه الوحدة (Lec 2)',
    q: 'للمتجه <bdi dir="ltr">v = (−1, 2, 3)</bdi>: هل هو متجه وحدة؟ وإن لم يكن، أوجد متجه الوحدة في اتجاهه.',
    steps: [
      'نحسب طوله: <span class="math" dir="ltr">|v| = √(1 + 4 + 9) = √14 ≠ 1</span>، فليس متجه وحدة.',
      'نقسم المتجه على طوله: <span class="math" dir="ltr">e = v/|v| = (−1/√14, 2/√14, 3/√14)</span>',
      'نتحقق: <span class="math" dir="ltr">|e| = √[(1 + 4 + 9)/14] = √(14/14) = 1</span> ✓',
    ],
    answer: 'متجه الوحدة هو <bdi dir="ltr">e = (−1/√14, 2/√14, 3/√14)</bdi>.',
    flag: 'في الكراسة خطوة التحقق من |e| مكتوبة بحدود غير مربّعة داخل الجذر؛ الصواب تربيع كل مركبة كما هو معروض هنا، والناتج النهائي 1 صحيح.',
    scene: { a: [-1, 2, 3], b: [0, 0, 0] },
  },
  {
    title: 'مثال 3 — متجه بين نقطتين (Lec 2)',
    q: 'متجه يصل بين <bdi dir="ltr">P(−3, 4, 1)</bdi> و <bdi dir="ltr">Q(−5, 2, 2)</bdi>. أوجد مركباته وطوله.',
    steps: [
      'المركبات = النهاية − البداية:',
      '<span class="math" dir="ltr">PQ→ = Q − P = (−5, 2, 2) − (−3, 4, 1) = (−2, −2, 1)</span>',
      '<span class="math" dir="ltr">|PQ→| = √(4 + 4 + 1) = √9</span>',
    ],
    answer: 'المركبات <bdi dir="ltr">(−2, −2, 1)</bdi> والطول <bdi dir="ltr">3</bdi> وحدات.',
    scene: { a: [-2, -2, 1], b: [0, 0, 0] },
  },
  {
    title: 'إثبات — تعامد i و j و k (Lec 2)',
    q: 'أثبت أن متجهات الوحدة <bdi dir="ltr">i(1,0,0)</bdi> و <bdi dir="ltr">j(0,1,0)</bdi> و <bdi dir="ltr">k(0,0,1)</bdi> متعامدة مثنى مثنى.',
    steps: [
      'المتجهان متعامدان إذا كان ضربهما القياسي صفرًا:',
      '<span class="math" dir="ltr">i · j = (1)(0) + (0)(1) + (0)(0) = 0</span> ⟹ <span class="math" dir="ltr">i ⊥ j</span>',
      '<span class="math" dir="ltr">j · k = 0</span> ⟹ <span class="math" dir="ltr">j ⊥ k</span>، و <span class="math" dir="ltr">i · k = 0</span> ⟹ <span class="math" dir="ltr">i ⊥ k</span>',
      'وكذلك <span class="math" dir="ltr">i · i = j · j = k · k = 1</span> لأن طول كل منها 1.',
    ],
    answer: 'الثلاثة متعامدة مثنى مثنى، وهي أساس الفراغ كله.',
    flag: 'في الكراسة ناتج الضرب القياسي مكتوب وسيطًا على صورة المتجه (0,0,0)؛ الضرب القياسي ناتجه عدد، فيُكتب 0 مباشرة.',
  },
  {
    title: 'مثال — العمودي على مستوى ومعادلته (Lec 3)',
    q: 'أوجد المتجه العمودي على مستوى النقاط <bdi dir="ltr">P(1, −1, 0)</bdi> و <bdi dir="ltr">Q(2, 1, −1)</bdi> و <bdi dir="ltr">R(−1, 1, 2)</bdi>، ثم أوجد معادلة المستوى.',
    steps: [
      'نوجد متجهين في المستوى:',
      '<span class="math" dir="ltr">PQ→ = Q − P = (1, 2, −1)</span> ، <span class="math" dir="ltr">PR→ = R − P = (−2, 2, 2)</span>',
      'ضربهما الاتجاهي عمودي على المستوى:',
      '<span class="math" dir="ltr">PQ→ × PR→ = | i&nbsp; j&nbsp; k ; 1&nbsp; 2&nbsp; −1 ; −2&nbsp; 2&nbsp; 2 | = (6, 0, 6)</span>',
      'لمعادلة المستوى: نقطة عامة M(x, y, z)، والمتجه PM→ = (x−1, y+1, z) عمودي على n = (6, 0, 6)، فيكون ضربهما القياسي صفرًا:',
      '<span class="math" dir="ltr">6(x − 1) + 0(y + 1) + 6z = 0 ⟹ 6x + 6z = 6</span>',
      'ومساحة المثلث PQR = نصف طول الضرب الاتجاهي: <span class="math" dir="ltr">½ |(6,0,6)| = ½ √72 = 3√2</span>.',
    ],
    answer: 'العمودي <bdi dir="ltr">n = (6, 0, 6)</bdi> ومعادلة المستوى <bdi dir="ltr">x + z = 1</bdi>.',
    scene: { a: [1, 2, -1], b: [-2, 2, 2] },
  },
  {
    title: 'مثال — الضرب الثلاثي والارتباط الخطي (Lec 3)',
    q: 'أثبت أن المتجهات <bdi dir="ltr">u(1, 4, −7)</bdi> و <bdi dir="ltr">v(2, −1, 4)</bdi> و <bdi dir="ltr">c(0, −9, 18)</bdi> مرتبطة خطيًا.',
    steps: [
      'نحسب الضرب الثلاثي القياسي كمحدد:',
      '<span class="math" dir="ltr">u · (v × c) = | 1&nbsp; 4&nbsp; −7 ; 2&nbsp; −1&nbsp; 4 ; 0&nbsp; −9&nbsp; 18 | = 18 − 144 + 126 = 0</span>',
      'الضرب الثلاثي يساوي حجم متوازي المستطيلات المبني على المتجهات الثلاثة؛ الحجم صفر يعني الارتفاع صفر.',
    ],
    answer: 'المحدد = 0، فالمتجهات الثلاثة واقعة في مستوى واحد، أي مرتبطة خطيًا.',
  },
];

let vectorsGraph = null;
function initVectors() {
  const state = { A: { x: 2, y: 3, z: 1 }, B: { x: -1, y: 2, z: 2 } };
  const graph = new Graph3D($('#vectors-graph'), {
    onPointMove: (id) => {
      if (id === 'A') Object.assign(state.A, graph.points.get('A').pos);
      if (id === 'B') Object.assign(state.B, graph.points.get('B').pos);
      cardA.sync(); cardB.sync(); update();
    },
  });
  graph.addPoint('O', { x: 0, y: 0, z: 0 }, { color: '#8a7cb8', label: 'O', draggable: false });
  graph.addPoint('A', state.A, { color: '#7c5cd6', label: 'u' });
  graph.addPoint('B', state.B, { color: '#cf8342', label: 'v' });
  graph.addSegment('O', 'A', { color: '#7c5cd6', width: 3 });
  graph.addSegment('O', 'B', { color: '#cf8342', width: 3 });
  graph.reset();

  const controls = $('#vectors-controls');
  const cardA = pointCard(controls, { label: 'المتجه u — الطرف A', color: '#7c5cd6', pos: state.A, onChange: () => { graph.setPoint('A', state.A); update(); } });
  const cardB = pointCard(controls, { label: 'المتجه v — الطرف B', color: '#cf8342', pos: state.B, onChange: () => { graph.setPoint('B', state.B); update(); } });

  const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
  const len = a => Math.hypot(a.x, a.y, a.z);
  const vec = a => `(${fmt(a.x)}, ${fmt(a.y)}, ${fmt(a.z)})`;
  function update() {
    const u = state.A, v = state.B;
    const dot = u.x * v.x + u.y * v.y + u.z * v.z;
    const cr = cross(u, v);
    const lu = len(u), lv = len(v);
    const ang = lu && lv ? (Math.acos(Math.min(1, Math.max(-1, dot / (lu * lv)))) * 180 / Math.PI) : 0;
    if (len(cr) > 0.001) {
      if (!graph.points.has('X')) { graph.addPoint('X', cr, { color: '#3d9a50', label: 'u×v', draggable: false }); graph.addSegment('O', 'X', { color: '#3d9a50', width: 2.5, dash: true }); }
      else graph.setPoint('X', cr);
    } else if (graph.points.has('X')) { graph.points.delete('X'); graph.render(); }
    $('#vectors-readout').innerHTML = `
      <div class="metric"><span>|u| و |v|</span><strong dir="ltr">${fmt(lu)} ، ${fmt(lv)}</strong></div>
      <div class="metric"><span>الضرب القياسي u · v</span><strong dir="ltr">${fmt(dot)}</strong></div>
      <div class="metric"><span>الضرب الاتجاهي u × v</span><strong dir="ltr">${vec(cr)}</strong></div>
      <div class="metric"><span>الزاوية بينهما θ</span><strong dir="ltr">${fmt(ang)}°</strong></div>`;
  }
  renderExamples($('#vectors-examples'), VECTOR_EXAMPLES, (scene) => {
    Object.assign(state.A, { x: scene.a[0], y: scene.a[1], z: scene.a[2] });
    Object.assign(state.B, { x: scene.b[0], y: scene.b[1], z: scene.b[2] });
    graph.setPoint('A', state.A); graph.setPoint('B', state.B);
    cardA.sync(); cardB.sync(); update();
    $('#vectors-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureVectors() { if (!vectorsGraph) vectorsGraph = initVectors(); else vectorsGraph.reset(); }
document.querySelectorAll('[data-workspace="vectors"]').forEach(b => b.addEventListener('click', ensureVectors));

/* بطاقة إضافية لموضوع المتجهات: الارتباط الخطي (صفحة 30) */
VECTOR_EXAMPLES.push({
  title: 'الارتباط الخطي — i و j مستقلان (Lec 5)',
  q: 'هل المتجهان <bdi dir="ltr">i(1, 0)</bdi> و <bdi dir="ltr">j(0, 1)</bdi> مرتبطان خطيًا؟',
  steps: [
    'متجهان مرتبطان خطيًا إذا وفقط إذا كان أحدهما مضاعفًا للآخر: <span class="math" dir="ltr">A ∥ B ⟺ A = cB</span>، أي توجد أعداد (أحدهما على الأقل غير صفري) تجعل التركيب الخطي صفرًا.',
    'نفرض العكس: <span class="math" dir="ltr">i = c·j</span> أي <span class="math" dir="ltr">(1, 0) = c(0, 1) = (0, c)</span>',
    'من المركبة الأولى: <span class="math" dir="ltr">1 = 0</span> — مستحيل لأي قيمة c.',
  ],
  answer: 'الفرض خاطئ: i و j <strong>مستقلان</strong> خطيًا، ولا يوجد عدد يحوّل أحدهما للآخر.',
});

/* ============================================================
   Topic 4 — اتجاه الخط المستقيم: أعداد الاتجاه وجيوب التمام والزوايا
   ============================================================ */
const LINE_EXAMPLES = [
  {
    title: 'Section 3 — مثال 1 (أ)',
    q: 'أوجد أعداد الاتجاه وجيوب تمام الاتجاه للخط المار بالنقطتين <bdi dir="ltr">P<sub>1</sub>(0, 0, 0)</bdi> و <bdi dir="ltr">P<sub>2</sub>(2, −2, 2)</bdi> باتجاه من P<sub>1</sub> إلى P<sub>2</sub>.',
    steps: [
      'أعداد الاتجاه = النهاية − البداية: <span class="math" dir="ltr">(a, b, c) = (2 − 0, −2 − 0, 2 − 0) = (2, −2, 2)</span>',
      '<span class="math" dir="ltr">r = √(a² + b² + c²) = √(4 + 4 + 4) = √12 = 2√3</span>',
      '<span class="math" dir="ltr">l = a/r = 1/√3</span> ، <span class="math" dir="ltr">m = b/r = −1/√3</span> ، <span class="math" dir="ltr">n = c/r = 1/√3</span>',
      'تحقق: <span class="math" dir="ltr">l² + m² + n² = 1/3 + 1/3 + 1/3 = 1</span> ✓',
    ],
    answer: 'أعداد الاتجاه <bdi dir="ltr">(2, −2, 2)</bdi> وجيوب التمام <bdi dir="ltr">(1/√3, −1/√3, 1/√3)</bdi>.',
    scene: { p1: [0, 0, 0], p2: [2, -2, 2] },
  },
  {
    title: 'Section 3 — مثال 1 (ب)',
    q: 'أوجد أعداد الاتجاه وجيوب تمام الاتجاه للخط المار بالنقطتين <bdi dir="ltr">P<sub>1</sub>(1, 2, 3)</bdi> و <bdi dir="ltr">P<sub>2</sub>(3, 0, 5)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">(a, b, c) = (3 − 1, 0 − 2, 5 − 3) = (2, −2, 2)</span> — نفس اتجاه المثال السابق رغم اختلاف النقطتين.',
      '<span class="math" dir="ltr">r = √12 = 2√3</span>',
      '<span class="math" dir="ltr">(l, m, n) = (2/(2√3), −2/(2√3), 2/(2√3))</span>',
    ],
    answer: 'جيوب التمام <bdi dir="ltr">(1/√3, −1/√3, 1/√3)</bdi> — الخط موازٍ لخط المثال (أ) لأنه له نفس الاتجاه.',
    flag: 'في الكراسة قيمة r الوسيطة مكتوبة 3√2، والصح 2√3 لأن √12 = 2√3؛ وجيوب التمام النهائية المكتوبة صحيحة.',
    scene: { p1: [1, 2, 3], p2: [3, 0, 5] },
  },
  {
    title: 'Section 3 — مثال 1 (ج) — Sheet بحلّه',
    q: 'أوجد أعداد الاتجاه وجيوب تمام الاتجاه للخط المار بالنقطتين <bdi dir="ltr">P<sub>1</sub>(4, 2, −1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(5, −1, 1)</bdi>. (سؤال Sheet في الكراسة بدون حل — الحل هنا.)',
    steps: [
      '<span class="math" dir="ltr">(a, b, c) = (5 − 4, −1 − 2, 1 − (−1)) = (1, −3, 2)</span>',
      '<span class="math" dir="ltr">r = √(1 + 9 + 4) = √14</span>',
      '<span class="math" dir="ltr">(l, m, n) = (1/√14, −3/√14, 2/√14)</span>',
      'تحقق: <span class="math" dir="ltr">l² + m² + n² = (1 + 9 + 4)/14 = 1</span> ✓',
    ],
    answer: 'أعداد الاتجاه <bdi dir="ltr">(1, −3, 2)</bdi> وجيوب التمام <bdi dir="ltr">(1/√14, −3/√14, 2/√14)</bdi>.',
    scene: { p1: [4, 2, -1], p2: [5, -1, 1] },
  },
  {
    title: 'مثال 2 — زوايا الاتجاه (Section 3)',
    q: 'أوجد اتجاه وزوايا اتجاه الخط المار بـ <bdi dir="ltr">P<sub>1</sub>(1, 0, 1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(3, 2√2, −1)</bdi> من P<sub>1</sub> إلى P<sub>2</sub>.',
    steps: [
      'أعداد الاتجاه: <span class="math" dir="ltr">(a, b, c) = (3 − 1, 2√2 − 0, −1 − 1) = (2, 2√2, −2)</span>',
      '<span class="math" dir="ltr">r = √(4 + 8 + 4) = √16 = 4</span>',
      'جيوب التمام: <span class="math" dir="ltr">l = 2/4 = 1/2</span> ، <span class="math" dir="ltr">m = 2√2/4 = √2/2</span> ، <span class="math" dir="ltr">n = −2/4 = −1/2</span>',
      'الزوايا بأخذ cos⁻¹ لكل جيب تمام:',
      '<span class="math" dir="ltr">α = cos⁻¹(1/2) = 60°</span> ، <span class="math" dir="ltr">β = cos⁻¹(√2/2) = 45°</span> ، <span class="math" dir="ltr">γ = cos⁻¹(−1/2) = 120°</span>',
    ],
    answer: 'جيوب التمام <bdi dir="ltr">(1/2, √2/2, −1/2)</bdi> وزوايا الاتجاه <bdi dir="ltr">α = 60° ، β = 45° ، γ = 120°</bdi>.',
    scene: { p1: [1, 0, 1], p2: [3, 2.83, -1] },
  },
  {
    title: 'مثال 3 (أ) — إثبات التوازي (Section 3)',
    q: 'أثبت أن الخط المحدد بالنقطتين <bdi dir="ltr">P<sub>1</sub>(3, −4, −2)</bdi> و <bdi dir="ltr">P<sub>2</sub>(1, −1, 4)</bdi> موازٍ للخط المحدد بـ <bdi dir="ltr">P<sub>3</sub>(5, −1, 4)</bdi> و <bdi dir="ltr">P<sub>4</sub>(3, 2, 10)</bdi>.',
    steps: [
      'اتجاه الأول: <span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> = (1 − 3, −1 + 4, 4 + 2) = (−2, 3, 6)</span>',
      'اتجاه الثاني: <span class="math" dir="ltr">P<sub>3</sub>P<sub>4</sub> = (3 − 5, 2 + 1, 10 − 4) = (−2, 3, 6)</span>',
      'النسب: <span class="math" dir="ltr">(−2)/(−2) = 3/3 = 6/6 = 1</span> — نفس النسبة في المركبات الثلاث.',
    ],
    answer: 'الاتجاهان متساويان، إذن الخطان <strong>متوازيان</strong> (بل لهما نفس الاتجاه تمامًا).',
    scene: { p1: [3, -4, -2], p2: [1, -1, 4] },
  },
  {
    title: 'مثال 3 (ب) — إثبات التوازي (Section 3)',
    q: 'أثبت توازي الخطين المحددين بـ <bdi dir="ltr">P<sub>1</sub>(0, 1, 8)</bdi>، <bdi dir="ltr">P<sub>2</sub>(4, 5, 0)</bdi> و <bdi dir="ltr">P<sub>3</sub>(1, 3, −3)</bdi>، <bdi dir="ltr">P<sub>4</sub>(0, 2, −1)</bdi>.',
    steps: [
      'اتجاه الأول: <span class="math" dir="ltr">(4 − 0, 5 − 1, 0 − 8) = (4, 4, −8)</span>',
      'اتجاه الثاني: <span class="math" dir="ltr">(0 − 1, 2 − 3, −1 + 3) = (−1, −1, 2)</span>',
      'النسب: <span class="math" dir="ltr">4/(−1) = 4/(−1) = (−8)/2 = −4</span> — نفس النسبة.',
    ],
    answer: 'الخطان <strong>متوازيان</strong> (الاتجاه الأول = −4 × الاتجاه الثاني).',
    scene: { p1: [0, 1, 8], p2: [4, 5, 0] },
  },
  {
    title: 'Sheet — ثلاث نقاط على استقامة واحدة',
    q: 'أثبت أن النقاط <bdi dir="ltr">P<sub>1</sub>(−1, 5, −1)</bdi> و <bdi dir="ltr">P<sub>2</sub>(1, 2, 5)</bdi> و <bdi dir="ltr">P<sub>3</sub>(3, −1, 11)</bdi> على استقامة واحدة، بطريقتين: المسافات وأعداد الاتجاه.',
    steps: [
      '<strong>بالطريقة الأولى (المسافات):</strong>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> = √[(2)² + (−3)² + (6)²] = √49 = 7</span>',
      '<span class="math" dir="ltr">P<sub>2</sub>P<sub>3</sub> = √[(2)² + (−3)² + (6)²] = 7</span>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>3</sub> = √[(4)² + (−6)² + (12)²] = √196 = 14</span>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> + P<sub>2</sub>P<sub>3</sub> = 7 + 7 = 14 = P<sub>1</sub>P<sub>3</sub></span> ⟹ النقاط على استقامة واحدة و P<sub>2</sub> في المنتصف.',
      '<strong>بالطريقة الثانية (أعداد الاتجاه):</strong> اتجاه P<sub>1</sub>P<sub>2</sub> هو (2, −3, 6) واتجاه P<sub>2</sub>P<sub>3</sub> هو (2, −3, 6) — اتجاه واحد لخطين يشتركان في P<sub>2</sub>، إذن هو خط واحد.',
    ],
    answer: 'النقاط الثلاث على استقامة واحدة.',
    flag: 'في الكراسة إحداثيا y للنقطتين P₂ و P₃ مكتوبان (−2 و 1) بدل (2 و −1)؛ وبالقيم المكتوبة حرفيًا لا تكون النقاط على استقامة واحدة. حسابات الكراسة نفسها (7 و 7 و 14) تتحقق بالقيم المعروضة هنا، فغالبًا خطأ نقل في إشارة y.',
    scene: { p1: [-1, 5, -1], p2: [1, 2, 5] },
  },
];

let lineGraph = null;
function initLine() {
  const state = { P1: { x: 1, y: 0, z: 1 }, P2: { x: 3, y: 3, z: -1 } };
  const graph = new Graph3D($('#line-graph'), {
    onPointMove: (id) => {
      if (id === 'P1') Object.assign(state.P1, graph.points.get('P1').pos);
      if (id === 'P2') Object.assign(state.P2, graph.points.get('P2').pos);
      card1.sync(); card2.sync(); update();
    },
  });
  graph.addPoint('P1', state.P1, { color: '#7c5cd6', label: 'P₁' });
  graph.addPoint('P2', state.P2, { color: '#cf8342', label: 'P₂' });
  graph.addSegment('P1', 'P2', { color: '#5f43b0', width: 2 });
  graph.addExtra((g, project) => {
    const a = project(state.P1), b = project(state.P2);
    const dx = b.x - a.x, dy = b.y - a.y;
    if (Math.hypot(dx, dy) < 2) return;
    svgEl('line', { x1: a.x - dx * 3, y1: a.y - dy * 3, x2: b.x + dx * 3, y2: b.y + dy * 3, stroke: '#5f43b0', 'stroke-width': 1.4, opacity: .45, 'stroke-dasharray': '7 6' }, g);
  });
  graph.reset();

  const controls = $('#line-controls');
  const card1 = pointCard(controls, { label: 'النقطة P₁', color: '#7c5cd6', pos: state.P1, onChange: () => { graph.setPoint('P1', state.P1); update(); } });
  const card2 = pointCard(controls, { label: 'النقطة P₂', color: '#cf8342', pos: state.P2, onChange: () => { graph.setPoint('P2', state.P2); update(); } });

  const gcd3 = (a, b, c) => {
    const g = (x, y) => y ? g(y, x % y) : Math.abs(x);
    return g(g(a, b), c) || 1;
  };
  function update() {
    const a = state.P2.x - state.P1.x, b = state.P2.y - state.P1.y, c = state.P2.z - state.P1.z;
    const r = Math.hypot(a, b, c);
    let dirText = `(${fmt(a)}, ${fmt(b)}, ${fmt(c)})`;
    if ([a, b, c].every(v => Math.abs(v - Math.round(v)) < 1e-9)) {
      const g = gcd3(Math.round(a), Math.round(b), Math.round(c));
      if (g > 1) dirText += ` ← مبسّطة (${Math.round(a) / g}, ${Math.round(b) / g}, ${Math.round(c) / g})`;
    }
    const cos = r ? [a / r, b / r, c / r] : [0, 0, 0];
    const ang = cos.map(v => Math.round(Math.acos(Math.min(1, Math.max(-1, v))) * 180 / Math.PI * 10) / 10);
    $('#line-readout').innerHTML = `
      <div class="metric"><span>أعداد الاتجاه (a, b, c)</span><strong dir="ltr">${dirText}</strong></div>
      <div class="metric"><span>جيوب تمام الاتجاه (l, m, n)</span><strong dir="ltr">(${fmt(cos[0])}, ${fmt(cos[1])}, ${fmt(cos[2])})</strong></div>
      <div class="metric"><span>زوايا الاتجاه α ، β ، γ</span><strong dir="ltr">${ang[0]}° ، ${ang[1]}° ، ${ang[2]}°</strong></div>
      <div class="metric"><span>طول القطعة r</span><strong dir="ltr">${Math.abs(r * r - Math.round(r * r)) < 1e-9 ? surdText(Math.round(r * r)) + ' ≈ ' : ''}${fmt(r)}</strong></div>`;
    graph.render();
  }
  renderExamples($('#line-examples'), LINE_EXAMPLES, (scene) => {
    Object.assign(state.P1, { x: scene.p1[0], y: scene.p1[1], z: scene.p1[2] });
    Object.assign(state.P2, { x: scene.p2[0], y: scene.p2[1], z: scene.p2[2] });
    graph.setPoint('P1', state.P1); graph.setPoint('P2', state.P2);
    card1.sync(); card2.sync(); update();
    $('#line-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureLine() { if (!lineGraph) lineGraph = initLine(); else lineGraph.reset(); }
document.querySelectorAll('[data-workspace="line"]').forEach(b => b.addEventListener('click', ensureLine));

/* ============================================================
   Topic 5 — الإحداثيات الأسطوانية والكروية
   ============================================================ */
const SYSTEMS_EXAMPLES = [
  {
    title: 'مثال 1 — كارتيزي إلى أسطواني (Lec 4)',
    q: 'أوجد الإحداثيات الأسطوانية للنقطة <bdi dir="ltr">(3, −3, −7)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r² = x² + y² = 9 + 9 = 18 ⟹ r = √18 = 3√2</span>',
      '<span class="math" dir="ltr">tan θ = y/x = −3/3 = −1</span>',
      'النقطة في المستوى xy تقع في الربع الرابع (x موجب و y سالب)، إذن <span class="math" dir="ltr">θ = −45°</span> (أو 315°)، والارتفاع z = −7 كما هو.',
    ],
    answer: 'الإحداثيات الأسطوانية: <bdi dir="ltr">(3√2, −45°, −7)</bdi>.',
    flag: 'في الكراسة مكتوب θ = 135°، لكن 135° في الربع الثاني (x سالب و y موجب)؛ بإحداثيات النقطة المعطاة الزاوية الصحيحة −45° أو 315°.',
    scene: { p: [3, -3, -7] },
  },
  {
    title: 'مثال 2 — أسطواني إلى كارتيزي (Lec 4)',
    q: 'أوجد الإحداثيات الكارتيزية للنقطة التي إحداثياتها الأسطوانية <bdi dir="ltr">(2, 2π/3, 1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r = 2</span> ، <span class="math" dir="ltr">θ = 2π/3 = 120°</span> ، <span class="math" dir="ltr">z = 1</span>',
      '<span class="math" dir="ltr">x = r cos θ = 2 cos 120° = 2 × (−1/2) = −1</span>',
      '<span class="math" dir="ltr">y = r sin θ = 2 sin 120° = 2 × (√3/2) = √3</span>',
    ],
    answer: 'الإحداثيات الكارتيزية: <bdi dir="ltr">(−1, √3, 1)</bdi>.',
    flag: 'في الكراسة x مكتوبة 1، والصح −1 لأن cos 120° = −1/2.',
    scene: { p: [-1, 1.73, 1] },
  },
  {
    title: 'مثال 3 — وصف سطح بالأسطواني (Lec 4)',
    q: 'صِف بالإحداثيات الأسطوانية السطح الذي معادلته الكارتيزية: <bdi dir="ltr">z² = x² − y²</bdi>',
    steps: [
      'نعوّض <span class="math" dir="ltr">x = r cos θ</span> و <span class="math" dir="ltr">y = r sin θ</span>:',
      '<span class="math" dir="ltr">z² = r² cos²θ − r² sin²θ = r² (cos²θ − sin²θ)</span>',
      'وبمتطابقة الزاوية المضاعفة: <span class="math" dir="ltr">cos²θ − sin²θ = cos 2θ</span>',
    ],
    answer: 'المعادلة الأسطوانية: <bdi dir="ltr">z² = r² cos(2θ)</bdi>.',
  },
  {
    title: 'مثال 1 — كروي إلى كارتيزي (Lec 5)',
    q: 'النقطة <bdi dir="ltr">(2, π/4, π/3)</bdi> معطاة بالإحداثيات الكروية. أوجد إحداثياتها المستطيلة (الكارتيزية).',
    steps: [
      '<span class="math" dir="ltr">ρ = 2</span> ، <span class="math" dir="ltr">θ = π/4 = 45°</span> ، <span class="math" dir="ltr">φ = π/3 = 60°</span>',
      '<span class="math" dir="ltr">x = ρ sin φ cos θ = 2 × (√3/2) × (1/√2) = √(3/2)</span>',
      '<span class="math" dir="ltr">y = ρ sin φ sin θ = 2 × (√3/2) × (1/√2) = √(3/2)</span>',
      '<span class="math" dir="ltr">z = ρ cos φ = 2 × (1/2) = 1</span>',
    ],
    answer: 'الإحداثيات الكارتيزية: <bdi dir="ltr">(√(3/2), √(3/2), 1) ≈ (1.22, 1.22, 1)</bdi>.',
    scene: { p: [1.22, 1.22, 1] },
  },
  {
    title: 'مثال 2 — وصف أسطح كروية (Lec 5)',
    q: 'صِف السطح المعطى بكل معادلة كروية: (أ) <bdi dir="ltr">φ = 5π/6</bdi> ، (ب) <bdi dir="ltr">ρ = 6</bdi>',
    steps: [
      '(أ) φ ثابتة تعني أن كل النقاط تصنع نفس الزاوية مع محور z الموجب: نصف مخروط حول محور z، ونصف زاويته 5π/6 = 150°.',
      'ولأن 150° أكبر من 90°، فالمخروط مفتوح حول الاتجاه السالب لمحور z (النصف السفلي).',
      '(ب) ρ ثابتة تعني أن بُعد كل النقاط عن الأصل ثابت: كرة مركزها الأصل.',
    ],
    answer: '(أ) نصف مخروط سفلي نصف زاويته 150°، (ب) كرة نصف قطرها <bdi dir="ltr">6</bdi>.',
    flag: 'في الكراسة وُصف مخروط φ = 5π/6 بأنه «علوي»، والصح سفلي لأن φ تُقاس من الاتجاه الموجب لمحور z وتجاوزت 90°.',
    scene: { p: [0, 0, 6] },
  },
  {
    title: 'مثال 3 — كرة بالإحداثيات الكروية (Lec 5)',
    q: 'أوجد معادلة بالإحداثيات الكروية للكرة: <bdi dir="ltr">x² + y² + z² − 2az = 0</bdi> حيث <bdi dir="ltr">a &gt; 0</bdi>.',
    steps: [
      'بإكمال المربع أولًا: <span class="math" dir="ltr">x² + y² + (z − a)² = a²</span> — كرة مركزها (0, 0, a) ونصف قطرها a، تمس المستوى xy عند الأصل.',
      'نعوّض <span class="math" dir="ltr">x² + y² + z² = ρ²</span> و <span class="math" dir="ltr">z = ρ cos φ</span> في المعادلة الأصلية:',
      '<span class="math" dir="ltr">ρ² − 2a ρ cos φ = 0 ⟹ ρ (ρ − 2a cos φ) = 0</span>',
      'إما ρ = 0 (نقطة الأصل، وهي على الكرة فعلًا) أو:',
    ],
    answer: 'المعادلة الكروية: <bdi dir="ltr">ρ = 2a cos φ</bdi> — لاحظ أنها ليست ثابتًا؛ ρ تتغير مع φ لترسم نفس الكرة.',
    scene: { p: [0, 0, 2] },
  },
];

let systemsGraph = null;
function initSystems() {
  const state = { P: { x: 3, y: -3, z: -7 } };
  const graph = new Graph3D($('#systems-graph'), {
    onPointMove: () => { Object.assign(state.P, graph.points.get('P').pos); card.sync(); update(); },
  });
  graph.addPoint('P', state.P, { color: '#7c5cd6', label: 'P' });
  graph.reset();

  const controls = $('#systems-controls');
  const card = pointCard(controls, { label: 'النقطة P', color: '#7c5cd6', pos: state.P, onChange: () => { graph.setPoint('P', state.P); update(); } });

  function update() {
    const { x, y, z } = state.P;
    const r = Math.hypot(x, y);
    const rho = Math.hypot(x, y, z);
    let theta = Math.atan2(y, x) * 180 / Math.PI;
    if (theta < 0) theta += 360;
    const phi = rho ? Math.acos(Math.min(1, Math.max(-1, z / rho))) * 180 / Math.PI : 0;
    $('#systems-readout').innerHTML = `
      <div class="metric"><span>كارتيزي (x, y, z)</span><strong dir="ltr">(${fmt(x)}, ${fmt(y)}, ${fmt(z)})</strong></div>
      <div class="metric"><span>أسطواني (r, θ, z)</span><strong dir="ltr">(${fmt(r)}, ${fmt(theta)}°, ${fmt(z)})</strong></div>
      <div class="metric"><span>كروي (ρ, θ, φ)</span><strong dir="ltr">(${fmt(rho)}, ${fmt(theta)}°, ${fmt(phi)}°)</strong></div>`;
  }
  renderExamples($('#systems-examples'), SYSTEMS_EXAMPLES, (scene) => {
    Object.assign(state.P, { x: scene.p[0], y: scene.p[1], z: scene.p[2] });
    graph.setPoint('P', state.P);
    card.sync(); update();
    $('#systems-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureSystems() { if (!systemsGraph) systemsGraph = initSystems(); else systemsGraph.reset(); }
document.querySelectorAll('[data-workspace="systems"]').forEach(b => b.addEventListener('click', ensureSystems));

/* بطاقات إضافية لموضوع الأنظمة: Section 4 (صفحات 33–34) */
SYSTEMS_EXAMPLES.push(
  {
    title: 'Section 4 — مثال 1: كارتيزي إلى أسطواني',
    q: 'أوجد الإحداثيات الأسطوانية للنقطة ذات الإحداثيات المستطيلة <bdi dir="ltr">(3, −3, −7)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r² = x² + y² = 9 + 9 = 18 ⟹ r = 3√2</span>',
      '<span class="math" dir="ltr">tan θ = y/x = −1</span>، والنقطة في الربع الرابع، إذن <span class="math" dir="ltr">θ = 2π − π/4 = 7π/4</span>',
      'الارتفاع z = −7 كما هو.',
    ],
    answer: 'الإحداثيات الأسطوانية: <bdi dir="ltr">(3√2, 7π/4, −7)</bdi>.',
    flag: 'لاحظ: نفس النقطة ظهرت في Lec 4 مكتوبة θ = 135°، وهنا في Section 4 استُخدمت 7π/4 — وهي الصحيحة.',
    scene: { p: [3, -3, -7] },
  },
  {
    title: 'Section 4 — مثال 2: إلى الأسطواني والكروي معًا',
    q: 'حوّل الإحداثيات المستطيلة <bdi dir="ltr">(−1, 1, √6)</bdi> إلى إحداثيات أسطوانية وكروية.',
    steps: [
      '<strong>أسطواني:</strong> <span class="math" dir="ltr">r = √(1 + 1) = √2</span>، و <span class="math" dir="ltr">tan θ = 1/(−1) = −1</span> والنقطة في الربع الثاني إذن <span class="math" dir="ltr">θ = π − π/4 = 3π/4</span>، و z = √6.',
      '<strong>كروي:</strong> <span class="math" dir="ltr">ρ = √(1 + 1 + 6) = √8 = 2√2</span>، و θ نفسها 3π/4.',
      '<span class="math" dir="ltr">tan φ = √(x² + y²)/z = √2/√6 = 1/√3 ⟹ φ = π/6</span>',
    ],
    answer: 'أسطواني: <bdi dir="ltr">(√2, 3π/4, √6)</bdi> — كروي: <bdi dir="ltr">(2√2, 3π/4, π/6)</bdi>.',
    flag: 'في الكراسة في الجزء الكروي مكتوب tan θ = 1/(−1) = 1، والصح −1؛ لكن الزاوية النهائية 3π/4 صحيحة لأن النقطة في الربع الثاني.',
    scene: { p: [-1, 1, 2.45] },
  },
  {
    title: 'Section 4 — مثال 3: وصف سطح أسطواني',
    q: 'صِف السطح المعطى بالمعادلة الأسطوانية: <bdi dir="ltr">r² + z² = 9</bdi>',
    steps: [
      'بما أن <span class="math" dir="ltr">r² = x² + y²</span>، نعوّض:',
      '<span class="math" dir="ltr">x² + y² + z² = 9</span>',
      'وهي الصورة القياسية لكرة مركزها الأصل ونصف قطرها √9.',
    ],
    answer: 'كرة مركزها <bdi dir="ltr">(0, 0, 0)</bdi> ونصف قطرها <bdi dir="ltr">3</bdi>.',
    scene: { p: [0, 0, 3] },
  },
  {
    title: 'Sheet — تحويل كروي (بحلّه)',
    q: 'حوّل الإحداثيات الكروية <bdi dir="ltr">(3, π/4, π/6)</bdi> إلى إحداثيات أسطوانية وكارتيزية. (سؤال Sheet في الكراسة بدون حل — الحل هنا.)',
    steps: [
      'هنا <span class="math" dir="ltr">ρ = 3</span> ، <span class="math" dir="ltr">θ = π/4</span> ، <span class="math" dir="ltr">φ = π/6</span>.',
      '<strong>كارتيزي:</strong> <span class="math" dir="ltr">x = ρ sin φ cos θ = 3 × (1/2) × (√2/2) = 3√2/4</span>، وبالمثل <span class="math" dir="ltr">y = 3√2/4</span>، و <span class="math" dir="ltr">z = ρ cos φ = 3 × (√3/2) = 3√3/2</span>.',
      '<strong>أسطواني:</strong> <span class="math" dir="ltr">r = ρ sin φ = 3/2</span>، و θ = π/4 كما هي، و z = 3√3/2.',
    ],
    answer: 'كارتيزي: <bdi dir="ltr">(3√2/4, 3√2/4, 3√3/2)</bdi> — أسطواني: <bdi dir="ltr">(3/2, π/4, 3√3/2)</bdi>.',
    scene: { p: [1.06, 1.06, 2.6] },
  },
);

/* ============================================================
   Topic 6 — معادلات الخط المستقيم: الاتجاهية والبارامترية والمتماثلة
   ============================================================ */
const LINEEQ_EXAMPLES = [
  {
    title: 'Quiz — خط يوازي متجهًا معلومًا',
    q: 'أوجد المعادلات البارامترية للخط المار بالنقطة <bdi dir="ltr">(−2, 0, 4)</bdi> والموازي للمتجه <bdi dir="ltr">v = 2i + 4j − 2k</bdi> (وبقية الصور).',
    steps: [
      'الاتجاهية: <span class="math" dir="ltr">(x, y, z) = (−2, 0, 4) + t(2, 4, −2)</span>',
      'البارامترية: <span class="math" dir="ltr">x = −2 + 2t</span> ، <span class="math" dir="ltr">y = 4t</span> ، <span class="math" dir="ltr">z = 4 − 2t</span>',
      'المتماثلة: نساوي نسب الفروق إلى مركبات الاتجاه:',
      '<span class="math" dir="ltr">(x + 2)/2 = y/4 = (z − 4)/(−2)</span>',
    ],
    answer: 'الصور الثلاث كما في الخطوات.',
    scene: { p0: [-2, 0, 4], v: [2, 4, -2] },
  },
  {
    title: 'مثال 4 — خط يمر بنقطتين',
    q: 'اكتب الصور الثلاث لمعادلة الخط المار بالنقطتين <bdi dir="ltr">A(2, −1, 3)</bdi> و <bdi dir="ltr">B(1, 4, −3)</bdi>.',
    steps: [
      'الاتجاه هو الفرق بين النقطتين: <span class="math" dir="ltr">v = AB→ = B − A = (−1, 5, −6)</span>',
      'الاتجاهية (بنقطة البداية A): <span class="math" dir="ltr">(x, y, z) = (2, −1, 3) + t(−1, 5, −6)</span>',
      'البارامترية: <span class="math" dir="ltr">x = 2 − t</span> ، <span class="math" dir="ltr">y = −1 + 5t</span> ، <span class="math" dir="ltr">z = 3 − 6t</span>',
      'المتماثلة: <span class="math" dir="ltr">(x − 2)/(−1) = (y + 1)/5 = (z − 3)/(−6)</span>',
      'ملحوظة: عند t = 1 نحصل على B نفسها — تحقق سريع إنك ماشي صح.',
    ],
    answer: 'الصور الثلاث كما في الخطوات.',
    scene: { p0: [2, -1, 3], v: [-1, 5, -6] },
  },
  {
    title: 'مثال 5.4 — خط يمر بنقطتين',
    q: 'أوجد المعادلتين البارامترية والمتماثلة للخط المار بالنقطتين <bdi dir="ltr">A(2, 4, −3)</bdi> و <bdi dir="ltr">B(3, −1, 1)</bdi>.',
    steps: [
      'لأي معادلة خط نحتاج أولًا: نقطة عليه + متجهًا موازيًا له.',
      '<span class="math" dir="ltr">v = AB→ = (3 − 2, −1 − 4, 1 + 3) = (1, −5, 4)</span>',
      'الاتجاهية: <span class="math" dir="ltr">(x, y, z) = (2, 4, −3) + t(1, −5, 4)</span>',
      'البارامترية: <span class="math" dir="ltr">x = 2 + t</span> ، <span class="math" dir="ltr">y = 4 − 5t</span> ، <span class="math" dir="ltr">z = −3 + 4t</span>',
      'المتماثلة: <span class="math" dir="ltr">(x − 2)/1 = (y − 4)/(−5) = (z + 3)/4</span>',
    ],
    answer: 'المعادلتان كما في الخطوات.',
    scene: { p0: [2, 4, -3], v: [1, -5, 4] },
  },
  {
    title: 'مثال 3 — تقاطع الخط مع المستوى xy',
    q: 'عند أي نقطة يتقاطع الخط <bdi dir="ltr">(x − 2)/1 = (y − 4)/(−5) = (z + 3)/4</bdi> مع المستوى xy؟',
    steps: [
      'معادلة المستوى xy هي <span class="math" dir="ltr">z = 0</span>، فنعوّض بها في نسبة z:',
      '<span class="math" dir="ltr">(0 + 3)/4 = 3/4</span> — إذن قيمة النسب الثلاث كلها عند التقاطع = 3/4 (وهي قيمة t).',
      'من نسبة x: <span class="math" dir="ltr">(x − 2)/1 = 3/4 ⟹ 4(x − 2) = 3 ⟹ x = 11/4</span>',
      'من نسبة y: <span class="math" dir="ltr">(y − 4)/(−5) = 3/4 ⟹ 4(y − 4) = −15 ⟹ y = 1/4</span>',
    ],
    answer: 'نقطة التقاطع: <bdi dir="ltr">(11/4, 1/4, 0)</bdi>.',
    scene: { p0: [2, 4, -3], v: [1, -5, 4], lam: 0.75 },
  },
  {
    title: 'مثال 5.3 — حركة طائرة هليكوبتر',
    q: 'طائرة هليكوبتر تطير من مهبط عند نقطة الأصل مباشرة في اتجاه النقطة <bdi dir="ltr">(1, 1, 1)</bdi> بسرعة <bdi dir="ltr">60 ft/sec</bdi>. ما موقعها بعد <bdi dir="ltr">10 sec</bdi>؟',
    steps: [
      'اتجاه الحركة <span class="math" dir="ltr">v = (1, 1, 1)</span>، ومتجه الوحدة في هذا الاتجاه:',
      '<span class="math" dir="ltr">v/|v| = (1, 1, 1)/√3 = (1/√3, 1/√3, 1/√3)</span>',
      'المسافة المقطوعة في الزمن t هي السرعة × الزمن، والبارامتر هنا هو الزمن نفسه:',
      '<span class="math" dir="ltr">r(t) = r<sub>0</sub> + (speed × t) × (v/|v|)</span>',
      'عند t = 10: المسافة = 60 × 10 = 600 ft، إذن:',
      '<span class="math" dir="ltr">r = 600 × (1/√3, 1/√3, 1/√3) = (200√3, 200√3, 200√3)</span>',
    ],
    answer: 'الموقع بعد 10 ثوانٍ: <bdi dir="ltr">(200√3, 200√3, 200√3) ≈ (346.4, 346.4, 346.4) ft</bdi>، على بُعد 600 ft من الأصل.',
  },
];

let lineeqGraph = null;
function initLineeq() {
  const state = { P0: { x: 2, y: 4, z: -3 }, Q: { x: 3, y: -1, z: 1 }, lam: 1 };
  const graph = new Graph3D($('#lineeq-graph'), {
    onPointMove: (id) => {
      if (id === 'P0') Object.assign(state.P0, graph.points.get('P0').pos);
      if (id === 'Q') Object.assign(state.Q, graph.points.get('Q').pos);
      card0.sync(); cardQ.sync(); update();
    },
  });
  graph.addPoint('P0', state.P0, { color: '#7c5cd6', label: 'P₀' });
  graph.addPoint('Q', state.Q, { color: '#cf8342', label: 'Q' });
  graph.addSegment('P0', 'Q', { color: '#5f43b0', width: 2 });
  graph.addExtra((g, project) => {
    const a = project(state.P0), b = project(state.Q);
    const dx = b.x - a.x, dy = b.y - a.y;
    if (Math.hypot(dx, dy) < 2) return;
    svgEl('line', { x1: a.x - dx * 3, y1: a.y - dy * 3, x2: b.x + dx * 3, y2: b.y + dy * 3, stroke: '#5f43b0', 'stroke-width': 1.4, opacity: .45, 'stroke-dasharray': '7 6' }, g);
  });
  graph.reset();

  const controls = $('#lineeq-controls');
  const card0 = pointCard(controls, { label: 'نقطة البداية P₀', color: '#7c5cd6', pos: state.P0, onChange: () => { graph.setPoint('P0', state.P0); update(); } });
  const cardQ = pointCard(controls, { label: 'نقطة الاتجاه Q', color: '#cf8342', pos: state.Q, onChange: () => { graph.setPoint('Q', state.Q); update(); } });
  const lamWrap = document.createElement('div');
  lamWrap.className = 'point-card';
  lamWrap.innerHTML = `<header><span class="dot" style="background:#3d9a50"></span><strong>البارامتر λ</strong></header>
    <div class="point-z"><span>λ</span><input type="range" min="-3" max="3" step="0.25" value="1"><strong dir="ltr" id="lineeq-lam-val">1</strong></div>`;
  controls.appendChild(lamWrap);
  const lamRange = lamWrap.querySelector('input[type=range]');
  lamRange.addEventListener('input', () => { state.lam = parseFloat(lamRange.value); $('#lineeq-lam-val').textContent = fmt(state.lam); update(); });

  const dir = () => ({ x: state.Q.x - state.P0.x, y: state.Q.y - state.P0.y, z: state.Q.z - state.P0.z });
  function update() {
    const v = dir(), p = state.P0, lam = state.lam;
    const R = { x: p.x + lam * v.x, y: p.y + lam * v.y, z: p.z + lam * v.z };
    if (!graph.points.has('R')) graph.addPoint('R', R, { color: '#3d9a50', label: 'R', draggable: false });
    else graph.setPoint('R', R);
    const term = (coef, base) => coef === 0 ? `${fmt(base)}` : base === 0 ? `${fmt(coef)}λ` : `${fmt(base)} ${coef > 0 ? '+' : '−'} ${fmt(Math.abs(coef))}λ`;
    const symPart = (name, base, coef) => coef === 0 ? `${name} = ${fmt(base)}` : `${base === 0 ? name : `(${name} ${base > 0 ? '−' : '+'} ${fmt(Math.abs(base))})`}/${fmt(coef)}`;
    $('#lineeq-readout').innerHTML = `
      <div class="metric"><span>الاتجاه v = Q − P₀</span><strong dir="ltr">(${fmt(v.x)}, ${fmt(v.y)}, ${fmt(v.z)})</strong></div>
      <div class="metric"><span>الاتجاهية</span><strong dir="ltr" style="font-size:.92rem">(x, y, z) = (${fmt(p.x)}, ${fmt(p.y)}, ${fmt(p.z)}) + λ(${fmt(v.x)}, ${fmt(v.y)}, ${fmt(v.z)})</strong></div>
      <div class="metric"><span>البارامترية</span><strong dir="ltr" style="font-size:.92rem">x = ${term(v.x, p.x)}<br>y = ${term(v.y, p.y)}<br>z = ${term(v.z, p.z)}</strong></div>
      <div class="metric"><span>المتماثلة</span><strong dir="ltr" style="font-size:.92rem">${symPart('x', p.x, v.x)} = ${symPart('y', p.y, v.y)} = ${symPart('z', p.z, v.z)}</strong></div>
      <div class="metric"><span>النقطة R عند λ = ${fmt(lam)}</span><strong dir="ltr">(${fmt(R.x)}, ${fmt(R.y)}, ${fmt(R.z)})</strong></div>`;
    graph.render();
  }
  renderExamples($('#lineeq-examples'), LINEEQ_EXAMPLES, (scene) => {
    Object.assign(state.P0, { x: scene.p0[0], y: scene.p0[1], z: scene.p0[2] });
    Object.assign(state.Q, { x: scene.p0[0] + scene.v[0], y: scene.p0[1] + scene.v[1], z: scene.p0[2] + scene.v[2] });
    if (scene.lam !== undefined) { state.lam = scene.lam; lamRange.value = scene.lam; $('#lineeq-lam-val').textContent = fmt(scene.lam); }
    graph.setPoint('P0', state.P0); graph.setPoint('Q', state.Q);
    card0.sync(); cardQ.sync(); update();
    $('#lineeq-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureLineeq() { if (!lineeqGraph) lineeqGraph = initLineeq(); else lineeqGraph.reset(); }
document.querySelectorAll('[data-workspace="lineeq"]').forEach(b => b.addEventListener('click', ensureLineeq));

/* ============================================================
   Topic 7 — خطان في الفراغ + مسافة نقطة عن خط
   ============================================================ */
const TWOLINES_EXAMPLES = [
  {
    title: 'مثال 5.5 — إثبات أن خطين متخالفان',
    q: 'أثبت أن الخطين <bdi dir="ltr">L<sub>1</sub>: x = 1 + t ، y = −2 + 3t ، z = 4 − t</bdi> و <bdi dir="ltr">L<sub>2</sub>: x = 2s ، y = 3 + s ، z = −3 + 4s</bdi> متخالفان.',
    steps: [
      'L<sub>1</sub> يمر بـ (1, −2, 4) في اتجاه v<sub>1</sub> = (1, 3, −1)، و L<sub>2</sub> يمر بـ (0, 3, −3) في اتجاه v<sub>2</sub> = (2, 1, 4).',
      '<strong>أولًا التوازي:</strong> النسب <span class="math" dir="ltr">1/2 ≠ 3/1 ≠ −1/4</span> غير متناسبة، إذن ليسا متوازيين.',
      '<strong>ثانيًا التقاطع:</strong> نساوي المركبات: <span class="math" dir="ltr">1 + t = 2s …(1)</span> ، <span class="math" dir="ltr">−2 + 3t = 3 + s …(2)</span> ، <span class="math" dir="ltr">4 − t = −3 + 4s …(3)</span>',
      'من (1) و (2): <span class="math" dir="ltr">s = 8/5</span> و <span class="math" dir="ltr">t = 11/5</span>.',
      'نعوّض في (3): الطرف الأيسر <span class="math" dir="ltr">4 − 11/5 = 9/5</span> والأيمن <span class="math" dir="ltr">−3 + 4(8/5) = 17/5</span> — غير متساويين، فالمعادلة الثالثة غير محققة.',
    ],
    answer: 'لا توازي ولا تقاطع ⟹ الخطان <strong>متخالفان</strong> (لا يجمعهما مستوى واحد).',
    scene: { a1: [1, -2, 4], a2: [2, 1, 3], b1: [0, 3, -3], b2: [2, 4, 1], s: [1, 1, 5] },
  },
  {
    title: 'مثال — مسافة نقطة عن خط مستقيم',
    q: 'أوجد مسافة النقطة <bdi dir="ltr">S(1, 1, 5)</bdi> عن الخط <bdi dir="ltr">L: x = 1 + t ، y = 3 − t ، z = 2t</bdi>.',
    steps: [
      'نقطة على الخط عند t = 0: <span class="math" dir="ltr">P(1, 3, 0)</span>، واتجاه الخط <span class="math" dir="ltr">v = (1, −1, 2)</span>.',
      '<span class="math" dir="ltr">PS→ = S − P = (0, −2, 5)</span>',
      'الضرب الاتجاهي: <span class="math" dir="ltr">PS→ × v = | i j k ; 0 −2 5 ; 1 −1 2 | = (1, 5, 2)</span>',
      '<span class="math" dir="ltr">|PS→ × v| = √(1 + 25 + 4) = √30</span> ، <span class="math" dir="ltr">|v| = √(1 + 1 + 4) = √6</span>',
      '<span class="math" dir="ltr">b = √30 / √6 = √5</span>',
      'الفكرة: |PS→ × v| = |PS→| |v| sin θ، و b = |PS→| sin θ هي المسافة العمودية نفسها.',
    ],
    answer: 'المسافة العمودية: <bdi dir="ltr">√5 ≈ 2.24</bdi> وحدة.',
    scene: { a1: [1, 3, 0], a2: [2, 2, 2], b1: [0, 3, -3], b2: [2, 4, 1], s: [1, 1, 5] },
  },
];

let twolinesGraph = null;
function initTwolines() {
  const state = {
    A1: { x: 1, y: -2, z: 4 }, A2: { x: 2, y: 1, z: 3 },
    B1: { x: 0, y: 3, z: -3 }, B2: { x: 2, y: 4, z: 1 },
    S: { x: 1, y: 1, z: 5 },
  };
  const graph = new Graph3D($('#twolines-graph'), {
    onPointMove: (id) => {
      if (state[id]) Object.assign(state[id], graph.points.get(id).pos);
      for (const c of cards) c.sync();
      update();
    },
  });
  graph.addPoint('A1', state.A1, { color: '#7c5cd6', label: 'A₁' });
  graph.addPoint('A2', state.A2, { color: '#7c5cd6', label: 'A₂' });
  graph.addPoint('B1', state.B1, { color: '#cf8342', label: 'B₁' });
  graph.addPoint('B2', state.B2, { color: '#cf8342', label: 'B₂' });
  graph.addPoint('S', state.S, { color: '#3d9a50', label: 'S' });
  graph.addSegment('A1', 'A2', { color: '#5f43b0', width: 2.5 });
  graph.addSegment('B1', 'B2', { color: '#cf8342', width: 2.5 });
  const extend = (p, q, color) => (g, project) => {
    const a = project(p), b = project(q);
    const dx = b.x - a.x, dy = b.y - a.y;
    if (Math.hypot(dx, dy) < 2) return;
    svgEl('line', { x1: a.x - dx * 3, y1: a.y - dy * 3, x2: b.x + dx * 3, y2: b.y + dy * 3, stroke: color, 'stroke-width': 1.3, opacity: .4, 'stroke-dasharray': '7 6' }, g);
  };
  graph.addExtra(extend(state.A1, state.A2, '#5f43b0'));
  graph.addExtra(extend(state.B1, state.B2, '#cf8342'));
  graph.reset();

  const controls = $('#twolines-controls');
  const defs = [
    ['A1', 'L₁ — النقطة A₁', '#7c5cd6'], ['A2', 'L₁ — النقطة A₂', '#7c5cd6'],
    ['B1', 'L₂ — النقطة B₁', '#cf8342'], ['B2', 'L₂ — النقطة B₂', '#cf8342'],
    ['S', 'النقطة S', '#3d9a50'],
  ];
  const cards = defs.map(([id, label, color]) => pointCard(controls, {
    label, color, pos: state[id],
    onChange: () => { graph.setPoint(id, state[id]); update(); },
  }));

  const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
  const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
  const len = a => Math.hypot(a.x, a.y, a.z);
  const vec = a => `(${fmt(a.x)}, ${fmt(a.y)}, ${fmt(a.z)})`;
  const EPS = 1e-9;
  function relation() {
    const d1 = sub(state.A2, state.A1), d2 = sub(state.B2, state.B1);
    if (len(d1) < EPS || len(d2) < EPS) return { text: 'أحد الخطين منطبق على نقطة (نقطتان متطابقتان)', point: null };
    if (len(cross(d1, d2)) < 1e-7) {
      const w = sub(state.B1, state.A1);
      return len(cross(w, d1)) < 1e-7
        ? { text: 'متطابقان — نقاط مشتركة لا نهائية', point: null }
        : { text: 'متوازيان — لا نقاط مشتركة', point: null };
    }
    const w = sub(state.B1, state.A1);
    const keys = ['x', 'y', 'z'];
    let best = null;
    for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
      const det = d1[keys[i]] * (-d2[keys[j]]) - d1[keys[j]] * (-d2[keys[i]]);
      if (!best || Math.abs(det) > Math.abs(best.det)) best = { i, j, det };
    }
    const ki = keys[best.i], kj = keys[best.j];
    const s = (w[ki] * (-d2[kj]) - w[kj] * (-d2[ki])) / best.det;
    const P = { x: state.A1.x + s * d1.x, y: state.A1.y + s * d1.y, z: state.A1.z + s * d1.z };
    const resid = len(cross(sub(P, state.B1), d2)) / len(d2);
    return resid < 0.01
      ? { text: 'متقاطعان في نقطة واحدة', point: P }
      : { text: 'متخالفان — لا توازٍ ولا تقاطع', point: null };
  }
  function update() {
    const d1 = sub(state.A2, state.A1), d2 = sub(state.B2, state.B1);
    const rel = relation();
    const PS = sub(state.S, state.A1);
    const dist = len(d1) > EPS ? len(cross(PS, d1)) / len(d1) : 0;
    $('#twolines-readout').innerHTML = `
      <div class="metric"><span>اتجاه L₁ و L₂</span><strong dir="ltr">${vec(d1)} ، ${vec(d2)}</strong></div>
      <div class="metric"><span>علاقة الخطين</span><strong>${rel.text}</strong></div>
      ${rel.point ? `<div class="metric"><span>نقطة التقاطع</span><strong dir="ltr">${vec(rel.point)}</strong></div>` : ''}
      <div class="metric"><span>مسافة S عن L₁</span><strong dir="ltr">${fmt(dist)}</strong></div>`;
    graph.render();
  }
  renderExamples($('#twolines-examples'), TWOLINES_EXAMPLES, (scene) => {
    for (const [key, id] of [['a1', 'A1'], ['a2', 'A2'], ['b1', 'B1'], ['b2', 'B2'], ['s', 'S']]) {
      Object.assign(state[id], { x: scene[key][0], y: scene[key][1], z: scene[key][2] });
      graph.setPoint(id, state[id]);
    }
    for (const c of cards) c.sync();
    update();
    $('#twolines-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensureTwolines() { if (!twolinesGraph) twolinesGraph = initTwolines(); else twolinesGraph.reset(); }
document.querySelectorAll('[data-workspace="twolines"]').forEach(b => b.addEventListener('click', ensureTwolines));
