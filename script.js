import * as THREE from 'three';

const SHER = 'archa archa, jon archa,yaproqlari ninacha ,atrofingda aylanib,qoshiq aytadi barcha!';

document.querySelectorAll('.hud-card,.hud-controls').forEach(e => e.style.display = 'none');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x131c40);
scene.fog = new THREE.Fog(0x26355e, 80, 330);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 900);
camera.rotation.order = 'YXZ';
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xcfdcff, 0x26305a, 1.7));
const moon = new THREE.DirectionalLight(0xdbe6ff, 1.2);
moon.position.set(60, 90, 40);
scene.add(moon);

const flat = c => new THREE.MeshStandardMaterial({ color: c, flatShading: true });
const basic = c => new THREE.MeshBasicMaterial({ color: c });
const snow = flat(0xeaf2ff), wood = flat(0x8a4a2b), dark = flat(0x222a3d), leaf = flat(0x1d6b4c);
const red = flat(0xd62839), skin = flat(0xffd3b0), gold = flat(0xffc933), ice = flat(0x7dd3fc), win = basic(0xffc45c);
const colors = [0xff4d4d, 0xffd93d, 0x4dff88, 0x4dc3ff];
const lights = colors.map(basic);

const group = (x, y, z, p = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const mesh = (geo, m, x, y, z, p = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o; };
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cone = (r, h, s, m, x, y, z, p) => mesh(new THREE.ConeGeometry(r, h, s), m, x, y, z, p);
const ball = (r, m, x, y, z, p) => mesh(new THREE.SphereGeometry(r, 8, 8), m, x, y, z, p);
function label(text, x, y, z, p = scene) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#fde047'; g.fillRect(0, 0, 512, 64);
  g.fillStyle = '#111'; g.font = 'bold 32px sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 43);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c) }));
  s.scale.set(7, 0.9, 1); s.position.set(x, y, z); p.add(s);
}
const solids = [], keep = [];
const solid = (x, z, r) => solids.push({ x, z, r });
const reserve = (x, z, r) => keep.push({ x, z, r });
const near = (p, x, z, r) => Math.hypot(p.x - x, p.z - z) < r;

// Yer, yo'l, tog'lar
box(800, 1, 800, flat(0xaebfe0), 0, -0.5, 0);
box(240, 0.1, 12, dark, 0, 0.02, 0);
box(12, 0.1, 230, dark, 0, 0.04, 0);
function mountain(x, z, r, h) {
  cone(r, h, 7, flat(0x66769c), x, h / 2, z);
  cone(r * 0.42, h * 0.4, 7, snow, x, h * 0.81, z);
}
for (let i = 0; i < 26; i++) {
  const a = i / 26 * Math.PI * 2;
  mountain(Math.cos(a) * 265, Math.sin(a) * 265, 44, 55 + i % 4 * 14);
}
mountain(0, -145, 24, 42); solid(0, -145, 22);
label("Qorbobo uyi — tog' orqasida ↑", 0, 6, -112);

function tree(x, z, s = 1) {
  const g = group(x, 0, z); g.scale.setScalar(s);
  box(0.8, 1.6, 0.8, wood, 0, 0.8, 0, g);
  [[2.8, 3, 2.8], [2.2, 2.6, 4.4], [1.5, 2.2, 5.9]].forEach(([r, h, y], i) => {
    cone(r, h, 8, leaf, 0, y, 0, g);
    cone(r * 0.66, h * 0.6, 8, snow, 0, y + h * 0.21, 0, g);
    for (let k = 0; k < 4; k++) ball(0.18, lights[(k + i) % 4], Math.cos(k * 1.57 + i) * r * 0.8, y - h * 0.3, Math.sin(k * 1.57 + i) * r * 0.8, g);
  });
  ball(0.35, lights[1], 0, 7.3, 0, g);
  solid(x, z, 1.5 * s);
}

// Kirsa bo'ladigan uylar
const houses = [];
function house(x, z) {
  const d = z > 0 ? -1 : 1;
  const g = group(x, 0, z); g.rotation.y = d > 0 ? 0 : Math.PI;
  box(12, 0.2, 10, gold, 0, 0.05, 0, g);
  box(12, 5, 0.5, wood, 0, 2.5, -5, g);
  [-6, 6].forEach(w => box(0.5, 5, 10, wood, w, 2.5, 0, g));
  [-4, 4].forEach(w => { box(4, 5, 0.5, wood, w, 2.5, 5, g); box(2, 2, 0.1, win, w, 2.8, 5.3, g); });
  box(4, 1, 0.5, wood, 0, 4.5, 5, g);
  box(3, 0.8, 2, red, -3.5, 0.5, -3.5, g);
  const roof = cone(9.5, 4, 4, snow, 0, 7, 0, g); roof.rotation.y = Math.PI / 4;
  for (let k = -6; k <= 6; k++) ball(0.18, lights[(k + 8) % 4], k, 5, 5.4, g);
  for (let v = -6; v <= 6; v += 1.2) {
    solid(x + v, z - 5 * d, 0.6);
    if (Math.abs(v) > 2.5) solid(x + v, z + 5 * d, 0.6);
  }
  for (let v = -5; v <= 5; v += 1.2) { solid(x - 6, z + v, 0.6); solid(x + 6, z + v, 0.6); }
  houses.push({ x, z, d, roof, visited: false });
  reserve(x, z, 10);
}
const houseX = [-70, -45, -22, 22, 45, 70];
houseX.forEach(x => { house(x, -18); house(x, 18); });

// Qorbobo uyi va qop
const sh = group(0, 0, -188);
box(18, 8, 1, red, 0, 4, -7, sh);
[-9, 9].forEach(x => box(1, 8, 14, red, x, 4, 0, sh));
[-6, 6].forEach(x => box(6, 8, 1, red, x, 4, 7, sh));
const shRoof = cone(14, 6, 4, snow, 0, 11, 0, sh); shRoof.rotation.y = Math.PI / 4;
ball(2.4, red, 0, 2.2, -2, sh).scale.y = 1.2;
ball(0.8, gold, 0, 5.2, -2, sh);
label("Qorbobo uyi", 0, 16, 0, sh);
for (let v = -8; v <= 8; v += 1.5) {
  solid(v, -195, 0.8); if (Math.abs(v) > 3.5) solid(v, -181, 0.8);
  if (Math.abs(v) < 7) { solid(-9, -188 + v, 0.8); solid(9, -188 + v, 0.8); }
}
reserve(0, -165, 35);

// Fonarlar
[-84, -58, -34, -10, 10, 34, 58, 84].forEach(p => [[p, 7.5], [p, -7.5], [7.5, p], [-7.5, p]].forEach(([x, z]) => {
  box(0.3, 5, 0.3, dark, x, 2.5, z); box(0.9, 0.9, 0.9, win, x, 5.3, z); solid(x, z, 0.3);
}));

// Odam va Qorbobo
function person(shirt, s = 1) {
  const g = group(0, 0, 0); g.scale.setScalar(s);
  const m = flat(shirt);
  box(1.3, 1.4, 0.7, m, 0, 1.8, 0, g);
  box(0.9, 0.9, 0.9, skin, 0, 2.95, 0, g);
  [-0.2, 0.2].forEach(x => box(0.12, 0.12, 0.05, dark, x, 3.1, 0.47, g));
  cone(0.6, 0.8, 8, m, 0, 3.8, 0, g);
  const limbs = [[-0.88, 2.45, m], [0.88, 2.45, m], [-0.33, 1.15, dark], [0.33, 1.15, dark]].map(([x, y, c]) => {
    const l = group(x, y, 0, g); box(0.45, 1.15, 0.45, c, 0, -0.55, 0, l); return l;
  });
  return { g, limbs };
}
const santa = person(0xd62839, 1.15), S = santa.g, pos = S.position;
pos.set(0, 0, 10);
box(1, 0.7, 0.25, snow, 0, 2.5, 0.52, S);
box(0.7, 0.18, 0.3, snow, 0, 2.85, 0.55, S);
box(1.05, 0.25, 1.05, snow, 0, 3.45, 0, S);
ball(0.22, snow, 0, 4.25, 0, S);
box(1.36, 0.25, 0.76, dark, 0, 1.5, 0, S);
box(0.35, 0.3, 0.1, gold, 0, 1.5, 0.42, S);
box(1.4, 0.25, 0.8, snow, 0, 1.12, 0, S);
box(0.22, 1.2, 0.08, snow, 0, 2, 0.38, S);
ball(0.75, wood, 0, 2.1, -0.95, S);
santa.limbs.forEach((l, i) => {
  box(0.55, 0.3, 0.55, i < 2 ? snow : dark, 0, -1.05, 0, l);
  if (i < 2) box(0.4, 0.3, 0.4, leaf, 0, -1.3, 0, l);
});

// Bolalar va o'yin joylari
const names = ('Aziz Madina Jasur Laylo Timur Zarina Sardor Kamola Bekzod Dilnoza Javohir Malika Sanjar Robiya Otabek Shahlo ' +
  'Diyor Sevara Rustam Nigora Ulugbek Munisa Bobur Nodira Akmal Gulnoza Farrux Asal Doston Iroda Sherzod Feruza Umid').split(' ');
const kids = [];
function addKid(x, z, mode) {
  const i = kids.length, p = person(colors[i % 4], 0.75);
  p.g.position.set(x, 0, z);
  label(names[i], 0, 5, 0, p.g);
  kids.push({ ...p, name: names[i], home: { x, z }, mode, done: false });
  return kids[i];
}
function zone(x, z, title, mode) {
  label(title, x, 8, z);
  for (let k = 0; k < 3; k++) addKid(x + Math.cos(k * 2.1) * 5, z + Math.sin(k * 2.1) * 5, mode);
  reserve(x, z, 14);
}
const launchers = [[-90, -55], [90, -55], [100, 35]];
launchers.forEach(([x, z]) => { box(1.6, 2.4, 1.6, red, x, 1.2, z); solid(x, z, 1.4); zone(x, z, 'Salyut', 'fire'); });
[[-52, 75], [35, 75]].forEach(([x, z]) => {
  [[1.6, 1.4], [1.1, 3.6], [0.75, 5.2]].forEach(([r, y]) => ball(r, snow, x, y, z));
  cone(0.15, 0.8, 8, gold, x, 5.2, z + 1).rotation.x = Math.PI / 2;
  solid(x, z, 1.8); zone(x, z, 'Qorbola yasash', 'snow');
});
const ski = { x: 75, z: 90 };
const height = (x, z) => Math.max(0, 8 * (1 - Math.hypot(x - ski.x, z - ski.z) / 22));
cone(22, 8, 32, snow, ski.x, 4, ski.z);
zone(ski.x, ski.z, "Chang'i", 'ski');
mesh(new THREE.CylinderGeometry(13, 13, 0.2, 40), ice, 100, 0.1, -10);
zone(100, -10, 'Muz uchish', 'ice');
houses.forEach(h => h.kid = addKid(h.x + 2.5, h.z - 2.5 * h.d, 'home'));

// Atraksionlar
const wheel = group(40, 16, -50);
mesh(new THREE.TorusGeometry(12, 0.35, 8, 40), lights[0], 0, 0, 0, wheel);
for (let i = 0; i < 8; i++) {
  const a = i * Math.PI / 4;
  box(0.2, 24, 0.2, snow, 0, 0, 0, wheel).rotation.z = a;
  box(2, 1, 2, lights[i % 4], Math.cos(a) * 12, Math.sin(a) * 12, 0, wheel);
}
const carousel = group(-40, 0, 45);
box(1, 7, 1, gold, 0, 3.5, 0, carousel);
cone(8, 3.5, 16, red, 0, 8, 0, carousel);
for (let i = 0; i < 8; i++) {
  const h = group(Math.cos(i * Math.PI / 4) * 5, 2, Math.sin(i * Math.PI / 4) * 5, carousel);
  h.rotation.y = -i * Math.PI / 4;
  box(1, 0.9, 2, snow, 0, 0, 0, h); box(0.6, 1.1, 0.6, snow, 0, 0.7, 1, h); box(0.15, 5, 0.15, gold, 0, 1.5, 0, h);
}
const riders = [];
for (let k = 0; k < 3; k++) {
  const a = k * Math.PI / 2, f = person(colors[k], 0.55), c = person(colors[k + 1], 0.55);
  wheel.add(f.g); f.g.position.set(Math.cos(a + Math.PI) * 12, Math.sin(a + Math.PI) * 12, 0);
  carousel.add(c.g); c.g.position.set(Math.cos(a + Math.PI / 4) * 5, 1.2, Math.sin(a + Math.PI / 4) * 5);
  riders.push(f.g);
}
[[40, -50, 'Charxpalak'], [-40, 45, 'Otli atraksion']].forEach(([x, z, t]) => { label(t + ' (E)', x, 11, z + 9); solid(x, z, 7); reserve(x, z, 16); });

// Bosh archa, odamlar, o'rmon
tree(-80, 75, 3); reserve(-80, 75, 16);
const crowd = [];
for (let i = 0; i < 28; i++) {
  const a = i / 28 * Math.PI * 2, r = 10 + i % 2 * 2.5, p = person(colors[i % 4], i % 3 ? 0.75 : 0.95);
  p.g.position.set(-80 + Math.cos(a) * r, 0, 75 + Math.sin(a) * r);
  p.g.lookAt(-80, 0, 75); crowd.push(p);
}
for (let i = 0; i < 200; i++) {
  const x = Math.sin(i * 12.9) * 135, z = Math.cos(i * 7.3) * 135;
  if (Math.abs(x) < 12 || Math.abs(z) < 30 || keep.some(k => Math.hypot(x - k.x, z - k.z) < k.r + 3)) continue;
  tree(x, z, i % 5 ? 1 : 1.7);
}

