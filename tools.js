/* FetalCardio — протокол скрининга сердца (#/protocol): чек-лист шести срезов и шаблон заключения.
   Калькуляторы убраны по решению автора 03.12.2026. Подключается до app.js. */
(() => {
  const FC = globalThis.FC = globalThis.FC || {};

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

  FC.tools = { protocol: protoHtml, mount, protoText: ctx => protoText(ctx), _setProto: p => { proto = p; } };
  if (typeof module !== "undefined" && module.exports) module.exports = FC.tools;
})();
