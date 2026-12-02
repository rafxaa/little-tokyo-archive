/*
  Little Tokyo Archive — the room.
  One collection of objects in a 3D space, rearranged four ways:
  Drift (a slow cloud), Time (1903 → now), Place (a table map) and Threads (narratives).
  Click anything to bring it forward, turn it over and read its record.
*/
import * as THREE from 'three';
import { buildModel } from './models.js?v=1140';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hash = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const pad = (n, l = 3) => String(n).padStart(l, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => innerWidth <= 820;
// Phones and tablets have far less memory for pictures than a laptop: the room there holds smaller pictures,
// and only the objects that were opened last keep their full-size ones.
const lite = matchMedia('(pointer: coarse)').matches || innerWidth <= 820;
const ROOM_CARD = lite ? .5 : 1, ROOM_PHOTO = lite ? 400 : 720, SHARP_PHOTO = lite ? 1200 : 1700, KEEP_SHARP = lite ? 2 : 10;
const sideBySide = matchMedia('(min-width: 1001px) and (min-aspect-ratio: 6/5)');   // same test as the story layout in index.html

const STORIES = window.STORIES.filter(s => !s.forthcoming);
const CAT = window.CATALOG;

/* =========================================================
   1. The collection: turn stories into individual objects
   ========================================================= */
const parseYear = y => {
  const m = String(y).match(/\d{4}/);
  if (!m) return 2020;
  return +m[0] + (/s$/.test(String(y)) ? 5 : 0);
};
const KIND = { model: 'Artifact', paper: 'Document', print: 'Photograph', card: 'Account' };
const SUBJECT = { person: 'Person', place: 'Place', object: 'Object', account: 'Account', photo: 'Photograph' };

const items = [];
STORIES.forEach(s => {
  s.timeline.forEach((t, i) => {
    const o = CAT.items[`${s.id}:${i + 1}`] || {};
    const get = k => (t[k] !== undefined ? t[k] : o[k]);
    const imgs = t.images || [];
    const model = get('model');
    const base = {
      story: s, order: i,
      at: get('at') || s.place || CAT.storyPlace[s.id] || 'lt',
      threads: [s.id, ...(get('threads') || [])],
      year: get('y') || parseYear(t.year), yearLabel: t.year
    };
    let image = null, rest = imgs, cover = null;
    if (model === 'book' && imgs.length) { cover = imgs[0]; rest = imgs.slice(1); }
    else if (!model && imgs.length) { image = imgs[0]; rest = imgs.slice(1); }
    const form = model ? 'model' : image ? (get('doc') ? 'paper' : 'print') : 'card';
    const main = { ...base, id: `${s.id}-${i + 1}`, form, model, cover, subject: t.type, title: t.line, body: t.body, image, related: t.related, note: get('note') };
    items.push(main);
    rest.forEach((im, k) => items.push({
      ...base, id: `${s.id}-${i + 1}-${k + 2}`, form: 'print', subject: 'photo',
      title: im.caption, body: '', image: im, parent: main, order: i + (k + 1) / 10
    }));
  });
});
// catalog numbers run in date order
[...items].sort((a, b) => a.year - b.year || a.story.name.localeCompare(b.story.name) || a.order - b.order)
  .forEach((it, i) => { it.no = `LT-${pad(i + 1)}`; it.seq = i; });
const byId = Object.fromEntries(items.map(it => [it.id, it]));

// threads: the cross-cutting ones first, then one per story
const threads = [
  ...CAT.threads.map(t => ({ ...t, kind: 'thread' })),
  ...STORIES.map(s => ({ id: s.id, name: s.name, text: s.hook, kind: 'story', story: s }))
].map(t => ({
  ...t,
  items: items.filter(it => it.threads.includes(t.id)).sort(t.kind === 'story' ? (a, b) => a.order - b.order : (a, b) => a.year - b.year || a.seq - b.seq)
})).filter(t => t.items.length > 1);
const threadById = Object.fromEntries(threads.map(t => [t.id, t]));

/* =========================================================
   2. Renderer, scenes, lights
   ========================================================= */
const canvas = $('#room');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.autoClear = false;
const BG = 0x0a0a0a;
renderer.setClearColor(BG, 1);

const world = new THREE.Scene();
world.fog = new THREE.Fog(BG, 22, 95);
const cam = new THREE.PerspectiveCamera(40, 1, .1, 400);

const lit = scene => {
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(3, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, .7); rim.position.set(-6, 2, -5); scene.add(rim);
  return key;
};
const worldKey = lit(world);

// the inspect scene: drawn on top, with its own fixed camera
const iscene = new THREE.Scene();
const icam = new THREE.PerspectiveCamera(40, 1, .1, 200);
lit(iscene);
// a dimming layer drawn between the room and the inspected object, in a pass of its own
const vscene = new THREE.Scene();
const veil = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ color: BG, transparent: true, opacity: 0, depthWrite: false, depthTest: false }));
veil.position.z = -20; vscene.add(veil);

const maxAniso = renderer.capabilities.getMaxAnisotropy();

/* =========================================================
   3. Textures: black-and-white prints, typed cards, backs
   ========================================================= */
const thumb = src => src.replace(/^img\/(.+)\.\w+$/, 'img/thumbs/$1.jpg');
const loadImage = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

async function grayCanvas(src, max) {
  const img = await loadImage(src);
  const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    let g = .299 * p[i] + .587 * p[i + 1] + .114 * p[i + 2];
    g = clamp((g - 128) * 1.06 + 128, 0, 255);
    p[i] = p[i + 1] = p[i + 2] = g;
  }
  x.putImageData(d, 0, 0);
  return c;
}
function withBorder(src) {
  const b = Math.round(Math.max(src.width, src.height) * .045);
  const c = document.createElement('canvas'); c.width = src.width + b * 2; c.height = src.height + b * 2;
  const x = c.getContext('2d'); x.fillStyle = '#efeeea'; x.fillRect(0, 0, c.width, c.height);
  x.drawImage(src, b, b);
  return c;
}
const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; return t; };
const scrap = c => { if (c && c.width) c.width = c.height = 0; };                 // hand a canvas's memory back straight away
const drop = t => { if (t) { const c = t.image; t.dispose(); scrap(c); } };      // the same for a texture and the canvas behind it