// Qor va salyut
const flakes = new Float32Array(9000).map((_, i) => i % 3 === 1 ? Math.random() * 60 : (Math.random() - 0.5) * 400);
const flakeGeo = new THREE.BufferGeometry();
flakeGeo.setAttribute('position', new THREE.BufferAttribute(flakes, 3));
scene.add(new THREE.Points(flakeGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35 })));
const sparks = [], sparkGeo = new THREE.SphereGeometry(0.3, 6, 6);
function firework() {
  launchers.forEach(([x, z], n) => {
    for (let i = 0; i < 16; i++) {
      const o = mesh(sparkGeo, lights[n], x, 28, z);
      sparks.push({ o, v: new THREE.Vector3().randomDirection().multiplyScalar(11), life: 1.4 });
    }
  });
}

// Interfeys
function ui(style, html = '') {
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;z-index:20;color:#fff;font:700 15px sans-serif;text-shadow:0 2px 6px #000;' + style;
  d.innerHTML = html; document.body.appendChild(d); return d;
}
const panel = 'left:50%;top:50%;transform:translate(-50%,-50%);background:#0f172af2;padding:20px;border-radius:14px;display:none;line-height:1.8;';
const hud = ui('left:16px;top:12px;');
const banner = ui('left:50%;bottom:40px;transform:translateX(-50%);font-size:22px;text-align:center;width:80%;');
const guide = ui(panel, `📖 QO‘LLANMA<br>W A S D — oldinga, chapga, orqaga, o‘ngga<br>Sichqoncha chap tugmasi — kamerani yoqish (Esc — chiqish)<br>
Shift — 2 barobar tez yurish<br>V — tezlik darajasi: 1x, 2x, 3x<br>E — qopdan 1 ta sovg‘a, atraksionga chiqish/tushish<br>E ikki marta — hamma sovg‘ani olish<br>
T — bolaga sovg‘a berish<br>L — bolalar ro‘yxati<br>U — 1-shaxs yoki 3-shaxs ko‘rinishi<br>X — xarita<br>C — sandiq<br>J — qo‘llanmani ochish/yopish`);
const board = ui(panel + 'columns:3;width:480px;'), chest = ui(panel);
const toggle = e => e.style.display = e.style.display === 'none' ? 'block' : 'none';
const btn = ui('right:16px;top:14px;background:#d62839;padding:10px 16px;border-radius:10px;cursor:pointer;', '📖 Qo‘llanma (J)');
btn.onclick = () => toggle(guide);
const map = document.createElement('canvas'); map.width = map.height = 500;
map.style.cssText = 'position:fixed;z-index:21;left:50%;top:50%;transform:translate(-50%,-50%);max-height:90vh;display:none;background:#0b172a;';
document.body.appendChild(map);

let bannerTime = 0;
function say(text, pitch = 1) {
  banner.textContent = text; bannerTime = 4;
  const u = new SpeechSynthesisUtterance(text);
  const v = speechSynthesis.getVoices().find(v => /^uz/.test(v.lang)) || speechSynthesis.getVoices().find(v => /^tr/.test(v.lang));
  if (v) u.voice = v;
  u.pitch = pitch; speechSynthesis.speak(u);
}

const keys = {};
let yaw = 0, pitch = -0.3, first = false, speed = 1, gifts = 0, stock = kids.length;
let lastE = 0, active = null, wait = 5, patience = 0, talking = false, ride = null;
function refresh() {
  const left = kids.filter(k => !k.done);
  board.innerHTML = `<div>Qolgan bolalar: ${left.length}</div>` + left.map(k => `<div>🧒 ${k.name}</div>`).join('');
  chest.innerHTML = `🧺 Sandiq<br>Qo‘lingizda: ${gifts} ta sovg‘a<br>Qopda: ${stock} ta`;
}
refresh();
function give(k) {
  gifts--; k.done = true;
  box(0.8, 0.8, 0.8, lights[0], 0, 1.7, 0.8, k.g);
  say(`${k.name}: Rahmat!`, 1.8); refresh();
}
function visit(h) {
  const k = h.kid; h.visited = true; talking = true;
  const lines = [[`${k.name}: Menga sovg‘a bormi?`, 1.8], ['Qorbobo: She’r aytib bersang, olasan!', 0.5], [`${k.name}: ${SHER}`, 1.8]];
  lines.forEach(([t, p], i) => setTimeout(() => say(t, p), i * 3500));
  setTimeout(() => {
    if (gifts) give(k);
    else { say('Qorbobo: Sovg‘ani uyimdan olib kelaman!', 0.5); h.visited = false; }
    talking = false;
  }, 13000);
}

addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.repeat) return;
  if (e.code === 'KeyJ') toggle(guide);
  if (e.code === 'KeyL') toggle(board);
  if (e.code === 'KeyC') toggle(chest);
  if (e.code === 'KeyX') toggle(map);
  if (e.code === 'KeyU') first = !first;
  if (e.code === 'KeyV') speed = speed % 3 + 1;
  if (e.code === 'KeyT' && active && active.g.position.distanceTo(pos) < 6) {
    if (!gifts) return say('Avval Qorbobo uyidan sovg‘a oling!', 0.5);
    give(active); active = null; wait = 5;
  }
  if (e.code !== 'KeyE') return;
  if (ride) { pos.set(ride === 'f' ? 40 : -40, 0, ride === 'f' ? -38 : 56); ride = null; }
  else if (near(pos, 0, -188, 10)) {
    const now = performance.now(), n = now - lastE < 600 ? stock : Math.min(1, stock);
    lastE = now; gifts += n; stock -= n; refresh();
    say(n ? `${n} ta sovg‘a olindi!` : 'Qop bo‘sh!', 0.5);
  } else if (near(pos, 40, -50, 14)) ride = 'f';
  else if (near(pos, -40, 45, 12)) ride = 'c';
});
addEventListener('keyup', e => keys[e.code] = false);
renderer.domElement.addEventListener('click', () => renderer.domElement.requestPointerLock());
addEventListener('mousemove', e => {
  if (document.pointerLockElement !== renderer.domElement) return;
  yaw -= e.movementX * 0.003;
  pitch = Math.max(-1.2, Math.min(0.6, pitch - e.movementY * 0.003));
});
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

function drawMap() {
  const g = map.getContext('2d'); g.clearRect(0, 0, 500, 500);
  const dot = (x, z, c, r) => { g.fillStyle = c; g.beginPath(); g.arc(250 + x * 1.15, 270 + z * 1.15, r, 0, 7); g.fill(); };
  g.fillStyle = '#334155'; g.fillRect(112, 263, 276, 14); g.fillRect(243, 138, 14, 264);
  houses.forEach(h => dot(h.x, h.z, '#ef4444', 6));
  dot(0, -145, '#66769c', 26); dot(0, -188, '#fde047', 10);
  kids.filter(k => !k.done).forEach(k => dot(k.g.position.x, k.g.position.z, '#f472b6', 3));
  dot(pos.x, pos.z, '#fff', 7);
}
const swing = (p, a) => p.limbs.forEach((l, i) => l.rotation.x = i === 0 || i === 3 ? a : -a);
function walk(p, x, z, v, dt, t) {
  const at = p.g.position, dx = x - at.x, dz = z - at.z, d = Math.hypot(dx, dz), moving = d > 0.3;
  if (moving) {
    const step = Math.min(d, v * dt);
    at.x += dx / d * step; at.z += dz / d * step; p.g.rotation.y = Math.atan2(dx, dz);
  }
  swing(p, moving ? Math.sin(t * 10) * 0.7 : 0);
  at.y = height(at.x, at.z);
}

const clock = new THREE.Clock();
let fireTime = 0;
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;
  wheel.rotation.z += dt * 0.25; carousel.rotation.y += dt * 0.7;
  riders.forEach(r => r.rotation.z = -wheel.rotation.z);

  const inside = houses.find(h => Math.abs(pos.x - h.x) < 5 && Math.abs(pos.z - h.z) < 4);
  const atHome = near(pos, 0, -188, 9);
  houses.forEach(h => h.roof.visible = h !== inside);
  shRoof.visible = !atHome;
  if (inside && !inside.visited && !inside.kid.done && !talking) visit(inside);

  if (ride === 'f') pos.set(40 + Math.cos(wheel.rotation.z) * 12, 14.5 + Math.sin(wheel.rotation.z) * 12, -48.5);
  else if (ride === 'c') pos.set(-40 + Math.cos(carousel.rotation.y) * 5, 1, 45 - Math.sin(carousel.rotation.y) * 5);
  else {
    const f = (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0), r = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
    if (f || r) {
      const dx = -Math.sin(yaw) * f + Math.cos(yaw) * r, dz = -Math.cos(yaw) * f - Math.sin(yaw) * r;
      const v = 11 * speed * (keys.ShiftLeft || keys.ShiftRight ? 2 : 1);
      walk(santa, pos.x + dx * 20, pos.z + dz * 20, v, dt, t);
    } else swing(santa, 0);
    solids.forEach(s => {
      const dx = pos.x - s.x, dz = pos.z - s.z, d = Math.hypot(dx, dz), min = s.r + 0.6;
      if (d < min && d > 0) { pos.x = s.x + dx / d * min; pos.z = s.z + dz / d * min; }
    });
  }

  const busy = inside || atHome || ride || talking;
  if (!active && !busy && (wait -= dt) <= 0) {
    const list = kids.filter(k => !k.done && k.mode !== 'home');
    active = list[0] || null;
    if (active) { active.said = false; patience = 6; kids.push(...kids.splice(kids.indexOf(active), 1)); }
  }
  kids.forEach((k, i) => {
    const at = k.g.position;
    if (k === active && !busy) {
      if (at.distanceTo(pos) > 3.5) return walk(k, pos.x, pos.z, 45, dt, t);
      swing(k, 0);
      if (!k.said) { k.said = true; say(`Men ${k.name}! Menga ham sovg‘a bormi?`, 1.8); }
      if ((patience -= dt) < 0) { active = null; wait = 5; }
    } else if (k.mode === 'home' && inside && inside.kid === k) {
      if (at.distanceTo(pos) > 3) walk(k, pos.x, pos.z, 5, dt, t); else swing(k, 0);
    } else if (k.mode === 'ski' || k.mode === 'ice') {
      const c = k.mode === 'ski' ? ski : { x: 100, z: -10 }, a = t + i * 2;
      walk(k, c.x + Math.cos(a) * 9, c.z + Math.sin(a) * 9, 14, dt, t);
    } else {
      walk(k, k.home.x, k.home.z, 30, dt, t);
      k.limbs[1].rotation.x = -1 + Math.sin(t * 5 + i);
    }
  });
  crowd.forEach((p, i) => p.limbs[1].rotation.x = -2 + Math.sin(t * 4 + i) * 0.5);

  lights.forEach((m, i) => m.color.setHex(Math.sin(t * 4 + i * 1.6) > -0.6 ? colors[i] : 0x445066));
  for (let i = 1; i < flakes.length; i += 3) flakes[i] = flakes[i] < 0 ? 60 : flakes[i] - dt * 4;
  flakeGeo.attributes.position.needsUpdate = true;
  if ((fireTime += dt) > 2.5) { fireTime = 0; firework(); }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.o.position.addScaledVector(s.v, dt);
    if ((s.life -= dt) < 0) { scene.remove(s.o); sparks.splice(i, 1); }
  }

  S.visible = !first;
  if (first) { camera.position.set(pos.x, pos.y + 3.4, pos.z); camera.rotation.set(pitch, yaw, 0); }
  else {
    const close = inside || atHome, d = close ? 6 : 14 * Math.cos(pitch);
    camera.position.set(pos.x + Math.sin(yaw) * d, close ? 11 : Math.max(1.5, pos.y + 3 - Math.sin(pitch) * 14), pos.z + Math.cos(yaw) * d);
    camera.lookAt(pos.x, pos.y + 2, pos.z);
  }
  if ((bannerTime -= dt) < 0) banner.textContent = '';
  hud.innerHTML = `<div style="font-size:28px">Yangi yilingiz bilan!</div>Sovg‘a: ${gifts} ta | Tezlik: ${speed}x`;
  if (map.style.display !== 'none') drawMap();
  renderer.render(scene, camera);
}
animate();

// ========== YANGI IMKONIYATLAR ==========
scene.add(camera);
const snowZones = [[-52, 75], [35, 75]];
const carrot = flat(0xff7a1a), stone = flat(0x555e6e);

guide.innerHTML += `<br>Space — sakrash<br>! yoki U — 1-shaxs / 3-shaxs<br>
Q + W — qor to‘pi yig‘ish (qorbola joyida)<br>E — qor to‘pini olish yoki sabzi/tosh/yog‘och tanlash<br>T — tashlash yoki qora nuqtaga qo‘yish`;

// Ko'p tosh, yog'och va sabzi
snowZones.forEach(([x, z]) => {
  for (let i = 0; i < 60; i++) {
    const a = i * 2.4, r = 7 + (i % 7);
    const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
    if (i % 3 === 0) ball(0.35, stone, px, 0.25, pz);
    else if (i % 3 === 1) box(1.6, 0.25, 0.25, wood, px, 0.15, pz).rotation.y = a;
    else cone(0.18, 1, 7, carrot, px, 0.2, pz).rotation.z = Math.PI / 2;
  }
});

// Qora nuqta
ui('left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#000;border:1px solid #fff;pointer-events:none;');

// Qo'ldagi narsa
let held = null, heldType = null, rolling = null;
function makeItem(type) {
  if (type === 'sabzi') return cone(0.15, 0.9, 8, carrot, 0, 0, 0);
  if (type === 'tosh') return ball(0.22, stone, 0, 0, 0);
  if (type === 'yogoch') return box(0.14, 1.3, 0.14, wood, 0, 0, 0);
  return ball(0.35, snow, 0, 0, 0);
}
function hold(type) {
  if (held) held.removeFromParent();
  heldType = type;
  held = makeItem(type);
  camera.add(held);
  held.position.set(0.6, -0.45, -1.6);
}

