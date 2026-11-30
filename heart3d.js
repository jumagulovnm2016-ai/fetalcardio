/* FetalCardio — 3D-просмотрщик сердца плода (ES-модуль, подгружается со страницы #/heart3d).
   Данные о структурах — элемент FC.HEART3D (data/heart3d.js), геометрия — models/heart-<id>.glb.
   Оси модели: X — к левой стороне плода, Y — краниально, Z — кпереди (мм). */
import * as THREE from "./vendor/three/three.module.min.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { GLTFLoader } from "./vendor/three/GLTFLoader.js";

let current = null; // активный просмотрщик (один на страницу)

export function mount(root, model) {
  if (current) current.dispose();
  current = new Viewer(root, model);
  globalThis.__fcH3 = current; // для автотестов
  return current;
}

class Viewer {
  constructor(root, model) {
    this.root = root;
    this.H = model;
    this.byKey = Object.fromEntries(this.H.structures.map(s => [s.key, s]));
    this.canvasBox = root.querySelector("[data-h3-canvas]");
    this.labelsBox = root.querySelector("[data-h3-labels]");
    this.sliceCanvas = root.querySelector("[data-h3-slice]");
    this.status = root.querySelector("[data-h3-status]");
    this.info = root.querySelector("[data-h3-info]");
    this.phaseEl = root.querySelector("[data-h3phase]");
    this.meshes = {};
    this.selected = null;
    this.showLabels = true;
    this.planeY = null;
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
    this.canvasBox.prepend(renderer.domElement);

    const scene = this.scene = new THREE.Scene();
    const camera = this.camera = new THREE.PerspectiveCamera(35, w / h, 1, 1000);
    camera.position.set(0, 10, 130);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8890a0, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(40, 80, 100); camera.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, .6); rim.position.set(-60, -20, -80); camera.add(rim);
    scene.add(camera);

    const controls = this.controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = .08;
    controls.minDistance = 40; controls.maxDistance = 260;
    controls.target.set(0, 6, 0);

