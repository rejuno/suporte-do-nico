
import * as THREE from "three";
const still = document.documentElement.hasAttribute("data-reduce-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.getElementById("orni"), turn = document.getElementById("turn");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a90, 1.9));
const sun = new THREE.DirectionalLight(0xfff0dc, 2.4); sun.position.set(4, 7, 5); scene.add(sun);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9 });
function paint(geo, color, under) {
  const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
  const p = g.attributes.position, n = g.attributes.normal, out = [], c = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) {
    c.set(under && n.getY(i) < -0.35 ? under : color).offsetHSL(0, 0, (rnd() - 0.5) * 0.05);
    for (let k = 0; k < 3; k++) out.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(out, 3)); return new THREE.Mesh(g, mat);
}
function loft(rings, sides, color, under) {
  const v = [], at = (r, s) => { const a = (s + 0.5) / sides * Math.PI * 2, [z, y, w, h] = rings[r]; const c = Math.min(w, h) * 0.22, x = Math.cos(a), u = Math.sin(a); return [Math.sign(x) * (Math.abs(x) > 0.5 ? w : w - c), y + Math.sign(u) * (Math.abs(u) > 0.5 ? h : h - c), z]; };
  for (let r = 0; r < rings.length - 1; r++) for (let s = 0; s < sides; s++) {
    const a = at(r, s), b = at(r, s + 1), c = at(r + 1, s), d = at(r + 1, s + 1); v.push(...a, ...b, ...c, ...b, ...d, ...c);
  }
  const e = rings.length - 1, m0 = [0, rings[0][1], rings[0][0]], m1 = [0, rings[e][1], rings[e][0]];
  for (let s = 0; s < sides; s++) v.push(...m0, ...at(0, s + 1), ...at(0, s), ...m1, ...at(e, s), ...at(e, s + 1));
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); return paint(g, color, under);
}
const FUR = 0x2f8f95, BELLY = 0xf1dfc0, BILL = 0xe9826b, TAIL = 0x8a5aa6, FOOT = 0xe9826b, DARK = 0x1b1a20;
const pet = new THREE.Group(); const land = new THREE.Group(); scene.add(pet); pet.add(land);
const body = new THREE.Group(); pet.add(body); const LOW = 0;
body.add(loft([[-1.3, 0.86, 0.5, 0.36], [-1.12, 0.84, 0.66, 0.47], [-0.4, 0.84, 0.7, 0.5], [0.35, 0.86, 0.7, 0.5], [0.8, 0.92, 0.62, 0.46]], 8, FUR, BELLY));
const head = new THREE.Group(); head.position.set(0, 1.3, 0.72); head.scale.setScalar(1.18); body.add(head);
head.add(loft([[-0.42, 0, 0.5, 0.42], [-0.3, 0.02, 0.6, 0.5], [0.45, 0.02, 0.6, 0.5], [0.58, 0, 0.52, 0.42]], 8, FUR));
const bill = loft([[0.5, -0.1, 0.46, 0.13], [0.85, -0.12, 0.54, 0.11], [1.06, -0.13, 0.54, 0.1], [1.14, -0.13, 0.46, 0.07]], 8, BILL); head.add(bill);
const jaw = loft([[0.5, -0.3, 0.4, 0.07], [0.95, -0.31, 0.44, 0.06], [1.02, -0.31, 0.36, 0.04]], 8, 0xb9574f); head.add(jaw);
const eyes = [];
for (const s of [-1, 1]) {
  const eye = new THREE.Group(); eye.position.set(s * 0.335, 0.25, 0.53); eye.rotation.y = s * 0.12;
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.125, 1), new THREE.MeshStandardMaterial({ color: 0x17131c, roughness: 0.25, flatShading: true }));
  const glint = new THREE.Mesh(new THREE.OctahedronGeometry(0.035), new THREE.MeshBasicMaterial({ color: 0xffffff })); glint.position.set(0.02, 0.05, 0.1);
  eye.add(ball, glint); head.add(eye); eyes.push(eye);
  const nose = new THREE.Mesh(new THREE.OctahedronGeometry(0.035), new THREE.MeshBasicMaterial({ color: 0x8c3f35 })); nose.position.set(s * 0.14, -0.01, 0.98); head.add(nose);
}
const box = (g, w, h, d, x, y, z, c) => { const m = paint(new THREE.BoxGeometry(w, h, d), c); m.position.set(x, y, z); g.add(m); return m; };
const lens = new THREE.MeshBasicMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.13, depthWrite: false });
for (const s of [-1, 1]) {
  const x = s * 0.335;
  box(head, 0.54, 0.055, 0.06, x, 0.45, 0.7, DARK); box(head, 0.54, 0.055, 0.06, x, 0.065, 0.7, DARK);
  for (const k of [-1, 1]) box(head, 0.055, 0.44, 0.06, x + k * 0.2425, 0.2575, 0.7, DARK);
  box(head, 0.045, 0.06, 0.72, s * 0.625, 0.36, 0.37, DARK);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.34), lens); glass.position.set(x, 0.2575, 0.69); head.add(glass);
}
box(head, 0.14, 0.055, 0.06, 0, 0.32, 0.7, DARK);
const tail = new THREE.Group(); tail.position.set(0, 0.86, -1.2); body.add(tail);
tail.add(loft([[0.1, 0, 0.32, 0.16], [-0.3, 0, 0.5, 0.13], [-0.95, 0.06, 0.54, 0.12], [-1.1, 0.08, 0.44, 0.1]], 8, TAIL));
const web = [[-0.32, 0.36], [-0.16, 0.32], [-0.1, 0.46], [0, 0.36], [0.1, 0.46], [0.16, 0.32], [0.32, 0.36], [0.13, -0.1]];
const paw = (size, color) => { const w = new THREE.Shape(); w.moveTo(-0.13, -0.1); web.forEach(q => w.lineTo(...q)); const m = paint(new THREE.ExtrudeGeometry(w, { depth: 0.12, bevelEnabled: false }), color); m.scale.setScalar(size); return m; };
const legs = [];
for (const [x, z, a] of [[0.48, 0.5, 0.15], [-0.48, 0.5, -0.15], [0.48, -0.85, 0.15], [-0.48, -0.85, -0.15]]) {
  const leg = new THREE.Group(); leg.position.set(x, 0.42, z); const up = paint(new THREE.BoxGeometry(0.34, 0.42, 0.36), FUR); up.position.y = -0.13;
  const foot = paw(0.95, FOOT); foot.rotation.x = Math.PI / 2; foot.position.set(0, -0.3, 0.1); const f = new THREE.Group(); f.rotation.y = a; f.add(foot); leg.add(up, f); body.add(leg); legs.push(leg);
}
const base = paint(new THREE.CylinderGeometry(2.8, 2.5, 0.3, 12), 0x79a98f); base.position.y = -0.15; land.add(base);
for (const [x, z, r] of [[-1.75, 1.2, 0.22], [1.75, -1.35, 0.28], [1.35, -1.75, 0.17]]) { const k = paint(new THREE.DodecahedronGeometry(r), 0xa9a4b5); k.position.set(x, r * 0.5, z); land.add(k); }
const WORDS = { rest: ["Descansando"], work: ["Preparando"], wait: ["Esperando", "o aval"], done: ["Pronto"] };
const INK = { rest: "#4a5f8a", work: "#6a4a94", wait: "#8a5200", done: "#1f7350" };
const sheet = document.createElement("canvas"); sheet.width = 640; sheet.height = 400;
const pen = sheet.getContext("2d"), words = new THREE.CanvasTexture(sheet); words.colorSpace = THREE.SRGBColorSpace; words.anisotropy = 8;
const sign = new THREE.Group(); sign.rotation.y = -0.2; sign.scale.setScalar(0.7); sign.position.set(1.8, 0, 1.15); const board = new THREE.Group(); board.position.y = 1.5; sign.add(board); land.add(sign);
const post = box(sign, 0.15, 1.5, 0.08, 0, 0.7, 0, 0x855533); box(board, 1.66, 1.08, 0.1, 0, 0, 0, 0xa8713f);
const face = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9375), new THREE.MeshBasicMaterial({ map: words })); face.position.z = 0.056; const back = face.clone(); back.position.z = -0.056; back.rotation.y = Math.PI; board.add(face, back);
for (const [x, z, h] of [[-0.17, 0.08, 0.26], [0.16, 0.1, 0.2], [0.05, 0.16, 0.15]]) { const g = paint(new THREE.ConeGeometry(0.07, h, 4), 0x5d8f74); g.position.set(x, h / 2, z); sign.add(g); }
function write(t) {
  const lines = WORDS[state], ink = INK[state]; pen.fillStyle = "#fffaf0"; pen.fillRect(0, 0, 640, 400);
  pen.fillStyle = pen.strokeStyle = ink; pen.lineWidth = 26; pen.lineJoin = "miter"; pen.lineCap = "butt"; pen.save(); pen.translate(320, lines.length > 1 ? 88 : 130); pen.scale(lines.length > 1 ? 0.8 : 1, lines.length > 1 ? 0.8 : 1);
  if (state === "rest") { pen.beginPath(); pen.moveTo(-20, -70); pen.lineTo(-62, -30); pen.lineTo(-62, 24); pen.lineTo(-24, 64); pen.lineTo(30, 64); pen.lineTo(62, 28); pen.lineTo(12, 26); pen.lineTo(-20, -14); pen.fill(); }
  if (state === "work") for (const i of [-1, 0, 1]) { const s = 20 + 9 * Math.sin(t * 4 - i * 0.9); pen.beginPath(); for (let k = 0; k < 6; k++) pen.lineTo(i * 82 + Math.cos(k * Math.PI / 3) * s, Math.sin(k * Math.PI / 3) * s); pen.fill(); }
  if (state === "wait") { pen.rotate(Math.sin(t * 1.5) * 0.3); pen.beginPath(); pen.moveTo(-52, -74); pen.lineTo(52, -74); pen.lineTo(-52, 74); pen.lineTo(52, 74); pen.closePath(); pen.fill(); }
  if (state === "done") { pen.beginPath(); pen.moveTo(-70, 0); pen.lineTo(-18, 50); pen.lineTo(72, -52); pen.stroke(); }
  pen.restore(); pen.textAlign = "center"; pen.font = "bold 88px system-ui, sans-serif"; lines.forEach((w, i) => pen.fillText(w, 320, lines.length > 1 ? 238 + i * 96 : 310, 590)); words.needsUpdate = true;
}
let state = "rest", since = 0;
const labels = { rest: "descansando", work: "preparando a mudança", wait: "esperando o aval", done: "pronto" };
function size() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; const d = Math.max(8.2, 11.6 / camera.aspect); camera.position.set(0, d * 0.3, d); camera.lookAt(0, 0.95, 0); camera.updateProjectionMatrix(); }
function pose(t) {
  const k = t - since; pet.rotation.y = turn.value * Math.PI / 180;
  write(t); const pop = Math.max(0, 1 - k * 1.6); if (!still) {
    const go = Math.min(1, k / 0.8), ease = 1 - (1 - go) ** 3; post.rotation.y = (ease - 1) * Math.PI * 2; board.rotation.set(0, (ease - 1) * Math.PI * 2, Math.sin(t * 1.7) * 0.05); board.position.y = 1.5 + Math.abs(Math.sin(k * 8)) * pop * 0.22;
    if (state === "work") board.rotation.z = Math.sin(t * 10) * 0.045;
    if (state === "wait") board.rotation.z = Math.sin(t * 2.2) * 0.13;
    if (state === "done") board.position.y += Math.abs(Math.sin(t * 3.5)) * 0.09;
  }
  body.position.y = LOW + Math.sin(t * 1.8) * 0.02; head.rotation.set(0, 0, 0); tail.rotation.set(Math.sin(t * 1.4) * 0.08, 0, 0); jaw.rotation.x = 0;
  legs.forEach(l => l.rotation.set(0, 0, 0));
  const blink = t % 3.7 > 3.55 ? 0.12 : 1; eyes.forEach(e => e.scale.y = blink);
  if (state === "rest") head.rotation.y = Math.sin(t * 0.6) * 0.18;
  if (state === "work") { head.rotation.x = 0.12 + Math.sin(t * 5) * 0.05; legs[0].rotation.x = -0.25 + Math.sin(t * 10) * 0.25; legs[1].rotation.x = -0.25 - Math.sin(t * 10) * 0.25; }
  if (state === "wait") { head.rotation.set(-0.1, 0, Math.sin(t * 1.1) * 0.12); legs[0].rotation.x = -Math.max(0, Math.sin(t * 4)) * 0.3; }
  if (state === "done") { body.position.y = LOW + Math.abs(Math.sin(Math.min(k, 1.57) * 4)) * 0.28; tail.rotation.x = Math.sin(t * 9) * 0.22; jaw.rotation.x = 0.1; legs[0].rotation.set(-1.5, 0, 0.45 + Math.sin(t * 7) * 0.25); }
}
function draw(ms) { pose(still ? 1 : ms / 1000); renderer.render(scene, camera); }
const refresh = () => { if (still) draw(0); };
document.querySelectorAll("button[data-s]").forEach(b => b.onclick = () => {
  state = b.dataset.s; since = performance.now() / 1000;
  document.querySelectorAll("button[data-s]").forEach(o => o.setAttribute("aria-pressed", o === b));
  canvas.setAttribute("aria-label", "Ornitorrinco low poly " + labels[state]); refresh();
});
let from = null;
canvas.onpointerdown = e => { from = [e.clientX, +turn.value]; canvas.setPointerCapture(e.pointerId); };
canvas.onpointermove = e => { if (from) { turn.value = ((from[1] + (e.clientX - from[0]) * 0.6 + 540) % 360 + 360) % 360 - 180; refresh(); } };
canvas.onpointerup = canvas.onpointercancel = () => from = null; turn.oninput = refresh;
new ResizeObserver(() => { size(); refresh(); }).observe(canvas); size();
if (still) draw(0); else renderer.setAnimationLoop(draw);