function wrapText(x, text, maxW) {
  const words = String(text).split(/\s+/), lines = []; let line = '';
  words.forEach(w => { const test = line ? line + ' ' + w : w; if (x.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; });
  if (line) lines.push(line);
  return lines;
}
const SANS = '"Geist", "Helvetica Neue", Helvetica, Arial, sans-serif';
const MONO = '"Geist Mono", ui-monospace, Menlo, monospace';

// an index card for accounts that have no picture
function cardCanvas(it, k = 1) {
  const W = 880, H = 550, c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const x = c.getContext('2d'); x.scale(k, k);
  x.fillStyle = '#edebe6'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#111'; x.font = `400 19px ${MONO}`; x.textBaseline = 'top';
  x.fillText((SUBJECT[it.subject] || 'Account').toUpperCase(), 48, 44);
  const yr = String(it.yearLabel).toUpperCase(); x.fillText(yr, W - 48 - x.measureText(yr).width, 44);
  x.fillRect(48, 82, W - 96, 1.5);
  let size = 50, lines;
  do { x.font = `300 ${size}px ${SANS}`; lines = wrapText(x, it.title, W - 96); size -= 4; } while (lines.length * (size + 4) * 1.18 > 300 && size > 24);
  size += 4; x.font = `300 ${size}px ${SANS}`;
  lines.forEach((l, i) => x.fillText(l, 48, 124 + i * size * 1.18));
  x.font = `400 17px ${MONO}`; x.fillStyle = '#555';
  x.fillText(it.no, 48, H - 62);
  const st = it.story.name.toUpperCase(); x.fillText(st, W - 48 - x.measureText(st).width, H - 62);
  return c;
}
// the back of any flat object: what an archivist would pencil on it
function backCanvas(it, aspect) {
  const W = 800, H = Math.round(W / aspect), c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#e4e2dc'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#222'; x.textBaseline = 'top';
  const m = 52; let y = m;
  x.font = `400 18px ${MONO}`; x.fillText('LITTLE TOKYO ARCHIVE', m, y);
  x.fillText(it.no, W - m - x.measureText(it.no).width, y); y += 34;
  x.fillRect(m, y, W - m * 2, 1.2); y += 26;
  x.font = `300 30px ${SANS}`;
  wrapText(x, it.title, W - m * 2).slice(0, 5).forEach(l => { x.fillText(l, m, y); y += 38; });
  y += 12; x.font = `400 17px ${MONO}`; x.fillStyle = '#555';
  [String(it.yearLabel).toUpperCase(), placeOf(it).name.toUpperCase(), it.story.name.toUpperCase()].forEach(l => { if (y < H - m) { x.fillText(l, m, y); y += 26; } });
  return c;
}
const placeOf = it => CAT.places[it.at] || CAT.places.lt;

/* =========================================================
   4. Build every object
   ========================================================= */
const group = new THREE.Group(); world.add(group);
const paperEdge = new THREE.MeshStandardMaterial({ color: 0xdedcd6, roughness: 1 });
const flatGeo = new THREE.BoxGeometry(1, 1, .025);
const H_PRINT = 2.3, W_MAX = 3.3;

function sizeFlat(it, aspect) {
  let h = H_PRINT, w = h * aspect;
  if (w > W_MAX) { w = W_MAX; h = w / aspect; }
  it.w = w; it.h = h; it.aspect = aspect;
  it.mesh.scale.set(w, h, 1);
}

items.forEach((it, i) => {
  it.pivot = new THREE.Group(); it.obj = new THREE.Group(); it.spinner = new THREE.Group();
  it.pivot.add(it.obj); it.obj.add(it.spinner);
  it.pivot.userData.item = it; it.obj.userData.item = it;
  it.cur = { s: 0 };
  it.phase = hash(i + 5) * 6.28;

  if (it.form === 'model') {
    const m = buildModel(it.model);
    it.spinner.add(m); it.w = it.h = 2.4; it.modelRoot = m;
    if (it.cover && m.userData.setCover) grayCanvas(thumb(it.cover.src), 720).then(c => m.userData.setCover(tex(c))).catch(() => {});
  } else {
    const front = new THREE.MeshStandardMaterial({ color: 0xcfcdc8, roughness: .92 });
    const back = new THREE.MeshStandardMaterial({ color: 0xe4e2dc, roughness: 1 });
    it.front = front; it.back = back;
    it.mesh = new THREE.Mesh(flatGeo, [paperEdge, paperEdge, paperEdge, paperEdge, front, back]);
    it.spinner.add(it.mesh);
    sizeFlat(it, it.form === 'card' ? 1.6 : 1.35);
  }
  group.add(it.pivot);
});

// fill in textures after fonts are ready, a few at a time so the room appears quickly
async function paint() {
  try { await Promise.all([document.fonts.load(`300 40px "Geist"`), document.fonts.load(`400 18px "Geist Mono"`)]); } catch (e) {}
  const flats = items.filter(it => it.form !== 'model');
  flats.filter(it => it.form === 'card').forEach(it => {
    it.roomTex = tex(cardCanvas(it, ROOM_CARD));
    if (!it.sharpTex) { it.front.map = it.roomTex; it.front.color.set(0xffffff); it.front.needsUpdate = true; }
  });
  const queue = flats.filter(it => it.form !== 'card');
  const worker = async () => {
    while (queue.length) {
      const it = queue.shift();
      try {
        const g = await grayCanvas(thumb(it.image.src), ROOM_PHOTO);
        const c = it.form === 'print' ? withBorder(g) : g; if (c !== g) scrap(g);
        sizeFlat(it, c.width / c.height);
        it.roomTex = tex(c);
        if (!it.sharpTex) { it.front.map = it.roomTex; it.front.color.set(0xffffff); it.front.needsUpdate = true; }
        if (mode === 'place' || mode === 'time') relayout();
      } catch (e) { /* leave the blank sheet */ }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
}

/* =========================================================
   5. Arrangements
   ========================================================= */
let mode = 'drift', filter = 'all', thread = threads[0];
// the filter narrows the Index list only; the room always holds everything
const matches = it => filter === 'all'
  || (filter === 'artifacts' && (it.form === 'model' || it.form === 'paper'))
  || (filter === 'photographs' && it.form === 'print')
  || (filter === 'accounts' && it.form === 'card');

const labels = [];           // {el, pos:Vector3}
const labelLayer = $('#labels');
function setLabels(list) {
  labelLayer.innerHTML = ''; labels.length = 0;
  list.forEach(l => {
    const el = document.createElement('div');
    el.className = 'tag' + (l.cls ? ' ' + l.cls : '');
    el.innerHTML = l.html;
    labelLayer.appendChild(el);
    labels.push({ el, pos: l.pos, dim: l.dim, w: l.dim ? el.offsetWidth : 0 });
  });
}

const guide = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .22 }));
world.add(guide);
const threadLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .4 }));
threadLine.frustumCulled = false; world.add(threadLine);
const setGuide = pts => { guide.geometry.dispose(); guide.geometry = new THREE.BufferGeometry().setFromPoints(pts); };

const bounds = { x0: 0, x1: 0, z0: 0, z1: 0 };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function relayout() {
  const shown = items;
  items.forEach(it => { it.t = null; });
  const tags = []; const lines = [];

  if (mode === 'drift' || mode === 'index') {
    const k = cloudScale();     // the cloud grows with the collection
    shown.forEach(it => {
      const i = it.seq, a = i * 2.399963, r = (7 + hash(i) * 15) * k;
      it.t = { p: V(Math.cos(a) * r, (hash(i + 99) - .5) * 15 * k, Math.sin(a) * r), s: 1 };
    });
    if (mode === 'drift') tags.push(...placeTags());    // the places on the map below
  }

  if (mode === 'time') {
    const sorted = [...shown].sort((a, b) => a.year - b.year || a.seq - b.seq);
    let x = -99, lastYear = null, n = 0;
    sorted.forEach(it => {
      if (it.year !== lastYear || n >= 3) {
        const want = (it.year - 1903) * .5;
        x = Math.max(want, x + 3.5);
        if (it.year !== lastYear) tags.push({ html: String(it.year), pos: V(x, -.5, 0), cls: 'year' });
        lastYear = it.year; n = 0;
      }
      it.t = { p: V(x, 1.5 + n * 2.9, 0), s: 1 }; n++;
    });
    bounds.x0 = 0; bounds.x1 = Math.max(0, x);
    lines.push(V(-4, 0, 0), V(x + 4, 0, 0));
  }

  if (mode === 'place') {
    const cell = 1.8, S = .5, gap = 2.6;
    const by = {};
    shown.forEach(it => { (by[it.at] = by[it.at] || []).push(it); });
    const ids = Object.keys(by).filter(id => CAT.places[id]);
    const lane = l => ids.filter(id => CAT.places[id].lane === l).sort((a, b) => CAT.places[a].order - CAT.places[b].order);
    let maxX = 0, minZ = 0, maxZ = 0;
    // pile: a small grid of objects laid on the table
    const pile = (id, x, z0, dir) => {
      const list = by[id].sort((a, b) => a.year - b.year || a.seq - b.seq);
      const cols = Math.min(6, Math.max(1, Math.ceil(Math.sqrt(list.length * 1.5))));
      list.forEach((it, k) => {
        const c = k % cols, r = Math.floor(k / cols);
        const z = z0 + dir * (r * cell + cell / 2);
        it.t = { p: V(x + c * cell + cell / 2, .05, z), s: S, flat: true };
        minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
      });
      const w = Math.max(cols * cell, 5.6);      // leave room for the label under small piles
      const p = CAT.places[id];
      tags.push({ html: `<b>${esc(p.name)}</b><span>${esc(p.sub)}</span>`, pos: V(x + w / 2, 0, z0 - dir * .75), cls: 'place' });
      maxX = Math.max(maxX, x + w);
      return w;
    };
    // First Street: both sides share one address ordering
    const street = [...lane('s'), ...lane('n')].sort((a, b) => CAT.places[a].order - CAT.places[b].order);
    const cursor = { s: 0, n: 0 }; let lastStart = -9;
    street.forEach(id => {
      const l = CAT.places[id].lane;
      const x = Math.max(cursor[l], lastStart + 2.2);
      const w = pile(id, x, l === 's' ? 2.4 : -2.4, l === 's' ? 1 : -1);
      cursor[l] = x + w + gap; lastStart = x;
    });
    const streetEnd = Math.max(cursor.s, cursor.n);
    lines.push(V(-5, 0, 1.1), V(streetEnd + 2, 0, 1.1), V(-5, 0, -1.1), V(streetEnd + 2, 0, -1.1));
    tags.push({ html: 'East First Street', pos: V(-5.5, 0, 0), cls: 'lane' });
    // the rest of the neighborhood sits in front of the street; places beyond it sit behind
    const side = (l, title, z, dir) => {
      const list = lane(l); if (!list.length) return;
      let x = 0;
      list.forEach(id => { x += pile(id, x, z, dir) + gap; });
      lines.push(V(-5, 0, z - dir * 1.4), V(x, 0, z - dir * 1.4));
      tags.push({ html: title, pos: V(-5.5, 0, z - dir * 1.4), cls: 'lane' });
    };
    side('lt', 'Elsewhere in Little Tokyo', maxZ + 5.5, 1);
    side('far', 'Beyond Little Tokyo', minZ - 5.5, -1);
    bounds.x0 = 0; bounds.x1 = maxX; bounds.z0 = minZ; bounds.z1 = maxZ;
  }

  if (mode === 'thread') {
    const list = thread.items;
    list.forEach((it, k) => {
      it.t = { p: V(k * 3.9, 2.7 + (k % 2 ? .45 : -.45), 0), s: 1 };
      tags.push({ html: esc(String(it.yearLabel)), pos: V(k * 3.9, .2, 0), cls: 'year' });
    });
    bounds.x0 = 0; bounds.x1 = Math.max(0, (list.length - 1) * 3.9);
    threadLine.geometry.dispose();
    threadLine.geometry = new THREE.BufferGeometry().setFromPoints(list.map(it => V(it.t.p.x, it.t.p.y, -.3)));
  }
  threadLine.visible = mode === 'thread';
  guide.visible = lines.length > 0; if (lines.length) setGuide(lines);
  setLabels(tags);
}