    // плоскость среза: сохраняем часть ниже плоскости (каудальнее), смотрим на сечение сверху
    this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e4);
    // общие для всех материалов параметры сокращения (заполняются при включении анимации)
    this.motionU = {
      uOn: { value: 0 },
      uCh: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 1)) },
      uAmp: { value: [0, 0, 0, 0] }
    };
    this.valveU = {};
    this.anim = { on: false, tempo: "slow", flow: null, points: null, last: 0, phase: 0 };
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
      // узлы glb, которых нет в списке структур (например, миокард «myo»), не показываются
      if (!k) { o.removeFromParent(); o.geometry.dispose(); return; }
      const wall = this.byKey[k].group === "walls";
      o.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(this.byKey[k].color), roughness: wall ? .7 : .55, metalness: 0, side: THREE.FrontSide,
        clippingPlanes: [this.clip], clipShadows: true,
        // стенка почти совпадает с поверхностью полостей: сдвиг глубины убирает мерцание на стыке
        polygonOffset: wall, polygonOffsetFactor: wall ? 2 : 0, polygonOffsetUnits: wall ? 2 : 0
      });
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      // внутренняя сторона поверхности — темнее: на срезе полость читается как сечение
      const back = new THREE.Mesh(o.geometry, new THREE.MeshBasicMaterial({
        color: new THREE.Color(this.byKey[k].color).multiplyScalar(.55), side: THREE.BackSide, clippingPlanes: [this.clip],
        polygonOffset: wall, polygonOffsetFactor: wall ? 2 : 0, polygonOffsetUnits: wall ? 2 : 0
      }));
      back.raycast = () => {};
      o.add(back); o.userData.back = back;
      // анимация: общая деформация камер; у клапанов — ещё и раскрытие створок
      const vu = this.byKey[k].group === "valves" && k !== "foflap" ? this.valveUniforms(k) : null;
      if (k !== "trachea") { addMotion(o.material, this.motionU, vu); addMotion(back.material, this.motionU, vu); }
      o.userData.key = k; o.userData.base = o.material.color.clone();
      o.geometry.computeBoundingBox();
      this.meshes[k] = o;
    });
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
      this.select(hits.length ? hits[0].object.userData.key : null);
    });

    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.canvasBox);
    const loop = () => {
      if (!this.alive) return;
      this.raf = requestAnimationFrame(loop);
      controls.update();
      this.tick();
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
    const vis = Object.values(this.meshes).filter(o => o.visible && o.material.opacity === 1);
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

  select(key) {
    this.selected = key && this.selected !== key ? key : null;
    for (const [k, o] of Object.entries(this.meshes)) {
      const on = !this.selected || this.selected === k;
      o.material.color.copy(o.userData.base);
      if (!on) o.material.color.lerp(new THREE.Color(0xd5d9e0), .7);
      o.material.emissive.set(this.selected === k ? 0x332200 : 0x000000);
      const bm = o.userData.back.material;
      bm.color.copy(o.userData.base).multiplyScalar(.55); if (!on) bm.color.lerp(new THREE.Color(0xd5d9e0), .7);
      // в режиме кровотока стенки и полости полупрозрачны, чтобы был виден ток крови; клапаны — нет
      const g = this.byKey[k].group, glass = this.anim.on && g !== "valves" ? (g === "walls" ? .1 : .2) : 1;
      o.userData.back.visible = glass === 1;   // в режиме кровотока внутренние стороны не рисуем — меньше слоёв
      const op = Math.min(glass, on ? 1 : .35), solid = op === 1;
      for (const m of [o.material, bm]) {
        if (m.transparent !== !solid) m.needsUpdate = true;   // смена прозрачности требует пересборки шейдера
        m.transparent = !solid; m.opacity = op; m.depthWrite = solid;
      }
    }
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

  valveUniforms(k) {
    return this.valveU[k] = { uVc: { value: new THREE.Vector3() }, uVn: { value: new THREE.Vector3(0, 1, 0) }, uVR: { value: 0 }, uOpen: { value: 0 } };
  }

  /* Сердцебиение и кровоток: схема. Деформация камер — плавное поле вокруг центров камер (без разрывов поверхности),
     клапаны открываются по фазам цикла, частицы идут по осевым линиям кровотока плода (models/heart-<id>.flow.json). */
  async setAnimation(on, tempo) {
    if (tempo) this.anim.tempo = tempo;
    if (on && !this.anim.flow) {
      try { this.anim.flow = await (await fetch(this.H.model.replace(/\.glb$/, ".flow.json"))).json(); }
      catch (e) { if (this.info) this.info.textContent = "Не удалось загрузить данные кровотока."; return false; }
      if (!this.alive) return false;
      const F = this.anim.flow, keys = ["ra", "rv", "la", "lv"];
      keys.forEach((k, i) => { const c = F.chambers[k]; this.motionU.uCh.value[i].set(c.c[0], c.c[1], c.c[2], c.r * 1.15); });
      for (const [k, v] of Object.entries(F.valves)) {
        const u = this.valveU[k]; if (!u) continue;
        u.uVc.value.set(...v.c); u.uVn.value.set(...v.n); u.uVR.value = v.R;
      }
      this.buildParticles();
    }
    this.anim.on = !!on;
    this.motionU.uOn.value = on ? 1 : 0;
    if (this.anim.points) this.anim.points.visible = !!on;
    if (!on) { this.motionU.uAmp.value = [0, 0, 0, 0]; Object.values(this.valveU).forEach(u => u.uOpen.value = 0); }
    const sel = this.selected; this.selected = null; this.select(sel);  // пересчитать прозрачность, не меняя выбор
    return true;
  }

  buildParticles() {
    const F = this.anim.flow, col = { venous: new THREE.Color("#4f8cff"), ovale: new THREE.Color("#ff4d3d"), pulm: new THREE.Color("#ff8f80") };
    const P = [];
    F.paths.forEach((p, pi) => {
      const pts = p.pts.map(a => new THREE.Vector3(...a)), cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
      p._pts = pts; p._cum = cum; p._len = cum[cum.length - 1];
      // где путь проходит АВ- и полулунный клапан (ближайшая точка пути к центру кольца, не дальше 3 мм)
      const at = key => { const vc = F.valves[key] && new THREE.Vector3(...F.valves[key].c); if (!vc) return null;
        let bi = -1, bd = 3; pts.forEach((q, qi) => { const d = q.distanceTo(vc); if (d < bd) { bd = d; bi = qi; } }); return bi < 0 ? null : cum[bi]; };
      const right = p.kind === "venous";
      const sAV = at(right ? "tvalve" : "mvalve"), sSL = at(right ? "pvalve" : "avalve");
      p._sAV = sAV ?? (sSL !== null ? 0 : p._len); p._sSL = sSL ?? p._len;
      const n = Math.max(4, Math.round(p._len / 1.6));
      for (let j = 0; j < n; j++) P.push({ pi, s: (j / n) * p._len + Math.random() * .8, c: col[p.kind] || col.venous });
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(P.length * 3), 3));
    const cArr = new Float32Array(P.length * 3); P.forEach((q, i) => q.c.toArray(cArr, i * 3));
    geo.setAttribute("color", new THREE.BufferAttribute(cArr, 3));
    const cv = document.createElement("canvas"); cv.width = cv.height = 32;
    const g = cv.getContext("2d"), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.55, "rgba(255,255,255,.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
    const mat = new THREE.PointsMaterial({ size: 2.6, vertexColors: true, map: new THREE.CanvasTexture(cv), transparent: true,
      depthWrite: false, alphaTest: .05, clippingPlanes: [this.clip] });
    const pts = new THREE.Points(geo, mat); pts.renderOrder = 5; pts.frustumCulled = false;
    this.scene.add(pts);
    this.anim.points = pts; this.anim.parts = P;
  }

  /* Сердечный цикл плода при ЧСС 140/мин (период ≈ 429 мс; норма ЧСС 120–160/мин — ISUOG 2023).
     Длительности фаз ЛЖ — средние значения Mod-MPI во II–III триместре (Peixoto 2021; Hernandez-Andrade 2007):
     изоволюмическое сокращение ≈ 33 мс, изгнание ≈ 167 мс, изоволюмическое расслабление ≈ 43 мс.
     Оставшиеся ≈ 186 мс диастолы условно делятся на раннее наполнение (E) 78 мс, диастазис 15 мс и систолу
     предсердий (A) 93 мс; у плода наполнение двухфазное с преобладанием предсердного (E/A < 1), поэтому
     в модели предсердная фаза даёт 60 % прироста объёма желудочков. Ударный объём ПЖ ≈ 1,4 ЛЖ
     (Mielke & Benda 2001), поэтому размах сокращения ПЖ в 1,4 раза больше. Сам размах увеличен для наглядности. */
  static CYCLE_MS = [["ICT", 33, "Изоволюмическое сокращение"], ["ET", 167, "Изгнание"], ["IRT", 43, "Изоволюмическое расслабление"],
                     ["E", 78, "Раннее наполнение желудочков (E)"], ["D", 15, "Диастазис"], ["A", 93, "Систола предсердий (A)"]];
  tick() {
    const A = this.anim; if (!A.on) return;
    const now = performance.now() / 1000, dt = Math.min(.05, now - (A.last || now)); A.last = now;
    const C = Viewer.CYCLE_MS, T = C.reduce((a, c) => a + c[1], 0) / 1000;        // период, с (140/мин)
    const slow = A.tempo === "real" ? 1 : 4;                                       // «замедленно» — тот же цикл ×4
    A.phase = (A.phase + dt / (T * slow)) % 1;
    // текущая фаза и доля её прохождения
    let acc = 0, ph = C[0], u = 0;
    for (const c of C) { const d = c[1] / 1000 / T; if (A.phase < acc + d) { ph = c; u = (A.phase - acc) / d; break; } acc += d; }
    const smooth = x => x * x * (3 - 2 * x);
    // объём желудочков: 0 — конец диастолы, −1 — конец систолы
    let vv; switch (ph[0]) {
      case "ICT": vv = 0; break;
      case "ET": vv = -(1 - Math.pow(1 - u, 2)); break;            // быстрое раннее изгнание
      case "IRT": vv = -1; break;
      case "E": vv = -1 + .4 * smooth(u); break;
      case "D": vv = -.6; break;
      default: vv = -.6 + .6 * smooth(u);                            // A
    }
    // объём предсердий: наполняются в систолу желудочков, пассивно опорожняются в E, активно сокращаются в A
    let va; switch (ph[0]) {
      case "ICT": va = -.8 + .1 * u; break;
      case "ET": va = -.7 + 1.5 * u; break;
      case "IRT": va = .8 + .2 * u; break;
      case "E": va = 1 - .6 * smooth(u); break;
      case "D": va = .4; break;
      default: va = .4 - 1.2 * smooth(u);
    }
    const AMP_LV = .13, AMP_RV = AMP_LV * 1.42, AMP_AT = .07;
    const lv = AMP_LV * vv, rv = AMP_RV * vv, at = AMP_AT * va;
    this.motionU.uAmp.value = [at, rv, at, lv];   // ПП, ПЖ, ЛП, ЛЖ
    // клапаны: АВ открыты от конца IRT до начала ICT, полулунные — только в изгнание (короткое открытие/закрытие)
    const edge = (x, w) => Math.min(1, Math.max(0, Math.min(x / w, (1 - x) / w)));
    const avOpen = ph[0] === "E" || ph[0] === "D" || ph[0] === "A";
    const avU = ph[0] === "E" ? Math.min(1, u / .25) : ph[0] === "A" ? Math.min(1, (1 - u) / .15) : avOpen ? 1 : 0;
    const slU = ph[0] === "ET" ? edge(u, .12) : 0;
    for (const [k, w] of Object.entries(this.valveU)) w.uOpen.value = k === "tvalve" || k === "mvalve" ? avU : slU;
    if (this.phaseEl && this.phaseEl.dataset.ph !== ph[0]) { this.phaseEl.dataset.ph = ph[0]; this.phaseEl.textContent = ph[2]; }
    // скорость частиц по участкам: приток (до АВ-клапана), желудочек, артерии (после полулунного клапана)
    const base = 9 / slow * 3.5;  // мм/с в «реальном» темпе
    const sp = {
      in: ph[0] === "A" ? -.15 : ph[0] === "ET" || ph[0] === "ICT" || ph[0] === "IRT" ? .8 : 1.1,   // в систолу предсердий приток замедляется (a-волна)
      vent: avOpen ? (ph[0] === "A" ? 1.2 : ph[0] === "E" ? .9 : .2) : ph[0] === "ET" ? 1.6 : 0,
      art: ph[0] === "ET" ? 2.2 * (1 - u * .6) : .3                                                     // у плода в протоке и аорте есть диастолический кровоток
    };
    const pos = A.points.geometry.attributes.position, F = A.flow, v = new THREE.Vector3();
    A.parts.forEach((q, i) => {
      const p = F.paths[q.pi];
      const zone = q.s < p._sAV ? "in" : q.s < p._sSL ? "vent" : "art";
      q.s += sp[zone] * base * dt;
      if (q.s >= p._len) q.s -= p._len; if (q.s < 0) q.s = 0;
      let j = 1; while (j < p._cum.length - 1 && p._cum[j] < q.s) j++;
      const t = (q.s - p._cum[j - 1]) / ((p._cum[j] - p._cum[j - 1]) || 1);
      v.lerpVectors(p._pts[j - 1], p._pts[j], t);
      deformJS(v, this.motionU);
      pos.setXYZ(i, v.x, v.y, v.z);
    });
    pos.needsUpdate = true;
  }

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
    const y = this.planeY, out = {}, centers = {}, loopsOut = {};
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
      out[k] = segs;
      // отдельные контуры сечения (у изогнутого сосуда их бывает несколько): номер — в центре каждого крупного
      const loops = splitLoops(segs), big = loops[0].len;
      // после деления общей поверхности по меткам контур структуры бывает разбит на куски
      // замкнутые контуры — каждый свой номер; незамкнутые куски (стык с соседним сегментом) — номер только у самого длинного
      const picked = [];
      const far = l => picked.every(c => Math.hypot(c[0] - l.c[0], c[1] - l.c[1]) > 6);
      loops.filter(l => l.closed && l.len >= 3).forEach(l => far(l) && picked.push(l.c));
      const open = loops.find(l => !l.closed && l.len >= 3);
      if (open && (far(open) || !picked.length)) picked.push(open.c);
      loopsOut[k] = picked;
      centers[k] = new THREE.Vector3(loops[0].c[0], y, loops[0].c[1]);
    }
    this.slice = out; this.sliceCenters = centers; this.sliceLoops = loopsOut;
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
    const fg = getComputedStyle(this.root).color;
    // стенки — первыми и тоньше: контуры полостей ложатся поверх внутреннего контура стенки
    const order = Object.entries(this.slice).sort(([a], [b]) => (this.byKey[b].group === "walls") - (this.byKey[a].group === "walls"));
    for (const [k, segs] of order) {
      const col = "#" + this.meshes[k].userData.base.getHexString(), wall = this.byKey[k].group === "walls";
      g.strokeStyle = col; g.lineWidth = this.selected === k ? 3.2 : wall ? 1.4 : 2.2; g.globalAlpha = this.selected && this.selected !== k ? .3 : 1;
      g.beginPath(); segs.forEach(([p, q]) => { g.moveTo(X(p[0]), Y(p[1])); g.lineTo(X(q[0]), Y(q[1])); }); g.stroke();
      const s3 = this.byKey[k];
      g.globalAlpha = 1; g.fillStyle = fg; g.font = "700 12px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      if (this.showLabels) this.sliceLoops[k].forEach(c => g.fillText(String(s3.n), X(c[0]), Y(c[1])));
    }
    g.globalAlpha = .7; g.fillStyle = fg; g.font = "600 11px Inter, system-ui, sans-serif";
    g.textAlign = "center"; g.fillText("кпереди", W / 2, 10); g.fillText("кзади", W / 2, Hh - 9);
    g.save(); g.translate(W - 9, Hh / 2); g.rotate(Math.PI / 2); g.fillText("левая сторона плода", 0, 0); g.restore();
    g.save(); g.translate(9, Hh / 2); g.rotate(-Math.PI / 2); g.fillText("правая сторона плода", 0, 0); g.restore();
    g.globalAlpha = 1;
  }

  dispose() {
    this.alive = false;
    if (this.anim && this.anim.points) { this.anim.points.geometry.dispose(); this.anim.points.material.map.dispose(); this.anim.points.material.dispose(); }
    cancelAnimationFrame(this.raf);
    this.ro && this.ro.disconnect();
    this.controls && this.controls.dispose();
    if (this.scene) this.scene.traverse(o => { if (o.isMesh || o.isLineSegments) { o.geometry.dispose(); o.material.dispose(); } });
    this.labelsBox && this.labelsBox.replaceChildren();
    if (this.renderer) { this.renderer.dispose(); this.renderer.forceContextLoss(); }
  }
}

