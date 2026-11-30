/* FetalCardio — «Sweep-тренажёр»: как плоскость сканирования проходит снизу вверх
   по туловищу плода (Situs → 4CV → LVOT → RVOT → 3VV → 3VT) и какой срез получается.
   Сверху — оригинальная схема туловища плода (вид спереди) и маленькая схема сбоку с датчиком,
   снизу — проверенные схемы срезов из schemes.js (SCHEMES). Черновик до проверки автором.
   Подключается после schemes.js и до app.js. */
(() => {
  const FC = globalThis.FC = globalThis.FC || {};

  /* Уровни плоскости на схеме «вид спереди» (y в координатах viewBox 0 0 340 500),
     угол — наклон плоскости (LVOT — поворот к правому плечу плода). Порядок — снизу вверх. */
  const STOPS = [
    { id: "situs", y: 322, a: 0,
      move: "Исходная точка: поперечный срез живота на уровне желудка. Сначала определите положение плода и где у него левая сторона." },
    { id: "4cv", y: 230, a: 0,
      move: "Ведите датчик параллельно краниально, через диафрагму до уровня сердца — четырёхкамерный срез." },
    { id: "lvot", y: 206, a: -13,
      move: "Из 4CV слегка поверните и наклоните датчик к правому плечу плода — аорта выходит из ЛЖ." },
    { id: "rvot", y: 182, a: 0,
      move: "Продолжайте смещение краниально — лёгочный ствол выходит из ПЖ и перекрещивается с аортой." },
    { id: "3vv", y: 156, a: 0,
      move: "Ещё выше, верхнее средостение: лёгочная артерия, аорта и ВПВ в одну линию." },
    { id: "3vt", y: 124, a: 0,
      move: "Чуть краниальнее: дуга аорты и артериальный проток сходятся в «V» слева от трахеи." }
  ];
  /* Какие структуры схемы «вид спереди» рассекает плоскость на каждом уровне. */
  const CUT = {
    situs: ["liver", "stomach", "ivc", "dao"],
    "4cv": ["ra", "rv", "lv", "la", "dao"],
    lvot: ["rv", "lv", "aoa", "dao"],
    rvot: ["rv", "mpa", "aoa", "svc", "dao"],
    "3vv": ["mpa", "aoa", "svc", "dao"],
    "3vt": ["duct", "arch", "svc", "tr"]
  };
  const ALL = STOPS.map(s => s.id);
  const lerp = (a, b, t) => a + (b - a) * t;
  function at(p) {
    p = Math.max(0, Math.min(STOPS.length - 1, p));
    const i = Math.min(STOPS.length - 2, Math.floor(p)), t = p - i;
    return { y: lerp(STOPS[i].y, STOPS[i + 1].y, t), a: lerp(STOPS[i].a, STOPS[i + 1].a, t), near: Math.round(p), off: Math.abs(p - Math.round(p)) };
  }

  /* Оригинальная схема туловища плода, вид спереди: правая сторона плода — слева на рисунке,
     как на поперечных схемах срезов. Задние структуры (нисходящая аорта, ПЛА) — пунктиром. */
  function front() {
    return `<svg class="sw-front" viewBox="0 0 340 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Туловище плода, вид спереди, с плоскостью сканирования" font-family="system-ui,sans-serif">
<style>
.sw-front .body{fill:var(--sv-chamber);stroke:var(--sv-wall-edge);stroke-width:2}
.sw-front .lu{fill:var(--sv-air);stroke:var(--sv-bone);stroke-width:1}
.sw-front .liv{fill:var(--sv-organ);stroke:var(--sv-wall-edge);stroke-width:1}
.sw-front .dia{fill:none;stroke:var(--sv-wall-edge);stroke-width:2;stroke-dasharray:5 3}
.sw-front .sp{fill:none;stroke:var(--sv-bone);stroke-width:7;stroke-dasharray:6 4;stroke-linecap:round;opacity:.8}
.sw-front .st{fill:var(--sv-fluid)}
.sw-front .tr{fill:var(--sv-air);stroke:var(--sv-bone);stroke-width:2}
.sw-front .my{fill:var(--sv-wall);stroke:var(--sv-wall-edge);stroke-width:1.2}
.sw-front .rh{fill:var(--sv-pa);opacity:.85} .sw-front .lh{fill:var(--sv-ao);opacity:.85}
.sw-front .ao{fill:none;stroke:var(--sv-ao);stroke-width:9;stroke-linecap:round}
.sw-front .aob{fill:none;stroke:var(--sv-ao);stroke-width:7;stroke-linecap:round;stroke-dasharray:7 4;opacity:.6}
.sw-front.cutting .aob.cut{opacity:.95;stroke-width:8}
.sw-front .pa{fill:none;stroke:var(--sv-pa);stroke-width:9;stroke-linecap:round}
.sw-front .pab{fill:none;stroke:var(--sv-pa);stroke-width:5;stroke-linecap:round;stroke-dasharray:5 3;opacity:.75}
.sw-front .vn{fill:none;stroke:var(--sv-vein);stroke-width:8;stroke-linecap:round}
.sw-front .br{fill:none;stroke:var(--sv-ao);stroke-width:3.5;stroke-linecap:round}
.sw-front .tx{fill:var(--sv-text);font-size:10.5px;font-weight:700;paint-order:stroke;stroke:var(--sv-halo);stroke-width:3px}
.sw-front .tm{fill:var(--sv-text);font-size:9.5px;opacity:.75;paint-order:stroke;stroke:var(--sv-halo);stroke-width:3px}
.sw-front [data-k]{transition:filter .25s, opacity .25s}
.sw-front.cutting [data-k]{opacity:.45}
.sw-front.cutting [data-k].cut{opacity:1;}
.sw-front.cutting [data-k].cut:not(.aob){filter:drop-shadow(0 0 2.5px var(--sv-accent)) drop-shadow(0 0 5px var(--sv-accent))}
.sw-front .pl{stroke:var(--sv-accent);stroke-width:3}
.sw-front .plb{fill:var(--sv-accent-soft)}
.sw-front .plt{fill:var(--sv-accent);font-size:12px;font-weight:800;paint-order:stroke;stroke:var(--sv-halo);stroke-width:3px}
</style>
<path class="body" d="M150,0 L150,40 C122,50 74,52 58,80 C44,112 46,200 50,282 C54,362 68,432 102,482 L238,482 C272,432 286,362 290,282 C294,200 296,112 282,80 C266,52 218,50 190,40 L190,0 Z"/>
<path class="sp" d="M170,44 L170,474"/>
<path class="aob" data-k="dao" d="M199,132 C194,170 191,240 191,300 L191,476"/>
<path class="pab" d="M196,152 C178,152 160,154 140,162"/>
<path class="lu" d="M84,92 C66,120 62,200 70,258 C98,262 128,252 148,238 C150,190 150,140 140,98 C122,84 98,84 84,92 Z"/>
<path class="lu" d="M256,92 C274,120 280,200 272,258 C258,262 246,258 240,250 C246,214 230,186 212,170 C210,140 208,110 216,96 C232,84 246,84 256,92 Z"/>
<path class="liv" data-k="liver" d="M56,290 C100,262 158,266 206,282 C204,324 168,354 116,356 C84,354 62,334 56,290 Z"/>
<ellipse class="st" data-k="stomach" cx="240" cy="318" rx="27" ry="19"/>
<path class="dia" d="M54,286 C92,252 140,258 170,268 C202,258 250,260 288,286"/>
<g data-k="tr"><path class="tr" d="M164,0 L176,0 L176,134 C184,142 196,150 206,160 L200,166 C190,156 178,146 170,142 C162,146 150,156 140,166 L134,160 C144,150 156,142 164,134 Z"/></g>
<path class="vn" data-k="ivc" d="M160,372 C160,330 158,290 158,252"/>
<path class="vn" data-k="svc" d="M150,86 C150,130 152,170 156,204"/>
<g class="hrt" transform="translate(198 224) scale(1.22) translate(-198 -224)">
  <path class="my" d="M150,206 C146,190 162,182 178,186 C198,176 226,180 236,198 C250,220 252,244 246,262 C232,268 200,262 176,252 C156,244 146,226 150,206 Z"/>
  <path class="rh" data-k="ra" d="M150,206 C146,190 160,184 172,190 C170,210 172,232 176,252 C160,246 146,228 150,206 Z"/>
  <path class="rh" data-k="rv" d="M174,192 C190,184 206,186 212,196 C220,220 226,240 234,262 C216,264 194,258 178,252 C174,232 172,210 174,192 Z"/>
  <path class="lh" data-k="lv" d="M214,196 C226,198 238,206 242,222 C248,238 248,252 246,262 C240,264 236,264 234,262 C226,240 220,220 214,196 Z"/>
  <path class="lh" data-k="la" d="M222,184 C232,178 242,182 240,192 C236,196 228,196 222,192 Z"/>
</g>
<path class="ao" data-k="aoa" d="M186,198 C182,180 178,160 178,140"/>
<path class="ao" data-k="arch" d="M178,140 C178,118 190,108 200,114 C204,118 202,126 199,132"/>
<path class="br" d="M180,122 L174,92 M188,112 L190,86 M196,112 L206,88"/>
<path class="pa" data-k="mpa" d="M200,194 C204,180 208,166 210,154"/>
<path class="pa" data-k="duct" d="M210,154 C212,142 206,134 200,132"/>
<path class="pa" d="M211,158 C222,158 234,160 246,166" style="stroke-width:5"/>
<text class="tm" x="34" y="470">правая сторона плода</text><text class="tm" x="306" y="470" text-anchor="end">левая сторона</text>
<text class="tx" x="112" y="310">печень</text><text class="tx" x="240" y="350" text-anchor="middle">желудок</text>
<text class="tx" x="128" y="78">ВПВ</text><text class="tx" x="124" y="392">НПВ</text><text class="tx" x="206" y="72">дуга Ао</text>
<text class="tx" x="248" y="150">ЛА</text><text class="tx" x="134" y="198" text-anchor="end">ПП</text>
<text class="tx" x="252" y="246">ЛЖ</text><text class="tx" x="198" y="420">нисх. Ао (сзади)</text><text class="tx" x="182" y="22">трахея</text>
<g id="swPlane">
  <rect class="plb" x="20" y="-5" width="300" height="10" rx="3"/>
  <line class="pl" x1="20" y1="0" x2="320" y2="0"/>
  <text class="plt" id="swPlaneTx" x="316" y="-8" text-anchor="end"></text>
</g>
</svg>`;
  }

  /* Схема сбоку: передняя стенка слева, датчик на передней поверхности, луч — к позвоночнику. */
  function side() {
    return `<svg class="sw-side" viewBox="0 0 130 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Плод сбоку и положение датчика" font-family="system-ui,sans-serif">
<style>
.sw-side .body{fill:var(--sv-chamber);stroke:var(--sv-wall-edge);stroke-width:1.6}
.sw-side .sp{fill:none;stroke:var(--sv-bone);stroke-width:6;stroke-dasharray:5 3;stroke-linecap:round}
.sw-side .ht{fill:var(--sv-ao);opacity:.75} .sw-side .st{fill:var(--sv-fluid)} .sw-side .liv{fill:var(--sv-organ)}
.sw-side .beam{fill:var(--sv-accent-soft);stroke:var(--sv-accent);stroke-width:1.5}
.sw-side .pr{fill:var(--sv-text)}
.sw-side .tm{fill:var(--sv-text);font-size:9px;opacity:.75}
</style>
<path class="body" d="M62,6 C80,6 92,20 92,36 C92,44 88,50 84,54 C98,64 106,86 106,120 C106,170 100,214 88,246 L46,246 C40,214 36,170 38,120 C38,88 44,66 54,56 C44,50 40,42 40,34 C40,18 48,6 62,6 Z"/>
<path class="sp" d="M96,70 C102,120 102,190 92,242"/>
<path class="liv" d="M42,150 C60,146 82,150 96,158 C94,178 80,186 58,184 C46,182 42,170 42,150 Z"/>
<ellipse class="st" cx="86" cy="176" rx="9" ry="7"/>
<path class="ht" d="M44,108 C44,96 58,92 68,96 C78,100 80,114 74,124 C66,132 50,130 44,120 Z"/>
<g id="swProbe">
  <path class="beam" d="M22,0 L104,-10 L104,10 Z"/>
  <rect class="pr" x="6" y="-10" width="14" height="20" rx="4"/>
</g>
<text class="tm" x="4" y="256">кпереди</text><text class="tm" x="126" y="256" text-anchor="end">спина</text>
</svg>`;
  }

  /* Уровни «вид спереди» → «сбоку»: та же доля высоты туловища. */
  const sideY = y => 40 + (y - 40) * (246 - 40) / (482 - 40);

  function html({ esc, statusBadge, foot, byId, VIEWS }) {
    const chips = STOPS.map((s, i) => `<button type="button" class="chip" data-swgo="${i}">${esc(byId(VIEWS, s.id).abbr)}</button>`).join("");
    return `<div class="crumb"><a href="#/views">Срезы</a> / Sweep-тренажёр</div>
      <h1>Sweep-тренажёр</h1>
      <p class="subtitle">Ведите плоскость сканирования снизу вверх — от живота к шее плода — и смотрите, какой срез получается на каждом уровне: Situs → 4CV → LVOT → RVOT → 3VV → 3VT.</p>
      <div class="row">${statusBadge("draft")} <span class="badge review">DRAFT · REQUIRE EXPERT REVIEW</span></div>
      <div class="sw" id="sweep">
        <div class="sw-top card">
          <div class="sw-figs">${front()}<div class="sw-sidebox">${side()}<span class="small muted">Вид сбоку: датчик на передней поверхности</span></div></div>
          <div class="sw-ctl">
            <button type="button" class="btn ghost" data-swstep="-1" aria-label="Каудальнее">▼</button>
            <input type="range" id="swRange" min="0" max="${STOPS.length - 1}" step="0.01" value="1" aria-label="Уровень плоскости: от живота к шее">
            <button type="button" class="btn ghost" data-swstep="1" aria-label="Краниальнее">▲</button>
            <button type="button" class="btn" data-swplay="1" aria-pressed="false">▶ Проход</button>
          </div>
          <div class="chips sw-chips" role="group" aria-label="Срез">${chips}</div>
        </div>
        <div class="sw-bottom">
          <figure class="scheme sw-scheme"><div id="swScheme"></div><figcaption id="swCap"></figcaption></figure>
          <div class="card sw-info" id="swInfo" aria-live="polite"></div>
        </div>
      </div>
      <div class="note info small">Слева на схемах — правая сторона плода, справа — левая (как на поперечных схемах срезов). Подсвечены структуры, через которые проходит плоскость. Задние структуры (нисходящая аорта, правая ЛА) — пунктиром. Схема «вид спереди» упрощена: пропорции и уровни условны, плоскость LVOT на самом деле косая.</div>
      <h2>Требует экспертной проверки</h2>
      <ul class="err">
        <li>Анатомия схемы «вид спереди»: положение сердца, дуги аорты, протока, ВПВ/НПВ, трахеи относительно уровней плоскостей.</li>
        <li>Подписи движений датчика между срезами (поле «Как перейти»).</li>
        <li>Набор структур, подсвечиваемых на каждом уровне.</li>
      </ul>${foot()}`;
  }

  let timer = null;
  function mount({ esc, byId, VIEWS }) {
    const root = document.getElementById("sweep"); if (!root) return;
    const range = root.querySelector("#swRange"), plane = root.querySelector("#swPlane"), ptx = root.querySelector("#swPlaneTx");
    const probe = root.querySelector("#swProbe"), fsvg = root.querySelector(".sw-front");
    const box = root.querySelector("#swScheme"), cap = root.querySelector("#swCap"), info = root.querySelector("#swInfo");
    let shown = null;
    const start = Math.max(0, ALL.indexOf(new URLSearchParams(location.hash.split("?")[1] || "").get("v")));
    range.value = start === -1 ? 1 : start;

    function draw() {
      const p = +range.value, s = at(p), st = STOPS[s.near], v = byId(VIEWS, st.id);
      plane.setAttribute("transform", `translate(0 ${s.y.toFixed(1)}) rotate(${s.a.toFixed(1)} 170 0)`);
      probe.setAttribute("transform", `translate(0 ${sideY(s.y).toFixed(1)})`);
      ptx.textContent = s.off < .25 ? v.abbr : "";
      fsvg.classList.toggle("cutting", s.off < .25);
      fsvg.querySelectorAll("[data-k]").forEach(n => n.classList.toggle("cut", s.off < .25 && CUT[st.id].includes(n.dataset.k)));
      root.querySelectorAll("[data-swgo]").forEach(c => c.classList.toggle("on", +c.dataset.swgo === s.near && s.off < .25));
      if (shown !== st.id) {
        shown = st.id;
        box.innerHTML = typeof SCHEMES !== "undefined" && SCHEMES[st.id] ? SCHEMES[st.id]() : "";
        box.style.animation = "none"; void box.offsetWidth; box.style.animation = "";
        cap.textContent = `Схема среза ${v.abbr} (проверена автором): верх — кпереди, низ — позвоночник, левая сторона плода — справа.`;
        info.innerHTML = `<h3>${esc(v.name)}</h3>
          <p class="small"><b>Как перейти:</b> ${esc(st.move)}</p>
          <p class="small" style="margin-bottom:.3em"><b>Что должно быть видно:</b></p>
          <ul class="check small">${v.check.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <p class="small"><a href="#/view/${v.id}">Весь чек-лист и ошибки среза →</a></p>`;
      }
      info.classList.toggle("between", s.off >= .25);
    }
    const stopPlay = () => { clearInterval(timer); timer = null; const b = root.querySelector("[data-swplay]"); if (b) { b.textContent = "▶ Проход"; b.setAttribute("aria-pressed", "false"); } };
    range.addEventListener("input", () => { stopPlay(); draw(); });
    root.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.swgo !== undefined) { stopPlay(); range.value = b.dataset.swgo; draw(); }
      else if (b.dataset.swstep) { stopPlay(); range.value = Math.max(0, Math.min(STOPS.length - 1, Math.round(+range.value) + +b.dataset.swstep)); draw(); }
      else if (b.dataset.swplay) {
        if (timer) return stopPlay();
        if (+range.value >= STOPS.length - 1) range.value = 0;
        b.textContent = "■ Стоп"; b.setAttribute("aria-pressed", "true");
        let hold = 0;
        timer = setInterval(() => {
          if (!document.body.contains(root)) return stopPlay();
          const p = +range.value;
          if (hold > 0) { hold--; return; }
          const np = Math.min(STOPS.length - 1, p + 0.025);
          range.value = np; draw();
          if (Math.abs(np - Math.round(np)) < 0.013) { range.value = Math.round(np); draw(); hold = 45; }
          if (np >= STOPS.length - 1) stopPlay();
        }, 40);
      }
    });
    draw();
  }
  const dispose = () => { clearInterval(timer); timer = null; };

  FC.sweep = { STOPS, CUT, html, mount, dispose };
})();
