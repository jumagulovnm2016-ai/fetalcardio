/* FetalCardio — кинопетли автора (свои эхограммы с аппарата, без данных пациента).
   Добавить клип: файл в vid/ (MP4 H.264, без звука, 3–10 с, до 4 МБ, латиница в имени) →
   запись ниже → npm test. Новый клип — status: "draft" до проверки автором.
   cards — к каким карточкам привязан: "view:<id>" или "chd:<id>".
   Пример записи:
   { "id": "own-4cv-01", "file": "vid/own-4cv-01.mp4", "label": "4CV, 21 нед.", "caption": "Нормальный четырёхкамерный срез, апикальная инсонация.",
     "cards": ["view:4cv"], "status": "draft", "author": "Жумагулов Н.М.", "device": "Mindray Resona I9", "recorded": "2026-12" } */
var FC = globalThis.FC = globalThis.FC || {};
FC.VIDEOS = [];
