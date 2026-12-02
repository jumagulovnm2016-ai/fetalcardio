/* FetalCardio — «Sweep-тренажёр»: как плоскость сканирования проходит снизу вверх
   по туловищу плода (Situs → 4CV → LVOT → RVOT → 3VV → 3VT) и какой срез получается.
   Сверху — оригинальная иллюстрация туловища плода (вид спереди) и схема сбоку с датчиком,
   снизу — проверенные схемы срезов из schemes.js (SCHEMES). Черновик до проверки автором.
   Палитра иллюстрации — как в атласе (atlas/*.svg): правые отделы и системные вены — синие,
   левые отделы и аорта — красные. Подключается после schemes.js и до app.js. */
(() => {
  const FC = globalThis.FC = globalThis.FC || {};

  /* Уровни плоскости на виде спереди (y в координатах viewBox 0 0 360 520),
     угол — наклон плоскости (LVOT — поворот к правому плечу плода). Порядок — снизу вверх. */
  const STOPS = [
    { id: "situs", y: 330, a: 0,
      move: "Исходная точка: поперечный срез живота на уровне желудка. Сначала определите положение плода и где у него левая сторона." },
    { id: "4cv", y: 244, a: 0,
      move: "Ведите датчик параллельно краниально, через диафрагму до уровня сердца — четырёхкамерный срез." },
    { id: "lvot", y: 208, a: 13,
      move: "Из 4CV слегка поверните и наклоните датчик к правому плечу плода — аорта выходит из ЛЖ." },
    { id: "rvot", y: 194, a: 0,
      move: "Продолжайте смещение краниально — лёгочный ствол выходит из ПЖ и перекрещивается с аортой." },
    { id: "3vv", y: 166, a: 0,
      move: "Ещё выше, верхнее средостение: лёгочная артерия, аорта и ВПВ в одну линию." },
    { id: "3vt", y: 144, a: 0,
      move: "Чуть краниальнее: дуга аорты и артериальный проток сходятся в «V» слева от трахеи." }
  ];
  /* Какие структуры вида спереди рассекает плоскость на каждом уровне. */
  const CUT = {
    situs: ["liver", "stomach", "ivc", "dao"],
    "4cv": ["ra", "rv", "lv", "la", "dao"],
    lvot: ["rv", "lv", "aoa", "dao"],
    rvot: ["mpa", "aoa", "svc", "dao"],
    "3vv": ["mpa", "aoa", "svc", "thy", "dao"],
    "3vt": ["duct", "arch", "svc", "tr", "thy", "dao"]
  };
  const ALL = STOPS.map(s => s.id);
  const lerp = (a, b, t) => a + (b - a) * t;
  function at(p) {
    p = Math.max(0, Math.min(STOPS.length - 1, p));
    const i = Math.min(STOPS.length - 2, Math.floor(p)), t = p - i;
    return { y: lerp(STOPS[i].y, STOPS[i + 1].y, t), a: lerp(STOPS[i].a, STOPS[i + 1].a, t), near: Math.round(p), off: Math.abs(p - Math.round(p)) };
  }

  /* Трубчатый сосуд: тёмный контур, основной цвет, светлый блик — как в атласе. */
  const tube = (k, d, kind, w) =>
    `<g class="v ${kind}"${k ? ` data-k="${k}"` : ""}><path class="v-o" d="${d}" style="stroke-width:${w + 2.4}"/><path class="v-m" d="${d}" style="stroke-width:${w}"/><path class="v-h" d="${d}" style="stroke-width:${Math.max(1.2, w * .28).toFixed(1)}" transform="translate(-${(w * .18).toFixed(1)} -${(w * .12).toFixed(1)})"/></g>`;

  /* Иллюстрация туловища плода, вид спереди: правая сторона плода — слева на рисунке,
     как на поперечных схемах срезов. Задние структуры (нисходящая аорта, ПЛА) — полупрозрачные. */
  function front() {
    const vert = Array.from({ length: 31 }, (_, i) => `<rect x="172" y="${44 + i * 14.4}" width="16" height="10" rx="4"/>`).join("");
    const ribs = Array.from({ length: 7 }, (_, i) => {
      const y = 82 + i * 26, d = 18 + i * 3;
      return `<path d="M176,${y} C140,${y + 2} 92,${y + d * .5} 70,${y + d}"/><path d="M184,${y} C220,${y + 2} 268,${y + d * .5} 290,${y + d}"/>`;
    }).join("");
    const rings = Array.from({ length: 13 }, (_, i) => `M174,${8 + i * 11} L186,${8 + i * 11}`).join(" ");
    return `<svg class="sw-front" viewBox="0 0 360 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Туловище плода, вид спереди, с плоскостью сканирования" font-family="Inter,system-ui,sans-serif">
<defs>
  <radialGradient id="swg-skin" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#fde8dc"/><stop offset=".55" stop-color="#f7d2c0"/><stop offset="1" stop-color="#e3a993"/></radialGradient>
  <radialGradient id="swg-head" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#fde6d9"/><stop offset=".6" stop-color="#f4c9b4"/><stop offset="1" stop-color="#dc9d86"/></radialGradient>
  <linearGradient id="swg-limb" x1="0" x2="1"><stop offset="0" stop-color="#e8b29c"/><stop offset=".5" stop-color="#f8d8c8"/><stop offset="1" stop-color="#e6ad97"/></linearGradient>
  <radialGradient id="swg-sac" cx=".5" cy=".45" r=".6"><stop offset=".7" stop-color="#e9ecfb" stop-opacity="0"/><stop offset=".93" stop-color="#dfe4fb" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity=".9"/></radialGradient>
  <radialGradient id="swg-lung" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#fbeef2"/><stop offset=".7" stop-color="#efd3dc"/><stop offset="1" stop-color="#d9adbd"/></radialGradient>
  <radialGradient id="swg-liver" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#c86a4c"/><stop offset=".6" stop-color="#a4472f"/><stop offset="1" stop-color="#6f2a1b"/></radialGradient>
  <radialGradient id="swg-st" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4d5a70"/><stop offset=".7" stop-color="#232b3a"/><stop offset="1" stop-color="#151a24"/></radialGradient>
  <radialGradient id="swg-blue" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#5a88e6"/><stop offset=".55" stop-color="#2452b8"/><stop offset="1" stop-color="#143584"/></radialGradient>
  <radialGradient id="swg-red" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#ef6a5c"/><stop offset=".55" stop-color="#c41d22"/><stop offset="1" stop-color="#7f0c12"/></radialGradient>
  <radialGradient id="swg-myo" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fdf2ee"/><stop offset="1" stop-color="#e9bfb3"/></radialGradient>
  <linearGradient id="swg-plane" gradientUnits="userSpaceOnUse" x1="10" x2="350" y1="0" y2="0"><stop offset="0" stop-color="#ffb547" stop-opacity="0"/><stop offset=".1" stop-color="#ffb547"/><stop offset=".9" stop-color="#ffb547"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></linearGradient>
  <filter id="swf-soft" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#3a1414" flood-opacity=".22"/></filter>
</defs>
<style>
.sw-front .skin{fill:url(#swg-skin);stroke:#c98f80;stroke-width:1.6}
.sw-front .sac{fill:url(#swg-sac)}
.sw-front .head{fill:url(#swg-head);stroke:#d49c86;stroke-width:1.2}
.sw-front .face{fill:none;stroke:#c08470;stroke-width:1.6;stroke-linecap:round;opacity:.7}
.sw-front .shade{fill:#c98872;opacity:.16}
.sw-front .limbs{opacity:.45;pointer-events:none}
.sw-front .limb{fill:url(#swg-limb);stroke:#c98f80;stroke-width:1.1}
.sw-front .hand{fill:#f4cdb9;stroke:#c98f80;stroke-width:1.1}
.sw-front .finger{fill:none;stroke:#c98f80;stroke-width:1;opacity:.8}
.sw-front .vert{fill:#e6dccd;opacity:.42}
.sw-front .ribs path{fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;opacity:.35}
.sw-front .lung{fill:url(#swg-lung);stroke:#c99aab;stroke-width:1}
.sw-front .dia{fill:none;stroke:#b77b6e;stroke-width:1.6;stroke-dasharray:4 3;opacity:.7}
.sw-front .liver{fill:url(#swg-liver);stroke:#5c2216;stroke-width:1}
.sw-front .st{fill:url(#swg-st);stroke:#0e1219;stroke-width:1}
.sw-front .bl{fill:url(#swg-st);opacity:.75}
.sw-front .cord{fill:none;stroke:#f3e4e8;stroke-width:10;stroke-linecap:round;filter:drop-shadow(0 1px 1.5px rgba(120,70,80,.35))}
.sw-front .cord2{fill:none;stroke:#d3b4bf;stroke-width:2.2;stroke-dasharray:3 6;stroke-linecap:round}
.sw-front .tr-w{fill:#f3efe6;stroke:#bfae98;stroke-width:1.2}
.sw-front .tr-r{fill:none;stroke:#cdbfae;stroke-width:1.4}
.sw-front .myo{fill:url(#swg-myo);stroke:#c98f80;stroke-width:1.4}
.sw-front .ch-b{fill:url(#swg-blue)} .sw-front .ch-r{fill:url(#swg-red)}
.sw-front .groove{fill:none;stroke:#f6dcd4;stroke-width:3;stroke-linecap:round;opacity:.9}
.sw-front .v path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.sw-front .art .v-o{stroke:#6b0a10} .sw-front .art .v-m{stroke:#c41d22} .sw-front .art .v-h{stroke:#f28a7e;opacity:.85}
.sw-front .pul .v-o{stroke:#102a6b} .sw-front .pul .v-m{stroke:#2452b8} .sw-front .pul .v-h{stroke:#7aa0ec;opacity:.85}
.sw-front .ven .v-o{stroke:#1a2f70} .sw-front .ven .v-m{stroke:#3d63c4} .sw-front .ven .v-h{stroke:#9ab4ef;opacity:.8}
.sw-front .post{opacity:.55}
.sw-front .thy{fill:#f4e6c8;fill-opacity:.35;stroke:#b8965a;stroke-width:1.2;stroke-dasharray:3 2}
.sw-front .lb{fill:var(--sv-text);font-size:10px;font-weight:700;paint-order:stroke;stroke:var(--sv-halo);stroke-width:3.2px}
.sw-front .lb-in{fill:#fff;font-size:10px;font-weight:700}
.sw-front .lm{fill:var(--sv-text);font-size:8.5px;font-weight:600;letter-spacing:.08em;opacity:.55}
.sw-front [data-k]{transition:opacity .3s,filter .3s}
.sw-front.cutting [data-k]{opacity:.32}
.sw-front.cutting .post[data-k]{opacity:.22}
.sw-front.cutting [data-k].cut{opacity:1;filter:drop-shadow(0 0 1.6px #ffb547) drop-shadow(0 0 3px rgba(255,181,71,.55))}
.sw-front.cutting .thy[data-k]{opacity:.5} .sw-front.cutting .thy[data-k].cut{opacity:1;fill-opacity:.3;filter:none;stroke:#e08a00;stroke-width:1.6}
.sw-front .pl-band{fill:rgba(255,181,71,.18)}
.sw-front .pl-line{stroke:url(#swg-plane);stroke-width:3;stroke-linecap:round}
.sw-front .pill{fill:#ffb547;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))} .sw-front .pill-t{fill:#2a1a00;font-size:11px;font-weight:800}
.sw-front #swPlane,.sw-front #swPill{transition:transform .14s linear,opacity .2s}
</style>
<ellipse class="sac" cx="180" cy="270" rx="176" ry="262"/>
<ellipse class="head" cx="180" cy="-26" rx="114" ry="78"/>
<path class="face" d="M164,26 C172,31 188,31 196,26"/><path class="face" d="M168,40 C176,44 184,44 192,40" style="opacity:.45"/>
<path class="skin" filter="url(#swf-soft)" d="M158,44 C150,56 132,62 108,66 C84,72 68,86 66,110 C62,150 62,220 64,280 C62,330 56,370 62,404 C70,446 104,476 142,486 C162,490 198,490 218,486 C256,476 290,446 298,404 C304,370 298,330 296,280 C298,220 298,150 294,110 C292,86 276,72 252,66 C228,62 210,56 202,44 Z"/>
<path class="shade" d="M66,110 C62,150 62,220 64,280 C62,330 56,370 62,404 C70,446 104,476 142,486 L120,470 C90,440 80,400 82,350 C84,280 84,180 90,118 Z"/>
<path class="shade" d="M294,110 C298,150 298,220 296,280 C298,330 304,370 298,404 C290,446 256,476 218,486 L240,470 C270,440 280,400 278,350 C276,280 276,180 270,118 Z"/>
<g class="vert">${vert}</g>
<path class="lung" d="M104,92 C78,112 70,192 76,276 C104,286 142,274 160,252 C166,192 164,132 152,98 C138,82 116,82 104,92 Z"/>
<path class="lung" d="M256,92 C282,112 292,192 286,276 C272,286 258,280 250,270 C258,236 244,206 224,192 C220,156 214,118 220,100 C232,84 246,84 256,92 Z"/>
<g class="ribs">${ribs}</g>
<path class="dia" d="M62,292 C96,262 146,266 180,278 C214,266 264,262 298,292"/>
<path class="st" data-k="stomach" d="M232,306 C250,294 282,300 288,322 C292,342 276,356 256,354 C242,352 234,342 230,330 C228,322 228,312 232,306 Z"/>
<path class="liver" data-k="liver" filter="url(#swf-soft)" d="M64,296 C110,270 192,270 252,292 C254,306 246,318 236,326 C218,342 214,364 196,378 C168,398 118,404 88,388 C70,374 62,340 64,296 Z"/>
${tube("dao", "M212,148 C208,172 204,204 203,246 L202,476", "art post", 7.5)}
${tube(null, "M218,162 C198,160 178,163 158,172", "pul post", 5)}
<g data-k="tr"><path class="tr-w" d="M173,0 L187,0 L187,146 C195,154 206,162 216,172 L209,179 C200,169 189,161 180,157 C171,161 160,169 151,179 L144,172 C154,162 165,154 173,146 Z"/><path class="tr-r" d="${rings}"/></g>
<ellipse class="bl" cx="180" cy="482" rx="20" ry="13"/>
<path class="cord" d="M180,424 C196,440 214,446 236,442 C262,438 282,452 300,470"/><path class="cord2" d="M180,424 C196,440 214,446 236,442 C262,438 282,452 300,470"/>
<circle cx="180" cy="424" r="7" fill="#e7b8a9" stroke="#c98f80"/>
${tube("ivc", "M168,404 C166,360 164,316 163,276", "ven", 9)}
<g class="heart" filter="url(#swf-soft)">
  <path class="myo" d="M154,212 C142,224 142,262 160,282 C190,298 242,304 272,292 C284,272 278,232 258,210 C242,196 216,190 196,196 C180,192 162,198 154,212 Z"/>
  <path class="ch-b" data-k="ra" d="M157,214 C147,226 147,260 163,278 C169,268 173,240 177,212 C171,204 163,206 157,214 Z"/>
  <path class="ch-b" data-k="rv" d="M180,210 C176,240 172,266 166,280 C196,293 228,298 248,294 C240,266 230,234 218,204 C206,197 190,199 180,210 Z"/>
  <path class="ch-r" data-k="lv" d="M222,204 C234,234 244,266 252,294 C260,295 266,292 269,289 C280,270 274,234 255,213 C246,204 234,200 222,204 Z"/>
  <path class="ch-r post" data-k="la" d="M240,236 C248,226 268,228 270,240 C268,252 252,256 242,250 Z"/>
  <path class="groove" d="M220,204 C232,236 242,266 250,294"/>
  <path class="groove" d="M178,212 C174,240 170,264 165,280" style="opacity:.6"/>
</g>
${tube("svc", "M152,92 C152,140 154,178 158,214", "ven", 9)}
${tube(null, "M236,98 C210,100 182,100 156,102", "ven", 5.5)}
${tube(null, "M196,152 C192,128 182,110 168,96", "art", 4)}
${tube(null, "M206,134 C206,118 206,104 207,92", "art", 3.6)}
${tube(null, "M215,138 C222,122 230,110 240,100", "art", 3.6)}
${tube("aoa", "M202,206 C196,188 192,172 193,156", "art", 10)}
${tube("arch", "M193,156 C192,128 212,120 220,134 C223,141 218,147 213,152", "art", 10)}
${tube("mpa", "M214,206 C218,190 224,176 228,166", "pul", 10)}
${tube("duct", "M228,166 C234,150 228,140 214,144", "pul", 8)}
${tube(null, "M229,168 C240,168 252,172 264,178", "pul", 5)}
<path class="thy" data-k="thy" d="M170,120 C176,110 194,108 204,116 C214,108 232,112 236,124 C240,146 230,170 212,178 C200,182 186,180 176,172 C164,160 164,134 170,120 Z"/>
<text class="lb" x="242" y="128">Тимус</text>
<g class="limbs">
  <path class="limb" d="M74,96 C52,110 40,160 40,210 C40,236 48,250 62,252 C74,252 80,238 78,222 C74,190 76,150 88,118 Z"/>
  <path class="limb" d="M50,236 C56,196 82,140 116,96 C124,86 132,70 138,58 L152,66 C148,82 140,98 130,112 C104,150 80,200 70,244 Z"/>
  <path class="hand" d="M128,62 C126,46 138,34 152,36 C162,38 166,46 164,56 C162,64 156,70 146,70 C138,70 130,68 128,62 Z"/>
  <path class="finger" d="M150,38 C152,32 158,32 160,38 M140,40 C140,34 146,32 150,36"/>
  <path class="limb" d="M286,96 C308,110 320,160 320,210 C320,236 312,250 298,252 C286,252 280,238 282,222 C286,190 284,150 272,118 Z"/>
  <path class="limb" d="M310,236 C304,196 278,140 244,96 C236,86 228,70 222,58 L208,66 C212,82 220,98 230,112 C256,150 280,200 290,244 Z"/>
  <path class="hand" d="M232,62 C234,46 222,34 208,36 C198,38 194,46 196,56 C198,64 204,70 214,70 C222,70 230,68 232,62 Z"/>
  <path class="finger" d="M210,38 C208,32 202,32 200,38 M220,40 C220,34 214,32 210,36"/>
  <path class="limb" d="M120,446 C92,452 64,470 60,494 C58,512 76,520 98,516 C120,512 142,500 156,486 Z"/>
  <path class="limb" d="M240,446 C268,452 296,470 300,494 C302,512 284,520 262,516 C240,512 218,500 204,486 Z"/>
  <path class="hand" d="M92,500 C104,494 126,496 140,504 C146,510 140,518 128,518 C112,520 96,516 92,500 Z"/>
  <path class="hand" d="M268,500 C256,494 234,496 220,504 C214,510 220,518 232,518 C248,520 264,516 268,500 Z"/>
</g>
<text class="lb" x="168" y="16" text-anchor="end">Трахея</text>
<text class="lb" x="140" y="86" text-anchor="end">ВПВ</text>
<text class="lb" x="244" y="88">Дуга Ао</text>
<text class="lb" x="268" y="170">ЛА</text>
<text class="lb" x="140" y="248" text-anchor="end">ПП</text>
<text class="lb-in" x="210" y="272" text-anchor="middle">ПЖ</text>
<text class="lb" x="280" y="262">ЛЖ</text>
<text class="lb" x="110" y="340">Печень</text>
<text class="lb" x="262" y="372" text-anchor="middle">Желудок</text>
<text class="lb" x="156" y="398" text-anchor="end">НПВ</text>
<text class="lb" x="210" y="404">Нисх. Ао</text>
<text class="lm" x="8" y="440">ПРАВАЯ</text><text class="lm" x="8" y="451">СТОРОНА</text><text class="lm" x="352" y="440" text-anchor="end">ЛЕВАЯ</text><text class="lm" x="352" y="451" text-anchor="end">СТОРОНА</text>
<g id="swPlane">
  <rect class="pl-band" x="14" y="-6" width="332" height="12" rx="6"/>
  <line class="pl-line" x1="10" y1="0" x2="350" y2="0"/>
  <g id="swPill"><rect class="pill" x="294" y="-26" width="52" height="18" rx="9"/><text class="pill-t" id="swPlaneTx" x="320" y="-13.2" text-anchor="middle"></text></g>
</g>
</svg>`;
  }

  /* Плод сбоку: передняя стенка слева, позвоночник справа; конвексный датчик и веер луча. */
  function side() {
    /* Профиль плода в позе сгибания (передняя поверхность слева): большая голова с закрытым глазом,
       ручки у лица, C-образная спина, согнутые ножки, пуповина. Органы — «просвечивают». */
    const vt = Array.from({ length: 15 }, (_, i) => `<rect x="${(116 + 12 * Math.sin(Math.PI * i / 14)).toFixed(1)}" y="${86 + i * 13.6}" width="9" height="8.5" rx="3"/>`).join("");
    return `<svg class="sw-side" viewBox="-6 -4 172 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Плод сбоку в позе сгибания и положение датчика" font-family="Inter,system-ui,sans-serif">
<defs>
  <radialGradient id="swg-sk2" cx=".55" cy=".4" r=".7"><stop offset="0" stop-color="#fde8dc"/><stop offset=".6" stop-color="#f6cfbc"/><stop offset="1" stop-color="#e0a38c"/></radialGradient>
  <radialGradient id="swg-hd2" cx=".6" cy=".35" r=".7"><stop offset="0" stop-color="#fdeadf"/><stop offset=".65" stop-color="#f5ccb8"/><stop offset="1" stop-color="#dd9f88"/></radialGradient>
  <radialGradient id="swg-sac2" cx=".5" cy=".5" r=".55"><stop offset=".78" stop-color="#e9ecfb" stop-opacity="0"/><stop offset=".95" stop-color="#dfe4fb" stop-opacity=".6"/><stop offset="1" stop-color="#ffffff" stop-opacity=".95"/></radialGradient>
  <linearGradient id="swg-fan" x1="0" x2="1"><stop offset="0" stop-color="#ffb547" stop-opacity=".6"/><stop offset="1" stop-color="#ffb547" stop-opacity=".06"/></linearGradient>
  <linearGradient id="swg-probe" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3b4658"/><stop offset=".5" stop-color="#8794a8"/><stop offset="1" stop-color="#3b4658"/></linearGradient>
  <filter id="swf-s2" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#7a3a2a" flood-opacity=".22"/></filter>
</defs>
<style>
.sw-side .sk{fill:url(#swg-sk2);stroke:#d49c86;stroke-width:1.2}
.sw-side .hd{fill:url(#swg-hd2);stroke:#d49c86;stroke-width:1.2}
.sw-side .ln{fill:none;stroke:#bf8370;stroke-width:1.2;stroke-linecap:round}
.sw-side .vt{fill:#efe4d6;stroke:#d6c6b2;stroke-width:.6;opacity:.8}
.sw-side .lv{fill:#a4472f;opacity:.9} .sw-side .st{fill:#232b3a;opacity:.9}
.sw-side .cd{fill:none;stroke:#f3e4e8;stroke-width:7;stroke-linecap:round}
.sw-side .cd2{fill:none;stroke:#d3b4bf;stroke-width:1.6;stroke-dasharray:2.5 5;stroke-linecap:round}
.sw-side .lm{fill:var(--sv-text);font-size:8.5px;font-weight:600;letter-spacing:.06em;opacity:.55}
.sw-side #swProbe{transition:transform .14s linear}
</style>
<ellipse cx="82" cy="160" rx="86" ry="168" fill="url(#swg-sac2)"/>
<!-- пуповина -->
<path class="cd" d="M42,246 C18,250 6,276 14,300 C22,318 44,314 50,298"/><path class="cd2" d="M42,246 C18,250 6,276 14,300 C22,318 44,314 50,298"/>
<!-- туловище: передняя поверхность слева, спина справа (C-образная) -->
<path class="sk" filter="url(#swf-s2)" d="M56,96 C70,88 104,84 122,92 C140,110 148,150 146,190 C144,236 134,272 116,292 C102,306 80,308 64,300 C48,292 38,272 36,248 C32,214 34,180 38,150 C40,126 46,106 56,96 Z"/>
<!-- позвоночник -->
<g class="vt">${vt}</g>
<!-- ножка: бедро вперёд, голень вниз, стопа -->
<path class="sk" d="M110,252 C92,248 64,250 46,262 C34,270 34,284 46,288 C64,292 88,288 106,282 Z"/>
<path class="sk" d="M56,262 C44,270 36,288 40,302 C42,312 50,316 58,312 C64,300 66,284 68,270 Z"/>
<path class="sk" d="M36,304 C30,310 30,318 38,320 C50,322 62,318 64,312 C60,306 48,304 36,304 Z"/>
<!-- органы (просвечивают) -->
<path d="M58,104 C64,98 78,98 84,104 C86,114 80,122 70,124 C62,122 56,114 58,104 Z" fill="#f4e6c8" stroke="#c9ab74" stroke-width=".8" opacity=".75"/>
<g transform="translate(2 36)"><path d="M48,126 C48,112 64,108 76,112 C90,116 92,134 84,146 C74,156 54,152 48,140 Z" fill="#c41d22" opacity=".9"/>
<path d="M50,128 C52,118 62,114 70,116 C68,130 66,140 60,148 C52,144 48,136 50,128 Z" fill="#2452b8" opacity=".95"/></g>
<path class="lv" d="M44,194 C66,188 96,194 114,204 C112,226 94,236 66,234 C50,232 44,218 44,194 Z"/>
<ellipse class="st" cx="104" cy="222" rx="10" ry="8"/>
<!-- голова: наклонена вперёд, лицо слева; глаз закрыт, ухо, нос, губы -->
<path class="hd" filter="url(#swf-s2)" d="M90,4 C122,4 144,28 144,58 C144,82 132,100 112,106 C100,110 84,108 72,102 C62,98 56,92 50,86 C44,84 40,80 40,74 C36,72 34,68 36,64 C32,62 30,58 32,54 C30,48 32,40 38,34 C48,14 68,4 90,4 Z"/>
<path class="ln" d="M48,50 C52,53 58,53 62,50"/>
<path class="ln" d="M38,66 C42,68 46,68 48,66" style="opacity:.6"/>
<path class="ln" d="M104,44 C114,40 120,50 116,58 C113,64 106,64 104,58" style="stroke-width:1.5"/>
<path class="ln" d="M44,82 C50,86 56,88 62,86" style="opacity:.5"/>
<!-- ручка: плечо, предплечье к лицу, кулачок у подбородка -->
<path class="sk" d="M98,108 C84,114 72,132 70,152 C68,166 74,174 82,172 C90,170 92,158 94,146 C96,132 102,120 110,112 Z" opacity=".6"/>
<path class="sk" d="M72,160 C62,150 52,128 48,108 C46,98 50,90 58,90 C66,92 68,104 70,116 C74,132 80,146 86,156 Z" opacity=".75"/>
<path class="sk" d="M44,96 C40,86 46,78 56,78 C64,80 66,90 62,98 C58,104 48,104 44,96 Z"/>
<path class="ln" d="M48,86 C52,84 56,86 58,88" style="opacity:.6"/>
<g id="swProbe">
  <path d="M24,0 L156,-16 L156,16 Z" fill="url(#swg-fan)"/>
  <path d="M2,-15 L19,-12 C24,-6 24,6 19,12 L2,15 C-1,9 -1,-9 2,-15 Z" fill="url(#swg-probe)" stroke="#202833" stroke-width="1"/>
  <path d="M19,-12 C24,-6 24,6 19,12" fill="none" stroke="#ffb547" stroke-width="2.5"/>
</g>
<text class="lm" x="-2" y="323">КПЕРЕДИ</text><text class="lm" x="164" y="323" text-anchor="end">СПИНА</text>
</svg>`;
  }

  /* Уровень на виде спереди → на виде сбоку: та же доля высоты туловища. */
  const sideY = y => 66 + (y - 36) * (292 - 66) / (500 - 36);

  function html({ esc, statusBadge, foot, byId, VIEWS }) {
    const ticks = STOPS.map((s, i) => `<button type="button" class="sw-tick" data-swgo="${i}" style="--i:${i}" aria-label="Перейти к срезу ${esc(byId(VIEWS, s.id).abbr)}"><i></i><span>${esc(byId(VIEWS, s.id).abbr)}</span></button>`).join("");
    return `<div class="crumb"><a href="#/views">Срезы</a> / Sweep-тренажёр</div>
      <div class="kicker">Тренажёр</div>
      <h1>Sweep: от живота к шее</h1>
      <p class="subtitle">Ведите плоскость сканирования снизу вверх и смотрите, какой срез получается на каждом уровне — шесть срезов скрининга одним движением датчика.</p>
      <div class="row">${statusBadge("draft")} <span class="badge review">DRAFT · REQUIRE EXPERT REVIEW</span></div>
      <div class="sw" id="sweep">
        <section class="sw-stage card" aria-label="Положение плоскости">
          <div class="sw-figs">
            <figure class="sw-fig"><figcaption>Вид спереди</figcaption>${front()}</figure>
            <figure class="sw-fig sw-fig-side"><figcaption>Вид сбоку</figcaption>${side()}<span class="sw-note">Датчик на передней поверхности, луч — к позвоночнику</span></figure>
          </div>
          <div class="sw-track">
            <div class="sw-rail"><b id="swFill"></b>${ticks}</div>
            <input type="range" id="swRange" min="0" max="${STOPS.length - 1}" step="0.01" value="1" aria-label="Уровень плоскости: от живота к шее">
          </div>
          <div class="sw-ctl">
            <button type="button" class="sw-round" data-swstep="-1" aria-label="Предыдущий срез (каудальнее)">‹</button>
            <button type="button" class="btn sw-play" data-swplay="1" aria-pressed="false">▶ Пройти все срезы</button>
            <button type="button" class="sw-round" data-swstep="1" aria-label="Следующий срез (краниальнее)">›</button>
          </div>
          <div class="sw-mode"><button type="button" class="btn ghost" data-swtrain="1">🎯 Режим «Найди срез»</button></div>
        </section>
        <div class="sw-col">
          <section class="card sw-task" id="swTask" hidden></section>
          <section class="sw-screen card">
            <div class="sw-screen-h"><span class="sw-step" id="swStep"></span><b id="swAbbr"></b>
              <span class="sw-tabs" role="tablist"><button type="button" role="tab" data-swtab="scheme" aria-selected="true">Схема</button><button type="button" role="tab" data-swtab="echo" aria-selected="false">Эхограмма</button></span></div>
            <div class="sw-view" id="swView"><div id="swScheme"></div></div>
            <div class="sw-rot" id="swRot"><span class="small muted">Спина плода:</span>${[0, 90, 180, 270].map((d, i) => `<button type="button" data-swrot="${d}" aria-pressed="${i ? "false" : "true"}">${["6 ч", "9 ч", "12 ч", "3 ч"][i]}</button>`).join("")}</div>
            <p class="sw-cap" id="swCap"></p>
          </section>
          <section class="card sw-info" id="swInfo" aria-live="polite"></section>
        </div>
      </div>
      <div class="note info small">Слева на рисунках — правая сторона плода, справа — левая, как на поперечных схемах срезов. Подсвечены структуры, через которые проходит плоскость; задние структуры (нисходящая аорта, правая ЛА) — полупрозрачные. Вид спереди — учебная иллюстрация: пропорции и уровни условны, плоскость LVOT на самом деле косая.</div>
      <h2>Требует экспертной проверки</h2>
      <ul class="err">
        <li>Анатомия вида спереди: положение сердца, дуги аорты, протока, ВПВ/НПВ, трахеи относительно уровней плоскостей.</li>
        <li>Подсказки о движении датчика между срезами (блок «Как перейти»).</li>
        <li>Набор структур, подсвечиваемых на каждом уровне (добавлен тимус на 3VV и 3VT).</li>
        <li>Исправления 02.12.2026: сердце на виде сбоку — на уровне 4CV; плоскость LVOT наклонена к правому плечу плода и показана наклоном датчика сбоку; ЛП — на уровне 4CV; на RVOT ПЖ не подсвечивается; 3VT проходит через дугу и проток.</li>
        <li>Поворот схемы по положению спины плода (6, 9, 12, 3 ч) и подбор эхограмм к уровням.</li>
      </ul>${foot()}`;
  }

  let timer = null;
  function mount({ esc, byId, VIEWS }) {
    const root = document.getElementById("sweep"); if (!root) return;
    const $ = s => root.querySelector(s);
    const range = $("#swRange"), plane = $("#swPlane"), ptx = $("#swPlaneTx"), pill = $("#swPill"), probe = $("#swProbe"), fsvg = $(".sw-front");
    const box = $("#swScheme"), cap = $("#swCap"), info = $("#swInfo"), fill = $("#swFill"), step = $("#swStep"), abbr = $("#swAbbr");
    let shown = null;
    const start = ALL.indexOf(new URLSearchParams(location.hash.split("?")[1] || "").get("v"));
    range.value = start === -1 ? 1 : start;

    function draw() {
      const p = +range.value, s = at(p), st = STOPS[s.near], v = byId(VIEWS, st.id), on = s.off < .25;
      plane.setAttribute("transform", `translate(0 ${s.y.toFixed(1)}) rotate(${s.a.toFixed(1)} 180 0)`);
      pill.setAttribute("transform", `rotate(${(-s.a).toFixed(1)} 320 -17)`);
      probe.setAttribute("transform", `translate(0 ${sideY(s.y).toFixed(1)}) rotate(${(-s.a * .9).toFixed(1)} 20 0)`);
      ptx.textContent = on ? v.abbr : "···"; pill.style.opacity = on ? 1 : .75;
      fsvg.classList.toggle("cutting", on);
      fsvg.querySelectorAll("[data-k]").forEach(n => n.classList.toggle("cut", on && CUT[st.id].includes(n.dataset.k)));
      fill.style.width = (p / (STOPS.length - 1) * 100) + "%";
      root.querySelectorAll(".sw-tick").forEach(c => { const i = +c.dataset.swgo; c.classList.toggle("on", on && i === s.near); c.classList.toggle("past", i <= p + .001); });
      info.classList.toggle("between", !on);
      if (train) { ptx.textContent = on ? "?" : "···"; return; }
      if (shown !== st.id) {
        shown = st.id; imgI = 0;
        step.textContent = `${s.near + 1} / ${STOPS.length}`; abbr.textContent = v.abbr;
        paintView(st.id);
        info.innerHTML = `<h3>${esc(v.name)}</h3>
          <div class="sw-move"><span class="sw-move-i" aria-hidden="true">↥</span><span><b>Как перейти</b>${esc(st.move)}</span></div>
          <div class="sw-between small">Плоскость между срезами — продолжайте движение датчика.</div>
          <p class="sw-lbl">Что должно быть видно</p>
          <ul class="check small">${v.check.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="sw-more" href="#/view/${v.id}">Весь чек-лист и ошибки среза ${esc(v.abbr)} →</a>`;
      }
    }
    /* ---------- схема / эхограмма, поворот ---------- */
    const view = $("#swView"), rotBox = $("#swRot"), task = $("#swTask");
    let tab = "scheme", rot = 0, imgI = 0, train = null;
    const echoes = id => {
      const atlas = (FC.ATLAS || []).find(t => t.id === id + "-normal");
      const pref = (atlas && atlas.images) || [];
      const all = (FC.IMAGES || []).filter(im => im.status === "approved" && im.cards.includes("view:" + id));
      return [...pref.map(x => all.find(im => im.id === x)).filter(Boolean), ...all.filter(im => !pref.includes(im.id))];
    };
    function paintView(id, opts = {}) {
      const list = echoes(id), echo = tab === "echo" && list.length;
      root.querySelectorAll("[data-swtab]").forEach(b => b.setAttribute("aria-selected", b.dataset.swtab === tab));
      const eb = root.querySelector('[data-swtab="echo"]'); eb.disabled = !list.length; eb.title = list.length ? "" : "Проверенного снимка этого среза пока нет";
      rotBox.hidden = !!echo;
      if (echo) {
        const im = list[imgI % list.length], src = im.source || {};
        view.innerHTML = `<figure class="sw-echo"><img src="${esc(im.file)}" alt="Эхограмма среза" decoding="async"></figure>`;
        cap.innerHTML = opts.hideCap ? "" : `${esc(im.captionRu || im.caption || "")}<br><span class="muted">${esc(src.authors || "")} ${esc(src.journal || "")} ${src.year || ""}${src.license ? ", " + esc(src.license) : ""} · <a href="#/img/${esc(im.id)}">источник</a>${list.length > 1 ? ` · <button type="button" class="linkbtn" data-swnext="1">другой снимок (${imgI % list.length + 1}/${list.length})</button>` : ""}</span>`;
      } else {
        view.innerHTML = `<div id="swScheme" style="transform:rotate(${rot}deg)">${typeof SCHEMES !== "undefined" && SCHEMES[id] ? SCHEMES[id]() : ""}</div>`;
        cap.textContent = opts.hideCap ? "" : rot ? "Схема повёрнута так, как срез выглядит при другом положении спины плода: взаимное расположение структур не меняется. Левую сторону определяют по положению плода, затем проверяют: желудок и верхушка сердца — слева." : "Схема проверена автором. Верх — кпереди, низ — позвоночник, левая сторона плода — справа.";
      }
      const box2 = view.firstElementChild; box2.style.animation = "none"; void box2.offsetWidth; box2.style.animation = "";
    }

    /* ---------- режим «Найди срез» ---------- */
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function trainStart() {
      stopPlay();
      train = { order: shuffle(ALL.map((_, i) => i)), k: 0, score: 0, tries: 0, done: false };
      root.classList.add("training"); $("[data-swtrain]").textContent = "Выйти из режима";
      range.value = 0; shown = null; trainShow(); draw();
    }
    function trainStop() {
      train = null; root.classList.remove("training"); task.hidden = true; $("[data-swtrain]").textContent = "🎯 Режим «Найди срез»";
      shown = null; draw();
    }
    function trainShow() {
      const ti = train.order[train.k], id = STOPS[ti].id;
      const useEcho = echoes(id).length && Math.random() < .5;
      tab = useEcho ? "echo" : "scheme"; imgI = Math.floor(Math.random() * 9);
      step.textContent = `${train.k + 1} / ${STOPS.length}`; abbr.textContent = "Какой это срез?";
      paintView(id, { hideCap: true });
      task.hidden = false;
      task.innerHTML = `<b>Задание ${train.k + 1} из ${STOPS.length}.</b> Поставьте плоскость на уровень, где получается срез с ${useEcho ? "эхограммы" : "схемы"} ниже, и нажмите «Проверить».
        <div class="row" style="margin-top:10px"><button type="button" class="btn" data-swcheck="1">Проверить</button><span class="badge ok">Верно: ${train.score}</span></div><div id="swFb"></div>`;
    }
    function trainCheck() {
      const p = +range.value, s = at(p), ti = train.order[train.k], v = byId(VIEWS, STOPS[ti].id), fb = $("#swFb");
      train.tries++;
      if (s.off < .25 && s.near === ti) {
        if (train.tries === 1) train.score++;
        fb.innerHTML = `<div class="note info"><b>Верно — ${esc(v.abbr)}.</b> ${esc(STOPS[ti].move)}</div><button type="button" class="btn" data-swnexttask="1">${train.k + 1 < STOPS.length ? "Следующий срез →" : "Результат"}</button>`;
        abbr.textContent = v.abbr; range.disabled = true;
      } else {
        const here = s.off < .25 ? byId(VIEWS, STOPS[s.near].id).abbr : "между срезами";
        fb.innerHTML = `<div class="note">Сейчас: <b>${esc(here)}</b>. Нужный срез ${ti > p ? "выше — ведите датчик краниальнее" : "ниже — ведите датчик каудальнее"}.</div>`;
      }
    }
    function trainNext() {
      range.disabled = false; train.k++; train.tries = 0;
      if (train.k >= STOPS.length) {
        let best = 0; try { best = +localStorage.getItem("fc_sweepBest") || 0; if (train.score > best) localStorage.setItem("fc_sweepBest", train.score); } catch {}
        task.innerHTML = `<b>Результат: ${train.score} из ${STOPS.length}</b> с первой попытки.${best ? ` Лучший: ${Math.max(best, train.score)} из ${STOPS.length}.` : ""}
          <div class="row" style="margin-top:10px"><button type="button" class="btn" data-swagain="1">Ещё раз</button><button type="button" class="btn ghost" data-swtrain="1">Выйти</button></div>`;
        return;
      }
      trainShow();
    }

    const stopPlay = () => { clearInterval(timer); timer = null; const b = $("[data-swplay]"); if (b) { b.textContent = "▶ Пройти все срезы"; b.setAttribute("aria-pressed", "false"); } };
    range.addEventListener("input", () => { stopPlay(); draw(); });
    root.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.swtab) { if (b.disabled || train) return; tab = b.dataset.swtab; paintView(STOPS[at(+range.value).near].id); return; }
      if (b.dataset.swrot !== undefined) { rot = +b.dataset.swrot; rotBox.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); if (!train) paintView(STOPS[at(+range.value).near].id); else { const d = view.querySelector("#swScheme"); if (d) d.style.transform = `rotate(${rot}deg)`; } return; }
      if (b.dataset.swnext) { imgI++; paintView(STOPS[at(+range.value).near].id); return; }
      if (b.dataset.swtrain) { train ? trainStop() : trainStart(); return; }
      if (b.dataset.swcheck) return trainCheck();
      if (b.dataset.swnexttask) return trainNext();
      if (b.dataset.swagain) return trainStart();
      if (b.dataset.swgo !== undefined) { if (range.disabled) return; stopPlay(); range.value = b.dataset.swgo; draw(); }
      else if (b.dataset.swstep) { if (range.disabled) return; stopPlay(); range.value = Math.max(0, Math.min(STOPS.length - 1, Math.round(+range.value) + +b.dataset.swstep)); draw(); }
      else if (b.dataset.swplay) {
        if (train) return;
        if (timer) return stopPlay();
        if (+range.value >= STOPS.length - 1) { range.value = 0; draw(); }
        b.textContent = "■ Остановить"; b.setAttribute("aria-pressed", "true");
        let hold = 0;
        timer = setInterval(() => {
          if (!document.body.contains(root)) return stopPlay();
          if (hold > 0) { hold--; return; }
          const np = Math.min(STOPS.length - 1, +range.value + 0.025);
          range.value = np; draw();
          if (Math.abs(np - Math.round(np)) < 0.013) { range.value = Math.round(np); draw(); hold = 50; }
          if (np >= STOPS.length - 1) stopPlay();
        }, 40);
      }
    });
    draw();
  }
  const dispose = () => { clearInterval(timer); timer = null; };

  FC.sweep = { STOPS, CUT, html, mount, dispose };
})();
