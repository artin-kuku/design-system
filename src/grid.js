// KUKU Ornament Grid — the brand's pattern system. Tile data + composition rules + generator.
// Usage: h(OrnamentGrid, { preset: "square" })  ·  <OrnamentGrid preset="custom" cols={8} rows={3} />
// Six rules: variety · neighbours · weight · direction · colour · contrast (see GUIDELINES.md → Ornament grid).
import React from "react";
import { assetUrl } from "./assets.js";

const A = assetUrl;
const h = React.createElement;
export const GRID_HEX = { white:'#FFFFFF', cream:'#F7F1EA', isabelline:'#DDD3D2', mustard:'#E9AB0F', guava:'#CD5647', jade:'#17482D' };
export const GRID_GROUNDS = ['white','cream','isabelline','mustard','guava','jade'];
const lum = h => { const c = [1,3,5].map(i => parseInt(h.slice(i,i+2),16)/255).map(v => v <= 0.04045 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4)); return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]; };
const CR = (a, b) => { const x = lum(GRID_HEX[a]), y = lum(GRID_HEX[b]); return (Math.max(x,y)+0.05) / (Math.min(x,y)+0.05); };

// fam = silhouette family (neighbours must differ) · w = visual weight 1–3 · face = natural direction L/R/S(ymmetric) · dx/dy recentre off-centre artwork
export const GRID_ORNAMENTS = {
  rose:    { name:'Tulip stem',      src:A('icons/icon-10.svg'), fam:'stem',   w:1, face:'L', dx:7,  inks:{jade:.77,mustard:.17,guava:.06} },
  bud:     { name:'Rosebud vine',    src:A('icons/icon-12.svg'), fam:'stem',   w:1, face:'R',        inks:{jade:.82,guava:.13,mustard:.05} },
  vine:    { name:'Flower vine',     src:A('icons/icon-11.svg'), fam:'stem',   w:1, face:'S', dx:9,  inks:{jade:.54,mustard:.31,guava:.15} },
  blossom: { name:'Blossom & leaf',  src:A('icons/icon-09.svg'), fam:'stem',   w:2, face:'R',        inks:{jade:.71,mustard:.29} },
  dove:    { name:'Flying bird',     src:A('icons/icon-16.svg'), fam:'bird',   w:2, face:'L', dx:11, inks:{jade:1} },
  perch:   { name:'Perched bird',    src:A('icons/icon-14.svg'), fam:'bird',   w:1, face:'L', dx:-19,inks:{jade:1} },
  sparrow: { name:'Sparrow',         src:A('icons/icon-13.svg'), fam:'bird',   w:2, face:'L', dy:-10,inks:{jade:1} },
  tulip:   { name:'Tulip',           src:A('ornament-tulip-mixed.png'), fam:'bloom', w:2, face:'S', inks:{guava:.47,jade:.36,mustard:.17} },
  tulipM:  { name:'Mustard peony',   src:A('icon-tulip-mustard.png'),   fam:'bloom', w:2, face:'S', inks:{mustard:1} },
  lotusM:  { name:'Mustard lotus',   src:A('icon-flower-coral.png'),    fam:'bloom', w:2, face:'S', inks:{mustard:1} },
  scrollM: { name:'Lotus scroll',    src:A('icon-03.png'),              fam:'bloom', w:2, face:'S', inks:{mustard:1} },
  peony:   { name:'Guava peony',     src:A('ornament-flower-coral-mustard.png'), fam:'bloom', w:3, face:'S', inks:{guava:.77,mustard:.23} },
  flower:  { name:'Saffron flower',  src:A('ornament-flower-mustard-coral.png'), fam:'radial', w:3, face:'S', inks:{mustard:.67,guava:.33} },
  flowerG: { name:'Guava flower',    src:A('icon-flower-coral-alt.png'), fam:'radial', w:3, face:'S', inks:{guava:1} },
  rosette: { name:'Rosette',         variants:{ guava:A('shape-rosette-guava.png'), mustard:A('shape-rosette-mustard.png'), jade:A('shape-rosette-jade.png') }, order:['guava','jade','mustard'], fam:'solid', w:3, face:'S' },
  medal:   { name:'Medallion',       variants:{ jade:A('shape-medallion-jade.png'), mustard:A('shape-medallion-mustard.png') }, fam:'solid', w:3, face:'S' },
  arch:    { name:'Arch',            variants:{ jade:A('shape-arch-jade.png'), mustard:A('shape-arch-mustard.png') }, fam:'solid', w:3, face:'S' },
  boteh:   { name:'Paisley',         src:A('icons/icon-17.svg'), fam:'paisley', w:3, face:'R', inks:{jade:1} },
  mihrab:  { name:'Mihrab frame',    src:A('icons/icon-15.svg'), fam:'frame',   w:2, face:'S', inks:{jade:.6,guava:.28,mustard:.12} },
  mascot:  { name:'Mascot',            variants:{ jade:A('mascot-main.png'),     white:A('mascot-white-01.png') }, fam:'mascot', w:2, face:'S', fit:1.15 },
  mThumbs: { name:'Mascot, thumbs up', variants:{ jade:A('mascot-thumbsup.png'), white:A('mascot-white-01.png') }, fam:'mascot', w:2, face:'S', fit:1.15 },
  mEating: { name:'Mascot, eating',    variants:{ jade:A('mascot-eating.png'),   white:A('mascot-white-02.png') }, fam:'mascot', w:2, face:'S', fit:1.15 },
  mDrink:  { name:'Mascot, drinking',  variants:{ jade:A('mascot-drinking.png'), white:A('mascot-white-03.png') }, fam:'mascot', w:2, face:'S', fit:1.15 },
  mUtens:  { name:'Mascot, utensils',  variants:{ jade:A('mascot-utensils.png'), white:A('mascot-white-04.png') }, fam:'mascot', w:2, face:'S', fit:1.15 },
  wordmark:{ name:'KUKU wordmark',     variants:{ white:A('wordmark-stacked-white.png'), cream:A('wordmark-stacked-cream.png'), jade:A('wordmark-stacked-jade.png') }, order:['jade','white','cream'], fam:'logo', w:2, face:'S', fit:.82 },
  none:    { name:'Plain tile', none:true },
};
const KEYS = Object.keys(GRID_ORNAMENTS);
const DARK = bg => bg === 'guava' || bg === 'jade';
const contrast = (inks, bg) => Object.entries(inks).reduce((s, [k, p]) => s + p * CR(k, bg), 0);
// brand-book tolerance: weighted contrast ≥ 1.9, never guava-on-mustard, never an ink on its own colour
const okInks = (inks, bg) => (inks[bg] || 0) < .1 && !(bg === 'mustard' && (inks.guava || 0) >= .3) && !(bg === 'guava' && (inks.jade || 0) >= .8) && contrast(inks, bg) >= 1.9;
export function gridVariant(o, bg, force) {
  const d = GRID_ORNAMENTS[o];
  if (!d || d.none) return null;
  if (!d.variants) return okInks(d.inks, bg) ? { src: d.src, inks: d.inks } : null;
  if (force && d.variants[force] && okInks({ [force]: 1 }, bg)) return { src: d.variants[force], inks: { [force]: 1 } };
  for (const k of (DARK(bg) ? ['mustard','white','cream','guava','jade'] : (d.order || ['jade','guava','mustard','white','cream']))) if (d.variants[k] && okInks({ [k]: 1 }, bg)) return { src: d.variants[k], inks: { [k]: 1 } };
  return null;
}
const allowed = (o, bg) => GRID_ORNAMENTS[o].none || !!gridVariant(o, bg);