// Tanlash oynasi
const picker = ui('left:50%;top:65%;transform:translate(-50%,-50%);display:none;gap:10px;z-index:30;');
[['sabzi', '🥕 Sabzi'], ['tosh', '🪨 Tosh'], ['yogoch', '🪵 Yog‘och']].forEach(([type, text]) => {
  const b = document.createElement('button');
  b.textContent = text;
  b.style.cssText = 'font-size:20px;padding:12px 18px;border-radius:12px;cursor:pointer;';
  b.onclick = () => { hold(type); picker.style.display = 'none'; renderer.domElement.requestPointerLock(); };
  picker.appendChild(b);
});

const flying = [], ray = new THREE.Raycaster();
const snowmen = scene.children.filter(o => o.material === snow && [1.6, 1.1, 0.75].includes(o.geometry.parameters.radius));
let jumpY = 0, jumpV = 0;

addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.key === '!') first = !first;
  if (e.code === 'Space' && jumpY === 0 && !ride) jumpV = 9;
  const inSnow = snowZones.some(([x, z]) => near(pos, x, z, 16));
  if (e.code === 'KeyE' && inSnow) {
    if (rolling) { scene.remove(rolling); rolling = null; hold('qor'); }
    else {
      picker.style.display = 'flex';
      document.exitPointerLock();
    }
  }
  if (e.code === 'KeyT' && held) {
    ray.setFromCamera(new THREE.Vector2(0, 0), camera);
    const hit = ray.intersectObjects(snowmen)[0];
    const item = makeItem(heldType);
    if (heldType !== 'qor' && hit) {
      const n = hit.face.normal.clone();
      item.position.copy(hit.point).addScaledVector(n, 0.15);
      if (heldType !== 'tosh') item.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
    } else {
      item.position.set(pos.x, pos.y + 2.5, pos.z);
      const v = ray.ray.direction.clone().multiplyScalar(18);
      v.y += 5;
      flying.push({ item, v });
    }
    held.removeFromParent();
    held = null;
  }
});

// Har xil ovozlar
const girls = 'Madina Laylo Zarina Kamola Dilnoza Malika Robiya Shahlo Sevara Nigora Munisa Nodira Gulnoza Asal Iroda Feruza'.split(' ');
say = function (text, pitch = 1) {
  banner.textContent = text;
  bannerTime = 4;
  const kid = pitch >= 1 ? kids.find(k => text.startsWith(k.name + ':') || text.startsWith('Men ' + k.name)) : null;
  const all = speechSynthesis.getVoices();
  const uz = all.filter(v => v.lang.startsWith('uz'));
  const list = uz.length ? uz : all.filter(v => v.lang.startsWith('tr'));
  const girl = kid && girls.includes(kid.name);
  const voice = list.find(v => (girl ? /Madina|Emel/ : /Sardor|Ahmet/).test(v.name)) || list[0];
  const u = new SpeechSynthesisUtterance(text.replace(/^[^:!?]+: /, ''));
  if (voice) { u.voice = voice; u.lang = voice.lang; }
  const n = kid ? kids.indexOf(kid) + kid.name.length : 0;
  u.pitch = kid ? (girl ? 1.5 : 1.2) + (n % 5) * 0.1 : 0.6;
  u.rate = kid ? 0.9 + (n % 4) * 0.07 : 0.85;
  speechSynthesis.speak(u);
};

// Joyga kirganda 1-shaxs
let wasIn = false, oldView = false;
const clock2 = new THREE.Clock();
(function extra() {
  requestAnimationFrame(extra);
  const dt = Math.min(clock2.getDelta(), 0.05);
  const places = [[40, -50, 15], [-40, 45, 12], [ski.x, ski.z, 22], [100, -10, 13], [0, -188, 9],
    ...launchers.map(([x, z]) => [x, z, 10]), ...snowZones.map(([x, z]) => [x, z, 12])];
  const isIn = !!ride || places.some(([x, z, r]) => near(pos, x, z, r)) ||
    houses.some(h => Math.abs(pos.x - h.x) < 5 && Math.abs(pos.z - h.z) < 4);
  if (isIn && !wasIn) { oldView = first; first = true; }
  if (!isIn && wasIn) first = oldView;
  wasIn = isIn;

  if (jumpV || jumpY > 0) {
    jumpV -= 24 * dt;
    jumpY = Math.max(0, jumpY + jumpV * dt);
    if (jumpY === 0) jumpV = 0;
    pos.y = height(pos.x, pos.z) + jumpY;
  }

  if (keys.KeyQ && keys.KeyW && snowZones.some(([x, z]) => near(pos, x, z, 16))) {
    if (!rolling) { rolling = ball(1, snow, 0, 0, 0); rolling.scale.setScalar(0.2); }
    const s = Math.min(1.3, rolling.scale.x + dt * 0.35);
    rolling.scale.setScalar(s);
    rolling.position.set(pos.x + Math.sin(S.rotation.y) * 2.2, s, pos.z + Math.cos(S.rotation.y) * 2.2);
    rolling.rotation.x += dt * 5;
  }

  for (let i = flying.length - 1; i >= 0; i--) {
    const f = flying[i];
    f.v.y -= 20 * dt;
    f.item.position.addScaledVector(f.v, dt);
    if (f.item.position.y < 0.3) { f.item.position.y = 0.3; flying.splice(i, 1); }
  }
})();

// ========== MASHINA, ODAM, ESHIK, BEZAKLAR ==========
// Yo'ldagi oq chiziqlar
const white = basic(0xffffff);
for (let p = -112; p <= 112; p += 6) {
  if (Math.abs(p) < 8) continue;
  box(3, 0.04, 0.3, white, p, 0.12, 0);
  box(0.3, 0.04, 3, white, 0, 0.12, p);
}

// Chiroqlar orasidagi zar va lampochkalar
const poleList = [-84, -58, -34, -10, 10, 34, 58, 84];
const tinsel = [flat(0xffc933), flat(0xe63950)];
poleList.slice(0, -1).forEach((a, i) => {
  const b = poleList[i + 1];
  if (a === -10) return;
  [-7.5, 7.5].forEach(side => [true, false].forEach(horizontal => {
    const at = (v, y) => horizontal ? new THREE.Vector3(v, y, side) : new THREE.Vector3(side, y, v);
    const curve = new THREE.QuadraticBezierCurve3(at(a, 5.8), at((a + b) / 2, 3.6), at(b, 5.8));
    mesh(new THREE.TubeGeometry(curve, 16, 0.12, 6), tinsel[i % 2], 0, 0, 0);
    for (let k = 1; k < 9; k++) {
      const q = curve.getPoint(k / 9);
      ball(0.22, lights[k % 4], q.x, q.y - 0.25, q.z);
    }
  }));
});

// Qizil qo'lqop va chap qo'ldagi qop
santa.limbs.slice(0, 2).forEach(arm => arm.children[2].material = red);
S.children.filter(o => o.geometry?.parameters?.radius === 0.75).forEach(o => S.remove(o));
const hand = santa.limbs[1];
ball(0.65, flat(0xa61e2d), 0.3, -1.85, 0, hand).scale.y = 1.15;
cone(0.3, 0.4, 8, gold, 0.3, -1.05, 0, hand);

// Eshiklar
const doors = houses.map(h => {
  const z = h.z + 5 * h.d;
  const pivot = group(h.x - 2, 0, z);
  box(3.9, 4, 0.3, flat(0x4a2412), 2, 2, 0, pivot);
  ball(0.18, gold, 3.3, 2, 0.25 * h.d, pivot);
  const blocks = [-1.6, -0.55, 0.55, 1.6].map(v => ({ x: h.x + v, z, r: 0.6 }));
  solids.push(...blocks);
  return { h, z, pivot, blocks, open: false };
});
addEventListener('keydown', e => {
  if (e.code !== 'KeyE' || e.repeat) return;
  const door = doors.find(o => near(pos, o.h.x, o.z, 4.5));
  if (!door) return;
  if (door.open && Math.abs(pos.z - door.z) < 1.5 && Math.abs(pos.x - door.h.x) < 2.5) return;
  door.open = !door.open;
  door.blocks.forEach(b => b.z = door.open ? 9999 : door.z);
});

// Mashinalar
const glass = new THREE.MeshStandardMaterial({ color: 0x16283f, metalness: 0.7, roughness: 0.15 });
const tire = flat(0x0b0d12), rim = flat(0xd5dde8);
function profile(points, width, material, parent) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelThickness: 0.15, bevelSize: 0.15, bevelSegments: 4 });
  geo.translate(0, 0, -width / 2);
  return mesh(geo, material, 0, 0, 0, parent);
}
function makeCar(color) {
  const g = group(0, 0, 0);
  const paint = new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.25 });
  profile([[-2.4, 0.6], [2.4, 0.6], [2.5, 1.2], [1.3, 1.45], [-2.3, 1.45]], 2, paint, g);
  profile([[-1.6, 1.5], [1.2, 1.5], [0.4, 2.35], [-1.1, 2.35]], 1.8, glass, g);
  box(1.6, 0.15, 2.1, paint, -0.35, 2.5, 0, g);
  [-1.5, 1.5].forEach(x => [-1.15, 1.15].forEach(z => {
    mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 20), tire, x, 0.55, z, g).rotation.x = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.45, 10), rim, x, 0.55, z, g).rotation.x = Math.PI / 2;
  }));
  [-0.7, 0.7].forEach(z => {
    ball(0.18, basic(0xfff3b0), 2.62, 1.05, z, g);
    box(0.1, 0.25, 0.4, basic(0xff2233), -2.57, 1.15, z, g);
  });
  return g;
}
const cars = [0xd62839, 0x2563eb, 0xf59e0b, 0x16a34a, 0xe5e7eb, 0x7c3aed, 0x111827, 0x0891b2].map((color, i) => {
  const car = { g: makeCar(color), alongX: i % 4 < 2, dir: i % 2 ? -1 : 1, p: i < 4 ? -70 : 45 };
  car.g.rotation.y = car.alongX ? (car.dir > 0 ? 0 : Math.PI) : -car.dir * Math.PI / 2;
  return car;
});

// Yo'lda sayr qilayotgan odamlar
const walkers = Array.from({ length: 12 }, (_, i) => {
  const p = person([0x2563eb, 0xdb2777, 0x059669, 0x7c3aed][i % 4], 0.9);
  const alongX = i % 2 === 0, side = i % 4 < 2 ? 10 : -10, start = -80 + i * 13;
  p.g.position.set(alongX ? start : side, 0, alongX ? side : start);
  return { ...p, alongX, side, goal: i % 3 ? 82 : -82 };
});

const clock3 = new THREE.Clock();
(function life() {
  requestAnimationFrame(life);
  const dt = Math.min(clock3.getDelta(), 0.05), t = clock3.elapsedTime;
  doors.forEach(o => o.pivot.rotation.y += ((o.open ? -o.h.d * 1.9 : 0) - o.pivot.rotation.y) * 0.1);
  walkers.forEach(w => {
    const at = w.g.position;
    if (Math.abs((w.alongX ? at.x : at.z) - w.goal) < 1) w.goal *= -1;
    walk(w, w.alongX ? w.goal : w.side, w.alongX ? w.side : w.goal, 4, dt, t);
  });
  cars.forEach(c => {
    const lane = c.alongX ? c.dir * 3 : -c.dir * 3;
    const where = v => c.alongX ? [v, lane] : [lane, v];
    const ahead = near(pos, ...where(c.p + c.dir * 4.5), 3.5);
    const front = cars.some(o => o !== c && o.alongX === c.alongX && o.dir === c.dir &&
      (o.p - c.p) * c.dir > 0 && (o.p - c.p) * c.dir < 8);
    const cross = c.p * c.dir > -15 && c.p * c.dir < -10 && cars.some(o => o.alongX !== c.alongX && Math.abs(o.p) < 9);
    if (!ahead && !front && !cross) c.p += c.dir * 9 * dt;
    if (c.p * c.dir > 112) c.p = -112 * c.dir;
    const [x, z] = where(c.p);
    c.g.position.set(x, 0, z);
  });
})();

// ========== TUZATISHLAR ==========
// 1) Tom doim ko'rinadi
[...houses.map(h => h.roof), shRoof].forEach(r =>
  Object.defineProperty(r, 'visible', { get: () => true, set: () => {} }));

// 2) Ovoz
let audio = null, sayId = 0;
const unlock = () => { audio = audio || new AudioContext(); audio.resume(); speechSynthesis.resume(); };
addEventListener('keydown', unlock);
addEventListener('click', unlock);
function beep(pitch) {
  if (!audio) return;
  for (let i = 0; i < 6; i++) {
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * 0.13;
    o.type = 'triangle';
    o.frequency.value = 220 * pitch + (i % 3) * 40;
    g.gain.setValueAtTime(0.15, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + 0.11);
    o.connect(g).connect(audio.destination);
    o.start(at); o.stop(at + 0.12);
  }
}
say = function (text, pitch = 1) {
  banner.textContent = text;
  bannerTime = 4;
  const id = ++sayId;
  const kid = kids.find(k => text.startsWith(k.name + ':') || text.startsWith('Men ' + k.name));
  const all = speechSynthesis.getVoices();
  const voice = ['uz', 'tr', 'ru'].map(l => all.find(v => v.lang.startsWith(l))).find(Boolean);
  const u = new SpeechSynthesisUtterance(text.replace(/^[^:!?]+: /, ''));
  if (voice) { u.voice = voice; u.lang = voice.lang; }
  u.pitch = kid ? (girls.includes(kid.name) ? 1.6 : 1.25) + (kids.indexOf(kid) % 4) * 0.1 : 0.6;
  u.rate = kid ? 1 : 0.85;
  let started = false;
  u.onstart = () => started = true;
  speechSynthesis.cancel();
  setTimeout(() => { if (id === sayId) speechSynthesis.speak(u); }, 80);
  setTimeout(() => { if (id === sayId && !started) beep(u.pitch); }, 1500);
};

