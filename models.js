/*
  Little Tokyo Archive — procedural 3D models.
  Every model here is an interpretation built from descriptions in the sources,
  not a scan of the original object. All grayscale, built from simple geometry.

  buildModel(key) returns a THREE.Group roughly 2.4 units across, centered.
*/
import * as THREE from 'three';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .82, metalness: 0, ...o });
const mesh = (geo, material, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); return m; };

// center a group and scale it to a common size
function fit(g, size = 2.4) {
  const box = new THREE.Box3().setFromObject(g);
  const s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
  g.position.sub(c);
  const wrap = new THREE.Group();
  wrap.add(g);
  wrap.scale.setScalar(size / Math.max(s.x, s.y, s.z));
  return wrap;
}

// simple grayscale wood grain
function woodTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#7a7a7a'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) {
    const y = Math.random() * 256, a = .04 + Math.random() * .1;
    x.strokeStyle = `rgba(${Math.random() < .5 ? 0 : 255},${Math.random() < .5 ? 0 : 255},${0},${a})`;
    x.strokeStyle = Math.random() < .6 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a * .6})`;
    x.lineWidth = .5 + Math.random() * 1.6;
    x.beginPath(); x.moveTo(0, y);
    x.bezierCurveTo(80, y + (Math.random() - .5) * 8, 170, y + (Math.random() - .5) * 8, 256, y + (Math.random() - .5) * 6);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ---------- Toyo Miyatake's secret camera: a lens in a carpenter's box ---------- */
function camera() {
  const g = new THREE.Group();
  const wood = M(0xffffff, { map: woodTexture(), roughness: .9 });
  const dark = M(0x1c1c1c, { roughness: .5, metalness: .4 });
  g.add(mesh(new THREE.BoxGeometry(1.5, 1.15, 1.05), wood));
  const voidM = M(0x030303, { roughness: 1 });
  g.add(mesh(new THREE.CircleGeometry(.3, 40), voidM, 0, 0, .5265));                      // the hole the lens sits in
  const slot = mesh(new THREE.PlaneGeometry(1.2, .98), voidM, 0, 0, -.5265); slot.rotation.y = Math.PI; g.add(slot);   // the slot for the film holder
  // lens board: slides off the front
  const board = new THREE.Group();
  const boardShape = new THREE.Shape(); boardShape.moveTo(-.525, -.41); boardShape.lineTo(.525, -.41); boardShape.lineTo(.525, .41); boardShape.lineTo(-.525, .41); boardShape.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, .3, 0, Math.PI * 2, true); boardShape.holes.push(hole);
  board.add(mesh(new THREE.ExtrudeGeometry(boardShape, { depth: .05, bevelEnabled: false, curveSegments: 40 }), M(0x8d8d8d, { roughness: .95 }), 0, 0, .527));
  g.add(board);
  // the lens: barrel, rings, glass
  const lens = new THREE.Group();
  const barrel = mesh(new THREE.CylinderGeometry(.27, .29, .5, 40), dark, 0, 0, .7); barrel.rotation.x = Math.PI / 2; lens.add(barrel);
  lens.add(mesh(new THREE.TorusGeometry(.28, .028, 12, 48), M(0xc8c8c8, { roughness: .3, metalness: .9 }), 0, 0, .95));
  lens.add(mesh(new THREE.TorusGeometry(.29, .02, 12, 48), M(0xc8c8c8, { roughness: .3, metalness: .9 }), 0, 0, .6));
  lens.add(mesh(new THREE.CircleGeometry(.24, 40), new THREE.MeshPhysicalMaterial({ color: 0x0a0a0a, roughness: .05, clearcoat: 1, clearcoatRoughness: .05 }), 0, 0, .951));
  lens.add(mesh(new THREE.CircleGeometry(.1, 32), new THREE.MeshPhysicalMaterial({ color: 0x2c2c2c, roughness: .1, clearcoat: 1 }), 0, 0, .953));
  g.add(lens);
  // two film holders slotted into the back
  const holder = new THREE.Group(), holder2 = new THREE.Group();
  holder.add(mesh(new THREE.BoxGeometry(1.22, 1.3, .045), M(0x242424, { roughness: .6 }), 0, .1, -.56));
  holder.add(mesh(new THREE.BoxGeometry(.4, .1, .02), M(0x555555), 0, .78, -.56));
  holder2.add(mesh(new THREE.BoxGeometry(1.22, 1.3, .045), M(0x2c2c2c, { roughness: .6 }), 0, .1, -.61));
  holder2.add(mesh(new THREE.BoxGeometry(.4, .1, .02), M(0x555555), 0, .78, -.61));
  g.add(holder, holder2);
  // corner battens and a carry strap
  [-1, 1].forEach(sx => g.add(mesh(new THREE.BoxGeometry(.06, 1.17, 1.07), M(0x5a5a5a, { roughness: .95 }), sx * .74, 0, 0)));
  const strap = mesh(new THREE.TorusGeometry(.42, .03, 8, 32, Math.PI), M(0x2a2a2a, { roughness: 1 }), 0, .575, 0); g.add(strap);
  const w = fit(g);
  // 0 = assembled, 1 = taken apart: the lens and film holders come out of the box
  w.userData.setExplode = v => {
    const e = v * v * (3 - 2 * v);
    lens.position.set(0, 0, e * 1.35);
    board.position.set(0, 0, e * .5);
    holder.position.set(-e * .5, e * .28, -e * .75);
    holder2.position.set(e * .5, e * .1, -e * 1.25);
    holder.rotation.y = -e * .35; holder2.rotation.y = e * .3;
  };
  return w;
}

/* ---------- A length of barbed wire, mounted as an award ---------- */
function wire() {
  const g = new THREE.Group();
  const steel = M(0x9a9a9a, { roughness: .42, metalness: .85 });
  const L = 3, turns = 9;
  [0, Math.PI].forEach(phase => {
    const pts = [];
    for (let i = 0; i <= 220; i++) {
      const t = i / 220, a = t * turns * Math.PI * 2 + phase;
      pts.push(new THREE.Vector3((t - .5) * L, Math.cos(a) * .035 - Math.sin(t * Math.PI) * .06, Math.sin(a) * .035));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 320, .02, 7), steel));
  });
  for (let k = 0; k < 6; k++) {
    const x = -1.25 + k * .5, sag = -Math.sin((x / L + .5) * Math.PI) * .06;
    [.75, -.75].forEach((rz, j) => {
      const barb = mesh(new THREE.CylinderGeometry(.004, .018, .34, 6), steel, x + (j ? .03 : -.03), sag, 0);
      barb.rotation.z = rz; barb.rotation.x = j ? .5 : -.5; g.add(barb);
      const wrap = mesh(new THREE.TorusGeometry(.05, .014, 6, 14), steel, x + (j ? .03 : -.03), sag, 0);
      wrap.rotation.y = Math.PI / 2; g.add(wrap);
    });
  }
  // mount
  g.add(mesh(new THREE.BoxGeometry(3.3, .1, .7), M(0x161616, { roughness: .6 }), 0, -.5, 0));
  [-1.5, 1.5].forEach(x => g.add(mesh(new THREE.CylinderGeometry(.025, .025, .46, 10), M(0x3a3a3a, { metalness: .6, roughness: .4 }), x, -.23, 0)));
  return fit(g);
}

/* ---------- Anzen Hardware's neon handsaw sign ---------- */
function saw() {
  const g = new THREE.Group();
  const V = (x, y) => new THREE.Vector3(x, y, 0);
  // outer outline: handle on the left, blade to the right, teeth along the bottom
  const pts = [V(-1.55, .5), V(-.75, .56), V(-.55, .46), V(2.25, .14), V(2.25, -.04)];
  const teeth = 15;
  for (let i = 0; i <= teeth; i++) {
    const x = 2.25 - (i / teeth) * 2.8;
    pts.push(V(x, -.04 - (2.25 - x) * .13 - .09));
    if (i < teeth) pts.push(V(x - 2.8 / teeth * .5, -.04 - (2.25 - x) * .13));
  }
  pts.push(V(-.75, -.56), V(-1.55, -.5), V(-1.7, 0));
  const neon = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const halo = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .1, depthWrite: false });
  const tube = (points, closed = true) => {
    const curve = new THREE.CatmullRomCurve3(points, closed, 'catmullrom', .04);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, points.length * 14, .028, 8, closed), neon));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, points.length * 14, .085, 8, closed), halo));
  };
  tube(pts);
  // grip hole in the handle
  tube([V(-1.38, .26), V(-.98, .3), V(-.9, 0), V(-.98, -.3), V(-1.38, -.26), V(-1.46, 0)]);
  // backing board and brackets
  g.add(mesh(new THREE.BoxGeometry(4.4, 1.6, .08), M(0x101010, { roughness: .7 }), .3, 0, -.12));
  [-1.2, 1.8].forEach(x => g.add(mesh(new THREE.BoxGeometry(.06, .5, .06), M(0x2b2b2b, { metalness: .6 }), x, 1.02, -.12)));
  const w = fit(g, 3.2);
  w.userData.glow = [neon, halo];
  return w;
}

/* ---------- A tray of mochi ---------- */
function mochi() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(2.5, .07, 1.7), M(0x232323, { roughness: .6 }), 0, 0, 0));
  const rim = M(0x2e2e2e, { roughness: .6 });
  g.add(mesh(new THREE.BoxGeometry(2.5, .16, .05), rim, 0, .08, .85), mesh(new THREE.BoxGeometry(2.5, .16, .05), rim, 0, .08, -.85));
  g.add(mesh(new THREE.BoxGeometry(.05, .16, 1.7), rim, 1.25, .08, 0), mesh(new THREE.BoxGeometry(.05, .16, 1.7), rim, -1.25, .08, 0));
  const tones = [0xf4f4f4, 0xd2d2d2, 0xe6e6e6, 0xbdbdbd, 0xf0f0f0, 0xdadada];
  let k = 0;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = (c - 1) * .78, z = (r - .5) * .78;
    const cup = mesh(new THREE.CylinderGeometry(.37, .29, .13, 28, 1, true), M(0xa5a5a5, { roughness: 1, side: THREE.DoubleSide }), x, .1, z); g.add(cup);
    const m = mesh(new THREE.SphereGeometry(.33, 36, 24), M(tones[k++], { roughness: 1 }), x, .29, z);
    m.scale.set(1, .64, 1); g.add(m);
  }
  const w = fit(g); w.rotation.x = .95;
  return w;
}

/* ---------- A fortune cookie ---------- */
function cookie() {
  const g = new THREE.Group();
  const rings = 26, segs = 72, pos = [], idx = [];
  const fold = (x, y) => {
    const ax = Math.abs(x), s = Math.sign(x) || 1;
    const a = 1.22 * Math.min(1, ax / .22);                 // taco fold, rounded at the crease
    const x1 = s * ax * Math.cos(a) * .9, z1 = ax * Math.sin(a);
    const psi = y * 1.15, R = .55, rho = R + z1;             // then bend the crease inward
    return [x1, rho * Math.sin(psi), rho * Math.cos(psi) - R];
  };
  pos.push(...fold(0, 0));
  for (let r = 1; r <= rings; r++) for (let s = 0; s < segs; s++) {
    const rad = r / rings, th = s / segs * Math.PI * 2;
    pos.push(...fold(rad * Math.cos(th), rad * Math.sin(th)));
  }
  for (let s = 0; s < segs; s++) idx.push(0, 1 + s, 1 + (s + 1) % segs);
  for (let r = 1; r < rings; r++) for (let s = 0; s < segs; s++) {
    const a = 1 + (r - 1) * segs + s, b = 1 + (r - 1) * segs + (s + 1) % segs, c = a + segs, d = b + segs;
    idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, M(0xd6d6d6, { roughness: .78, side: THREE.DoubleSide })));
  // the paper fortune
  const slip = mesh(new THREE.PlaneGeometry(1.1, .17), M(0xffffff, { roughness: 1, side: THREE.DoubleSide }), .0, .0, .98);
  slip.rotation.set(.2, .5, .1); g.add(slip);
  const w = fit(g, 2.2); w.rotation.set(-.5, .5, 0);
  return w;
}

/* ---------- A 35mm film reel ---------- */
function reel() {
  const g = new THREE.Group();
  const metal = M(0xa8a8a8, { roughness: .38, metalness: .8 });
  const shape = new THREE.Shape(); shape.absarc(0, 0, 1, 0, Math.PI * 2, false);
  const hole = (x, y, r) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); shape.holes.push(h); };
  hole(0, 0, .09);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; hole(Math.cos(a) * .58, Math.sin(a) * .58, .25); }
  const flange = new THREE.ExtrudeGeometry(shape, { depth: .025, bevelEnabled: false, curveSegments: 40 });
  g.add(mesh(flange, metal, 0, 0, .12), mesh(flange, metal, 0, 0, -.145));
  const film = mesh(new THREE.CylinderGeometry(.8, .8, .24, 64), M(0x0b0b0b, { roughness: .35, metalness: .2 })); film.rotation.x = Math.PI / 2; g.add(film);
  const hub = mesh(new THREE.CylinderGeometry(.2, .2, .3, 32), metal); hub.rotation.x = Math.PI / 2; g.add(hub);
  // a loose tail of film
  const tail = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; tail.push(new THREE.Vector3(.8 + t * 1.1, -t * t * 1.5, Math.sin(t * 5) * .12)); }
  const curve = new THREE.CatmullRomCurve3(tail);
  const strip = new THREE.BufferGeometry(); const sp = [], si = [];
  for (let i = 0; i <= 80; i++) { const p = curve.getPoint(i / 80); sp.push(p.x, p.y, p.z - .11, p.x, p.y, p.z + .11); if (i < 80) { const a = i * 2; si.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  strip.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); strip.setIndex(si); strip.computeVertexNormals();
  g.add(new THREE.Mesh(strip, M(0x141414, { roughness: .3, side: THREE.DoubleSide })));
  const w = fit(g, 2.5); w.rotation.set(.1, -.5, 0);
  return w;
}

/* ---------- Sugar rations ---------- */
function sugar() {
  const g = new THREE.Group();
  const dish = mesh(new THREE.CylinderGeometry(1.05, .8, .12, 48), M(0x4d4d4d, { roughness: .5, metalness: .3 }), 0, -.06, 0); g.add(dish);
  const white = M(0xf6f6f6, { roughness: 1 });
  const layers = [[3, 0], [2, .3], [1, .6]];
  layers.forEach(([n, y]) => {
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const c = mesh(new THREE.BoxGeometry(.28, .28, .28), white, (i - (n - 1) / 2) * .34 + (Math.random() - .5) * .05, y + .15, (j - (n - 1) / 2) * .34 + (Math.random() - .5) * .05);
      c.rotation.y = (Math.random() - .5) * .5; g.add(c);
    }
  });
  const stray = mesh(new THREE.BoxGeometry(.28, .28, .28), white, .78, .15, .3); stray.rotation.set(.3, .6, .2); g.add(stray);
  const w = fit(g, 2); w.rotation.x = .45;
  return w;
}

/* ---------- A hand-cranked mimeograph ---------- */
function mimeo() {
  const g = new THREE.Group();
  const iron = M(0x1e1e1e, { roughness: .5, metalness: .5 });
  g.add(mesh(new THREE.BoxGeometry(2.3, .22, 1.3), iron, 0, 0, 0));
  [-.92, .92].forEach(x => g.add(mesh(new THREE.BoxGeometry(.09, 1, .9), iron, x, .6, 0)));
  const drum = mesh(new THREE.CylinderGeometry(.44, .44, 1.7, 56), M(0x3d3d3d, { roughness: .35, metalness: .6 }), 0, .85, 0); drum.rotation.z = Math.PI / 2; g.add(drum);
  const stencil = mesh(new THREE.CylinderGeometry(.452, .452, 1.4, 56, 1, true, 0, Math.PI * 1.25), M(0xe2e2e2, { roughness: 1, side: THREE.DoubleSide }), 0, .85, 0); stencil.rotation.z = Math.PI / 2; g.add(stencil);
  // crank
  const arm = mesh(new THREE.CylinderGeometry(.03, .03, .5, 10), M(0x8c8c8c, { metalness: .8, roughness: .3 }), 1.08, .62, 0); g.add(arm);
  const axle = mesh(new THREE.CylinderGeometry(.04, .04, .2, 10), M(0x8c8c8c, { metalness: .8, roughness: .3 }), 1.02, .85, 0); axle.rotation.z = Math.PI / 2; g.add(axle);
  const knob = mesh(new THREE.CylinderGeometry(.06, .06, .3, 14), M(0x0f0f0f, { roughness: .7 }), 1.24, .38, 0); knob.rotation.z = Math.PI / 2; g.add(knob);
  // feed tray with a printed sheet
  const tray = mesh(new THREE.BoxGeometry(1.5, .03, 1), iron, 0, .34, .95); tray.rotation.x = .32; g.add(tray);
  const sheet = mesh(new THREE.PlaneGeometry(1.25, .85), M(0xf2f2f2, { roughness: 1, side: THREE.DoubleSide }), 0, .37, .98); sheet.rotation.x = -Math.PI / 2 + .32; g.add(sheet);
  const w = fit(g, 2.6); w.rotation.set(.25, -.55, 0);
  return w;
}

/* ---------- A bound yearbook (cover texture is set later) ---------- */
function book() {
  const cover = M(0x3a3a3a, { roughness: .9 });
  const pages = M(0xe4e2dc, { roughness: 1 });
  const dark = M(0x1d1d1d, { roughness: .9 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.1, .3), [pages, dark, pages, pages, cover, dark]);
  const g = new THREE.Group(); g.add(m);
  const w = fit(g, 2.4); w.rotation.set(0, .45, 0);
  w.userData.setCover = tex => { cover.map = tex; cover.color.set(0xffffff); cover.needsUpdate = true; };
  return w;
}

/* ---------- A stack of sheet-film negatives ---------- */
function negatives() {
  const g = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const tone = i % 3 === 0 ? 0x2b2b2b : 0x161616;
    const s = mesh(new THREE.BoxGeometry(1.5, .012, 1.15), M(tone, { roughness: .25, metalness: .3 }), (Math.random() - .5) * .16, i * .016, (Math.random() - .5) * .16);
    s.rotation.y = (Math.random() - .5) * .35; g.add(s);
  }
  const sleeve = mesh(new THREE.BoxGeometry(1.6, .008, 1.25), M(0xe9e7e0, { roughness: 1 }), .5, .27, .35); sleeve.rotation.set(0, .5, .08); g.add(sleeve);
  const w = fit(g, 2.3); w.rotation.x = .7;
  return w;
}

/* ---------- Friendship Knot: two white tubes tied together (Shinkichi Tajiri, 1981) ---------- */
function knot() {
  const g = new THREE.Group();
  const white = M(0xf1f1f1, { roughness: .55 });
  const A = [[-.14, 0, 0], [-.14, 1.2, 0], [-.14, 1.5, .1], [-.46, 1.64, .17], [-.8, 1.96, .06], [-.62, 2.34, -.13], [-.2, 2.4, -.17], [.14, 2.22, -.06], [.14, 2.55, 0], [.14, 3.5, 0]];
  const tube = pts => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .5), 220, .115, 20), white);
  g.add(tube(A), tube(A.map(([x, y, z]) => [-x, y, -z])));
  // flat-cut tops and a plinth
  [-.14, .14].forEach(x => g.add(mesh(new THREE.CylinderGeometry(.115, .115, .02, 20), white, x, 3.5, 0)));
  g.add(mesh(new THREE.BoxGeometry(1.3, .22, 1.3), M(0x8f8f8f, { roughness: .95 }), 0, -.11, 0));
  return fit(g, 3);
}

/* ---------- Space Shuttle Challenger monument: a 1/10-scale launch stack ---------- */
function shuttle() {
  const g = new THREE.Group();
  const white = M(0xf3f3f3, { roughness: .5 }), tankM = M(0x8a8a8a, { roughness: .85 }), black = M(0x141414, { roughness: .6 });
  // external tank
  g.add(mesh(new THREE.CylinderGeometry(.3, .3, 2.5, 40), tankM, 0, 1.25, 0));
  g.add(mesh(new THREE.ConeGeometry(.3, .62, 40), tankM, 0, 2.81, 0));
  g.add(mesh(new THREE.SphereGeometry(.3, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), tankM, 0, 0, 0));
  // boosters
  [-1, 1].forEach(s => {
    g.add(mesh(new THREE.CylinderGeometry(.13, .13, 2.5, 24), white, s * .46, 1.1, 0));
    g.add(mesh(new THREE.ConeGeometry(.13, .34, 24), white, s * .46, 2.52, 0));
    g.add(mesh(new THREE.CylinderGeometry(.14, .2, .22, 24), M(0x3a3a3a), s * .46, -.26, 0));
    g.add(mesh(new THREE.CylinderGeometry(.134, .134, .05, 24), black, s * .46, .2, 0));
  });
  // orbiter, nose up, on the front of the tank
  const orb = new THREE.Group();
  orb.add(mesh(new THREE.CylinderGeometry(.16, .17, 1.45, 28), white, 0, .72, 0));
  const nose = mesh(new THREE.SphereGeometry(.16, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), black, 0, 1.445, 0); nose.scale.y = 1.8; orb.add(nose);
  const wing = new THREE.Shape(); wing.moveTo(0, 0); wing.lineTo(.62, 0); wing.lineTo(.62, .16); wing.lineTo(.12, .95); wing.lineTo(0, 1.25); wing.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wing, { depth: .035, bevelEnabled: false });
  const wr = mesh(wingGeo, black, .08, .02, -.12); orb.add(wr);
  const wl = mesh(wingGeo, black, -.08, .02, -.085); wl.scale.x = -1; orb.add(wl);
  const tail = new THREE.Shape(); tail.moveTo(0, 0); tail.lineTo(0, .42); tail.lineTo(.3, .12); tail.lineTo(.36, 0); tail.closePath();
  const fin = mesh(new THREE.ExtrudeGeometry(tail, { depth: .03, bevelEnabled: false }), white, -.015, .02, .15); fin.rotation.y = -Math.PI / 2; orb.add(fin);
  [-.09, 0, .09].forEach((x, i) => orb.add(mesh(new THREE.CylinderGeometry(.04, .07, .14, 16), M(0x444444, { metalness: .6 }), x, -.07, i === 1 ? .08 : 0)));
  orb.position.set(0, .35, .47); g.add(orb);
  // post and granite base with bronze plaques
  g.add(mesh(new THREE.CylinderGeometry(.14, .14, 1.0, 20), black, 0, -.85, .1));
  g.add(mesh(new THREE.BoxGeometry(1.25, .75, 1.25), M(0x101010, { roughness: .25, metalness: .2 }), 0, -1.7, .1));
  g.add(mesh(new THREE.PlaneGeometry(.8, .45), M(0x7d7d7d, { roughness: .4, metalness: .7 }), 0, -1.7, .731));
  return fit(g, 3.3);
}

/* ---------- Go For Broke Monument: a sloping wedge of black granite ---------- */
function monument() {
  const g = new THREE.Group();
  const R = 1.7, HT = 1.0;
  // paving: a round plaza with a checkerboard of granite and grass
  g.add(mesh(new THREE.CylinderGeometry(2.3, 2.3, .05, 64), M(0x9a9a9a, { roughness: .9 }), 0, -.03, 0));
  for (let i = -3; i <= 3; i++) for (let j = 0; j <= 3; j++) if ((i + j) % 2 === 0) {
    const x = i * .42, z = .25 + j * .42; if (Math.hypot(x, z) < 2.1) g.add(mesh(new THREE.BoxGeometry(.4, .012, .4), M(0x4c4c4c, { roughness: 1 }), x, .003, z));
  }
  // the wedge: low at the front, rising to the wall of names at the back
  const geo = new THREE.CylinderGeometry(R, R, 1, 72, 1, false, Math.PI / 2, Math.PI);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    p.setY(i, p.getY(i) > 0 ? Math.max(.03, (-z / R) * HT) : 0);
  }
  geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, M(0x0e0e0e, { roughness: .22, metalness: .35, side: THREE.DoubleSide })));
  // name panels on the curved back wall
  for (let k = 0; k < 15; k++) {
    const a = Math.PI * (.14 + .72 * k / 14), h = Math.sin(a) * HT * .78;
    const panel = mesh(new THREE.PlaneGeometry(.2, h), M(0x565656, { roughness: .5, side: THREE.DoubleSide }), Math.cos(a) * (R + .012), h / 2 + .04, -Math.sin(a) * (R + .012));
    panel.rotation.y = a - Math.PI / 2 + Math.PI; g.add(panel);
  }
  // torch emblem at the front, flagpole behind
  const emb = mesh(new THREE.CylinderGeometry(.2, .2, .04, 6), M(0xd9d9d9, { roughness: .5 }), 0, .14, -.12); emb.rotation.x = Math.PI / 2 - .9; g.add(emb);
  g.add(mesh(new THREE.CylinderGeometry(.02, .025, 3.3, 10), M(0xbcbcbc, { metalness: .8, roughness: .3 }), 0, 1.65, -R - .25));
  const flag = mesh(new THREE.PlaneGeometry(.62, .38), M(0xe6e6e6, { roughness: 1, side: THREE.DoubleSide }), .33, 3.05, -R - .25); g.add(flag);
  const w = fit(g, 3.2); w.rotation.x = .38;
  return w;
}

/* ---------- Sei Fujii Memorial Lantern: an 8-foot steel lantern ---------- */
function lantern() {
  const g = new THREE.Group();
  const steel = M(0x1b1b1b, { roughness: .55, metalness: .55 });
  const tier = (rTop, rBot, h, y) => { const m = mesh(new THREE.CylinderGeometry(rTop, rBot, h, 4), steel, 0, y, 0); m.rotation.y = Math.PI / 4; return m; };
  g.add(tier(.25, .25, 2.5, 1.25));                                   // shaft
  [-.176, .176].forEach(x => g.add(mesh(new THREE.BoxGeometry(.004, 2.5, .01), M(0x333333), x, 1.25, .1771)));
  g.add(tier(.42, .25, .16, 2.58), tier(.3, .3, .34, 2.83));          // lantern head: stepped, flared eaves
  g.add(tier(.2, .5, .14, 3.07), tier(.3, .3, .12, 3.2), tier(.14, .44, .13, 3.325), tier(.1, .26, .1, 3.44));
  // lit window and the plaque
  g.add(mesh(new THREE.PlaneGeometry(.26, .22), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0, 2.83, .2135));
  g.add(mesh(new THREE.PlaneGeometry(.26, .4), M(0x4a4a4a, { roughness: .4 }), 0, 1.5, .1785));
  g.add(mesh(new THREE.BoxGeometry(1.2, .05, 1.2), M(0x6a6a6a, { roughness: 1 }), 0, -.025, 0));
  return fit(g, 3.1);
}

/* ---------- The Far East Cafe's vertical "Chop Suey" neon blade sign ---------- */
function chopsuey() {
  const g = new THREE.Group();
  const face = (lines, w, h, size) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#161616'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#fff'; x.lineWidth = 5; x.shadowColor = '#fff'; x.shadowBlur = 14; x.strokeRect(12, 12, w - 24, h - 24);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `500 ${size}px "Geist", Helvetica, Arial, sans-serif`;
    const step = (h - 60) / lines.length;
    lines.forEach((l, i) => { x.shadowBlur = 22; x.fillText(l, w / 2, 30 + step * (i + .5)); x.shadowBlur = 6; x.fillText(l, w / 2, 30 + step * (i + .5)); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const dark = M(0x121212, { roughness: .6, metalness: .4 });
  const blade = (lines, w, h, cw, ch, size, y) => {
    const f = new THREE.MeshBasicMaterial({ map: face(lines, cw, ch, size) });
    return mesh(new THREE.BoxGeometry(.14, h, w), [f, f, dark, dark, dark, dark], 0, y, 0);
  };
  g.add(blade('CHOPSUEY'.split('').reduce((a, ch, i) => (i === 4 ? a.push('', ch) : a.push(ch), a), []), .62, 3, 200, 960, 96, 0));
  g.add(blade(['FAR', 'EAST'], .9, .5, 300, 170, 56, 1.82));
  g.add(blade(['CAFE'], .9, .32, 300, 110, 58, -1.74));
  // wall brackets
  [1.2, -.9].forEach(y => g.add(mesh(new THREE.BoxGeometry(.05, .05, .7), dark, 0, y, -.62)));
  g.add(mesh(new THREE.BoxGeometry(.5, 4.2, .08), M(0x7a7a7a, { roughness: 1 }), 0, 0, -.98));
  const w = fit(g, 3.3); w.rotation.y = Math.PI / 2 - .5;
  return w;
}

/* ---------- The Ireichō: a 25-pound book of 125,284 names ---------- */
function ireicho() {
  const g = new THREE.Group();
  // Two pages of names. Only the two names in NAMES are real (they come from the sources);
  // every other name is left as a pair of lines.
  const PW = 1024, PH = 1434, ROWS = 25, PITCH = 52, TOP = 78, COLX = [104, 566];
  const NAMES = [{ col: 0, row: 8, text: 'Mikio Fujimoto' }, { col: 1, row: 11, text: 'Dorothy Fujimoto' }];
  const MARKS = [...NAMES, { col: 0, row: 12 }];          // the third stamp sits beside a name left as lines
  const FONT = '400 34px "Geist", "Helvetica Neue", Helvetica, Arial, sans-serif';
  const rnd = k => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5453; return x - Math.floor(x); };
  const dot = (x, cx, cy, a, tone) => {
    x.globalAlpha = a; x.fillStyle = tone;
    x.beginPath(); x.arc(cx, cy, 13 * (1.6 - .6 * a), 0, 7); x.fill();
    x.globalAlpha = 1;
  };
  function drawPage(c, side, stamps) {
    const x = c.getContext('2d');
    x.fillStyle = '#ece8dc'; x.fillRect(0, 0, PW, PH);
    x.textBaseline = 'middle'; x.font = FONT;
    for (let col = 0; col < 2; col++) for (let row = 0; row < ROWS; row++) {
      const k = side * 1000 + col * 100 + row, y = TOP + row * PITCH;
      const mark = side === 1 && MARKS.find(n => n.col === col && n.row === row);
      if (mark && mark.text) { x.fillStyle = '#141414'; x.fillText(mark.text, COLX[col], y + 1); continue; }
      x.fillStyle = `rgba(30,30,30,${.3 + rnd(k) * .2})`;
      const w1 = 84 + rnd(k + .5) * 100;
      x.fillRect(COLX[col], y - 5, w1, 10);
      x.fillRect(COLX[col] + w1 + 16, y - 5, 80 + rnd(k + .9) * 120, 10);
      if (!mark && rnd(k + .3) < .15) dot(x, COLX[col] - 32, y, .55, '#555');     // stamps left by earlier visitors
    }
    if (side === 1) MARKS.forEach((n, i) => {
      const a = Math.max(0, Math.min(1, stamps - i));
      if (a > 0) dot(x, COLX[n.col] - 32, TOP + n.row * PITCH, a, '#101010');
    });
  }
  const canvases = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; return c; });
  const texes = canvases.map((c, i) => { drawPage(c, i, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; });
  const paper = M(0xe9e5d9, { roughness: 1 });
  const focus = new THREE.Object3D();
  [-1, 1].forEach((s, i) => {
    const block = new THREE.Mesh(new THREE.BoxGeometry(1.25, .3, 1.75), [paper, paper, M(0xffffff, { map: texes[i], roughness: 1 }), paper, paper, paper]);
    block.position.set(s * .64, .2, 0); block.rotation.z = -s * .14; g.add(block);
    if (s === 1) { focus.position.set(0, .16, ((TOP + 10 * PITCH) / PH - .5) * 1.75); block.add(focus); }
    const cover = mesh(new THREE.BoxGeometry(1.33, .03, 1.85), M(0x1c1c1c, { roughness: .8 }), s * .66, .03, 0); cover.rotation.z = -s * .14; g.add(cover);
  });
  // ribbon markers and page tabs
  [[-.1, 0x3c3c3c], [.12, 0x6b6b6b]].forEach(([px, col]) => { const r = mesh(new THREE.BoxGeometry(.06, .008, .9), M(col, { roughness: .9 }), px, .28, 1.2); r.rotation.x = .5; g.add(r); });
  for (let i = 0; i < 9; i++) g.add(mesh(new THREE.BoxGeometry(.05, .012, .11), M([0x8a8a8a, 0x4a4a4a, 0xbdbdbd][i % 3]), 1.29, .26 - i * .012, -.7 + i * .17));
  // cradle, brocade cloth and plinth
  g.add(mesh(new THREE.BoxGeometry(3.0, .12, 2.2), M(0x8c8c8c, { roughness: 1 }), 0, -.08, 0));
  g.add(mesh(new THREE.BoxGeometry(3.5, .03, 2.6), M(0x5a5a5a, { roughness: .7, metalness: .2 }), 0, -.16, 0));
  g.add(mesh(new THREE.BoxGeometry(3.7, .16, 2.8), M(0x2a2a2a, { roughness: .8 }), 0, -.26, 0));
  const w = fit(g, 3); w.rotation.x = 1.05;
  // how many of the three stamps have been placed (fractions fade one in)
  let shown = 0;
  const redraw = v => { shown = v; drawPage(canvases[1], 1, v); texes[1].needsUpdate = true; };
  w.userData.setStamps = v => { if (Math.abs(v - shown) > .004 || (v === 0 && shown !== 0)) redraw(v); };
  w.userData.focus = focus;         // the point the story's close-up centers on
  if (document.fonts && document.fonts.load) document.fonts.load(FONT).then(() => { drawPage(canvases[0], 0, 0); texes[0].needsUpdate = true; redraw(shown); }).catch(() => {});
  return w;
}

/* ---------- A fragment of a Heart Mountain barrack ---------- */
function barrack() {
  const g = new THREE.Group();
  const wood = (tone = 0x6f6f6f) => M(tone, { roughness: 1 });
  const tar = M(0x1b1b1b, { roughness: .95 });                // tar paper on the outside of the sheathing
  const tones = [0x6a6a6a, 0x7b7b7b, 0x5c5c5c, 0x747474];
  const W = 3.2, D = 1.9, HT = 1.55;
  // Every board is a part with a place in the order it comes down: roof, plates, walls, frame, floor.
  const parts = [];
  const add = (m, at, dx, dy, dz, rx = 0, rz = 0) => {
    g.add(m);
    parts.push({ m, at, home: m.position.clone(), rot: m.rotation.clone(), d: new THREE.Vector3(dx, dy, dz), rx, rz });
    return m;
  };
  // plank floor
  for (let i = 0; i < 8; i++) add(mesh(new THREE.BoxGeometry(W, .05, D / 8 - .012), wood(tones[i % 4]), 0, 0, -D / 2 + (i + .5) * D / 8), 3.3 + i * .07, 0, -.5, (i - 3.5) * .17);
  // back wall of horizontal sheathing, with a window opening. One board carries the pencil marks.
  const NUMBER_ROW = 2;
  let numberBoard = null;
  const sheath = (w, h, tone) => new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), [wood(tone), wood(tone), wood(tone), wood(tone), wood(tone), tar]);
  for (let r = 0; r < 9; r++) {
    const y = .1 + r * (HT / 9) + HT / 18, h = HT / 9 - .012, at = 1.5 + (8 - r) * .1, dy = (r - 4) * .13 + .15;
    if (r === NUMBER_ROW) { numberBoard = sheath(W, h, tones[r % 4]); numberBoard.position.set(0, y, -D / 2); continue; }
    if (r >= 4 && r <= 6) {
      const a = sheath(W * .34, h, tones[r % 4]); a.position.set(-W * .33, y, -D / 2); add(a, at, -.45, dy, -1.05);
      const b = sheath(W * .34, h, tones[(r + 1) % 4]); b.position.set(W * .33, y, -D / 2); add(b, at + .04, .45, dy, -1.05);
    } else { const b = sheath(W, h, tones[r % 4]); b.position.set(0, y, -D / 2); add(b, at, 0, dy, -1.05 - r * .03); }
  }
  const frame = M(0xdcdcdc, { roughness: .9 });
  add(mesh(new THREE.BoxGeometry(W * .34, .04, .05), frame, 0, .1 + 4 * HT / 9, -D / 2), 1.42, 0, .2, -1.6);
  add(mesh(new THREE.BoxGeometry(W * .34, .04, .05), frame, 0, .1 + 7 * HT / 9, -D / 2), 1.4, 0, .35, -1.6);
  [-1, 0, 1].forEach(s => add(mesh(new THREE.BoxGeometry(.04, 3 * HT / 9, .05), frame, s * W * .16, .1 + 5.5 * HT / 9, -D / 2), 1.44, s * .2, .28, -1.6));
  // side wall and studs
  for (let r = 0; r < 9; r++) {
    const t = wood(tones[(r + 2) % 4]);
    const b = new THREE.Mesh(new THREE.BoxGeometry(.03, HT / 9 - .012, D * .55), [t, tar, t, t, t, t]);
    b.position.set(-W / 2, .1 + r * (HT / 9) + HT / 18, -D * .225);
    add(b, 1.55 + (8 - r) * .1, -1.05, (r - 4) * .13 + .15, 0);
  }
  for (let i = 0; i <= 6; i++) add(mesh(new THREE.BoxGeometry(.06, HT, .09), wood(0x848484), -W / 2 + i * W / 6, .1 + HT / 2, -D / 2 + .06), 2.6 + i * .08, (i - 3) * .2, .12, -.6, 0, (i - 3) * -.05);
  [-W / 2, W / 2].forEach((x, i) => add(mesh(new THREE.BoxGeometry(.07, HT, .07), wood(0x848484), x, .1 + HT / 2, D / 2 - .04), 3.1 + i * .08, Math.sign(x) * .5, 0, .75, 0, Math.sign(x) * -.12));
  // top plates and rafters
  add(mesh(new THREE.BoxGeometry(W, .06, .09), wood(0x8a8a8a), 0, .1 + HT, -D / 2 + .06), 1.1, 0, .5, -.5);
  add(mesh(new THREE.BoxGeometry(W, .06, .09), wood(0x8a8a8a), 0, .1 + HT, D / 2 - .04), 1.2, 0, .5, .6);
  const rise = .55, run = D / 2, len = Math.hypot(rise, run), ang = Math.atan2(rise, run);
  for (let i = 0; i <= 6; i++) [-1, 1].forEach(s => {
    const raf = mesh(new THREE.BoxGeometry(.05, .08, len + .1), wood(0x7e7e7e), -W / 2 + i * W / 6, .1 + HT + rise / 2, s * run / 2);
    raf.rotation.x = s * ang;
    add(raf, .15 + i * .12 + (s > 0 ? .05 : 0), (i - 3) * .1, .75, s * .85, -s * .25);
  });
  add(mesh(new THREE.BoxGeometry(W, .07, .05), wood(0x8a8a8a), 0, .1 + HT + rise, 0), 0, 0, 1.0, 0);

  // The board with the family's number. The marks are scribbles drawn for the archive, not the number itself.
  {
    const c = document.createElement('canvas'); c.width = 2048; c.height = 104;
    const x = c.getContext('2d');
    x.fillStyle = '#7d7d7d'; x.fillRect(0, 0, 2048, 104);
    const rnd = k => { const v = Math.sin(k * 57.3 + 1.7) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < 46; i++) {                                 // grain
      const y = rnd(i) * 104;
      x.strokeStyle = rnd(i + .2) < .6 ? `rgba(0,0,0,${.05 + rnd(i + .4) * .1})` : `rgba(255,255,255,${.04 + rnd(i + .6) * .06})`;
      x.lineWidth = .6 + rnd(i + .8) * 1.6;
      x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(700, y + (rnd(i + 1) - .5) * 10, 1400, y + (rnd(i + 2) - .5) * 10, 2048, y + (rnd(i + 3) - .5) * 8); x.stroke();
    }
    x.strokeStyle = 'rgba(16,16,16,.78)'; x.lineWidth = 3.2; x.lineCap = 'round'; x.lineJoin = 'round';
    for (let k = 0; k < 5; k++) {                                  // five pencil scribbles
      const ox = 934 + k * 38, r = j => rnd(k * 10 + j);
      x.beginPath(); x.moveTo(ox + r(1) * 22, 26 + r(2) * 14);
      x.quadraticCurveTo(ox + r(3) * 30, 22 + r(4) * 30, ox + 4 + r(5) * 22, 50 + r(6) * 12);
      x.quadraticCurveTo(ox + r(7) * 30, 56 + r(8) * 20, ox + 2 + r(9) * 24, 76 + r(0) * 6);
      x.stroke();
    }
    x.lineWidth = 2; x.beginPath(); x.moveTo(928, 90); x.lineTo(1128, 87); x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    numberBoard.material[4] = M(0xffffff, { map: t, roughness: 1 });
  }
  const numberY = numberBoard.position.y;
  add(numberBoard, 4.1, 0, .1 + HT * .52 - numberY, D + .5, -.1);       // last to come off: it is carried to the front
  const focus = new THREE.Object3D(); focus.position.set(0, 0, .02); numberBoard.add(focus);

  const w = fit(g, 3.1); w.rotation.set(.22, -.55, 0);
  // 0 = standing, 1 = taken apart. Boards leave one after another.
  const LAST = 4.1, WIN = .2;
  w.userData.setExplode = v => {
    parts.forEach(p => {
      const t = Math.max(0, Math.min(1, (v - p.at / LAST * (1 - WIN)) / WIN)), e = t * t * (3 - 2 * t);
      p.m.position.copy(p.home).addScaledVector(p.d, e);
      p.m.rotation.set(p.rot.x + p.rx * e, p.rot.y, p.rot.z + p.rz * e);
    });
  };
  w.userData.explodeSpeed = .45;    // a click takes a couple of seconds to bring it all down
  w.userData.dragRate = .4;         // and dragging takes longer than it does for the camera
  w.userData.focus = focus;         // the story's close-up centers on the marked board
  return w;
}

/* ---------- The Aoyama Tree: a century-old Moreton Bay fig ---------- */
function tree() {
  const g = new THREE.Group();
  const bark = M(0x9b9b9b, { roughness: 1, flatShading: true }), leaf = M(0x3c3c3c, { roughness: 1, flatShading: true });
  g.add(mesh(new THREE.CylinderGeometry(.34, .62, 1.3, 11), bark, 0, .65, 0));
  // buttress roots flaring across the ground
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + (i % 2) * .2, len = .9 + (i % 3) * .28;
    const root = mesh(new THREE.ConeGeometry(.16, len, 5), bark, Math.cos(a) * (len / 2 + .25), .16, Math.sin(a) * (len / 2 + .25));
    root.rotation.z = -(Math.PI / 2 - .14); root.rotation.y = -a; root.rotation.order = 'YZX'; root.scale.set(1, 1, 2.3); g.add(root);
  }
  // main limbs
  [[.5, .2, .55], [-.55, .1, .5], [.1, -.5, .6], [-.2, .55, .5], [.0, .0, .9]].forEach(([x, z, h], i) => {
    const limb = mesh(new THREE.CylinderGeometry(.1, .2, 1.3, 7), bark, x * .8, 1.6 + h * .3, z * .8);
    limb.rotation.z = -x * 1.1; limb.rotation.x = z * 1.1; g.add(limb);
  });
  // a broad, dense canopy
  const blobs = [[0, 2.75, 0, 1.15], [1.15, 2.45, .25, .95], [-1.2, 2.4, .1, .98], [.35, 2.5, 1.05, .9], [-.3, 2.45, -1.1, .92], [1.75, 2.15, -.5, .7], [-1.8, 2.1, -.45, .7], [.95, 2.2, -1.15, .75], [-1.05, 2.2, 1.05, .76], [0, 3.25, .2, .8], [1.9, 2.0, .7, .55], [-1.85, 2.0, .8, .55]];
  blobs.forEach(([x, y, z, r], i) => { const b = mesh(new THREE.IcosahedronGeometry(r, 1), leaf, x, y, z); b.scale.y = .72; b.rotation.set(i, i * 2, 0); g.add(b); });
  // the parking lot and its bollards
  g.add(mesh(new THREE.CylinderGeometry(2.7, 2.7, .04, 48), M(0x242424, { roughness: 1 }), 0, -.02, 0));
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; g.add(mesh(new THREE.CylinderGeometry(.05, .05, .32, 10), M(0xd4d4d4, { roughness: .7 }), Math.cos(a) * 2.2, .16, Math.sin(a) * 2.2)); }
  const w = fit(g, 3.2); w.rotation.x = .2;
  return w;
}

/* ---------- An alto saxophone, for the Finale Club ---------- */
function sax() {
  const g = new THREE.Group();
  const brass = M(0xbdbdbd, { roughness: .28, metalness: .65 });
  // a tube that swells from the neck to the bell
  const path = [[-.42, 1.62, 0], [-.2, 1.82, 0], [0, 1.66, 0], [0, 1.1, 0], [0, .35, 0], [.06, -.02, 0], [.3, -.18, 0], [.52, .02, 0], [.58, .5, 0], [.66, .92, 0]].map(p => new THREE.Vector3(...p));
  const radii = [.028, .034, .045, .06, .095, .125, .14, .15, .185, .31];
  const curve = new THREE.CatmullRomCurve3(path, false, 'catmullrom', .5);
  const N = 120, RAD = 20, frames = curve.computeFrenetFrames(N, false), pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, c = curve.getPoint(t), f = t * (radii.length - 1), a = Math.floor(f), b = Math.min(radii.length - 1, a + 1);
    const r = radii[a] + (radii[b] - radii[a]) * (f - a);
    for (let j = 0; j <= RAD; j++) {
      const th = j / RAD * Math.PI * 2, nx = frames.normals[i], bx = frames.binormals[i];
      pos.push(c.x + r * (Math.cos(th) * nx.x + Math.sin(th) * bx.x), c.y + r * (Math.cos(th) * nx.y + Math.sin(th) * bx.y), c.z + r * (Math.cos(th) * nx.z + Math.sin(th) * bx.z));
    }
    if (i < N) for (let j = 0; j < RAD; j++) { const p = i * (RAD + 1) + j; idx.push(p, p + RAD + 1, p + 1, p + 1, p + RAD + 1, p + RAD + 2); }
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xbdbdbd, roughness: .28, metalness: .65, side: THREE.DoubleSide })));
  // mouthpiece, keys and guards
  const mp = mesh(new THREE.CylinderGeometry(.02, .034, .24, 14), M(0x111111, { roughness: .4 }), -.5, 1.55, 0); mp.rotation.z = -.85; g.add(mp);
  for (let i = 0; i < 9; i++) { const k = mesh(new THREE.CylinderGeometry(.045, .045, .014, 18), brass, .0, 1.5 - i * .14, .07 + i * .006); k.rotation.x = Math.PI / 2; g.add(k); }
  [[.3, -.1], [.56, .3]].forEach(([x, y]) => { const k = mesh(new THREE.CylinderGeometry(.075, .075, .016, 20), brass, x, y, .16); k.rotation.x = Math.PI / 2; g.add(k); });
  g.add(mesh(new THREE.CylinderGeometry(.008, .008, 1.25, 6), brass, .075, .95, .05));
  const w = fit(g, 2.9); w.rotation.set(0, -.35, .12);
  return w;
}

/* ---------- The Atomic Cafe's jukebox ---------- */
function jukebox() {
  const g = new THREE.Group();
  const cab = M(0x1a1a1a, { roughness: .45, metalness: .3 }), chrome = M(0xcfcfcf, { roughness: .2, metalness: .8 });
  const glow = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const W = 1.4, D = .8, HB = 1.35;
  g.add(mesh(new THREE.BoxGeometry(W, HB, D), cab, 0, HB / 2, 0));
  const archGeo = new THREE.CylinderGeometry(W / 2, W / 2, D, 48, 1, false, 0, Math.PI);
  archGeo.rotateX(Math.PI / 2); archGeo.rotateZ(Math.PI / 2);        // lay it front-to-back, curve on top
  g.add(mesh(archGeo, cab, 0, HB, 0));
  // glowing arch and pilasters
  const rim = mesh(new THREE.TorusGeometry(W / 2 - .07, .035, 12, 48, Math.PI), glow, 0, HB, D / 2 + .01); g.add(rim);
  [-1, 1].forEach(s => g.add(mesh(new THREE.CylinderGeometry(.035, .035, HB - .1, 14), glow, s * (W / 2 - .07), HB / 2 + .05, D / 2 + .01)));
  // window with a 45 on the turntable
  g.add(mesh(new THREE.PlaneGeometry(W - .34, .62), M(0x050505, { roughness: .1, metalness: .4 }), 0, HB + .1, D / 2 + .005));
  const rec = mesh(new THREE.CylinderGeometry(.24, .24, .012, 40), M(0x0c0c0c, { roughness: .25 }), 0, HB + .08, D / 2 + .05); rec.rotation.x = Math.PI / 2 - .35; g.add(rec);
  const lab = mesh(new THREE.CylinderGeometry(.09, .09, .014, 28), M(0xe8e8e8, { roughness: .8 }), 0, HB + .08, D / 2 + .052); lab.rotation.x = Math.PI / 2 - .35; g.add(lab);
  const arm = mesh(new THREE.BoxGeometry(.34, .018, .02), chrome, .2, HB + .2, D / 2 + .09); arm.rotation.z = .5; g.add(arm);
  // title strips, buttons, coin slot, grille
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) g.add(mesh(new THREE.PlaneGeometry(.15, .045), M(r % 2 ? 0xd8d8d8 : 0xf0f0f0, { roughness: 1 }), -.44 + c * .176, HB - .18 - r * .06, D / 2 + .006));
  for (let c = 0; c < 10; c++) g.add(mesh(new THREE.BoxGeometry(.06, .05, .03), chrome, -.4 + c * .09, HB - .47, D / 2 + .015));
  g.add(mesh(new THREE.BoxGeometry(.05, .16, .02), chrome, W / 2 - .2, HB - .5, D / 2 + .012));
  for (let i = 0; i < 13; i++) g.add(mesh(new THREE.BoxGeometry(.03, .56, .03), chrome, -.42 + i * .07, .4, D / 2 + .012));
  g.add(mesh(new THREE.PlaneGeometry(W - .4, .6), M(0x3c3c3c, { roughness: 1 }), 0, .4, D / 2 + .004));
  g.add(mesh(new THREE.BoxGeometry(W + .08, .08, D + .08), cab, 0, .04, 0));
  const w = fit(g, 3); w.rotation.y = -.45;
  return w;
}

/* ---------- A string of festival lanterns, for the first Nisei Week ---------- */
function lanterns() {
  const g = new THREE.Group();
  const paper = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 1, emissive: 0x6a6a6a });
  const black = M(0x111111, { roughness: .6 });
  const n = 5, span = 4.2, sagAt = t => -Math.sin(t * Math.PI) * .42;
  const line = []; for (let i = 0; i <= 40; i++) { const t = i / 40; line.push(new THREE.Vector3((t - .5) * span, sagAt(t), 0)); }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), 80, .012, 6), black));
  for (let i = 0; i < n; i++) {
    const t = (i + .5) / n, x = (t - .5) * span, y = sagAt(t) - .52;
    const body = mesh(new THREE.SphereGeometry(.3, 28, 20), paper, x, y, 0); body.scale.y = 1.18; g.add(body);
    for (let r = -3; r <= 3; r++) { const yy = r * .085, rr = Math.sqrt(Math.max(0, .09 - (yy / 1.18) * (yy / 1.18))); const ring = mesh(new THREE.TorusGeometry(rr + .004, .006, 6, 36), M(0x7a7a7a), x, y + yy, 0); ring.rotation.x = Math.PI / 2; g.add(ring); }
    g.add(mesh(new THREE.CylinderGeometry(.12, .12, .05, 20), black, x, y + .36, 0), mesh(new THREE.CylinderGeometry(.12, .12, .05, 20), black, x, y - .36, 0));
    g.add(mesh(new THREE.CylinderGeometry(.005, .005, .16, 4), black, x, y + .46, 0));
    g.add(mesh(new THREE.CylinderGeometry(.004, .02, .22, 6), black, x, y - .5, 0));
  }
  return fit(g, 3.4);
}

/* ---------- Suehiro Cafe's window display: plastic food models ---------- */
function sampuru() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(2.6, .06, 1.6), M(0x2a2a2a, { roughness: .7 }), 0, 0, 0));
  // a bowl of noodles
  const prof = [[0, 0], [.3, 0], [.36, .04], [.55, .34], [.6, .42], [.57, .42], [.5, .33], [.3, .06], [0, .06]].map(([x, y]) => new THREE.Vector2(x, y));
  const bowl = mesh(new THREE.LatheGeometry(prof, 48), M(0x161616, { roughness: .3, side: THREE.DoubleSide }), -.55, .03, 0); g.add(bowl);
  g.add(mesh(new THREE.CylinderGeometry(.52, .5, .02, 40), M(0x8f8f8f, { roughness: .35 }), -.55, .37, 0));          // broth
  for (let i = 0; i < 7; i++) { const nd = mesh(new THREE.TorusGeometry(.12 + (i % 3) * .05, .016, 6, 28), M(0xe9e9e9, { roughness: .8 }), -.6 + (i % 3) * .07, .385 + i * .004, -.08 + (i % 4) * .05); nd.rotation.set(Math.PI / 2, 0, i); g.add(nd); }
  const egg = mesh(new THREE.SphereGeometry(.11, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xfafafa, { roughness: .6 }), -.3, .385, .2); egg.scale.set(1, .5, 1.3); g.add(egg);
  g.add(mesh(new THREE.CylinderGeometry(.05, .05, .012, 16), M(0x9a9a9a), -.3, .443, .2));
  const nori = mesh(new THREE.BoxGeometry(.22, .3, .008), M(0x0a0a0a, { roughness: .9 }), -.82, .5, -.22); nori.rotation.set(-.3, .4, 0); g.add(nori);
  [.0, .035].forEach((z, i) => { const st = mesh(new THREE.CylinderGeometry(.012, .008, 1.25, 6), M(0xcfcfcf, { roughness: .7 }), -.5, .47, .44 + z); st.rotation.z = Math.PI / 2 + .04 * (i ? 1 : -1); g.add(st); });
  // a plate of gyoza and a rice bowl
  g.add(mesh(new THREE.CylinderGeometry(.42, .34, .04, 40), M(0xf3f3f3, { roughness: .4 }), .62, .05, .28));
  for (let i = 0; i < 5; i++) { const gy = mesh(new THREE.SphereGeometry(.1, 16, 10), M(0xdcdcdc, { roughness: .7 }), .4 + i * .11, .11, .28); gy.scale.set(.55, .55, 1.5); gy.rotation.y = .25; g.add(gy); }
  const rice = [[0, 0], [.14, 0], [.26, .2], [.24, .2], [.13, .03], [0, .03]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(mesh(new THREE.LatheGeometry(rice, 36), M(0x1c1c1c, { roughness: .35, side: THREE.DoubleSide }), .7, .03, -.38));
  const mound = mesh(new THREE.SphereGeometry(.22, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffffff, { roughness: 1 }), .7, .2, -.38); mound.scale.y = .5; g.add(mound);
  // little price tags
  [[-.55, .72], [.62, .78], [.7, -.02]].forEach(([x, z]) => { const tag = mesh(new THREE.BoxGeometry(.3, .12, .01), M(0xf2f2f2, { roughness: 1 }), x, .1, z); tag.rotation.x = -.5; g.add(tag); });
  const w = fit(g, 3); w.rotation.x = .8;
  return w;
}

/* ---------- The "Save Little Tokyo" banner, unrolled from a rooftop ---------- */
function banner() {
  const g = new THREE.Group();
  const c = document.createElement('canvas'); c.width = 512; c.height = 1280;
  const x = c.getContext('2d');
  x.fillStyle = '#eceae4'; x.fillRect(0, 0, 512, 1280);
  x.fillStyle = '#0c0c0c'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '700 150px "Geist", "Helvetica Neue", Helvetica, Arial, sans-serif';
  ['SAVE', 'LITTLE', 'TOKYO'].forEach((wd, i) => {
    const w = x.measureText(wd).width, s = Math.min(1, 430 / w);
    x.save(); x.translate(256, 290 + i * 350); x.scale(s, 1.5); x.fillText(wd, 0, 0); x.restore();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const cloth = new THREE.PlaneGeometry(1.3, 3.25, 16, 40), p = cloth.attributes.position;
  for (let i = 0; i < p.count; i++) { const yy = p.getY(i), xx = p.getX(i); p.setZ(i, Math.sin(yy * 2.4 + xx * 1.5) * .05 * (1.7 - yy) * .5); }
  cloth.computeVertexNormals();
  g.add(mesh(cloth, new THREE.MeshStandardMaterial({ map: t, roughness: 1, side: THREE.DoubleSide }), 0, 0, .06));
  // the roof edge it hangs from, and the brick wall behind
  g.add(mesh(new THREE.BoxGeometry(2.6, .16, .5), M(0x8a8a8a, { roughness: 1 }), 0, 1.7, -.12));
  const wall = mesh(new THREE.BoxGeometry(2.6, 3.4, .1), M(0x4e4e4e, { roughness: 1 }), 0, -.08, -.1); g.add(wall);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) g.add(mesh(new THREE.PlaneGeometry(.34, .5), M(0x161616, { roughness: .3 }), (k ? 1 : -1) * 1.0, .9 - r * 1.0, -.045));
  const w = fit(g, 3.2); w.rotation.y = -.4;
  return w;
}

const BUILDERS = { camera, wire, saw, mochi, cookie, reel, sugar, mimeo, book, negatives, knot, shuttle, monument, lantern, chopsuey, ireicho, barrack, tree, sax, jukebox, lanterns, sampuru, banner };

export function buildModel(key) {
  const fn = BUILDERS[key];
  return fn ? fn() : null;
}
export const MODEL_KEYS = Object.keys(BUILDERS);