// tiles: [ornament, ground, flipped]. 'ACCENT' = mascot (or plain tile when accent="plain").
export const GRID_PRESETS = {
  original: { cols:4, ratio:'490 / 566', use:'Brand book spreads, packaging, wall graphics', exportW:3000, tiles:[
    ['rose','white',1], ['rosette','jade'], ['tulip','white'], ['dove','mustard'],
    ['perch','mustard',1], ['mihrab','white'], ['ACCENT','isabelline'], ['flower','white'],
    ['vine','white'], ['tulipM','jade'], ['boteh','white',1], ['blossom','guava',1] ] },
  square: { cols:3, ratio:'1 / 1', use:'Instagram posts and profile tiles', exportW:3240, tiles:[
    ['flower','white'], ['tulipM','jade'], ['rose','white'],
    ['dove','mustard',1], ['mihrab','white'], ['boteh','isabelline',1],
    ['tulip','white'], ['rosette','jade'], ['blossom','white',1] ] },
  'square-logo': { cols:3, ratio:'1 / 1', use:'Profile tile with the wordmark at the centre', exportW:3240, tiles:[
    ['rose','white',1], ['dove','mustard'], ['flower','white'],
    ['boteh','isabelline'], ['wordmark','jade'], ['perch','isabelline'],
    ['tulip','white'], ['rosette','guava'], ['blossom','white',1] ] },
  story: { cols:3, ratio:'1 / 1', use:'Stories, posters, menu boards', exportW:3240, tiles:[
    ['rose','white',1], ['perch','mustard'], ['flower','white'],
    ['boteh','isabelline'], ['mihrab','white'], ['tulipM','jade'],
    ['vine','white'], ['ACCENT','isabelline'], ['arch','white'],
    ['rosette','jade'], ['tulip','white'], ['dove','mustard'],
    ['blossom','white'], ['flowerG','isabelline'], ['bud','white',1] ] },
  phone: { cols:4, ratio:'1 / 1', use:'Phone wallpaper and story background', exportW:2600, tiles:[
    ['rose','white',1], ['rosette','jade'], ['tulip','white'], ['dove','mustard'],
    ['perch','mustard',1], ['mihrab','white'], ['boteh','isabelline',1], ['flower','white'],
    ['vine','white'], ['tulipM','jade'], ['blossom','white',1], ['peony','isabelline'],
    ['medal','isabelline'], ['bud','white'], ['arch','mustard'], ['scrollM','white'],
    ['tulip','white'], ['ACCENT','isabelline'], ['lotusM','white'], ['rosette','mustard'],
    ['sparrow','mustard'], ['flowerG','white'], ['dove','isabelline',1], ['rose','white'],
    ['mihrab','white'], ['boteh','mustard'], ['vine','white',1], ['perch','isabelline'],
    ['flower','jade'], ['tulip','white'], ['peony','jade'], ['blossom','white',1],
    ['bud','white',1], ['rosette','guava'], ['arch','white'], ['dove','mustard'] ] },
  strip: { cols:6, ratio:'1 / 1', use:'Accent band', exportW:6000, tiles:[
    ['rose','white'], ['rosette','jade'], ['flower','white'], ['dove','mustard'], ['tulip','white'], ['blossom','guava'] ] },
  'strip-logo-5': { cols:5, ratio:'1 / 1', use:'Compact bands, email headers, receipts', exportW:5000, tiles:[
    ['rose','white',1], ['dove','mustard'], ['wordmark','jade'], ['rosette','mustard'], ['blossom','white',1] ] },
  'strip-logo': { cols:7, ratio:'1 / 1', use:'Packaging edges, email headers', exportW:7000, tiles:[
    ['rose','white',1], ['rosette','mustard'], ['flower','white'], ['wordmark','jade'], ['tulip','white'], ['dove','mustard'], ['blossom','white',1] ] },
  'strip-logo-wide': { cols:9, ratio:'1 / 1', use:'Footer bands, wide banners', exportW:7200, tiles:[
    ['rose','white',1], ['boteh','isabelline'], ['flower','white'], ['dove','mustard',1], ['wordmark','jade'], ['perch','mustard'], ['tulip','white'], ['rosette','guava'], ['blossom','white',1] ] },
};