// 3) Har bir uyda suhbat faqat 1 marta
visit = function (h) {
  h.visited = true;
  talking = true;
  const k = h.kid;
  say(`${k.name}: Menga sovg‘a bormi?`);
  setTimeout(() => say('Qorbobo: She’r aytib bersang, olasan!'), 3500);
  setTimeout(() => say(`${k.name}: ${SHER}`), 7000);
  setTimeout(() => { if (gifts && !k.done) give(k); talking = false; }, 14000);
};
addEventListener('keydown', e => {
  if (e.code !== 'KeyT' || e.repeat || talking || !gifts) return;
  const h = houses.find(h => h.visited && !h.kid.done && h.kid.g.position.distanceTo(pos) < 6);
  if (h) give(h.kid);
});

// 4) To'qnashuvlar: odamlar, ustunlar, devorlar, mashinalar
const people = [santa, ...kids, ...walkers, ...crowd];
function collide() {
  const list = people.filter(p => !(ride && p === santa)).map(p => p.g.position);
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
      if (d >= 1.5) continue;
      const nx = d ? dx / d : 1, nz = d ? dz / d : 0, push = (1.5 - d) / 2;
      a.x -= nx * push; a.z -= nz * push;
      b.x += nx * push; b.z += nz * push;
    }
  }
  list.forEach(a => {
    solids.forEach(s => {
      const dx = a.x - s.x, dz = a.z - s.z, d = Math.hypot(dx, dz), min = s.r + 0.6;
      if (d >= min || d === 0) return;
      const push = min - d, side = a === pos ? 0 : push * 0.6;
      a.x += dx / d * push - dz / d * side;
      a.z += dz / d * push + dx / d * side;
    });
    cars.forEach(c => {
      const dx = a.x - c.g.position.x, dz = a.z - c.g.position.z;
      const ox = (c.alongX ? 3.3 : 1.9) - Math.abs(dx), oz = (c.alongX ? 1.9 : 3.3) - Math.abs(dz);
      if (ox <= 0 || oz <= 0 || a.y > 2.5) return;
      if (ox < oz) a.x += Math.sign(dx || 1) * ox;
      else a.z += Math.sign(dz || 1) * oz;
    });
  });
  cars.forEach((c, i) => {
    const hit = cars.slice(0, i).some(o =>
      Math.abs(o.g.position.x - c.g.position.x) < (o.alongX ? 2.7 : 1.2) + (c.alongX ? 2.7 : 1.2) &&
      Math.abs(o.g.position.z - c.g.position.z) < (o.alongX ? 1.2 : 2.7) + (c.alongX ? 1.2 : 2.7));
    if (hit && c.prev !== undefined) {
      c.p = c.prev;
      c.g.position[c.alongX ? 'x' : 'z'] = c.p;
    } else c.prev = c.p;
  });
}
const realRender = renderer.render.bind(renderer);
renderer.render = (s, c) => {
  if (houses.some(h => Math.abs(pos.x - h.x) < 5 && Math.abs(pos.z - h.z) < 4)) first = true;
  collide();
  realRender(s, c);
};

// ========== STOL VA QOR TO'PI TUZATISHI ==========
// Yerga sochilgan narsalarni olib tashlash
scene.children.filter(o => o.isMesh && (o.material === stone ||
  (o.material === carrot && o.position.y < 0.5) ||
  (o.material === wood && o.geometry.parameters.width === 1.6 && o.geometry.parameters.height === 0.25)
)).forEach(o => scene.remove(o));

// Hamma narsa bitta stol ustida
const tables = snowZones.map(([x, z]) => {
  const t = group(x + 9, 0, z);
  box(3, 0.25, 6, wood, 0, 1.4, 0, t);
  [-1.2, 1.2].forEach(a => [-2.6, 2.6].forEach(b => box(0.25, 1.4, 0.25, wood, a, 0.7, b, t)));
  for (let i = 0; i < 6; i++) {
    const dx = i % 2 ? 0.6 : -0.6, dz = Math.floor(i / 2) * 0.35;
    cone(0.18, 0.9, 8, carrot, dx, 1.72, -2.4 + dz, t).rotation.z = Math.PI / 2;
    ball(0.28, stone, dx, 1.8, -0.4 + dz, t);
    box(1, 0.18, 0.18, wood, dx, 1.65, 1.6 + dz, t);
  }
  label('Stol: E bosing', 0, 3.2, 0, t);
  [-2, 0, 2].forEach(v => solid(x + 9, z + v, 1.4));
  return { x: x + 9, z };
});

// Qor to'pi: kattaligi o'zgarmaydi
const balls = [];
addEventListener('keydown', e => {
  if (e.repeat) return;
  const inSnow = snowZones.some(([x, z]) => near(pos, x, z, 18));

  // Qo'ldagi to'pni yerga qo'yish
  if (e.code === 'KeyT' && held && heldType === 'qor') {
    e.stopImmediatePropagation();
    const r = held.scale.x, d = r + 1.5;
    const x = pos.x + Math.sin(S.rotation.y) * d, z = pos.z + Math.cos(S.rotation.y) * d;
    held.position.set(x, height(x, z) + r, z);
    balls.push(held);
    if (!snowmen.includes(held)) snowmen.push(held);
    held = null;
    heldType = null;
    return;
  }

  if (e.code !== 'KeyE' || !inSnow) return;
  e.stopImmediatePropagation();
  if (heldType === 'qor' && held) return say('Avval T bosib to‘pni qo‘ying!', 0.6);

  // To'pni qo'lga olish
  const found = [rolling, ...balls].find(b => b && near(pos, b.position.x, b.position.z, b.scale.x + 2.5));
  if (found) {
    if (found === rolling) {
      rolling = null;
      found.rotation.set(0, 0, 0);
    } else balls.splice(balls.indexOf(found), 1);
    // To'pga taqilgan sabzi, tosh, yog'och birga ko'tariladi
    scene.children.filter(o => [carrot, stone, wood].includes(o.material) &&
      o.position.distanceTo(found.position) < found.scale.x + 0.7).forEach(o => found.attach(o));
    if (held) held.removeFromParent();
    held = found;
    heldType = 'qor';
  } else if (tables.some(t => near(pos, t.x, t.z, 5))) {
    picker.style.display = 'flex';
    document.exitPointerLock();
  }
}, true);

// Ko'tarilgan to'p Qorbobo oldida turadi
(function carry() {
  requestAnimationFrame(carry);
  if (!held || heldType !== 'qor') return;
  const r = held.scale.x, d = r + 1.2;
  held.position.set(pos.x + Math.sin(S.rotation.y) * d, pos.y + Math.max(r, 1.8), pos.z + Math.cos(S.rotation.y) * d);
})();

// ========== MAGAZIN, CHANG'I, KONKI, XARITA ==========
// Ko'p qor to'pi yasash
addEventListener('keyup', e => {
  if (e.code !== 'KeyQ' || !rolling) return;
  balls.push(rolling);
  snowmen.push(rolling);
  rolling = null;
});

// O'yin ochilganda qo'llanma chiqadi
guide.innerHTML += `<br>Q + W — qor to‘pi (Q ni qo‘yib yuborsangiz tayyor)<br>
E — chang‘i yoki konkini kiyish/yechish<br><b>Yopish uchun J bosing</b>`;
guide.style.display = 'block';

// Mashinalar 2 barobar
const oldCount = cars.length;
for (let i = 0; i < oldCount; i++) {
  const c = cars[i];
  const car = { g: makeCar([0xec4899, 0x84cc16, 0xf97316, 0x64748b][i % 4]), alongX: c.alongX, dir: c.dir, p: i < 4 ? -35 : 80 };
  car.g.rotation.y = c.g.rotation.y;
  cars.push(car);
}

// Chang'i va konki
let gear = null;
const racks = [{ type: 'chang‘i', x: 50, z: 90 }, { type: 'konki', x: 83, z: -10 }];
racks.forEach(r => {
  box(3, 1, 1, wood, r.x, 0.5, r.z);
  [-0.8, 0, 0.8].forEach(v => box(0.3, 0.15, 2.4, red, r.x + v, 1.1, r.z));
  label(r.type + ': E bosing', r.x, 3, r.z);
});
const worn = { 'chang‘i': [], konki: [] };
santa.limbs.slice(2).forEach(leg => {
  worn['chang‘i'].push(box(0.35, 0.12, 3.2, red, 0, -1.1, 0.4, leg));
  const skate = group(0, -1.05, 0, leg);
  box(0.55, 0.3, 0.8, dark, 0, 0.05, 0.1, skate);
  box(0.08, 0.15, 1.1, snow, 0, -0.15, 0.1, skate);
  worn.konki.push(skate);
});
const showGear = () => Object.entries(worn).forEach(([type, list]) => list.forEach(o => o.visible = gear === type));
showGear();
addEventListener('keydown', e => {
  if (e.code !== 'KeyE' || e.repeat) return;
  const r = racks.find(r => near(pos, r.x, r.z, 4));
  if (!r) return;
  gear = gear === r.type ? null : r.type;
  showGear();
});

// Magazinlar
function candy(x, y, z, parent) {
  const c = group(x, y, z, parent);
  box(0.08, 0.8, 0.08, gold, 0, 0, 0, c);
  ball(0.25, red, 0, 0.5, 0, c);
  cone(0.1, 0.25, 6, gold, 0, 0.8, 0, c);
  return c;
}
const shops = [[-80, 49, 1], [-62, -42, 1], [62, -38, 1], [20, 45, -1]].map(([x, z, d]) => {
  scene.children.filter(g => g.isGroup && g.children.some(o => o.material === leaf) &&
    Math.hypot(g.position.x - x, g.position.z - z) < 11).forEach(g => {
    scene.remove(g);
    for (let i = solids.length - 1; i >= 0; i--)
      if (solids[i].x === g.position.x && solids[i].z === g.position.z) solids.splice(i, 1);
  });
  const g = group(x, 0, z);
  g.rotation.y = d > 0 ? 0 : Math.PI;
  box(6, 1.4, 1, wood, 0, 0.7, 2, g);
  box(6, 4, 0.4, wood, 0, 2, -2, g);
  [-3, 3].forEach(a => box(0.3, 4.5, 0.3, snow, a, 2.25, 2, g));
  for (let i = 0; i < 6; i++) box(1.1, 0.35, 5, i % 2 ? snow : red, -2.75 + i * 1.1, 4.6, 0, g);
  [-2, -1, 0, 1, 2].forEach(a => candy(a, 1.8, 2, g));
  label('Magazin: xo‘rozqand', 0, 6, 0, g);
  [-2.4, -1.2, 0, 1.2, 2.4].forEach(a => solid(x + a, z + 2 * d, 0.7));
  const seller = person(0x16a34a, 0.95);
  seller.g.position.set(x, 0, z + 0.3 * d);
  seller.g.rotation.y = g.rotation.y;
  const buyers = [-1, 1].map((side, i) => {
    const p = person(colors[(i * 2 + 1) % 4], 0.7);
    p.g.position.set(x + side * 5, 0, z + 11 * d);
    p.side = side;
    p.candy = candy(0, -1.2, 0.3, p.limbs[1]);
    people.push(p);
    return p;
  });
  return { x, z, d, seller, buyers, last: -1 };
});

function talk(text, pitch) {
  banner.textContent = text;
  bannerTime = 3;
  const u = new SpeechSynthesisUtterance(text.replace(/^[^:]+: /, ''));
  const all = speechSynthesis.getVoices();
  const v = ['uz', 'tr', 'ru'].map(l => all.find(v => v.lang.startsWith(l))).find(Boolean);
  if (v) { u.voice = v; u.lang = v.lang; }
  u.pitch = pitch;
  speechSynthesis.speak(u);
}

const clock4 = new THREE.Clock();
(function market() {
  requestAnimationFrame(market);
  const dt = Math.min(clock4.getDelta(), 0.05), t = clock4.elapsedTime;
  const turn = Math.floor(t / 5), phase = t % 5;
  shops.forEach(s => {
    s.buyers.forEach(p => {
      const come = phase < 3.5;
      walk(p, s.x + p.side * (come ? 1.3 : 5), s.z + (come ? 3.6 : 11) * s.d, 6, dt, t);
      p.candy.visible = phase > 2.5;
    });
    if (phase > 2 && s.last !== turn && !talking && near(pos, s.x, s.z + 4 * s.d, 9)) {
      s.last = turn;
      talk('Bola: Xo‘rozqand bering!', 1.8);
      talk('Sotuvchi: Mana, marhamat!', 0.8);
    }
  });
})();

// Bolalar tog'ga yaqin bormaydi, oyoqlar qimirlamaydi
const LIMIT = -111;
const prevRender = renderer.render;
renderer.render = (s, c) => {
  if (pos.z < LIMIT) wait = 5;
  kids.forEach(k => {
    if (k.g.position.z >= LIMIT) return;
    k.g.position.z = LIMIT;
    if (k === active) { active = null; wait = 5; }
  });
  if (gear) santa.limbs.slice(2).forEach(l => l.rotation.x = 0);
  prevRender(s, c);
};