/* =========================================================
   6. Camera rig
   ========================================================= */
const rig = { yaw: 0, pitch: .08, dist: 36, target: V(0, 0, 0) };
const goal = { yaw: 0, pitch: .08, dist: 36, target: V(0, 0, 0) };
const cloudScale = () => Math.max(1, Math.sqrt(items.length / 80));
const PRESET = {
  drift:  () => ({ pitch: .28, dist: (narrow() ? 46 : 34) * cloudScale(), target: V(0, 0, 0) }),
  index:  () => ({ pitch: .28, dist: 40 * cloudScale(), target: V(0, 0, 0) }),
  time:   () => ({ yaw: 0, pitch: .03, dist: narrow() ? 24 : 17, target: V(6, 4.3, 0) }),
  place:  () => ({ yaw: 0, pitch: .95, dist: narrow() ? 46 : 36, target: V(10, 0, -5) }),
  thread: () => ({ yaw: 0, pitch: .02, dist: narrow() ? 20 : 14, target: V(narrow() ? 0 : 3, 2.6, 0) })
};
function applyRig(snap) {
  if (snap) { rig.yaw = goal.yaw; rig.pitch = goal.pitch; rig.dist = goal.dist; rig.target.copy(goal.target); }
  const cp = Math.cos(rig.pitch);
  cam.position.set(rig.target.x + Math.sin(rig.yaw) * cp * rig.dist, rig.target.y + Math.sin(rig.pitch) * rig.dist, rig.target.z + Math.cos(rig.yaw) * cp * rig.dist);
  cam.lookAt(rig.target);
}

/* =========================================================
   6b. The home room: First Street underfoot, and a line through each story
   ========================================================= */
// The floor is the real street plan: streets and building outlines from OpenStreetMap (map.js),
// six metres to one unit, with each archive place where it actually stands.
const MAP = window.LT_MAP || { streets: [], buildings: [], labels: [], places: {} };
const FLOOR_Y = -(7.5 * cloudScale() + 2.5);
const floor = new THREE.Group(); floor.position.y = FLOOR_Y; world.add(floor);
const floorMats = [];                                   // [material, full opacity]
const fade = (m, o) => { floorMats.push([m, o]); return m; };
{
  const P = q => V(q[0], 0, q[1]);
  const road = [], path = [], built = [], named = [];
  MAP.streets.forEach(({ w, p }) => {
    if (!w) { for (let i = 1; i < p.length; i++) path.push(P(p[i - 1]), P(p[i])); return; }       // a walkway: one line
    // a street: its two edges, each point pushed sideways by half the width
    const n = p.map((q, i) => {
      const a = p[Math.max(0, i - 1)], c = p[Math.min(p.length - 1, i + 1)], dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz) || 1;
      return [-dz / l, dx / l];
    });
    [-w, w].forEach(sd => { for (let i = 1; i < p.length; i++) road.push(V(p[i - 1][0] + n[i - 1][0] * sd, 0, p[i - 1][1] + n[i - 1][1] * sd), V(p[i][0] + n[i][0] * sd, 0, p[i][1] + n[i][1] * sd)); });
  });
  const marked = new Set(Object.values(MAP.places).map(pl => pl.b).filter(k => k !== undefined));
  MAP.buildings.forEach((p, k) => { const to = marked.has(k) ? named : built; for (let i = 1; i < p.length; i++) to.push(P(p[i - 1]), P(p[i])); });
  [...Object.values(MAP.places).map(pl => pl.p), ...(MAP.marks || [])].forEach(([x, z]) => {         // a small diamond on the spot
    const r = .55, c = [[x - r, z], [x, z - r], [x + r, z], [x, z + r]];
    c.forEach((q, i) => named.push(P(q), P(c[(i + 1) % 4])));
  });
  [[road, .34], [path, .2], [built, .13], [named, .8]].forEach(([pts, o]) => {
    const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),
      fade(new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }), o));
    l.frustumCulled = false; floor.add(l);
  });
  // street names, lettered along the roadway
  const CELL = 54, PX = 64, H = 88, lettering = {};
  const letter = t => {
    if (lettering[t]) return lettering[t];
    const c = document.createElement('canvas'); c.width = t.length * CELL + 20; c.height = H;
    const map = tex(c), draw = () => {
      const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height);
      x.fillStyle = '#fff'; x.font = `400 ${PX}px ${MONO}`; x.textBaseline = 'middle'; x.textAlign = 'center';
      [...t.toUpperCase()].forEach((ch, i) => x.fillText(ch, 10 + CELL * (i + .5), H / 2 + 3));
      map.needsUpdate = true;
    };
    draw(); document.fonts.load(`400 ${PX}px ${MONO}`).then(draw).catch(() => {});
    return (lettering[t] = { aspect: c.width / H, mat: fade(new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, depthWrite: false }), .5) });
  };
  MAP.labels.forEach(({ t, p, a, l }) => {
    const L = letter(t), w = Math.min(L.aspect * 1.9, l * .8);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / L.aspect), L.mat); m.rotation.x = -Math.PI / 2;
    const hold = new THREE.Group(); hold.position.set(p[0], 0, p[1]); hold.rotation.y = -a; hold.add(m); floor.add(hold);
  });
}
const placeTags = () => Object.entries(MAP.places).filter(([id]) => CAT.places[id]).map(([id, { p }]) => {
  const pl = CAT.places[id];
  return { html: esc(pl.name) + (id.startsWith('first-') ? `<i>${esc(pl.sub.split(' ')[0])}</i>` : ''), cls: 'lot', dim: true, pos: V(p[0], FLOOR_Y, p[1]) };
});

