(() => {
  const { META, CATS, VIEWS, ALGOS, CHD, QUIZ, REFS } = FC;
  const RHYTHM = CHD.filter(c => c.cat === "rhythm"), DEFECTS = CHD.filter(c => c.cat !== "rhythm");
  const ATLAS = FC.ATLAS || [];
  const H3S = FC.HEART3D || [], H3N = H3S.find(h => h.id === "normal") || null;
  const IMAGES = FC.IMAGES || [], IMAGE_GROUPS = FC.IMAGE_GROUPS || [], VIDEOS = FC.VIDEOS || [];
  const check = FC.validate ? FC.validate(FC) : { errors: [] };
  if (check.errors.length) console.error("FetalCardio: ошибки контента", check.errors);
  const $app = document.getElementById("app");
  const store = {
    get(k, d) { try { const v = localStorage.getItem("fc_" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("fc_" + k, JSON.stringify(v)); } catch {} }
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const byId = (arr, id) => arr.find(x => x.id === id);
  const studied = () => store.get("studied", {});
  const isDone = key => !!studied()[key];
  const toggleDone = key => { const s = studied(); s[key] ? delete s[key] : (s[key] = 1); store.set("studied", s); sync.push(); };

  /* ---------- иконки ---------- */
  const I = {
    chev: '<svg class="chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
    auto: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/></svg>',
    views: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/></svg>',
    algos: '<svg viewBox="0 0 24 24"><circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M7.2 6H11v12H7.2M11 12h5.8"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
    quiz: '<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>'
  };

  /* ---------- тема ---------- */
  const THEMES = ["auto", "light", "dark"];
  const THEME_LABEL = { auto: "Тема: как в системе", light: "Тема: дневная", dark: "Тема: ночная" };
  const $themeBtn = document.getElementById("themeBtn");
  function applyTheme(t) {
    const root = document.documentElement;
    t === "auto" ? root.removeAttribute("data-theme") : root.setAttribute("data-theme", t);
    const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.getElementById("themeColor").setAttribute("content", dark ? "#0a0f1a" : "#f5f7fb");
    $themeBtn.innerHTML = I[t === "auto" ? "auto" : t === "light" ? "sun" : "moon"];
    $themeBtn.title = THEME_LABEL[t]; $themeBtn.setAttribute("aria-label", THEME_LABEL[t]);
  }
  let theme = store.get("theme", "auto");
  applyTheme(theme);
  $themeBtn.addEventListener("click", () => {
    theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    store.set("theme", theme); applyTheme(theme); toast(THEME_LABEL[theme]);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => theme === "auto" && applyTheme("auto"));

  let toastTimer;
  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div"); el.id = "toast";
      el.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:50;padding:9px 16px;border-radius:12px;font-size:14px;font-weight:600;background:var(--text);color:var(--bg);box-shadow:var(--shadow-lg);transition:opacity .25s;pointer-events:none";
      document.body.appendChild(el);
    }
    el.textContent = msg; el.style.opacity = "1";
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.style.opacity = "0", 1300);
  }

  /* ---------- общие блоки ---------- */
  const statusBadge = st => st === "approved"
    ? `<span class="badge ok">✓ проверено автором</span>`
    : `<span class="badge draft">● черновик · на проверке</span>`;

  const SEC_RU = { def: "Суть", freq: "Частота", keys: "Критерии", views: "По срезам", ddx: "Дифдиагноз", assoc: "Сочетания и генетика",
    pitfalls: "Ловушки", prognosis: "Прогноз", refer: "Тактика", how: "Как получить", check: "Что оценить в норме",
    errors: "Типичные ошибки", abnormal: "Патологические находки", steps: "Шаги", card: "вся карточка" };
  const refsBlock = refs => {
    if (!refs || !refs.length) return "";
    const items = refs.map(r => {
      const s = REFS[r.source]; if (!s) return "";
      return `<li><b>${esc(s.organization || s.authors)}</b>. ${esc(s.title)}. <i>${esc(s.journal || "")}</i> ${s.year}${s.volume ? `;${esc(s.volume)}` : ""}${s.pages ? `:${esc(s.pages)}` : ""}.
        ${s.doi ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">doi:${esc(s.doi)}</a>` : `<a href="${esc(s.url)}" target="_blank" rel="noopener">ссылка</a>`}
        <br><span class="badge wrap ${r.verified ? "ok" : "draft"}">${r.verified ? `сверено с текстом: раздел «${SEC_RU[r.section] || r.section}»` : "источник по теме, утверждения не сверены"}</span></li>`;
    }).join("");
    return `<h2 id="s-refs">Источники</h2><ol class="refs">${items}</ol>`;
  };

  /* ---------- эхограммы из открытых источников ---------- */
  const imgCredit = s => s.kind === "own"
    ? `Эхограмма автора приложения: ${esc(s.authors)}. ${esc(s.title)}. ${esc(s.license)}.`
    : s.kind === "article"
    ? `${esc(s.authors)} ${esc(s.title)}${/[.?!]$/.test(s.title) ? "" : "."} <i>${esc(s.journal)}</i> ${s.year}, ${esc(s.figure)}. Лицензия ${esc(s.license)}.`
    : `${esc(s.authors)}. ${esc(s.title)}. Wikimedia Commons. ${s.licenseUrl ? `Лицензия <a href="${esc(s.licenseUrl)}" target="_blank" rel="noopener">${esc(s.license)}</a>` : esc(s.license === "Public domain" ? "Общественное достояние" : s.license)}.`;
  const imTitle = im => im.title || im.label;
  const thumbs = list => `<div class="imgs">${list.map(im => `<a class="imgs-i" href="#/img/${im.id}">
      <img src="${esc(im.file)}" alt="${esc(imTitle(im))}" loading="lazy" decoding="async"><span>${esc(imTitle(im))}${im.status === "approved" ? "" : '<em>черновик</em>'}</span></a>`).join("")}</div>`;
  /* первые n снимков сразу, остальные — под раскрывающейся строкой */
  const thumbsMore = (list, n) => list.length <= n + 1 ? thumbs(list)
    : `${thumbs(list.slice(0, n))}<details class="more"><summary>Ещё ${list.length - n}</summary>${thumbs(list.slice(n))}</details>`;
  /* Состояние проверки по снимкам, а не «всё или ничего» */
  const imgStatus = list => {
    const d = list.filter(im => im.status !== "approved").length, t = list.some(im => im.titleStatus === "draft");
    return `${d === 0 ? "Привязка снимков и перевод подписей проверены автором." : d === list.length ? "Привязка снимков и перевод подписей ещё не проверены автором."
      : `Проверено автором: ${list.length - d} из ${list.length}; непроверенные отмечены «черновик».`}${t ? " Краткие названия под снимками ждут проверки автора." : ""}`;
  };
  const imgBlock = card => {
    // сначала проверенные снимки и те, где в названии указан срез
    const rank = im => (im.status === "approved" ? 2 : 0) + (/4CV|LVOT|RVOT|3VV|3VT/.test(imTitle(im)) ? 1 : 0);
    const list = IMAGES.filter(im => im.cards.includes(card)).sort((a, b) => rank(b) - rank(a));
    if (!list.length) return "";
    return `<h2 id="s-img">Эхограммы из открытых источников</h2>
      <p class="small muted">${imgStatus(list)} Нажмите на снимок, чтобы открыть подпись, источник и лицензию.</p>
      ${thumbsMore(list, 4)}`;
  };

  /* ---------- кинопетли автора (data/videos.js) ---------- */
  const vidItem = v => `<figure class="vid"><video src="${esc(v.file)}" controls loop muted playsinline preload="metadata"></video>
    <figcaption><b>${esc(v.label)}</b> ${statusBadge(v.status)}<br><span class="small">${esc(v.caption)}</span>
    <br><span class="small muted">Кинопетля автора: ${esc(v.author)}${v.device ? ", " + esc(v.device) : ""}${v.recorded ? ", " + esc(v.recorded) : ""}. Без данных пациента.</span></figcaption></figure>`;
  const vidBlock = card => { const list = VIDEOS.filter(v => v.cards.includes(card)); return list.length ? `<h2 id="s-vid">Кинопетли</h2>${list.map(vidItem).join("")}` : ""; };
  function videosPage() {
    return `<h1>Кинопетли</h1>
      <p class="subtitle">Эхокардиография — динамический метод: клапаны, сокращение и потоки видны только в движении. Здесь собраны кинопетли автора с аппарата, без данных пациентов.</p>
      ${VIDEOS.length ? VIDEOS.map(vidItem).join("") : `<div class="note info">Раздел готовится: автор добавляет собственные кинопетли нормы и пороков. Каждый клип проходит проверку перед публикацией.</div>`}${foot()}`;
  }

  const doneMark = key => isDone(key) ? '<span class="done-mark">✓</span>' : I.chev;

  /* Сокращение в значке целиком: длинные слова — мельче, несколько слов — в столбик */
  const abbrTile = a => {
    const w = String(a).split(/[ \/-]+/), n = Math.max(...w.map(x => x.length));
    if (n > 7) return `<i class="ab" style="font-size:.66rem">${esc(String(a).slice(0, 5))}.</i>`;
    return `<i class="ab" style="font-size:${n <= 3 ? .78 : n === 4 ? .7 : n === 5 ? .62 : n === 6 ? .54 : .48}rem">${w.map(esc).join("<br>")}</i>`;
  };
  const item = (href, tile, title, sub, key, tileCls = "") => `<a class="card list-item" href="${href}">
    <span class="tile ${tileCls}">${tile}</span>
    <span class="li-body"><b>${esc(title)}</b><br><span class="small muted">${sub}</span></span>${doneMark(key)}</a>`;

  const ddxList = items => `<div class="ddx">${items.map(d => {
    const inner = `<b>${esc(d.name)}</b><span class="small muted">${esc(d.key)}</span>`;
    return d.id && byId(CHD, d.id) ? `<a class="card" href="#/chd/${d.id}">${inner}</a>` : `<div class="card">${inner}</div>`;
  }).join("")}</div>`;

  const foot = () => `<footer class="foot">${esc(META.title)} ${esc(META.version)} · ${esc(META.author)} · ${esc(META.updated)}<br>
    Учебный материал для врачей. Не заменяет экспертную фетальную ЭхоКГ и клиническое решение. Схемы условные, не являются УЗ-изображениями. Эхограммы — из открытых источников, авторы и лицензии указаны у каждого снимка.<br><a href="#/about">Об авторе и проверке материалов</a></footer>`;

  /* ---------- об авторе и проверке ---------- */
  function aboutPage() {
    const all = [...VIEWS, ...ALGOS, ...CHD, ...(FC.ATLAS || [])];
    const ok = all.filter(x => x.status === "approved").length;
    const q = QUIZ.filter(x => x.status !== "draft").length;
    const verified = new Set(CHD.flatMap(c => c.references.filter(r => r.verified).map(r => r.source)));
    const dates = all.map(x => x.reviewedAt).filter(Boolean).sort();
    return `<h1>Об авторе и проверке материалов</h1>
      <section class="card"><h2 style="margin-top:0">Автор</h2>
        <p><b>Жумагулов Нургалы Маматкалыкович</b> — врач ультразвуковой диагностики, АДЦ «Сономедплюс» (Ош). Преподаватель кафедры хирургических специальностей Южного филиала КГМИ переподготовки и повышения квалификации им. С.Б. Даниярова; ведёт курсы первичной специализации по ультразвуковой диагностике.</p></section>
      <section class="card"><h2 style="margin-top:0">Как проверяется содержание</h2>
        <ul class="check">
          <li>Каждый срез, алгоритм, карточка порока, схема атласа и вопрос теста публикуется как черновик и переводится в «проверено» только после проверки автором — с датой проверки.</li>
          <li>Сейчас проверено автором: ${ok} из ${all.length} разделов и схем, ${q} из ${QUIZ.length} вопросов теста${dates.length ? `; последняя проверка — ${esc(dates[dates.length - 1].split("-").reverse().join("."))}` : ""}.</li>
          <li>Числа в карточках (частоты, исходы, пороги) берутся только из опубликованных работ. Раздел, где число сверено с текстом статьи, отмечен у источника. Сверенных источников: ${verified.size}.</li>
          <li>Эхограммы — из статей и архивов с открытой лицензией; автор, лицензия и ссылка указаны у каждого снимка.</li>
        </ul></section>
      <section class="card"><h2 style="margin-top:0">Внешнее рецензирование</h2>
        <p>Внешнее рецензирование независимым фетальным кардиологом пока не проводилось. Когда оно состоится, здесь будут указаны рецензент и дата.</p></section>
      <div class="note"><b>Назначение.</b> Учебный ресурс для врачей ультразвуковой диагностики. Не является медицинским изделием, не предназначен для постановки диагноза и принятия клинических решений и не заменяет экспертную фетальную эхокардиографию.</div>${foot()}`;
  }

  const doneBtn = key => `<button class="btn ${isDone(key) ? "done" : ""}" data-done="${key}">${isDone(key) ? "✓ Изучено" : "Отметить как изученное"}</button>`;

  /* ---------- страницы ---------- */
  function home() {
    const total = VIEWS.length + ALGOS.length + CHD.length + ATLAS.length;
    const done = Object.keys(studied()).length;
    const best = store.get("quizBest", null);
    const feat = (href, icon, cls, title, sub) => `<a class="card feature" href="${href}"><span class="tile ${cls}">${icon}</span>
      <span><h3>${title}</h3><span class="small muted">${sub}</span></span></a>`;
    return `<section class="hero">
      <div class="kicker">Фетальная эхокардиография</div>
      <h1>От находки к диагнозу</h1>
      <p>Врач у аппарата видит не «тетраду Фалло», а «аорту верхом» или «два сосуда в 3VV». Поэтому здесь путь начинается со среза и находки.</p>
      <div class="stats">
        <div class="stat"><b>${done}/${total}</b><span>изучено</span></div>
        <div class="stat"><b>${best ? `${best.score}/${best.total}` : "—"}</b><span>лучший тест</span></div>
        <div class="stat"><b>${DEFECTS.length}</b><span>пороков</span></div>
      </div>
      <div class="progress" style="margin:14px 0 0"><i style="width:${Math.round(done / total * 100)}%"></i></div>
    </section>
    <div class="grid two">
      ${feat("#/views", I.views, "", "Стандартные срезы", "Situs, 4CV, LVOT, RVOT, 3VV, 3VT — схема, техника, чек-лист, ошибки.")}
      ${feat("#/algos", I.algos, "", "От находки к диагнозу", `${ALGOS.length} алгоритмов: что проверить и какой дифференциальный ряд.`)}
      ${feat("#/chd", I.heart, "red", "Атлас пороков", `${DEFECTS.length} ВПС и опухолей сердца: критерии, срезы, дифдиагноз, ловушки.`)}
      ${RHYTHM.length ? feat("#/chd?cat=rhythm", I.heart, "", "Нарушения ритма", `${RHYTHM.length} карточки: М-режим, допплер AV-интервала, экстрасистолия, тахикардии, AV-блокада.`) : ""}
      ${feat("#/quiz", I.quiz, "red", "Проверка знаний", `${QUIZ.length} вопросов с разбором ответов.`)}
    </div>
    ${FC.sweep ? `<a class="card feature" href="#/sweep"><span class="tile">${I.views}</span>
      <span><h3>Sweep-тренажёр</h3><span class="small muted">Ведите плоскость от живота к шее плода и смотрите, как Situs переходит в 4CV, LVOT, RVOT, 3VV и 3VT. Черновик — на экспертной проверке.</span></span></a>` : ""}
    ${FC.tools ? feat("#/protocol", I.views, "", "Протокол скрининга", "Чек-лист шести срезов и готовый текст заключения.") : ""}
    ${VIDEOS.length ? `<a class="card feature" href="#/videos"><span class="tile red">▶</span>
      <span><h3>Кинопетли</h3><span class="small muted">${VIDEOS.length} клипов автора с аппарата: норма и пороки в движении.</span></span></a>` : ""}
    ${IMAGES.length ? `<a class="card feature" href="#/images"><span class="tile red">${I.views}</span>
      <span><h3>Библиотека эхограмм</h3><span class="small muted">${IMAGES.length} снимков и рисунков из открытых источников с указанием автора и лицензии.</span></span></a>` : ""}
    ${ATLAS.length ? `<a class="card feature" href="#/atlas"><span class="tile">${I.views}</span>
      <span><h3>Анатомический атлас</h3><span class="small muted">Подробные анатомические схемы срезов с подписями и легендой. Черновики — на экспертной проверке.</span></span></a>` : ""}
    ${H3S.length ? `<a class="card feature" href="#/heart3d"><span class="tile red">3D</span>
      <span><h3>3D-сердце плода</h3><span class="small muted">Норма и аномалии дуги аорты: вращайте модель и смотрите, как проходят плоскости 4CV, 3VV и 3VT. Черновик — на экспертной проверке.</span></span></a>` : ""}
    <div class="card">
      <div class="row between"><h3 style="margin:0">Мой прогресс</h3><span class="small muted">${done} из ${total}</span></div>
      <p class="small muted" style="margin:.4em 0 .8em">${sync.on ? "Прогресс сохраняется в вашем аккаунте и виден преподавателю. Файл — резервная копия." : "Прогресс хранится только в этом браузере. Сохраните его в файл, чтобы перенести на другое устройство."}</p>
      <div class="row"><button class="btn ghost" data-export="1">⤓ Экспорт в JSON</button>
      <button class="btn ghost" data-import="1">⤒ Импорт из файла</button></div>
      <input type="file" id="importFile" accept="application/json,.json" hidden>
    </div>
    ${FC.install && !FC.install.standalone ? `<div class="card install-card" data-install-card>
      <div class="row between" style="gap:12px;flex-wrap:wrap"><span><h3 style="margin:0 0 .2em">Установить на телефон или ПК</h3>
      <span class="small muted">Отдельный значок на экране «Домой» или рабочем столе, открывается в своём окне и работает без интернета.</span></span>
      <button type="button" class="btn" data-install>${FC.install.icon} Установить</button></div></div>` : ""}
    <div class="note"><b>Главное правило.</b> Ни один срез не исключает ВПС сам по себе. Нормальный 4CV не исключает ТФ, ТМА, ОАС, коарктацию и ТАДЛВ — всегда оценивайте выходные тракты и 3VV/3VT.</div>
    ${foot()}`;
  }

  function viewsList() {
    return `<h1>Стандартные срезы</h1>
      <p class="subtitle">Скрининг сердца плода по порядку: situs → 4CV → LVOT → RVOT → 3VV → 3VT. Сегментарный принцип: предсердия, желудочки, магистральные артерии и соединения между ними.</p>
      ${FC.sweep ? `<a class="card feature" href="#/sweep"><span class="tile">▲</span><span><h3>Sweep-тренажёр</h3><span class="small muted">Все шесть срезов одним движением датчика: где проходит плоскость и что получается на экране.</span></span></a>` : ""}
      ${VIEWS.map(v => item(`#/view/${v.id}`, esc(v.abbr), v.name, `${v.check.length} пунктов чек-листа`, "v_" + v.id)).join("")}${foot()}`;
  }

  function viewPage(id) {
    const v = byId(VIEWS, id); if (!v) return notFound();
    const algos = ALGOS.filter(a => a.view === id);
    const idx = VIEWS.indexOf(v), prev = VIEWS[idx - 1], next = VIEWS[idx + 1];
    return `<div class="crumb"><a href="#/views">Срезы</a> / ${esc(v.abbr)}</div>
      <h1>${esc(v.name)}</h1>
      <div>${statusBadge(v.status)}</div>
      <figure class="scheme">${SCHEMES[id] ? SCHEMES[id]() : ""}<figcaption>Схема нормы, приближенная к анатомии поперечного среза; проверена автором ${id === "lvot" ? "14.11.2026" : "12.11.2026"}, пропорции условны. Верх — кпереди, низ — позвоночник, левая сторона плода — справа.</figcaption></figure>
      ${ATLAS.filter(t => t.view === id && !t.chd && !t.lesion).map(t => item(`#/atlas/${t.id}`, esc(t.abbr), "Подробная анатомическая схема среза", `Атлас: ${t.structures.length} структур с подписями и легендой · ${t.status === "approved" ? "проверено" : "черновик"}`, "t_" + t.id)).join("")}
      ${FC.sweep ? item(`#/sweep?v=${id}`, "▲", "Этот срез в Sweep-тренажёре", "Откуда и куда ведёт датчик, соседние срезы · черновик", "sw_" + id) : ""}
      ${H3N && H3N.planes.some(pl => pl.view === id) ? item(`#/heart3d/normal?plane=${H3N.planes.find(pl => pl.view === id).id}`, "3D", "Этот срез на 3D-модели сердца", `Плоскость ${esc(v.abbr)} на объёмной модели нормы · ${H3N.status === "approved" ? "проверено" : "черновик"}`, "h3_" + id) : ""}
      ${H3S.filter(h => h.view === id).map(h => item(`#/heart3d/${h.id}?plane=${id}`, "3D", h.short, `3D-модель порока · плоскость ${esc(v.abbr)} · ${h.status === "approved" ? "проверено" : "черновик"}`, "h3m_" + h.id, "red")).join("")}
      ${ATLAS.some(t => t.view === id && (t.chd || t.lesion)) ? `<h2>Пороки на этом срезе</h2>${ATLAS.filter(t => t.view === id && (t.chd || t.lesion)).map(atlasItem).join("")}` : ""}
      <h2>Как получить</h2><ol class="steps">${v.how.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <h2>Что оценить в норме</h2><ul class="check">${v.check.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h2>Типичные ошибки</h2><ul class="err">${v.errors.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h2>Патологические находки</h2><ul>${v.abnormal.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      ${vidBlock("view:" + id)}
      ${imgBlock("view:" + id)}
      ${algos.length ? `<h2>Алгоритмы для этого среза</h2>${algos.map(a => item(`#/algo/${a.id}`, I.algos, a.title, esc(a.finding), "a_" + a.id)).join("")}` : ""}
      ${refsBlock(v.references)}
      <div class="row" style="margin-top:18px">${doneBtn("v_" + id)}</div>
      <div class="pager">
        ${prev ? `<a class="card" href="#/view/${prev.id}"><small>← Назад</small><b>${esc(prev.abbr)}</b></a>` : ""}
        ${next ? `<a class="card next" href="#/view/${next.id}"><small>Далее →</small><b>${esc(next.abbr)}</b></a>` : ""}</div>${foot()}`;
  }

  /* ---------- библиотека эхограмм ---------- */
  let imgF = { v: "", c: "" };                              // фильтр библиотеки: срез и порок
  const inView = (im, v) => im.cards.includes("view:" + v.id) || imTitle(im).split(/[ ,:]+/).includes(v.abbr);
  function imagesList() {
    const v = byId(VIEWS, imgF.v), on = !!(imgF.v || imgF.c);
    const list = IMAGES.filter(im => (!v || inView(im, v)) && (!imgF.c || (imgF.c === "norm" ? /^Норма/.test(imTitle(im)) : im.cards.includes("chd:" + imgF.c))));
    const opt = (val, t, cur) => `<option value="${val}"${val === cur ? " selected" : ""}>${esc(t)}</option>`;
    return `<h1>Библиотека эхограмм</h1>
      <p class="subtitle">${IMAGES.length} изображений из статей открытого доступа (CC BY) и Wikimedia Commons, с источником и лицензией. ${imgStatus(IMAGES)} Снимки не подтверждают текст карточек: источники утверждений — в разделах «Источники».</p>
      <div class="imgf">
        <label>Порок<select data-imgf="c">${opt("", "Все", imgF.c)}${opt("norm", "Норма", imgF.c)}${CHD.filter(c => IMAGES.some(im => im.cards.includes("chd:" + c.id))).map(c => opt(c.id, c.name, imgF.c)).join("")}</select></label>
        <label>Срез<select data-imgf="v">${opt("", "Все", imgF.v)}${VIEWS.filter(x => IMAGES.some(im => inView(im, x))).map(x => opt(x.id, x.abbr, imgF.v)).join("")}</select></label>
      </div>
      ${on ? `<p class="row between" role="status"><span>Найдено: <b>${list.length}</b></span><button class="btn ghost" type="button" data-imgreset="1">Сбросить</button></p>
        ${list.length ? thumbs(list) : '<p class="muted">Таких снимков пока нет. Измените порок или срез.</p>'}`
      : IMAGE_GROUPS.map((g, i) => { const l = IMAGES.filter(im => im.group === g); return l.length ? `<h2 id="s-g${i}">${esc(g)} <span class="small muted">· ${l.length}</span></h2>${thumbsMore(l, 4)}` : ""; }).join("")}
      ${foot()}`;
  }
  function imagePage(id) {
    const im = byId(IMAGES, id); if (!im) return notFound();
    const list = IMAGES.filter(x => x.group === im.group), i = list.indexOf(im), prev = list[i - 1], next = list[i + 1];
    const links = im.cards.map(c => { const [k, cid] = c.split(":"); const x = byId(k === "chd" ? CHD : VIEWS, cid);
      return x ? `<a class="badge view" href="#/${k}/${cid}">${esc(k === "chd" ? x.abbr : "Срез " + x.abbr)}</a>` : ""; }).join(" ");
    return `<div class="crumb"><a href="#/images">Эхограммы</a> / ${esc(im.group)}</div>
      <h1>${esc(imTitle(im))}</h1>
      ${im.title ? `<p class="subtitle">${esc(im.label)}</p>` : ""}
      <div>${statusBadge(im.status)}${im.titleStatus === "draft" ? '<span class="badge draft">краткое название — черновик</span>' : ""}</div>
      <figure class="imgfig"><a href="${esc(im.file)}" target="_blank" rel="noopener"><img src="${esc(im.file)}" alt="${esc(imTitle(im))}"></a>
        <figcaption>${im.captionRu ? `<p class="cap-ru">${esc(im.captionRu)}</p>` : ""}
          ${im.caption ? `<details class="cap-en"${im.captionRu ? "" : " open"}><summary>Оригинальная подпись автора</summary><p lang="${im.source.kind === "commons" && /semanas/.test(im.id) ? "es" : "en"}">${esc(im.caption)}</p></details>` : ""}
          ${im.group === IMAGE_GROUPS[IMAGE_GROUPS.length - 1] ? '<p class="small muted">Автор не указал, какой срез на снимке. Требует экспертной разметки.</p>' : ""}
          ${im.captionRu ? (im.status === "approved" ? `<p><span class="badge ok wrap">перевод и привязка проверены: ${esc(im.reviewedBy)}, ${esc(im.reviewedAt)}</span></p>` : `<p><span class="badge draft wrap">перевод подписи — черновик, не проверен экспертом</span></p>`) : ""}</figcaption></figure>
      <h2>Источник и лицензия</h2>
      <p class="small">${imgCredit(im.source)} <a href="${esc(im.source.url)}" target="_blank" rel="noopener">Открыть источник ↗</a></p>
      ${im.source.license.startsWith("CC BY-SA") ? '<p class="small muted">CC BY-SA: изменённую версию (стрелки, подписи, кадрирование) распространяйте под той же лицензией.</p>' : ""}
      ${links ? `<h2>Привязан к карточкам</h2><p>${links}</p>` : ""}
      <div class="pager">
        ${prev ? `<a class="card" href="#/img/${prev.id}"><small>← Назад</small><b>${esc(imTitle(prev))}</b></a>` : ""}
        ${next ? `<a class="card next" href="#/img/${next.id}"><small>Далее →</small><b>${esc(imTitle(next))}</b></a>` : ""}</div>${foot()}`;
  }

  /* ---------- анатомический атлас ---------- */
  function atlasList() {
    return `<h1>Анатомический атлас</h1>
      <p class="subtitle">Подробные анатомические схемы нормы и пороков. Это рисунки строения сердца, а не УЗ-изображения. Схема со статусом «черновик» ещё не проверена экспертом.</p>
      ${[["Норма", ATLAS.filter(t => !t.chd && !t.lesion).sort((x, y) => VIEWS.findIndex(v => v.id === x.view) - VIEWS.findIndex(v => v.id === y.view))], ["Пороки", ATLAS.filter(t => t.chd || t.lesion)]].map(([h, list]) => list.length ? `<h2>${h}</h2>${list.map(atlasItem).join("")}` : "").join("")}${foot()}`;
  }
  function atlasItem(t) {
    return item(`#/atlas/${t.id}`, abbrTile(t.abbr), t.title, `${t.structures.length} структур · ${t.status === "approved" ? "проверено" : "черновик"}`, "t_" + t.id, t.chd || t.lesion ? "red" : "");
  }

  /* Эхограммы под схемой атласа: снимки из data/images.js, выбранные для этой схемы (поле images). */
  function atlasImgs(t) {
    const list = (t.images || []).map(id => byId(IMAGES, id)).filter(Boolean);
    if (!list.length) return t.chd || t.lesion ? "" : `<h2 id="s-img">Эхограммы этого среза</h2><p class="small muted">Эхограммы нормы для этой схемы пока не добавлены.</p>`;
    return `<h2 id="s-img">Эхограммы этого среза</h2>
      <p class="small muted">${t.status === "approved" && list.every(im => im.status === "approved") ? statusBadge("approved") + " Подбор снимков к схеме проверен автором." : statusBadge("draft") + " Подбор снимков к схеме не проверен автором."} Нажмите на снимок — откроется подпись, источник и лицензия. Ориентация снимка может отличаться от схемы.</p>
      ${thumbs(list)}`;
  }

  function atlasPage(id) {
    const t = byId(ATLAS, id); if (!t) return notFound();
    const v = t.view ? byId(VIEWS, t.view) : null, c = t.chd ? byId(CHD, t.chd) : null;
    const legend = t.structures.map(s => `<li><button type="button" data-hl="${esc(s.key)}" aria-pressed="false">
      <span class="n ${s.n ? "" : "o"}">${s.n || "•"}</span>
      <span><b>${esc(s.name)}</b> (${esc(s.abbr)})${s.note ? `<small>${esc(s.note)}</small>` : ""}</span></button></li>`).join("");
    return `<div class="crumb"><a href="#/atlas">Атлас</a> / ${c ? `<a href="#/chd/${c.id}">${esc(c.abbr)}</a>` : `<a href="#/view/${v.id}">${esc(v.abbr)}</a>`}</div>
      <h1>${esc(t.title)}</h1>
      <div class="row">${statusBadge(t.status)} ${t.status !== "approved" ? '<span class="badge review">DRAFT · REQUIRE EXPERT REVIEW</span>' : ""}</div>
      <div class="note info small">${esc(t.orientation)}</div>
      <figure class="atlas-fig" id="atlasFig" data-atlas="${esc(t.id)}">
        <div class="atlas-bar"><span class="small">Номера на схеме — как в легенде. Нажмите на структуру в легенде — она подсветится.</span>
          <span class="row"><button class="btn ghost" type="button" data-zoom="1" aria-pressed="false">Увеличить</button>
          <button class="btn ghost" type="button" data-labels="1" aria-pressed="false">Скрыть номера</button>
          <a class="btn ghost" href="${esc(t.svg)}" target="_blank" rel="noopener">SVG ↗</a></span></div>
        <div class="atlas-scroll" id="atlasSvg"><div class="atlas-loading">Загрузка схемы…</div></div>
        <figcaption>Оригинальная схема FetalCardio. Анатомический рисунок, не УЗ-изображение; пропорции условны. Статус: ${t.status === "approved" ? `проверено автором (${esc(t.reviewedBy)}, ${esc(t.reviewedAt)})` : "черновик"}.</figcaption>
      </figure>
      ${atlasImgs(t)}
      <h2>Структуры на схеме</h2><ol class="legend">${legend}</ol>
      <h2>${c || t.lesion ? "Ключевые признаки" : `Нормальные анатомические признаки ${esc(t.abbr)}`}</h2><ul class="check">${t.normal.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h2>${t.status === "approved" ? "Принятые упрощения схемы" : "Требует экспертной проверки"}</h2><ul class="err">${t.review.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      ${refsBlock(t.references)}
      <div class="row" style="margin-top:18px">${doneBtn("t_" + id)}</div>
      <div class="pager">${c ? `<a class="card" href="#/chd/${c.id}"><small>← Порок</small><b>${esc(c.name)}</b></a>` : ""}${v ? `<a class="card${c ? " next" : ""}" href="#/view/${v.id}"><small>${c ? "Срез →" : "← Срез"}</small><b>${esc(v.name)}</b></a>` : ""}</div>${foot()}`;
  }

  /* SVG встраивается в страницу (а не через <img>), чтобы работали темы и подсветка структур. */
  const svgCache = {};
  async function mountAtlas() {
    const fig = document.getElementById("atlasFig"); if (!fig) return;
    const t = byId(ATLAS, fig.dataset.atlas), box = document.getElementById("atlasSvg");
    try {
      if (!svgCache[t.svg]) {
        const r = await fetch(t.svg);
        if (!r.ok) throw new Error(r.status);
        svgCache[t.svg] = await r.text();
      }
      const doc = new DOMParser().parseFromString(svgCache[t.svg], "image/svg+xml");
      const svg = doc.documentElement;
      if (svg.nodeName !== "svg" || doc.querySelector("parsererror")) throw new Error("parse");
      svg.querySelectorAll("script, foreignObject").forEach(n => n.remove());
      if (document.getElementById("atlasFig") !== fig) return; // страницу успели сменить
      box.replaceChildren(document.importNode(svg, true));
    } catch {
      box.innerHTML = `<img src="${esc(t.svg)}" alt="${esc(t.title)}" >`;
    }
  }

  /* ---------- 3D-сердце ---------- */
  let h3 = null, h3model = null;
  const h3Item = h => item(`#/heart3d/${h.id}`, "3D", h.short, `${esc(h.cohort)}<br>${h.structures.length} структур · ${h.status === "approved" ? "проверено" : "черновик"}`, "h3m_" + h.id, h.id === "normal" ? "" : "red");
  function heart3dList() {
    return `<div class="crumb"><a href="#/atlas">Атлас</a> / 3D</div>
      <h1>3D-сердце плода</h1>
      <p class="subtitle">Объёмные модели из популяционных МРТ-атласов III триместра. Вращайте модель, включайте плоскости 4CV, 3VV, 3VT и сравнивайте норму с аномалиями дуги аорты.${H3S.every(h => h.status === "approved") ? " Все модели проверены автором." : " Часть моделей — черновики на экспертной проверке."}</p>
      <h2>Норма</h2>${H3S.filter(h => h.id === "normal").map(h3Item).join("")}
      <h2>Аномалии дуги аорты</h2>${H3S.filter(h => h.id !== "normal").map(h3Item).join("")}${foot()}`;
  }
  function heart3dPage(id) {
    const H = byId(H3S, id); if (!H) return notFound();
    const c = H.chd ? byId(CHD, H.chd) : null;
    const legend = H.groups.map(g => `<li class="h3-group"><label><input type="checkbox" data-h3group="${g.id}" checked> <b>${esc(g.name)}</b></label>
      <ol class="legend">${H.structures.filter(s => s.group === g.id).map(s => `<li><button type="button" data-h3pick="${esc(s.key)}" aria-pressed="false">
        <span class="n" style="background:${esc(s.color)}">${s.n}</span><span><b>${esc(s.name)}</b> (${esc(s.abbr)})</span></button></li>`).join("")}</ol></li>`).join("");
    return `<div class="crumb"><a href="#/atlas">Атлас</a> / <a href="#/heart3d">3D</a>${c ? ` / <a href="#/chd/${c.id}">${esc(c.abbr)}</a>` : ""}</div>
      <h1>${esc(H.title)}</h1>
      <div class="row">${statusBadge(H.status)} ${H.status !== "approved" ? '<span class="badge review">DRAFT · REQUIRE EXPERT REVIEW</span>' : ""}</div>
      <div class="chips h3-models" role="group" aria-label="Модель">${H3S.map(m => `<a class="chip ${m.id === id ? "on" : ""}" href="#/heart3d/${m.id}" data-h3model="${m.id}"${m.id === id ? ' aria-current="page"' : ""}>${esc(m.short)}</a>`).join("")}</div>
      <div class="note info small">${esc(H.cohort)} ${esc(H.orientation)}</div>
      <section class="h3" id="h3">
        <div class="h3-bar">
          <div class="chips" role="group" aria-label="Срез">
            <button class="chip on" type="button" data-h3plane="">Без среза</button>
            ${H.planes.map(pl => `<button class="chip" type="button" data-h3plane="${pl.id}" title="${esc(pl.name)}">${esc(pl.abbr)}</button>`).join("")}
          </div>
          <label class="h3-range small" hidden data-h3rangebox>Уровень среза <input type="range" min="-25" max="35" step="0.5" value="0" data-h3range aria-label="Уровень плоскости среза"></label>
        </div>
        <div class="h3-stage" data-h3-canvas>
          <div class="h3-labels" data-h3-labels></div>
          <div class="atlas-loading" data-h3-status>Загрузка 3D-модели (~2 МБ)…</div>
          <div class="h3-views" role="group" aria-label="Вид">
            ${[["front", "Спереди"], ["left", "Слева"], ["right", "Справа"], ["back", "Сзади"], ["top", "Сверху"]].map(([k, t]) => `<button class="btn ghost" type="button" data-h3view="${k}">${t}</button>`).join("")}
            <button class="btn ghost" type="button" data-h3labels="1" aria-pressed="true">Номера</button>
          </div>
        </div>
        <div class="h3-anim">
          <button class="btn" type="button" data-h3anim aria-pressed="false">▶ Сердцебиение и кровоток</button>
          <button class="btn ghost" type="button" data-h3tempo="slow" hidden>Темп: замедленно ×4</button>
          <span class="small" data-h3animnote hidden>Фаза: <b data-h3phase>—</b></span>
          <p class="small muted" data-h3animnote hidden><span class="dot blue"></span> кровь из ВПВ: ПП → ПЖ → лёгочный ствол → проток → нисходящая аорта ·
            <span class="dot red"></span> кровь из НПВ: ПП → овальное окно → ЛП → ЛЖ → аорта ·
            <span class="dot pink"></span> лёгочные вены → ЛП.
            Цикл плода при ЧСС 140/мин: изоволюмическое сокращение ≈ 33 мс, изгнание ≈ 167 мс, изоволюмическое расслабление ≈ 43 мс (средние Mod-MPI), затем двухфазное наполнение с преобладанием систолы предсердий (E/A &lt; 1); ПЖ выбрасывает ≈ 1,4 объёма ЛЖ. Размах сокращения увеличен для наглядности, деление диастолы на E и A, пути и скорости потоков — схема; срез ниже неподвижен.</p>
        </div>
        <div class="h3-info small" data-h3-info><span class="muted">Нажмите на структуру или номер — появится название.</span></div>
        <figure class="h3-slice" data-h3-slicebox hidden>
          <canvas data-h3-slice></canvas>
          <figcaption class="small"><span data-h3-slicecap></span> Сечение модели плоскостью: верх — кпереди, левая сторона плода — справа, как в схемах срезов.</figcaption>
          <div class="h3-compare" data-h3-compare></div>
        </figure>
      </section>
      <p class="small muted">${esc(H.credit)}</p>
      <h2>Структуры</h2>
      <p class="small muted">Снимите отметку с группы, чтобы скрыть её на модели.</p>
      <ul class="h3-groups">${legend}</ul>
      <h2>${id === "normal" ? "Что увидеть на модели" : "Ключевые признаки на модели"}</h2><ul class="check">${H.keys.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h2>${H.status === "approved" ? "Принятые упрощения модели" : "Требует экспертной проверки"}</h2><ul class="err">${H.review.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      ${refsBlock(H.references)}
      ${c ? `<div class="pager"><a class="card" href="#/chd/${c.id}"><small>← Порок</small><b>${esc(c.name)}</b></a></div>` : ""}${foot()}`;
  }

  function mountHeart3d(H, plane) {
    const root = document.getElementById("h3"); if (!root) return;
    h3model = H;
    import("./heart3d.js").then(m => {
      if (document.getElementById("h3") !== root) return;
      h3 = m.mount(root, H);
      root.addEventListener("h3ready", () => plane && setH3Plane(plane), { once: true });
    }).catch(() => {
      const st = root.querySelector("[data-h3-status]");
      if (st) st.textContent = "Не удалось загрузить 3D-просмотрщик.";
    });
  }
  /* рядом с сечением: схема атласа этого среза и эхограммы, подобранные к схеме (и к карточке порока) */
  function h3Compare(pl) {
    const box = document.querySelector("[data-h3-compare]"); if (!box) return;
    const c = pl && h3model.compare && h3model.compare[pl.id], t = c && byId(ATLAS, c.atlas);
    if (!t) { box.innerHTML = ""; return; }
    const ids = [...(t.images || []), ...(h3model.chd && !c.norm ? IMAGES.filter(im => im.cards.includes("chd:" + h3model.chd)).map(im => im.id) : [])];
    const imgs = [...new Set(ids)].map(x => byId(IMAGES, x)).filter(Boolean);
    box.innerHTML = `<h3>Сравните со схемой${imgs.length ? " и эхограммами" : ""}</h3>
      <p class="small muted">${h3model.status === "approved" ? statusBadge("approved") + " Подбор схемы к модели проверен автором." : statusBadge("draft") + " Подбор схемы и снимков к модели не проверен автором."}${c.norm ? " Для этой модели показана схема <b>нормы</b> — для сравнения." : ""}</p>
      <a class="h3-scheme" href="#/atlas/${esc(t.id)}"><img src="${esc(t.svg)}" alt="${esc(t.title)}" loading="lazy"><span class="small"><b>${esc(t.title)}</b> · ${t.status === "approved" ? "проверено" : "черновик"} · открыть схему с легендой →</span></a>
      ${imgs.length ? thumbs(imgs) : ""}`;
  }
  function setH3Plane(id) {
    const pl = h3model && h3model.planes.find(x => x.id === id) || null;
    document.querySelectorAll("[data-h3plane]").forEach(b => b.classList.toggle("on", b.dataset.h3plane === (pl ? pl.id : "")));
    const rb = document.querySelector("[data-h3rangebox]"), r = document.querySelector("[data-h3range]"), cap = document.querySelector("[data-h3-slicecap]");
    if (rb) rb.hidden = !pl;
    if (pl && r) r.value = pl.y;
    if (cap) cap.textContent = pl ? `${pl.abbr} — ${pl.name}.` : "";
    h3Compare(pl);
    if (h3) h3.setPlane(pl ? pl.y : null, true);
  }

  function algosList() {
    const groups = VIEWS.map(v => ({ v, items: ALGOS.filter(a => a.view === v.id) })).filter(g => g.items.length);
    return `<h1>От находки к диагнозу</h1>
      <p class="subtitle">Выберите, что вы видите на экране. Алгоритм подскажет, что проверить дальше и какие пороки входят в дифференциальный ряд.</p>
      ${groups.map(g => `<h2>${esc(g.v.abbr)}</h2>${g.items.map(a => item(`#/algo/${a.id}`, esc(g.v.abbr), a.title, esc(a.finding), "a_" + a.id)).join("")}`).join("")}${foot()}`;
  }

  function algoPage(id) {
    const a = byId(ALGOS, id); if (!a) return notFound();
    const v = byId(VIEWS, a.view);
    return `<div class="crumb"><a href="#/algos">Находки</a> / <a href="#/view/${v.id}">${esc(v.abbr)}</a></div>
      <h1>${esc(a.title)}</h1><p class="subtitle">${esc(a.finding)}</p><div>${statusBadge(a.status)}</div>
      <h2>Что проверить</h2><ol class="steps">${a.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
      <h2>Дифференциальный ряд</h2>${ddxList(a.ddx)}
      ${a.note ? `<div class="note info">${esc(a.note)}</div>` : ""}
      <div class="note">Алгоритм сужает поиск, но не ставит диагноз. При любой находке — экспертная фетальная ЭхоКГ.</div>
      <div class="row" style="margin-top:18px">${doneBtn("a_" + id)}</div>${foot()}`;
  }

  let chdFilter = "all";
  function chdList() {
    const list = CHD.filter(c => chdFilter === "all" || c.cat === chdFilter);
    return `<h1>${chdFilter === "rhythm" ? "Нарушения ритма" : "Атлас пороков"}</h1>
      <div class="chips">${[["all", "Все"], ...Object.entries(CATS)].map(([k, t]) =>
        `<button class="chip ${chdFilter === k ? "on" : ""}" data-filter="${k}">${esc(t)}</button>`).join("")}</div>
      ${list.map(c => item(`#/chd/${c.id}`, abbrTile(c.abbr), c.name,
        `${esc(c.en)}<br><span class="badge" style="margin-top:6px">${esc(c.level)}</span>${c.normal4cv ? '<span class="badge view">4CV часто норма</span>' : ""}`,
        "c_" + c.id, "red")).join("")}
      ${list.length ? "" : '<p class="muted">Нет пороков в этой группе.</p>'}${foot()}`;
  }

  function chdPage(id) {
    const c = byId(CHD, id); if (!c) return notFound();
    const algos = ALGOS.filter(a => a.ddx.some(d => d.id === id));
    const sec = [["def", "Суть"], ...(IMAGES.some(im => im.cards.includes("chd:" + id)) ? [["img", "Эхограммы"]] : []), ["keys", "Критерии"], ["views", "Срезы"], ["ddx", "Дифдиагноз"], ["assoc", "Сочетания"], ["pit", "Ловушки"], ["prog", "Прогноз"],
      ...(ATLAS.some(t => t.chd === id) ? [["atlas", "Схемы"]] : []), ["refs", "Источники"]];
    const schemes = ATLAS.filter(t => t.chd === id);
    return `<div class="crumb"><a href="#/chd">Пороки</a> / ${esc(CATS[c.cat])}</div>
      <h1>${esc(c.name)}</h1>
      <p class="subtitle">${esc(c.en)}</p>
      <div><span class="badge">${esc(c.level)}</span>${statusBadge(c.status)}</div>
      <nav class="toc">${sec.map(([k, t]) => `<a href="javascript:void(0)" data-jump="${k}">${t}</a>`).join("")}</nav>
      ${c.normal4cv ? `<div class="note"><b>Четырёхкамерный срез часто нормальный.</b> Порок выявляется в выходных трактах и 3VV/3VT.</div>` : ""}
      ${H3S.filter(h => h.chd === id).map(h => item(`#/heart3d/${h.id}`, "3D", "3D-модель порока", `Объёмная модель из МРТ-атласа, плоскости 4CV и 3VT · ${h.status === "approved" ? "проверено" : "черновик"}`, "h3m_" + h.id, "red")).join("")}
      <h2 id="s-def">Суть</h2><p>${esc(c.def)}</p><p class="small muted">${esc(c.freq)}</p>
      ${imgBlock("chd:" + id)}
      <h2 id="s-keys">Ключевые критерии</h2><ul class="check">${c.keys.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      <h2 id="s-views">По срезам</h2><table class="vt">${Object.entries(c.views).map(([k, t]) => `<tr><td>${esc(k)}</td><td>${esc(t)}</td></tr>`).join("")}</table>
      <h2 id="s-ddx">Дифференциальная диагностика</h2>${ddxList(c.ddx)}
      <h2 id="s-assoc">Сочетания и генетика</h2><p>${esc(c.assoc)}</p>
      <h2 id="s-pit">Диагностические ловушки</h2><ul class="err">${c.pitfalls.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <h2 id="s-prog">Ведение и прогноз</h2><p>${esc(c.prognosis)}</p>
      <div class="note info"><b>Тактика:</b> ${esc(c.refer)}</div>
      ${schemes.length ? `<h2 id="s-atlas">Анатомические схемы</h2>${schemes.map(atlasItem).join("")}` : ""}
      ${vidBlock("chd:" + id)}
      ${refsBlock(c.references)}
      ${algos.length ? `<h2>Где встречается в алгоритмах</h2>${algos.map(a => item(`#/algo/${a.id}`, esc(byId(VIEWS, a.view).abbr), a.title, esc(a.finding), "a_" + a.id)).join("")}` : ""}
      <div class="row" style="margin-top:18px">${doneBtn("c_" + id)}</div>${foot()}`;
  }

  /* ---------- тест ---------- */
  /* Вопросы по эхограммам строятся автоматически из библиотеки снимков: берутся только снимки
     с проверенной автором привязкой ровно к одному срезу или одному пороку. Ответ — эта привязка,
     разбор — подпись автора снимка. Новых медицинских утверждений здесь нет. */
  const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) >>> 0; return h.toString(36); };
  const qKey = q => q.key || "q-" + hash(q.q);
  const IMG_GROUPS_CHD = ["Другие ВПС", "Аномалии дуги аорты и вен"];
  let imgBank = null;
  function imgQuestions() {
    if (imgBank) return imgBank;
    const pick = (pool, right, n) => shuffle(pool.filter(x => x !== right)).slice(0, n);
    const views = IMAGES.filter(im => im.status === "approved" && im.cards.length === 1 && im.cards[0].startsWith("view:")).map(im => {
      const v = byId(VIEWS, im.cards[0].slice(5)); if (!v) return null;
      const opts = shuffle([v, ...pick(VIEWS, v, 3)]);
      return { key: "i-" + im.id, img: im, q: "Какой стандартный срез на эхограмме?", opts: opts.map(x => `${x.abbr} — ${x.name}`), a: opts.indexOf(v),
        exp: im.captionRu || im.caption || im.label, href: `#/view/${v.id}`, hrefText: "Открыть срез" };
    });
    const pool = CHD.filter(c => c.cat !== "rhythm");
    const chds = IMAGES.filter(im => im.status === "approved" && IMG_GROUPS_CHD.includes(im.group) && im.cards.filter(c => c.startsWith("chd:")).length === 1).map(im => {
      const c = byId(CHD, im.cards.find(x => x.startsWith("chd:")).slice(4)); if (!c) return null;
      const same = pool.filter(x => x.cat === c.cat && x !== c), other = pool.filter(x => x.cat !== c.cat);
      const opts = shuffle([c, ...[...shuffle(same).slice(0, 2), ...shuffle(other)].slice(0, 3)]);
      return { key: "i-" + im.id, img: im, q: "Какой порок показан на снимке?", opts: opts.map(x => x.name), a: opts.indexOf(c),
        exp: im.captionRu || im.caption || im.label, link: c.id };
    });
    return imgBank = [...views, ...chds].filter(Boolean);
  }

  /* Интервальное повторение (система Лейтнера): верный ответ переводит вопрос в следующую «коробку»,
     ошибка возвращает в первую. Интервалы — 1, 3, 7, 14, 30 дней. Хранится в этом браузере (fc_srs). */
  const SRS_DAYS = [1, 1, 3, 7, 14, 30];
  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  function srsMark(q, right) {
    const s = store.get("srs", {}), k = qKey(q), cur = s[k] || { b: 0 };
    const b = right ? Math.min(cur.b + 1, 5) : 1;
    s[k] = { b, d: right ? addDays(SRS_DAYS[b]) : today() };
    store.set("srs", s);
    const st = store.get("stats", { n: 0, ok: 0 });
    store.set("stats", { n: (st.n || 0) + 1, ok: (st.ok || 0) + (right ? 1 : 0), last: new Date().toISOString() });
    sync.push();
  }
  const allQuestions = () => [...QUIZ, ...imgQuestions()];
  function dueQuestions() {
    const s = store.get("srs", {}), t = today();
    return allQuestions().filter(q => { const e = s[qKey(q)]; return e && e.d <= t; });
  }

  let quiz = null;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function startQuiz(n, mode = "text") {
    const src = mode === "img" ? imgQuestions() : mode === "review" ? dueQuestions() : QUIZ;
    quiz = { mode, items: shuffle(src).slice(0, n).map(q => ({ ...q, order: shuffle(q.opts.map((_, i) => i)) })),
      i: 0, score: 0, answered: false, choice: null, wrong: [] };
  }
  const qLink = q => q.href ? `<a href="${q.href}">${esc(q.hrefText)} →</a>` : q.link ? `<a href="#/chd/${q.link}">Открыть карточку порока →</a>` : "";
  const qImg = q => q.img ? `<figure class="imgfig quiz-img"><img src="${esc(q.img.file)}" alt="Эхограмма для вопроса" decoding="async"></figure>` : "";
  function quizPage() {
    if (!quiz) {
      const best = store.get("quizBest", null), due = dueQuestions().length, nImg = imgQuestions().length;
      const seen = Object.keys(store.get("srs", {})).length;
      return `<h1>Проверка знаний</h1>
        <p class="subtitle">Вопросы выбираются случайно, варианты перемешиваются. После каждого ответа — разбор.</p>
        ${best ? `<div class="card row between"><span class="muted">Лучший результат</span><b>${best.score} из ${best.total}</b></div>` : ""}
        <div class="row" style="margin-top:14px"><button class="btn" data-quiz="10">Начать: 10 вопросов</button><button class="btn ghost" data-quiz="${QUIZ.length}">Все ${QUIZ.length}</button></div>
        ${nImg ? `<h2>По эхограммам</h2>
        <p class="small muted">${nImg} вопросов «какой срез?» и «какой порок?» по снимкам библиотеки с проверенной автором привязкой. Разбор — подпись автора снимка и ссылка на карточку.</p>
        <div class="row"><button class="btn" data-quiz="10" data-mode="img">10 снимков</button><button class="btn ghost" data-quiz="${nImg}" data-mode="img">Все ${nImg}</button></div>` : ""}
        <h2>Интервальное повторение</h2>
        <p class="small muted">Ошибки возвращаются на следующий день, верные ответы — через 1, 3, 7, 14 и 30 дней. ${seen ? `Отвечено вопросов: ${seen}.` : "Начните любой тест — вопросы попадут в повторение."}</p>
        <div class="row"><button class="btn ${due ? "" : "ghost"}" data-quiz="20" data-mode="review" ${due ? "" : "disabled"}>${due ? `Повторить сегодня: ${due}` : "На сегодня повторять нечего"}</button></div>${foot()}`;
    }
    const total = quiz.items.length;
    if (quiz.i >= total) {
      const best = store.get("quizBest", null);
      const pct = quiz.score / total;
      if (quiz.mode === "text" && (!best || pct > best.score / best.total)) { store.set("quizBest", { score: quiz.score, total }); sync.push(); }
      const wrong = quiz.wrong.map(q => `<div class="card">${q.img ? `<img class="quiz-thumb" src="${esc(q.img.file)}" alt="" loading="lazy">` : ""}<b>${esc(q.q)}</b><br><span class="small">Верно: <b>${esc(q.opts[q.a])}</b></span><br>
        <span class="small muted">${esc(q.exp)}</span>${qLink(q) ? `<br><span class="small">${qLink(q)}</span>` : ""}</div>`).join("");
      const due = dueQuestions().length;
      return `<div class="card" style="text-align:center;padding:26px 18px">
          <div class="kicker muted">Результат</div><div class="score">${quiz.score} / ${total}</div>
          <div class="progress" style="max-width:280px;margin:14px auto"><i style="width:${Math.round(pct * 100)}%"></i></div>
          <p class="muted" style="margin:0">${pct >= .85 ? "Отличный уровень." : pct >= .6 ? "Хорошая база — повторите разобранные вопросы." : "Стоит вернуться к срезам и алгоритмам."}</p></div>
        ${wrong ? `<h2>Разбор ошибок</h2>${wrong}` : ""}
        <div class="row" style="margin-top:14px"><button class="btn" data-quiz="10" data-mode="${quiz.mode === "review" ? "text" : quiz.mode}">Ещё раз</button>${due ? `<button class="btn ghost" data-quiz="20" data-mode="review">Повторить ошибки: ${due}</button>` : ""}<button class="btn ghost" data-quizreset="1">К началу</button></div>${foot()}`;
    }
    const q = quiz.items[quiz.i];
    const letters = "АБВГДЕ";
    const opts = q.order.map((oi, k) => {
      let cls = "opt";
      if (quiz.answered) { if (oi === q.a) cls += " right"; else if (oi === quiz.choice) cls += " wrong"; }
      return `<button class="${cls}" data-ans="${oi}" ${quiz.answered ? "disabled" : ""}><span class="ol">${letters[k]}</span><span>${esc(q.opts[oi])}</span></button>`;
    }).join("");
    return `<div class="row between"><span class="small muted">Вопрос ${quiz.i + 1} из ${total}</span><span class="badge ok">Верно: ${quiz.score}</span></div>
      <div class="progress"><i style="width:${Math.round(quiz.i / total * 100)}%"></i></div>
      <h2 style="margin-top:4px">${esc(q.q)}</h2>${qImg(q)}${opts}
      ${quiz.answered ? `<div class="note ${quiz.choice === q.a ? "info" : ""}">${quiz.choice === q.a ? "<b>Верно.</b> " : "<b>Неверно.</b> "}${esc(q.exp)}
        ${q.img ? `<br><a class="small" href="#/img/${q.img.id}">Снимок, источник и лицензия →</a>` : ""}
        ${qLink(q) ? `<br>${qLink(q)}` : ""}</div>
        <button class="btn" data-next="1">${quiz.i + 1 < total ? "Дальше →" : "Результат"}</button>` : ""}`;
  }

  /* ---------- поиск ---------- */
  let searchIndex = null;
  function searchPage(q) {
    if (!q.trim()) return `<h1>Поиск</h1><p class="muted">Введите запрос: название, сокращение (ТФ, TOF, 3VT), синоним или признак.</p>`;
    searchIndex = searchIndex || FC.search.buildIndex(FC);
    const res = FC.search.query(searchIndex, q);
    const hl = sn => {
      let out = "", pos = 0;
      sn.ranges.forEach(([s, e]) => { out += esc(sn.text.slice(pos, s)) + "<mark>" + esc(sn.text.slice(s, e)) + "</mark>"; pos = e; });
      return (sn.pre ? "…" : "") + out + esc(sn.text.slice(pos)) + (sn.post ? "…" : "");
    };
    const kind = { view: ["срез", ""], algo: ["находка", ""], chd: ["порок", "red"], atlas: ["атлас", ""] };
    const rows = res.map(r => {
      const tile = r.type === "chd" ? abbrTile(byId(CHD, r.id).abbr) : r.type === "view" ? esc(byId(VIEWS, r.id).abbr)
        : r.type === "atlas" ? abbrTile(byId(ATLAS, r.id).abbr) : I.algos;
      const sub = r.snippet ? `<span class="badge view">${esc(r.snippet.label)}</span> ${hl(r.snippet)}` : kind[r.type][0];
      return item(r.href, tile, r.title, sub, ({ view: "v_", algo: "a_", chd: "c_", atlas: "t_" })[r.type] + r.id, kind[r.type][1]);
    });
    return `<h1>Поиск</h1><p class="subtitle">«${esc(q)}» — найдено: ${res.length}</p>${rows.length ? rows.join("") : '<p class="muted">Ничего не найдено. Попробуйте сокращение (ТФ, TOF, 3VT), английское название или признак («верхом», «коронарный синус»).</p>'}`;
  }

  const swCtx = () => ({ esc, statusBadge, foot, byId, VIEWS });
  const toolCtx = () => ({ esc, statusBadge, foot, VIEWS, REFS, rerender: render });
  const notFound = () => `<h1>Страница не найдена</h1><p><a href="#/">На главную</a></p>`;

  /* ---------- роутер ---------- */
  function render() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, qs] = h.split("?");
    const [p, id] = path.split("/");
    let html, nav = p || "home";
    switch (p) {
      case "": case undefined: html = home(); break;
      case "views": html = viewsList(); break;
      case "view": html = viewPage(id); nav = "views"; break;
      case "algos": html = algosList(); break;
      case "algo": html = algoPage(id); nav = "algos"; break;
      case "chd": if (!id && qs) { const cat = new URLSearchParams(qs).get("cat"); if (cat && (cat === "all" || CATS[cat])) chdFilter = cat; } html = id ? chdPage(id) : chdList(); break;
      case "atlas": html = id ? atlasPage(id) : atlasList(); nav = id && (byId(ATLAS, id)?.chd || byId(ATLAS, id)?.lesion) ? "chd" : "views"; break;
      case "heart3d": html = id ? heart3dPage(id) : heart3dList(); nav = id && id !== "normal" ? "chd" : "views"; break;
      case "sweep": html = FC.sweep ? FC.sweep.html(swCtx()) : notFound(); nav = "views"; break;
      case "images": html = imagesList(); nav = ""; break;
      case "videos": html = videosPage(); nav = ""; break;
      case "about": html = aboutPage(); nav = ""; break;
      case "img": html = imagePage(id); nav = ""; break;
      case "quiz": html = quizPage(); break;
      case "tools": location.replace("#/protocol"); return;
      case "protocol": html = FC.tools ? FC.tools.protocol(toolCtx()) : notFound(); nav = "views"; break;
      case "search": html = searchPage(decodeURIComponent((qs || "").replace(/^q=/, ""))); nav = ""; break;
      default: html = notFound();
    }
    if (h3 && !(p === "heart3d" && id)) { h3.dispose(); h3 = null; }
    FC.sweep && FC.sweep.dispose();
    $app.innerHTML = html;
    $app.style.animation = "none"; void $app.offsetWidth; $app.style.animation = "";
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.nav === nav));
    if (p === "atlas" && id) mountAtlas();
    if (p === "sweep" && FC.sweep) FC.sweep.mount(swCtx());
    if (p === "protocol" && FC.tools) FC.tools.mount(toolCtx());
    if (p === "heart3d" && id && byId(H3S, id)) mountHeart3d(byId(H3S, id), new URLSearchParams(qs || "").get("plane"));
  }

  $app.addEventListener("change", e => {
    const k = e.target.dataset && e.target.dataset.imgf; if (!k) return;
    imgF[k] = e.target.value; render();
    const el = document.querySelector(`[data-imgf="${k}"]`); if (el) el.focus();
  });
  $app.addEventListener("click", e => {
    const sw = e.target.closest("a[data-h3model]");
    if (sw) {
      const on = document.querySelector("[data-h3plane].on"), pl = on && on.dataset.h3plane;
      if (pl && byId(H3S, sw.dataset.h3model).planes.some(x => x.id === pl)) { e.preventDefault(); location.hash = `#/heart3d/${sw.dataset.h3model}?plane=${pl}`; }
      return;
    }
    const t = e.target.closest("button, a[data-jump]");
    if (!t) return;
    if (t.dataset.h3pick) { h3 && h3.select(t.dataset.h3pick); }
    else if (t.dataset.h3plane !== undefined) setH3Plane(t.dataset.h3plane);
    else if (t.dataset.h3view) { h3 && h3.view(t.dataset.h3view); }
    else if (t.dataset.h3anim !== undefined) {
      const on = t.getAttribute("aria-pressed") !== "true";
      if (!h3) return;
      t.disabled = true;
      h3.setAnimation(on).then(ok => {
        t.disabled = false; if (!ok) return;
        t.setAttribute("aria-pressed", on); t.textContent = on ? "■ Остановить" : "▶ Сердцебиение и кровоток";
        document.querySelectorAll("[data-h3tempo], [data-h3animnote]").forEach(x => x.hidden = !on);
      });
    }
    else if (t.dataset.h3tempo) {
      const real = t.dataset.h3tempo === "slow";
      t.dataset.h3tempo = real ? "real" : "slow"; t.textContent = real ? "Темп: реальный (140/мин)" : "Темп: замедленно ×4";
      h3 && h3.setAnimation(true, real ? "real" : "slow");
    }
    else if (t.dataset.h3labels) {
      const on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", on);
      if (h3) { h3.setLabels(on); h3.drawSlice(); }
    }
    else if (t.dataset.done) { toggleDone(t.dataset.done); render(); }
    else if (t.dataset.hl) highlight(t.dataset.hl);
    else if (t.dataset.labels) {
      const fig = document.getElementById("atlasFig"), off = fig.classList.toggle("nolabels");
      t.textContent = off ? "Показать номера" : "Скрыть номера"; t.setAttribute("aria-pressed", off);
    }
    else if (t.dataset.zoom) {
      const fig = document.getElementById("atlasFig"), on = fig.classList.toggle("zoom");
      t.textContent = on ? "Целиком" : "Увеличить"; t.setAttribute("aria-pressed", on);
    }
    else if (t.dataset.imgreset) { imgF = { v: "", c: "" }; render(); window.scrollTo(0, 0); }
    else if (t.dataset.filter) { chdFilter = t.dataset.filter; render(); }
    else if (t.dataset.jump) {
      const el = document.getElementById("s-" + t.dataset.jump);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 120, behavior: "smooth" });
    }
    else if (t.dataset.quiz) { startQuiz(+t.dataset.quiz, t.dataset.mode || "text"); render(); window.scrollTo(0, 0); }
    else if (t.dataset.quizreset) { quiz = null; render(); }
    else if (t.dataset.ans !== undefined) {
      const q = quiz.items[quiz.i]; quiz.answered = true; quiz.choice = +t.dataset.ans;
      if (quiz.choice === q.a) quiz.score++; else quiz.wrong.push(q);
      srsMark(q, quiz.choice === q.a);
      render();
    }
    else if (t.dataset.export) exportProgress();
    else if (t.dataset.import) document.getElementById("importFile").click();
    else if (t.dataset.next) { quiz.i++; quiz.answered = false; quiz.choice = null; render(); window.scrollTo(0, 0); }
  });

  function highlight(key) {
    const svg = document.querySelector("#atlasSvg svg");
    const btn = document.querySelector(`[data-hl="${key}"]`);
    const on = btn.getAttribute("aria-pressed") !== "true";
    document.querySelectorAll("[data-hl]").forEach(b => b.setAttribute("aria-pressed", "false"));
    if (svg) {
      svg.querySelectorAll(".hl").forEach(n => n.classList.remove("hl"));
      svg.classList.toggle("focus", on);
      if (on) svg.querySelectorAll(`[data-s="${key}"]`).forEach(n => n.classList.add("hl"));
    }
    if (on) {
      btn.setAttribute("aria-pressed", "true");
      // на узком экране схема шире рамки — прокручиваем к подсвеченной структуре
      const box = document.getElementById("atlasSvg"), el = svg && svg.querySelector(`#heart [data-s="${key}"]`);
      if (box && el && box.scrollWidth > box.clientWidth) {
        const b = box.getBoundingClientRect(), e = el.getBoundingClientRect();
        box.scrollTo({ left: box.scrollLeft + (e.left + e.width / 2) - (b.left + b.width / 2), behavior: "smooth" });
      }
      const fig = document.getElementById("atlasFig"), r = fig.getBoundingClientRect();
      if (r.top < 60 || r.top > innerHeight * .5) window.scrollTo({ top: r.top + scrollY - 80, behavior: "smooth" });
    }
  }

  function exportProgress() {
    const data = FC.progress.build({ studied: studied(), quizBest: store.get("quizBest", null), srs: store.get("srs", {}) });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `fetalcardio-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("Прогресс сохранён в файл");
  }

  $app.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.h3range !== undefined && h3) {
      document.querySelectorAll("[data-h3plane]").forEach(b => b.classList.remove("on"));
      const cap = document.querySelector("[data-h3-slicecap]"); if (cap) cap.textContent = `Уровень ${(+t.value).toFixed(1)} мм.`;
      h3Compare(null);
      h3.setPlane(+t.value, false);
    }
    if (t.dataset.h3group && h3) h3.setGroup(t.dataset.h3group, t.checked);
  });

  $app.addEventListener("change", async e => {
    if (e.target.id !== "importFile" || !e.target.files[0]) return;
    const file = e.target.files[0]; e.target.value = "";
    if (file.size > 1e6) return alert("Файл слишком большой для файла прогресса.");
    const res = FC.progress.parse(await file.text(), FC);
    if (!res.ok) return alert("Импорт невозможен. " + res.error);
    const cur = Object.keys(studied()).length, next = Object.keys(res.data.studied).length;
    const best = store.get("quizBest", null), nb = res.data.quizBest;
    const msg = [
      "Текущий прогресс будет заменён данными из файла.",
      `Изучено: ${cur} → ${next}`,
      `Лучший тест: ${best ? best.score + "/" + best.total : "—"} → ${nb ? nb.score + "/" + nb.total : "—"}`,
      res.skipped.length ? `Пропущено неизвестных записей: ${res.skipped.length}` : "",
      "", "Продолжить?"
    ].filter(x => x !== null).join("\n");
    if (!confirm(msg)) return;
    store.set("studied", res.data.studied);
    nb ? store.set("quizBest", nb) : (() => { try { localStorage.removeItem("fc_quizBest"); } catch {} })();
    if (res.data.srs) store.set("srs", res.data.srs);
    sync.push();
    render(); toast("Прогресс импортирован");
  });

  document.getElementById("searchForm").addEventListener("submit", e => {
    e.preventDefault();
    const q = document.getElementById("searchInput").value;
    location.hash = "#/search?q=" + encodeURIComponent(q);
    document.getElementById("searchInput").blur();
  });

  /* ---------- синхронизация прогресса с аккаунтом ----------
     При входе: данные сервера объединяются с данными браузера (изученное — объединение, лучший тест — лучший,
     повторение — запись с более поздней датой). Затем каждое изменение отправляется на сервер (с задержкой). */
  const sync = {
    on: false, timer: null,
    state() { return { studied: studied(), quizBest: store.get("quizBest", null), srs: store.get("srs", {}), stats: store.get("stats", { n: 0, ok: 0 }) }; },
    row() { const st = this.state(), d = FC.progress.build(st).data; return { studied: d.studied, quiz_best: d.quizBest, srs: d.srs, stats: st.stats }; },
    push() {
      if (!this.on) return;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => acc.saveProgress(this.row()).catch(() => { this.dirty = true; }), 1500);
    },
    async pull() {
      if (!acc || !acc.loadProgress || !acc.profile) return;
      let row;
      try { row = await acc.loadProgress(); } catch { return; }
      if (!row) return;
      this.on = true;
      const srv = FC.progress.parse({ app: FC.progress.APP, format: FC.progress.FORMAT, data: { studied: row.studied || [], quizBest: row.quiz_best || null, srs: row.srs || {} } }, FC);
      if (!srv.ok) return;
      const loc = this.state(), before = JSON.stringify(loc);
      const studiedM = Object.assign({}, srv.data.studied, loc.studied);
      const pct = b => b ? b.score / b.total : -1;
      const best = pct(srv.data.quizBest) > pct(loc.quizBest) ? srv.data.quizBest : loc.quizBest;
      const srs = Object.assign({}, loc.srs);
      Object.entries(srv.data.srs || {}).forEach(([k, v]) => { if (!srs[k] || v.d > srs[k].d) srs[k] = v; });
      const rs = row.stats || {}, stats = (rs.n || 0) > (loc.stats.n || 0) ? { n: rs.n | 0, ok: rs.ok | 0, last: rs.last } : loc.stats;
      store.set("studied", studiedM); if (best) store.set("quizBest", best); store.set("srs", srs); store.set("stats", stats);
      if (JSON.stringify(this.state()) !== before) render();
      if (JSON.stringify(this.row()) !== JSON.stringify({ studied: row.studied, quiz_best: row.quiz_best, srs: row.srs, stats: row.stats })) this.push();
    }
  };
  addEventListener("online", () => { if (sync.dirty) { sync.dirty = false; sync.push(); } });

  /* Доступ: без входа приложение закрыто (account.js). Пока сервер не настроен — открыто. */
  const acc = FC.account;
  (acc ? acc.gate() : Promise.resolve(true)).then(ok => {
    if (!ok) return;
    window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
    render();
    if (acc && acc.ready) acc.ready.then(() => sync.pull());
  });
})();
