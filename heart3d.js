/* FetalCardio — 3D-просмотрщик сердца плода (ES-модуль, подгружается со страницы #/heart3d).
   Данные о структурах — FC.HEART3D (data/heart3d.js), геометрия — models/heart-normal.glb.
   Оси модели: X — к левой стороне плода, Y — краниально, Z — кпереди (мм). */
import * as THREE from "./vendor/three/three.module.min.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { GLTFLoader } from "./vendor/three/GLTFLoader.js";
import { RoomEnvironment } from "./vendor/three/RoomEnvironment.js";

/* «Анатомия»: цвета ближе к препарату — миокард мышечный, полости — кровь, сосуды — стенка */
const ANAT = {
  myo: "#a9473f", ra: "#6e1f24", rv: "#6e1f24", la: "#7d2226", lv: "#7d2226",
  aoarch: "#dcb0a4", dao: "#dcb0a4", bca: "#dcb0a4", lcca: "#dcb0a4", lsa: "#dcb0a4",
  mpa: "#d3a9a6", rpa: "#d3a9a6", lpa: "#d3a9a6", duct: "#d8b48e",
  svc: "#8a6f96", ivc: "#8a6f96", innv: "#8a6f96", azv: "#8a6f96", pv: "#b67c80", trachea: "#e9ddc9",
  tvalve: "#f1e7d6", mvalve: "#f1e7d6", pvalve: "#f1e7d6", avalve: "#f1e7d6"
};
const MYO_SCHEME_OPACITY = .32;
const VALVES = new Set(["tvalve", "mvalve", "pvalve", "avalve"]);

let current = null; // активный просмотрщик (один на страницу)

export function mount(root) {
  if (current) current.dispose();
  current = new Viewer(root);
  globalThis.__fcH3 = current; // для автотестов
  return current;
}

class Viewer {
  constructor(root) {
    this.root = root;
    this.H = globalThis.FC.HEART3D;
    this.byKey = Object.fromEntries(this.H.structures.map(s => [s.key, s]));
    this.canvasBox = root.querySelector("[data-h3-canvas]");
    this.labelsBox = root.querySelector("[data-h3-labels]");
    this.sliceCanvas = root.querySelector("[data-h3-slice]");
    this.status = root.querySelector("[data-h3-status]");
    this.info = root.querySelector("[data-h3-info]");
    this.meshes = {};
    this.selected = null;
    this.showLabels = true;
    this.planeY = null;
    this.mode = "scheme";
    this.sliceMode = "scheme";
    this.alive = true;
    this.init().catch(e => {
      console.error(e);
      if (this.status) this.status.textContent = "Не удалось загрузить 3D-модель. Нужен браузер с поддержкой WebGL.";
    });
  }