// cherry petals falling through the room: the one touch of colour, kept faint
const PETALS = 240, petalBox = { r: 46, top: 17, bottom: FLOOR_Y };
const petalShape = new THREE.Shape();
petalShape.moveTo(0, -.5); petalShape.bezierCurveTo(.5, -.36, .6, .26, .17, .5); petalShape.lineTo(0, .37); petalShape.lineTo(-.17, .5);
petalShape.bezierCurveTo(-.6, .26, -.5, -.36, 0, -.5);
const petalMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
const petals = new THREE.InstancedMesh(new THREE.ShapeGeometry(petalShape, 5), petalMat, PETALS);
petals.frustumCulled = false; world.add(petals);
const petalData = Array.from({ length: PETALS }, (_, i) => {
  const a = hash(i + 500) * Math.PI * 2, r = Math.sqrt(hash(i + 700)) * petalBox.r;
  petals.setColorAt(i, new THREE.Color().setHSL(.95, .75, .78 + hash(i + 900) * .1));      // pale pinks
  return { x: Math.cos(a) * r, z: Math.sin(a) * r, y: petalBox.bottom + hash(i + 1100) * (petalBox.top - petalBox.bottom),
    fall: .45 + hash(i + 1300) * .7, sway: .6 + hash(i + 1500) * 1.4, f: .25 + hash(i + 1700) * .4, ph: hash(i + 1900) * 6.28,
    size: .3 + hash(i + 2100) * .34, spin: .4 + hash(i + 2300) * 1.1 };
});
const petalAt = new THREE.Object3D();
function drawPetals(dt, vis) {
  petals.visible = vis > .01; petalMat.opacity = .72 * vis;
  if (!petals.visible) return;
  petalData.forEach((q, i) => {
    if (!reduced) { q.y -= q.fall * dt; if (q.y < petalBox.bottom) q.y += petalBox.top - petalBox.bottom; }
    const t = reduced ? 0 : T;
    petalAt.position.set(q.x + Math.sin(t * q.f + q.ph) * q.sway, q.y, q.z + Math.cos(t * q.f * .8 + q.ph) * q.sway);
    petalAt.rotation.set(q.ph + t * q.spin, q.ph * 2 + t * q.spin * .6, Math.sin(t * q.f * 2 + q.ph) * .9);
    petalAt.scale.setScalar(q.size);
    petalAt.updateMatrix(); petals.setMatrixAt(i, petalAt.matrix);
  });
  petals.instanceMatrix.needsUpdate = true;
}

// one faint line through each story's objects, in order; the story under the pointer lights up
const storyThreads = threads.filter(t => t.kind === 'story');
const lineMat = () => new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
const web = new THREE.LineSegments(new THREE.BufferGeometry(), lineMat());
web.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(storyThreads.reduce((n, t) => n + t.items.length - 1, 0) * 6), 3));
const hot = new THREE.Line(new THREE.BufferGeometry(), lineMat());
hot.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(Math.max(2, ...storyThreads.map(t => t.items.length)) * 3), 3));
web.frustumCulled = hot.frustumCulled = false; world.add(web, hot);
const home = { floor: 0, web: 0, hot: 0, story: null };
function drawHome(ease, dt) {
  const drift = mode === 'drift';
  home.floor += ((drift || mode === 'index' ? 1 : 0) - home.floor) * ease;
  floor.visible = home.floor > .01;
  floorMats.forEach(([m, o]) => { m.opacity = o * home.floor; });
  drawPetals(dt, home.floor);

  home.web += ((drift ? 1 : 0) - home.web) * ease;
  web.visible = home.web > .01; web.material.opacity = .06 * home.web;
  if (web.visible) {
    const a = web.geometry.attributes.position.array; let k = 0;
    storyThreads.forEach(t => { for (let i = 1; i < t.items.length; i++) {
      const p = t.items[i - 1].pivot.position, q = t.items[i].pivot.position;
      a[k++] = p.x; a[k++] = p.y; a[k++] = p.z; a[k++] = q.x; a[k++] = q.y; a[k++] = q.z;
    } });
    web.geometry.attributes.position.needsUpdate = true;
  }
  const want = drift && hovered && !sel ? threadById[hovered.story.id] : null;
  if (want && want.kind === 'story') home.story = want;
  home.hot += ((want ? 1 : 0) - home.hot) * ease * 1.6;
  hot.visible = !!home.story && home.hot > .01; hot.material.opacity = .8 * home.hot;
  if (hot.visible) {
    const a = hot.geometry.attributes.position.array;
    home.story.items.forEach((it, i) => { const p = it.pivot.position; a[i * 3] = p.x; a[i * 3 + 1] = p.y; a[i * 3 + 2] = p.z; });
    hot.geometry.setDrawRange(0, home.story.items.length);
    hot.geometry.attributes.position.needsUpdate = true;
  }
}

function setMode(m, opts = {}) {
  if (sel) closeItem();
  mode = m;
  if (opts.thread) thread = opts.thread;
  const p = PRESET[m]();
  if (p.yaw !== undefined) { goal.yaw = p.yaw; rig.yaw = ((rig.yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; }
  goal.pitch = p.pitch; goal.dist = p.dist; goal.target.copy(p.target);
  const far = m === 'place', cs = m === 'drift' || m === 'index' ? cloudScale() : 1;
  world.fog.near = far ? 60 : 22 * cs; world.fog.far = far ? 220 : 95 * cs;   // the map is seen from farther away
  relayout();
  if (m === 'place') {      // frame the whole table
    const depth = bounds.z1 - bounds.z0;
    goal.target.set(Math.min(bounds.x1 / 2, 16), 0, (bounds.z0 + bounds.z1) / 2 + depth * .06);
    goal.dist = clamp(depth * (narrow() ? 1.9 : 1.25) + 8, 30, 78);
  }
  document.body.dataset.mode = m;
  document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m));
  $('#hint').textContent = HINTS[m];
  renderThreads();
  $('#index').classList.toggle('open', m === 'index');
  if (m === 'index') { renderIndex(); setTimeout(() => $('#q').focus(), 50); }
}
const HINTS = {
  drift: 'Drag to look around · Scroll to move in · Click an object',
  time: 'Drag or scroll to travel through the years · Click an object',
  place: 'Drag to move across the map · Pinch or Ctrl-scroll to zoom',
  thread: 'Drag or scroll along the thread · Click an object',
  index: 'Type to search · Click a row to open it'
};

/* =========================================================
   7. Pointer: look around, hover, click
   ========================================================= */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const label = $('#label');
let hovered = null, drag = null, lastMove = 0, userActive = 0;

const itemOf = o => { while (o) { if (o.userData && o.userData.item) return o.userData.item; o = o.parent; } return null; };
function pick(e, scene, camera) {
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const roots = scene === world ? items.filter(it => it.pivot.visible && it.obj.parent === it.pivot).map(it => it.pivot) : (sel ? [sel.obj] : []);
  const hit = ray.intersectObjects(roots, true)[0];
  return hit ? itemOf(hit.object) : null;
}
function setHover(it, e) {
  hovered = it;
  canvas.style.cursor = it ? 'pointer' : (drag ? 'grabbing' : 'grab');
  if (!it) return label.classList.remove('on');
  label.querySelector('b').textContent = it.title.length > 64 ? it.title.slice(0, 62) + '…' : it.title;
  label.querySelector('span').textContent = `${KIND[it.form]} · ${it.yearLabel} · ${it.story.name}`;
  label.classList.add('on');
  moveLabel(e);
}
function moveLabel(e) {
  const flip = e.clientX > innerWidth - 300;
  label.style.transform = `translate(${flip ? e.clientX - 16 - label.offsetWidth : e.clientX + 18}px, ${e.clientY + 16}px)`;
}