// Xaritada joy nomlari
const oldMap = drawMap;
drawMap = function () {
  oldMap();
  const g = map.getContext('2d');
  g.font = 'bold 11px sans-serif';
  g.textAlign = 'center';
  [['Qorbobo uyi', 0, -188], ['Tog‘', 0, -145], ['Bosh archa', -80, 75], ['Charxpalak', 40, -50],
    ['Otli atraksion', -40, 45], ['Chang‘i', 75, 90], ['Muz', 100, -10], ['Qorbola', -52, 75],
    ['Qorbola', 35, 75], ['Uylar', -45, 0], ['Uylar', 45, 0],
    ...launchers.map(([x, z]) => ['Salyut', x, z]),
    ...shops.map(o => ['Magazin', o.x, o.z])
  ].forEach(([name, x, z]) => {
    g.fillStyle = '#fde047';
    g.fillText(name, 250 + x * 1.15, 270 + z * 1.15 - 8);
  });
};

// ========== AYLANA YO'L, YANGI HARAKAT, QOR NAQSHI ==========
const R = 130;

// Tog'ni yo'ldan uzoqlashtirish
scene.children.filter(o => o.isMesh && o.position.x === 0 && o.position.z === -145).forEach(o => {
  o.position.z = -158;
  o.scale.x = o.scale.z = 0.8;
});
solids.filter(s => s.x === 0 && s.z === -145).forEach(s => { s.z = -158; s.r = 18; });

// Chang'i tepaligini yo'ldan tashqariga ko'chirish
scene.children.filter(o => Math.abs(o.position.x - 75) < 0.1 && o.position.z === 90).forEach(o => o.position.set(115, o.position.y, 130));
scene.children.filter(o => Math.abs(o.position.x - 50) < 2 && o.position.z === 90).forEach(o => { o.position.x += 38; o.position.z = 130; });
ski.x = 115; ski.z = 130;
racks[0].x = 88; racks[0].z = 130;
kids.filter(k => k.mode === 'ski').forEach((k, i) => {
  k.home.x = ski.x - 8 + i * 8; k.home.z = ski.z + 6;
  k.g.position.set(k.home.x, 0, k.home.z);
});

// Yo'l ustidagi archalarni olib tashlash
scene.children.filter(g => g.isGroup && g.children.some(o => o.material === leaf) &&
  (Math.abs(Math.hypot(g.position.x, g.position.z) - R) < 9 || near(g.position, ski.x, ski.z, 27))
).forEach(g => {
  scene.remove(g);
  for (let i = solids.length - 1; i >= 0; i--)
    if (solids[i].x === g.position.x && solids[i].z === g.position.z) solids.splice(i, 1);
});

// Aylana va plyus yo'l
const ringRoad = mesh(new THREE.RingGeometry(R - 6, R + 6, 128), dark, 0, 0.13, 0);
ringRoad.rotation.x = -Math.PI / 2;
box(2 * R, 0.1, 12, dark, 0, 0.09, 0);
box(12, 0.1, 2 * R, dark, 0, 0.11, 0);
scene.children.filter(o => o.material === white).forEach(o => scene.remove(o));
for (let p = 16; p < R - 8; p += 6) [-p, p].forEach(v => {
  box(3, 0.04, 0.3, white, v, 0.18, 0);
  box(0.3, 0.04, 3, white, 0, 0.18, v);
});
for (let a = 0; a < Math.PI * 2; a += 0.05)
  box(3, 0.04, 0.3, white, Math.cos(a) * R, 0.18, Math.sin(a) * R).rotation.y = -a - Math.PI / 2;

// Chorraha va piyodalar yo'lagi
for (let v = -4.8; v <= 4.8; v += 1.6) [-9.5, 9.5].forEach(d => {
  box(3.5, 0.05, 0.8, white, d, 0.19, v);
  box(0.8, 0.05, 3.5, white, v, 0.19, d);
});

// Mashinalar: 16 ta, uzluksiz yuradi
const autoMeshes = cars.map(c => c.g);
cars.length = 0;
const lane = R - 2.5, a0 = Math.asin(3 / lane);
const L1 = lane * Math.cos(a0) - 3, LA = lane * (Math.PI / 2 - 2 * a0), total = 2 * L1 + LA;
function route(s, q) {
  let x, z;
  if (s < L1) { x = 3 + s; z = 3; }
  else if (s < L1 + LA) {
    const a = a0 + (s - L1) / lane;
    x = Math.cos(a) * lane; z = Math.sin(a) * lane;
  } else { x = 3; z = 3 + L1 - (s - L1 - LA); }
  for (let i = 0; i < q; i++) [x, z] = [-z, x];
  return { x, z };
}
const autos = autoMeshes.map((g, i) => ({ g, q: i % 4, s: Math.floor(i / 4) * total / 4 }));

const clock5 = new THREE.Clock();
(function drive() {
  requestAnimationFrame(drive);
  const dt = Math.min(clock5.getDelta(), 0.05);
  autos.forEach(c => {
    const look = route((c.s + 5) % total, c.q);
    const blocked = people.some(p => near(p.g.position, look.x, look.z, 3)) ||
      autos.some(o => o !== c && o.q === c.q && (o.s - c.s + total) % total < 9);
    if (!blocked) c.s = (c.s + 10 * dt) % total;
    const at = route(c.s, c.q), next = route((c.s + 1) % total, c.q);
    const turn = Math.atan2(at.z - next.z, next.x - at.x) - c.g.rotation.y;
    c.g.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.2;
    c.g.position.set(at.x, 0, at.z);
    const cos = Math.cos(c.g.rotation.y), sin = Math.sin(c.g.rotation.y);
    people.forEach(p => {
      const v = p.g.position, dx = v.x - at.x, dz = v.z - at.z;
      const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos;
      if (Math.abs(lx) > 3.3 || Math.abs(lz) > 1.9 || v.y > 2.5) return;
      const push = (lz < 0 ? -1.9 : 1.9) - lz;
      v.x += sin * push; v.z += cos * push;
    });
  });
})();

// Naqshli qorparchalar
const flakeImg = document.createElement('canvas');
flakeImg.width = flakeImg.height = 64;
const fg = flakeImg.getContext('2d');
fg.strokeStyle = '#fff'; fg.lineWidth = 3; fg.lineCap = 'round';
fg.translate(32, 32);
for (let i = 0; i < 6; i++) {
  fg.rotate(Math.PI / 3);
  fg.beginPath();
  fg.moveTo(0, 0); fg.lineTo(0, -28);
  fg.moveTo(-8, -26); fg.lineTo(0, -18); fg.lineTo(8, -26);
  fg.moveTo(-6, -16); fg.lineTo(0, -10); fg.lineTo(6, -16);
  fg.stroke();
}
const snowPoints = scene.children.find(o => o.isPoints);
Object.assign(snowPoints.material, { map: new THREE.CanvasTexture(flakeImg), size: 1, transparent: true, depthWrite: false });
snowPoints.material.needsUpdate = true;

// Yangi xarita
drawMap = function () {
  const g = map.getContext('2d');
  const X = x => 250 + x * 1.15, Z = z => 270 + z * 1.15;
  g.clearRect(0, 0, 500, 500);
  g.strokeStyle = '#475569'; g.lineWidth = 12;
  g.beginPath(); g.arc(X(0), Z(0), R * 1.15, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(X(-R), Z(0)); g.lineTo(X(R), Z(0)); g.moveTo(X(0), Z(-R)); g.lineTo(X(0), Z(R)); g.stroke();
  const dot = (x, z, c, r) => { g.fillStyle = c; g.beginPath(); g.arc(X(x), Z(z), r, 0, 7); g.fill(); };
  houses.forEach(h => dot(h.x, h.z, '#ef4444', 5));
  kids.filter(k => !k.done).forEach(k => dot(k.g.position.x, k.g.position.z, '#f472b6', 3));
  g.font = 'bold 11px sans-serif'; g.textAlign = 'center';
  [['Qorbobo uyi', 0, -188], ['Tog‘', 0, -158], ['Bosh archa', -80, 75], ['Charxpalak', 40, -50],
    ['Otli atraksion', -40, 45], ['Chang‘i', ski.x, ski.z], ['Muz', 100, -10], ['Qorbola', -52, 75],
    ['Qorbola', 35, 75], ['Uylar', -45, 0], ['Uylar', 45, 0],
    ...launchers.map(([x, z]) => ['Salyut', x, z]), ...shops.map(o => ['Magazin', o.x, o.z])
  ].forEach(([name, x, z]) => {
    dot(x, z, '#38bdf8', 4);
    g.fillStyle = '#fde047';
    g.fillText(name, X(x), Z(z) - 8);
  });
  dot(pos.x, pos.z, '#fff', 7);
};

// ========== TAKSILAR ==========
const signCanvas = document.createElement('canvas');
signCanvas.width = 128; signCanvas.height = 48;
const sg = signCanvas.getContext('2d');
sg.fillStyle = '#ffd000'; sg.fillRect(0, 0, 128, 48);
sg.fillStyle = '#111'; sg.font = 'bold 34px sans-serif'; sg.textAlign = 'center';
sg.fillText('TAKSI', 64, 36);
const signTex = new THREE.CanvasTexture(signCanvas);

const taxis = autos.filter((c, i) => i % 3 === 1);
taxis.forEach(c => {
  c.g.children[0].material.color.set(0xffd000);
  box(0.9, 0.3, 1.3, dark, -0.35, 2.75, 0, c.g);
  const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: signTex }));
  sign.scale.set(2, 0.75, 1);
  sign.position.set(-0.35, 3.4, 0);
  c.g.add(sign);
  Object.assign(c, { last: c.s, road: 0, wait: 0, stopAt: 0, pick: true, child: null });
});

const clock6 = new THREE.Clock();
(function taxiLoop() {
  requestAnimationFrame(taxiLoop);
  const dt = Math.min(clock6.getDelta(), 0.05), t = clock6.elapsedTime;
  taxis.forEach(c => {
    if (c.wait <= 0) {
      c.road += (c.s - c.last + total) % total;
      c.last = c.s;
      if (c.road < 15) return;
      // To'xtash
      c.road = 0;
      c.wait = 2.5;
      c.stopAt = c.s;
      const p = person(colors[Math.floor(Math.random() * 4)], 0.65);
      const sin = Math.sin(c.g.rotation.y), cos = Math.cos(c.g.rotation.y);
      const at = c.g.position;
      const car = { x: at.x + sin * 1.4, z: at.z + cos * 1.4 };
      const side = { x: at.x + sin * 6, z: at.z + cos * 6 };
      const from = c.pick ? side : car;
      p.g.position.set(from.x, 0, from.z);
      c.child = { p, to: c.pick ? car : side };
      c.pick = !c.pick;
    }
    c.wait -= dt;
    c.s = c.last = c.stopAt;
    walk(c.child.p, c.child.to.x, c.child.to.z, 3, dt, t);
    if (c.wait <= 0) {
      c.child.p.g.traverse(o => o.geometry?.dispose());
      scene.remove(c.child.p.g);
      c.child = null;
    }
  });
})();

// ========== AVTOBUSLAR ==========
const busGlass = new THREE.MeshStandardMaterial({ color: 0x9bd8ff, transparent: true, opacity: 0.25 });

const buses = [0x16a34a, 0x2563eb, 0xea580c].map((color, i) => {
  const g = group(0, 0, 0), paint = flat(color);
  box(9, 0.3, 3.4, dark, 0, 0.75, 0, g);        // pol
  box(9, 0.3, 3.6, paint, 0, 4.75, 0, g);       // tom
  box(9, 1.3, 0.2, paint, 0, 1.55, -1.7, g);    // chap devor
  [-2.85, 2.85].forEach(x => box(3.3, 1.3, 0.2, paint, x, 1.55, 1.7, g));
  [-4.5, 4.5].forEach(x => box(0.2, 1.3, 3.4, paint, x, 1.55, 0, g));
  [-4.4, -1.2, 1.2, 4.4].forEach(x => [-1.7, 1.7].forEach(z => box(0.2, 2.5, 0.2, paint, x, 3.4, z, g)));
  box(9, 2.4, 0.05, busGlass, 0, 3.4, -1.7, g);

  const doorParts = [-1, 1].map(side => {
    const d = box(1.15, 3.7, 0.12, busGlass, side * 0.6, 2.75, 1.75, g);
    d.userData.side = side;
    return d;
  });
  [-3, 3].forEach(x => [-1.75, 1.75].forEach(z =>
    mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.45, 18), tire, x, 0.7, z, g).rotation.x = Math.PI / 2));
  [-1, 1].forEach(z => ball(0.2, basic(0xfff3b0), 4.6, 1.3, z, g));
  label('AVTOBUS ' + (i + 1), 0, 5.6, 0, g);

  // Ichidagi yo'lovchilar
  [-3.4, -2, 2, 3.4].forEach((x, n) => [-0.9, 0.9].forEach(z => {
    const p = person(colors[(n + i) % 4], 0.6);
    g.add(p.g);
    p.g.position.set(x, 0.9, z);
    p.g.rotation.y = Math.PI / 2;
    p.limbs[2].rotation.x = p.limbs[3].rotation.x = -1.4;
  }));

  const bus = { g, q: i, s: total / 8, road: 0, last: total / 8, wait: 0, stopAt: 0, out: true, walker: null, doorParts };
  autos.push(bus);
  return bus;
});

const toWorld = (bus, x, z) => {
  const cos = Math.cos(bus.g.rotation.y), sin = Math.sin(bus.g.rotation.y);
  return { x: bus.g.position.x + x * cos + z * sin, z: bus.g.position.z - x * sin + z * cos };
};

