/* Geometry Lab — topic modules. Each workspace tab gets a scene + controls
   + the lecture's own questions with detailed solutions (the practice section). */
import { Graph3D } from './graph3d.js?v=5';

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
   Topic 1 — Coordinates, distance between two points, and the midpoint
   ============================================================ */
const COORD_EXAMPLES = [
  {
    title: 'Distance between two points',
    q: 'Find the distance between the points <bdi dir="ltr">P<sub>1</sub>(1, 2, −1)</bdi> and <bdi dir="ltr">P<sub>2</sub>(2, 0, 3)</bdi>.',
    steps: [
      'Write the distance formula between two points in space:',
      '<span class="math" dir="ltr">d = √[(x<sub>2</sub>−x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub>−y<sub>1</sub>)<sup>2</sup> + (z<sub>2</sub>−z<sub>1</sub>)<sup>2</sup>]</span>',
      'Substitute the coordinates of the two points:',
      '<span class="math" dir="ltr">d = √[(2−1)<sup>2</sup> + (0−2)<sup>2</sup> + (3−(−1))<sup>2</sup>] = √[1 + 4 + 16]</span>',
    ],
    answer: '<bdi dir="ltr">d = √21 ≈ 4.58</bdi> units — distance is always a positive quantity.',
    scene: { p1: [1, 2, -1], p2: [2, 0, 3] },
  },
  {
    title: 'Distance between two points (2)',
    q: 'Find the distance between the points <bdi dir="ltr">P<sub>1</sub>(1, 2, −1)</bdi> and <bdi dir="ltr">P<sub>2</sub>(2, 0, 4)</bdi>.',
    steps: [
      'Substitute in the distance formula:',
      '<span class="math" dir="ltr">d = √[(2−1)<sup>2</sup> + (0−2)<sup>2</sup> + (4−(−1))<sup>2</sup>] = √[1 + 4 + 25]</span>',
    ],
    answer: '<bdi dir="ltr">d = √30 ≈ 5.48</bdi> units.',
    scene: { p1: [1, 2, -1], p2: [2, 0, 4] },
  },
  {
    title: 'Distance: exact value',
    q: 'Find the distance <bdi dir="ltr">P<sub>1</sub>P<sub>2</sub></bdi> if <bdi dir="ltr">P<sub>1</sub>(8, 5, 4)</bdi> and <bdi dir="ltr">P<sub>2</sub>(5, 2, 2)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">|P<sub>1</sub>P<sub>2</sub>| = √[(5−8)<sup>2</sup> + (2−5)<sup>2</sup> + (2−4)<sup>2</sup>] = √[9 + 9 + 4]</span>',
    ],
    answer: '<bdi dir="ltr">√22 ≈ 4.69</bdi> units.',
    scene: { p1: [8, 5, 4], p2: [5, 2, 2] },
  },
  {
    title: 'Distance: exact value (2)',
    q: 'Find the distance between <bdi dir="ltr">P(2, 0, 3)</bdi> and <bdi dir="ltr">P<sub>2</sub>(1, 1, 1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(1−2)<sup>2</sup> + (1−0)<sup>2</sup> + (1−3)<sup>2</sup>] = √[1 + 1 + 4]</span>',
    ],
    answer: '<bdi dir="ltr">√6 ≈ 2.45</bdi> units.',
    scene: { p1: [2, 0, 3], p2: [1, 1, 1] },
  },
  {
    title: 'Distance: simplifying the radical',
    q: 'Find the distance between <bdi dir="ltr">P<sub>1</sub>(3, 5, 7)</bdi> and <bdi dir="ltr">P<sub>2</sub>(4, 6, −8)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(4−3)<sup>2</sup> + (6−5)<sup>2</sup> + (−8−7)<sup>2</sup>] = √[1 + 1 + 225]</span>',
    ],
    answer: '<bdi dir="ltr">√227 ≈ 15.07</bdi> units.',
    scene: { p1: [3, 5, 7], p2: [4, 6, -8] },
  },
  {
    title: 'Distance: simplifying the radical (2)',
    q: 'Find the distance between <bdi dir="ltr">P<sub>1</sub>(−3, −2, 1)</bdi> and <bdi dir="ltr">P<sub>2</sub>(3, 2, −1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">d = √[(3−(−3))<sup>2</sup> + (2−(−2))<sup>2</sup> + (−1−1)<sup>2</sup>] = √[36 + 16 + 4] = √56</span>',
      'Simplify the radical: <span class="math" dir="ltr">√56 = 2√14</span>',
    ],
    answer: '<bdi dir="ltr">2√14 ≈ 7.48</bdi> units.',
    scene: { p1: [-3, -2, 1], p2: [3, 2, -1] },
  },
  {
    title: 'The midpoint of a segment',
    q: 'Find the midpoint between <bdi dir="ltr">P<sub>1</sub>(−1, 2, −3)</bdi> and <bdi dir="ltr">P<sub>2</sub>(5, 2, 7)</bdi>.',
    steps: [
      'The midpoint formula: average the corresponding coordinates:',
      '<span class="math" dir="ltr">P = ( (x<sub>1</sub>+x<sub>2</sub>)/2 , (y<sub>1</sub>+y<sub>2</sub>)/2 , (z<sub>1</sub>+z<sub>2</sub>)/2 )</span>',
      '<span class="math" dir="ltr">P = ( (5+(−1))/2 , (2+2)/2 , (7+(−3))/2 )</span>',
    ],
    answer: 'The midpoint is <bdi dir="ltr">(2, 2, 2)</bdi>.',
    scene: { p1: [-1, 2, -3], p2: [5, 2, 7], mid: true },
  },
  {
    title: 'Midpoint (a)',
    q: 'Find the midpoint of the segment joining <bdi dir="ltr">P<sub>1</sub>(−4, 8, 6)</bdi> and <bdi dir="ltr">P<sub>2</sub>(6, −4, −2)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−4+6)/2 , (8+(−4))/2 , (6+(−2))/2 )</span>',
    ],
    answer: 'The midpoint is <bdi dir="ltr">(1, 2, 2)</bdi>.',
    scene: { p1: [-4, 8, 6], p2: [6, -4, -2], mid: true },
  },
  {
    title: 'Midpoint (b)',
    q: 'Find the midpoint of the segment joining <bdi dir="ltr">P<sub>1</sub>(5, −9, 7)</bdi> and <bdi dir="ltr">P<sub>2</sub>(1, 5, −9)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (5+1)/2 , (−9+5)/2 , (7+(−9))/2 )</span>',
    ],
    answer: 'The midpoint is <bdi dir="ltr">(3, −2, −1)</bdi>.',
    scene: { p1: [5, -9, 7], p2: [1, 5, -9], mid: true },
  },
  {
    title: 'Midpoint (3)',
    q: 'Find the midpoint between <bdi dir="ltr">A(−1, −3, −5)</bdi> and <bdi dir="ltr">B(7, 9, −11)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−1+7)/2 , (−3+9)/2 , (−5+(−11))/2 )</span>',
    ],
    answer: 'The midpoint is <bdi dir="ltr">(3, 3, −8)</bdi>.',
    scene: { p1: [-1, -3, -5], p2: [7, 9, -11], mid: true },
  },
  {
    title: 'Midpoint (4)',
    q: 'Find the midpoint between <bdi dir="ltr">C(−2, −4, 8)</bdi> and <bdi dir="ltr">D(−4, 8, 12)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">midPoint = ( (−2+(−4))/2 , (−4+8)/2 , (8+12)/2 )</span>',
    ],
    answer: 'The midpoint is <bdi dir="ltr">(−3, 2, 10)</bdi>.',
    scene: { p1: [-2, -4, 8], p2: [-4, 8, 12], mid: true },
  },
  {
    title: 'Challenge: dividing a segment in a given ratio',
    q: 'Find the coordinates of the point which divides the segment joining <bdi dir="ltr">P<sub>1</sub>(x<sub>1</sub>, y<sub>1</sub>, z<sub>1</sub>)</bdi> and <bdi dir="ltr">P<sub>2</sub>(x<sub>2</sub>, y<sub>2</sub>, z<sub>2</sub>)</bdi> in the ratio <bdi dir="ltr">m : n</bdi> from P<sub>1</sub>.',
    steps: [
      'The point is closer to the heavier-weighted point in the weighted average: multiply the coordinates of P<sub>2</sub> by m and of P<sub>1</sub> by n (crossed weights), and divide by m + n:',
      '<span class="math" dir="ltr">P = ( (m·x<sub>2</sub> + n·x<sub>1</sub>)/(m+n) , (m·y<sub>2</sub> + n·y<sub>1</sub>)/(m+n) , (m·z<sub>2</sub> + n·z<sub>1</sub>)/(m+n) )</span>',
      'Check: when <bdi dir="ltr">m = n</bdi> the formula reduces exactly to the midpoint formula.',
    ],
    answer: 'The internal division formula for the ratio <bdi dir="ltr">m : n</bdi> as in the steps — it generalizes the midpoint formula.',
  },
];