  async init() {
    const w = this.canvasBox.clientWidth, h = this.canvasBox.clientHeight;
    const renderer = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.localClippingEnabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    this.canvasBox.prepend(renderer.domElement);

    const scene = this.scene = new THREE.Scene();
    const camera = this.camera = new THREE.PerspectiveCamera(35, w / h, 1, 1000);
    camera.position.set(0, 10, 130);
    // мягкое освещение от окружения (блики и затенение складок) + направленный свет от камеры
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
    scene.environmentIntensity = .7;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, .6));
    const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(40, 80, 100); camera.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, .5); rim.position.set(-60, -20, -80); camera.add(rim);
    scene.add(camera);

    const controls = this.controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .08;
    controls.minDistance = 40; controls.maxDistance = 260;
    controls.target.set(0, 6, 0);

    // плоскость среза: сохраняем часть ниже плоскости (каудальнее), смотрим на сечение сверху
    this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e4);
    const pg = new THREE.PlaneGeometry(70, 70); pg.rotateX(-Math.PI / 2);
    this.planeMesh = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false }));
    this.planeMesh.visible = false;
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(pg), new THREE.LineBasicMaterial({ color: 0x5b8def, transparent: true, opacity: .7 }));
    this.planeMesh.add(edge);
    scene.add(this.planeMesh);

    const gltf = await new GLTFLoader().loadAsync(this.H.model);
    if (!this.alive) return;
    const found = []; gltf.scene.traverse(o => o.isMesh && found.push(o));
    found.forEach(o => {
      const k = o.name in this.byKey ? o.name : o.parent && o.parent.name in this.byKey ? o.parent.name : null;
      if (!k) return;
      o.material = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(this.byKey[k].color), roughness: .5, metalness: 0, side: THREE.FrontSide,
        clearcoat: .35, clearcoatRoughness: .45, sheen: .25, sheenRoughness: .6,
        clippingPlanes: [this.clip], clipShadows: true
      });
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      // внутренняя сторона поверхности — темнее: на срезе полость читается как сечение
      const back = new THREE.Mesh(o.geometry, new THREE.MeshBasicMaterial({
        color: new THREE.Color(this.byKey[k].color).multiplyScalar(.55), side: THREE.BackSide, clippingPlanes: [this.clip]
      }));
      back.raycast = () => {};
      o.add(back); o.userData.back = back;
      o.userData.key = k;
      o.geometry.computeBoundingBox();
      if (k === "myo") o.renderOrder = 2; // полупрозрачная оболочка — после полостей
      this.meshes[k] = o;
    });
    this.applyStyle();
    scene.add(gltf.scene);
    this.status.remove();

    // точки для номеров: центр каждой структуры
    this.labelEls = {};
    for (const s of this.H.structures) {
      const o = this.meshes[s.key]; if (!o) continue;
      const c = new THREE.Vector3(); o.geometry.boundingBox.getCenter(c);
      o.userData.anchor = this.surfacePoint(o, c);
      const el = document.createElement("button");
      el.type = "button"; el.className = "h3-num"; el.textContent = s.n; el.dataset.h3pick = s.key;
      el.title = s.name; el.setAttribute("aria-label", `${s.n}. ${s.name}`);
      this.labelsBox.append(el); this.labelEls[s.key] = el;
    }

    // выбор структуры касанием
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    let down = null;
    renderer.domElement.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener("pointerup", e => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
      const r = renderer.domElement.getBoundingClientRect();
      ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const hits = ray.intersectObjects(Object.values(this.meshes).filter(o => o.visible), false)
        .filter(h => this.planeY === null || h.point.y <= this.planeY + .01);
      // полупрозрачный миокард не перехватывает касание: выбирается структура под ним
      const h = hits.find(x => !(x.object.userData.key === "myo" && this.mode === "scheme")) || hits[0];
      this.select(h ? h.object.userData.key : null);
    });

    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.canvasBox);
    const loop = () => {
      if (!this.alive) return;
      this.raf = requestAnimationFrame(loop);
      controls.update();
      renderer.render(scene, camera);
      this.placeLabels();
    };
    loop();
    this.root.dispatchEvent(new CustomEvent("h3ready"));
  }

  /* точка на поверхности структуры, ближайшая к её центру (для тонких изогнутых сосудов центр рамки бывает вне сосуда) */
  surfacePoint(o, c) {
    const p = o.geometry.attributes.position, v = new THREE.Vector3();
    let best = null, bd = Infinity;
    for (let i = 0; i < p.count; i += 3) {
      v.fromBufferAttribute(p, i); const d = v.distanceToSquared(c);
      if (d < bd) { bd = d; best = v.clone(); }
    }
    return o.localToWorld(best);
  }

  resize() {
    const w = this.canvasBox.clientWidth, h = this.canvasBox.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  /* номер структуры, закрытой другой структурой, бледнеет (проверка лучом раз в несколько кадров) */
  updateOcclusion() {
    const cam = this.camera.position, dir = new THREE.Vector3(), ray = this.ray || (this.ray = new THREE.Raycaster());
    const vis = Object.values(this.meshes).filter(o => o.visible && !o.material.transparent);
    for (const k of Object.keys(this.labelEls)) {
      const a = this.planeY !== null && this.sliceCenters && this.sliceCenters[k] ? this.sliceCenters[k] : this.meshes[k].userData.anchor;
      dir.subVectors(a, cam); const dist = dir.length(); dir.normalize();
      ray.set(cam, dir); ray.far = dist - 1.2;
      const hit = ray.intersectObjects(vis, false).find(h => (this.planeY === null || h.point.y <= this.planeY + .01) && h.object.userData.key !== k);
      this.occluded[k] = !!hit;
    }
  }

  placeLabels() {
    if (!this.labelEls) return;
    this.occluded = this.occluded || {};
    if ((this.frame = (this.frame || 0) + 1) % 8 === 1) this.updateOcclusion();
    const w = this.canvasBox.clientWidth, h = this.canvasBox.clientHeight, v = new THREE.Vector3();
    for (const [k, el] of Object.entries(this.labelEls)) {
      const o = this.meshes[k];
      let show = this.showLabels && o.visible;
      let a = o.userData.anchor;
      if (show && this.planeY !== null) {
        // при срезе номера только у структур, попавших в сечение, — в центре их сечения
        const sc = this.sliceCenters && this.sliceCenters[k];
        if (sc) a = sc; else show = false;
      }
      if (!show) { el.hidden = true; continue; }
      v.copy(a).project(this.camera);
      if (v.z > 1) { el.hidden = true; continue; }
      el.hidden = false;
      el.classList.toggle("behind", !!this.occluded[k]);
      el.style.transform = `translate(${(v.x + 1) / 2 * w}px, ${(1 - v.y) / 2 * h}px) translate(-50%, -50%)`;
      el.classList.toggle("on", this.selected === k);
      el.classList.toggle("dim", !!this.selected && this.selected !== k);
    }
  }

  colorOf(k) { return new THREE.Color(this.mode === "anatomy" && ANAT[k] ? ANAT[k] : this.byKey[k].color); }

  /* цвет и прозрачность всех структур: режим окраски + выбранная структура */
  applyStyle() {
    for (const [k, o] of Object.entries(this.meshes)) {
      const base = this.colorOf(k); o.userData.base = base;
      const on = !this.selected || this.selected === k;
      let op = k === "myo" && this.mode === "scheme" ? MYO_SCHEME_OPACITY : 1;
      if (!on) op = Math.min(op, k === "myo" ? .15 : .35);
      const c = base.clone(); if (!on) c.lerp(new THREE.Color(0xd5d9e0), .7);
      const m = o.material, bm = o.userData.back.material;
      m.color.copy(c); m.emissive.set(this.selected === k ? 0x332200 : 0x000000);
      m.transparent = op < 1; m.opacity = op; m.depthWrite = op === 1;
      bm.color.copy(c).multiplyScalar(.55); bm.transparent = op < 1; bm.opacity = op; bm.depthWrite = op === 1;
      m.needsUpdate = bm.needsUpdate = true;
    }
  }

  setMode(mode) { this.mode = mode; this.applyStyle(); this.drawSlice(); }
  setSliceMode(mode) { this.sliceMode = mode; this.drawSlice(); }

  select(key) {
    this.selected = key && this.selected !== key ? key : null;
    this.applyStyle();
    const s = this.selected && this.byKey[this.selected];
    if (this.info) this.info.innerHTML = s
      ? `<b>${s.n}. ${esc(s.name)}</b> (${esc(s.abbr)})`
      : `<span class="muted">Нажмите на структуру или номер — появится название.</span>`;
    this.root.querySelectorAll("[data-h3pick]").forEach(b => b.matches("li [data-h3pick]") && b.setAttribute("aria-pressed", b.dataset.h3pick === this.selected));
    this.drawSlice();
  }

  setGroup(id, visible) {
    for (const s of this.H.structures) if (s.group === id && this.meshes[s.key]) this.meshes[s.key].visible = visible;
    if (this.selected && !this.meshes[this.selected].visible) this.select(null);
    this.computeSlice(); this.drawSlice();
  }

  setLabels(on) { this.showLabels = on; }

  setPlane(y, animate) {
    this.planeY = y;
    const on = y !== null;
    this.clip.constant = on ? y : 1e4;
    this.planeMesh.visible = on;
    if (on) this.planeMesh.position.y = y;
    this.computeSlice(); this.drawSlice();
    if (animate) this.fly(on ? [0, y + 95, 80] : [0, 10, 130], [0, on ? y - 6 : 6, 0]);
  }

  view(name) {
    const P = { front: [0, 10, 130], left: [130, 10, 0], right: [-130, 10, 0], back: [0, 10, -130], top: [0, 135, 25] };
    this.fly(P[name], [0, this.planeY !== null ? this.planeY - 4 : 6, 0]);
  }

  fly(pos, target) {
    const c = this.camera, t = this.controls.target;
    const p0 = c.position.clone(), t0 = t.clone(), p1 = new THREE.Vector3(...pos), t1 = new THREE.Vector3(...target);
    const t0ms = performance.now(), dur = 600;
    const step = now => {
      if (!this.alive) return;
      const k = Math.min(1, (now - t0ms) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      c.position.lerpVectors(p0, p1, e); t.lerpVectors(t0, t1, e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* сечение всех видимых структур плоскостью y = planeY: отрезки по треугольникам */
  computeSlice() {
    this.slice = null; this.sliceCenters = null;
    if (this.planeY === null) return;
    const y = this.planeY, out = {}, centers = {};
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (const [k, o] of Object.entries(this.meshes)) {
      if (!o.visible) continue;
      const bb = o.geometry.boundingBox;
      if (bb.min.y > y || bb.max.y < y) continue;
      const pos = o.geometry.attributes.position, idx = o.geometry.index, segs = [];
      const n = idx ? idx.count : pos.count;
      for (let i = 0; i < n; i += 3) {
        const i0 = idx ? idx.getX(i) : i, i1 = idx ? idx.getX(i + 1) : i + 1, i2 = idx ? idx.getX(i + 2) : i + 2;
        a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
        const pts = [];
        for (const [p, q] of [[a, b], [b, c], [c, a]]) {
          const dp = p.y - y, dq = q.y - y;
          if ((dp < 0) !== (dq < 0)) { const t = dp / (dp - dq); pts.push([p.x + (q.x - p.x) * t, p.z + (q.z - p.z) * t]); }
        }
        if (pts.length === 2) segs.push(pts);
      }
      if (!segs.length) continue;
      out[k] = loops(segs);
      // центр номера — центр самого большого контура (у миокарда — внешнего)
      const big = out[k].reduce((m, l) => (Math.abs(area(l)) > Math.abs(area(m)) ? l : m));
      let sx = 0, sz = 0; big.forEach(p => { sx += p[0]; sz += p[1]; });
      centers[k] = new THREE.Vector3(sx / big.length, y, sz / big.length);
      if (k === "myo") centers[k] = wallPoint(out[k], centers[k]);
    }
    this.slice = out; this.sliceCenters = centers;
  }

  /* 2D-вид сечения: верх — передняя стенка (Z+), левая сторона плода (X+) — справа */
  drawSlice() {
    const cv = this.sliceCanvas; if (!cv) return;
    const box = cv.closest("[data-h3-slicebox]");
    if (box) box.hidden = this.planeY === null;
    if (this.planeY === null || !this.slice) return;
    const dpr = Math.min(devicePixelRatio, 2), W = cv.clientWidth || 300, Hh = cv.clientHeight || 300;
    cv.width = W * dpr; cv.height = Hh * dpr;
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, Hh);
    const all = Object.values(this.slice).flat(2);
    if (!all.length) return;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [x, z] of all) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    const pad = 26, s = Math.min((W - 2 * pad) / (x1 - x0 || 1), (Hh - 2 * pad) / (z1 - z0 || 1));
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const X = x => W / 2 + (x - cx) * s, Y = z => Hh / 2 - (z - cz) * s;
    const echo = this.sliceMode === "echo";
    cv.classList.toggle("echo", echo);
    const fg = echo ? "#ffe27a" : getComputedStyle(this.root).color;
    const path = ls => { const p = new Path2D(); ls.forEach(l => { l.forEach(([x, z], i) => i ? p.lineTo(X(x), Y(z)) : p.moveTo(X(x), Y(z))); p.closePath(); }); return p; };
    // миокард — первым: его кольцо (внешний контур минус полости) под остальными структурами
    // клапаны — последними, поверх полостей
    const rank = k => (k === "myo" ? 0 : VALVES.has(k) ? 2 : 1);
    const order = Object.keys(this.slice).sort((a, b) => rank(a) - rank(b));
    if (echo) this.echoBackground(g, W, Hh);
    for (const k of order) {
      const p = path(this.slice[k]), dim = this.selected && this.selected !== k;
      g.globalAlpha = dim ? .3 : 1;
      if (echo) {
        if (k === "myo") { g.fillStyle = "#b9b5ae"; g.fill(p, "evenodd"); this.speckle(g, p, W, Hh); }
        else if (VALVES.has(k)) { g.fillStyle = "#f4f2ec"; g.fill(p, "nonzero"); g.strokeStyle = "#f4f2ec"; g.lineWidth = 1.4; g.stroke(p); }
        else { g.fillStyle = k === "trachea" ? "#1a1a1a" : "#050505"; g.fill(p, "evenodd"); }
        if (this.selected === k) { g.strokeStyle = fg; g.lineWidth = 2.5; g.stroke(p); }
      } else {
        const col = "#" + this.meshes[k].userData.base.getHexString();
        g.fillStyle = VALVES.has(k) ? "#c99a2e" : col; g.globalAlpha = (dim ? .3 : 1) * (k === "myo" ? .55 : VALVES.has(k) ? .9 : .28); g.fill(p, VALVES.has(k) ? "nonzero" : "evenodd");
        g.globalAlpha = dim ? .3 : 1; g.strokeStyle = col; g.lineWidth = this.selected === k ? 3.2 : k === "myo" ? 1.2 : 2; g.stroke(p);
      }
    }
    g.globalAlpha = 1;
    if (this.showLabels) for (const k of order) {
      const sc = this.sliceCenters[k], s3 = this.byKey[k];
      g.fillStyle = fg; g.font = "700 12px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(String(s3.n), X(sc.x), Y(sc.z));
    }
    g.globalAlpha = .7; g.fillStyle = fg; g.font = "600 11px Inter, system-ui, sans-serif";
    g.textAlign = "center"; g.fillText("кпереди", W / 2, 10); g.fillText("кзади", W / 2, Hh - 9);
    g.save(); g.translate(W - 9, Hh / 2); g.rotate(Math.PI / 2); g.fillText("левая сторона плода", 0, 0); g.restore();
    g.save(); g.translate(9, Hh / 2); g.rotate(-Math.PI / 2); g.fillText("правая сторона плода", 0, 0); g.restore();
    g.globalAlpha = 1;
  }

  /* «Как на УЗИ»: фон — ткани средней яркости с зернистостью (условно) */
  echoBackground(g, W, H) {
    g.fillStyle = "#3d3b38"; g.fillRect(0, 0, W, H);
    this.speckle(g, null, W, H, .22);
  }
  speckle(g, clip, W, H, a = .3) {
    if (!this.noise) {
      const n = document.createElement("canvas"); n.width = n.height = 128;
      const c = n.getContext("2d"), d = c.createImageData(128, 128);
      let r = 12345; const rnd = () => (r = (r * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
      for (let i = 0; i < d.data.length; i += 4) { const v = rnd() ** 2.2 * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
      c.putImageData(d, 0, 0); this.noise = n;
    }
    g.save(); if (clip) g.clip(clip, "evenodd");
    g.globalAlpha = a; g.globalCompositeOperation = "overlay";
    g.fillStyle = g.createPattern(this.noise, "repeat"); g.fillRect(0, 0, W, H);
    g.restore();
  }

  dispose() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    this.ro && this.ro.disconnect();
    this.controls && this.controls.dispose();
    if (this.scene) this.scene.traverse(o => { if (o.isMesh || o.isLineSegments) { o.geometry.dispose(); o.material.dispose(); } });
    this.labelsBox && this.labelsBox.replaceChildren();
    if (this.renderer) { this.renderer.dispose(); this.renderer.forceContextLoss(); }
  }
}

/* отрезки сечения → замкнутые контуры (концы отрезков склеиваются с точностью 1e-3 мм) */
function loops(segs) {
  const key = p => Math.round(p[0] * 1e3) + "," + Math.round(p[1] * 1e3);
  const adj = new Map(), used = new Uint8Array(segs.length);
  segs.forEach(([p, q], i) => { for (const e of [p, q]) { const k = key(e); (adj.get(k) || adj.set(k, []).get(k)).push(i); } });
  const out = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1; const loop = [segs[i][0], segs[i][1]];
    let end = segs[i][1];
    for (;;) {
      const nx = (adj.get(key(end)) || []).find(j => !used[j]);
      if (nx === undefined) break;
      used[nx] = 1; const [p, q] = segs[nx];
      end = key(p) === key(end) ? q : p; loop.push(end);
    }
    if (loop.length > 2) out.push(loop);
  }
  return out.length ? out : segs.map(s => s.slice());
}
function area(l) { let a = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; }
function inside(ls, x, z) { let c = false; for (const l of ls) for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const [xi, zi] = l[i], [xj, zj] = l[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }
/* точка внутри стенки (кольца) миокарда: ближайшая к центру вершина, сдвинутая внутрь ткани */
function wallPoint(ls, c) {
  let best = null, bd = Infinity;
  for (const l of ls) for (let i = 0; i < l.length; i += 6) {
    const [x, z] = l[i];
    for (const d of [.6, 1, 1.5]) for (const [dx, dz] of [[d, 0], [-d, 0], [0, d], [0, -d]]) {
      if (!inside(ls, x + dx, z + dz)) continue;
      const dist = (x + dx - c.x) ** 2 + (z + dz - c.z) ** 2;
      if (dist < bd) { bd = dist; best = [x + dx, z + dz]; }
    }
  }
  return best ? new THREE.Vector3(best[0], c.y, best[1]) : c;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