// E: avtobusga chiqish va tushish
let myBus = null;
addEventListener('keydown', e => {
  if (e.code !== 'KeyE' || e.repeat) return;
  if (myBus) {
    e.stopImmediatePropagation();
    if (myBus.wait <= 0) return say('Bekatni kuting!', 0.6);
    const out = toWorld(myBus, 0, 4.5);
    pos.set(out.x, 0, out.z);
    myBus = null;
    ride = null;
    return;
  }
  if (ride) return;
  const bus = buses.find(b => {
    const door = toWorld(b, 0, 3);
    return b.wait > 0 && near(pos, door.x, door.z, 4);
  });
  if (!bus) return;
  e.stopImmediatePropagation();
  myBus = bus;
  ride = 'bus';
}, true);

const clock7 = new THREE.Clock();
(function busLoop() {
  requestAnimationFrame(busLoop);
  const dt = Math.min(clock7.getDelta(), 0.05), t = clock7.elapsedTime;
  buses.forEach(b => {
    if (b.wait > 0) {
      b.wait -= dt;
      b.s = b.last = b.stopAt;
      if (b.walker) walk(b.walker.p, b.walker.to.x, b.walker.to.z, 2.5, dt, t);
      if (b.wait <= 0 && b.walker) {
        scene.remove(b.walker.p.g);
        b.walker = null;
      }
    } else {
      b.road += (b.s - b.last + total) % total;
      b.last = b.s;
      if (b.road >= 16) {
        b.road = 0;
        b.wait = 5;
        b.stopAt = b.s;
        const inside = toWorld(b, 0, 1.5), outside = toWorld(b, 0, 6);
        const from = b.out ? inside : outside;
        const p = person(colors[Math.floor(Math.random() * 4)], 0.65);
        p.g.position.set(from.x, 0, from.z);
        b.walker = { p, to: b.out ? outside : inside };
        b.out = !b.out;
      }
    }
    b.doorParts.forEach(d => d.position.x += (d.userData.side * (b.wait > 0 ? 1.75 : 0.6) - d.position.x) * 0.1);

    // Avtobus odamlarning ichidan o'tmaydi
    const cos = Math.cos(b.g.rotation.y), sin = Math.sin(b.g.rotation.y);
    people.forEach(p => {
      if (ride && p === santa) return;
      const v = p.g.position, dx = v.x - b.g.position.x, dz = v.z - b.g.position.z;
      const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos;
      if (Math.abs(lx) > 4.9 || Math.abs(lz) > 2.2) return;
      const push = (lz < 0 ? -2.2 : 2.2) - lz;
      v.x += sin * push;
      v.z += cos * push;
    });
  });

  if (myBus) {
    keys.KeyW = keys.KeyA = keys.KeyS = keys.KeyD = false;
    const seat = toWorld(myBus, 0, 0);
    pos.set(seat.x, 0.9, seat.z);
    S.rotation.y = myBus.g.rotation.y + Math.PI / 2;
  }
})();

// ========== KATTA AVTOBUS VA R TUGMASI ==========
const BUS = 1.5;
buses.forEach(b => b.g.scale.setScalar(BUS));
guide.innerHTML += '<br>R — 1-shaxs / 3-shaxs';

addEventListener('keydown', e => {
  if (e.code === 'KeyR' && !e.repeat) first = !first;
});

let wasInBus = false;
(function bigBus() {
  requestAnimationFrame(bigBus);

  // Avtobusga chiqqanda 1-shaxs, oldinga qarab
  if (myBus && !wasInBus) {
    first = true;
    yaw = myBus.g.rotation.y - Math.PI / 2;
    pitch = 0;
  }
  wasInBus = !!myBus;
  if (myBus) pos.y = 0.9 * BUS;

  // Katta avtobus odamlarning ichidan o'tmaydi
  buses.forEach(b => {
    const cos = Math.cos(b.g.rotation.y), sin = Math.sin(b.g.rotation.y);
    people.forEach(p => {
      if (ride && p === santa) return;
      const v = p.g.position, dx = v.x - b.g.position.x, dz = v.z - b.g.position.z;
      const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos;
      if (Math.abs(lx) > 7.2 || Math.abs(lz) > 3.3) return;
      const push = (lz < 0 ? -3.3 : 3.3) - lz;
      v.x += sin * push;
      v.z += cos * push;
    });
  });
})();

// ========== AVTOBUS ESHIKLARI: TO'Q KO'K, HAR 40 QADAMDA ==========
const doorBlue = new THREE.MeshStandardMaterial({ color: 0x0a1f6b, metalness: 0.3, roughness: 0.4 });
buses.forEach(b => {
  b.doorParts.forEach(d => d.material = doorBlue);
  b.count = 0;
  b.prevS = b.s;
});

(function doorTimer() {
  requestAnimationFrame(doorTimer);
  buses.forEach(b => {
    if (b.wait > 0) {
      b.count = 0;
      b.prevS = b.s;
      return;
    }
    b.count += (b.s - b.prevS + total) % total;
    b.prevS = b.s;
    b.road = b.count >= 40 ? 16 : 0;
  });
})();

// ========== AVTOBUS XARITASI VA HAYDOVCHILAR ==========
buses.forEach(b => {
  label('Kirish uchun E bosing', 0, 6.6, 0, b.g);
  // Oldindagi 2 kishi: haydovchilar (ko'k furajkada)
  b.g.children.filter(o => o.isGroup && o.position.x === 3.4).forEach(d =>
    box(1.1, 0.3, 1.1, flat(0x0a1f6b), 0, 3.5, 0, d));
});

const places = [
  ['Qorbobo uyi', 0, -188, 0, -178],
  ['Bosh archa', -80, 75, -64, 75],
  ['Charxpalakli atraksion', 40, -50, 40, -38],
  ['Otli atraksion', -40, 45, -40, 56],
  ['Chang‘i tepaligi', ski.x, ski.z, 84, 130],
  ['Muz maydoni', 100, -10, 79, -10],
  ['1-qorbola joyi', -52, 75, -40, 75],
  ['2-qorbola joyi', 35, 75, 35, 62],
  ...launchers.map(([x, z], i) => [`${i + 1}-salyut`, x, z, x, z + 9]),
  ...shops.map((s, i) => [`${i + 1}-magazin`, s.x, s.z, s.x, s.z + 8 * s.d]),
  ...houses.map((h, i) => [`${i + 1}-uy`, h.x, h.z, h.x, h.z + 9 * h.d])
].map(([name, x, z, dx, dz]) => ({ name, x, z, dx, dz }));

const MX = x => 320 + x * 1.8, MZ = z => 380 + z * 1.8;
function paint(canvas) {
  const g = canvas.getContext('2d');
  g.fillStyle = '#0b172a'; g.fillRect(0, 0, 640, 660);
  g.strokeStyle = '#475569'; g.lineWidth = 16;
  g.beginPath(); g.arc(MX(0), MZ(0), R * 1.8, 0, 7); g.stroke();
  g.beginPath();
  g.moveTo(MX(-R), MZ(0)); g.lineTo(MX(R), MZ(0));
  g.moveTo(MX(0), MZ(-R)); g.lineTo(MX(0), MZ(R));
  g.stroke();
  const dot = (x, z, c, r) => { g.fillStyle = c; g.beginPath(); g.arc(MX(x), MZ(z), r, 0, 7); g.fill(); };
  g.font = 'bold 12px sans-serif'; g.textAlign = 'center';
  places.forEach(p => {
    dot(p.x, p.z, '#38bdf8', 6);
    g.lineWidth = 3; g.strokeStyle = '#000';
    g.strokeText(p.name, MX(p.x), MZ(p.z) - 9);
    g.fillStyle = '#fde047';
    g.fillText(p.name, MX(p.x), MZ(p.z) - 9);
  });
  dot(pos.x, pos.z, '#fff', 7);
}

map.width = 640; map.height = 660;
drawMap = () => paint(map);

const busMap = document.createElement('canvas');
busMap.width = 640; busMap.height = 660;
busMap.style.cssText = 'position:fixed;z-index:40;left:50%;top:50%;transform:translate(-50%,-50%);max-height:90vh;max-width:95vw;display:none;cursor:pointer;border:3px solid #fde047;border-radius:12px;';
document.body.appendChild(busMap);

// Yo'l nuqtalari
const nodes = [];
for (let a = 0; a < Math.PI * 2; a += 5 / R) nodes.push({ x: Math.cos(a) * R, z: Math.sin(a) * R });
for (let v = -R; v <= R; v += 5) nodes.push({ x: v, z: 0 }, { x: 0, z: v });
const nearest = (x, z) => nodes.reduce((a, b) => Math.hypot(a.x - x, a.z - z) < Math.hypot(b.x - x, b.z - z) ? a : b);
function findPath(from, to) {
  const came = new Map([[from, null]]), queue = [from];
  for (const n of queue) {
    nodes.forEach(m => {
      if (!came.has(m) && Math.hypot(m.x - n.x, m.z - n.z) < 7) { came.set(m, n); queue.push(m); }
    });
  }
  const path = [];
  for (let n = to; n; n = came.get(n)) path.unshift(n);
  return path;
}

let trip = null;
function openBusMap() {
  if (!myBus || trip) return;
  paint(busMap);
  busMap.style.display = 'block';
  document.exitPointerLock();
  say('Haydovchi: Qayerga boramiz?');
}

busMap.onclick = e => {
  const r = busMap.getBoundingClientRect();
  const x = (e.clientX - r.left) * 640 / r.width, y = (e.clientY - r.top) * 660 / r.height;
  const p = places.find(p => Math.hypot(MX(p.x) - x, MZ(p.z) - 6 - y) < 22);
  if (!p || !myBus || trip) return;
  busMap.style.display = 'none';
  renderer.domElement.requestPointerLock();

  const bus = myBus, at = bus.g.position;
  const path = findPath(nearest(at.x, at.z), nearest(p.dx, p.dz));
  autos.splice(autos.indexOf(bus), 1);
  if (bus.walker) { scene.remove(bus.walker.p.g); bus.walker = null; }
  bus.wait = 0;
  const home = { x: at.x, z: at.z };
  trip = { bus, p, home, path: [...path], back: [...path].reverse().concat(home), going: true, delay: 5 };

  say(`Qorbobo: Meni ${p.name} oldiga olib boring!`);
  const current = trip;
  setTimeout(() => { if (trip === current) say('Haydovchi: Xo‘p bo‘ladi, ketdik!'); }, 3000);
};

addEventListener('keydown', e => {
  if (e.code === 'KeyM' && !e.repeat) openBusMap();
});

let riding = false;
const clock8 = new THREE.Clock();
(function tripLoop() {
  requestAnimationFrame(tripLoop);
  const dt = Math.min(clock8.getDelta(), 0.05);
  if (myBus && !riding) openBusMap();
  riding = !!myBus;
  if (!myBus) busMap.style.display = 'none';
  if (!trip) return;
  if (trip.delay > 0) { trip.delay -= dt; return; }

  const at = trip.bus.g.position, next = trip.path[0];
  if (next) {
    const dx = next.x - at.x, dz = next.z - at.z, d = Math.hypot(dx, dz), step = 25 * dt;
    if (d <= step) { at.set(next.x, 0, next.z); trip.path.shift(); }
    else {
      at.x += dx / d * step;
      at.z += dz / d * step;
      trip.bus.g.rotation.y = Math.atan2(-dz, dx);
    }
  } else if (trip.going) {
    // Manzil: faqat Qorbobo tushadi
    trip.going = false;
    trip.path = trip.back;
    trip.delay = 2;
    if (myBus === trip.bus) {
      myBus = null;
      ride = null;
      pos.set(trip.p.dx, 0, trip.p.dz);
      say(`Haydovchi: Yetib keldik, ${trip.p.name}!`);
    }
  } else {
    autos.push(trip.bus);
    trip = null;
  }
})();

// ========== AVTOBUS: 45 QADAM, TEZ ESHIK, TEZ YURISH ==========
const clock9 = new THREE.Clock();
(function fastBus() {
  requestAnimationFrame(fastBus);
  const dt = Math.min(clock9.getDelta(), 0.05), t = clock9.elapsedTime;

  buses.forEach(b => {
    b.road = b.count >= 45 ? 16 : 0;

    // Eshik tez ochilib yopiladi
    b.doorParts.forEach(d => {
      const target = d.userData.side * (b.wait > 0 ? 1.75 : 0.6);
      d.position.x += (target - d.position.x) * 0.5;
    });

    // Bittasi tushadi, bittasi chiqadi
    if (b.wait > 0 && b.walker && !b.second) {
      const p = person(colors[Math.floor(Math.random() * 4)], 0.65);
      const from = b.walker.to, start = b.walker.p.g.position;
      p.g.position.set(from.x + 1, 0, from.z + 1);
      b.second = { p, to: { x: start.x + 1, z: start.z + 1 } };
    }
    if (b.second) {
      walk(b.second.p, b.second.to.x, b.second.to.z, 2.5, dt, t);
      if (b.wait <= 0) {
        scene.remove(b.second.p.g);
        b.second = null;
      }
    }

    // Tezroq yurish
    if (b.wait > 0 || !autos.includes(b)) return;
    const look = route((b.s + 8) % total, b.q);
    const blocked = people.some(p => near(p.g.position, look.x, look.z, 4)) ||
      autos.some(o => o !== b && o.q === b.q && (o.s - b.s + total) % total < 14);
    if (!blocked) b.s = (b.s + 10 * dt) % total;
  });
})();

// ========== BEKATLAR, AVTOBUS RANGLARI, PECHKA ==========
// Avtobuslar har xil rangda: qizil, yashil, binafsha
buses.forEach((b, i) => b.g.children[1].material.color.set([0xd62839, 0x16a34a, 0x7c3aed][i]));