function initCoords() {
  const graph = new Graph3D($('#coords-graph'), { onPointMove: () => syncFromGraph() });
  const state = {
    P1: { x: 1, y: 2, z: -1 },
    P2: { x: 2, y: 0, z: 3 },
    M: null,
  };
  graph.addPoint('P1', state.P1, { color: '#0066ff', label: 'P₁' });
  graph.addPoint('P2', state.P2, { color: '#cf8342', label: 'P₂' });
  graph.addSegment('P1', 'P2', { color: '#cf8342' });
  graph.reset();

  const controls = $('#coords-controls');
  const cards = {};
  for (const [id, label, color] of [['P1', 'P₁', '#0066ff'], ['P2', 'P₂', '#cf8342']]) {
    const card = document.createElement('div');
    card.className = 'point-card';
    card.innerHTML = `
      <header><span class="dot" style="background:${color}"></span><strong>Point ${label}</strong></header>
      <div class="point-xyz">
        <label>x <input type="number" step="0.5" data-k="x" value="${state[id].x}"></label>
        <label>y <input type="number" step="0.5" data-k="y" value="${state[id].y}"></label>
        <label>z <input type="number" step="0.5" data-k="z" value="${state[id].z}"></label>
      </div>
      <div class="point-z"><span>Height z</span><input type="range" min="-6" max="10" step="0.5" value="${state[id].z}"></div>`;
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
      <div class="metric"><span>Distance d(P₁, P₂)</span><strong dir="ltr">${surdText(rad)} ≈ ${fmt(Math.sqrt(rad))}</strong></div>
      <div class="metric"><span>Midpoint</span><strong dir="ltr">(${fmt(mid.x)}, ${fmt(mid.y)}, ${fmt(mid.z)})</strong></div>`;
  }

  const list = $('#coords-examples');
  for (const ex of COORD_EXAMPLES) {
    const card = document.createElement('article');
    card.className = 'example-card';
    card.innerHTML = `
      <h3>${ex.title}</h3>
      <p class="q" dir="ltr">${ex.q}</p>
      <ol class="solution-steps">${ex.steps.map(stepLi).join('')}</ol>
      <div class="example-answer"><strong>Answer:</strong> ${ex.answer}</div>
      ${ex.scene ? '<button type="button" class="primary-button try-btn">Try it in the graph</button>' : ''}`;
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
const stepLi = s => {
  const t = s.trimStart();
  return (t.startsWith('<span class="math"') || t.startsWith('<span class="det"'))
    ? `<li class="eq">${s}</li>` : `<li>${s}</li>`;
};
function renderExamples(listEl, examples, onTry) {
  for (const ex of examples) {
    const card = document.createElement('article');
    card.className = 'example-card';
    card.innerHTML = `
      <h3>${ex.title}</h3>
      <p class="q" dir="ltr">${ex.q}</p>
      <ol class="solution-steps">${ex.steps.map(stepLi).join('')}</ol>
      <div class="example-answer"><strong>Answer:</strong> ${ex.answer}</div>
      ${ex.scene ? '<button type="button" class="primary-button try-btn">Try it in the graph</button>' : ''}`;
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
    <div class="point-z"><span>Height z</span><input type="range" min="-6" max="10" step="0.5" value="${pos.z}"></div>`;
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
   Topic 2 — The sphere
   ============================================================ */
const SPHERE_EXAMPLES = [
  {
    title: 'Sphere from center and radius',
    q: 'Find the equation of the sphere whose center is <bdi dir="ltr">(−1, 0, 2)</bdi> and whose radius is <bdi dir="ltr">r = 5</bdi>.',
    steps: [
      'Substitute in the standard form <span class="math" dir="ltr">(x−a)² + (y−b)² + (z−c)² = r²</span> the center <bdi dir="ltr">(a, b, c) = (−1, 0, 2)</bdi> and <bdi dir="ltr">r² = 25</bdi>:',
      '<span class="math" dir="ltr">(x+1)² + (y−0)² + (z−2)² = 25</span>',
    ],
    answer: '<bdi dir="ltr">(x+1)² + y² + (z−2)² = 25</bdi>',
    scene: { c: [-1, 0, 2], r: 5 },
  },
  {
    title: 'Sphere from the general form',
    q: 'Find the center and the radius of the sphere: <bdi dir="ltr">x² + y² + z² + 3x − 4z + 1 = 0</bdi>',
    steps: [
      'The equation satisfies both sphere conditions: the coefficients of x², y² and z² are equal (1), and there are no xy, yz or xz terms.',
      'Compare with the general form <span class="math" dir="ltr">x² + y² + z² + 2gx + 2fy + 2kz + d = 0</span>:: so <span class="math" dir="ltr">2g = 3 → g = 3/2</span>, and <span class="math" dir="ltr">f = 0</span>, and <span class="math" dir="ltr">2k = −4 → k = −2</span>, and <span class="math" dir="ltr">d = 1</span>.',
      'The center <span class="math" dir="ltr">(−g, −f, −k) = (−3/2, 0, 2)</span>.',
      'The radius: <span class="math" dir="ltr">r = √(g² + f² + k² − d) = √(9/4 + 0 + 4 − 1) = √(21/4)</span>',
    ],
    answer: 'The center <bdi dir="ltr">(−3/2, 0, 2)</bdi> and the radius <bdi dir="ltr">r = √21/2 ≈ 2.29</bdi> units.',
    scene: { c: [-1.5, 0, 2], r: 2.29 },
  },
  {
    title: 'Sphere through a given point',
    q: 'A sphere has center <bdi dir="ltr">(3, 8, 1)</bdi> and passes through the point <bdi dir="ltr">(4, 3, −1)</bdi>. Find its equation.',
    steps: [
      'The radius is the distance between the center and the point:',
      '<span class="math" dir="ltr">r = √[(4−3)² + (3−8)² + (−1−1)²] = √[1 + 25 + 4] = √30</span>',
      'Substitute in the standard form with <span class="math" dir="ltr">r² = 30</span>:',
    ],
    answer: '<bdi dir="ltr">(x−3)² + (y−8)² + (z−1)² = 30</bdi>',
    scene: { c: [3, 8, 1], r: 5.48 },
  },
  {
    title: 'Sphere with given diameter endpoints',
    q: 'Find the equation of the sphere for which the segment joining <bdi dir="ltr">P<sub>1</sub>(−2, 3, −1)</bdi> and <bdi dir="ltr">P<sub>2</sub>(1, 4, −2)</bdi> is a diameter.',
    steps: [
      'The center is the midpoint of the diameter:',
      '<span class="math" dir="ltr">Center = ( (−2+1)/2 , (3+4)/2 , (−1−2)/2 ) = (−1/2, 3.5, −1.5)</span>',
      'The radius is the distance from the center to either endpoint:',
      '<span class="math" dir="ltr">r = √[(−1/2+2)² + (3.5−3)² + (−1.5+1)²] = √[9/4 + 1/4 + 1/4] = √(11/4) = √11/2</span>',
      'Substitute in the standard form with <span class="math" dir="ltr">r² = 11/4</span>:',
    ],
    answer: '<bdi dir="ltr">(x + 1/2)² + (y − 3.5)² + (z + 1.5)² = 11/4</bdi>',
    scene: { c: [-0.5, 3.5, -1.5], r: 1.66 },
  },
  {
    title: 'Sphere with given diameter endpoints (2)',
    q: 'Find the equation of the sphere with diameter the segment joining <bdi dir="ltr">(4, 8, −6)</bdi> and <bdi dir="ltr">(2, −2, 4)</bdi>.',
    steps: [
      'The center is the midpoint:',
      '<span class="math" dir="ltr">Center = ( (4+2)/2 , (8−2)/2 , (−6+4)/2 ) = (3, 3, −1)</span>',
      'The radius:',
      '<span class="math" dir="ltr">r = √[(3−2)² + (3+2)² + (−1−4)²] = √[1 + 25 + 25] = √51</span>',
    ],
    answer: '<bdi dir="ltr">(x−3)² + (y−3)² + (z+1)² = 51</bdi>',
    scene: { c: [3, 3, -1], r: 7.14 },
  },
  {
    title: 'Is it a sphere?',
    q: 'State whether or not the following equation is an equation of a sphere; if it is, give the center and the radius: <bdi dir="ltr">x² + y² + z² + 8x − 10z + 5 = 0</bdi>',
    steps: [
      'Group the terms of each variable and move the constant:',
      '<span class="math" dir="ltr">(x² + 8x) + y² + (z² − 10z) = −5</span>',
      'Complete the square: add 16 for the x terms and 25 for the z terms on both sides:',
      '<span class="math" dir="ltr">(x² + 8x + 16) + y² + (z² − 10z + 25) = −5 + 16 + 25</span>',
      '<span class="math" dir="ltr">(x + 4)² + y² + (z − 5)² = 36</span>',
    ],
    answer: 'Yes, a sphere with center <bdi dir="ltr">(−4, 0, 5)</bdi> and radius <bdi dir="ltr">r = 6</bdi>.',
    scene: { c: [-4, 0, 5], r: 6 },
  },
  {
    title: 'Is it a sphere? (2)',
    q: 'State whether or not the following equation is an equation of a sphere: <bdi dir="ltr">x² + y² + z² + 2x + 14y − 10z + 94 = 0</bdi>',
    steps: [
      'Group the terms and move the constant:',
      '<span class="math" dir="ltr">(x² + 2x) + (y² + 14y) + (z² − 10z) = −94</span>',
      'Complete the squares (1, 49 and 25):',
      '<span class="math" dir="ltr">(x² + 2x + 1) + (y² + 14y + 49) + (z² − 10z + 25) = −94 + 1 + 49 + 25</span>',
      '<span class="math" dir="ltr">(x + 1)² + (y + 7)² + (z − 5)² = −19</span>',
      'A sum of squares cannot equal a negative number, so no real points satisfy the equation.',
    ],
    answer: 'It does not represent a sphere (the right-hand side is negative).',
  },
  {
    title: 'What points satisfy this?',
    q: 'Describe the set of points which satisfy both <bdi dir="ltr">x² + y² = 1</bdi> and <bdi dir="ltr">z = 3</bdi>.',
    steps: [
      '<span class="math" dir="ltr">x² + y² = 1</span> in the plane is the unit circle: center the origin, radius 1.',
      '<span class="math" dir="ltr">z = 3</span> is a plane parallel to the xy-plane, 3 units away from it.',
      'The intersection of the two: a single circle of radius 1 at height z = 3.',
      'If z were left free instead, we would get infinitely many circles whose union is a right circular cylinder. Remember: a curve (like a line or a circle) has two equations, and a point has three.',
    ],
    answer: 'A circle of radius 1 in the plane <bdi dir="ltr">z = 3</bdi>.',
    scene: { c: [0, 0, 3], r: 1 },
  },
];

let sphereGraph = null;
function initSphere() {
  const state = { C: { x: 0, y: 1, z: 1 }, r: 3 };
  const graph = new Graph3D($('#sphere-graph'), { onPointMove: () => { Object.assign(state.C, graph.points.get('C').pos); card.sync(); update(); } });
  graph.addPoint('C', state.C, { color: '#0066ff', label: 'C' });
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
    svgEl('polyline', { points: ring('xy'), fill: 'none', stroke: '#0066ff', 'stroke-width': 1.6, opacity: .85 }, g);
    svgEl('polyline', { points: ring('xz'), fill: 'none', stroke: '#0066ff', 'stroke-width': 1.2, opacity: .45, 'stroke-dasharray': '5 5' }, g);
    const cc = project(C);
    svgEl('circle', { cx: cc.x, cy: cc.y, r: r * graph.scale * 0.92, fill: '#0066ff14', stroke: '#0066ff', 'stroke-width': 2 }, g);
    const surf = project({ x: C.x + r, y: C.y, z: C.z });
    svgEl('line', { x1: cc.x, y1: cc.y, x2: surf.x, y2: surf.y, stroke: '#cf8342', 'stroke-width': 2.5 }, g);
    const t = svgEl('text', { x: (cc.x + surf.x) / 2, y: (cc.y + surf.y) / 2 - 8, class: 'point-label', fill: '#cf8342' }, g);
    t.textContent = `r = ${fmt(r)}`;
  });
  graph.reset();

  const controls = $('#sphere-controls');
  const card = pointCard(controls, {
    label: 'Center C', color: '#0066ff', pos: state.C,
    onChange: () => { graph.setPoint('C', state.C); update(); },
  });
  const rWrap = document.createElement('div');
  rWrap.className = 'point-card';
  rWrap.innerHTML = `<header><span class="dot" style="background:#cf8342"></span><strong>Radius r</strong></header>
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
      <div class="metric"><span>Standard form</span><strong dir="ltr" style="font-size:.95rem">${std}</strong></div>
      <div class="metric"><span>General form</span><strong dir="ltr" style="font-size:.95rem">${gen}</strong></div>`;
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
   Topic 3 — Vectors: dot, cross and triple products
   ============================================================ */
const VECTOR_EXAMPLES = [
  {
    title: 'Operations on vectors',
    q: 'If <bdi dir="ltr">u(−1, 3, 1)</bdi> and <bdi dir="ltr">v(4, 7, 0)</bdi>, find <bdi dir="ltr">2u + 3v</bdi>, <bdi dir="ltr">u − v</bdi>, and <bdi dir="ltr">|½u|</bdi>.',
    steps: [
      '<span class="math" dir="ltr">2u + 3v = (−2, 6, 2) + (12, 21, 0) = (10, 27, 2)</span>',
      '<span class="math" dir="ltr">u − v = (−1, 3, 1) − (4, 7, 0) = (−5, −4, 1)</span>',
      '<span class="math" dir="ltr">½u = (−1/2, 3/2, 1/2)</span>, so <span class="math" dir="ltr">|½u| = √(1/4 + 9/4 + 1/4) = √(11/4)</span>',
    ],
    answer: '<bdi dir="ltr">2u + 3v = (10, 27, 2)</bdi>, <bdi dir="ltr">u − v = (−5, −4, 1)</bdi>, <bdi dir="ltr">|½u| = √11/2</bdi> units.',
    scene: { a: [-1, 3, 1], b: [4, 7, 0] },
  },
  {
    title: 'Writing a vector as a linear combination',
    q: 'Write the vector <bdi dir="ltr">x = (−1, 2, 4)</bdi> as a linear combination of the unit vectors i, j, and k.',
    steps: [
      'Any vector <span class="math" dir="ltr">(U<sub>1</sub>, U<sub>2</sub>, U<sub>3</sub>)</span> is written: first component × i + second × j + third × k:',
      '<span class="math" dir="ltr">x = −1·i + 2·j + 4·k</span>',
    ],
    answer: '<bdi dir="ltr">x = −i + 2j + 4k</bdi>',
    scene: { a: [-1, 2, 4], b: [0, 0, 0] },
  },
  {
    title: 'The unit vector',
    q: 'For the vector <bdi dir="ltr">v = (−1, 2, 3)</bdi>: is v a unit vector? If not, find the unit vector in the direction of v.',
    steps: [
      'Its length: <span class="math" dir="ltr">|v| = √(1 + 4 + 9) = √14 ≠ 1</span>, so it is not a unit vector.',
      'Divide the vector by its length: <span class="math" dir="ltr">e = v/|v| = (−1/√14, 2/√14, 3/√14)</span>',
      'Check: <span class="math" dir="ltr">|e| = √[(1 + 4 + 9)/14] = √(14/14) = 1</span> ✓',
    ],
    answer: 'The unit vector is <bdi dir="ltr">e = (−1/√14, 2/√14, 3/√14)</bdi>.',
    scene: { a: [-1, 2, 3], b: [0, 0, 0] },
  },
  {
    title: 'A vector between two points',
    q: 'A vector joins <bdi dir="ltr">P(−3, 4, 1)</bdi> to <bdi dir="ltr">Q(−5, 2, 2)</bdi>. Find its components and its length.',
    steps: [
      'Components = end − start:',
      '<span class="math" dir="ltr">PQ→ = Q − P = (−5, 2, 2) − (−3, 4, 1) = (−2, −2, 1)</span>',
      '<span class="math" dir="ltr">|PQ→| = √(4 + 4 + 1) = √9</span>',
    ],
    answer: 'The components <bdi dir="ltr">(−2, −2, 1)</bdi> and the length <bdi dir="ltr">3</bdi> units.',
    scene: { a: [-2, -2, 1], b: [0, 0, 0] },
  },
  {
    title: 'Proof: i, j and k are mutually perpendicular',
    q: 'Prove that the unit vectors <bdi dir="ltr">i(1, 0, 0)</bdi>, <bdi dir="ltr">j(0, 1, 0)</bdi>, and <bdi dir="ltr">k(0, 0, 1)</bdi> are mutually orthogonal.',
    steps: [
      'Two vectors are perpendicular if their dot product is zero:',
      '<span class="math" dir="ltr">i · j = (1)(0) + (0)(1) + (0)(0) = 0</span> ⟹ <span class="math" dir="ltr">i ⊥ j</span>',
      '<span class="math" dir="ltr">j · k = 0</span> ⟹ <span class="math" dir="ltr">j ⊥ k</span>, and <span class="math" dir="ltr">i · k = 0</span> ⟹ <span class="math" dir="ltr">i ⊥ k</span>',
      'Also <span class="math" dir="ltr">i · i = j · j = k · k = 1</span> because each has length 1.',
    ],
    answer: 'The three are pairwise perpendicular, and they form the basis of the whole space.',
  },
  {
    title: 'Normal to a plane and its equation',
    q: 'Find the vector perpendicular to the plane of <bdi dir="ltr">P(1, −1, 0)</bdi>, <bdi dir="ltr">Q(2, 1, −1)</bdi>, and <bdi dir="ltr">R(−1, 1, 2)</bdi>, and find the equation of the plane.',
    steps: [
      'Find two vectors in the plane:',
      '<span class="math" dir="ltr">PQ→ = Q − P = (1, 2, −1)</span>, <span class="math" dir="ltr">PR→ = R − P = (−2, 2, 2)</span>',
      'Their cross product is perpendicular to the plane:',
      '<span class="math" dir="ltr">PQ→ × PR→ = <span class="det"><i>i</i><i>j</i><i>k</i><i>1</i><i>2</i><i>−1</i><i>−2</i><i>2</i><i>2</i></span> = (6, 0, 6)</span>',
      'For the plane equation: take a general point M(x, y, z), and the vector PM→ = (x−1, y+1, z) is perpendicular to n = (6, 0, 6), so their dot product is zero:',
      '<span class="math" dir="ltr">6(x − 1) + 0(y + 1) + 6z = 0 ⟹ 6x + 6z = 6</span>',
      'The area of triangle PQR is half the magnitude of the cross product: <span class="math" dir="ltr">½ |(6,0,6)| = ½ √72 = 3√2</span>.',
    ],
    answer: 'The normal <bdi dir="ltr">n = (6, 0, 6)</bdi> and the plane equation <bdi dir="ltr">x + z = 1</bdi>.',
    scene: { a: [1, 2, -1], b: [-2, 2, 2] },
  },
  {
    title: 'Triple product and linear dependence',
    q: 'Prove that the vectors <bdi dir="ltr">u(1, 4, −7)</bdi>, <bdi dir="ltr">v(2, −1, 4)</bdi>, and <bdi dir="ltr">c(0, −9, 18)</bdi> are linearly dependent.',
    steps: [
      'Compute the scalar triple product as a determinant:',
      '<span class="math" dir="ltr">u · (v × c) = | 1&nbsp; 4&nbsp; −7 ; 2&nbsp; −1&nbsp; 4 ; 0&nbsp; −9&nbsp; 18 | = 18 − 144 + 126 = 0</span>',
      'The triple product equals the volume of the parallelepiped built on the three vectors; zero volume means zero height.',
    ],
    answer: 'The determinant is 0, so the three vectors lie in one plane — they are linearly dependent.',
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
  graph.addPoint('A', state.A, { color: '#0066ff', label: 'u' });
  graph.addPoint('B', state.B, { color: '#cf8342', label: 'v' });
  graph.addSegment('O', 'A', { color: '#0066ff', width: 3 });
  graph.addSegment('O', 'B', { color: '#cf8342', width: 3 });
  graph.reset();

  const controls = $('#vectors-controls');
  const cardA = pointCard(controls, { label: 'Vector u — tip A', color: '#0066ff', pos: state.A, onChange: () => { graph.setPoint('A', state.A); update(); } });
  const cardB = pointCard(controls, { label: 'Vector v — tip B', color: '#cf8342', pos: state.B, onChange: () => { graph.setPoint('B', state.B); update(); } });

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
      <div class="metric"><span>|u| and |v|</span><strong dir="ltr">${fmt(lu)}, ${fmt(lv)}</strong></div>
      <div class="metric"><span>Dot product u · v</span><strong dir="ltr">${fmt(dot)}</strong></div>
      <div class="metric"><span>Cross product u × v</span><strong dir="ltr">${vec(cr)}</strong></div>
      <div class="metric"><span>Angle between them θ</span><strong dir="ltr">${fmt(ang)}°</strong></div>`;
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

/* Extra card for the vectors topic: linear dependence */
VECTOR_EXAMPLES.push({
  title: 'Linear independence of i and j',
  q: 'Are the vectors <bdi dir="ltr">i(1, 0)</bdi> and <bdi dir="ltr">j(0, 1)</bdi> linearly dependent?',
  steps: [
    'Two vectors are linearly dependent if and only if one is a multiple of the other: <span class="math" dir="ltr">A ∥ B ⟺ A = cB</span> — that is, there exist numbers (at least one nonzero) making the linear combination zero.',
    'Suppose the opposite: <span class="math" dir="ltr">i = c·j</span> i.e. <span class="math" dir="ltr">(1, 0) = c(0, 1) = (0, c)</span>',
    'From the first component: <span class="math" dir="ltr">1 = 0</span> — impossible for any value of c.',
  ],
  answer: 'The assumption is false: i and j are <strong>independent</strong>, and no number turns one into the other.',
});

/* ============================================================
   Topic 4 — Direction of a line: direction numbers, cosines and angles
   ============================================================ */
const LINE_EXAMPLES = [
  {
    title: 'Direction numbers and cosines (a)',
    q: 'Find a set of direction numbers and a set of direction cosines for the line through the two given points, directed from P<sub>1</sub> to P<sub>2</sub>: <bdi dir="ltr">P<sub>1</sub>(0, 0, 0)</bdi>, <bdi dir="ltr">P<sub>2</sub>(2, −2, 2)</bdi>.',
    steps: [
      'Direction numbers = end − start: <span class="math" dir="ltr">(a, b, c) = (2 − 0, −2 − 0, 2 − 0) = (2, −2, 2)</span>',
      '<span class="math" dir="ltr">r = √(a² + b² + c²) = √(4 + 4 + 4) = √12 = 2√3</span>',
      '<span class="math" dir="ltr">l = a/r = 1/√3</span>, <span class="math" dir="ltr">m = b/r = −1/√3</span>, <span class="math" dir="ltr">n = c/r = 1/√3</span>',
      'Check: <span class="math" dir="ltr">l² + m² + n² = 1/3 + 1/3 + 1/3 = 1</span> ✓',
    ],
    answer: 'Direction numbers <bdi dir="ltr">(2, −2, 2)</bdi> and direction cosines <bdi dir="ltr">(1/√3, −1/√3, 1/√3)</bdi>.',
    scene: { p1: [0, 0, 0], p2: [2, -2, 2] },
  },
  {
    title: 'Direction numbers and cosines (b)',
    q: 'Find a set of direction numbers and a set of direction cosines for the line through the two given points, directed from P<sub>1</sub> to P<sub>2</sub>: <bdi dir="ltr">P<sub>1</sub>(1, 2, 3)</bdi>, <bdi dir="ltr">P<sub>2</sub>(3, 0, 5)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">(a, b, c) = (3 − 1, 0 − 2, 5 − 3) = (2, −2, 2)</span> — the same direction as the previous example, although the points differ.',
      '<span class="math" dir="ltr">r = √12 = 2√3</span>',
      '<span class="math" dir="ltr">(l, m, n) = (2/(2√3), −2/(2√3), 2/(2√3))</span>',
    ],
    answer: 'Direction cosines <bdi dir="ltr">(1/√3, −1/√3, 1/√3)</bdi> — the line is parallel to the line of example (a) because it has the same direction.',
    scene: { p1: [1, 2, 3], p2: [3, 0, 5] },
  },
  {
    title: 'Direction numbers and cosines (c)',
    q: 'Find a set of direction numbers and a set of direction cosines for the line through the two given points, directed from P<sub>1</sub> to P<sub>2</sub>: <bdi dir="ltr">P<sub>1</sub>(4, 2, −1)</bdi>, <bdi dir="ltr">P<sub>2</sub>(5, −1, 1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">(a, b, c) = (5 − 4, −1 − 2, 1 − (−1)) = (1, −3, 2)</span>',
      '<span class="math" dir="ltr">r = √(1 + 9 + 4) = √14</span>',
      '<span class="math" dir="ltr">(l, m, n) = (1/√14, −3/√14, 2/√14)</span>',
      'Check: <span class="math" dir="ltr">l² + m² + n² = (1 + 9 + 4)/14 = 1</span> ✓',
    ],
    answer: 'Direction numbers <bdi dir="ltr">(1, −3, 2)</bdi> and direction cosines <bdi dir="ltr">(1/√14, −3/√14, 2/√14)</bdi>.',
    scene: { p1: [4, 2, -1], p2: [5, -1, 1] },
  },
  {
    title: 'Direction angles',
    q: 'Find the direction and the direction angles of the line L through <bdi dir="ltr">P<sub>1</sub>(1, 0, 1)</bdi> and <bdi dir="ltr">P<sub>2</sub>(3, 2√2, −1)</bdi>, directed from P<sub>1</sub> toward P<sub>2</sub>.',
    steps: [
      'Direction numbers: <span class="math" dir="ltr">(a, b, c) = (3 − 1, 2√2 − 0, −1 − 1) = (2, 2√2, −2)</span>',
      '<span class="math" dir="ltr">r = √(4 + 8 + 4) = √16 = 4</span>',
      'Direction cosines: <span class="math" dir="ltr">l = 2/4 = 1/2</span>, <span class="math" dir="ltr">m = 2√2/4 = √2/2</span>, <span class="math" dir="ltr">n = −2/4 = −1/2</span>',
      'The angles come from taking cos⁻¹ of each cosine:',
      '<span class="math" dir="ltr">α = cos⁻¹(1/2) = 60°</span>, <span class="math" dir="ltr">β = cos⁻¹(√2/2) = 45°</span>, <span class="math" dir="ltr">γ = cos⁻¹(−1/2) = 120°</span>',
    ],
    answer: 'Direction cosines <bdi dir="ltr">(1/2, √2/2, −1/2)</bdi> and direction angles <bdi dir="ltr">α = 60°, β = 45°, γ = 120°</bdi>.',
    scene: { p1: [1, 0, 1], p2: [3, 2.83, -1] },
  },
  {
    title: 'Proving two lines parallel (a)',
    q: 'Show that the line determined by <bdi dir="ltr">P<sub>1</sub>(3, −4, −2)</bdi> and <bdi dir="ltr">P<sub>2</sub>(1, −1, 4)</bdi> is parallel to the line determined by <bdi dir="ltr">P<sub>3</sub>(5, −1, 4)</bdi> and <bdi dir="ltr">P<sub>4</sub>(3, 2, 10)</bdi>.',
    steps: [
      'Direction of the first: <span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> = (1 − 3, −1 + 4, 4 + 2) = (−2, 3, 6)</span>',
      'Direction of the second: <span class="math" dir="ltr">P<sub>3</sub>P<sub>4</sub> = (3 − 5, 2 + 1, 10 − 4) = (−2, 3, 6)</span>',
      'The ratios: <span class="math" dir="ltr">(−2)/(−2) = 3/3 = 6/6 = 1</span> — the same ratio in all three components.',
    ],
    answer: 'The two directions are equal, so the lines are <strong>parallel</strong> (indeed, they have exactly the same direction).',
    scene: { p1: [3, -4, -2], p2: [1, -1, 4] },
  },
  {
    title: 'Proving two lines parallel (b)',
    q: 'Show that the lines determined by <bdi dir="ltr">P<sub>1</sub>(0, 1, 8)</bdi>, <bdi dir="ltr">P<sub>2</sub>(4, 5, 0)</bdi> and <bdi dir="ltr">P<sub>3</sub>(1, 3, −3)</bdi>, <bdi dir="ltr">P<sub>4</sub>(0, 2, −1)</bdi> are parallel.',
    steps: [
      'Direction of the first: <span class="math" dir="ltr">(4 − 0, 5 − 1, 0 − 8) = (4, 4, −8)</span>',
      'Direction of the second: <span class="math" dir="ltr">(0 − 1, 2 − 3, −1 + 3) = (−1, −1, 2)</span>',
      'The ratios: <span class="math" dir="ltr">4/(−1) = 4/(−1) = (−8)/2 = −4</span> — the same ratio.',
    ],
    answer: 'The lines are <strong>parallel</strong> (the first direction is −4 × the second).',
    scene: { p1: [0, 1, 8], p2: [4, 5, 0] },
  },
  {
    title: 'Three collinear points',
    q: 'Show that the three points <bdi dir="ltr">P<sub>1</sub>(−1, 5, −1)</bdi>, <bdi dir="ltr">P<sub>2</sub>(1, 2, 5)</bdi>, and <bdi dir="ltr">P<sub>3</sub>(3, −1, 11)</bdi> are collinear, using (1) distances and (2) direction numbers.',
    steps: [
      '<strong>First method (distances):</strong>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> = √[(2)² + (−3)² + (6)²] = √49 = 7</span>',
      '<span class="math" dir="ltr">P<sub>2</sub>P<sub>3</sub> = √[(2)² + (−3)² + (6)²] = 7</span>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>3</sub> = √[(4)² + (−6)² + (12)²] = √196 = 14</span>',
      '<span class="math" dir="ltr">P<sub>1</sub>P<sub>2</sub> + P<sub>2</sub>P<sub>3</sub> = 7 + 7 = 14 = P<sub>1</sub>P<sub>3</sub></span> ⟹ the points are collinear, with P<sub>2</sub> in the middle.',
      '<strong>Second method (direction numbers):</strong> the direction of P<sub>1</sub>P<sub>2</sub> is (2, −3, 6) and the direction of P<sub>2</sub>P<sub>3</sub> is (2, −3, 6) — one direction for two lines sharing P<sub>2</sub>, so they are a single line.',
    ],
    answer: 'The three points are collinear.',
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
  graph.addPoint('P1', state.P1, { color: '#0066ff', label: 'P₁' });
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
  const card1 = pointCard(controls, { label: 'Point P₁', color: '#0066ff', pos: state.P1, onChange: () => { graph.setPoint('P1', state.P1); update(); } });
  const card2 = pointCard(controls, { label: 'Point P₂', color: '#cf8342', pos: state.P2, onChange: () => { graph.setPoint('P2', state.P2); update(); } });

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
      if (g > 1) dirText += ` ← simplified (${Math.round(a) / g}, ${Math.round(b) / g}, ${Math.round(c) / g})`;
    }
    const cos = r ? [a / r, b / r, c / r] : [0, 0, 0];
    const ang = cos.map(v => Math.round(Math.acos(Math.min(1, Math.max(-1, v))) * 180 / Math.PI * 10) / 10);
    $('#line-readout').innerHTML = `
      <div class="metric"><span>Direction numbers (a, b, c)</span><strong dir="ltr">${dirText}</strong></div>
      <div class="metric"><span>Direction cosines (l, m, n)</span><strong dir="ltr">(${fmt(cos[0])}, ${fmt(cos[1])}, ${fmt(cos[2])})</strong></div>
      <div class="metric"><span>Direction angles α, β, γ</span><strong dir="ltr">${ang[0]}°, ${ang[1]}°, ${ang[2]}°</strong></div>
      <div class="metric"><span>Segment length r</span><strong dir="ltr">${Math.abs(r * r - Math.round(r * r)) < 1e-9 ? surdText(Math.round(r * r)) + ' ≈ ' : ''}${fmt(r)}</strong></div>`;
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
   Topic 5 — Cylindrical and spherical coordinates
   ============================================================ */
const SYSTEMS_EXAMPLES = [
  {
    title: 'Cartesian to cylindrical',
    q: 'Find the cylindrical coordinates of the point <bdi dir="ltr">(3, −3, −7)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r² = x² + y² = 9 + 9 = 18 ⟹ r = √18 = 3√2</span>',
      '<span class="math" dir="ltr">tan θ = y/x = −3/3 = −1</span>',
      'In the xy-plane the point lies in the fourth quadrant (x positive, y negative), so <span class="math" dir="ltr">θ = −45°</span> (or 315°), and the height z = −7 is unchanged.',
    ],
    answer: 'Cylindrical coordinates: <bdi dir="ltr">(3√2, −45°, −7)</bdi>.',
    scene: { p: [3, -3, -7] },
  },
  {
    title: 'Cylindrical to Cartesian',
    q: 'Find the Cartesian coordinates of the point whose cylindrical coordinates are <bdi dir="ltr">(2, 2π/3, 1)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r = 2</span>, <span class="math" dir="ltr">θ = 2π/3 = 120°</span>, <span class="math" dir="ltr">z = 1</span>',
      '<span class="math" dir="ltr">x = r cos θ = 2 cos 120° = 2 × (−1/2) = −1</span>',
      '<span class="math" dir="ltr">y = r sin θ = 2 sin 120° = 2 × (√3/2) = √3</span>',
    ],
    answer: 'Cartesian coordinates: <bdi dir="ltr">(−1, √3, 1)</bdi>.',
    scene: { p: [-1, 1.73, 1] },
  },
  {
    title: 'Describing a surface in cylindrical coordinates',
    q: 'Describe, using cylindrical coordinates, the surface whose Cartesian equation is <bdi dir="ltr">z² = x² − y²</bdi>.',
    steps: [
      'Substitute <span class="math" dir="ltr">x = r cos θ</span> and <span class="math" dir="ltr">y = r sin θ</span>:',
      '<span class="math" dir="ltr">z² = r² cos²θ − r² sin²θ = r² (cos²θ − sin²θ)</span>',
      'By the double-angle identity: <span class="math" dir="ltr">cos²θ − sin²θ = cos 2θ</span>',
    ],
    answer: 'The cylindrical equation: <bdi dir="ltr">z² = r² cos(2θ)</bdi>.',
  },
  {
    title: 'Spherical to Cartesian',
    q: 'The point <bdi dir="ltr">(2, π/4, π/3)</bdi> is given in spherical coordinates. Find its rectangular coordinates.',
    steps: [
      '<span class="math" dir="ltr">ρ = 2</span>, <span class="math" dir="ltr">θ = π/4 = 45°</span>, <span class="math" dir="ltr">φ = π/3 = 60°</span>',
      '<span class="math" dir="ltr">x = ρ sin φ cos θ = 2 × (√3/2) × (1/√2) = √(3/2)</span>',
      '<span class="math" dir="ltr">y = ρ sin φ sin θ = 2 × (√3/2) × (1/√2) = √(3/2)</span>',
      '<span class="math" dir="ltr">z = ρ cos φ = 2 × (1/2) = 1</span>',
    ],
    answer: 'Cartesian coordinates: <bdi dir="ltr">(√(3/2), √(3/2), 1) ≈ (1.22, 1.22, 1)</bdi>.',
    scene: { p: [1.22, 1.22, 1] },
  },
  {
    title: 'Describing surfaces in spherical coordinates',
    q: 'Describe the surface with each given spherical equation: (a) <bdi dir="ltr">φ = 5π/6</bdi>, (b) <bdi dir="ltr">ρ = 6</bdi>.',
    steps: [
      '(a) Constant φ means every point makes the same angle with the positive z-axis: a half-cone about the z-axis, with half-angle 5π/6 = 150°.',
      'Since 150° is greater than 90°, the cone opens around the negative direction of the z-axis (the lower half).',
      '(b) Constant ρ means every point is at a fixed distance from the origin: a sphere centered at the origin.',
    ],
    answer: '(a) A lower half-cone with half-angle 150°, (b) a sphere of radius <bdi dir="ltr">6</bdi>.',
    scene: { p: [0, 0, 6] },
  },
  {
    title: 'A sphere in spherical coordinates',
    q: 'Find an equation in spherical coordinates for the sphere <bdi dir="ltr">x² + y² + z² − 2az = 0</bdi>, where <bdi dir="ltr">a &gt; 0</bdi>.',
    steps: [
      'Completing the square first: <span class="math" dir="ltr">x² + y² + (z − a)² = a²</span> — a sphere with center (0, 0, a) and radius a, tangent to the xy-plane at the origin.',
      'Substitute <span class="math" dir="ltr">x² + y² + z² = ρ²</span> and <span class="math" dir="ltr">z = ρ cos φ</span> in the original equation:',
      '<span class="math" dir="ltr">ρ² − 2a ρ cos φ = 0 ⟹ ρ (ρ − 2a cos φ) = 0</span>',
      'Either ρ = 0 (the origin, which is indeed on the sphere), or:',
    ],
    answer: 'The spherical equation: <bdi dir="ltr">ρ = 2a cos φ</bdi> — note it is not a constant; ρ varies with φ to trace the same sphere.',
    scene: { p: [0, 0, 2] },
  },
];

let systemsGraph = null;
function initSystems() {
  const state = { P: { x: 3, y: -3, z: -7 } };
  const graph = new Graph3D($('#systems-graph'), {
    onPointMove: () => { Object.assign(state.P, graph.points.get('P').pos); card.sync(); update(); },
  });
  graph.addPoint('P', state.P, { color: '#0066ff', label: 'P' });
  graph.reset();

  const controls = $('#systems-controls');
  const card = pointCard(controls, { label: 'Point P', color: '#0066ff', pos: state.P, onChange: () => { graph.setPoint('P', state.P); update(); } });

  function update() {
    const { x, y, z } = state.P;
    const r = Math.hypot(x, y);
    const rho = Math.hypot(x, y, z);
    let theta = Math.atan2(y, x) * 180 / Math.PI;
    if (theta < 0) theta += 360;
    const phi = rho ? Math.acos(Math.min(1, Math.max(-1, z / rho))) * 180 / Math.PI : 0;
    $('#systems-readout').innerHTML = `
      <div class="metric"><span>Cartesian (x, y, z)</span><strong dir="ltr">(${fmt(x)}, ${fmt(y)}, ${fmt(z)})</strong></div>
      <div class="metric"><span>Cylindrical (r, θ, z)</span><strong dir="ltr">(${fmt(r)}, ${fmt(theta)}°, ${fmt(z)})</strong></div>
      <div class="metric"><span>Spherical (ρ, θ, φ)</span><strong dir="ltr">(${fmt(rho)}, ${fmt(theta)}°, ${fmt(phi)}°)</strong></div>`;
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

/* Extra cards for the systems topic */
SYSTEMS_EXAMPLES.push(
  {
    title: 'Cartesian to cylindrical (2)',
    q: 'Find the cylindrical coordinates of the point with rectangular coordinates <bdi dir="ltr">(3, −3, −7)</bdi>.',
    steps: [
      '<span class="math" dir="ltr">r² = x² + y² = 9 + 9 = 18 ⟹ r = 3√2</span>',
      '<span class="math" dir="ltr">tan θ = y/x = −1</span>, and the point is in the fourth quadrant, so <span class="math" dir="ltr">θ = 2π − π/4 = 7π/4</span>',
      'The height z = −7 is unchanged.',
    ],
    answer: 'Cylindrical coordinates: <bdi dir="ltr">(3√2, 7π/4, −7)</bdi>.',
    scene: { p: [3, -3, -7] },
  },
  {
    title: 'To cylindrical and spherical together',
    q: 'Convert the rectangular coordinates <bdi dir="ltr">(−1, 1, √6)</bdi> to both cylindrical and spherical coordinates.',
    steps: [
      '<strong>Cylindrical:</strong> <span class="math" dir="ltr">r = √(1 + 1) = √2</span>, and <span class="math" dir="ltr">tan θ = 1/(−1) = −1</span> and the point is in the second quadrant, so <span class="math" dir="ltr">θ = π − π/4 = 3π/4</span>, and z = √6.',
      '<strong>Spherical:</strong> <span class="math" dir="ltr">ρ = √(1 + 1 + 6) = √8 = 2√2</span>, and θ is the same 3π/4.',
      '<span class="math" dir="ltr">tan φ = √(x² + y²)/z = √2/√6 = 1/√3 ⟹ φ = π/6</span>',
    ],
    answer: 'Cylindrical: <bdi dir="ltr">(√2, 3π/4, √6)</bdi> — Spherical: <bdi dir="ltr">(2√2, 3π/4, π/6)</bdi>.',
    scene: { p: [-1, 1, 2.45] },
  },
  {
    title: 'Describing a cylindrical surface',
    q: 'Describe the surface with the given cylindrical equation: <bdi dir="ltr">r² + z² = 9</bdi>.',
    steps: [
      'Since <span class="math" dir="ltr">r² = x² + y²</span>, substitute:',
      '<span class="math" dir="ltr">x² + y² + z² = 9</span>',
      'This is the standard form of a sphere centered at the origin with radius √9.',
    ],
    answer: 'A sphere with center <bdi dir="ltr">(0, 0, 0)</bdi> and radius <bdi dir="ltr">3</bdi>.',
    scene: { p: [0, 0, 3] },
  },
  {
    title: 'Challenge: a spherical conversion',
    q: 'Convert the spherical coordinates <bdi dir="ltr">(3, π/4, π/6)</bdi> to both cylindrical and Cartesian coordinates.',
    steps: [
      'Here <span class="math" dir="ltr">ρ = 3</span>, <span class="math" dir="ltr">θ = π/4</span>, <span class="math" dir="ltr">φ = π/6</span>.',
      '<strong>Cartesian:</strong> <span class="math" dir="ltr">x = ρ sin φ cos θ = 3 × (1/2) × (√2/2) = 3√2/4</span>, and similarly <span class="math" dir="ltr">y = 3√2/4</span>, and <span class="math" dir="ltr">z = ρ cos φ = 3 × (√3/2) = 3√3/2</span>.',
      '<strong>Cylindrical:</strong> <span class="math" dir="ltr">r = ρ sin φ = 3/2</span>, θ = π/4 as is, and z = 3√3/2.',
    ],
    answer: 'Cartesian: <bdi dir="ltr">(3√2/4, 3√2/4, 3√3/2)</bdi> — Cylindrical: <bdi dir="ltr">(3/2, π/4, 3√3/2)</bdi>.',
    scene: { p: [1.06, 1.06, 2.6] },
  },
);

/* ============================================================
   Topic 6 — Equations of a line: vector, parametric and symmetric forms
   ============================================================ */
const LINEEQ_EXAMPLES = [
  {
    title: 'A line parallel to a given vector',
    q: 'Find the parametric equations for the line through <bdi dir="ltr">(−2, 0, 4)</bdi> parallel to <bdi dir="ltr">v = 2i + 4j − 2k</bdi> (and write the other two forms).',
    steps: [
      'Vector form: <span class="math" dir="ltr">(x, y, z) = (−2, 0, 4) + t(2, 4, −2)</span>',
      'Parametric form: <span class="math" dir="ltr">x = −2 + 2t</span>, <span class="math" dir="ltr">y = 4t</span>, <span class="math" dir="ltr">z = 4 − 2t</span>',
      'Symmetric form: set the ratios of the differences to the direction components:',
      '<span class="math" dir="ltr">(x + 2)/2 = y/4 = (z − 4)/(−2)</span>',
    ],
    answer: 'The three forms are as in the steps.',
    scene: { p0: [-2, 0, 4], v: [2, 4, -2] },
  },
  {
    title: 'A line through two points',
    q: 'Write all three forms of the equation of the line that passes through the points <bdi dir="ltr">A(2, −1, 3)</bdi> and <bdi dir="ltr">B(1, 4, −3)</bdi>.',
    steps: [
      'The direction is the difference of the two points: <span class="math" dir="ltr">v = AB→ = B − A = (−1, 5, −6)</span>',
      'Vector form (with starting point A): <span class="math" dir="ltr">(x, y, z) = (2, −1, 3) + t(−1, 5, −6)</span>',
      'Parametric form: <span class="math" dir="ltr">x = 2 − t</span>, <span class="math" dir="ltr">y = −1 + 5t</span>, <span class="math" dir="ltr">z = 3 − 6t</span>',
      'Symmetric form: <span class="math" dir="ltr">(x − 2)/(−1) = (y + 1)/5 = (z − 3)/(−6)</span>',
      'Note: at t = 1 you get B itself — a quick check that you are on track.',
    ],
    answer: 'The three forms are as in the steps.',
    scene: { p0: [2, -1, 3], v: [-1, 5, -6] },
  },
  {
    title: 'A line through two points (2)',
    q: 'Find parametric and symmetric equations of the line that passes through the points <bdi dir="ltr">A(2, 4, −3)</bdi> and <bdi dir="ltr">B(3, −1, 1)</bdi>.',
    steps: [
      'For any line equation we first need: a point on it + a vector parallel to it.',
      '<span class="math" dir="ltr">v = AB→ = (3 − 2, −1 − 4, 1 + 3) = (1, −5, 4)</span>',
      'Vector form: <span class="math" dir="ltr">(x, y, z) = (2, 4, −3) + t(1, −5, 4)</span>',
      'Parametric form: <span class="math" dir="ltr">x = 2 + t</span>, <span class="math" dir="ltr">y = 4 − 5t</span>, <span class="math" dir="ltr">z = −3 + 4t</span>',
      'Symmetric form: <span class="math" dir="ltr">(x − 2)/1 = (y − 4)/(−5) = (z + 3)/4</span>',
    ],
    answer: 'The equations are as in the steps.',
    scene: { p0: [2, 4, -3], v: [1, -5, 4] },
  },
  {
    title: 'Intersection of a line with the xy-plane',
    q: 'At what point does the line <bdi dir="ltr">(x − 2)/1 = (y − 4)/(−5) = (z + 3)/4</bdi> intersect the xy-plane?',
    steps: [
      'The equation of the xy-plane is <span class="math" dir="ltr">z = 0</span>; substitute it in the z ratio:',
      '<span class="math" dir="ltr">(0 + 3)/4 = 3/4</span> — so at the intersection all three ratios equal 3/4 (this is the value of t).',
      'From the x ratio: <span class="math" dir="ltr">(x − 2)/1 = 3/4 ⟹ 4(x − 2) = 3 ⟹ x = 11/4</span>',
      'From the y ratio: <span class="math" dir="ltr">(y − 4)/(−5) = 3/4 ⟹ 4(y − 4) = −15 ⟹ y = 1/4</span>',
    ],
    answer: 'The intersection point: <bdi dir="ltr">(11/4, 1/4, 0)</bdi>.',
    scene: { p0: [2, 4, -3], v: [1, -5, 4], lam: 0.75 },
  },
  {
    title: 'Motion of a helicopter',
    q: 'A helicopter is to fly directly from a helipad at the origin in the direction of the point <bdi dir="ltr">(1, 1, 1)</bdi> at a speed of <bdi dir="ltr">60 ft/sec</bdi>. What is the position of the helicopter after <bdi dir="ltr">10 sec</bdi>?',
    steps: [
      'The direction of motion is <span class="math" dir="ltr">v = (1, 1, 1)</span>, and the unit vector in this direction is:',
      '<span class="math" dir="ltr">v/|v| = (1, 1, 1)/√3 = (1/√3, 1/√3, 1/√3)</span>',
      'The distance covered in time t is speed × time, and here the parameter is time itself:',
      '<span class="math" dir="ltr">r(t) = r<sub>0</sub> + (speed × t) × (v/|v|)</span>',
      'At t = 10: distance = 60 × 10 = 600 ft, so:',
      '<span class="math" dir="ltr">r = 600 × (1/√3, 1/√3, 1/√3) = (200√3, 200√3, 200√3)</span>',
    ],
    answer: 'The position after 10 seconds: <bdi dir="ltr">(200√3, 200√3, 200√3) ≈ (346.4, 346.4, 346.4) ft</bdi>, at a distance of 600 ft from the origin.',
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
  graph.addPoint('P0', state.P0, { color: '#0066ff', label: 'P₀' });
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
  const card0 = pointCard(controls, { label: 'Start point P₀', color: '#0066ff', pos: state.P0, onChange: () => { graph.setPoint('P0', state.P0); update(); } });
  const cardQ = pointCard(controls, { label: 'Direction point Q', color: '#cf8342', pos: state.Q, onChange: () => { graph.setPoint('Q', state.Q); update(); } });
  const lamWrap = document.createElement('div');
  lamWrap.className = 'point-card';
  lamWrap.innerHTML = `<header><span class="dot" style="background:#3d9a50"></span><strong>Parameter λ</strong></header>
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
      <div class="metric"><span>Direction v = Q − P₀</span><strong dir="ltr">(${fmt(v.x)}, ${fmt(v.y)}, ${fmt(v.z)})</strong></div>
      <div class="metric"><span>Vector form</span><strong dir="ltr" style="font-size:.92rem">(x, y, z) = (${fmt(p.x)}, ${fmt(p.y)}, ${fmt(p.z)}) + λ(${fmt(v.x)}, ${fmt(v.y)}, ${fmt(v.z)})</strong></div>
      <div class="metric"><span>Parametric form</span><strong dir="ltr" style="font-size:.92rem">x = ${term(v.x, p.x)}<br>y = ${term(v.y, p.y)}<br>z = ${term(v.z, p.z)}</strong></div>
      <div class="metric"><span>Symmetric form</span><strong dir="ltr" style="font-size:.92rem">${symPart('x', p.x, v.x)} = ${symPart('y', p.y, v.y)} = ${symPart('z', p.z, v.z)}</strong></div>
      <div class="metric"><span>Point R at λ = ${fmt(lam)}</span><strong dir="ltr">(${fmt(R.x)}, ${fmt(R.y)}, ${fmt(R.z)})</strong></div>`;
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
   Topic 7 — Two lines in space + distance from a point to a line
   ============================================================ */
const TWOLINES_EXAMPLES = [
  {
    title: 'Proving two lines are skew',
    q: 'Show that the lines <bdi dir="ltr">L<sub>1</sub>: x = 1 + t, y = −2 + 3t, z = 4 − t</bdi> and <bdi dir="ltr">L<sub>2</sub>: x = 2s, y = 3 + s, z = −3 + 4s</bdi> are skew lines.',
    steps: [
      'L<sub>1</sub> passes through (1, −2, 4) in direction v<sub>1</sub> = (1, 3, −1), and L<sub>2</sub> passes through (0, 3, −3) in direction v<sub>2</sub> = (2, 1, 4).',
      '<strong>First, parallelism:</strong> the ratios <span class="math" dir="ltr">1/2 ≠ 3/1 ≠ −1/4</span> are not proportional, so the lines are not parallel.',
      '<strong>Second, intersection:</strong> equate the components: <span class="math" dir="ltr">1 + t = 2s …(1)</span>, <span class="math" dir="ltr">−2 + 3t = 3 + s …(2)</span>, <span class="math" dir="ltr">4 − t = −3 + 4s …(3)</span>',
      'From (1) and (2): <span class="math" dir="ltr">s = 8/5</span> and <span class="math" dir="ltr">t = 11/5</span>.',
      'Substitute in (3): the left side is <span class="math" dir="ltr">4 − 11/5 = 9/5</span> and the right side is <span class="math" dir="ltr">−3 + 4(8/5) = 17/5</span> — not equal, so the third equation is not satisfied.',
    ],
    answer: 'No parallelism and no intersection ⟹ the lines are <strong>skew</strong> (no single plane contains them).',
    scene: { a1: [1, -2, 4], a2: [2, 1, 3], b1: [0, 3, -3], b2: [2, 4, 1], s: [1, 1, 5] },
  },
  {
    title: 'Distance from a point to a line',
    q: 'Find the distance from the point <bdi dir="ltr">S(1, 1, 5)</bdi> to the line <bdi dir="ltr">L: x = 1 + t, y = 3 − t, z = 2t</bdi>.',
    steps: [
      'A point on the line at t = 0: <span class="math" dir="ltr">P(1, 3, 0)</span>, and the direction of the line is <span class="math" dir="ltr">v = (1, −1, 2)</span>.',
      '<span class="math" dir="ltr">PS→ = S − P = (0, −2, 5)</span>',
      'The cross product: <span class="math" dir="ltr">PS→ × v = <span class="det"><i>i</i><i>j</i><i>k</i><i>0</i><i>−2</i><i>5</i><i>1</i><i>−1</i><i>2</i></span> = (1, 5, 2)</span>',
      '<span class="math" dir="ltr">|PS→ × v| = √(1 + 25 + 4) = √30</span>, <span class="math" dir="ltr">|v| = √(1 + 1 + 4) = √6</span>',
      '<span class="math" dir="ltr">b = √30 / √6 = √5</span>',
      'The idea: |PS→ × v| = |PS→| |v| sin θ, and b = |PS→| sin θ is exactly the perpendicular distance.',
    ],
    answer: 'The perpendicular distance: <bdi dir="ltr">√5 ≈ 2.24</bdi> units.',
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
  graph.addPoint('A1', state.A1, { color: '#0066ff', label: 'A₁' });
  graph.addPoint('A2', state.A2, { color: '#0066ff', label: 'A₂' });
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
    ['A1', 'L₁ — point A₁', '#0066ff'], ['A2', 'L₁ — point A₂', '#0066ff'],
    ['B1', 'L₂ — point B₁', '#cf8342'], ['B2', 'L₂ — point B₂', '#cf8342'],
    ['S', 'Point S', '#3d9a50'],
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
    if (len(d1) < EPS || len(d2) < EPS) return { text: 'One line degenerates to a point (two identical points)', point: null };
    if (len(cross(d1, d2)) < 1e-7) {
      const w = sub(state.B1, state.A1);
      return len(cross(w, d1)) < 1e-7
        ? { text: 'Coincident — infinitely many common points', point: null }
        : { text: 'Parallel — no common points', point: null };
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
      ? { text: 'Intersecting at a single point', point: P }
      : { text: 'Skew — no parallelism, no intersection', point: null };
  }
  function update() {
    const d1 = sub(state.A2, state.A1), d2 = sub(state.B2, state.B1);
    const rel = relation();
    const PS = sub(state.S, state.A1);
    const dist = len(d1) > EPS ? len(cross(PS, d1)) / len(d1) : 0;
    $('#twolines-readout').innerHTML = `
      <div class="metric"><span>Directions of L₁ and L₂</span><strong dir="ltr">${vec(d1)}, ${vec(d2)}</strong></div>
      <div class="metric"><span>Relationship</span><strong>${rel.text}</strong></div>
      ${rel.point ? `<div class="metric"><span>Intersection point</span><strong dir="ltr">${vec(rel.point)}</strong></div>` : ''}
      <div class="metric"><span>Distance from S to L₁</span><strong dir="ltr">${fmt(dist)}</strong></div>`;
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

/* ============================================================
   Topic 8 — The plane: equation, distance from a point, intersection of three planes
   ============================================================ */
const PLANES_EXAMPLES = [
  {
    title: 'Three planes meeting at a point',
    q: 'Find the point of intersection of the three planes: <bdi dir="ltr">2x + y + 6z − 7 = 0</bdi>, <bdi dir="ltr">3x + 4y + 3z + 8 = 0</bdi>, <bdi dir="ltr">x − 2y − 4z − 9 = 0</bdi>.',
    steps: [
      'The normals: <span class="math" dir="ltr">N<sub>1</sub> = (2, 1, 6)</span>, <span class="math" dir="ltr">N<sub>2</sub> = (3, 4, 3)</span>, <span class="math" dir="ltr">N<sub>3</sub> = (1, −2, −4)</span>',
      'No two planes are parallel: the ratios <span class="math" dir="ltr">2/3 ≠ 1/4 ≠ 6/3</span> are not proportional.',
      'The scalar triple product of the normals:',
      '<span class="math" dir="ltr">N<sub>1</sub> · (N<sub>2</sub> × N<sub>3</sub>) = <span class="det"><i>2</i><i>1</i><i>6</i><i>3</i><i>4</i><i>3</i><i>1</i><i>−2</i><i>−4</i></span> = −65 ≠ 0</span>',
      'The normals are non-coplanar, so the planes meet in a single point. Solving the system (eliminate y, then z):',
      '<span class="math" dir="ltr">x = 3, y = −5, z = 1</span>',
      'Check by substitution: the first: <span class="math" dir="ltr">6 − 5 + 6 = 7</span> ✓, the second: <span class="math" dir="ltr">9 − 20 + 3 = −8</span> ✓, the third: <span class="math" dir="ltr">3 + 10 − 4 = 9</span> ✓',
    ],
    answer: 'The unique intersection point: <bdi dir="ltr">(3, −5, 1)</bdi>.',
    scene: { plane: [2, 1, 6, -7], s: [3, -5, 1] },
  },
  {
    title: 'Three planes meeting in a line',
    q: 'Find the intersection of the three planes: <bdi dir="ltr">x − 5y + 2z − 10 = 0</bdi>, <bdi dir="ltr">x + 7y − 2z + 6 = 0</bdi>, <bdi dir="ltr">8x + 5y + z − 20 = 0</bdi>.',
    steps: [
      'The normals: <span class="math" dir="ltr">N<sub>1</sub> = (1, −5, 2)</span>, <span class="math" dir="ltr">N<sub>2</sub> = (1, 7, −2)</span>, <span class="math" dir="ltr">N<sub>3</sub> = (8, 5, 1)</span>',
      'The triple product: <span class="math" dir="ltr">N<sub>1</sub> · (N<sub>2</sub> × N<sub>3</sub>) = 17 + 85 − 102 = 0</span> — the normals are coplanar, so the intersection is a line or nothing.',
      'Eliminate between the first and second: <span class="math" dir="ltr">(P2) − (P1): 12y − 4z + 16 = 0 ⟹ z = 3y + 4</span>',
      'Substitute in the first: <span class="math" dir="ltr">x − 5y + 2(3y + 4) = 10 ⟹ x + y = 2</span>',
      'The same relation x + y = 2 also comes from the third plane (substituting: <span class="math" dir="ltr">8x + 5y + z = 20</span> holds for every t) — no contradiction, so the intersection is a line.',
      'Let <span class="math" dir="ltr">x = t</span>, then <span class="math" dir="ltr">y = 2 − t</span> and <span class="math" dir="ltr">z = 3(2 − t) + 4 = 10 − 3t</span>.',
    ],
    answer: 'The intersection line: <bdi dir="ltr">x = t, y = 2 − t, z = 10 − 3t</bdi> — passing through (0, 2, 10) with direction (1, −1, −3).',
    scene: { plane: [1, -5, 2, -10], s: [0, 2, 10] },
  },
  {
    title: 'Distance from a point to a plane',
    q: 'Find the distance from the point <bdi dir="ltr">S(1, 1, 3)</bdi> to the plane <bdi dir="ltr">3x + 2y + 6z = 6</bdi>.',
    steps: [
      'Write the equation in general form: <span class="math" dir="ltr">3x + 2y + 6z − 6 = 0</span>, so <span class="math" dir="ltr">A = 3, B = 2, C = 6, D = −6</span>',
      'Substitute the coordinates of S in the distance formula:',
      '<span class="math" dir="ltr">d = |3(1) + 2(1) + 6(3) − 6| / √(3² + 2² + 6²) = |3 + 2 + 18 − 6| / √49</span>',
      '<span class="math" dir="ltr">d = 17 / 7</span>',
    ],
    answer: 'The distance: <bdi dir="ltr">17/7 ≈ 2.43</bdi> units.',
    scene: { plane: [3, 2, 6, -6], s: [1, 1, 3] },
  },
];

let planesGraph = null;
function initPlanes() {
  const state = { plane: { A: 3, B: 2, C: 6, D: -6 }, S: { x: 1, y: 1, z: 3 } };
  const graph = new Graph3D($('#planes-graph'), {
    onPointMove: (id) => {
      if (id === 'S') { Object.assign(state.S, graph.points.get('S').pos); cardS.sync(); update(); }
    },
  });
  graph.addPoint('S', state.S, { color: '#3d9a50', label: 'S' });
  graph.addExtra((g, project) => {
    const { A, B, C, D } = state.plane;
    const n2 = A * A + B * B + C * C;
    if (n2 < 1e-9) return;
    const H = { x: -D * A / n2, y: -D * B / n2, z: -D * C / n2 };
    const n = { x: A, y: B, z: C };
    const ref = Math.abs(C) < Math.abs(A) + Math.abs(B) ? { x: 0, y: 0, z: 1 } : { x: 0, y: 1, z: 0 };
    let u = { x: n.y * ref.z - n.z * ref.y, y: n.z * ref.x - n.x * ref.z, z: n.x * ref.y - n.y * ref.x };
    const ul = Math.hypot(u.x, u.y, u.z) || 1;
    u = { x: u.x / ul, y: u.y / ul, z: u.z / ul };
    const v = { x: n.y * u.z - n.z * u.y, y: n.z * u.x - n.x * u.z, z: n.x * u.y - n.y * u.x };
    const R = 4.6;
    const corner = (su, sv) => project({ x: H.x + R * (su * u.x + sv * v.x), y: H.y + R * (su * u.y + sv * v.y), z: H.z + R * (su * u.z + sv * v.z) });
    const pts = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)].map(p => `${p.x},${p.y}`).join(' ');
    svgEl('polygon', { points: pts, fill: '#0066ff22', stroke: '#0066ff', 'stroke-width': 1.6 }, g);
    for (const t of [-0.5, 0, 0.5]) {
      const a = project({ x: H.x + R * t * u.x - R * v.x, y: H.y + R * t * u.y - R * v.y, z: H.z + R * t * u.z - R * v.z });
      const b = project({ x: H.x + R * t * u.x + R * v.x, y: H.y + R * t * u.y + R * v.y, z: H.z + R * t * u.z + R * v.z });
      svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: '#0066ff', 'stroke-width': 0.8, opacity: 0.35 }, g);
      const c = project({ x: H.x - R * u.x + R * t * v.x, y: H.y - R * u.y + R * t * v.y, z: H.z - R * u.z + R * t * v.z });
      const d = project({ x: H.x + R * u.x + R * t * v.x, y: H.y + R * u.y + R * t * v.y, z: H.z + R * u.z + R * t * v.z });
      svgEl('line', { x1: c.x, y1: c.y, x2: d.x, y2: d.y, stroke: '#0066ff', 'stroke-width': 0.8, opacity: 0.35 }, g);
    }
  });
  graph.reset();

  const controls = $('#planes-controls');
  const coefCard = document.createElement('div');
  coefCard.className = 'point-card';
  coefCard.innerHTML = `
    <header><span class="dot" style="background:#0066ff"></span><strong>Plane coefficients</strong></header>
    <div class="point-xyz">
      <label>A <input type="number" step="1" data-k="A" value="${state.plane.A}"></label>
      <label>B <input type="number" step="1" data-k="B" value="${state.plane.B}"></label>
      <label>C <input type="number" step="1" data-k="C" value="${state.plane.C}"></label>
      <label>D <input type="number" step="1" data-k="D" value="${state.plane.D}"></label>
    </div>`;
  controls.appendChild(coefCard);
  const coefInputs = Object.fromEntries([...coefCard.querySelectorAll('input')].map(i => [i.dataset.k, i]));
  for (const inp of Object.values(coefInputs)) inp.addEventListener('input', () => {
    const val = parseFloat(inp.value);
    if (Number.isFinite(val)) { state.plane[inp.dataset.k] = val; update(); }
  });
  const cardS = pointCard(controls, { label: 'Point S', color: '#3d9a50', pos: state.S, onChange: () => { graph.setPoint('S', state.S); update(); } });

  function update() {
    const { A, B, C, D } = state.plane, S = state.S;
    const n2 = A * A + B * B + C * C;
    if (n2 < 1e-9) {
      $('#planes-readout').innerHTML = '<div class="metric"><span>Note</span><strong>Not a plane: A, B and C are all zero</strong></div>';
      if (graph.points.has('F')) { graph.points.delete('F'); }
      graph.render();
      return;
    }
    const val = A * S.x + B * S.y + C * S.z + D;
    const dist = Math.abs(val) / Math.sqrt(n2);
    const t = -val / n2;
    const F = { x: S.x + t * A, y: S.y + t * B, z: S.z + t * C };
    if (!graph.points.has('F')) { graph.addPoint('F', F, { color: '#cf8342', label: 'F', draggable: false }); graph.addSegment('S', 'F', { color: '#cf8342', width: 2, dash: true }); }
    else graph.setPoint('F', F);
    $('#planes-readout').innerHTML = `
      <div class="metric"><span>Normal N</span><strong dir="ltr">(${fmt(A)}, ${fmt(B)}, ${fmt(C)})</strong></div>
      <div class="metric"><span>Distance from S to the plane</span><strong dir="ltr">${fmt(dist)}</strong></div>
      <div class="metric"><span>Foot of the perpendicular F</span><strong dir="ltr">(${fmt(F.x)}, ${fmt(F.y)}, ${fmt(F.z)})</strong></div>`;
    graph.render();
  }
  renderExamples($('#planes-examples'), PLANES_EXAMPLES, (scene) => {
    Object.assign(state.plane, { A: scene.plane[0], B: scene.plane[1], C: scene.plane[2], D: scene.plane[3] });
    Object.assign(state.S, { x: scene.s[0], y: scene.s[1], z: scene.s[2] });
    for (const [k, inp] of Object.entries(coefInputs)) inp.value = state.plane[k];
    graph.setPoint('S', state.S);
    cardS.sync(); update();
    $('#planes-graph').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  update();
  return graph;
}
function ensurePlanes() { if (!planesGraph) planesGraph = initPlanes(); else planesGraph.reset(); }
document.querySelectorAll('[data-workspace="planes"]').forEach(b => b.addEventListener('click', ensurePlanes));
