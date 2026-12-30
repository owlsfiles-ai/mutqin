// اختبار خرائط v3: حدود حقيقية، تسميات داخل الإطار، مخططات مفاهيمية
const fs = require('fs');
const read = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
eval(read('app/maps-data.js').replace('const MAPS', 'global.MAPS'));
eval(read('app/boards-data.js').replace(/const EXTRA_MAPS/, 'global.EXTRA_MAPS')
  .replace(/const BOARDS/, 'global.BOARDS'));
eval(read('app/maps-v3-data.js').replace('const MAP_OVERRIDES', 'global.MAP_OVERRIDES'));
const app = read('app/app.js'), css = read('app/style.css');
let bad = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) bad++; };

MAP_OVERRIDES.filter(o => o.partial).forEach(o => {
  const t = MAPS.find(m => m.id === o.id);
  check('partial target ' + o.id, !!t && o.regions.length === t.regions.length);
  t.labelSize = o.labelSize;
  o.regions.forEach((r, j) => Object.assign(t.regions[j], r));
});
const ov = {}; MAP_OVERRIDES.forEach(o => ov[o.id] = o);
EXTRA_MAPS.forEach(m => {
  const o = ov[m.id];
  if (o && !o.partial) { const info = m.regions.map(r => r.info); Object.assign(m, o);
    m.regions.forEach((r, j) => r.info = info[j]); }
  else m.schematic = true;
});
const all = [...MAPS, ...EXTRA_MAPS];
check('12 maps', all.length === 12);
check('all regions have info', all.every(m => m.regions.every(r => r.info)));
check('geographic maps have source', all.filter(m => !m.schematic)
  .every(m => /Natural Earth|geoBoundaries|OpenStreetMap/.test(m.source)));
const ancient = all.find(m => m.id === 'ancient-civilizations-mediterranean');
const power = all.find(m => m.id === 'world-power-centers-globalization');
check('override regions have path', [ancient,power,...all.filter(m=>m.diagram)].every(m=>m.regions.every(r=>r.path)));
check('ancient real base+scale+sea labels', !!ancient.basePath && ancient.scalePx > 0
  && ancient.extraLabels.length === 3 && !ancient.schematic);
check('ancient dates labeled', ancient.regions.every(r => r.labelLines.length === 2));
check('power real base, no misleading scale', !!power.basePath && !power.scalePx && !power.schematic);
check('4 diagrams with arrows', all.filter(m => m.diagram).length === 4
  && all.filter(m => m.diagram).every(m => m.arrows.length === m.regions.length - 1));
// التسميات داخل الإطار بعرضها التقديري
let inside = true;
all.forEach(m => {
  const p = m.viewBox.split(/\s+/).map(Number);
  const ls = m.labelSize || (m.diagram ? 25 : Math.max(26, p[2] / 30));
  m.regions.forEach(r => {
    const lines = r.labelLines || [r.name.replace(/\s*\([^)]*\)/g, '').split(':')[0].trim()];
    const w = Math.max(...lines.map(t => t.length)) * ls * .58;
    const cx = r.labelX !== undefined ? r.labelX : r.x;
    const lx = Math.max(p[0] + w / 2 + 6, Math.min(p[0] + p[2] - w / 2 - 6, cx));
    if (lx - w / 2 < p[0] || lx + w / 2 > p[0] + p[2]) inside = false;
    const ly = r.labelY !== undefined ? r.labelY : r.y;
    if (ly < p[1] || ly > p[1] + p[3]) inside = false;
  });
});
check('labels inside frame', inside);
check('app loads v3 overrides', app.includes('maps-v3-data.js') && app.includes('MAP_OVERRIDES'));
check('zoom bar below map (no occlusion)', css.includes('.map-wrap{padding-bottom:56px}')
  && css.includes('.map-wrap .pinch-zoom{top:auto;bottom:8px'));
check('dark sea/diagram styles', css.includes('body.dark .map-sea-label')
  && css.includes('body.dark .map-diagram-bg'));
check('no Google Maps imagery', !/google\.com\/maps|maps\.googleapis/.test(app + read('app/maps-v3-data.js')));
process.exit(bad ? 1 : 0);
