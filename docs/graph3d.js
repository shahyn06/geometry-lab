/* Geometry Lab — interactive 3D graph.
   Orbit projection starting from the notebook view (Z up, Y right, X down-left).
   Dragging the background orbits the camera around the scene (look around the
   points); Shift+drag / right-drag / two-finger drag pans; wheel / pinch zooms;
   points can be dragged in the floor plane; Z is set by slider or inputs. */

const SVGNS = 'http://www.w3.org/2000/svg';
const DEFAULT_AZ = -0.72;  // azimuth: rotation around the Z axis
const DEFAULT_EL = 0.72;   // elevation: tilt of the view

function el(name, attrs = {}, parent) {
  const node = document.createElementNS(SVGNS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.appendChild(node);
  return node;
}
function txt(parent, x, y, str, attrs = {}) {
  const t = el('text', { x, y, ...attrs }, parent);
  t.textContent = str;
  return t;
}
const fmt = n => {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

export class Graph3D {
  constructor(container, { onPointMove = null } = {}) {
    this.container = container;
    this.onPointMove = onPointMove;
    this.scale = 34;                 // px per world unit
    this.origin = { x: 300, y: 300 }; // screen px of world origin
    this.az = DEFAULT_AZ;
    this.el = DEFAULT_EL;
    this.points = new Map();          // id -> {pos:{x,y,z}, color, label, draggable}
    this.segments = [];               // {a, b, color, width, dash}
    this.extras = [];                 // functions(g, project) for custom drawing
    this.selected = null;
    this.pointers = new Map();
    this.buildDom();
    this.bindEvents();
  }

  buildDom() {
    this.container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'graph3d-wrap';
    wrap.innerHTML = `
      <svg class="graph3d" role="img" aria-label="رسم ثلاثي الأبعاد تفاعلي"></svg>
      <div class="graph3d-tools">
        <button type="button" data-act="in" aria-label="تكبير">+</button>
        <button type="button" data-act="out" aria-label="تصغير">−</button>
        <button type="button" data-act="reset" aria-label="إعادة الضبط">⟲</button>
      </div>
      <p class="graph3d-hint">اسحب الخلفية للتدوير حول المشهد · Shift + سحب (أو الزر الأيمن) للتحريك · عجلة الفأرة أو القرص للتكبير · اسحب أي نقطة لتنقلها</p>`;
    this.container.appendChild(wrap);
    this.svg = wrap.querySelector('svg');
    this.gGrid = el('g', { class: 'g-grid' }, this.svg);
    this.gScene = el('g', { class: 'g-scene' }, this.svg);
    this.gPoints = el('g', { class: 'g-points' }, this.svg);
    wrap.querySelectorAll('[data-act]').forEach(b =>
      b.addEventListener('click', () => {
        if (b.dataset.act === 'in') this.zoomAt(1.25, this.center());
        if (b.dataset.act === 'out') this.zoomAt(0.8, this.center());
        if (b.dataset.act === 'reset') this.reset();
      }));
    new ResizeObserver(() => this.render()).observe(wrap);
  }

  center() {
    const r = this.svg.getBoundingClientRect();
    return { x: r.width / 2, y: r.height / 2 };
  }
  reset() {
    this.scale = 34;
    this.az = DEFAULT_AZ;
    this.el = DEFAULT_EL;
    const c = this.center();
    this.origin = { x: c.x * 0.42, y: c.y * 0.62 };
    this.render();
  }

  project(p) {
    const s = this.scale, o = this.origin;
    const cA = Math.cos(this.az), sA = Math.sin(this.az);
    const cE = Math.cos(this.el), sE = Math.sin(this.el);
    const right = sA * p.x + cA * p.y;        // screen-right component
    const depth = cA * p.x - sA * p.y;        // axis pointing away from viewer
    return {
      x: o.x + s * right,
      y: o.y + s * (depth * sE - p.z * cE),
    };
  }
  /* Screen delta -> world delta inside the floor plane (z fixed). */
  screenDeltaToFloor(dx, dy) {
    const cA = Math.cos(this.az), sA = Math.sin(this.az);
    const sE = Math.max(0.08, Math.sin(this.el));
    const dsx = dx / this.scale, dsy = dy / this.scale;
    const u = dsy / sE;   // = cA*dxw - sA*dyw  (depth component)
    const v = dsx;        // = sA*dxw + cA*dyw  (right component)
    return { x: cA * u + sA * v, y: -sA * u + cA * v };
  }

  addPoint(id, pos, { color = '#7c5cd6', label = id, draggable = true } = {}) {
    this.points.set(id, { pos: { ...pos }, color, label, draggable });
    this.render();
  }
  setPoint(id, pos) {
    const pt = this.points.get(id);
    if (!pt) return;
    pt.pos = { ...pos };
    this.render();
  }
  addSegment(a, b, opts = {}) { this.segments.push({ a, b, ...opts }); this.render(); }
  clearSegments() { this.segments = []; this.render(); }
  addExtra(fn) { this.extras.push(fn); this.render(); }
  clearExtras() { this.extras = []; this.render(); }

  zoomAt(factor, at) {
    const ns = Math.min(140, Math.max(10, this.scale * factor));
    const k = ns / this.scale;
    this.origin = {
      x: at.x - (at.x - this.origin.x) * k,
      y: at.y - (at.y - this.origin.y) * k,
    };
    this.scale = ns;
    this.render();
  }

  bindEvents() {
    const svg = this.svg;
    svg.addEventListener('contextmenu', e => e.preventDefault());
    svg.addEventListener('pointerdown', e => {
      svg.setPointerCapture(e.pointerId);
      const hit = e.target.closest?.('[data-point]');
      this.pointers.set(e.pointerId, {
        x: e.clientX, y: e.clientY,
        pointId: hit ? hit.dataset.point : null,
        mode: hit ? 'point' : (e.button === 2 || e.shiftKey || e.ctrlKey ? 'pan' : 'orbit'),
        moved: false,
      });
      if (hit) this.selected = hit.dataset.point;
    });
    svg.addEventListener('pointermove', e => {
      const st = this.pointers.get(e.pointerId);
      if (!st) return;
      const dx = e.clientX - st.x, dy = e.clientY - st.y;
      if (Math.abs(e.clientX - st.x) + Math.abs(e.clientY - st.y) > 0) st.moved = true;
      if (this.pointers.size === 2) {
        const [p1, p2] = [...this.pointers.values()];
        const other = p1 === st ? p2 : p1;
        const prevDist = Math.hypot(st.x - other.x, st.y - other.y);
        const prevMid = { x: (st.x + other.x) / 2, y: (st.y + other.y) / 2 };
        st.x = e.clientX; st.y = e.clientY;
        const newDist = Math.hypot(st.x - other.x, st.y - other.y);
        const newMid = { x: (st.x + other.x) / 2, y: (st.y + other.y) / 2 };
        // Two-finger drag pans; pinch zooms.
        this.origin.x += newMid.x - prevMid.x;
        this.origin.y += newMid.y - prevMid.y;
        if (prevDist > 0) {
          const rect = svg.getBoundingClientRect();
          const mid = { x: newMid.x - rect.left, y: newMid.y - rect.top };
          this.zoomAt(newDist / prevDist, mid);
        } else this.render();
        return;
      }
      st.x = e.clientX; st.y = e.clientY;
      if (st.pointId) {
        const pt = this.points.get(st.pointId);
        if (pt && pt.draggable) {
          const w = this.screenDeltaToFloor(dx, dy);
          pt.pos.x = Math.round((pt.pos.x + w.x) * 2) / 2;
          pt.pos.y = Math.round((pt.pos.y + w.y) * 2) / 2;
          this.render();
          this.onPointMove?.(st.pointId, { ...pt.pos });
        }
      } else if (st.mode === 'pan') {
        this.origin.x += dx; this.origin.y += dy;
        this.render();
      } else {
        // Orbit: look around the scene.
        this.az += dx * 0.008;
        this.el = Math.min(1.45, Math.max(0.08, this.el + dy * 0.008));
        this.render();
      }
    });
    const end = e => this.pointers.delete(e.pointerId);
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = svg.getBoundingClientRect();
      this.zoomAt(e.deltaY < 0 ? 1.12 : 0.89, { x: e.clientX - rect.left, y: e.clientY - rect.top });
    }, { passive: false });
  }

  render() {
    const rect = this.svg.getBoundingClientRect();
    if (rect.width < 10) return;
    this.svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
    this.gGrid.innerHTML = ''; this.gScene.innerHTML = ''; this.gPoints.innerHTML = '';
    this.drawGrid();
    for (const fn of this.extras) fn(this.gScene, p => this.project(p));
    for (const s of this.segments) this.drawSegment(s);
    for (const [id, pt] of this.points) this.drawPoint(id, pt);
  }

  drawGrid() {
    const g = this.gGrid, R = 8;
    // Floor grid (XY plane, z = 0)
    for (let i = -R; i <= R; i++) {
      const a = this.project({ x: i, y: -R, z: 0 }), b = this.project({ x: i, y: R, z: 0 });
      el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: i === 0 ? 'grid-axis' : 'grid-line' }, g);
      const c = this.project({ x: -R, y: i, z: 0 }), d = this.project({ x: R, y: i, z: 0 });
      el('line', { x1: c.x, y1: c.y, x2: d.x, y2: d.y, class: i === 0 ? 'grid-axis' : 'grid-line' }, g);
    }
    // Axes beyond the floor
    const axes = [
      { dir: { x: 1, y: 0, z: 0 }, neg: { x: -1, y: 0, z: 0 }, label: 'x', cls: 'axis-x' },
      { dir: { x: 0, y: 1, z: 0 }, neg: { x: 0, y: -1, z: 0 }, label: 'y', cls: 'axis-y' },
      { dir: { x: 0, y: 0, z: 1 }, neg: { x: 0, y: 0, z: -1 }, label: 'z', cls: 'axis-z' },
    ];
    for (const ax of axes) {
      const tip = this.project({ x: ax.dir.x * (R + 1.2), y: ax.dir.y * (R + 1.2), z: ax.dir.z * (R + 1.2) });
      const tail = this.project({ x: ax.neg.x * (R * 0.55), y: ax.neg.y * (R * 0.55), z: ax.neg.z * (R * 0.55) });
      el('line', { x1: tail.x, y1: tail.y, x2: tip.x, y2: tip.y, class: `axis-line ${ax.cls}` }, g);
      const off = ax.label === 'z' ? { x: -4, y: -10 } : ax.label === 'x' ? { x: -16, y: 18 } : { x: 10, y: 4 };
      txt(g, tip.x + off.x, tip.y + off.y, ax.label, { class: `axis-label ${ax.cls}` });
    }
    // Tick labels on +Y and +Z
    for (let i = 1; i <= 4; i++) {
      const py = this.project({ x: 0, y: i, z: 0 });
      txt(g, py.x, py.y + 16, String(i), { class: 'tick-label' });
      const pz = this.project({ x: 0, y: 0, z: i });
      txt(g, pz.x - 14, pz.y + 4, String(i), { class: 'tick-label' });
      const px = this.project({ x: i, y: 0, z: 0 });
      txt(g, px.x - 4, px.y + 16, String(i), { class: 'tick-label' });
    }
    const o = this.project({ x: 0, y: 0, z: 0 });
    txt(g, o.x - 16, o.y + 18, 'O', { class: 'tick-label origin-label' });
  }

  drawSegment(s) {
    const A = this.points.get(s.a)?.pos, B = this.points.get(s.b)?.pos;
    if (!A || !B) return;
    const a = this.project(A), b = this.project(B);
    el('line', {
      x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      class: 'scene-segment',
      stroke: s.color || '#cf8342',
      'stroke-width': s.width || 2.5,
      ...(s.dash ? { 'stroke-dasharray': '6 5' } : {}),
    }, this.gScene);
  }

  drawPoint(id, pt) {
    const p = pt.pos;
    const top = this.project(p);
    const base = this.project({ x: p.x, y: p.y, z: 0 });
    const bx = this.project({ x: p.x, y: 0, z: 0 });
    const by = this.project({ x: 0, y: p.y, z: 0 });
    const g = this.gPoints;
    // Projection helpers (the notebook's box edges)
    if (p.z !== 0) el('line', { x1: top.x, y1: top.y, x2: base.x, y2: base.y, class: 'proj-line' }, g);
    el('line', { x1: base.x, y1: base.y, x2: bx.x, y2: bx.y, class: 'proj-line' }, g);
    el('line', { x1: base.x, y1: base.y, x2: by.x, y2: by.y, class: 'proj-line' }, g);
    el('circle', { cx: base.x, cy: base.y, r: 3, class: 'proj-dot' }, g);
    // Draggable handle
    const hit = el('circle', {
      cx: top.x, cy: top.y, r: 16, class: 'point-hit',
      'data-point': id,
    }, g);
    hit.style.cursor = pt.draggable ? 'grab' : 'default';
    el('circle', {
      cx: top.x, cy: top.y, r: this.selected === id ? 8 : 6.5,
      class: 'point-dot', fill: pt.color,
      'data-point': id,
    }, g);
    txt(g, top.x + 12, top.y - 10,
      `${pt.label} (${fmt(p.x)}, ${fmt(p.y)}, ${fmt(p.z)})`,
      { class: 'point-label', fill: pt.color });
  }
}