const cheb = (i, j, cols) => Math.max(Math.abs(Math.floor(i/cols) - Math.floor(j/cols)), Math.abs(i%cols - j%cols));
const orth = (i, j, cols) => Math.abs(Math.floor(i/cols) - Math.floor(j/cols)) + Math.abs(i%cols - j%cols) === 1;

// Composes a cols×rows grid by the six rules (variety, neighbours, weight, direction, colour, contrast).
export function generateGrid(cols, rows) {
  const n = cols * rows, bgs = [], out = [], used = {};
  const maxBirds = Math.max(1, Math.round(n / 6));
  for (let r = 0; r < rows; r++) {
    let k = 0;
    const pal = r % 2 === 0 ? ['jade','jade','isabelline'] : ['mustard','guava'], off = Math.floor(r / 2);
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if ((r + c) % 2 === 0) { bgs[i] = 'white'; continue; }
      bgs[i] = pal[(k + off) % pal.length]; k++;
    }
  }
  let birds = 0;
  for (let i = 0; i < n; i++) {
    const c = i % cols, prev = out.map((t, j) => ({ o: t[0], j }));
    const grounds = [...new Set([bgs[i], 'isabelline', 'white'])];
    let best = null;
    grounds.forEach((bg, gi) => {
      for (const k of KEYS) {
        const d = GRID_ORNAMENTS[k]; if (d.none || d.fam === 'logo' || !allowed(k, bg)) continue;
        if (d.fam === 'bird' && birds >= maxBirds) continue;
        if (d.fam === 'mascot' && Object.keys(used).some(u => GRID_ORNAMENTS[u].fam === 'mascot')) continue;
        const v = gridVariant(k, bg); let p = (used[k] || 0) * 10 + gi * 25;
        for (const { o, j } of prev) {
          const e = GRID_ORNAMENTS[o], dist = cheb(i, j, cols);
          if (e.fam === d.fam && dist === 1) p += 120;
          if (o === k && dist <= 2) p += 100;
          if (e.w === 3 && d.w === 3 && orth(i, j, cols)) p += 70;
          if (e.fam === d.fam && dist === 2) p += 4;
        }
        if (contrast(v.inks, bg) < 2.5) p += 40;
        if (!best || p < best.p) best = { k, bg, p };
      }
    });
    const k = best ? best.k : 'none', bg = best ? best.bg : bgs[i], d = GRID_ORNAMENTS[k];
    used[k] = (used[k] || 0) + 1; if (d.fam === 'bird') birds++;
    const want = c < (cols - 1) / 2 ? 'R' : c > (cols - 1) / 2 ? 'L' : d.face;
    out.push([k, bg, d.face !== 'S' && d.face !== want ? 1 : 0]);
  }
  return out;
}