// two fingers: pinch to move in and out
const fingers = new Map(); let pinch = 0;
const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size === 2) { pinch = spread(); if (drag) drag.moved = 99; return; }
  drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: 0, onSel: sel ? pick(e, iscene, icam) === sel : false };
  userActive = performance.now();
});
canvas.addEventListener('pointermove', e => {
  if (fingers.has(e.pointerId)) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size >= 2) {
    const d = spread(), r = pinch > 0 && d > 0 ? d / pinch : 1; pinch = d; userActive = performance.now();
    if (tale && (tale.looking || (tale.beat && tale.beat.close))) return;
    if (sel) sel.spin.zoom = clamp(sel.spin.zoom * r, .55, 2.2); else goal.dist = clamp(goal.dist / r, 5, 80);
    return;
  }
  if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    userActive = performance.now();
    if (tale && tale.looking) { goal.yaw += dx * .005; goal.pitch = clamp(goal.pitch - dy * .004, -.45, .7); return; }   // through the glass, everything is reversed
    if (tale && tale.beat && tale.beat.act === 'open' && sel) {       // dragging takes the model apart
      const rate = (sel.modelRoot && sel.modelRoot.userData.dragRate) || 1;
      tale.exGoal = clamp(tale.exGoal + (Math.abs(dx) + Math.abs(dy)) * .0045 * rate, 0, 1);
      if (tale.exGoal >= 1) taleHint('');
      return;
    }
    if (tale && tale.beat && tale.beat.close) return;                  // a close-up holds still
    if (sel) { sel.spin.ry += dx * .009; sel.spin.rx = clamp(sel.spin.rx + dy * .007, -1.3, 1.3); sel.spin.touched = performance.now(); return; }
    const k = 2 * rig.dist * Math.tan(cam.fov * Math.PI / 360) / innerHeight;
    if (mode === 'drift' || mode === 'index') { goal.yaw -= dx * .005; goal.pitch = clamp(goal.pitch + dy * .004, -.45, .7); }
    else if (mode === 'place') { goal.target.x = clamp(goal.target.x - dx * k, bounds.x0 - 4, bounds.x1 + 4); goal.target.z = clamp(goal.target.z - dy * k / Math.sin(rig.pitch), bounds.z0 - 4, bounds.z1); }
    else goal.target.x = clamp(goal.target.x - dx * k, bounds.x0 - 3, bounds.x1 + 3);
    if (hovered) setHover(null, e);
    return;
  }
  const now = performance.now(); if (now - lastMove < 40) { if (hovered) moveLabel(e); return; } lastMove = now;
  if (tale) { canvas.style.cursor = 'grab'; return; }
  if (sel) { canvas.style.cursor = pick(e, iscene, icam) ? 'grab' : 'default'; return; }
  const it = pick(e, world, cam);
  if (it !== hovered) setHover(it, e); else if (it) moveLabel(e);
});
canvas.addEventListener('pointercancel', e => { fingers.delete(e.pointerId); pinch = 0; drag = null; });
canvas.addEventListener('pointerup', e => {
  fingers.delete(e.pointerId); if (fingers.size < 2) pinch = 0;
  const d = drag; drag = null;
  if (!d || d.moved > 7) return;
  if (tale) { taleStep(1); return; }          // in a story, a click moves on
  if (sel) { if (!d.onSel && !narrow()) closeItem(); return; }
  const it = pick(e, world, cam);
  if (it) openItem(it);
});
canvas.addEventListener('pointerleave', () => setHover(null, {}));

canvas.addEventListener('wheel', e => {
  e.preventDefault(); userActive = performance.now();
  if (tale && (tale.looking || (tale.beat && tale.beat.close))) return;
  if (sel) { sel.spin.zoom = clamp(sel.spin.zoom * Math.exp(-e.deltaY * .0015), .55, 2.2); return; }
  const zoom = () => { goal.dist = clamp(goal.dist * Math.exp(e.deltaY * .0012), 5, 80); };
  if (mode === 'drift' || mode === 'index' || e.ctrlKey) return zoom();
  const k = 2 * rig.dist * Math.tan(cam.fov * Math.PI / 360) / innerHeight;
  if (mode === 'place') {
    goal.target.x = clamp(goal.target.x + e.deltaX * k, bounds.x0 - 4, bounds.x1 + 4);
    goal.target.z = clamp(goal.target.z + e.deltaY * k / Math.sin(rig.pitch), bounds.z0 - 4, bounds.z1);
  } else {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    goal.target.x = clamp(goal.target.x + d * k * 1.2, bounds.x0 - 3, bounds.x1 + 3);
  }
}, { passive: false });

/* =========================================================
   8. Inspect: bring one object forward
   ========================================================= */
let sel = null; const leaving = [];
const panel = $('#panel');
const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3(), camQ = new THREE.Quaternion();

// where an object's slot in the room appears, in camera space
function slotInCamera(it, outP, outQ, outS) {
  it.pivot.updateWorldMatrix(true, false);
  it.pivot.getWorldPosition(outP); cam.worldToLocal(outP);
  it.pivot.getWorldQuaternion(outQ); cam.getWorldQuaternion(camQ).invert(); outQ.premultiply(camQ);
  it.pivot.getWorldScale(outS);
}
function inspectPose(it) {
  const z = narrow() ? 10 : 7.4;
  const hh = z * Math.tan(icam.fov * Math.PI / 360), hw = hh * icam.aspect;
  if (tale && sideBySide.matches) {       // in a story, in a wide window, the object sits on the left with the words beside it
    const s = Math.min(2 * hw * .44 / it.w, 2 * hh * .62 / it.h) * (it.form === 'card' ? .8 : 1);   // a card is only words, so it can be smaller than a picture or a model
    return { p: V(-hw * .42, 0, -z), s };
  }
  if (tale) {       // otherwise it sits in the middle, above the words
    const s = Math.min(2 * hw * .6 / it.w, 2 * hh * (narrow() ? .36 : .46) / it.h);
    return { p: V(0, hh * (narrow() ? .3 : .2), -z), s };
  }
  const panelW = narrow() ? 0 : Math.min(460, innerWidth * .4);
  const freeW = (innerWidth - panelW) / innerWidth;           // share of the screen left for the object
  const cx = narrow() ? 0 : -(1 - freeW) * hw;
  const cy = narrow() ? hh * .42 : 0;
  const availW = 2 * hw * freeW * .66, availH = 2 * hh * (narrow() ? .38 : .56);
  const s = Math.min(availW / it.w, availH / it.h);
  return { p: V(cx, cy, -z), s };
}