// Bekatlar
const gap = total / 10;                       // taxminan 45 qadam
const stopIndex = s => Math.floor(((s - gap / 2 + total) % total) / gap);
const stops = [];
buses.forEach(b => {
  b.stopIdx = stopIndex(b.s);
  for (let k = 0; k < 10; k++) {
    const s = (k + 0.5) * gap;
    const at = route(s, b.q), next = route(s + 1, b.q);
    const len = Math.hypot(next.x - at.x, next.z - at.z);
    const dx = (next.x - at.x) / len, dz = (next.z - at.z) / len;

    const g = group(at.x - dz * 8.5, 0, at.z + dx * 8.5);
    g.rotation.y = Math.atan2(-dz, dx);
    box(5, 0.25, 2.2, flat(0x0a1f6b), 0, 4.2, 0, g);
    [-2.3, 2.3].forEach(v => box(0.2, 4.2, 0.2, dark, v, 2.1, 0.8, g));
    box(3.5, 0.25, 0.8, wood, 0, 1, 0.5, g);
    label('BEKAT ' + (stops.length + 1), 0, 5, 0, g);

    const wait = { x: at.x - dz * 6.5, z: at.z + dx * 6.5 };
    const p = person(colors[stops.length % 4], 0.7);
    p.g.position.set(wait.x, 0, wait.z);
    p.g.rotation.y = Math.atan2(dz, -dx);
    people.push(p);
    stops.push({ ...wait, p });
  }
});

// Pechka va mo'ri
const smokeMat = new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.45, depthWrite: false });
const puffs = [];
houses.forEach(h => {
  const x = h.x + 4.5 * h.d, z = h.z - 4 * h.d;
  box(1.4, 1.8, 1.2, dark, x, 0.9, z);                    // pechka
  box(0.8, 0.6, 0.1, basic(0xff7a1a), x, 0.8, z + 0.62 * h.d);  // olov
  box(0.45, 7, 0.45, stone, x, 5.2, z);                   // quvur
  box(1, 0.4, 1, red, x, 8.8, z);                         // mo'ri
  solid(x, z, 0.8);
  for (let i = 0; i < 5; i++) {
    const m = ball(0.45, smokeMat, x, 9.2, z);
    puffs.push({ m, x, z, phase: i / 5 });
  }
});

const clock10 = new THREE.Clock();
(function stopsAndSmoke() {
  requestAnimationFrame(stopsAndSmoke);
  clock10.getDelta();
  const t = clock10.elapsedTime;

  // Avtobus faqat bekatda to'xtaydi
  buses.forEach(b => {
    const i = stopIndex(b.s);
    b.road = i !== b.stopIdx ? 16 : 0;
    b.stopIdx = i;
  });
  stops.forEach(s => s.p.g.visible = !buses.some(b => b.wait > 0 && near(b.g.position, s.x, s.z, 10)));

  puffs.forEach(p => {
    const a = (t * 0.25 + p.phase) % 1;
    p.m.position.set(p.x + a * 2, 9.2 + a * 6, p.z + Math.sin(a * 6) * 0.4);
    p.m.scale.setScalar(0.5 + a * 1.6);
  });
})();

// ========== QORA NUQTA TAGIDA KO'RSATMA, ESHIK YOPILISHI ==========
const tip = ui('left:50%;top:54%;transform:translateX(-50%);background:#000b;padding:8px 14px;border-radius:10px;white-space:nowrap;pointer-events:none;display:none;');

function tipText() {
  if (myBus) return myBus.wait > 0 ? 'Tushish uchun E ni bosing' : 'Xarita uchun M ni bosing';
  if (ride) return 'Tushish uchun E ni bosing';

  const openBus = buses.find(b => {
    const d = toWorld(b, 0, 3 * BUS);
    return b.wait > 0 && near(pos, d.x, d.z, 6);
  });
  if (openBus) return 'Avtobusga chiqish uchun E ni bosing';
  if (stops.some(s => near(pos, s.x, s.z, 6))) return 'Bekat: avtobus kelishini kuting';

  if (active && active.g.position.distanceTo(pos) < 6) return 'Sovg‘a berish uchun T ni bosing';
  if (held) return heldType === 'qor' ? 'To‘pni qo‘yish uchun T ni bosing' : 'Qora nuqtani qor odamga to‘g‘rilab, T ni bosing';
  if (near(pos, 0, -188, 10)) return 'Sovg‘a olish uchun E (hammasi uchun 2 marta E)';

  const door = doors.find(o => near(pos, o.h.x, o.z, 4.5));
  if (door) return door.open ? 'Eshikni yopish uchun E ni bosing' : 'Eshikni ochish uchun E ni bosing';
  const rack = racks.find(r => near(pos, r.x, r.z, 4));
  if (rack) return `${rack.type}: ${gear === rack.type ? 'yechish' : 'kiyish'} uchun E ni bosing`;
  if (near(pos, 40, -50, 14)) return 'Charxpalakka chiqish uchun E ni bosing';
  if (near(pos, -40, 45, 12)) return 'Otga minish uchun E ni bosing';
  if (rolling || balls.some(b => near(pos, b.position.x, b.position.z, b.scale.x + 2.5))) {
    if (snowZones.some(([x, z]) => near(pos, x, z, 18))) return 'Qor to‘pini olish uchun E ni bosing';
  }
  if (tables.some(t => near(pos, t.x, t.z, 5))) return 'Sabzi, tosh, yog‘och olish uchun E ni bosing';
  if (snowZones.some(([x, z]) => near(pos, x, z, 16))) return 'Qor to‘pi yasash uchun Q + W ni bosing';
  return '';
}

let boarded = false;
(function tips() {
  requestAnimationFrame(tips);
  // Avtobusga kirishingiz bilan eshik yopiladi
  if (myBus && !boarded) myBus.wait = Math.min(myBus.wait, 0.01);
  boarded = !!myBus;

  const text = tipText();
  tip.textContent = text;
  const mapOpen = busMap.style.display !== 'none' || map.style.display !== 'none' || guide.style.display !== 'none';
  tip.style.display = text && !mapOpen ? 'block' : 'none';
})();

// ========== AVTOBUSGA KIRGANDA: ESHIK YOPILADI, XARITA OCHILADI ==========
// "Bekatni kuting" yozuvini olib tashlash
const saySaved = say;
say = function (text, pitch) {
  if (text !== 'Bekatni kuting!') saySaved(text, pitch);
};

// Avtobus ichida "M ni bosing" yozuvi chiqmaydi
const tipSaved = tipText;
tipText = function () {
  return myBus ? '' : tipSaved();
};

let entered = false;
(function boardBus() {
  requestAnimationFrame(boardBus);
  if (myBus && !entered) {
    // Eshik darhol yopiladi va avtobus yuradi
    myBus.wait = Math.min(myBus.wait, 0.01);
    myBus.doorParts.forEach(d => d.position.x = d.userData.side * 0.6);

    // Oldingi safar tugamagan bo'lsa, bekor qilinadi
    if (trip) {
      autos.push(trip.bus);
      trip = null;
    }
    if (busMap.style.display === 'none') openBusMap();
  }
  entered = !!myBus;

  // Joy tanlangach, kutmasdan yo'lga chiqadi
  if (trip && trip.going && trip.delay > 0.3) trip.delay = 0.3;
})();

// ========== POYEZDLAR ==========
const T = 141, STEP = Math.PI * 2 / 9, TAU = Math.PI * 2;
const norm = a => ((a % TAU) + TAU) % TAU;

// Tog'ni relsdan uzoqlashtirish va yo'ldagi archalarni olib tashlash
scene.children.filter(o => o.isMesh && o.position.x === 0 && o.position.z === -158).forEach(o => {
  o.position.z = -163;
  o.scale.x = o.scale.z = 0.65;
});
solids.filter(s => s.x === 0 && s.z === -158).forEach(s => { s.z = -163; s.r = 14; });
scene.children.filter(g => g.isGroup && g.children.some(o => o.material === leaf) &&
  Math.abs(Math.hypot(g.position.x, g.position.z) - T) < 10).forEach(g => {
  scene.remove(g);
  for (let i = solids.length - 1; i >= 0; i--)
    if (solids[i].x === g.position.x && solids[i].z === g.position.z) solids.splice(i, 1);
});

// 3-yo'l va relslar
const flatRing = (a, b, m, y) => mesh(new THREE.RingGeometry(a, b, 160), m, 0, y, 0).rotation.x = -Math.PI / 2;
flatRing(136, 147, dark, 0.125);
flatRing(139, 139.4, snow, 0.45);
flatRing(142.6, 143, snow, 0.45);
for (let a = 0; a < TAU; a += 0.018)
  box(6, 0.25, 0.8, wood, Math.cos(a) * T, 0.25, Math.sin(a) * T).rotation.y = -a;

// Poyezd bekatlari
for (let k = 0; k < 9; k++) {
  const a = 0.1 + k * STEP;
  const g = group(Math.cos(a) * 149.5, 0, Math.sin(a) * 149.5);
  g.rotation.y = -a - Math.PI / 2;
  box(10, 0.4, 4, stone, 0, 0.2, 0, g);
  [-4, 4].forEach(x => box(0.3, 5, 0.3, dark, x, 2.5, 0, g));
  box(10, 0.3, 4, dark, 0, 5, 0, g);
  label('POYEZD BEKATI ' + (k + 1), 0, 6, 0, g);
}

// Poyezdlar
const gray = flat(0x8b929c), black = flat(0x15171c);
function wheels(g) {
  [-4.5, -2, 2, 4.5].forEach(x => [-1.7, 1.7].forEach(z =>
    mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.4, 18), black, x, 0.9, z, g).rotation.x = Math.PI / 2));
}
const trains = [0, 1, 2].map(n => {
  const loco = group(0, 0, 0);
  box(11, 0.6, 4.4, black, 0, 1.5, 0, loco);
  mesh(new THREE.CylinderGeometry(1.9, 1.9, 7, 20), black, 1.5, 3.7, 0, loco).rotation.z = Math.PI / 2;
  box(3.8, 4.8, 4.4, gray, -3.4, 4.2, 0, loco);
  box(4.4, 0.4, 4.8, black, -3.4, 6.8, 0, loco);
  box(2, 1.3, 4.5, basic(0xffe9a8), -3.4, 5.2, 0, loco);
  mesh(new THREE.CylinderGeometry(0.8, 0.5, 2.4, 14), black, 3.5, 6.4, 0, loco);
  ball(0.45, basic(0xfff3b0), 5.2, 3.7, 0, loco);
  cone(2.2, 1.8, 4, gray, 6.2, 1.5, 0, loco).rotation.z = -Math.PI / 2;
  wheels(loco);
  label('POYEZD ' + (n + 1), 0, 8.2, 0, loco);
  const cars = [{ g: loco }], doors = [];

  for (let w = 0; w < 2; w++) {
    const g = group(0, 0, 0);
    box(13, 0.5, 4.5, black, 0, 1.2, 0, g);
    box(13, 0.4, 4.7, black, 0, 6.6, 0, g);
    box(13, 1.6, 0.2, gray, 0, 2.2, 2.2, g);
    [-4, 4].forEach(x => box(5, 1.6, 0.2, gray, x, 2.2, -2.2, g));
    [-6.4, 6.4].forEach(x => box(0.2, 5.2, 4.5, gray, x, 4, 0, g));
    [-4, -1.6, 1.6, 4].forEach(x => [-2.2, 2.2].forEach(z => box(0.25, 3.6, 0.2, gray, x, 4.7, z, g)));
    [-1, 1].forEach(side => {
      const d = box(1.5, 5, 0.15, black, side * 0.75, 3.9, -2.3, g);
      d.userData.side = side;
      doors.push(d);
    });
    // 5 ta o'rindiq (2 vagonda jami 10 ta)
    for (let s = 0; s < 5; s++) {
      const x = -5 + s * 2.5;
      box(1.2, 0.3, 1.1, red, x, 2.2, 1.5, g);
      box(1.2, 1.3, 0.2, red, x, 2.9, 2, g);
      if (s % 2 === 0) {
        const p = person(colors[(s + w) % 4], 0.65);
        g.add(p.g);
        p.g.position.set(x, 1.4, 1.4);
        p.g.rotation.y = Math.PI;
        p.limbs[2].rotation.x = p.limbs[3].rotation.x = -1.4;
      }
    }
    wheels(g);
    cars.push({ g });
  }
  const smoke = Array.from({ length: 8 }, (_, i) => ({ m: ball(0.9, smokeMat, 0, -10, 0), age: i / 8 }));
  return { cars, doors, smoke, a: 0.1 + n * 3 * STEP - 0.05, next: n * 3, wait: 0, goal: null };
});

function place(tr) {
  tr.cars.forEach((c, i) => {
    const a = tr.a - i * 0.103;
    c.g.position.set(Math.cos(a) * T, 0, Math.sin(a) * T);
    c.g.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
  });
}
trains.forEach(place);

// Poyezd xaritasi
const paintSaved = paint;
paint = function (canvas) {
  paintSaved(canvas);
  const g = canvas.getContext('2d');
  g.strokeStyle = '#cbd5e1'; g.lineWidth = 4; g.setLineDash([8, 6]);
  g.beginPath(); g.arc(MX(0), MZ(0), T * 1.8, 0, 7); g.stroke();
  g.setLineDash([]);
  trains.forEach(tr => {
    g.fillStyle = '#fff';
    g.fillRect(MX(tr.cars[0].g.position.x) - 6, MZ(tr.cars[0].g.position.z) - 6, 12, 12);
  });
};
const trainMap = document.createElement('canvas');
trainMap.width = 640; trainMap.height = 660;
trainMap.style.cssText = busMap.style.cssText;
trainMap.style.display = 'none';
document.body.appendChild(trainMap);