export function resolveGrid({ preset = 'original', cols, rows, accent = 'mascot' } = {}) {
  if (preset === 'custom') { const c = Math.max(2, Math.round(cols ?? 6)), r = Math.max(1, Math.round(rows ?? 3)); return { cols: c, ratio: '1 / 1', tiles: generateGrid(c, r) }; }
  const L = GRID_PRESETS[preset] || GRID_PRESETS.original;
  const acc = accent === 'plain' ? 'none' : 'mascot';
  return { cols: L.cols, ratio: L.ratio, tiles: L.tiles.map(([o, bg, f]) => { o = o === 'ACCENT' ? acc : o; if (!allowed(o, bg)) bg = GRID_GROUNDS.find(x => allowed(o, x)) || bg; return [o, bg, f || 0]; }) };
}

export function OrnamentGrid({ preset = 'original', cols, rows, accent = 'mascot', ornamentScale = 66, gap = 0, radius = 0, gutter = 'cream', style, className }) {
  const L = resolveGrid({ preset, cols, rows, accent });
  return h('div', { className, style: { padding: gap, background: gap ? GRID_HEX[gutter] || GRID_HEX.cream : 'transparent', borderRadius: gap && radius ? radius + gap : 0, ...style } },
    h('div', { style: { display: 'grid', gridTemplateColumns: `repeat(${L.cols}, minmax(0,1fr))`, gap } },
      L.tiles.map(([o, bg, f], i) => {
        const d = GRID_ORNAMENTS[o] || GRID_ORNAMENTS.none, v = gridVariant(o, bg);
        const k = ornamentScale * (d.fit || 1), dx = (f ? -1 : 1) * (d.dx || 0);
        return h('div', { key: i, title: `${d.name} on ${bg}${f ? ', mirrored' : ''}`, style: { position: 'relative', aspectRatio: L.ratio, background: GRID_HEX[bg], borderRadius: radius, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
          v ? h('img', { src: v.src, alt: d.name, draggable: false, style: { width: k + '%', aspectRatio: '1 / 1', height: 'auto', flex: 'none', objectFit: 'contain', display: 'block', pointerEvents: 'none', userSelect: 'none', transform: `translate(${dx}%, ${d.dy || 0}%)${f ? ' scaleX(-1)' : ''}` } }) : null);
      })));
}

// Renders a grid to a PNG data URL at `width` px (export helper, browser only).
export async function renderGridPng({ preset = 'original', cols, rows, accent = 'mascot', ornamentScale = 66, gap = 0, radius = 0, gutter = 'cream', width } = {}) {
  const L = resolveGrid({ preset, cols, rows, accent }), c = L.cols, list = L.tiles;
  const rws = Math.ceil(list.length / c), [rw, rh] = L.ratio.split('/').map(Number);
  const target = width || (GRID_PRESETS[preset] && GRID_PRESETS[preset].exportW) || 3000;
  const tw = Math.round((target - gap * (c - 1)) / c), th = Math.round(tw * rh / rw);
  const W = tw * c + gap * (c - 1), H = th * rws + gap * (rws - 1);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
  if (gap) { g.fillStyle = GRID_HEX[gutter] || GRID_HEX.cream; g.fillRect(0, 0, W, H); }
  const scale = ornamentScale / 100, rad = Math.round(radius * (tw / 200));
  const load = src => new Promise((ok, no) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => ok(im); im.onerror = no; im.src = src; });
  for (let i = 0; i < list.length; i++) {
    const [o, bg, f] = list[i], d = GRID_ORNAMENTS[o] || GRID_ORNAMENTS.none, x = (i % c) * (tw + gap), y = Math.floor(i / c) * (th + gap);
    g.save(); g.beginPath(); if (rad) g.roundRect(x, y, tw, th, rad); else g.rect(x, y, tw, th); g.clip();
    g.fillStyle = GRID_HEX[bg]; g.fillRect(x, y, tw, th);
    const v = d.none ? null : gridVariant(o, bg);
    if (v) {
      const im = await load(v.src), s = tw * scale * (d.fit || 1), ar = im.width / im.height;
      const iw = ar >= 1 ? s : s * ar, ih = ar >= 1 ? s / ar : s;
      const cx = x + tw / 2 + (f ? -1 : 1) * (d.dx || 0) / 100 * s, cy = y + th / 2 + (d.dy || 0) / 100 * s;
      g.save(); g.translate(cx, cy); if (f) g.scale(-1, 1); g.drawImage(im, -iw / 2, -ih / 2, iw, ih); g.restore();
    }
    g.restore();
  }
  return { dataUrl: cv.toDataURL('image/png'), width: W, height: H };
}

// Capitalised aliases so the helpers are reachable from the compiled window namespace.
export const RenderGridPng = renderGridPng;
export const ResolveGrid = resolveGrid;
export const GenerateGrid = generateGrid;