function openItem(it) {
  if (sel === it) return;
  if (sel) closeItem(true);
  setHover(null, {});
  cam.updateMatrixWorld(true);
  slotInCamera(it, tmpV, tmpQ, tmpS);
  iscene.add(it.obj);
  it.obj.position.copy(tmpV); it.obj.quaternion.copy(tmpQ); it.obj.scale.copy(tmpS);
  it.spin = { rx: 0, ry: 0, zoom: 1, touched: 0 };
  sel = it;
  const i = leaving.indexOf(it); if (i >= 0) leaving.splice(i, 1);
  if (!tale) {
    renderPanel(it);
    panel.classList.add('open'); document.body.classList.add('inspecting');
    history.replaceState(null, '', '#' + it.id);
  }
  dress(it);
}
// An opened object gets its full-size picture and its back. Only the last few opened keep them; the rest go back
// to their room picture, so memory stays level however many objects are looked at.
const dressed = [];
function dress(it) {
  if (it.form === 'model') return;
  const k = dressed.indexOf(it); if (k >= 0) dressed.splice(k, 1);
  dressed.push(it);
  while (dressed.length > KEEP_SHARP) undress(dressed.shift());
  if (!it.back.map) { it.back.map = tex(backCanvas(it, it.aspect)); it.back.color.set(0xffffff); it.back.needsUpdate = true; }
  if (it.sharp) return;
  it.sharp = true;
  const wear = c => { it.sharpTex = tex(c); it.front.map = it.sharpTex; it.front.color.set(0xffffff); it.front.needsUpdate = true; };
  if (it.image) grayCanvas(it.image.src, SHARP_PHOTO).then(g => {
    const c = it.form === 'print' ? withBorder(g) : g; if (c !== g) scrap(g);
    if (it.sharp && !it.sharpTex) wear(c); else scrap(c);          // put away again before the picture arrived
  }).catch(() => {});
  else if (ROOM_CARD < 1) wear(cardCanvas(it));
}
function undress(it) {
  it.sharp = false;
  if (it.sharpTex) {
    it.front.map = it.roomTex || null; if (!it.roomTex) it.front.color.set(0xcfcdc8);
    it.front.needsUpdate = true; drop(it.sharpTex); it.sharpTex = null;
  }
  if (it.back.map) { const b = it.back.map; it.back.map = null; it.back.color.set(0xe4e2dc); it.back.needsUpdate = true; drop(b); }
}
function closeItem(quiet) {
  if (!sel) return;
  const it = sel; sel = null;
  it.leftAt = performance.now(); leaving.push(it);
  if (!quiet) { panel.classList.remove('open'); document.body.classList.remove('inspecting'); history.replaceState(null, '', location.pathname + location.search); }
}
function settle(it) {            // put an object back in its slot
  it.pivot.add(it.obj);
  it.obj.position.set(0, 0, 0); it.obj.quaternion.identity(); it.obj.scale.set(1, 1, 1);
}

function contextList(it) {
  if (mode === 'thread' && thread.items.includes(it)) return thread.items;
  return threadById[it.story.id] ? threadById[it.story.id].items : [it];
}
function step(dir) {
  if (!sel) return;
  const list = contextList(sel), i = list.indexOf(sel);
  const next = list[(i + dir + list.length) % list.length];
  if (next && next !== sel) openItem(next);
}