let myTrain = null;
function leave(x, z) {
  myTrain = null;
  ride = null;
  pos.set(x, 0, z);
  trainMap.style.display = 'none';
}
trainMap.onclick = e => {
  const r = trainMap.getBoundingClientRect();
  const x = (e.clientX - r.left) * 640 / r.width, y = (e.clientY - r.top) * 660 / r.height;
  const p = places.find(p => Math.hypot(MX(p.x) - x, MZ(p.z) - 6 - y) < 22);
  if (!p || !myTrain) return;
  trainMap.style.display = 'none';
  renderer.domElement.requestPointerLock();
  myTrain.goal = { p, a: norm(Math.atan2(p.dz, p.dx)) };
  myTrain.wait = 0;
  say(`Qorbobo: Meni ${p.name} oldiga olib boring!`);
};

const doorOf = (tr, i) => toWorld(tr.cars[i], 0, -5);
const openTrain = () => trains.find(tr => tr.wait > 0 && [1, 2].some(i => near(pos, doorOf(tr, i).x, doorOf(tr, i).z, 5)));

addEventListener('keydown', e => {
  if (e.code !== 'KeyE' || e.repeat) return;
  if (myTrain) {
    e.stopImmediatePropagation();
    if (myTrain.wait > 0) {
      const out = doorOf(myTrain, 1);
      leave(out.x, out.z);
    }
    return;
  }
  if (ride) return;
  const tr = openTrain();
  if (!tr) return;
  e.stopImmediatePropagation();
  myTrain = tr;
  ride = 'train';
  tr.wait = 0.01;
  tr.goal = null;
  first = true;
  yaw = tr.cars[1].g.rotation.y - Math.PI / 2;
  pitch = 0;
  paint(trainMap);
  trainMap.style.display = 'block';
  document.exitPointerLock();
  say('Haydovchi: Qayerga boramiz?');
}, true);

const tipTrainSaved = tipText;
tipText = function () {
  if (myTrain) return myTrain.wait > 0 ? 'Tushish uchun E ni bosing' : '';
  if (openTrain()) return 'Poyezdga chiqish uchun E ni bosing';
  return tipTrainSaved();
};

const clock11 = new THREE.Clock();
(function trainLoop() {
  requestAnimationFrame(trainLoop);
  const dt = Math.min(clock11.getDelta(), 0.05);
  trains.forEach(tr => {
    if (tr.wait > 0) tr.wait -= dt;
    else {
      const busyAhead = trains.some(o => o !== tr && norm(o.a - tr.a) < 0.4);
      const target = tr.goal ? tr.goal.a : 0.1 + tr.next * STEP;
      const left = norm(target - tr.a);
      const step = (tr.goal ? 35 : 18) / T * dt;
      if (left <= step || left > TAU - 0.01) {
        tr.a = target;
        if (tr.goal) {
          const p = tr.goal.p;
          tr.goal = null;
          if (myTrain === tr) {
            leave(p.dx, p.dz);
            say(`Haydovchi: Yetib keldik, ${p.name}!`);
          }
          tr.next = Math.ceil(norm(tr.a - 0.1) / STEP) % 9;
        } else {
          tr.wait = 5;
          tr.next = (tr.next + 2) % 9;      // bitta bekat tashlab ketadi
        }
      } else if (!busyAhead) tr.a = norm(tr.a + step);
      place(tr);
    }
    tr.doors.forEach(d => d.position.x += (d.userData.side * (tr.wait > 0 ? 2.2 : 0.75) - d.position.x) * 0.4);

    // Tutun
    const chimney = toWorld(tr.cars[0], 3.5, 0);
    tr.smoke.forEach(s => {
      s.age += dt * 0.6;
      if (s.age >= 1) {
        s.age %= 1;
        s.m.position.set(chimney.x, 8, chimney.z);
      }
      s.m.position.y += dt * 4;
      s.m.scale.setScalar(0.5 + s.age * 2);
    });
  });

  if (myTrain) {
    keys.KeyW = keys.KeyA = keys.KeyS = keys.KeyD = false;
    const seat = toWorld(myTrain.cars[1], 0, 0);
    pos.set(seat.x, 1.5, seat.z);
  }
})();

// ========== MANZILGA YAQIN YO'LDA TUSHIRIB KETISH ==========
// Avtobus
let lastBus = null;
(function dropOnRoad() {
  requestAnimationFrame(dropOnRoad);
  if (lastBus && !myBus && trip && trip.bus === lastBus && !trip.going) {
    const out = toWorld(lastBus, 0, 4.5);
    pos.set(out.x, 0, out.z);
  }
  lastBus = myBus;
})();

// Poyezd
const leaveSaved = leave;
leave = function () {
  const door = doorOf(myTrain, 1);
  leaveSaved(door.x, door.z);
};


// ==========================================
// YANGI IMKONIYATLAR: BEKATLAR VA BOSHLAR
// ==========================================

// 1. BEKATLARNI XARITADA KO'RSATISH

const oldPaintFinal = paint;

paint = function(canvas) {
  oldPaintFinal(canvas);

  const g = canvas.getContext('2d');

  // Barcha bekatlarni chizish
  stops.forEach((stop, i) => {
    const x = MX(stop.x);
    const y = MZ(stop.z);

    // Bekat belgisi
    g.beginPath();
    g.arc(x, y, 8, 0, Math.PI * 2);
    g.fillStyle = '#facc15';
    g.fill();

    g.lineWidth = 2;
    g.strokeStyle = '#ffffff';
    g.stroke();

    // Bekat raqami
    g.font = 'bold 11px Arial';
    g.textAlign = 'center';
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#000000';
    g.lineWidth = 3;

    g.strokeText(i + 1, x, y - 12);
    g.fillText(i + 1, x, y - 12);
  });

  // Xarita belgilarining izohi
  g.font = 'bold 13px Arial';
  g.textAlign = 'left';
  g.fillStyle = '#facc15';
  g.fillText('● Bekatlar', 15, 25);

  g.fillStyle = '#ffffff';
  g.fillText('● Qorbobo', 15, 45);
};


// 2. BARCHA ODAMLARNING BOSHLARINI
// QIMIRLATISH

const headPivots = [];

function addHeadPivot(personGroup) {
  if (!personGroup || personGroup.userData.headAdded) return;

  // Odamning boshini topish
  const head = personGroup.children.find(o =>
    o.isMesh &&
    o.geometry?.parameters?.width === 0.9 &&
    Math.abs(o.position.y - 2.95) < 0.01
  );

  if (!head) return;

  const pivot = new THREE.Group();

  pivot.position.set(0, 2.95, 0);

  personGroup.add(pivot);

  // Boshni yangi aylanuvchi guruhga o'tkazish
  head.position.y = 0;
  pivot.add(head);

  // Ko'zlarni ham bosh bilan birga aylantirish
  const eyes = personGroup.children.filter(o =>
    o.isMesh &&
    o.position.y > 3 &&
    o.position.y < 3.2 &&
    o !== head
  );

  eyes.forEach(eye => {
    eye.position.y -= 2.95;
    pivot.add(eye);
  });

  personGroup.userData.headAdded = true;

  headPivots.push({
    pivot,
    phase: Math.random() * Math.PI * 2,
    santa: personGroup === S
  });
}


// Sahnadagi odamlarni topish
function findPeople(object) {
  if (!object) return;

  if (object.isGroup) {
    addHeadPivot(object);
  }

  object.children.forEach(child => findPeople(child));
}

findPeople(scene);


// 3. QORBOBONING BOSHINI M BILAN
// BOSHQARISH

let santaHeadMoving = false;

addEventListener('keydown', e => {
  if (e.code !== 'KeyM' || e.repeat) return;

  santaHeadMoving = !santaHeadMoving;

  say(
    santaHeadMoving
      ? 'Qorboboning boshi harakatlanmoqda!'
      : 'Qorboboning boshi to‘xtatildi!'
  );
});


// 4. QO'LLANMANI YANGILASH

guide.innerHTML += `
<br><br>
<b>🚌 BEKATLAR VA BOSHQARUV:</b>
<br>
M — Qorboboning boshini qimirlatish / to‘xtatish
<br>
X — Xarita va bekatlarni ko‘rish
<br>
🟡 — Xarita ustidagi sariq belgilar bekatlardir.
`;


// 5. ANIMATSIYA

const headClock = new THREE.Clock();

(function headAnimation() {
  requestAnimationFrame(headAnimation);

  const t = headClock.getElapsedTime();

  headPivots.forEach(h => {

    if (h.santa) {
      // Qorbobo faqat M bosilganda boshini qimirlatadi
      h.pivot.rotation.y = santaHeadMoving
        ? Math.sin(t * 2) * 0.45
        : 0;

      h.pivot.rotation.x = santaHeadMoving
        ? Math.sin(t * 1.5) * 0.12
        : 0;

    } else {
      // Boshqa odamlar avtomatik qimirlatadi
      h.pivot.rotation.y =
        Math.sin(t * 1.5 + h.phase) * 0.25;

      h.pivot.rotation.x =
        Math.sin(t * 1.1 + h.phase) * 0.08;
    }

  });

})();

// ========== QO‘LLANMANI SCROLL QILISH ==========

guide.style.maxHeight = '75vh';
guide.style.height = 'auto';
guide.style.overflowY = 'auto';
guide.style.overflowX = 'hidden';
guide.style.width = 'min(520px, calc(100vw - 32px))';
guide.style.boxSizing = 'border-box';
guide.style.padding = '20px';
guide.style.lineHeight = '2';
guide.style.cursor = 'auto';
guide.style.pointerEvents = 'auto';

// Sichqoncha g‘ildiragi bilan aylantirish
guide.addEventListener('wheel', e => {
  e.stopPropagation();
}, { passive: true });

// Qo‘llanma ochilganda tepadan boshlansin
const oldToggle = toggle;
toggle = function (element) {
  oldToggle(element);

  if (element === guide && element.style.display !== 'none') {
    element.scrollTop = 0;
  }
};

// ========== TRANSPORTLARNI XARITADA KO‘RSATISH ==========

// Qo‘llanmaga transport ma'lumotlarini qo‘shish
guide.innerHTML += `
<br><br>
<b>🚌 TRANSPORTLAR</b>
<br>🚌 Avtobuslar — yo‘llarda harakatlanadi va bekatlarda to‘xtaydi.
<br>🚗 Mashinalar — yo‘llarda harakatlanadi.
<br>🚆 Poyezd — temiryo‘l bo‘ylab harakatlanadi va bekatlarda to‘xtaydi.
<br>🟢 Yashil nuqta — avtobus bekati.
<br>🟡 Sariq nuqta — poyezd bekati.
<br>🔴 Qizil nuqta — mashina.
<br>🔵 Ko‘k nuqta — avtobus.
`;

// Xaritaga transport belgilarini chizish
const oldTransportPaint = paint;

paint = function(canvas) {
  oldTransportPaint(canvas);

  const g = canvas.getContext('2d');

  // Avtobus bekatlari
  if (typeof stops !== 'undefined') {
    stops.forEach(s => {
      g.fillStyle = '#22c55e';
      g.beginPath();
      g.arc(MX(s.x), MZ(s.z), 5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '10px sans-serif';
      g.fillText('A', MX(s.x), MZ(s.z) - 9);
    });
  }

  // Poyezd bekatlari
  for (let i = 0; i < 9; i++) {
    const a = 0.1 + i * STEP;
    const x = Math.cos(a) * T;
    const z = Math.sin(a) * T;

    g.fillStyle = '#facc15';
    g.beginPath();
    g.arc(MX(x), MZ(z), 6, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#fff';
    g.font = '10px sans-serif';
    g.fillText('P', MX(x), MZ(z) - 10);
  }

  // Harakatlanayotgan mashinalar
  cars.forEach(c => {
    g.fillStyle = '#ef4444';
    g.fillRect(
      MX(c.g.position.x) - 4,
      MZ(c.g.position.z) - 4,
      8, 8
    );
  });

  // Harakatlanayotgan avtobuslar
  buses.forEach(b => {
    g.fillStyle = '#38bdf8';
    g.fillRect(
      MX(b.g.position.x) - 6,
      MZ(b.g.position.z) - 5,
      12, 10
    );
  });
};

// Ochiq xaritalarni yangilab turish
(function updateTransportMaps() {
  requestAnimationFrame(updateTransportMaps);

  if (map.style.display !== 'none') paint(map);
  if (busMap.style.display !== 'none') paint(busMap);
  if (trainMap.style.display !== 'none') paint(trainMap);
})();

// ========== XARITADA TRANSPORTLAR HARAKATI ==========

const transportPaintBase = paint;

// Transport belgilarini chizish
paint = function(canvas) {
  transportPaintBase(canvas);

  const g = canvas.getContext('2d');

  function drawVehicle(vehicle, color, letter, size) {
    const x = MX(vehicle.g.position.x);
    const y = MZ(vehicle.g.position.z);

    // Xarita chegarasidan tashqaridagilarni chizmaymiz
    if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) return;

    g.save();
    g.translate(x, y);
    g.rotate(-vehicle.g.rotation.y);

    // Transport belgisi
    g.fillStyle = color;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(-size / 2, -size / 2, size, size, 3);
    g.fill();
    g.stroke();

    g.fillStyle = '#ffffff';
    g.font = 'bold 10px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(letter, 0, 0);

    g.restore();
  }

  // Oddiy mashinalar va taksilar
  cars.forEach(c => {
    drawVehicle(c, '#ef4444', 'M', 12);
  });

  // Avtobuslar va boshqa yo‘l transportlari
  autos.forEach(c => {
    if (buses.includes(c)) return;
    drawVehicle(c, '#f97316', 'M', 13);
  });

  // Avtobuslar
  buses.forEach(b => {
    drawVehicle(b, '#2563eb', 'A', 17);
  });
};

// Xaritalarni doimiy yangilash
(function liveTransportMap() {
  requestAnimationFrame(liveTransportMap);

  if (map.style.display !== 'none') paint(map);
  if (busMap.style.display !== 'none') paint(busMap);
  if (trainMap.style.display !== 'none') paint(trainMap);
})();