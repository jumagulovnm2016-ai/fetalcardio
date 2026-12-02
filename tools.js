/* FetalCardio — инструменты у аппарата: калькуляторы (#/tools) и протокол скрининга сердца (#/protocol).
   Формулы и пороги — только из указанных источников (data/references.js); где источник даёт порог
   для узкой выборки, это сказано рядом с полем. Черновик до проверки автором.
   Подключается до app.js. */
(() => {
  const FC = globalThis.FC = globalThis.FC || {};
  const num = v => { const x = parseFloat(String(v).replace(",", ".")); return Number.isFinite(x) ? x : null; };
  const f1 = x => x.toFixed(1).replace(".", ","), f2 = x => x.toFixed(2).replace(".", ",");

  /* Tongprasert F, et al. Prenat Diagn 2011;31:439–45 (STIC, 14–40 нед., 606 объёмов) — уравнения из резюме статьи. */
  const TONG = {
    av: { ga: [-2.4838, 0.2702, 0.1482, 0.0156], bpd: [-1.5952, 0.0989, 0.1672, 0.00572], name: "Аортальный клапан" },
    pv: { ga: [-2.5924, 0.2935, 0.2317, 0.01524], bpd: [-1.6830, 0.1083, 0.1971, 0.0059], name: "Клапан лёгочной артерии" }
  };
  function zTong(kind, by, x, d) {
    const [a, b, c, e] = TONG[kind][by], mean = a + b * x, sd = c + e * x;
    return { mean, sd, z: (d - mean) / sd };
  }

  const CALCS = [
    { id: "z", title: "Z-оценка диаметра АК и клапана ЛА", refs: ["tongprasert-2011-z"],
      note: "Уравнения Tongprasert 2011: 14–40 недель, измерения по STIC (мультипланарная реконструкция), одна популяция. При измерении в 2D и в другой популяции Z-оценка ориентировочная.",
      fields: [["by", "Расчёт по", "select", [["ga", "сроку беременности (нед.)"], ["bpd", "БПР (мм)"]]], ["x", "Срок (нед.) или БПР (мм)", "num"], ["av", "Диаметр АК, мм", "num"], ["pv", "Диаметр клапана ЛА, мм", "num"]],
      run(v) {
        const x = num(v.x); if (x === null) return "";
        if (v.by === "ga" && (x < 14 || x > 40)) return "Уравнения получены для 14–40 недель.";
        const out = [];
        ["av", "pv"].forEach(k => {
          const d = num(v[k]); if (d === null) return;
          const r = zTong(k, v.by, x, d);
          out.push(`<b>${TONG[k].name}:</b> Z = ${f2(r.z)} (ожидаемо ${f1(r.mean)} мм, 95% диапазон ${f1(r.mean - 1.96 * r.sd)}–${f1(r.mean + 1.96 * r.sd)} мм)`);
        });
        const av = num(v.av), pv = num(v.pv);
        if (av !== null && pv !== null) out.push(`Отношение ЛА/АК = ${f2(pv / av)}.`);
        return out.join("<br>");
      } },
    { id: "rate", title: "ЧСС и механический PR", refs: ["veduta-2021-arrhythmia", "friedman-2008-pride"],
      note: "Механический PR — от начала волны A митрального притока до начала выброса в аорту (широкий контрольный объём на МК и АК в пятикамерном срезе).",
      fields: [["hr", "ЧСС желудочков, уд/мин", "num"], ["pr", "Механический PR, мс", "num"]],
      run(v) {
        const hr = num(v.hr), pr = num(v.pr), out = [];
        if (hr !== null) out.push(hr > 180 ? "ЧСС > 180/мин — тахикардия: определите механизм (М-режим, VA/AV)."
          : hr < 60 ? "Устойчивая ЧСС < 60/мин обычно означает полную AV-блокаду."
          : hr < 90 ? "ЧСС 60–90/мин: блокированная бигеминия или AV-блокада II степени — оцените предсердный ритм."
          : hr < 110 ? "ЧСС < 110/мин — брадикардия (если устойчивая): оцените AV-проведение."
          : hr <= 160 ? "ЧСС в диапазоне 110–160/мин." : "ЧСС 161–180/мин — выше обычного диапазона; повторите измерение в покое плода.");
        if (pr !== null) out.push(pr > 150 ? "PR > 150 мс — удлинён (порог исследования PRIDE): AV-блокада I степени."
          : pr > 140 ? "PR 141–150 мс — выше верхней границы 140 мс; в поздние сроки допустимо до 150 мс."
          : "PR ≤ 140 мс — в пределах нормы (норма около 120 мс).");
        return out.join("<br>");
      } },
    { id: "coa", title: "Индексы при подозрении на коарктацию", refs: ["beattie-2016-coa", "tavares-2026-csai", "fricke-2020-coa"],
      note: "Пороги перенесены из карточки «Коарктация аорты», проверенной автором. Комбинированный индекс получен в III триместре (в среднем 34 недели) в одном центре — на скрининг в 20 недель его не переносить.",
      fields: [["arch", "Диаметр дуги у левой подключичной артерии, мм", "num"], ["dist", "Расстояние левая сонная — левая подключичная, мм", "num"],
        ["isth", "Перешеек в 3VT, мм", "num"], ["duct", "Проток в 3VT, мм", "num"], ["mv", "МК (4CV), мм", "num"], ["tv", "ТК (4CV), мм", "num"]],
      run(v) {
        const out = [], a = num(v.arch), d = num(v.dist), i = num(v.isth), du = num(v.duct), m = num(v.mv), t = num(v.tv);
        if (a !== null && d) { const k = a / d; out.push(`Каротидно-подключичный индекс = ${f2(k)} — ${k < 0.78 ? "< 0,78, в пользу КоА" : "≥ 0,78"}. При общем стволе брахиоцефальных артерий индекс в норме ниже.`); }
        if (i !== null && du && m !== null && t) { const k = (i / du) * (m / t); out.push(`(Перешеек/проток) × (МК/ТК) = ${f2(k)} — ${k < 0.37 ? "< 0,37, в пользу КоА" : "≥ 0,37"}.`); }
        return out.join("<br>");
      } },
    { id: "tapvr", title: "Пространство позади ЛП (ТАДЛВ)", refs: ["anuwutnavin-2023-tapvc"],
      note: "Порог перенесён из карточки «ТАДЛВ», проверенной автором.",
      fields: [["gap", "Расстояние ЛП — нисходящая аорта, мм", "num"], ["dao", "Диаметр нисходящей аорты, мм", "num"]],
      run(v) { const g = num(v.gap), a = num(v.dao); if (g === null || !a) return ""; const k = g / a; return `Индекс = ${f2(k)} — ${k >= 1 ? "≥ 1, подозрение на ТАДЛВ: ищите венозный коллектор" : "< 1"}.`; } },
    { id: "pv", title: "Поток в лёгочных венах при СГЛОС", refs: ["aha-2014-fetal", "ase-2023-fetal-echo"],
      note: "Порог перенесён из карточки «СГЛОС», проверенной автором.",
      fields: [["fwd", "VTI прямой волны, см", "num"], ["rev", "VTI обратной волны, см", "num"]],
      run(v) { const f = num(v.fwd), r = num(v.rev); if (f === null || !r) return ""; const k = f / r; return `Отношение = ${f2(k)} — ${k < 3 ? "< 3: признак рестрикции межпредсердного сообщения, может понадобиться экстренное вскрытие МПП после рождения" : "≥ 3"}.`; } },
    { id: "mpi", title: "Mod-MPI левого желудочка", refs: ["hernandez-andrade-2007-modmpi", "peixoto-2021-modmpi"],
      note: "Mod-MPI = (ВИС + ВИР) / ВИ. Сравнивайте с референсными значениями для срока в указанных источниках — здесь только расчёт.",
      fields: [["ict", "Время изоволюмического сокращения, мс", "num"], ["irt", "Время изоволюмического расслабления, мс", "num"], ["et", "Время изгнания, мс", "num"]],
      run(v) { const a = num(v.ict), b = num(v.irt), e = num(v.et); if (a === null || b === null || !e) return ""; return `Mod-MPI = ${f2((a + b) / e)}.`; } }
  ];

  function fieldHtml(c, [k, label, type, opts]) {
    const id = `t-${c.id}-${k}`;
    return type === "select"
      ? `<label class="tl" for="${id}">${label}<select id="${id}" data-tc="${c.id}" data-tk="${k}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`
      : `<label class="tl" for="${id}">${label}<input id="${id}" inputmode="decimal" autocomplete="off" data-tc="${c.id}" data-tk="${k}"></label>`;
  }
  const refLine = (ctx, ids) => ids.map(id => ctx.REFS[id]).filter(Boolean)
    .map(s => `<a href="${ctx.esc(s.url)}" target="_blank" rel="noopener">${ctx.esc((s.organization || s.authors).split(",")[0])} ${s.year}</a>`).join(", ");

  function toolsHtml(ctx) {
    const { esc, statusBadge, foot } = ctx;
    return `<h1>Калькуляторы</h1>
      <p class="subtitle">Расчёты у аппарата: Z-оценки, индексы и пороги из опубликованных работ. Источник — под каждым калькулятором.</p>
      <div>${statusBadge("draft")} <span class="badge review">DRAFT · REQUIRE EXPERT REVIEW</span></div>
      <a class="card feature" href="#/protocol"><span class="tile">✓</span><span><h3>Протокол скрининга сердца</h3><span class="small muted">Чек-лист шести срезов и шаблон заключения для копирования.</span></span></a>
      ${CALCS.map(c => `<section class="card tcalc" id="tc-${c.id}"><h2 style="margin-top:0">${esc(c.title)}</h2>
        <div class="tgrid">${c.fields.map(f => fieldHtml(c, f)).join("")}</div>
        <div class="note info tout" data-tout="${c.id}" hidden></div>
        <p class="small muted">${esc(c.note)} Источник: ${refLine(ctx, c.refs)}.</p></section>`).join("")}
      <div class="note">Калькулятор не ставит диагноз. Пороги получены на конкретных выборках; при любой находке — экспертная фетальная ЭхоКГ.</div>${foot()}`;
  }

  /* ---------- протокол ---------- */
  const ST = [["ok", "норма"], ["ab", "отклонение"], ["no", "не получен"]];
  let proto = {}, paintRef = () => {};
  function protoHtml(ctx) {
    const { esc, statusBadge, foot, VIEWS } = ctx;
    return `<h1>Протокол скрининга сердца</h1>
      <p class="subtitle">Отметьте каждый срез. Пункты «что оценить» — из проверенных автором карточек срезов. Внизу — текст заключения для копирования в протокол.</p>
      <div>${statusBadge("approved")} <span class="small muted">Шаблон заключения проверен автором (Жумагулов Н.М., 02.12.2026).</span></div>
      <section class="card"><div class="tgrid">
        <label class="tl">Срок, нед.<input data-pf="ga" inputmode="decimal"></label>
        <label class="tl">ЧСС, уд/мин<input data-pf="hr" inputmode="numeric"></label>
        <label class="tl">Ритм<select data-pf="rhythm"><option value="регулярный">регулярный</option><option value="нерегулярный">нерегулярный</option></select></label>
        <label class="tl">Визуализация<select data-pf="vis"><option value="удовлетворительная">удовлетворительная</option><option value="затруднена">затруднена</option></select></label>
      </div></section>
      ${VIEWS.map(v => `<section class="card pview" data-pv="${v.id}">
        <div class="row between"><h3 style="margin:0">${esc(v.abbr)} <span class="small muted">· ${esc(v.name)}</span></h3></div>
        <div class="chips" role="radiogroup" aria-label="${esc(v.abbr)}">${ST.map(([k, t]) => `<button type="button" class="chip" data-ps="${v.id}:${k}" aria-pressed="false">${t}</button>`).join("")}</div>
        <details><summary class="small">Что оценить (${v.check.length})</summary><ul class="check small">${v.check.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>
        <input class="pnote" data-pn="${v.id}" placeholder="Находка / комментарий" hidden>
      </section>`).join("")}
      <h2>Заключение</h2>
      <textarea id="protoOut" class="pout" rows="12" readonly></textarea>
      <div class="row"><button class="btn" type="button" data-pcopy="1">Скопировать</button><button class="btn ghost" type="button" data-preset="1">Очистить</button></div>
      <div class="note">Нормальные скрининговые срезы не исключают все ВПС. При любом отклонении — экспертная фетальная ЭхоКГ.</div>${foot()}`;
  }
  function protoText(ctx) {
    const P = proto, L = [], ab = [], miss = [];
    L.push("Эхокардиография плода: скрининговые срезы сердца (Situs, 4CV, LVOT, RVOT, 3VV, 3VT).");
    if (P.ga) L.push(`Срок беременности: ${P.ga} нед.`);
    L.push(`Сердечная деятельность: ЧСС ${P.hr ? P.hr + " уд/мин" : "— уд/мин"}, ритм ${P.rhythm || "регулярный"}. Визуализация ${P.vis || "удовлетворительная"}.`);
    ctx.VIEWS.forEach(v => {
      const s = (P.views || {})[v.id], note = ((P.notes || {})[v.id] || "").trim();
      if (s === "ab") { ab.push(`${v.abbr}: ${note || "отклонение"}`); L.push(`${v.abbr}: ${note || "отклонение от нормы"}.`); }
      else if (s === "no") { miss.push(v.abbr); L.push(`${v.abbr}: не получен${note ? " (" + note + ")" : ""}.`); }
      else if (s === "ok") L.push(`${v.abbr}: без особенностей.`);
      else L.push(`${v.abbr}: не оценён.`);
    });
    L.push("");
    L.push("Заключение: " + (ab.length ? `выявлены изменения — ${ab.join("; ")}. Рекомендована экспертная эхокардиография плода.`
      : miss.length ? `срезы ${miss.join(", ")} не получены; рекомендовано повторное исследование.`
      : ctx.VIEWS.every(v => (P.views || {})[v.id] === "ok") ? "скрининговые срезы сердца плода соответствуют норме. Скрининговое исследование не исключает все ВПС." : "оценка не завершена."));
    return L.join("\n");
  }

  function mount(ctx) {
    const app = document.getElementById("app");
    app.querySelectorAll("[data-tc]").forEach(el => el.addEventListener("input", () => calc(el.dataset.tc)));
    app.querySelectorAll("select[data-tc]").forEach(el => el.addEventListener("change", () => calc(el.dataset.tc)));
    function calc(id) {
      const c = CALCS.find(x => x.id === id), v = {};
      app.querySelectorAll(`[data-tc="${id}"]`).forEach(el => v[el.dataset.tk] = el.value);
      const out = app.querySelector(`[data-tout="${id}"]`), html = c.run(v);
      out.hidden = !html; out.innerHTML = html;
    }
    const pout = document.getElementById("protoOut");
    if (pout) {
      const upd = () => { pout.value = protoText(ctx); };
      app.querySelectorAll("[data-pf]").forEach(el => { el.value = proto[el.dataset.pf] || el.value; el.addEventListener("input", () => { proto[el.dataset.pf] = el.value.trim(); upd(); }); el.addEventListener("change", () => { proto[el.dataset.pf] = el.value.trim(); upd(); }); });
      app.querySelectorAll("[data-pn]").forEach(el => { el.value = (proto.notes || {})[el.dataset.pn] || ""; el.addEventListener("input", () => { (proto.notes = proto.notes || {})[el.dataset.pn] = el.value; upd(); }); });
      const paint = () => {
        app.querySelectorAll("[data-ps]").forEach(b => {
          const [vid, k] = b.dataset.ps.split(":"), on = (proto.views || {})[vid] === k;
          b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
        });
        app.querySelectorAll("[data-pn]").forEach(el => { const s = (proto.views || {})[el.dataset.pn]; el.hidden = s !== "ab" && s !== "no"; });
      };
      paintRef = () => { paint(); upd(); };
      if (app.dataset.protoBound) { paint(); upd(); return; }
      app.dataset.protoBound = "1";
      app.addEventListener("click", e => {
        const pout = document.getElementById("protoOut"); if (!pout) return;
        const b = e.target.closest("[data-ps], [data-pcopy], [data-preset]"); if (!b) return;
        if (b.dataset.ps) { const [vid, k] = b.dataset.ps.split(":"); (proto.views = proto.views || {})[vid] = k; paintRef(); }
        else if (b.dataset.pcopy) { pout.select(); (navigator.clipboard ? navigator.clipboard.writeText(pout.value) : Promise.reject()).catch(() => document.execCommand("copy")); b.textContent = "Скопировано"; setTimeout(() => b.textContent = "Скопировать", 1200); }
        else if (b.dataset.preset) { proto = {}; ctx.rerender(); }
      });
      paint(); upd();
    }
  }

  FC.tools = { html: toolsHtml, protocol: protoHtml, mount, zTong, protoText: ctx => protoText(ctx), _setProto: p => { proto = p; } };
  if (typeof module !== "undefined" && module.exports) module.exports = FC.tools;
})();