// "Hide info" leaves the object alone on screen; the choice holds from one object to the next until it is switched back
let bare = false;
function setBare(on) {
  bare = on;
  document.body.classList.toggle('bare', bare);
  const b = $('#toggleInfo'); if (b) { b.textContent = bare ? 'Show info' : 'Hide info'; b.setAttribute('aria-pressed', bare); }
}
$('#closeItem').onclick = () => closeItem();
$('#toggleInfo').onclick = () => setBare(!bare);
function renderPanel(it) {
  const p = placeOf(it), s = it.story;
  const list = contextList(it), i = list.indexOf(it);
  const ctxName = mode === 'thread' && thread.items.includes(it) ? thread.name : s.name;
  const chips = it.threads.map(id => threadById[id]).filter(Boolean)
    .map(t => `<button class="chip" data-thread="${t.id}">${esc(t.name)}</button>`).join('');
  const rel = it.related && STORIES.find(x => x.name === it.related);
  panel.innerHTML = `
    <div class="scroll">
      <div class="meta"><span>${it.no}</span><span>${KIND[it.form]}</span></div>
      <h2>${esc(it.title)}</h2>
      ${taleFor(s) ? `<button class="begin" id="begin">${taleFor(s).staged ? 'Begin the story' : 'Walk through'}: ${esc(taleFor(s).title)} →</button>` : ''}
      <dl>
        <div><dt>Date</dt><dd>${esc(String(it.yearLabel))}</dd></div>
        <div><dt>Place</dt><dd>${esc(p.name)}<br><em>${esc(p.sub)}</em></dd></div>
        <div><dt>From</dt><dd>${esc(s.name)}</dd></div>
      </dl>
      ${it.body ? `<p class="body">${esc(it.body)}</p>` : ''}
      ${it.parent ? `<p class="body">Part of: <a href="#${it.parent.id}" data-open="${it.parent.id}">${esc(it.parent.title)}</a></p>` : ''}
      ${it.form === 'model' ? `<p class="note">${esc(it.note || 'This is a 3D model made for the archive from written descriptions. It is an interpretation, not a scan of the original.')}</p>` : ''}
      ${it.form !== 'model' ? `<p class="note">Drag the object to turn it over.</p>` : `<p class="note">Drag to turn it. Scroll to come closer.</p>`}
      ${rel ? `<p class="body">See also: <button class="link" data-thread="${rel.id}">${esc(rel.name)} →</button></p>` : ''}
      <h4>Threads</h4><div class="chips">${chips}</div>
      <h4>Sources</h4>
      <div class="src">${s.sources.map(x => `<a href="${x.url}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join('')}
        ${s.credit ? `<span>Images: ${esc(s.credit)}</span>` : ''}</div>
    </div>
    <div class="nav">
      <button id="prev" aria-label="Previous">←</button>
      <span>${esc(ctxName)} · ${pad(i + 1, 2)} / ${pad(list.length, 2)}</span>
      <button id="next" aria-label="Next">→</button>
    </div>`;
  if ($('#begin')) $('#begin').onclick = () => beginTale(s);
  $('#prev').onclick = () => step(-1);
  $('#next').onclick = () => step(1);
  panel.querySelectorAll('[data-thread]').forEach(b => b.onclick = () => setMode('thread', { thread: threadById[b.dataset.thread] }));
  panel.querySelectorAll('[data-open]').forEach(a => a.onclick = e => { e.preventDefault(); openItem(byId[a.dataset.open]); });
}

/* =========================================================
   9. Chrome: modes, filters, threads list, index
   ========================================================= */
$('#count').textContent = `${items.length} objects · ${STORIES.length} stories`;
$('#modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f;
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderIndex();
});

function renderThreads() {
  const el = $('#threads');
  if (mode !== 'thread') { el.classList.remove('open'); return; }
  el.classList.add('open');
  const row = t => `<button data-t="${t.id}" aria-pressed="${t === thread}">${esc(t.name)}<i>${pad(t.items.length, 2)}</i></button>`;
  el.innerHTML = `
    <h4>Threads</h4>${threads.filter(t => t.kind === 'thread').map(row).join('')}
    <h4>Stories</h4>${threads.filter(t => t.kind === 'story').map(row).join('')}`;
  $('#threadText').innerHTML = `<b>${esc(thread.name)}</b>${esc(thread.text)}`
    + (thread.story && taleFor(thread.story) ? `<button class="begin" id="beginThread" style="margin:14px 0 0;display:block">${taleFor(thread.story).staged ? `Begin the story: ${esc(taleFor(thread.story).title)}` : 'Walk through'} →</button>` : '');
  if ($('#beginThread')) $('#beginThread').onclick = () => beginTale(thread.story);
  el.onclick = e => { const b = e.target.closest('button'); if (b) setMode('thread', { thread: threadById[b.dataset.t] }); };
}

function renderIndex() {
  const q = $('#q').value.trim().toLowerCase();
  const rows = items.filter(matches).filter(it => !q || `${it.title} ${it.body} ${it.story.name} ${it.yearLabel} ${placeOf(it).name} ${KIND[it.form]}`.toLowerCase().includes(q))
    .sort((a, b) => a.seq - b.seq);
  $('#rows').innerHTML = rows.map(it => `
    <button class="row" data-id="${it.id}">
      <span>${it.no}</span><span class="t">${esc(it.title)}</span><span>${KIND[it.form]}</span><span>${esc(String(it.yearLabel))}</span><span>${esc(it.story.name)}</span>
    </button>`).join('') || '<p class="none">Nothing matches.</p>';
  $('#indexCount').textContent = `${rows.length} of ${items.length}`;
}
$('#q').addEventListener('input', renderIndex);
$('#rows').addEventListener('click', e => { const b = e.target.closest('.row'); if (b) { const it = byId[b.dataset.id]; setMode('drift'); requestAnimationFrame(() => openItem(it)); } });

document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Escape') setMode('drift'); return; }
  if (tale) {
    if (e.key === 'Escape') endTale();
    else if (['ArrowRight', 'ArrowDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); taleStep(1); }
    else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); taleStep(-1); }
    return;
  }
  if (sel) {
    if (e.key === 'Escape') closeItem();
    else if (e.key === 'i' || e.key === 'I') setBare(!bare);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    return;
  }
  if (e.key === 'Escape' && mode === 'index') setMode('drift');
  const k = { '1': 'drift', '2': 'time', '3': 'place', '4': 'thread', '5': 'index' }[e.key];
  if (k) setMode(k);
});

/* =========================================================
   9b. Story mode: walk through a story one beat at a time
   ========================================================= */
let tale = null;
const TALES = window.TALES || {};
const wait = ms => new Promise(r => setTimeout(r, ms));

// A staged story if one is written (tales.js); otherwise the story's objects in order.
function taleFor(story) {
  if (story._tale !== undefined) return story._tale;
  const staged = TALES[story.id];
  const list = (threadById[story.id] || { items: [] }).items;
  let t = null;
  if (staged) t = { title: staged.title, staged: true, beats: staged.beats.filter(b => byId[b.item]) };
  else if (list.length >= 3) t = { title: story.name, beats: list.map(it => ({ item: it.id, line: it.title, body: it.parent ? '' : it.body })) };
  return (story._tale = t);
}

const plain = t => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function taleHint(text) { $('#taleHint').textContent = text; }

function beginTale(story) {
  const t = taleFor(story); if (!t) return;
  tale = { story, def: t, i: -1, beat: null, ex: 0, exGoal: 0, stamps: 0, stampGoal: 0, looking: false, busy: false };
  panel.classList.remove('open');
  document.body.classList.remove('inspecting');
  document.body.classList.add('telling');
  $('#taleEnd').classList.remove('open');
  $('#taleName').textContent = t.title;
  $('#taleTicks').innerHTML = t.beats.map(() => '<i></i>').join('');
  history.replaceState(null, '', location.pathname + location.search);
  goBeat(0, true);
}

async function goBeat(i, first) {
  if (!tale || tale.busy) return;
  const beats = tale.def.beats;
  i = clamp(i, 0, beats.length);
  if (i === tale.i) return;
  tale.busy = true;
  const words = $('#tale .words');
  words.classList.add('out');
  if (tale.looking) await stopLooking();
  else if (!first) await wait(reduced ? 0 : 260);
  if (!tale) return;
  tale.i = i;

  if (i >= beats.length) {                      // the ending: what could be filmed
    tale.beat = null;
    if (sel) closeItem(true);
    showTaleEnd();
    tale.busy = false;
    return;
  }
  $('#taleEnd').classList.remove('open');
  const b = tale.beat = beats[i], it = byId[b.item], changed = it !== sel;
  if (changed) openItem(it);
  const pose = b.pose || (it.form === 'model' ? [-.4, .15] : [0, 0]);
  sel.spin.ry = pose[0]; sel.spin.rx = pose[1]; sel.spin.zoom = b.zoom || 1;
  sel.spin.touched = b.close ? performance.now() + 1e9 : 0;          // a close-up holds still
  if (b.act === 'apart') tale.exGoal = 1;                             // stays in pieces
  else if (b.act === 'close' && changed && tale.ex > .5) {            // arrives in pieces, then goes back together
    tale.exGoal = 1;
    setTimeout(() => { if (tale && tale.beat === b) tale.exGoal = 0; }, reduced ? 0 : 900);
  } else if (b.act !== 'open') tale.exGoal = 0;
  if (b.stamps !== undefined) tale.stampGoal = b.stamps;
  document.body.classList.toggle('closeup', !!(b.close || b.act === 'open' || b.act === 'apart'));

  // an index card already carries its title, so the words beside it open with the account instead of saying the title twice
  const echo = it.form === 'card' && !!b.body && plain(b.line).includes(plain(it.title));
  words.classList.toggle('lead', echo);
  $('#taleLine').textContent = b.line;
  $('#taleBody').textContent = b.body || '';
  taleHint(b.hint && !(b.act === 'open' && tale.exGoal >= 1) && !(b.act === 'stamp' && tale.stampGoal >= b.count) ? b.hint : '');
  $('#taleHint').classList.toggle('tap', b.act === 'stamp');
  [...$('#taleTicks').children].forEach((el, j) => { el.classList.toggle('now', j === i); el.classList.toggle('past', j < i); });
  $('#talePrev').disabled = i === 0;
  words.classList.remove('out');
  if (b.act === 'look') await startLooking();
  if (tale) tale.busy = false;
}

function taleStep(dir) {
  if (!tale || tale.busy) return;
  const b = tale.beat;
  if (dir > 0 && b && b.act === 'open' && tale.exGoal < 1) { tale.exGoal = 1; taleHint(''); return; }   // finish taking it apart first
  if (dir > 0 && b && b.act === 'stamp' && tale.stampGoal < b.count) {                                   // one stamp per click
    tale.stampGoal++;
    if (tale.stampGoal >= b.count) taleHint('');
    return;
  }
  goBeat(tale.i + dir);
}

// Looking through the camera: the screen goes dark, then the room appears upside down on the glass.
async function startLooking() {
  const it = sel;
  it.spin.ry = Math.PI; it.spin.rx = 0; it.spin.zoom = 3.4; it.spin.touched = performance.now() + 1e9;
  $('#shutter').classList.add('on');
  await wait(reduced ? 30 : 620);
  if (!tale || sel !== it) { $('#shutter').classList.remove('on'); return; }
  tale.looking = true;
  it.obj.visible = false;
  document.body.classList.add('glass');
  $('#shutter').classList.remove('on');
}
async function stopLooking() {
  $('#shutter').classList.add('on');
  await wait(reduced ? 30 : 520);
  document.body.classList.remove('glass');
  if (tale) tale.looking = false;
  if (sel) { sel.obj.visible = true; sel.spin.zoom = 1; sel.spin.touched = 0; }
  $('#shutter').classList.remove('on');
}

// put every model a story touched back the way it was
function resetTaleModels() {
  if (!tale) return;
  new Set(tale.def.beats.map(b => byId[b.item])).forEach(it => {
    const ud = it && it.modelRoot && it.modelRoot.userData;
    if (ud && ud.setExplode) ud.setExplode(0);
    if (ud && ud.setStamps) ud.setStamps(0);
  });
}

function showTaleEnd() {
  document.body.classList.remove('closeup');
  const s = tale.story, el = $('#taleEnd');
  el.innerHTML = `
    <div class="k">For filmmakers · ${esc(s.name)}</div>
    <h2>${s.threads.length} films waiting to be made.</h2>
    <ol>${s.threads.map(t => `<li><b>${esc(t.title)}</b><span>${esc(t.text)}</span></li>`).join('')}</ol>
    <div class="acts">
      <button id="endBack">Back to the room</button>
      <button id="endAgain">Tell it again</button>
      <button id="endThread">See every object in this story</button>
    </div>`;
  el.classList.add('open');
  $('#endBack').onclick = () => endTale();
  $('#endAgain').onclick = () => { el.classList.remove('open'); resetTaleModels(); tale.i = -1; tale.ex = tale.exGoal = tale.stamps = tale.stampGoal = 0; goBeat(0, true); };
  $('#endThread').onclick = () => { const t = threadById[s.id]; endTale(); if (t) setMode('thread', { thread: t }); };
}

function endTale() {
  if (!tale) return;
  if (tale.looking) { document.body.classList.remove('glass'); if (sel) sel.obj.visible = true; }
  $('#shutter').classList.remove('on');
  const it = sel;
  resetTaleModels();
  tale = null;
  if (it) closeItem();
  document.body.classList.remove('telling', 'closeup');
  $('#taleEnd').classList.remove('open');
}
$('#taleExit').onclick = () => endTale();
$('#taleNext').onclick = () => taleStep(1);
$('#talePrev').onclick = () => taleStep(-1);

/* =========================================================
   10. The loop
   ========================================================= */
const qFlat = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2);
const qId = new THREE.Quaternion();
const spinQ = new THREE.Quaternion(), eul = new THREE.Euler();
const proj = new THREE.Vector3();
let last = performance.now(), T = 0;

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  cam.aspect = icam.aspect = w / h;
  cam.fov = icam.fov = narrow() ? 52 : 40;
  cam.updateProjectionMatrix(); icam.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); const p = PRESET[mode](); goal.dist = p.dist; });

function frame(now) {
  const dt = clamp((now - last) / 1000, 0, .05); last = Math.max(last, now); T += dt;
  const ease = 1 - Math.pow(.0015, dt);          // frame-rate independent smoothing
  const idle = now - userActive > 2500;

  // camera
  const looking = tale && tale.looking;
  if ((mode === 'drift' || mode === 'index') && !drag && (!sel || looking) && !reduced) goal.yaw += dt * .03;
  rig.yaw += (goal.yaw - rig.yaw) * ease; rig.pitch += (goal.pitch - rig.pitch) * ease;
  rig.dist += (goal.dist - rig.dist) * ease; rig.target.lerp(goal.target, ease);
  applyRig();
  cam.updateMatrixWorld(true);
  worldKey.position.copy(cam.position).add(V(3, 6, 0));

  // objects in the room
  const floaty = mode === 'drift' || mode === 'index';
  items.forEach(it => {
    const t = it.t, pv = it.pivot;
    const ts = t ? t.s * (it === hovered ? 1.07 : 1) : 0;
    it.cur.s += (ts - it.cur.s) * ease;
    pv.visible = it.cur.s > .012;
    if (!pv.visible && !t) return;
    pv.scale.setScalar(Math.max(it.cur.s, .0001));
    if (t) {
      tmpV.copy(t.p);
      if (floaty && !reduced) tmpV.y += Math.sin(T * .35 + it.phase) * .35;
      pv.position.lerp(tmpV, ease);
    }
    if (it.form === 'model') {
      pv.quaternion.slerp(qId, ease);
      if (it !== sel && !reduced) it.spinner.rotation.y += dt * (floaty ? .28 : .16);
    } else if (t && t.flat) pv.quaternion.slerp(qFlat, ease);
    else {
      pv.quaternion.slerp(cam.quaternion, ease);
      if (!reduced) it.spinner.rotation.set(0, Math.sin(T * .3 + it.phase) * (floaty ? .22 : .08), Math.sin(T * .23 + it.phase) * .03);
    }
  });

  // the inspected object, and any on their way back
  icam.position.set(0, 0, 0); icam.quaternion.identity();
  if (sel) {
    const pose = inspectPose(sel), sp = sel.spin;
    const sway = !reduced && now - sp.touched > 1800 ? Math.sin(T * .5) * .16 : 0;
    eul.set(sp.rx, sp.ry + sway, 0, 'YXZ'); spinQ.setFromEuler(eul);
    const ud = sel.modelRoot ? sel.modelRoot.userData : null;
    if (tale && sel.form === 'model') {                                   // in a story a model faces front, so each beat's pose means the same thing every time
      const y = ((sel.spinner.rotation.y + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      sel.spinner.rotation.y = y - y * ease;
    }
    if (tale && ud && ud.setExplode) {                                    // a model being taken apart
      const cap = (ud.explodeSpeed || 9) * dt;
      tale.ex = clamp(tale.ex + clamp((tale.exGoal - tale.ex) * ease, -cap, cap), 0, 1);
      ud.setExplode(tale.ex);
    }
    if (tale && ud && ud.setStamps) {                                     // stamps being placed in the book
      tale.stamps += clamp(tale.stampGoal - tale.stamps, -dt * 2.6, dt * 2.6);
      ud.setStamps(tale.stamps);
    }
    if (tale && tale.beat && tale.beat.close && ud && ud.focus) {         // close-up: bring one point of the model to the middle
      ud.focus.getWorldPosition(tmpV).sub(sel.obj.position);
      pose.p.sub(tmpV);
    }
    sel.obj.position.lerp(pose.p, ease * 1.1);
    sel.obj.quaternion.slerp(spinQ, ease * 1.1);
    // beside the words, a close-up or a model in pieces is drawn smaller so it stays on its side; on a phone a model in pieces is drawn smaller so it stays on the screen
    const shut = tale && tale.beat && tale.beat.close;
    const spread = !tale ? 1 : sideBySide.matches ? (shut ? .88 : 1 - .28 * tale.ex) : narrow() ? (shut ? 1 : 1 - .36 * tale.ex) : 1;
    tmpS.setScalar(pose.s * sp.zoom * spread); sel.obj.scale.lerp(tmpS, ease * 1.1);
    if (sel.form !== 'model') sel.spinner.rotation.set(0, 0, 0);
  }
  for (let i = leaving.length - 1; i >= 0; i--) {
    const it = leaving[i];
    slotInCamera(it, tmpV, tmpQ, tmpS);
    it.obj.position.lerp(tmpV, ease * 1.3); it.obj.quaternion.slerp(tmpQ, ease * 1.3); it.obj.scale.lerp(tmpS, ease * 1.3);
    if (now - it.leftAt > 650 || it.obj.position.distanceTo(tmpV) < .05) { settle(it); leaving.splice(i, 1); }
  }
  drawHome(ease, dt);
  const veilGoal = tale ? (looking ? 0 : .95) : sel ? .88 : mode === 'index' ? .8 : 0;
  veil.material.opacity += (veilGoal - veil.material.opacity) * ease;

  // labels pinned to points in the room
  const w = innerWidth, h = innerHeight;
  // names on the floor give way to anything floating in front of them
  let fronts = null;
  if (!sel && labels.some(l => l.dim)) {
    const k = h / 2 / Math.tan(cam.fov * Math.PI / 360);
    fronts = [];
    items.forEach(it => {
      if (!it.pivot.visible) return;
      proj.copy(it.pivot.position).project(cam); if (proj.z > 1) return;
      const d = cam.position.distanceTo(it.pivot.position);
      fronts.push([(proj.x * .5 + .5) * w, (-proj.y * .5 + .5) * h, Math.max(it.w || 2, it.h || 2) * .5 * it.cur.s * k / d, d]);
    });
  }
  labels.forEach(l => {
    proj.copy(l.pos).project(cam);
    const ok = proj.z < 1 && Math.abs(proj.x) < 1.15 && Math.abs(proj.y) < 1.15;
    let o = !ok || sel ? 0 : 1;
    if (o && l.dim) {                                                     // names on the floor fade with distance
      const d = cam.position.distanceTo(l.pos), sx = (proj.x * .5 + .5) * w, sy = (-proj.y * .5 + .5) * h + 7;
      o = clamp(1.3 - d / 70, 0, .85);
      if (fronts.some(f => f[3] < d && Math.abs(sx - f[0]) < f[2] + l.w / 2 + 4 && Math.abs(sy - f[1]) < f[2] * .8 + 9)) o = 0;
    }
    l.el.style.opacity = o;
    if (ok) l.el.style.transform = `translate(${(proj.x * .5 + .5) * w}px, ${(-proj.y * .5 + .5) * h}px)`;
  });

  renderer.clear();
  renderer.render(world, cam);
  if (veil.material.opacity > .004) renderer.render(vscene, icam);
  renderer.clearDepth();
  renderer.render(iscene, icam);
}
const loop = now => { frame(now); requestAnimationFrame(loop); };

/* ---------- go ---------- */
resize();
setMode('drift');
applyRig(true);
requestAnimationFrame(loop);
paint();
const first = byId[location.hash.slice(1)];
if (first) setTimeout(() => openItem(first), 600);
// handles for testing: advance(n) runs n frames by hand (useful when the tab is in the background)
window.ARCHIVE = {
  items, threads, byId, setMode, openItem, closeItem, beginTale, taleStep, endTale, _dbg: { iscene, icam, veil, renderer, world, cam, THREE },
  get tale() { return tale; },
  advance(n = 120) { let t = last; for (let i = 0; i < n; i++) { t += 16.7; frame(t); } },
  get mode() { return mode; }, get sel() { return sel; }
};