/* то же поле деформации, что в шейдере: p += Σ amp_i · exp(−|p−c_i|²/(2σ_i²)) · (p − c_i) */
function deformJS(v, U) {
  if (!U.uOn.value) return v;
  let dx = 0, dy = 0, dz = 0;
  U.uCh.value.forEach((c, i) => {
    const a = U.uAmp.value[i]; if (!a) return;
    const x = v.x - c.x, y = v.y - c.y, z = v.z - c.z, w = a * Math.exp(-(x * x + y * y + z * z) / (2 * c.w * c.w));
    dx += w * x; dy += w * y; dz += w * z;
  });
  return v.set(v.x + dx, v.y + dy, v.z + dz);
}

function addMotion(mat, U, V) {
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, V || {});
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
        uniform float uOn; uniform vec4 uCh[4]; uniform float uAmp[4];
        ${V ? "uniform vec3 uVc; uniform vec3 uVn; uniform float uVR; uniform float uOpen;" : ""}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        if (uOn > .5) {
          ${V ? `vec3 rel = transformed - uVc; vec3 q = rel - uVn * dot(rel, uVn); float r = length(q); float R0 = .95 * uVR;
          if (r < R0 && r > 1e-4) { float nr = R0 - (R0 - r) * (1. - .8 * uOpen); transformed += q / r * (nr - r) + uVn * uOpen * (R0 - r) * .35; }` : ""}
          vec3 dsp = vec3(0.);
          for (int i = 0; i < 4; i++) { vec3 d = transformed - uCh[i].xyz; dsp += uAmp[i] * exp(-dot(d, d) / (2. * uCh[i].w * uCh[i].w)) * d; }
          transformed += dsp;
        }`);
  };
  mat.customProgramCacheKey = () => (V ? "h3v" : "h3m");
}

/* разбивает отрезки сечения на связные контуры; возвращает [{len, closed, c:[x,z]}] по убыванию длины */
function splitLoops(segs) {
  const key = p => Math.round(p[0] * 1e3) + "," + Math.round(p[1] * 1e3);
  const parent = new Map(), find = a => { while (parent.get(a) !== a) { parent.set(a, parent.get(parent.get(a))); a = parent.get(a); } return a; };
  const add = a => { if (!parent.has(a)) parent.set(a, a); };
  segs.forEach(([p, q]) => { const a = key(p), b = key(q); add(a); add(b); const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); });
  const acc = new Map(), deg = new Map();
  segs.forEach(([p, q]) => { for (const k of [key(p), key(q)]) deg.set(k, (deg.get(k) || 0) + 1); });
  segs.forEach(([p, q]) => {
    const r = find(key(p)), L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const o = acc.get(r) || { len: 0, sx: 0, sz: 0, closed: true };
    if (deg.get(key(p)) === 1 || deg.get(key(q)) === 1) o.closed = false;
    o.len += L; o.sx += (p[0] + q[0]) / 2 * L; o.sz += (p[1] + q[1]) / 2 * L; acc.set(r, o);
  });
  return [...acc.values()].filter(o => o.len > 0).map(o => ({ len: o.len, closed: o.closed, c: [o.sx / o.len, o.sz / o.len] })).sort((a, b) => b.len - a.len);
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
