/* FetalCardio — модуль данных. Подключается до app.js. */
var FC = globalThis.FC = globalThis.FC || {};
FC.META = {
  "title": "FetalCardio",
  "subtitle": "Фетальная эхокардиография: от находки к диагнозу",
  "author": "Жумагулов Н.М., врач ультразвуковой диагностики",
  "version": "0.1 (MVP)",
  "updated": "ноябрь 2026"
};

FC.CATS = {
  "septal": "Перегородки и AV-соединения",
  "conotruncal": "Конотрункальные пороки",
  "left": "Левые отделы и дуга",
  "right": "Правые отделы",
  "venous": "Венозный возврат",
  "situs": "Situs и изомеризм",
  "other": "Опухоли сердца",
  "rhythm": "Нарушения ритма"
};
