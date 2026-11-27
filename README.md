# Geometry Lab — معمل الهندسة التحليلية

An interactive **analytic geometry** workbench by Saeed Shahyn — vectors, lines and
planes in three dimensions — built in the same buildless architecture as
[Numerical Lab](https://github.com/shahyn06/numerical-lab): vanilla JS served from
`docs/`, no build step, no external dependencies, no third-party asset requests.

- **Primary language: Arabic** (RTL), with an English toggle (`docs/language.js`,
  runtime text-node translator; new UI strings need an EN↔AR pair added there).
- **Style: soft violet pastel** — pale violet gradient fading to warm cream, white
  surfaces (`docs/violet.css`, loaded last; it re-skins the shared palette
  variables and the light-theme component colors). The dark theme is a deep-violet
  counterpart. Light/pastel is the default.
- **Content comes from Saeed**, topic by topic. Each topic becomes a workspace tab
  (`data-workspace` button in `.lab-switch` + a matching `<section>`), wired up in
  `docs/app.js`.

## Topics (7 interactive workspaces)

Content: Saeed's handwritten lecture notebook for Analytical Geometry 2 (Menoufia
University, Faculty of Science — course M115), cross-checked against the course book
*Lecture Notes in Analytical Geometry II* (Dr. Manar Abd Alla Maher). Every workspace
has a free-pan 3D graph (mouse + touch, draggable points) and an application section
(التطبيق) with the notebook's own questions solved step by step — including flags
where the notebook's arithmetic slips.

1. **الإحداثيات والمسافة** — 3D coordinates, distance between two points, midpoint
2. **الكرة** — the sphere: standard & general forms, diameter, sphere-or-not checks
3. **المتجهات** — vectors: dot, cross and scalar triple products, unit vectors
4. **اتجاه الخط المستقيم** — direction numbers, direction cosines, direction angles
5. **الإحداثيات الأسطوانية والكروية** — cylindrical & spherical coordinates and conversions
6. **معادلات الخط المستقيم** — vector, parametric and symmetric forms; motion along a line
7. **خطان في الفراغ** — intersecting / parallel / coincident / skew lines; point-to-line distance

## Layout

```
docs/
  index.html      shell: topbar, intro, lab-switch, workspaces, footer
  app.js          workspace switching (topic modules plug in here)
  language.js     AR/EN localization (Arabic is the default)
  theme-init.js   light/dark init + toggle (pastel light is the default)
  styles.css      base layout (shared with Numerical Lab)
  additions.css   shared additions
  theme.css       dark palette variables (re-skinned by violet.css)
  light.css       light component colors (re-skinned by violet.css)
  language.css    RTL/language-toggle styling
  violet.css      this site's identity: violet pastel palette + gradient
  geometry.css    topic layouts: panels, point cards, example cards
  graph3d.js      interactive 3D graph engine (oblique projection, pan/zoom/drag)
  geometry-ui.js  the seven topic modules and their solved examples
  favicon.svg     violet "g" mark
```

## Run locally

```sh
cd docs && python3 -m http.server 8000
# open http://localhost:8000
```
