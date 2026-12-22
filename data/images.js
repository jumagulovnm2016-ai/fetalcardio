/* FetalCardio — библиотека эхограмм и рисунков из открытых источников.
   caption — оригинальная подпись автора (без изменений); captionRu — перевод на русский (проверен автором 12.11.2026).
   source — откуда взято изображение и на каких условиях (лицензия). Это атрибуция картинки,
   а НЕ подтверждение медицинских утверждений карточки: такие источники — в data/references.js.
   title — короткое название для миниатюр, составлено по captionRu; titleStatus: "draft" до проверки автором.
   cards — к каким карточкам привязан снимок (chd:<id>, view:<id>).
   status: "draft" до проверки; "approved" требует reviewedBy и reviewedAt.
   12.11.2026 привязка и переводы проверены автором (Жумагулов Н.М.). */
var FC = globalThis.FC = globalThis.FC || {};
FC.IMAGE_GROUPS = ["Норма и методика", "Другие ВПС", "Аномалии дуги аорты и вен", "Нарушения ритма", "Опухоли, кардиомиопатии, сужение протока", "Функция сердца", "Схемы и модели", "Ранние сроки и общие снимки", "Срез не определён (Nevit Dilmen)"];
FC.IMAGES = [
 {
  "id": "pmc13723304-f1",
  "file": "img/pmc13723304-f1.webp",
  "label": "Echocardiography 2026, рис. 1",
  "title": "STIC, шаг 1: положение плода и настройка изображения",
  "titleStatus": "draft",
  "caption": "Position and Refine before STIC acquisition. (A) Initial assessment of fetal position and cardiac orientation using the OB General preset. (B) After switching to the Fetal Heart preset, acoustic shadowing and multiple unequal rib arcs may suggest an unfavorable or oblique insonation plane. (C) After transducer repositioning and 2D optimization, the heart is centered in the four‐chamber view and the ROI encompasses the fetal thorax and heart, ready for STIC acquisition. The rib‐arc appearance is a practical teaching cue, not an independently validated diagnostic or adequacy criterion. ROI, region of interest; STIC, spatiotemporal image correlation.",
  "captionRu": "Позиционирование и оптимизация перед STIC-сбором. (A) Первичная оценка положения плода и ориентации сердца с пресетом OB General. (B) После переключения на пресет Fetal Heart акустическая тень и несколько неодинаковых дуг рёбер могут указывать на неблагоприятную или косую плоскость инсонации. (C) После перемещения датчика и оптимизации 2D-режима сердце находится в центре четырёхкамерного среза, а ROI охватывает грудную клетку и сердце плода — можно начинать STIC-сбор. Вид дуг рёбер — практический учебный ориентир, а не самостоятельно валидированный диагностический критерий или критерий адекватности. ROI — область интереса; STIC — пространственно-временная корреляция изображения.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Giubilato AF, Bravo-Valenzuela NJ, Albrecht MEM, et al.",
   "title": "A Structured Approach to Teaching Volumetric Fetal Echocardiography Using Fetal Intelligent Navigation Echocardiography (FINE).",
   "journal": "Echocardiography",
   "year": 2026,
   "figure": "FIGURE 1",
   "pmcid": "PMC13723304",
   "url": "https://doi.org/10.1111/echo.70659",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13723304-f2",
  "file": "img/pmc13723304-f2.webp",
  "label": "Echocardiography 2026, рис. 2",
  "title": "STIC, шаг 2: проверка качества объёма",
  "titleStatus": "draft",
  "caption": "Obtain: STIC volume quality‐control checkpoint. The acquired volume is reviewed in STICLOOP for inclusion of required anatomy and targets, absence of obscuring artifacts, preserved spatial continuity during motion review, and coherence of adjacent planes. The volume is classified as adequate when all criteria are met, usable but suboptimal when a localized imperfection remains but required anatomy is assessable, or inadequate when required anatomy or targets are obscured, distorted or uncertain. Adequate volumes proceed to Build; suboptimal volumes require documentation of the limitation and local refinement; inadequate volumes require reassessment of Position/Refine and reacquisition. These proposed operational teaching categories require prospective validation. Rib‐arc continuity, when used to assess coherence, is a teaching aid and has not been independently validated as an adequacy criterion.",
  "captionRu": "Получение: контрольная точка качества STIC-объёма. Полученный объём просматривают в STICLOOP: включены ли необходимые анатомические структуры и ориентиры, нет ли маскирующих артефактов, сохранена ли пространственная непрерывность при просмотре в движении и согласованы ли соседние плоскости. Объём считают адекватным, если выполнены все критерии; пригодным, но неоптимальным — если остаётся локальный дефект, но необходимая анатомия оценима; неадекватным — если необходимая анатомия или ориентиры скрыты, искажены или сомнительны. Адекватные объёмы переходят к этапу «Построение»; для неоптимальных нужно задокументировать ограничение и локально уточнить; при неадекватных — заново оценить позиционирование/оптимизацию и повторить сбор. Эти предложенные учебные категории требуют проспективной валидации. Непрерывность дуг рёбер, если её используют для оценки согласованности, — учебное пособие и не валидирована как критерий адекватности.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Giubilato AF, Bravo-Valenzuela NJ, Albrecht MEM, et al.",
   "title": "A Structured Approach to Teaching Volumetric Fetal Echocardiography Using Fetal Intelligent Navigation Echocardiography (FINE).",
   "journal": "Echocardiography",
   "year": 2026,
   "figure": "FIGURE 2",
   "pmcid": "PMC13723304",
   "url": "https://doi.org/10.1111/echo.70659",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13723304-f3",
  "file": "img/pmc13723304-f3.webp",
  "label": "Echocardiography 2026, рис. 3",
  "title": "STIC, шаг 3: семь ориентиров для построения срезов",
  "titleStatus": "draft",
  "caption": "Build: seven‐landmark sequence and decision logic. The anatomical schematics show the Anatomic Box® marking sequence: (1) cross‐section of the aorta at the stomach level; (2) cross‐section of the aorta at the four‐chamber level; (3) crux cordis; (4) right atrial wall; (5) pulmonary valve; (6) cross‐section of the superior vena cava; and (7) transverse aortic arch. Green crosses indicate the marking sites. At the right atrial wall, the green guide indicates alignment with the interventricular septum and ends at the wall marker. For every landmark, the operator navigates, recognizes the anatomy, confirms the plane and cardiac phase, and then marks. Orientation and cardiac phase are reassessed after the crux. Uncertainty prompts local reassessment; repeated difficulty prompts review of source‐volume quality and return to Position, Refine or Obtain when needed. The schematics are not to scale. The marking sequence is specific to FINE; anatomical confirmation and iterative reassessment are transferable teaching principles.",
  "captionRu": "Построение: последовательность из семи ориентиров и логика решений. Анатомические схемы показывают последовательность разметки Anatomic Box®: (1) поперечное сечение аорты на уровне желудка; (2) поперечное сечение аорты на уровне четырёхкамерного среза; (3) крест сердца; (4) стенка правого предсердия; (5) клапан лёгочной артерии; (6) поперечное сечение верхней полой вены; (7) поперечная дуга аорты. Зелёные кресты — места разметки. У стенки правого предсердия зелёная направляющая показывает выравнивание по межжелудочковой перегородке и заканчивается на метке стенки. Для каждого ориентира оператор перемещается, узнаёт анатомию, подтверждает плоскость и фазу сердечного цикла и только затем ставит метку. После креста сердца ориентацию и фазу цикла оценивают повторно. При неуверенности — локальная переоценка; при повторных затруднениях — проверка качества исходного объёма и возврат к позиционированию, оптимизации или получению. Схемы не в масштабе. Последовательность разметки специфична для FINE; анатомическое подтверждение и итеративная переоценка — переносимые учебные принципы.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Giubilato AF, Bravo-Valenzuela NJ, Albrecht MEM, et al.",
   "title": "A Structured Approach to Teaching Volumetric Fetal Echocardiography Using Fetal Intelligent Navigation Echocardiography (FINE).",
   "journal": "Echocardiography",
   "year": 2026,
   "figure": "FIGURE 3",
   "pmcid": "PMC13723304",
   "url": "https://doi.org/10.1111/echo.70659",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13723304-f4",
  "file": "img/pmc13723304-f4.webp",
  "label": "Echocardiography 2026, рис. 4",
  "title": "STIC, шаг 4: критический просмотр срезов",
  "titleStatus": "draft",
  "caption": "Evaluate: critical review of reconstructed diagnostic planes. Each view is reviewed for anatomical coverage, plane orientation, cardiac phase and relevant artifacts. Navigation with VIS‐Assistance or Maestro Planar Navigation is used, as appropriate, to interrogate the plane and surrounding anatomy. Following adjustment, the plane is reassessed and updated when appropriate. A technically inadequate plane prompts review of landmark placement and source‐volume quality, with reacquisition when needed. Any suspicious finding that persists after plane interrogation, or cannot be confidently attributed to a recognized artifact, requires verification with real‐time 2D ultrasound and color Doppler, with referral for fetal echocardiography when indicated. The grayscale PROBE workflow does not constitute a complete fetal cardiac assessment; interpretation remains the operator's responsibility.",
  "captionRu": "Оценка: критический просмотр реконструированных диагностических плоскостей. Каждый срез проверяют на анатомический охват, ориентацию плоскости, фазу сердечного цикла и значимые артефакты. Для изучения плоскости и окружающей анатомии используют, по ситуации, навигацию VIS-Assistance или Maestro Planar Navigation. После коррекции плоскость оценивают заново и при необходимости обновляют. Технически неадекватная плоскость — повод проверить расстановку ориентиров и качество исходного объёма, при необходимости — повторить сбор. Любая подозрительная находка, сохраняющаяся после изучения плоскости или не объяснимая известным артефактом, требует проверки в реальном 2D-режиме с цветовым допплером и, по показаниям, направления на фетальную эхокардиографию. Протокол PROBE в серой шкале не является полной оценкой сердца плода; интерпретация остаётся ответственностью оператора.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Giubilato AF, Bravo-Valenzuela NJ, Albrecht MEM, et al.",
   "title": "A Structured Approach to Teaching Volumetric Fetal Echocardiography Using Fetal Intelligent Navigation Echocardiography (FINE).",
   "journal": "Echocardiography",
   "year": 2026,
   "figure": "FIGURE 4",
   "pmcid": "PMC13723304",
   "url": "https://doi.org/10.1111/echo.70659",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc2949622-f1",
  "file": "img/pmc2949622-f1.jpg",
  "label": "Cardiovasc Ultrasound 2010, рис. 1",
  "title": "STIC: поперечные плоскости при плоде «на спине»",
  "titleStatus": "draft",
  "caption": "After standardization of fetal position in the STIC volume dataset to place the fetus in the exact dorsal supine position, navigating in the volume is similar to moving the transducer over the fetal chest in real time 2-dimensional scanning. The transverse planes are displayed in plane A and the saggital planes are displayed in plane B.",
  "captionRu": "После стандартизации положения плода в STIC-объёме (плод строго на спине) навигация в объёме похожа на перемещение датчика по грудной клетке плода при 2D-сканировании в реальном времени. Поперечные плоскости показаны в плоскости A, сагиттальные — в плоскости B.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Jantarasaengaram S, Vairojanavong K",
   "title": "Eleven fetal echocardiographic planes using 4-dimensional ultrasound with spatio-temporal image correlation (STIC): a logical approach to fetal heart volume analysis.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2010,
   "figure": "Figure 1",
   "pmcid": "PMC2949622",
   "url": "https://doi.org/10.1186/1476-7120-8-41",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc2949622-f2",
  "file": "img/pmc2949622-f2.jpg",
  "label": "Cardiovasc Ultrasound 2010, рис. 2",
  "title": "STIC: как выставить плод «строго на спине»",
  "titleStatus": "draft",
  "caption": "This image illustrates the steps to standardize virtual fetal position in order to place the fetus in the \"exact dorsal supine position\". a. In plane A, rotate the spine down to six o'clock. b. In plane A, move the reference dot to the center of the aorta. c. In plane B, spin the volume around the y-axis to display long axis of the descending aorta d. In plane B, rotate the volume around the z-axis to place the descending aorta horizontally. (According to this movement, the volume is placed as if the fetus was lying down on a flat table. However, the fetus may not lie in the exact supine position but more or less on its side.) e. Move to plane A and scrolling parallel up and down through the volume until the sternum echo is depicted. f. Rotate the image in plane A around the z-axis until the sternum and the spine are in a vertical alignment. This last movement results in the exact dorsal supine fetal position.",
  "captionRu": "Этапы стандартизации виртуального положения плода, чтобы расположить его «строго на спине». a. В плоскости A поверните позвоночник вниз, на 6 часов. b. В плоскости A переместите опорную точку в центр аорты. c. В плоскости B поверните объём вокруг оси y, чтобы вывести длинную ось нисходящей аорты. d. В плоскости B поверните объём вокруг оси z, чтобы нисходящая аорта легла горизонтально. (После этого объём расположен так, будто плод лежит на ровном столе. Однако плод может лежать не строго на спине, а более или менее на боку.) e. Перейдите в плоскость A и прокручивайте объём параллельно вверх и вниз, пока не появится эхо грудины. f. Поверните изображение в плоскости A вокруг оси z, пока грудина и позвоночник не окажутся на одной вертикали. Это последнее движение даёт точное положение плода на спине.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Jantarasaengaram S, Vairojanavong K",
   "title": "Eleven fetal echocardiographic planes using 4-dimensional ultrasound with spatio-temporal image correlation (STIC): a logical approach to fetal heart volume analysis.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2010,
   "figure": "Figure 2",
   "pmcid": "PMC2949622",
   "url": "https://doi.org/10.1186/1476-7120-8-41",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc2949622-f3",
  "file": "img/pmc2949622-f3.jpg",
  "label": "Cardiovasc Ultrasound 2010, рис. 3",
  "title": "STIC: навигация от центра аорты",
  "titleStatus": "draft",
  "caption": "After standardization of fetal position in the STIC volume dataset to place the fetus in the exact dorsal supine position, navigating systematically in the volume usually provides a reproducible image from a corresponded movement. Placing the reference dot in the center of the aorta in the four-chamber (4 CH) view in plane A simultaneously displays long axis of the ductal arch in plane B.",
  "captionRu": "После стандартизации положения плода в STIC-объёме (строго на спине) систематическая навигация обычно даёт воспроизводимое изображение при соответствующем движении. Если поместить опорную точку в центр аорты на четырёхкамерном срезе (4 CH) в плоскости A, в плоскости B одновременно выводится длинная ось дуги артериального протока.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Jantarasaengaram S, Vairojanavong K",
   "title": "Eleven fetal echocardiographic planes using 4-dimensional ultrasound with spatio-temporal image correlation (STIC): a logical approach to fetal heart volume analysis.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2010,
   "figure": "Figure 3",
   "pmcid": "PMC2949622",
   "url": "https://doi.org/10.1186/1476-7120-8-41",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc2949622-f4",
  "file": "img/pmc2949622-f4.jpg",
  "label": "Cardiovasc Ultrasound 2010, рис. 4",
  "title": "STIC: навигация от аортального клапана",
  "titleStatus": "draft",
  "caption": "After standardization of fetal position in the STIC volume dataset to place the fetus in the exact dorsal supine position, navigating systematically in the volume usually provides a reproducible image from a corresponded movement. Placing the reference dot at the aortic valve in the five-chamber view in plane A and spin the volume around y-axis 15-30 degrees simultaneously displays the LVOT in plane A and short axis of the great vessels in plane B.",
  "captionRu": "После стандартизации положения плода в STIC-объёме (строго на спине) систематическая навигация обычно даёт воспроизводимое изображение при соответствующем движении. Если поместить опорную точку на аортальный клапан на пятикамерном срезе в плоскости A и повернуть объём вокруг оси y на 15–30°, в плоскости A выводится LVOT, а в плоскости B одновременно — короткая ось магистральных сосудов.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Jantarasaengaram S, Vairojanavong K",
   "title": "Eleven fetal echocardiographic planes using 4-dimensional ultrasound with spatio-temporal image correlation (STIC): a logical approach to fetal heart volume analysis.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2010,
   "figure": "Figure 4",
   "pmcid": "PMC2949622",
   "url": "https://doi.org/10.1186/1476-7120-8-41",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f1",
  "file": "img/pmc5481875-f1.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 1",
  "title": "Норма, 19 нед: мультипланарные срезы",
  "titleStatus": "draft",
  "caption": "Multiplanar slicing of a fetus with normal cardiac structure of 19 gestational weeks. Panels a, b, and c represent three orthogonal planes (A, transverse; B, sagittal; and C, coronal). The cardiac apex in the 4CV was oriented upwards and the reference point (indicated by the green arrow) was placed in the crux of the heart in Panel a (A). Move the reference point to the left ventricle in Panel a. By adjusting the position of the reference point in Panel a, near the position of the outflow tract (at the basal part of the left ventricle, near the crux of the heart), a great artery with clear course could be visualized in Panel b (B). Moving the reference point to this artery and then navigating along the course of the artery in Panel B, we could demonstrate a round (transverse) cross section of one great artery and a longitudinal section of the other great artery (characterized by the short trunk with bifurcation) (C). They were aorta and the pulmonary artery. As the reference point was located at the aorta, it could be confirmed that aorta was originated from the left ventricle. Back to the initial state in Panel a (A). Move the reference point to the right ventricle in Panel a. By adjusting the position of the reference point in Panel A, near the position of the outflow tract (at the basal part of the right ventricle, near the crux of the heart), a great artery with its valve could be clearly visualized in Panel b (D). Moving the reference point to the valve in Panel b, two great arteries with cross section and longitudinal section respectively could be visualized in Panel a (E). As the reference point was located at the pulmonary artery, it could be confirmed that the pulmonary artery was originated from the right ventricle. AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle",
  "captionRu": "Мультипланарные срезы у плода 19 недель с нормальным строением сердца. Панели a, b и c — три ортогональные плоскости (A — поперечная, B — сагиттальная, C — корональная). Верхушка сердца на 4CV направлена вверх, опорная точка (зелёная стрелка) установлена на кресте сердца на панели a (A). Переместите опорную точку в левый желудочек на панели a. Подбирая положение опорной точки на панели a у выходного тракта (базальный отдел левого желудочка у креста сердца), на панели b можно вывести магистральную артерию с отчётливым ходом (B). Если переместить опорную точку на эту артерию и пройти по её ходу на панели B, видны круглое (поперечное) сечение одной магистральной артерии и продольное сечение другой (короткий ствол с бифуркацией) (C). Это аорта и лёгочная артерия. Поскольку опорная точка находилась в аорте, подтверждено, что аорта отходит от левого желудочка. Возврат к исходному положению на панели a (A). Переместите опорную точку в правый желудочек на панели a. Подбирая положение опорной точки у выходного тракта (базальный отдел правого желудочка у креста сердца), на панели b отчётливо видна магистральная артерия с клапаном (D). Если переместить опорную точку на клапан на панели b, на панели a видны две магистральные артерии — в поперечном и продольном сечении (E). Поскольку опорная точка находилась в лёгочной артерии, подтверждено, что лёгочная артерия отходит от правого желудочка. AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек.",
  "group": "Норма и методика",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 1",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8303209-f1",
  "file": "img/pmc8303209-f1.jpg",
  "label": "Diagnostics (Basel) 2021, рис. 1",
  "title": "Норма, LVOT: измерение угла, 22 нед",
  "titleStatus": "draft",
  "caption": "(A) LVOT angle measured in a 22 week fetus. (B) Drawing of the LVOT measurement. Ao—aorta; IVS—interventricular septum; LV—left ventricle; RV—right ventricle.",
  "captionRu": "(A) Угол LVOT, измеренный у плода 22 недель. (B) Схема измерения угла LVOT. Ao — аорта; IVS — межжелудочковая перегородка; LV — левый желудочек; RV — правый желудочек.",
  "group": "Норма и методика",
  "cards": [
   "view:lvot"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Raucher Sternfeld A, Betzer T, Tamir A, et al.",
   "title": "Can Fetal Echocardiographic Measurements of the Left Ventricular Outflow Tract Angle Detect Fetuses with Conotruncal Cardiac Anomalies?",
   "journal": "Diagnostics (Basel)",
   "year": 2021,
   "figure": "Figure 1",
   "pmcid": "PMC8303209",
   "url": "https://doi.org/10.3390/diagnostics11071185",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8303209-f6",
  "file": "img/pmc8303209-f6.jpg",
  "label": "Diagnostics (Basel) 2021, рис. 6",
  "title": "LVOT: угол по срокам, норма и пороки (график)",
  "titleStatus": "draft",
  "caption": "Schematic presentation of the normal LVOT angle with normal variation marked by the green triangle. The red triangle represents the angle seen in cases of AV canal. The orange triangle represents the angle seen in cases of D-TGA or AS.",
  "captionRu": "Схема нормального угла LVOT; зелёный треугольник — диапазон нормальной вариабельности. Красный треугольник — угол при атриовентрикулярном канале. Оранжевый треугольник — угол при D-ТМА или аортальном стенозе. [Примечание редактора: подпись не соответствует рисунку. На снимке не схема, а график: угол LVOT по срокам беременности. Красные треугольники — ТМА или аортальный стеноз, зелёные ромбы — атриовентрикулярный канал, кружки — норма и другие аномалии. Так рисунок размещён и на сайте журнала.]",
  "group": "Норма и методика",
  "cards": [
   "view:lvot"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Raucher Sternfeld A, Betzer T, Tamir A, et al.",
   "title": "Can Fetal Echocardiographic Measurements of the Left Ventricular Outflow Tract Angle Detect Fetuses with Conotruncal Cardiac Anomalies?",
   "journal": "Diagnostics (Basel)",
   "year": 2021,
   "figure": "Figure 6",
   "pmcid": "PMC8303209",
   "url": "https://doi.org/10.3390/diagnostics11071185",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "commons-aortic-stenosis-1",
  "file": "img/commons-aortic-stenosis-1.jpg",
  "label": "Wikimedia Commons: Aortic stenosis 1.JPG",
  "title": "Аортальный стеноз, 4CV, 26 нед",
  "titleStatus": "draft",
  "caption": "Aortic stenosis: Four chamber view ((Foetus 26 weeks)",
  "captionRu": "Аортальный стеноз: четырёхкамерный срез (плод 26 недель).",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "commons",
   "authors": "Mirmillon",
   "title": "Aortic stenosis 1.JPG",
   "url": "https://commons.wikimedia.org/wiki/File:Aortic_stenosis_1.JPG",
   "license": "Public domain",
   "licenseUrl": ""
  }
 },
 {
  "id": "commons-aortic-stenosis-2",
  "file": "img/commons-aortic-stenosis-2.jpg",
  "label": "Wikimedia Commons: Aortic stenosis 2.JPG",
  "title": "Аортальный стеноз: аорта 3 мм, 26 нед",
  "titleStatus": "draft",
  "caption": "Aortic stenosis: Narrowed aorta 3mm ((Foetus 26 weeks)",
  "captionRu": "Аортальный стеноз: суженная аорта 3 мм (плод 26 недель).",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "commons",
   "authors": "Mirmillon",
   "title": "Aortic stenosis 2.JPG",
   "url": "https://commons.wikimedia.org/wiki/File:Aortic_stenosis_2.JPG",
   "license": "Public domain",
   "licenseUrl": ""
  }
 },
 {
  "id": "commons-aortic-stenosis-3",
  "file": "img/commons-aortic-stenosis-3.jpg",
  "label": "Wikimedia Commons: Aortic stenosis 3.JPG",
  "title": "Аортальный стеноз: лёгочная артерия 7 мм, 26 нед",
  "titleStatus": "draft",
  "caption": "Aortic stenosis: Pulmonary arteria 7 mm ((Foetus 26 weeks)",
  "captionRu": "Аортальный стеноз: лёгочная артерия 7 мм (плод 26 недель).",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "commons",
   "authors": "Mirmillon",
   "title": "Aortic stenosis 3.JPG",
   "url": "https://commons.wikimedia.org/wiki/File:Aortic_stenosis_3.JPG",
   "license": "Public domain",
   "licenseUrl": ""
  }
 },
 {
  "id": "commons-reprodmed-03-00005-g004-550",
  "file": "img/commons-reprodmed-03-00005-g004-550.jpg",
  "label": "Wikimedia Commons: Reprodmed-03-00005-g004-550.jpg",
  "title": "СГЛОС и водянка плода, 13 нед",
  "titleStatus": "draft",
  "caption": "Figure 4. Images of Case 2. (A) Prenatal ultrasound at 13 weeks shows hydrops fetalis; (B) Hypoplastic left heart syndrome at 13 weeks; (C) 15-week fetus postpartum showing loose skin as a result of extreme hydrops. Also visible are typical dysmorphic facial features, including hypertelorism, small chin, bulbous nose, and cleft lip.",
  "captionRu": "Рисунок 4. Изображения случая 2. (A) Пренатальное УЗИ в 13 недель: водянка плода; (B) синдром гипоплазии левых отделов сердца в 13 недель; (C) плод 15 недель после рождения: дряблая кожа вследствие выраженной водянки. Видны также типичные дизморфические черты лица: гипертелоризм, маленький подбородок, луковицеобразный нос и расщелина губы.",
  "group": "Другие ВПС",
  "cards": [
   "chd:hlhs"
  ],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Zaghi M, Janssens K, et al.",
   "title": "Reprodmed-03-00005-g004-550.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Reprodmed-03-00005-g004-550.jpg",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-tgvecho1",
  "file": "img/commons-tgvecho1.gif",
  "label": "Wikimedia Commons: TGVecho1.gif",
  "title": "ТМА: ствол ЛА (TP), аорта и желудочки",
  "titleStatus": "draft",
  "caption": "TGV - echo foetal",
  "captionRu": "ТМА — фетальная эхокардиография.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Pezard",
   "title": "TGVecho1.gif",
   "url": "https://commons.wikimedia.org/wiki/File:TGVecho1.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-tgvecho2",
  "file": "img/commons-tgvecho2.gif",
  "label": "Wikimedia Commons: TGVecho2.gif",
  "title": "ТМА: аорта",
  "titleStatus": "draft",
  "caption": "TGV - echo foetal aorte",
  "captionRu": "ТМА — фетальная эхокардиография, аорта.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Pezard",
   "title": "TGVecho2.gif",
   "url": "https://commons.wikimedia.org/wiki/File:TGVecho2.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-tgvecho3",
  "file": "img/commons-tgvecho3.gif",
  "label": "Wikimedia Commons: TGVecho3.gif",
  "title": "ТМА: магистральные сосуды",
  "titleStatus": "draft",
  "caption": "TGV - Echo foetal hros vaisseaux",
  "captionRu": "ТМА — фетальная эхокардиография, магистральные сосуды.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Pezard",
   "title": "TGVecho3.gif",
   "url": "https://commons.wikimedia.org/wiki/File:TGVecho3.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-tgvecho4",
  "file": "img/commons-tgvecho4.gif",
  "label": "Wikimedia Commons: TGVecho4.gif",
  "title": "ТМА: желудочки и ветви лёгочной артерии",
  "titleStatus": "draft",
  "caption": "Transposition of the great vessels",
  "captionRu": "Транспозиция магистральных сосудов.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Pezard",
   "title": "TGVecho4.gif",
   "url": "https://commons.wikimedia.org/wiki/File:TGVecho4.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10282755-f2",
  "file": "img/pmc10282755-f2.jpg",
  "label": "Front Pediatr 2023, рис. 2",
  "title": "ТАДЛВ, супракардиальный",
  "titleStatus": "draft",
  "caption": "The prenatal sonographic features of supracardiac TAPVC. (A) The posterior wall of LA was smooth without orifice of PV, the pulmonary venous confluence behind the LA. (B) The left and right PVs converging to form a common PV truck, the CPV going upward as VV. (C) The VV drained into the SVC via the LBCV. (D) The entire drainage route of PVs. TAPVC, total anomalous pulmonary venous connection; PV, pulmonary vein; LA, left atrium; CPV, common pulmonary vein; VV, vertical vein; SVC, superior vena cava; LBCV, left brachiocephalic vein.",
  "captionRu": "Пренатальные эхографические признаки супракардиального ТАДЛВ. (A) Задняя стенка ЛП гладкая, без устьев лёгочных вен; за ЛП — коллектор лёгочных вен. (B) Левые и правые лёгочные вены сливаются в общий коллектор (CPV), от которого вверх идёт вертикальная вена (VV). (C) Вертикальная вена впадает в ВПВ через левую брахиоцефальную вену. (D) Весь путь дренажа лёгочных вен. TAPVC — тотальный аномальный дренаж лёгочных вен; PV — лёгочная вена; LA — левое предсердие; CPV — общий коллектор лёгочных вен; VV — вертикальная вена; SVC — верхняя полая вена; LBCV — левая брахиоцефальная вена.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Xue X, Wu Q, Xiong M, et al.",
   "title": "Prenatal diagnosis and postnatal verification in fetuses with total anomalous pulmonary venous connection.",
   "journal": "Front Pediatr",
   "year": 2023,
   "figure": "Figure 2",
   "pmcid": "PMC10282755",
   "url": "https://doi.org/10.3389/fped.2023.1206032",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10282755-f3",
  "file": "img/pmc10282755-f3.jpg",
  "label": "Front Pediatr 2023, рис. 3",
  "title": "ТАДЛВ, интракардиальный",
  "titleStatus": "draft",
  "caption": "The prenatal and postnatal sonographic features of intracardiac TAPVC. (A) The four-chamber view showed ventricular discrepancy and no connection between PVs and LA. (B) The PVs drained into RA via dilated CS. (C) The entire drainage route of anomalous PVs. (D) The obvious asymmetry on the four-chamber view after birth. (E) All the PVs were not connected with LA. (F) The CPV drained into RA via dilated CS. TAPVC, total anomalous pulmonary venous connection; PV, pulmonary vein; LA, left atrium; RA, right atrium; CPV, common pulmonary vein; CS, coronary sinus.",
  "captionRu": "Пренатальные и постнатальные эхографические признаки интракардиального ТАДЛВ. (A) На четырёхкамерном срезе — диспропорция желудочков, лёгочные вены не соединяются с ЛП. (B) Лёгочные вены впадают в ПП через расширенный коронарный синус. (C) Весь путь аномального дренажа лёгочных вен. (D) Выраженная асимметрия на четырёхкамерном срезе после рождения. (E) Ни одна лёгочная вена не соединена с ЛП. (F) Общий коллектор впадает в ПП через расширенный коронарный синус. TAPVC — тотальный аномальный дренаж лёгочных вен; PV — лёгочная вена; LA — левое предсердие; RA — правое предсердие; CPV — общий коллектор лёгочных вен; CS — коронарный синус.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Xue X, Wu Q, Xiong M, et al.",
   "title": "Prenatal diagnosis and postnatal verification in fetuses with total anomalous pulmonary venous connection.",
   "journal": "Front Pediatr",
   "year": 2023,
   "figure": "Figure 3",
   "pmcid": "PMC10282755",
   "url": "https://doi.org/10.3389/fped.2023.1206032",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10282755-f4",
  "file": "img/pmc10282755-f4.jpg",
  "label": "Front Pediatr 2023, рис. 4",
  "title": "ТАДЛВ, инфракардиальный",
  "titleStatus": "draft",
  "caption": "The sonographic features of infracardiac TAPVC and postnatal confirmation. (A) CPV was located behind the LA, with an increased posterior left atrium space. (B) The Doppler spectrum of PV was continuous instead of pulsatile. (C) The VV appeared as an extra vessel in the transabdominal section. (D) The VV drained into DV in a turbulent flow. (E) The obstruction was confirmed postnatally. (F) The CTA showed the entire drainage route of PVs. TAPVC, total anomalous pulmonary venous connection; PV, pulmonary vein; LA, left atrium; CPV, common pulmonary vein; VV, vertical vein; DV, ductus venous; CTA, computerized tomographic angiography.",
  "captionRu": "Эхографические признаки инфракардиального ТАДЛВ и постнатальное подтверждение. (A) Общий коллектор лёгочных вен расположен позади ЛП, пространство позади левого предсердия увеличено. (B) Допплеровский спектр лёгочной вены непрерывный, а не пульсирующий. (C) На поперечном срезе живота вертикальная вена видна как дополнительный сосуд. (D) Вертикальная вена впадает в венозный проток с турбулентным потоком. (E) Обструкция подтверждена после рождения. (F) КТ-ангиография показала весь путь дренажа лёгочных вен. TAPVC — тотальный аномальный дренаж лёгочных вен; PV — лёгочная вена; LA — левое предсердие; CPV — общий коллектор лёгочных вен; VV — вертикальная вена; DV — венозный проток; CTA — КТ-ангиография.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Xue X, Wu Q, Xiong M, et al.",
   "title": "Prenatal diagnosis and postnatal verification in fetuses with total anomalous pulmonary venous connection.",
   "journal": "Front Pediatr",
   "year": 2023,
   "figure": "Figure 4",
   "pmcid": "PMC10282755",
   "url": "https://doi.org/10.3389/fped.2023.1206032",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10282755-f5",
  "file": "img/pmc10282755-f5.jpg",
  "label": "Front Pediatr 2023, рис. 5",
  "title": "ТАДЛВ, смешанный",
  "titleStatus": "draft",
  "caption": "The sonographic features of mixed TAPVC and postnatal anatomic cardiovascular casting findings. (A) A dilated IVC in transabdominal section. (B) The ventricles were asymmetrical and the CPV was located behind the LA. (C) The VV appeared as an extra vessel behind the aorta. (D) The color Doppler showed the drainage of the RSPV, RLPV, and the LSPV into the LBCV via VV. (E) The LLPV drained into IVC. (F,G) Obstruction was confirmed in both the supracardiac and infracardiac pathways. (H) The entire drainage route of all PVs. (I): The postnatal casting of the TAPVC heart showed the RSPV, RLPV, and LSPV drainage into LBCV via the VV, and the LLPV drainage into the IVC. TAPVC, total anomalous pulmonary venous connection; IVC, inferior vena cava; CPV, common pulmonary vein; LA, left atrium; VV, vertical vein; RSPV, right superior pulmonary vein; RLPV, right low pulmonary vein; LSPV, left superior pulmonary vein; LBCV, left brachiocephalic vein; LLPV, left low pulmonary vein.",
  "captionRu": "Эхографические признаки смешанного ТАДЛВ и постнатальные данные анатомического коррозионного слепка сердца. (A) Расширенная НПВ на поперечном срезе живота. (B) Желудочки асимметричны, общий коллектор лёгочных вен расположен позади ЛП. (C) Вертикальная вена видна как дополнительный сосуд позади аорты. (D) Цветовой допплер показывает дренаж правой верхней, правой нижней и левой верхней лёгочных вен в левую брахиоцефальную вену через вертикальную вену. (E) Левая нижняя лёгочная вена впадает в НПВ. (F, G) Обструкция подтверждена и на супракардиальном, и на инфракардиальном путях. (H) Весь путь дренажа всех лёгочных вен. (I) Постнатальный слепок сердца с ТАДЛВ: правая верхняя, правая нижняя и левая верхняя лёгочные вены дренируются в левую брахиоцефальную вену через вертикальную вену, левая нижняя — в НПВ. TAPVC — тотальный аномальный дренаж лёгочных вен; IVC — нижняя полая вена; CPV — общий коллектор лёгочных вен; LA — левое предсердие; VV — вертикальная вена; RSPV — правая верхняя лёгочная вена; RLPV — правая нижняя лёгочная вена; LSPV — левая верхняя лёгочная вена; LBCV — левая брахиоцефальная вена; LLPV — левая нижняя лёгочная вена.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Xue X, Wu Q, Xiong M, et al.",
   "title": "Prenatal diagnosis and postnatal verification in fetuses with total anomalous pulmonary venous connection.",
   "journal": "Front Pediatr",
   "year": 2023,
   "figure": "Figure 5",
   "pmcid": "PMC10282755",
   "url": "https://doi.org/10.3389/fped.2023.1206032",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10475158-f1",
  "file": "img/pmc10475158-f1.jpg",
  "label": "Cureus 2023, рис. 1",
  "title": "Аортальный стеноз: расширенная восходящая аорта, 25 нед",
  "titleStatus": "draft",
  "caption": "Initial echocardiogram at 25 weeks of gestational ageLeft ventricular outflow tract (LVOT) view demonstrating a dilated ascending aorta diameter measuring 7.99 mm, immediately distal to the LVOT at the initial echocardiogram at 25 weeks of gestation",
  "captionRu": "Первая эхокардиография в 25 недель. Срез выходного тракта левого желудочка (LVOT): расширенная восходящая аорта диаметром 7,99 мм сразу дистальнее выходного тракта.",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Weymon A, Huebner KT, Sommerfield J, et al.",
   "title": "Intrauterine Adenosine Administration for the Treatment of Fetal Supraventricular Tachycardia in a Fetus With Aortic Stenosis.",
   "journal": "Cureus",
   "year": 2023,
   "figure": "Figure 1",
   "pmcid": "PMC10475158",
   "url": "https://doi.org/10.7759/cureus.42931",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10475158-f2",
  "file": "img/pmc10475158-f2.jpg",
  "label": "Cureus 2023, рис. 2",
  "title": "Аортальный стеноз, 4CV: без гипертрофии и выпота, 25 нед",
  "titleStatus": "draft",
  "caption": "Apical four-chamber and transverse view at 25 weeks of gestational ageApical four-chamber view (A) and transverse view (B) demonstrating an absence of ventricular hypertrophy, endocardial fibroelastosis (EFE), or pericardial effusion at the initial echocardiogram at 25 weeks of gestation",
  "captionRu": "Апикальный четырёхкамерный и поперечный срезы в 25 недель. Апикальный четырёхкамерный (A) и поперечный (B) срезы: нет гипертрофии желудочков, эндокардиального фиброэластоза и перикардиального выпота (первое исследование в 25 недель).",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Weymon A, Huebner KT, Sommerfield J, et al.",
   "title": "Intrauterine Adenosine Administration for the Treatment of Fetal Supraventricular Tachycardia in a Fetus With Aortic Stenosis.",
   "journal": "Cureus",
   "year": 2023,
   "figure": "Figure 2",
   "pmcid": "PMC10475158",
   "url": "https://doi.org/10.7759/cureus.42931",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10475158-f3",
  "file": "img/pmc10475158-f3.jpg",
  "label": "Cureus 2023, рис. 3",
  "title": "Аортальный стеноз: высокий градиент на клапане, 25 нед",
  "titleStatus": "draft",
  "caption": "Doppler echocardiogram at 25 weeks of gestational agePulsed wave Doppler demonstrating markedly increased pressures across the aortic valve with a maximum peak gradient of 53 mmHg and a mean of 32 mmHg (peak velocity: 3.6 m/s)",
  "captionRu": "Допплерэхокардиография в 25 недель. Импульсно-волновой допплер: значительно повышенный градиент на аортальном клапане — пиковый 53 мм рт. ст., средний 32 мм рт. ст. (пиковая скорость 3,6 м/с). [Примечание к черновику: на экране аппарата указан непрерывно-волновой режим (CW), хотя в подписи авторов — импульсно-волновой.]",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Weymon A, Huebner KT, Sommerfield J, et al.",
   "title": "Intrauterine Adenosine Administration for the Treatment of Fetal Supraventricular Tachycardia in a Fetus With Aortic Stenosis.",
   "journal": "Cureus",
   "year": 2023,
   "figure": "Figure 3",
   "pmcid": "PMC10475158",
   "url": "https://doi.org/10.7759/cureus.42931",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10475158-f4",
  "file": "img/pmc10475158-f4.jpg",
  "label": "Cureus 2023, рис. 4",
  "title": "Аортальный стеноз, LVOT и 4CV: турбулентный поток, выпот, 32 нед",
  "titleStatus": "draft",
  "caption": "Echocardiogram at 32 and 6/7 weeks of gestation(A) LVOT view demonstrating turbulent blood flow through the narrowed aortic outflow tract. (B) Apical four-chamber view of the fetal heart minimal pericardial effusion measuring 4.2 mm on echocardiography performed at 32 and 6/7 weeks of gestationLVOT: left ventricular outflow tract",
  "captionRu": "Эхокардиография в 32 6/7 недели. (A) Срез LVOT: турбулентный поток через суженный выходной тракт аорты. (B) Апикальный четырёхкамерный срез сердца плода: минимальный перикардиальный выпот 4,2 мм. LVOT — выходной тракт левого желудочка.",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Weymon A, Huebner KT, Sommerfield J, et al.",
   "title": "Intrauterine Adenosine Administration for the Treatment of Fetal Supraventricular Tachycardia in a Fetus With Aortic Stenosis.",
   "journal": "Cureus",
   "year": 2023,
   "figure": "Figure 4",
   "pmcid": "PMC10475158",
   "url": "https://doi.org/10.7759/cureus.42931",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10475158-f5",
  "file": "img/pmc10475158-f5.jpg",
  "label": "Cureus 2023, рис. 5",
  "title": "НЖТ 1:1, М-режим: ЧСС 257 уд/мин",
  "titleStatus": "draft",
  "caption": "M-mode image at 32 and 6/7 weeks of gestationM-mode recording in SVT with 1:1 AV relation; fetal HR of 257 bpm seen at 32 and 6/7 weeks of gestationSVT, supraventricular tachycardia; AV, atrioventricular; HR, heart rate; bpm, beats per minute",
  "captionRu": "М-режим в 32 6/7 недели: наджелудочковая тахикардия с атриовентрикулярным проведением 1:1, ЧСС плода 257 уд/мин. SVT — наджелудочковая тахикардия; AV — атриовентрикулярный; HR — ЧСС; bpm — уд/мин.",
  "group": "Другие ВПС",
  "cards": [
    "chd:svt"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Weymon A, Huebner KT, Sommerfield J, et al.",
   "title": "Intrauterine Adenosine Administration for the Treatment of Fetal Supraventricular Tachycardia in a Fetus With Aortic Stenosis.",
   "journal": "Cureus",
   "year": 2023,
   "figure": "Figure 5",
   "pmcid": "PMC10475158",
   "url": "https://doi.org/10.7759/cureus.42931",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10772931-f1",
  "file": "img/pmc10772931-f1.jpg",
  "label": "CASE (Phila) 2023, рис. 1",
  "title": "Атрезия ТК без клапана ЛА, 4CV: гипоплазированный ПЖ",
  "titleStatus": "draft",
  "caption": "Transabdominal two-dimensional fetal echocardiogram, 4-chamber view, demonstrates a severely hypoplastic, hypertrophied, and aneurysmal RV with an atretic tricuspid valve (asterisk). LA, Left atrium; RA, right atrium.",
  "captionRu": "Трансабдоминальная двумерная фетальная эхокардиография, четырёхкамерный срез: резко гипоплазированный, гипертрофированный и аневризматически изменённый ПЖ с атрезией трикуспидального клапана (звёздочка). LA — левое предсердие; RA — правое предсердие.",
  "group": "Другие ВПС",
  "cards": [
    "chd:ta"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Sourour W, Powell SK",
   "title": "A Rare Case of Tricuspid Atresia Absent Pulmonary Valve Diagnosed on Fetal Echocardiography.",
   "journal": "CASE (Phila)",
   "year": 2023,
   "figure": "Figure 1",
   "pmcid": "PMC10772931",
   "url": "https://doi.org/10.1016/j.case.2023.09.002",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10772931-f2",
  "file": "img/pmc10772931-f2.jpg",
  "label": "CASE (Phila) 2023, рис. 2",
  "title": "Атрезия ТК, выходные тракты: клапан ЛА отсутствует",
  "titleStatus": "draft",
  "caption": "Transabdominal two-dimensional fetal echocardiogram, outflow tract view, demonstrates a normal-sized MPA and no evidence of PV leaflets (asterisk). Ao, Aorta; SVC, superior vena cava.",
  "captionRu": "Трансабдоминальная двумерная фетальная эхокардиография, срез выходных трактов: ствол лёгочной артерии нормального размера, створки клапана лёгочной артерии не определяются (звёздочка). Ao — аорта; SVC — верхняя полая вена.",
  "group": "Другие ВПС",
  "cards": [
    "chd:ta"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Sourour W, Powell SK",
   "title": "A Rare Case of Tricuspid Atresia Absent Pulmonary Valve Diagnosed on Fetal Echocardiography.",
   "journal": "CASE (Phila)",
   "year": 2023,
   "figure": "Figure 2",
   "pmcid": "PMC10772931",
   "url": "https://doi.org/10.1016/j.case.2023.09.002",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10894161-f1",
  "file": "img/pmc10894161-f1.jpg",
  "label": "Arch Gynecol Obstet 2024, рис. 1",
  "title": "ТМА: варианты клапана овального окна",
  "titleStatus": "draft",
  "caption": "Sonographic appearance of the FO flap. A redundant FO flap that extents more than 50% across the left atrium (‘spinnaker-like’, B flat FO, the flap swings less than 30% into the left atrium, C fixed FO without any swinging movements of the flap, D and E hypermobile FO flap, that bidirectionally oscillates through the small FO orifice between the left (D) and the right atrium (E)",
  "captionRu": "Эхографический вид клапана овального окна. A — избыточный клапан, заходящий более чем на 50% ширины левого предсердия («парус-спинакер»); B — плоский клапан, отклоняется в левое предсердие менее чем на 30%; C — фиксированный клапан без колебаний; D и E — гипермобильный клапан, колеблющийся в обе стороны через маленькое отверстие овального окна между левым (D) и правым (E) предсердием.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Gottschalk I, Walter A, Menzel T, et al.",
   "title": "D-Transposition of the great arteries with restrictive foramen ovale in the fetus: the dilemma of predicting the need for postnatal urgent balloon atrial septostomy.",
   "journal": "Arch Gynecol Obstet",
   "year": 2024,
   "figure": "Fig. 1",
   "pmcid": "PMC10894161",
   "url": "https://doi.org/10.1007/s00404-023-06997-8",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10894161-f2",
  "file": "img/pmc10894161-f2.jpg",
  "label": "Arch Gynecol Obstet 2024, рис. 2",
  "title": "ТМА: типы кровотока в лёгочных венах",
  "titleStatus": "draft",
  "caption": "Flow patterns of pulmonary veins. A continuous forward flow with a ‘plateau’ and small a-wave reversal, B continuous forward flow with an increased a-wave reversal (‘pulsatile’), C to-and-fro flow pattern with absent early diastolic forward flow, highly suspicious for restrictive FO",
  "captionRu": "Типы кровотока в лёгочных венах. A — непрерывный антеградный поток с «плато» и небольшой реверсией волны a; B — непрерывный антеградный поток с увеличенной реверсией волны a («пульсирующий»); C — возвратно-поступательный поток без раннедиастолического антеградного кровотока: высоко подозрителен на рестриктивное овальное окно.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Gottschalk I, Walter A, Menzel T, et al.",
   "title": "D-Transposition of the great arteries with restrictive foramen ovale in the fetus: the dilemma of predicting the need for postnatal urgent balloon atrial septostomy.",
   "journal": "Arch Gynecol Obstet",
   "year": 2024,
   "figure": "Fig. 2",
   "pmcid": "PMC10894161",
   "url": "https://doi.org/10.1007/s00404-023-06997-8",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10894161-f3",
  "file": "img/pmc10894161-f3.jpg",
  "label": "Arch Gynecol Obstet 2024, рис. 3",
  "title": "ТМА: максимальная скорость в лёгочной вене",
  "titleStatus": "draft",
  "caption": "Maximum Doppler flow velocity in the pulmonary vein",
  "captionRu": "Максимальная скорость допплеровского потока в лёгочной вене.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Gottschalk I, Walter A, Menzel T, et al.",
   "title": "D-Transposition of the great arteries with restrictive foramen ovale in the fetus: the dilemma of predicting the need for postnatal urgent balloon atrial septostomy.",
   "journal": "Arch Gynecol Obstet",
   "year": 2024,
   "figure": "Fig. 3",
   "pmcid": "PMC10894161",
   "url": "https://doi.org/10.1007/s00404-023-06997-8",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc10894161-f4",
  "file": "img/pmc10894161-f4.jpg",
  "label": "Arch Gynecol Obstet 2024, рис. 4",
  "title": "ТМА, 3VV: артериальный проток, B-режим и ЦДК",
  "titleStatus": "draft",
  "caption": "DA in the 3-vessel view in B-mode and Color Doppler. A ventriculo-arterial discordance with the pulmonary trunk arising from the left ventricle, B 3-vessel view with restrictive arterial duct, the arrow shows the size of the arterial duct, C 3-vessel view in Color Doppler, showing an antegrade perfusion of the restrictive arterial duct. (LV left ventricle, RV right ventricle, TP main pulmonary trunk, LPA left pulmonary artery, RPA right pulmonary artery, Ao descending aorta, AoA aortic arch)",
  "captionRu": "Артериальный проток на срезе трёх сосудов в B-режиме и при цветовом допплере. A — вентрикулоартериальная дискордантность: ствол лёгочной артерии отходит от левого желудочка; B — срез трёх сосудов с рестриктивным артериальным протоком, стрелка показывает размер протока; C — срез трёх сосудов при цветовом допплере: антеградный кровоток через рестриктивный проток. LV — левый желудочек; RV — правый желудочек; TP — ствол лёгочной артерии; LPA — левая лёгочная артерия; RPA — правая лёгочная артерия; Ao — нисходящая аорта; AoA — дуга аорты.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Gottschalk I, Walter A, Menzel T, et al.",
   "title": "D-Transposition of the great arteries with restrictive foramen ovale in the fetus: the dilemma of predicting the need for postnatal urgent balloon atrial septostomy.",
   "journal": "Arch Gynecol Obstet",
   "year": 2024,
   "figure": "Fig. 4",
   "pmcid": "PMC10894161",
   "url": "https://doi.org/10.1007/s00404-023-06997-8",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc11122070-f1",
  "file": "img/pmc11122070-f1.jpg",
  "label": "J Cardiovasc Dev Dis 2024, рис. 1",
  "title": "Аномалия Эбштейна: кардиомегалия, дилатация ПП",
  "titleStatus": "draft",
  "caption": "Panel (A): Paired fetal echocardiographic apical still frame images showing cardiomegaly, right atrial dilation, tricuspid annular dilation, and right ventricular enlargement at presentation at 28 6/7 weeks gestation. RA = Right Atrium, RV = Right Ventricle, LA = Left Atrium, LV = Left Ventricle. Doppler Color flow mapping superimposed on the panel at right demonstrates severe tricuspid insufficiency (arrow). Panel (B): Paired fetal echocardiographic sagittal still frame images of the dilated RV, the normal-sized RVOT, and the reverse-oriented ductus. RV = Right Ventricle, PV = Pulmonary Valve, MPA = Main Pulmonary Artery, LV = Left Ventricle, DA = Ductus Arteriosus. Doppler Color flow mapping in the panel at right demonstrates retrograde flow in the reverse-oriented ductus (blue), retrograde flow in the main pulmonary artery (orange), and marked pulmonary valve insufficiency (red). All images were produced on a GE Voluson E10 Ultrasound System.",
  "captionRu": "Панель (A): парные апикальные стоп-кадры фетальной эхокардиографии при обращении в 28 6/7 недели: кардиомегалия, дилатация правого предсердия, расширение трикуспидального кольца и увеличение правого желудочка. RA — правое предсердие, RV — правый желудочек, LA — левое предсердие, LV — левый желудочек. Цветовое допплеровское картирование на правой панели: выраженная трикуспидальная недостаточность (стрелка). Панель (B): парные сагиттальные стоп-кадры: расширенный ПЖ, выходной тракт ПЖ нормального размера и артериальный проток обратной ориентации. RV — правый желудочек, PV — клапан лёгочной артерии, MPA — ствол лёгочной артерии, LV — левый желудочек, DA — артериальный проток. Цветовое картирование на правой панели: ретроградный поток в протоке обратной ориентации (синий), ретроградный поток в стволе лёгочной артерии (оранжевый) и выраженная недостаточность клапана лёгочной артерии (красный). Все изображения получены на GE Voluson E10.",
  "group": "Другие ВПС",
  "cards": [
   "chd:ebstein"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Kavanaugh-McHugh A, Zuckerwise LC, Killen SAS, et al.",
   "title": "Management of Ebstein Anomaly in the Current Era: The Story of One Fetus and the Collaboration of Many-A Case Report.",
   "journal": "J Cardiovasc Dev Dis",
   "year": 2024,
   "figure": "Figure 1",
   "pmcid": "PMC11122070",
   "url": "https://doi.org/10.3390/jcdd11050147",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc11122070-f3",
  "file": "img/pmc11122070-f3.jpg",
  "label": "J Cardiovasc Dev Dis 2024, рис. 3",
  "title": "Аномалия Эбштейна: асцит и перикардиальный выпот",
  "titleStatus": "draft",
  "caption": "Echocardiographic sagittal still frame image of the fetal chest and abdomen demonstrating ascites and pericardial effusion (arrows) in the setting of early fetal hydrops at 30 6/7 weeks gestation (GE Voluson E10 Imaging System).",
  "captionRu": "Сагиттальный эхокардиографический стоп-кадр грудной клетки и живота плода: асцит и перикардиальный выпот (стрелки) при начинающейся водянке плода в 30 6/7 недели (GE Voluson E10).",
  "group": "Другие ВПС",
  "cards": [
   "chd:ebstein"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Kavanaugh-McHugh A, Zuckerwise LC, Killen SAS, et al.",
   "title": "Management of Ebstein Anomaly in the Current Era: The Story of One Fetus and the Collaboration of Many-A Case Report.",
   "journal": "J Cardiovasc Dev Dis",
   "year": 2024,
   "figure": "Figure 3",
   "pmcid": "PMC11122070",
   "url": "https://doi.org/10.3390/jcdd11050147",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc11122070-f4",
  "file": "img/pmc11122070-f4.jpg",
  "label": "J Cardiovasc Dev Dis 2024, рис. 4",
  "title": "Аномалия Эбштейна: ретроградный поток в протоке",
  "titleStatus": "draft",
  "caption": "Echocardiographic sagittal still frame image of the fetal thorax with color flow mapping demonstrating retrograde flow in a diminutive ductus arteriosus (arrow). RA = Right Atrium, AAo = Ascending Aorta, LA = Left Atrium, DAo = Descending Aorta (GE Voluson E10 Imaging System).",
  "captionRu": "Сагиттальный эхокардиографический стоп-кадр грудной клетки плода с цветовым картированием: ретроградный поток в узком артериальном протоке (стрелка). RA — правое предсердие, AAo — восходящая аорта, LA — левое предсердие, DAo — нисходящая аорта (GE Voluson E10).",
  "group": "Другие ВПС",
  "cards": [
   "chd:ebstein"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Kavanaugh-McHugh A, Zuckerwise LC, Killen SAS, et al.",
   "title": "Management of Ebstein Anomaly in the Current Era: The Story of One Fetus and the Collaboration of Many-A Case Report.",
   "journal": "J Cardiovasc Dev Dis",
   "year": 2024,
   "figure": "Figure 4",
   "pmcid": "PMC11122070",
   "url": "https://doi.org/10.3390/jcdd11050147",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12338190-f1",
  "file": "img/pmc12338190-f1.jpg",
  "label": "Medicine (Baltimore) 2025, рис. 1",
  "title": "Пентада Кантрелла: эктопия сердца, дефект брюшной стенки",
  "titleStatus": "draft",
  "caption": "Imaging of pentalogy of Cantrell. (A) Fetal chest wall defect with exposed heart; (B) upper abdominal wall defect above the umbilicus with exposed liver; (C) fetal umbilical herniation; (D) the postnatal photograph following induced labor.",
  "captionRu": "Визуализация пентады Кантрелла. (A) Дефект грудной стенки плода с эвентрацией сердца; (B) дефект передней брюшной стенки выше пупка с эвентрацией печени; (C) пупочная грыжа плода; (D) фотография после индуцированных родов.",
  "group": "Другие ВПС",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Peng W, Li L, Yang R, et al.",
   "title": "Prenatal ultrasound diagnosis of pentalogy of Cantrell: A case report.",
   "journal": "Medicine (Baltimore)",
   "year": 2025,
   "figure": "Figure 1",
   "pmcid": "PMC12338190",
   "url": "https://doi.org/10.1097/md.0000000000043674",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12426840-f1",
  "file": "img/pmc12426840-f1.jpg",
  "label": "CASE (Phila) 2025, рис. 1",
  "title": "ТАДЛВ и АВСД, 4CV: общий АВ-клапан, 21 нед",
  "titleStatus": "draft",
  "caption": "Two-dimensional fetal echocardiogram, obtained at 21 weeks of gestation, transverse plane, four-chamber view (A), demonstrates levocardia, two balanced ventricles, and a common atrioventricular valve consistent with an AVSD; transverse plane, three-vessel view superior sweep with color flow Doppler (B) demonstrates four vessels, different color displays of the two venous vessels (opposite direction of flow), a prominent IV (C) with an ascending vein to the left of the PA draining to the IV (D). 4th V, Fourth vessel; LV, left ventricle; RV, right ventricle; SVC, superior vena cava.",
  "captionRu": "Двумерная фетальная эхокардиография в 21 неделю. Поперечная плоскость, четырёхкамерный срез (A): леворасположенное сердце, два сбалансированных желудочка и общий атриовентрикулярный клапан, что соответствует АВСД. Поперечная плоскость, краниальное смещение от среза трёх сосудов с цветовым допплером (B): четыре сосуда, два венозных сосуда окрашены по-разному (противоположное направление потока), выраженная безымянная вена (C), восходящая вена слева от лёгочной артерии впадает в безымянную вену (D). 4th V — четвёртый сосуд; LV — левый желудочек; RV — правый желудочек; SVC — верхняя полая вена.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dzhelepova N, Jones CB",
   "title": "Clues on the Three-Vessel View for Fetal Diagnosis of Supracardiac Total Anomalous Pulmonary Venous Connection.",
   "journal": "CASE (Phila)",
   "year": 2025,
   "figure": "Figure 1",
   "pmcid": "PMC12426840",
   "url": "https://doi.org/10.1016/j.case.2025.04.005",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12426840-f2",
  "file": "img/pmc12426840-f2.jpg",
  "label": "CASE (Phila) 2025, рис. 2",
  "title": "ТАДЛВ, ЦДК и допплер: поток в лёгочной вене, 21 нед",
  "titleStatus": "draft",
  "caption": "Two-dimensional fetal echocardiogram with color flow and pulsed-wave Doppler obtained at 21 weeks of gestation, transverse plane, demonstrates the spectral Doppler display from one presumed pulmonary vein (arrow) with an unclear site of drainage; the spectral Doppler profile is abnormal, as the pattern below the baseline does not demonstrate conventional phasic flow patterns seen with pulmonary veins.",
  "captionRu": "Двумерная фетальная эхокардиография с цветовым и импульсно-волновым допплером в 21 неделю, поперечная плоскость: спектр от предполагаемой лёгочной вены (стрелка) с неясным местом впадения; спектр патологический — кривая ниже изолинии не имеет обычной фазности, характерной для лёгочных вен.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dzhelepova N, Jones CB",
   "title": "Clues on the Three-Vessel View for Fetal Diagnosis of Supracardiac Total Anomalous Pulmonary Venous Connection.",
   "journal": "CASE (Phila)",
   "year": 2025,
   "figure": "Figure 2",
   "pmcid": "PMC12426840",
   "url": "https://doi.org/10.1016/j.case.2025.04.005",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12426840-f3",
  "file": "img/pmc12426840-f3.jpg",
  "label": "CASE (Phila) 2025, рис. 3",
  "title": "ТАДЛВ и АВСД, 4CV: коллектор лёгочных вен, 28 нед",
  "titleStatus": "draft",
  "caption": "Two-dimensional fetal echocardiogram, obtained at 28 weeks of gestation, transverse plane, four-chamber view without (left) and with (right) simultaneous color flow Doppler, demonstrates AVSD (arrow) and, by tilting posteriorly, reveals a small pulmonary venous confluence (PVC; arrow) behind the left atrium. LV, Left ventricle; RV, right ventricle.",
  "captionRu": "Двумерная фетальная эхокардиография в 28 недель, поперечная плоскость, четырёхкамерный срез без (слева) и с (справа) цветовым допплером: АВСД (стрелка); при наклоне датчика кзади виден небольшой коллектор лёгочных вен (PVC; стрелка) позади левого предсердия. LV — левый желудочек; RV — правый желудочек.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dzhelepova N, Jones CB",
   "title": "Clues on the Three-Vessel View for Fetal Diagnosis of Supracardiac Total Anomalous Pulmonary Venous Connection.",
   "journal": "CASE (Phila)",
   "year": 2025,
   "figure": "Figure 3",
   "pmcid": "PMC12426840",
   "url": "https://doi.org/10.1016/j.case.2025.04.005",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12426840-f4",
  "file": "img/pmc12426840-f4.jpg",
  "label": "CASE (Phila) 2025, рис. 4",
  "title": "ТАДЛВ, бикавальный срез: ВПВ шире НПВ, 28 нед",
  "titleStatus": "draft",
  "caption": "Two-dimensional fetal echocardiogram, obtained at 28 weeks of gestation, sagittal plane, bicaval view, demonstrates that the superior vena cava is larger than the inferior vena cava, which suggests drainage of the TAPVC to the RSVC.",
  "captionRu": "Двумерная фетальная эхокардиография в 28 недель, сагиттальная плоскость, бикавальный срез: верхняя полая вена шире нижней, что указывает на дренаж ТАДЛВ в правую ВПВ.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dzhelepova N, Jones CB",
   "title": "Clues on the Three-Vessel View for Fetal Diagnosis of Supracardiac Total Anomalous Pulmonary Venous Connection.",
   "journal": "CASE (Phila)",
   "year": 2025,
   "figure": "Figure 4",
   "pmcid": "PMC12426840",
   "url": "https://doi.org/10.1016/j.case.2025.04.005",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12426840-f5",
  "file": "img/pmc12426840-f5.jpg",
  "label": "CASE (Phila) 2025, рис. 5",
  "title": "ТАДЛВ, сагиттально: коллектор и восходящая вена, 28 нед",
  "titleStatus": "draft",
  "caption": "Two-dimensional fetal echocardiogram, obtained at 28 weeks of gestation, sagittal plane, without (left) and with (right) simultaneous color flow Doppler, demonstrates pulmonary veins joining the confluence, the ascending vein (AV) draining toward the IV, and the right upper pulmonary vein (RUPV) draining directly to the RSVC. PVC, Pulmonary venous connection; SVC, superior vena cava.",
  "captionRu": "Двумерная фетальная эхокардиография в 28 недель, сагиттальная плоскость без (слева) и с (справа) цветовым допплером: лёгочные вены впадают в коллектор, восходящая вена (AV) дренируется в сторону безымянной вены, а правая верхняя лёгочная вена (RUPV) впадает непосредственно в правую ВПВ. PVC — соединение лёгочных вен; SVC — верхняя полая вена.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dzhelepova N, Jones CB",
   "title": "Clues on the Three-Vessel View for Fetal Diagnosis of Supracardiac Total Anomalous Pulmonary Venous Connection.",
   "journal": "CASE (Phila)",
   "year": 2025,
   "figure": "Figure 5",
   "pmcid": "PMC12426840",
   "url": "https://doi.org/10.1016/j.case.2025.04.005",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12564150-f1",
  "file": "img/pmc12564150-f1.jpg",
  "label": "Diagnostics (Basel) 2025, рис. 1",
  "title": "Критический аортальный стеноз, 4CV, 35 нед",
  "titleStatus": "draft",
  "caption": "Four-chamber view in case nr 1 and case nr 2 with critical aortic stenosis, with schematic presentation of functional parameters for the left and right ventricles in fetuses at 35 weeks of pregnancy, with significantly reduced parameters: GS—global strain; FAC—fractional area change; and EF—ejection for left akinetic. Dilated left ventricle with endocardial fibroelastosis for case 2. End-diastole and end-systole are defined in different colors.",
  "captionRu": "Четырёхкамерный срез у случаев 1 и 2 с критическим аортальным стенозом и схематичное представление функциональных параметров левого и правого желудочков у плодов в 35 недель; параметры значительно снижены: GS — глобальная деформация (strain); FAC — фракционное изменение площади; EF — фракция выброса (для акинетичного левого желудочка). В случае 2 — дилатированный левый желудочек с эндокардиальным фиброэластозом. Конец диастолы и конец систолы обозначены разными цветами.",
  "group": "Другие ВПС",
  "cards": [
    "chd:as"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Murlewska J, Witkowski S, Strzelecka I, et al.",
   "title": "Fetal Speckle Tracking Technology for Critical Aortic Stenosis: Advancing Through Innovation.",
   "journal": "Diagnostics (Basel)",
   "year": 2025,
   "figure": "Figure 1",
   "pmcid": "PMC12564150",
   "url": "https://doi.org/10.3390/diagnostics15202591",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc12771062-f1",
  "file": "img/pmc12771062-f1.jpg",
  "label": "Cureus 2025, рис. 1",
  "title": "Аневризма ушка ЛП, 3VV: киста у левого края сердца",
  "titleStatus": "draft",
  "caption": "(A-B) Pre-natal ultrasound scan. A modified long-axis view of the three-vessel view showed the three vessels (SVC, aorta, and MPA) and a large single cystic mass adjacent to the left side of the fetal heart, but it failed to demonstrate communication with the LA.Ao: aortic valve; Cyst: congenital left atrial appendage aneurysm (CLAAA); MPA: main pulmonary artery; RA: right atrium; SVC: superior vena cava; LA: left atrium",
  "captionRu": "(A–B) Пренатальное УЗИ. Модифицированный длинноосевой вариант среза трёх сосудов: три сосуда (ВПВ, аорта и ствол лёгочной артерии) и крупное единичное кистозное образование у левого края сердца плода; сообщение с ЛП не выявлено. Ao — аортальный клапан; Cyst — врождённая аневризма ушка левого предсердия (CLAAA); MPA — ствол лёгочной артерии; RA — правое предсердие; SVC — верхняя полая вена; LA — левое предсердие.",
  "group": "Другие ВПС",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Algonaid OA, Alaskar RS, Altamimi O, et al.",
   "title": "Congenital Left Atrial Appendage Aneurysm: The Role of Prenatal Fetal Echocardiography in Early Recognition.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 1",
   "pmcid": "PMC12771062",
   "url": "https://doi.org/10.7759/cureus.98614",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12771062-f2",
  "file": "img/pmc12771062-f2.jpg",
  "label": "Cureus 2025, рис. 2",
  "title": "Аневризма ушка ЛП: поток из аневризмы в ЛП",
  "titleStatus": "draft",
  "caption": "(A-D) Fetal echocardiography in a long-axis view, tilted cranially from the four-chamber view, showed a single cystic mass adjacent to the left side of the heart representing the CLAAA. Color Doppler demonstrated flow from the CLAAA to the LA (bold white arrow, image D) during diastole when the TV is open, and flow returning to it (bold black arrow, image B) during systole when the TV is closed, with forward flow seen across the Ao. The slim orange arrow indicates the level of the Ao.Ao: aortic valve; CLAAA: congenital left atrial appendage aneurysm; LA: left atrium; RA: right atrium; TV: tricuspid valve",
  "captionRu": "(A–D) Фетальная эхокардиография в длинной оси с краниальным наклоном от четырёхкамерного среза: единичное кистозное образование у левого края сердца — аневризма ушка ЛП. Цветовой допплер: поток из аневризмы в ЛП (жирная белая стрелка, D) в диастолу, когда трикуспидальный клапан открыт, и обратный поток в аневризму (жирная чёрная стрелка, B) в систолу, когда трикуспидальный клапан закрыт; антеградный поток через аорту. Тонкая оранжевая стрелка — уровень аорты. Ao — аортальный клапан; CLAAA — врождённая аневризма ушка левого предсердия; LA — левое предсердие; RA — правое предсердие; TV — трикуспидальный клапан.",
  "group": "Другие ВПС",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Algonaid OA, Alaskar RS, Altamimi O, et al.",
   "title": "Congenital Left Atrial Appendage Aneurysm: The Role of Prenatal Fetal Echocardiography in Early Recognition.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 2",
   "pmcid": "PMC12771062",
   "url": "https://doi.org/10.7759/cureus.98614",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12880957-f1",
  "file": "img/pmc12880957-f1.jpg",
  "label": "Prenat Diagn 2026, рис. 1",
  "title": "СГЛОС, 4CV: четыре типа морфологии предсердий",
  "titleStatus": "draft",
  "caption": "Atrial morphology patterns categorized into four types based on imaging characteristics. The four types (1–4) are displayed with (a) image examples from the fetal cardiac four‐chamber view, (b) short descriptions, and (c) bar‐plot showing distributions among the types. LA, left atrium; RA, right atrium; RV, right ventricle.",
  "captionRu": "Морфология предсердий, разделённая на четыре типа по визуальным признакам. Для каждого типа (1–4) показаны (a) примеры изображений на четырёхкамерном срезе сердца плода, (b) краткие описания и (c) столбчатая диаграмма распределения по типам. LA — левое предсердие; RA — правое предсердие; RV — правый желудочек.",
  "group": "Другие ВПС",
  "cards": [
   "chd:hlhs"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Dannesbo S, Ho G, Seed M, et al.",
   "title": "Fetal Diagnosis of Hypoplastic Left Heart Syndrome With Restrictive Atrial Septum-Atrial Septal Morphology, Associated Lung Disease and Outcomes.",
   "journal": "Prenat Diagn",
   "year": 2026,
   "figure": "FIGURE 1",
   "pmcid": "PMC12880957",
   "url": "https://doi.org/10.1002/pd.70000",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12967494-f1",
  "file": "img/pmc12967494-f1.jpg",
  "label": "Cureus 2026, рис. 1",
  "title": "ккТМА, 4CV: инверсия желудочков",
  "titleStatus": "draft",
  "caption": "Four-chamber viewA. Inversion of the ventricles, with the morphological right ventricle (RV) (thin arrow) positioned on the left; the morphological left ventricle (LV) positioned on the right (white arrow); the left atrium (star) connected to the morphological right ventricle (RV); the right atrium (blue arrow) connected to the morphological left ventricle (LV)B. Pulmonary artery (blue arrow) originating from the morphological left ventricle (LV) (white arrow)C. Aorta (blue arrow) originating from the morphological right ventricle (RV) (white arrow)Maternal right (MR), Maternal left (ML), Fetal right (R), Fetal left (L)",
  "captionRu": "Четырёхкамерный срез. A. Инверсия желудочков: морфологически правый желудочек (RV, тонкая стрелка) расположен слева, морфологически левый (LV) — справа (белая стрелка); левое предсердие (звёздочка) соединено с морфологически правым желудочком, правое предсердие (синяя стрелка) — с морфологически левым. B. Лёгочная артерия (синяя стрелка) отходит от морфологически левого желудочка (белая стрелка). C. Аорта (синяя стрелка) отходит от морфологически правого желудочка (белая стрелка). MR — справа у матери, ML — слева у матери, R — справа у плода, L — слева у плода.",
  "group": "Другие ВПС",
  "cards": [
    "chd:cctga"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Chavhan AR, Sahu J, Mitra K, et al.",
   "title": "Prenatal Diagnosis of Isolated Congenitally Corrected Transposition of the Great Arteries.",
   "journal": "Cureus",
   "year": 2026,
   "figure": "Figure 1",
   "pmcid": "PMC12967494",
   "url": "https://doi.org/10.7759/cureus.103097",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc12967494-f2",
  "file": "img/pmc12967494-f2.jpg",
  "label": "Cureus 2026, рис. 2",
  "title": "ккТМА, ЦДК: ЛА от ЛЖ, аорта от ПЖ",
  "titleStatus": "draft",
  "caption": "Color Doppler imagingA. The pulmonary artery originating from the morphological left ventricle (LV); B. The aorta (white arrow) originating from the morphological right ventricle (RV) (thin arrow)",
  "captionRu": "Цветовое допплеровское картирование. A. Лёгочная артерия отходит от морфологически левого желудочка (LV). B. Аорта (белая стрелка) отходит от морфологически правого желудочка (RV, тонкая стрелка).",
  "group": "Другие ВПС",
  "cards": [
    "chd:cctga"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Chavhan AR, Sahu J, Mitra K, et al.",
   "title": "Prenatal Diagnosis of Isolated Congenitally Corrected Transposition of the Great Arteries.",
   "journal": "Cureus",
   "year": 2026,
   "figure": "Figure 2",
   "pmcid": "PMC12967494",
   "url": "https://doi.org/10.7759/cureus.103097",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc2778174-f1",
  "file": "img/pmc2778174-f1.jpg",
  "label": "Obstet Gynecol Int 2009, рис. 1",
  "title": "АВСД, полная форма, 4CV",
  "titleStatus": "draft",
  "caption": "Apical four-chamber view showing a defect of isolated complete atrioventricular septal defet. AVSD: atrioventricular septal defet; RV: right ventricle; LV: left ventricle.",
  "captionRu": "Апикальный четырёхкамерный срез: изолированная полная форма атриовентрикулярного септального дефекта. AVSD — атриовентрикулярный септальный дефект; RV — правый желудочек; LV — левый желудочек.",
  "group": "Другие ВПС",
  "cards": [
   "chd:avsd",
   "view:4cv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Yıldırım G, Gungorduk K, Yazıcıoğlu F, et al.",
   "title": "Prenatal diagnosis of complete atrioventricular septal defect: perinatal and neonatal outcomes.",
   "journal": "Obstet Gynecol Int",
   "year": 2009,
   "figure": "Figure 1",
   "pmcid": "PMC2778174",
   "url": "https://doi.org/10.1155/2009/958496",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4827237-f1",
  "file": "img/pmc4827237-f1.jpg",
  "label": "Cardiovasc Ultrasound 2016, рис. 1",
  "title": "СГЛОС и норма: конечно-диастолический объём ПЖ",
  "titleStatus": "draft",
  "caption": "Measurement of right ventricular end-diastolic volume in a normal fetus a a fetus with HLHS and visible left ventricular cavity b and a fetus with HLHS and invisible left ventricular cavity c. HLHS: Hypoplastic left heart syndrome",
  "captionRu": "Измерение конечно-диастолического объёма правого желудочка: у нормального плода (a), у плода с СГЛОС и видимой полостью левого желудочка (b) и у плода с СГЛОС без видимой полости левого желудочка (c). HLHS — синдром гипоплазии левых отделов сердца.",
  "group": "Другие ВПС",
  "cards": [
   "chd:hlhs"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang J, Zhou Q, Zhao Y, et al.",
   "title": "Evaluation of right ventricular function in fetal hypoplastic left heart syndrome using spatio-temporal image correlation (STIC).",
   "journal": "Cardiovasc Ultrasound",
   "year": 2016,
   "figure": "Fig. 1",
   "pmcid": "PMC4827237",
   "url": "https://doi.org/10.1186/s12947-016-0056-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4827237-f2",
  "file": "img/pmc4827237-f2.jpg",
  "label": "Cardiovasc Ultrasound 2016, рис. 2",
  "title": "СГЛОС и норма: конечно-систолический объём ПЖ",
  "titleStatus": "draft",
  "caption": "Measurement of right ventricular end-systolic volume in a normal fetus a a fetus with HLHS and visible left ventricular cavity b and a fetus with HLHS and invisible left ventricular cavity c. HLHS: Hypoplastic left heart syndrome",
  "captionRu": "Измерение конечно-систолического объёма правого желудочка: у нормального плода (a), у плода с СГЛОС и видимой полостью левого желудочка (b) и у плода с СГЛОС без видимой полости левого желудочка (c). HLHS — синдром гипоплазии левых отделов сердца.",
  "group": "Другие ВПС",
  "cards": [
   "chd:hlhs"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang J, Zhou Q, Zhao Y, et al.",
   "title": "Evaluation of right ventricular function in fetal hypoplastic left heart syndrome using spatio-temporal image correlation (STIC).",
   "journal": "Cardiovasc Ultrasound",
   "year": 2016,
   "figure": "Fig. 2",
   "pmcid": "PMC4827237",
   "url": "https://doi.org/10.1186/s12947-016-0056-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f2",
  "file": "img/pmc4928259-f2.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 2",
  "title": "ТАДЛВ, 4CV: трубчатая структура за ЛП, 22 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 22-gestational-week fetus diagnosed with TAPVC. In the 4CV, a tubular-like structure was detected between the LA and DAO (a). Gradual rotation of the ultrasound beam; two tiny structures were visualized to drain into the tubular-like structure (b). This was suspected to be TAPVC by screening sonographers under Protocol B, for whom this characteristic sign had been made evident. 4CV, four chamber view; AAO, ascending aorta; DAO, descending aorta; L, left; R, right; LA, left atrium; LV, left ventricle; RA, right atrium; RV, right ventricle; S, spine. The areas indicated by the white arrows depict the tubular-like structure",
  "captionRu": "Эхограммы плода 22 недель с ТАДЛВ. На 4CV между ЛП и нисходящей аортой выявлена трубчатая структура (a). При постепенном повороте датчика видно, как в неё впадают две тонкие структуры (b). Врачи, работавшие по протоколу B, где этот характерный признак был разобран, заподозрили ТАДЛВ. 4CV — четырёхкамерный срез; AAO — восходящая аорта; DAO — нисходящая аорта; L — слева; R — справа; LA — левое предсердие; LV — левый желудочек; RA — правое предсердие; RV — правый желудочек; S — позвоночник. Белые стрелки — трубчатая структура.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tapvr"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 2",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f4",
  "file": "img/pmc4928259-f4.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 4",
  "title": "ТМА, 4CV и выходные тракты, 22 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 22-gestational-week fetus diagnosed with TGA. The 4CV (a) shows four symmetric chambers with no obvious anomalies present. In the left (b) and right (c) outflow tract views, the connections of LV with MPA and RV with AAO are detected, respectively. Correct identification of the AAO and MPA was critical in making the diagnosis, which was accomplished by sonographers under Protocol B but failed under Protocol A. 4CV, four-chamber view; AAO, ascending aorta; DAO, descending aorta; LA, left atrium; LV, left ventricle; MPA, main pulmonary artery; RA, right atrium; RV, right ventricle; S, spine; TGA, transposition of the great arteries. The arrow indicates the bifurcation of the MPA",
  "captionRu": "Эхограммы плода 22 недель с ТМА. На 4CV (a) — четыре симметричные камеры без явных аномалий. На срезах левого (b) и правого (c) выходных трактов выявлено соединение ЛЖ со стволом лёгочной артерии и ПЖ — с восходящей аортой. Ключом к диагнозу было правильное распознавание восходящей аорты и ствола лёгочной артерии: врачи по протоколу B поставили диагноз, по протоколу A — нет. 4CV — четырёхкамерный срез; AAO — восходящая аорта; DAO — нисходящая аорта; LA — левое предсердие; LV — левый желудочек; MPA — ствол лёгочной артерии; RA — правое предсердие; RV — правый желудочек; S — позвоночник; TGA — транспозиция магистральных артерий. Стрелка — бифуркация лёгочного ствола.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 4",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f5",
  "file": "img/pmc4928259-f5.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 5",
  "title": "ккТМА, 4CV: камеры кажутся симметричными, 22 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 22-gestational-week fetus diagnosed with ccTGA. The 4CV (a) showed four symmetric chambers that were considered to be normal by sonographers under Protocol A. However, it was confirmed as atrioventricular discordance by carefully visualizing the position of the atrioventricular valves that insert into the septum. In addition, the left (b) and right (c) outflow tract views substantiate that MPA was connected to morphological LV, while AAO connected to morphological RV. Sequential segmental analysis allowed sonographers under Protocol B to detect this anomaly. 4CV, four-chamber view; AAO, ascending aorta; ccTGA, congenitally corrected transposition of the great arteries; DAO, descending aorta; LA, left atrium; LPA, left pulmonary artery; LV, left ventricle; MPA, main pulmonary artery; RA, right atrium; RPA, right pulmonary artery; RV, right ventricle; S, spine",
  "captionRu": "Эхограммы плода 22 недель с корригированной ТМА. На 4CV (a) — четыре симметричные камеры, которые врачи по протоколу A сочли нормальными. Однако при внимательной оценке мест прикрепления атриовентрикулярных клапанов к перегородке подтверждена атриовентрикулярная дискордантность. Кроме того, на срезах левого (b) и правого (c) выходных трактов видно, что ствол лёгочной артерии соединён с морфологически левым желудочком, а восходящая аорта — с морфологически правым. Последовательный сегментарный анализ позволил врачам по протоколу B выявить порок. 4CV — четырёхкамерный срез; AAO — восходящая аорта; ccTGA — корригированная транспозиция магистральных артерий; DAO — нисходящая аорта; LA — левое предсердие; LPA — левая лёгочная артерия; LV — левый желудочек; MPA — ствол лёгочной артерии; RA — правое предсердие; RPA — правая лёгочная артерия; RV — правый желудочек; S — позвоночник.",
  "group": "Другие ВПС",
  "cards": [
    "chd:cctga"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 5",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc4928259-f6",
  "file": "img/pmc4928259-f6.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 6",
  "title": "Атрезия клапана ЛА, RVOT: утолщённые створки, 24 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 24-gestational-week fetus diagnosed with pulmonary valve atresia. Thickened pulmonary valves (indicated by arrows) were visualized in the right outflow tract view (a) via 2D. However, this anomaly was neglected by the sonographers under Protocol A because the valvular movement was difficult to visualize at times. However, color Doppler resolved this problem by visualizing the retrograde flow in the MPA (b), indicating pulmonary valve atresia. At the same time, no blood flow was detected entering the MPA across the thickened PV. AAO, ascending aorta; MPA, main pulmonary artery; PV, pulmonary valve; RV, right ventricle; S, spine",
  "captionRu": "Эхограммы плода 24 недель с атрезией клапана лёгочной артерии. На срезе выходного тракта ПЖ в 2D видны утолщённые створки клапана (стрелки) (a). Врачи по протоколу A пропустили порок, так как движение створок было трудно оценить. Цветовой допплер решил проблему: ретроградный поток в стволе лёгочной артерии (b) указывал на атрезию клапана. Кровоток через утолщённый клапан в ствол лёгочной артерии не регистрировался. AAO — восходящая аорта; MPA — ствол лёгочной артерии; PV — клапан лёгочной артерии; RV — правый желудочек; S — позвоночник.",
  "group": "Другие ВПС",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 6",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f7",
  "file": "img/pmc4928259-f7.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 7",
  "title": "Дисплазия ТК, 4CV, 24 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 24-gestational-week fetus diagnosed with tricuspid dysplasia. The 4CV was considered to be normal by sonographers under Protocol A because they did not find a thickened tricuspid valve (a). In fact, the RA was a little large in size according to careful observation. Also, the thickened tricuspid valves could be detected after careful scan (b). Color Doppler made it quite easy to detect tricuspid regurgitation, which would direct attention to valvular structural anomalies (c). DAO, descending aorta; LA, left atrium; LV, left ventricle; RA, right atrium; RV, right ventricle; S, spine; TR, tricuspid regurgitation; TV, tricuspid valve. The arrows indicate the thickened valves",
  "captionRu": "Эхограммы плода 24 недель с дисплазией трикуспидального клапана. Врачи по протоколу A сочли 4CV нормальным, так как не увидели утолщения клапана (a). На самом деле при внимательном осмотре ПП было несколько увеличено, а утолщённые створки обнаруживались при тщательном сканировании (b). Цветовой допплер легко выявлял трикуспидальную регургитацию, которая направляет внимание на структурную патологию клапана (c). DAO — нисходящая аорта; LA — левое предсердие; LV — левый желудочек; RA — правое предсердие; RV — правый желудочек; S — позвоночник; TR — трикуспидальная регургитация; TV — трикуспидальный клапан. Стрелки — утолщённые створки.",
  "group": "Другие ВПС",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 7",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f8",
  "file": "img/pmc4928259-f8.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 8",
  "title": "Ловушка, 4CV: ложный ДМЖП (артефакт), 24 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 24-gestational-week fetus in which VSD was falsely suspected. In the 4CV, a small echo drop-out was visualized at the perimembraneous septum, as indicated by the white arrows (a). This was at times easily considered to be a VSD, whereas it was actually an artifact. Color Doppler helped to resolve this problem. No flow signals were identified across the septum in either systolic (b) or diastolic (c) phases",
  "captionRu": "Эхограммы плода 24 недель с ложным подозрением на ДМЖП. На 4CV в перимембранозной части перегородки видно небольшое выпадение эхосигнала (белые стрелки) (a). Его легко принять за ДМЖП, но это артефакт. Помог цветовой допплер: потока через перегородку нет ни в систолу (b), ни в диастолу (c).",
  "group": "Другие ВПС",
  "cards": [
   "chd:vsd",
   "view:4cv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 8",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f9",
  "file": "img/pmc4928259-f9.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 9",
  "title": "Ловушка, 4CV: ложная неполная форма АВСД, 21 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 21-gestational-week fetus in which PAVSD was falsely suspected. In the 4CV, a deficiency of the atrial septem primum was suspected by sonographers under Protocol A, as indicated by the white arrows. It was in actuality the echo of the coronary sinus which could be visualized when a non-standard 4CV was obtained with the section across the atrioventricular groove. These specific signs were mentioned in Protocol B",
  "captionRu": "Эхограммы плода 21 недели с ложным подозрением на неполную форму АВСД. На 4CV врачи по протоколу A заподозрили дефект первичной межпредсердной перегородки (белые стрелки). На самом деле это было эхо коронарного синуса, которое видно, когда нестандартный 4CV проходит через атриовентрикулярную борозду. Эти признаки были разобраны в протоколе B.",
  "group": "Другие ВПС",
  "cards": [
   "chd:avsd",
   "view:4cv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 9",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f2",
  "file": "img/pmc5481875-f2.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 2",
  "title": "ТМА с большим ДМЖП: мультипланарные срезы, 25 нед",
  "titleStatus": "draft",
  "caption": "Multiplanar slicing of TGA in a fetus of 25 gestational weeks. Panels a, b, and c represent three orthogonal planes (A, transverse; B, sagittal; and C, coronal). The cardiac apex in the 4CV was oriented upwards and the reference point (indicated by the green arrow) was placed in the crux of the heart in Panel a (A). Move the reference point to the right ventricle in Panel a. By adjusting the position of the reference point in Panel a, a great artery connecting to the right ventricle could be visualized in Panel b (B). Moving the reference point to the valve (C) and then navigating along the artery (D) in Panel b, we could then confirm that aorta was originated from the right ventricle and the pulmonary artery (characterized by the short trunk with bifurcation) from the left in Panel a. The parallel relationship of the two great arteries was also demonstrated. In addition, a VSD in large size could also be identified. AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle; TGA, transposition of the great arteries; VSD, ventricular septal defect",
  "captionRu": "Мультипланарные срезы при ТМА у плода 25 недель. Панели a, b и c — три ортогональные плоскости (A — поперечная, B — сагиттальная, C — корональная). Верхушка сердца на 4CV направлена вверх, опорная точка (зелёная стрелка) установлена на кресте сердца на панели a (A). Переместите опорную точку в правый желудочек на панели a. Подбирая её положение, на панели b можно вывести магистральную артерию, отходящую от правого желудочка (B). Переместив опорную точку на клапан (C) и пройдя по ходу артерии (D) на панели b, на панели a подтверждаем, что аорта отходит от правого желудочка, а лёгочная артерия (короткий ствол с бифуркацией) — от левого. Показан также параллельный ход двух магистральных артерий. Кроме того, выявлен большой ДМЖП. AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек; TGA — транспозиция магистральных артерий; VSD — дефект межжелудочковой перегородки.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 2",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f3",
  "file": "img/pmc5481875-f3.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 3",
  "title": "DORV: мультипланарные срезы, 26 нед",
  "titleStatus": "draft",
  "caption": "Multiplanar slicing of DORV in a fetus of 26 gestational weeks. Panels a, b, and c represent three orthogonal planes (A, transverse; B, sagittal; and C, coronal). The cardiac apex in the 4CV was oriented upwards and the reference point (indicated by the green arrow) was placed in the crux of the heart in Panel a (A). Move the reference point to the right ventricle in Panel a. By adjusting the position of the reference point in Panel a, a great artery connecting to the right ventricle could be visualized in Panel b (B). Moving the reference point to the valve (C) and then navigating along the artery (D) in Panel b, we could then confirm that aorta and the pulmonary artery (characterized by the short trunk with bifurcation) were both originated from the right ventricle and were coursing in parallel in Panel a. AO, aorta; DORV, double-outlet right ventricle; LV, left ventricle; PA, pulmonary artery; RV, right ventricle",
  "captionRu": "Мультипланарные срезы при DORV у плода 26 недель. Панели a, b и c — три ортогональные плоскости (A — поперечная, B — сагиттальная, C — корональная). Верхушка сердца на 4CV направлена вверх, опорная точка (зелёная стрелка) установлена на кресте сердца на панели a (A). Переместите опорную точку в правый желудочек на панели a. Подбирая её положение, на панели b можно вывести магистральную артерию, отходящую от правого желудочка (B). Переместив опорную точку на клапан (C) и пройдя по ходу артерии (D) на панели b, на панели a подтверждаем, что и аорта, и лёгочная артерия (короткий ствол с бифуркацией) отходят от правого желудочка и идут параллельно. AO — аорта; DORV — двойное отхождение сосудов от правого желудочка; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек.",
  "group": "Другие ВПС",
  "cards": [
   "chd:dorv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 3",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc9675103-f1",
  "file": "img/pmc9675103-f1.jpg",
  "label": "BMC Pregnancy Childbirth 2022, рис. 1",
  "title": "ТФ, LVOT: мальпозиционный ДМЖП, аорта «верхом»",
  "titleStatus": "draft",
  "caption": "Ultrasonographic observation of fetal TOF. A In the left ventricular outflow tract view, a malalignment-type VSD was detected, and the aorta root overrode the ventricular septum. B In the short axis view of great arteries, the conal septum moved anteriorly, and stenosis of the RVOT and PA were identified. C The diameters of branch pulmonary arteries were slightly small but closed to normal. D The typical “double-peak” pattern in systole of spectral Doppler ultrasound in the PA confirmed stenosis of the PA",
  "captionRu": "Эхография ТФ у плода. A — срез выходного тракта ЛЖ: мальпозиционный ДМЖП, корень аорты «сидит верхом» на межжелудочковой перегородке. B — короткая ось магистральных артерий: конусная перегородка смещена кпереди, видны сужение выходного тракта ПЖ и лёгочной артерии. C — диаметры ветвей лёгочной артерии немного уменьшены, но близки к норме. D — типичный «двугорбый» систолический спектр при импульсно-волновом допплере в лёгочной артерии подтверждает её стеноз.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof",
   "view:lvot"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Gou Z, Zhou Y, Jia H, et al.",
   "title": "Prenatal diagnosis and mRNA profiles of fetal tetralogy of Fallot.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2022,
   "figure": "Fig. 1",
   "pmcid": "PMC9675103",
   "url": "https://doi.org/10.1186/s12884-022-05190-0",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc6687652-f2",
  "file": "img/pmc6687652-f2.jpg",
  "label": "Mol Genet Genomic Med 2019, рис. 2",
  "title": "ТФ: узкая ЛА, широкая аорта «верхом», ДМЖП",
  "titleStatus": "draft",
  "caption": "Echocardiographic images of the second fetus (Figure 1. III-3) demonstrate pulmonary artery stenosis (a, b) and aortic overriding and ventricular septal defects (c, d). AO, aorta; DA, ductus arteriosus; DAO, descending aorta; LA, left atrium; LV, left ventricle; PA, pulmonary artery; RV, right ventricle",
  "captionRu": "Эхограммы плода с ТФ: стеноз лёгочной артерии — узкая ЛА рядом с широкой аортой (a, b; на b — допплер в ЛА); декстропозиция аорты («аорта верхом») и ДМЖП (c, d; на d — ЦДК). AO — аорта, DA — артериальный проток, DAO — нисходящая аорта, LA — левое предсердие, LV — левый желудочек, PA — лёгочная артерия, RV — правый желудочек.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Chen W, Li X, Sun L, et al.",
   "title": "A rare mosaic 22q11.2 microdeletion identified in a Chinese family with recurrent fetal conotruncal defects.",
   "journal": "Mol Genet Genomic Med",
   "year": 2019,
   "figure": "Figure 2",
   "pmcid": "PMC6687652",
   "url": "https://doi.org/10.1002/mgg3.847",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc8875090-f3",
  "file": "img/pmc8875090-f3.jpg",
  "label": "Medicina 2022, рис. 3",
  "title": "ТФ с атрезией ЛА, 3VT: один широкий сосуд",
  "titleStatus": "draft",
  "caption": "Abnormal 3VT in a case of tetralogy of Fallot: there is a large aorta, and the pulmonary artery cannot be identified. Ao, aorta; RSVC, right superior vena cava; Tr, trachea (images from personal collection).",
  "captionRu": "Патологический срез трёх сосудов и трахеи (3VT) при ТФ с атрезией лёгочной артерии (крайний вариант ТФ, а не типичная её форма): широкая аорта, лёгочная артерия не определяется, поэтому вместо «V» виден только один широкий сосуд. Ao — аорта; RSVC — правая верхняя полая вена; Tr — трахея (снимки из личного архива авторов). Об атрезии лёгочной артерии сказано в тексте статьи, в подписи авторов этого нет.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Gireadă R, Socolov D, Mihălceanu E, et al.",
   "title": "The Additional Role of the 3-Vessels and Trachea View in Screening for Congenital Heart Disease.",
   "journal": "Medicina (Kaunas)",
   "year": 2022,
   "figure": "Figure 3",
   "pmcid": "PMC8875090",
   "url": "https://doi.org/10.3390/medicina58020262",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc10706830-f18",
  "file": "img/pmc10706830-f18.jpg",
  "label": "Diagnostics 2023, рис. 18",
  "title": "ТФ: девять стандартных срезов, ЦДК",
  "titleStatus": "draft",
  "caption": "Fetal Intelligent Navigation Echocardiography (FINE), also known as “5D Heart”, in a case of tetralogy of Fallot. Note the small pulmonary artery in the three vessels and trachea view and the overriding of the aorta in the left ventricle outflow tract view (red arrows). A or Ao, aorta; P, pulmonary artery; LV, left ventricle; LA, left atrium; LV, left ventricle; RV, right ventricle; VSD, ventricular septal defect; DA, ductus arteriosus; SVC or S, superior vena cava; IVC, inferior vena cava; Trans. Ao, transverse aorta; Desc. Aorta, descending aorta; RVOT, right ventricle outflow tract.",
  "captionRu": "FINE («5D Heart») при ТФ: автоматическая реконструкция девяти стандартных срезов эхокардиографии плода (ЦДК). Обратите внимание на узкую лёгочную артерию в срезе трёх сосудов и трахеи и на аорту «верхом» в срезе выходного тракта левого желудочка (красные стрелки). A, Ao — аорта; P, PA — лёгочная артерия; RV, LV — правый и левый желудочки; RA, LA — правое и левое предсердия; VSD — ДМЖП; DA — артериальный проток; S, SVC и IVC — верхняя и нижняя полые вены; Trans. Ao — поперечная часть дуги аорты; Desc. Aorta — нисходящая аорта.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Magioli Bravo-Valenzuela NJ, Malho AS, Nieblas CO, et al.",
   "title": "Evolution of Fetal Cardiac Imaging over the Last 20 Years.",
   "journal": "Diagnostics (Basel)",
   "year": 2023,
   "figure": "Figure 18",
   "pmcid": "PMC10706830",
   "url": "https://doi.org/10.3390/diagnostics13233509",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc7909126-f1",
  "file": "img/pmc7909126-f1.jpg",
  "label": "Medicine 2021, рис. 1",
  "title": "Правый изомеризм: НПВ и аорта справа, единый желудочек",
  "titleStatus": "draft",
  "caption": "2D image. (A) IVC and descending AO on the right side. The stomach was near the midline; (B) Intracardiac anomalies included a single atrium, single ventricle and common atrioventricular valve; (C) Double outlet right ventricle; (D) Three vessel and trachea view showing the aortic arch and the ductus arteriosus were located on the right side of the trachea and a persistent left superior vena cava; (E) The aortic arch and ductus arteriosus on the right side of the trachea, aortic arch dysplasia; (F) The left innominate artery originated as the most proximal branch of the aortic arch, followed by the RCCA and RSA, and the LIA, branched LCCA and LSA. (DAO = descending aorta, IVC = inferior vena cava, LB = left principal bronchus, LCCA = left common carotid artery, LIA = left innominate artery, LSA = left subclavian artery, LSVC = left superior vena cava, PA = pulmonary artery, RAA = right aortic arch, RB = right principal bronchus, RCCA = right common carotid artery, RDA = right ductus arteriosus, RSA = right subclavian artery, RV = right ventricle, SA = single atrium, SV = single ventricle, SVC = superior vena cava, T = trachea, TB = trachea bronchus).",
  "captionRu": "Правый изомеризм (изомерия правого предсердия), двухмерный режим. (A) НПВ и нисходящая аорта расположены справа, желудок — около средней линии. (B) Внутрисердечные аномалии: единое предсердие, единый желудочек и общий атриовентрикулярный клапан. (C) Двойное отхождение магистральных сосудов от правого желудочка. (D) Срез трёх сосудов и трахеи (3VT): дуга аорты и артериальный проток справа от трахеи, персистирующая левая верхняя полая вена. (E) Дуга аорты и артериальный проток справа от трахеи, дисплазия дуги аорты. (F) Первой (самой проксимальной) ветвью дуги аорты отходит левая безымянная артерия, затем правая общая сонная и правая подключичная артерии; от левой безымянной артерии отходят левая общая сонная и левая подключичная артерии. DAO — нисходящая аорта; IVC — нижняя полая вена; LB — левый главный бронх; LCCA — левая общая сонная артерия; LIA — левая безымянная артерия; LSA — левая подключичная артерия; LSVC — левая верхняя полая вена; PA — лёгочная артерия; RAA — правая дуга аорты; RB — правый главный бронх; RCCA — правая общая сонная артерия; RDA — правый артериальный проток; RSA — правая подключичная артерия; RV — правый желудочек; SA — единое предсердие; SV — единый желудочек; SVC — верхняя полая вена; T — трахея; TB — трахеальный бронх.",
  "group": "Другие ВПС",
  "cards": [
   "chd:heterotaxy"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Yang L, Zhou L, Chen L.",
   "title": "Right atrial isomerism diagnosed by STIC-HD live flow and autopsy: A case report.",
   "journal": "Medicine (Baltimore)",
   "year": 2021,
   "pmcid": "PMC7909126",
   "url": "https://doi.org/10.1097/MD.0000000000024912",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 1"
  }
 },
 {
  "id": "pmc7909126-f2",
  "file": "img/pmc7909126-f2.jpg",
  "label": "Medicine 2021, рис. 2",
  "title": "Правый изомеризм: супракардиальный ТАДЛВ",
  "titleStatus": "draft",
  "caption": "STIC-HD live flow (A) The PV drained into the CPVC, and the CPVC connected to the superior vena cava, indicating supra-cardiac TAPVC; (B) IVC and descending AO on the right side; the ductus venosus ran from the umbilical vein to the IVC, the hepatic vein drained into the IVC. (CPV = common pulmonary vein, DAO = descending aorta, DV = ductus venosus, HV = hepatic vein, IVC = inferior vena cava, MRA = morphological right atrium, PV = pulmonary vein).",
  "captionRu": "Тот же плод с правым изомеризмом, STIC-HDlive flow. (A) Лёгочные вены впадают в общий коллектор лёгочных вен (CPVC), который соединяется с верхней полой веной, — супракардиальный тотальный аномальный дренаж лёгочных вен. (B) НПВ и нисходящая аорта справа; венозный проток идёт от пупочной вены к НПВ, печёночная вена впадает в НПВ. CPV — общая лёгочная вена; DAO — нисходящая аорта; DV — венозный проток; HV — печёночная вена; IVC — нижняя полая вена; MRA — морфологически правое предсердие; PV — лёгочная вена.",
  "group": "Другие ВПС",
  "cards": [
   "chd:heterotaxy"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Yang L, Zhou L, Chen L.",
   "title": "Right atrial isomerism diagnosed by STIC-HD live flow and autopsy: A case report.",
   "journal": "Medicine (Baltimore)",
   "year": 2021,
   "pmcid": "PMC7909126",
   "url": "https://doi.org/10.1097/MD.0000000000024912",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 2"
  }
 },
 {
  "id": "pmc13376255-f2",
  "file": "img/pmc13376255-f2.jpg",
  "label": "Front Med 2026, рис. 2",
  "title": "Коарктация аорты: узкая извитая дуга, две ВПВ",
  "titleStatus": "draft",
  "caption": "CoA prenatal ultrasound and postnatal imaging. (A) The pulmonary artery is larger than the aorta, and the superior vena cava are double. (B) The aortic arch is tortuous, rigid, and narrow. (C) Preoperative ultrasound showed narrowing of the descending aorta. (D) Preoperative CTA showed narrowing of the descending aorta. (E) Postoperative ultrasound showed residual obstruction in the descending aorta. (F) Postoperative follow-up CT three-dimensional reconstruction of residual obstruction in the descending aorta.",
  "captionRu": "Коарктация аорты: пренатальное УЗИ и постнатальная визуализация. (A) Лёгочная артерия шире аорты, верхних полых вен две. (B) Дуга аорты извитая, ригидная и узкая. (C) Предоперационное УЗИ: сужение нисходящей аорты. (D) Предоперационная КТ-ангиография: сужение нисходящей аорты. (E) Послеоперационное УЗИ: остаточная обструкция нисходящей аорты. (F) Контрольная КТ после операции, трёхмерная реконструкция: остаточная обструкция нисходящей аорты. Пренатальные снимки — панели A и B, панели C–F получены после рождения. [Примечание к черновику: значок лупы сайта PMC в правом верхнем углу снимка (панель C) закрашен, изображение снимка не менялось.]",
  "group": "Другие ВПС",
  "cards": [
   "chd:coa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Li H, Chen J, Ling W, et al.",
   "title": "Utility of prenatal ultrasound in diagnosis and prognosis of aortic arch obstruction: a 10-year single-center retrospective study.",
   "journal": "Front Med (Lausanne)",
   "year": 2026,
   "pmcid": "PMC13376255",
   "url": "https://doi.org/10.3389/fmed.2026.1736882",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 2"
  }
 },
 {
  "id": "pmc13376255-f3",
  "file": "img/pmc13376255-f3.jpg",
  "label": "Front Med 2026, рис. 3",
  "title": "Перерыв дуги аорты, тип A",
  "titleStatus": "draft",
  "caption": "IAA Type A Prenatal Ultrasound and Postnatal Imaging. (A) The left and right heart proportions are basically symmetrical. (B) The pulmonary artery is significantly larger than the aorta, and the internal diameter of the aorta is slightly smaller than that of the superior vena cava. (C) The aortic arch gives off the left subclavian artery and then breaks continuity with the descending aorta. (D) Postpartum echocardiogram, arrow indicates interruption location. (E) Postpartum CTA imaging, with arrows indicating the location of the interruption. (F) Postpartum CTA three-dimensional reconstruction.",
  "captionRu": "Перерыв дуги аорты, тип A: пренатальное УЗИ и постнатальная визуализация. (A) Правые и левые отделы сердца практически симметричны. (B) Лёгочная артерия значительно шире аорты, внутренний диаметр аорты немного меньше диаметра верхней полой вены. (C) Дуга аорты отдаёт левую подключичную артерию, после чего теряет непрерывность с нисходящей аортой. (D) Эхокардиография после рождения, стрелка — место перерыва. (E) КТ-ангиография после рождения, стрелки — место перерыва. (F) Трёхмерная реконструкция КТ-ангиографии после рождения. Пренатальные снимки — панели A–C. [Примечание к черновику: значок лупы сайта PMC в правом верхнем углу снимка (панель C) закрашен, изображение снимка не менялось.]",
  "group": "Другие ВПС",
  "cards": [
   "chd:iaa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Li H, Chen J, Ling W, et al.",
   "title": "Utility of prenatal ultrasound in diagnosis and prognosis of aortic arch obstruction: a 10-year single-center retrospective study.",
   "journal": "Front Med (Lausanne)",
   "year": 2026,
   "pmcid": "PMC13376255",
   "url": "https://doi.org/10.3389/fmed.2026.1736882",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 3"
  }
 },
 {
  "id": "pmc13376255-f4",
  "file": "img/pmc13376255-f4.jpg",
  "label": "Front Med 2026, рис. 4 (A–C)",
  "title": "Перерыв дуги аорты, тип B",
  "titleStatus": "draft",
  "caption": "IAA Type B prenatal ultrasound and postpartum local pathological anatomy. (A) The pulmonary artery is significantly enlarged, and the diameter of the aorta is smaller than that of the pulmonary artery. (B) The ascending aorta is discontinuous with the descending aorta after it has given rise to two branches. (C) The left subclavian artery is connected to the descending aorta. (D–F) Following induced abortion, local pathological findings revealed malformation of the ascending aorta. After the ascending aorta gives rise to the right common carotid artery and the left common carotid artery, it loses continuity with the descending aorta. The right subclavian artery connects to the pulmonary artery, and double superior vena cavae are visible.",
  "captionRu": "Перерыв дуги аорты, тип B: пренатальное УЗИ. (A) Лёгочная артерия значительно расширена, диаметр аорты меньше диаметра лёгочной артерии. (B) Восходящая аорта после отхождения двух ветвей теряет непрерывность с нисходящей аортой. (C) Левая подключичная артерия соединяется с нисходящей аортой. (D–F, в приложении не показаны) После прерывания беременности при патологоанатомическом исследовании выявлен порок развития восходящей аорты: после отхождения правой и левой общих сонных артерий она теряет непрерывность с нисходящей аортой; правая подключичная артерия соединяется с лёгочной артерией, видны две верхние полые вены. [Примечание к черновику: в приложение взят только верхний ряд рисунка (A–C, УЗИ); фотографии вскрытия D–F отрезаны. Значок лупы сайта PMC в правом верхнем углу (панель C) закрашен, изображение снимка не менялось.]",
  "group": "Другие ВПС",
  "cards": [
   "chd:iaa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Li H, Chen J, Ling W, et al.",
   "title": "Utility of prenatal ultrasound in diagnosis and prognosis of aortic arch obstruction: a 10-year single-center retrospective study.",
   "journal": "Front Med (Lausanne)",
   "year": 2026,
   "pmcid": "PMC13376255",
   "url": "https://doi.org/10.3389/fmed.2026.1736882",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 4"
  }
 },
 {
  "id": "pmc13376255-f5",
  "file": "img/pmc13376255-f5.jpg",
  "label": "Front Med 2026, рис. 5",
  "title": "Перерыв дуги аорты, тип C",
  "titleStatus": "draft",
  "caption": "IAA Type C Prenatal Ultrasound. (A) The left and right heart proportions are basically symmetrical. (B,C) The pulmonary artery is significantly larger than the aorta, and the internal diameter of the aorta is slightly smaller than that of the superior vena cava. (D,E) The aortic arch continues only as the innominate artery. (F) The left common carotid artery and left subclavian artery connect to the descending aorta via the arterial duct.",
  "captionRu": "Перерыв дуги аорты, тип C: пренатальное УЗИ. (A) Правые и левые отделы сердца практически симметричны. (B, C) Лёгочная артерия значительно шире аорты, внутренний диаметр аорты немного меньше диаметра верхней полой вены. (D, E) Дуга аорты продолжается только безымянной артерией. (F) Левая общая сонная и левая подключичная артерии соединяются с нисходящей аортой через артериальный проток. [Примечание к черновику: значок лупы сайта PMC в правом верхнем углу снимка (панель C) закрашен, изображение снимка не менялось.]",
  "group": "Другие ВПС",
  "cards": [
   "chd:iaa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Li H, Chen J, Ling W, et al.",
   "title": "Utility of prenatal ultrasound in diagnosis and prognosis of aortic arch obstruction: a 10-year single-center retrospective study.",
   "journal": "Front Med (Lausanne)",
   "year": 2026,
   "pmcid": "PMC13376255",
   "url": "https://doi.org/10.3389/fmed.2026.1736882",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
   "figure": "Figure 5"
  }
 },
 {
  "id": "pmc10706830-f19",
  "file": "img/pmc10706830-f19.jpg",
  "label": "Diagnostics 2023, рис. 19",
  "title": "ТФ с атрезией ЛА: аорта «верхом», ретроградный поток в протоке",
  "titleStatus": "draft",
  "caption": "Tetralogy of Fallot with pulmonary atresia using Spatiotemporal Image Correlation with HDlive Flow Silhouette technique. Note the overriding of the aorta and the retrograde flow from the ductus arteriosus to the pulmonary artery (= pulmonary atresia). L, left side; R, right side; RV, right ventricle; LV, left ventricle; Ao, aorta; PA, pulmonary artery.",
  "captionRu": "ТФ с атрезией лёгочной артерии: STIC в режиме HDlive Flow Silhouette. Видны аорта «верхом» и ретроградный кровоток из артериального протока в лёгочную артерию (= атрезия ЛА, дуктус-зависимый лёгочный кровоток). L — слева, R — справа, RV — правый желудочек, LV — левый желудочек, Ao — аорта, PA — лёгочная артерия.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Magioli Bravo-Valenzuela NJ, Malho AS, Nieblas CO, et al.",
   "title": "Evolution of Fetal Cardiac Imaging over the Last 20 Years.",
   "journal": "Diagnostics (Basel)",
   "year": 2023,
   "figure": "Figure 19",
   "pmcid": "PMC10706830",
   "url": "https://doi.org/10.3390/diagnostics13233509",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc8604842-f4",
  "file": "img/pmc8604842-f4.jpg",
  "label": "Int J Cardiovasc Imaging 2021, рис. 4",
  "title": "ТФ с правой дугой аорты, 20 нед",
  "titleStatus": "draft",
  "caption": "Transverse views of the upper mediastinum in a 20-week gestational-age fetus with RAA and type 2 AD. The gray-scale image (a) shows the transverse AA to the right of the trachea. To the left of the proximal AA, a cross section of the AD is seen. The white arrow indicates the lower portion of the brachiocephalic artery from which the AD originates. With color flow mapping and a low scale setting (b), the AD is color-coded despite the unfavorable alignment with the ultrasound beam. The cartoon (c) allows better appreciation of the relationships between the AD and the confluence of the pulmonary arteries underneath, in light blue. This example was associated with TOF and severe obstruction to the pulmonary outflow. d Neonatal aortography, in anterior–posterior projection, in the same case as in a and b. This image shows the left-sided brachiocephalic artery with RAA. From the lower portion of this artery, the AD runs on a vertical plane and with slightly arched course to join the confluence of the pulmonary arteries inferiorly. The white dotted line indicates the level of section planes shown in Fig. 4a, b. AAO ascending aorta, BCA brachiocephalic artery, DAO descending aorta, L left, LCCA left common carotid artery, LSA left subclavian artery, PAs confluence of pulmonary arteries, R right, SVC superior vena cava, T trachea",
  "captionRu": "Поперечные срезы верхнего средостения, 20 недель: правая дуга аорты и артериальный проток 2-го типа при ТФ с тяжёлой обструкцией выхода в лёгочную артерию. (a) Серая шкала: поперечная дуга аорты справа от трахеи; слева от проксимальной части дуги — поперечное сечение протока; белая стрелка — нижний отдел брахиоцефальной артерии, от которого отходит проток. (b) ЦДК с низкой шкалой скоростей: проток прокрашивается, несмотря на неблагоприятный угол. (c) Схема: проток и конфлюенс лёгочных артерий (голубой) под ним. (d) Аортография новорождённого (прямая проекция), тот же случай: левая брахиоцефальная артерия при правой дуге; от её нижнего отдела проток идёт вертикально к конфлюенсу лёгочных артерий; пунктир — уровень срезов a, b. AAO — восходящая аорта, BCA — брахиоцефальная артерия, DAO — нисходящая аорта, LCCA — левая общая сонная артерия, LSA — левая подключичная артерия, PAs — конфлюенс лёгочных артерий, SVC — верхняя полая вена, T — трахея.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof",
   "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Chiappa E, Ridolfi C, Cordisco A, et al.",
   "title": "The multiform sonographic spectrum of arterial duct in right aortic arch.",
   "journal": "Int J Cardiovasc Imaging",
   "year": 2021,
   "figure": "Fig. 4",
   "pmcid": "PMC8604842",
   "url": "https://doi.org/10.1007/s10554-021-02325-w",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
 },
 {
  "id": "pmc5481875-f4",
  "file": "img/pmc5481875-f4.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 4",
  "title": "ТФ: мультипланарные срезы, 24 нед",
  "titleStatus": "draft",
  "caption": "Multiplanar slicing of TOF in a fetus of 24 gestational weeks. Panels a, b, and c represent three orthogonal planes (A, transverse; B, sagittal; and C, coronal). The cardiac apex in the 4CV was oriented upwards and the reference point (indicated by the green arrow) was placed in the crux of the heart in Panel a (A). Move the reference point to the position of the outflow tracts (at the basal part of the ventricles, near the crux of the heart) in Panel a. By adjusting the position of the reference point in Panel a, a great artery could be visualized in Panel b (B). Moving the reference point to the valve (C) and then navigating along the artery (D) in Panel b, we could then confirm that aorta was originated from both left and right ventricles in Panel a. A large-sized VSD could also be identified. Navigating the reference point further along aorta (E) in Panel b, we could visualize that the pulmonary artery (characterized by the short trunk with bifurcation) was originated from the right ventricle with a thickened valve in Panel a. AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle; TOF, tetralogy of Fallot; VSD, ventricular septal defect",
  "captionRu": "Мультипланарные срезы при ТФ у плода 24 недель. Панели a, b и c — три ортогональные плоскости (A — поперечная, B — сагиттальная, C — корональная). Верхушка сердца на 4CV направлена вверх, опорная точка (зелёная стрелка) установлена на кресте сердца на панели a (A). Переместите опорную точку к выходным трактам (базальный отдел желудочков у креста сердца) на панели a. Подбирая её положение, на панели b можно вывести магистральную артерию (B). Переместив опорную точку на клапан (C) и пройдя по ходу артерии (D) на панели b, на панели a подтверждаем, что аорта отходит от обоих желудочков. Выявлен также большой ДМЖП. Продвигая опорную точку дальше по аорте (E) на панели b, на панели a видим, что лёгочная артерия (короткий ствол с бифуркацией) отходит от правого желудочка и имеет утолщённый клапан. AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек; TOF — тетрада Фалло; VSD — дефект межжелудочковой перегородки.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 4",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f5",
  "file": "img/pmc5481875-f5.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 5",
  "title": "ОАС: мультипланарные срезы, 28 нед",
  "titleStatus": "draft",
  "caption": "Multiplanar slicing of TCA in a fetus of 28 gestational weeks. Panels a, b, and c represent three orthogonal planes (A, transverse; B, sagittal; and C, coronal). The cardiac apex in the 4CV was oriented upwards and the reference point (indicated by the green arrow) was placed in the crux of the heart in Panel a (A). Move the reference point to the position of the outflow tracts (at the basal part of the ventricles, near the crux of the heart) in Panel a. By adjusting the position of the reference point in Panel a, a great artery could be visualized in Panel b. A VSD could also be identified (B). Moving the reference point to the valve (C) and then navigating along the artery (D) in Panel b, we could then confirm that only one great artery arising from both ventricles (mainly from the right ventricle) in Panel a. This great artery is aorta. The pulmonary artery was visualized arising from the root of aorta in Panel a. AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle; TCA, truncus arteriosus; VSD, ventricular septal defect",
  "captionRu": "Мультипланарные срезы при общем артериальном стволе у плода 28 недель. Панели a, b и c — три ортогональные плоскости (A — поперечная, B — сагиттальная, C — корональная). Верхушка сердца на 4CV направлена вверх, опорная точка (зелёная стрелка) установлена на кресте сердца на панели a (A). Переместите опорную точку к выходным трактам (базальный отдел желудочков у креста сердца) на панели a. Подбирая её положение, на панели b можно вывести магистральную артерию; выявлен также ДМЖП (B). Переместив опорную точку на клапан (C) и пройдя по ходу артерии (D) на панели b, на панели a подтверждаем, что от обоих желудочков (преимущественно от правого) отходит только одна магистральная артерия. Авторы называют её аортой. Лёгочная артерия отходит от корня этого сосуда на панели a. AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек; TCA — общий артериальный ствол; VSD — дефект межжелудочковой перегородки.",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 5",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f6",
  "file": "img/pmc5481875-f6.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 6",
  "title": "ТМА и норма, 4D: ход магистральных артерий",
  "titleStatus": "draft",
  "caption": "Detection of great arteries alignment in TGA and normal fetuses using 4D volumes with color flow information. In a 24-gestational-week fetus with TGA (a), parallel great arteries were clearly identified by the 4D rendered image. The pulmonary artery was originated from the left ventricle while the right ventricle gave off the aorta. In a normal fetus (b) of similar gestational age, the 4D rendered image demonstrated that the two great arteries were orthogonal to each other originating from each ventricle. AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle; TGA, transposition of the great arteries",
  "captionRu": "Оценка взаиморасположения магистральных артерий при ТМА и в норме по 4D-объёмам с цветовым картированием. У плода 24 недель с ТМА (a) на 4D-реконструкции отчётливо видны параллельные магистральные артерии: лёгочная артерия отходит от левого желудочка, аорта — от правого. У нормального плода того же срока (b) на 4D-реконструкции две магистральные артерии перекрещиваются под прямым углом и отходят каждая от своего желудочка. AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек; TGA — транспозиция магистральных артерий.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 6",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f7",
  "file": "img/pmc5481875-f7.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 7",
  "title": "ТФ, 4D: аорта над обоими желудочками, 24 нед",
  "titleStatus": "draft",
  "caption": "Detection of TOF in a fetus of 24 gestational weeks using 4D volumes with color flow information. The 4D rendered image clearly showed that the large in sized aorta was connected to both ventricles (a). Another image showed the stenosis pulmonary artery was connected to the right ventricle (b). AO, aorta; LV, left ventricle; PA, pulmonary artery; RV, right ventricle; TOF, tetralogy of Fallot",
  "captionRu": "Выявление ТФ у плода 24 недель по 4D-объёмам с цветовым картированием. На 4D-реконструкции отчётливо видно, что расширенная аорта соединена с обоими желудочками (a). На другом изображении — стенозированная лёгочная артерия, соединённая с правым желудочком (b). AO — аорта; LV — левый желудочек; PA — лёгочная артерия; RV — правый желудочек; TOF — тетрада Фалло.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tof"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 7",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5481875-f8",
  "file": "img/pmc5481875-f8.jpg",
  "label": "Cardiovasc Ultrasound 2017, рис. 8",
  "title": "ОАС, 4D: один сосуд от обоих желудочков, 28 нед",
  "titleStatus": "draft",
  "caption": "Detection of TCA in a fetus of 28 gestational weeks using 4D volumes with color flow information. The 4D rendered image clearly showed that a large in sized great artery(aorta) was originated from both ventricles. The main pulmonary artery was connected to the root of aorta. AO, aorta; LPA, left pulmonary artery; MPA, main pulmonary artery; RPA, right pulmonary artery; TCA, truncus arteriosus",
  "captionRu": "Выявление общего артериального ствола у плода 28 недель по 4D-объёмам с цветовым картированием. На 4D-реконструкции отчётливо видно, что крупная магистральная артерия (по авторам — аорта) отходит от обоих желудочков. Ствол лёгочной артерии соединён с корнем этого сосуда. AO — аорта; LPA — левая лёгочная артерия; MPA — ствол лёгочной артерии; RPA — правая лёгочная артерия; TCA — общий артериальный ствол.",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang Y, Fan M, Siddiqui FA, et al.",
   "title": "Prenatal screening of fetal ventriculoarterial connections: benefits of 4D technique in fetal heart imaging.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2017,
   "figure": "Fig. 8",
   "pmcid": "PMC5481875",
   "url": "https://doi.org/10.1186/s12947-017-0108-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5701355-f1",
  "file": "img/pmc5701355-f1.jpg",
  "label": "BMC Pregnancy Childbirth 2017, рис. 1",
  "title": "Гетеротаксия, Situs: сердце слева, желудок справа",
  "titleStatus": "draft",
  "caption": "US show a fetus at the gestational age of 21.1 weeks with levocardia. The heart is located in the normal levo position with a left-sided cardiac apex (shown on a). The stomach is located in the right side of the abdomen (shown in b)",
  "captionRu": "УЗИ плода 21,1 недели с леворасположенным сердцем. Сердце в обычном левом положении, верхушка слева (a). Желудок расположен в правой половине живота (b).",
  "group": "Другие ВПС",
  "cards": [
   "view:situs"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Wang X, Shi Y, Zeng S, et al.",
   "title": "Comparing levocardia and dextrocardia in fetuses with heterotaxy syndrome: prenatal features, clinical significance and outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2017,
   "figure": "Fig. 1",
   "pmcid": "PMC5701355",
   "url": "https://doi.org/10.1186/s12884-017-1579-y",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5701355-f2",
  "file": "img/pmc5701355-f2.jpg",
  "label": "BMC Pregnancy Childbirth 2017, рис. 2",
  "title": "Гетеротаксия, Situs: декстрокардия, желудок слева",
  "titleStatus": "draft",
  "caption": "US shows a fetus at the gestational age of 22.7 weeks with dextrocardia. The heart is located in the right hemithorax with the heart axis directed to the right and caudad (shown on a). The stomach is located in the left side of the abdomen (shown in b)",
  "captionRu": "УЗИ плода 22,7 недели с декстрокардией. Сердце в правой половине грудной клетки, ось сердца направлена вправо и каудально (a). Желудок расположен в левой половине живота (b). [Примечание редактора: буквы панелей в подписи переставлены. На снимке желудок (sto) показан на панели A, сердце (H) — на панели B.]",
  "group": "Другие ВПС",
  "cards": [
   "view:situs"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Wang X, Shi Y, Zeng S, et al.",
   "title": "Comparing levocardia and dextrocardia in fetuses with heterotaxy syndrome: prenatal features, clinical significance and outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2017,
   "figure": "Fig. 2",
   "pmcid": "PMC5701355",
   "url": "https://doi.org/10.1186/s12884-017-1579-y",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc6824646-f1",
  "file": "img/pmc6824646-f1.jpg",
  "label": "Medicine (Baltimore) 2019, рис. 1",
  "title": "АЛА с интактной МЖП: классификация, типы I–III",
  "titleStatus": "draft",
  "caption": "The diagnostic classification of pulmonary atresia with intact ventricular septum. (A) Type I—pulmonary atresia (narrow), the presence of right ventricular inlet portion, trabecular portion and infundibulum portion, the absence of venticulo-coronary artery communication; (B) Type II—pulmonary atresia (narrow), the absence of right ventricular trabecular portion, the presence of right ventricular inlet portion and infundibulum portion but the cavity is small, the absence of venticulo-coronary artery communication; (C) Type III—pulmonary atresia (narrow), the absence of right ventricular trabecular portion and infundibulum, only a small inlet portion, venticulo-coronary artery communication (circle in the right ventricular myocardium indicates sinusoids ). A = left atrium, AO = aorta, LV = left ventricle, PA = pulmonary atresia, RA = right atrium, RV = right ventricle.",
  "captionRu": "Диагностическая классификация атрезии лёгочной артерии с интактной межжелудочковой перегородкой. (A) Тип I — атрезия лёгочной артерии (сужение); присутствуют приточный, трабекулярный и инфундибулярный отделы правого желудочка, вентрикулокоронарных сообщений нет. (B) Тип II — атрезия лёгочной артерии (сужение); трабекулярного отдела ПЖ нет, приточный и инфундибулярный отделы есть, но полость мала; вентрикулокоронарных сообщений нет. (C) Тип III — атрезия лёгочной артерии (сужение); нет трабекулярного и инфундибулярного отделов ПЖ, только небольшой приточный отдел; есть вентрикулокоронарные сообщения (кружок в миокарде ПЖ — синусоиды). A — левое предсердие, AO — аорта, LV — левый желудочек, PA — атрезия лёгочной артерии, RA — правое предсердие, RV — правый желудочек.",
  "group": "Другие ВПС",
  "cards": [
    "chd:paivs"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Liu L, Wang H, Cui C, et al.",
   "title": "Prenatal echocardiographic classification and prognostic evaluation strategy in fetal pulmonary atresia with intact ventricular septum.",
   "journal": "Medicine (Baltimore)",
   "year": 2019,
   "figure": "Figure 1",
   "pmcid": "PMC6824646",
   "url": "https://doi.org/10.1097/md.0000000000017492",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc6824646-f3",
  "file": "img/pmc6824646-f3.jpg",
  "label": "Medicine (Baltimore) 2019, рис. 3",
  "title": "АЛА с интактной МЖП, тип I, 4CV и 3VT, 23 нед",
  "titleStatus": "draft",
  "caption": "The prenatal and postnatal echocardiography of type I pulmonary atresia with intact ventricular septum. (A) The prenatal echocardiography at 23 weeks’ gestation, four-chamber view shows right ventricle is well developed, no venticulo-coronary artery communication, intact ventricular septum. (B) The 3-vessel-trachea view shows pulmonary atresia (narrow). (C) The postnatal echocardiography of the same fetus, four-chamber view shows right ventricle is well developed, severe tricuspid regurgitation, no venticulo-coronary artery communication. (D) Parasternal short axis shows pulmonary atresia (arrow), patent ductus arteriosus. AO = aorta, DAo = descending aorta, LA = left atrium, LPA = left pulmonary artery, LV = left ventricle, PA = pulmonary atresia, PDA = patent ductus arteriosus, RA = right atrium, RPA = right pulmonary artery, RV = right ventricle, SVC = superior vena cava, VCAC = ventriculo-coronary artery communication.",
  "captionRu": "Пренатальная и постнатальная эхокардиография при атрезии лёгочной артерии с интактной МЖП, тип I. (A) Пренатально в 23 недели, четырёхкамерный срез: правый желудочек хорошо развит, вентрикулокоронарных сообщений нет, МЖП интактна. (B) Срез трёх сосудов и трахеи: атрезия лёгочной артерии (сужение). (C) Постнатальная эхокардиография того же ребёнка, четырёхкамерный срез: ПЖ хорошо развит, выраженная трикуспидальная регургитация, вентрикулокоронарных сообщений нет. (D) Парастернальная короткая ось: атрезия лёгочной артерии (стрелка), открытый артериальный проток. AO — аорта, DAo — нисходящая аорта, LA — левое предсердие, LPA — левая лёгочная артерия, LV — левый желудочек, PA — атрезия лёгочной артерии, PDA — открытый артериальный проток, RA — правое предсердие, RPA — правая лёгочная артерия, RV — правый желудочек, SVC — верхняя полая вена, VCAC — вентрикулокоронарное сообщение.",
  "group": "Другие ВПС",
  "cards": [
    "chd:paivs"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Liu L, Wang H, Cui C, et al.",
   "title": "Prenatal echocardiographic classification and prognostic evaluation strategy in fetal pulmonary atresia with intact ventricular septum.",
   "journal": "Medicine (Baltimore)",
   "year": 2019,
   "figure": "Figure 3",
   "pmcid": "PMC6824646",
   "url": "https://doi.org/10.1097/md.0000000000017492",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc6824646-f4",
  "file": "img/pmc6824646-f4.jpg",
  "label": "Medicine (Baltimore) 2019, рис. 4",
  "title": "АЛА с интактной МЖП, тип II, 4CV и 3VT, 22 нед",
  "titleStatus": "draft",
  "caption": "The prenatal and postnatal echocardiography of type II pulmonary atresia with intact ventricular septum. (A) The prenatal echocardiography at 22 weeks’ gestation, four-chamber view shows the absence of right ventricular trabecular portion, no venticulo-coronary artery communication, intact ventricular septum. (B) The 3-vessel-trachea view shows pulmonary atresia (narrow). (C) The postnatal echocardiography of the same fetus, four-chamber view shows the absence of right ventricular trabecular portion, no venticulo-coronary artery communication, no tricuspid regurgitation. (D) Parasternal short axis shows pulmonary atresia (arrow), patent ductus arteriosus. AO = aorta, DAo = descending aorta, LA = left atrium, LPA = left pulmonary artery, LV = left ventricle, PA = pulmonary atresia, PDA = patent ductus arteriosus, RA = right atrium, RPA = right pulmonary artery, RV = right ventricle, SVC = superior vena cava, VCAC = ventriculo-coronary artery communication.",
  "captionRu": "Пренатальная и постнатальная эхокардиография при атрезии лёгочной артерии с интактной МЖП, тип II. (A) Пренатально в 22 недели, четырёхкамерный срез: трабекулярного отдела ПЖ нет, вентрикулокоронарных сообщений нет, МЖП интактна. (B) Срез трёх сосудов и трахеи: атрезия лёгочной артерии (сужение). (C) Постнатальная эхокардиография того же ребёнка, четырёхкамерный срез: трабекулярного отдела ПЖ нет, вентрикулокоронарных сообщений нет, трикуспидальной регургитации нет. (D) Парастернальная короткая ось: атрезия лёгочной артерии (стрелка), открытый артериальный проток. AO — аорта, DAo — нисходящая аорта, LA — левое предсердие, LPA — левая лёгочная артерия, LV — левый желудочек, PA — атрезия лёгочной артерии, PDA — открытый артериальный проток, RA — правое предсердие, RPA — правая лёгочная артерия, RV — правый желудочек, SVC — верхняя полая вена, VCAC — вентрикулокоронарное сообщение.",
  "group": "Другие ВПС",
  "cards": [
    "chd:paivs"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Liu L, Wang H, Cui C, et al.",
   "title": "Prenatal echocardiographic classification and prognostic evaluation strategy in fetal pulmonary atresia with intact ventricular septum.",
   "journal": "Medicine (Baltimore)",
   "year": 2019,
   "figure": "Figure 4",
   "pmcid": "PMC6824646",
   "url": "https://doi.org/10.1097/md.0000000000017492",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc6824646-f5",
  "file": "img/pmc6824646-f5.jpg",
  "label": "Medicine (Baltimore) 2019, рис. 5",
  "title": "АЛА с интактной МЖП, тип III, 4CV: коронарное сообщение, 25 нед",
  "titleStatus": "draft",
  "caption": "The prenatal and postnatal echocardiography of type III pulmonary atresia with intact ventricular septum. (A) The prenatal echocardiography at 25 weeks’ gestation, four-chamber view shows the absence of right ventricular trabecular portion, intact ventricular septum. (B) Color Doppler shows venticulo-coronary artery communication (narrow). (C) The postnatal echocardiography of the same fetus, four-chamber view shows the absence of right ventricular trabecular portion, venticulo-coronary artery communication (narrow). (D) Parasternal short axis shows pulmonary atresia (arrow), patent ductus arteriosus. DAo = descending aorta, LA = left atrium, LV = left ventricle, PA = pulmonary atresia, PDA = patent ductus arteriosus, RA = right atrium, RV = right ventricle, VCAC = ventriculo-coronary artery communication.",
  "captionRu": "Пренатальная и постнатальная эхокардиография при атрезии лёгочной артерии с интактной МЖП, тип III. (A) Пренатально в 25 недель, четырёхкамерный срез: трабекулярного отдела ПЖ нет, МЖП интактна. (B) Цветовой допплер: вентрикулокоронарное сообщение (сужение). (C) Постнатальная эхокардиография того же ребёнка, четырёхкамерный срез: трабекулярного отдела ПЖ нет, вентрикулокоронарное сообщение (сужение). (D) Парастернальная короткая ось: атрезия лёгочной артерии (стрелка), открытый артериальный проток. DAo — нисходящая аорта, LA — левое предсердие, LV — левый желудочек, PA — атрезия лёгочной артерии, PDA — открытый артериальный проток, RA — правое предсердие, RV — правый желудочек, VCAC — вентрикулокоронарное сообщение.",
  "group": "Другие ВПС",
  "cards": [
    "chd:paivs"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Liu L, Wang H, Cui C, et al.",
   "title": "Prenatal echocardiographic classification and prognostic evaluation strategy in fetal pulmonary atresia with intact ventricular septum.",
   "journal": "Medicine (Baltimore)",
   "year": 2019,
   "figure": "Figure 5",
   "pmcid": "PMC6824646",
   "url": "https://doi.org/10.1097/md.0000000000017492",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc8087597-f1",
  "file": "img/pmc8087597-f1.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 1",
  "title": "ккТМА, изолированная, 4CV, 24 нед",
  "titleStatus": "draft",
  "caption": "a Four-chamber view in a fetus with isolated ccTGA (24 + 2 weeks): levocardia, the aorta descendens (Ao) is located to the left, pulmonary veins drain into the left atrium (LA), connected to the left-sided anatomic right ventricle (RV), where the moderator band (asterisk) is found and the septal leaflet of the tricuspid valve (TV) inserts lower to the interventricular septum than the anterior leaflet of the mitral valve (MV); the right atrium (RA) is connected to the right-sided anatomic left ventricle (LV), that forms the apex of the heart. b Diastolic inflow in left (LV) and right (RV) ventricle. c From the right-sided left ventricle (LV) arises the pulmonary trunk (TP), the blood flow separates into the pulmonary arteries (PA) and the ductus arteriosus",
  "captionRu": "a Четырёхкамерный срез у плода с изолированной корригированной ТМА (24+2 недели): леворасположенное сердце, нисходящая аорта (Ao) слева, лёгочные вены впадают в левое предсердие (LA), соединённое с левосторонним анатомически правым желудочком (RV) — в нём есть модераторный пучок (звёздочка), а септальная створка трикуспидального клапана (TV) прикрепляется к межжелудочковой перегородке ниже (ближе к верхушке), чем передняя створка митрального клапана (MV); правое предсердие (RA) соединено с правосторонним анатомически левым желудочком (LV), который формирует верхушку сердца. b Диастолический приток в левый (LV) и правый (RV) желудочки. c От правостороннего левого желудочка (LV) отходит ствол лёгочной артерии (TP); кровоток разделяется на лёгочные артерии (PA) и артериальный проток.",
  "group": "Другие ВПС",
  "cards": [
    "chd:cctga"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Krummholz A, Gottschalk I, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome in fetuses with congenitally corrected transposition of the great arteries.",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 1",
   "pmcid": "PMC8087597",
   "url": "https://doi.org/10.1007/s00404-020-05886-8",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc8303209-f3",
  "file": "img/pmc8303209-f3.jpg",
  "label": "Diagnostics (Basel) 2021, рис. 3",
  "title": "D-ТМА, LVOT: угол, 24 нед",
  "titleStatus": "draft",
  "caption": "LVOT angle in fetus with D-TGA at 24 gestational weeks.",
  "captionRu": "Угол LVOT у плода 24 недель с D-ТМА.",
  "group": "Другие ВПС",
  "cards": [
   "chd:tga",
   "view:lvot"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Raucher Sternfeld A, Betzer T, Tamir A, et al.",
   "title": "Can Fetal Echocardiographic Measurements of the Left Ventricular Outflow Tract Angle Detect Fetuses with Conotruncal Cardiac Anomalies?",
   "journal": "Diagnostics (Basel)",
   "year": 2021,
   "figure": "Figure 3",
   "pmcid": "PMC8303209",
   "url": "https://doi.org/10.3390/diagnostics11071185",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8553718-f2",
  "file": "img/pmc8553718-f2.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 2",
  "title": "ОАС над большим ДМЖП",
  "titleStatus": "draft",
  "caption": "Common arterial trunk (TAC) overriding a large VSD (*)",
  "captionRu": "Общий артериальный ствол (TAC) над большим ДМЖП (*).",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Abel JS, Berg C, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome of fetuses with truncus arteriosus communis (TAC).",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 2",
   "pmcid": "PMC8553718",
   "url": "https://doi.org/10.1007/s00404-021-06067-x",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8553718-f3",
  "file": "img/pmc8553718-f3.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 3",
  "title": "ОАС: крупный клапан общего ствола",
  "titleStatus": "draft",
  "caption": "Large common arterial trunk valve (arrow). LV left ventricle, RV right ventricle, *VSD",
  "captionRu": "Крупный клапан общего артериального ствола (стрелка). LV — левый желудочек, RV — правый желудочек, * — ДМЖП.",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Abel JS, Berg C, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome of fetuses with truncus arteriosus communis (TAC).",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 3",
   "pmcid": "PMC8553718",
   "url": "https://doi.org/10.1007/s00404-021-06067-x",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8553718-f4",
  "file": "img/pmc8553718-f4.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 4",
  "title": "ОАС, тип 1: короткий ствол ЛА слева",
  "titleStatus": "draft",
  "caption": "TAC type 1 with overriding common arterial trunk (TAC). The aorta (Ao) arises from the right side of the common trunk, a short main pulmonary artery (MPA) from the left side of the common trunk. The MPA then divides into the right (RPA) and left pulmonary artery (LPA). (*VSD; RV right ventricle, LV left ventricle)",
  "captionRu": "Общий артериальный ствол, тип 1, сидящий верхом на перегородке (TAC). Аорта (Ao) отходит от правой стороны общего ствола, короткий ствол лёгочной артерии (MPA) — от левой. Затем ствол лёгочной артерии делится на правую (RPA) и левую (LPA) лёгочные артерии. (* — ДМЖП; RV — правый желудочек, LV — левый желудочек.)",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Abel JS, Berg C, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome of fetuses with truncus arteriosus communis (TAC).",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 4",
   "pmcid": "PMC8553718",
   "url": "https://doi.org/10.1007/s00404-021-06067-x",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8553718-f5",
  "file": "img/pmc8553718-f5.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 5",
  "title": "ОАС, тип 2: ветви ЛА отходят раздельно",
  "titleStatus": "draft",
  "caption": "TAC type 2. Cross-section of the common arterial trunk (TAC) with a separate branching of the right (RPA) and left pulmonary artery (LPA). In this case the branching of both pulmonary arteries is close together",
  "captionRu": "Общий артериальный ствол, тип 2. Поперечное сечение общего ствола (TAC) с раздельным отхождением правой (RPA) и левой (LPA) лёгочных артерий. В этом случае устья обеих лёгочных артерий расположены близко друг к другу.",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Abel JS, Berg C, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome of fetuses with truncus arteriosus communis (TAC).",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 5",
   "pmcid": "PMC8553718",
   "url": "https://doi.org/10.1007/s00404-021-06067-x",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8553718-f6",
  "file": "img/pmc8553718-f6.jpg",
  "label": "Arch Gynecol Obstet 2021, рис. 6",
  "title": "ОАС, тип A4: с перерывом дуги аорты",
  "titleStatus": "draft",
  "caption": "TAC type A4. The aorta (Ao) and the main pulmonary artery (MPA) arise from the common arterial trunk (TAC). The interrupted aorta divides into the brachiocephalic and left common carotid arteries (interrupted aortic arch type B)",
  "captionRu": "Общий артериальный ствол, тип A4. Аорта (Ao) и ствол лёгочной артерии (MPA) отходят от общего артериального ствола (TAC). Прерванная аорта делится на брахиоцефальный ствол и левую общую сонную артерию (перерыв дуги аорты, тип B).",
  "group": "Другие ВПС",
  "cards": [
   "chd:cat"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Abel JS, Berg C, Geipel A, et al.",
   "title": "Prenatal diagnosis, associated findings and postnatal outcome of fetuses with truncus arteriosus communis (TAC).",
   "journal": "Arch Gynecol Obstet",
   "year": 2021,
   "figure": "Fig. 6",
   "pmcid": "PMC8553718",
   "url": "https://doi.org/10.1007/s00404-021-06067-x",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8859889-f1",
  "file": "img/pmc8859889-f1.jpg",
  "label": "Cardiovasc Ultrasound 2022, рис. 1",
  "title": "RVOT, LVOT, 3VV: где измерять клапаны и сосуды",
  "titleStatus": "draft",
  "caption": "Measurements of the fetal cardiac parameters. In the right ventricular outflow tract view, pulmonary valve annulus is measured from hinge point to hinge point at the location of maximal expansion during peak systole (A, arrow). In the three-vessel view, the right pulmonary artery is measured at the proximal part of its bifurcation (B, arrow). In the left ventricular outflow tract view, the aortic valve annulus is measured from hinge point to hinge point at the location of maximal expansion during peak systole (C, arrow). In the ductal arch view, pulmonary valve peak systolic velocity is measured at the level of the pulmonary valve using pulsed Doppler (D). In the aortic arch view, the descending aorta is measured at the level of the diaphragm (E, arrow)",
  "captionRu": "Измерение параметров сердца плода. На срезе выходного тракта ПЖ фиброзное кольцо клапана лёгочной артерии измеряют от точки прикрепления до точки прикрепления створок в момент максимального раскрытия в пиковую систолу (A, стрелка). На срезе трёх сосудов правую лёгочную артерию измеряют в проксимальной части у бифуркации (B, стрелка). На срезе выходного тракта ЛЖ фиброзное кольцо аортального клапана измеряют от точки до точки прикрепления створок в момент максимального раскрытия в пиковую систолу (C, стрелка). На срезе дуги протока пиковую систолическую скорость на клапане лёгочной артерии измеряют импульсно-волновым допплером на уровне клапана (D). На срезе дуги аорты нисходящую аорту измеряют на уровне диафрагмы (E, стрелка).",
  "group": "Норма и методика",
  "cards": [
   "view:rvot",
   "view:lvot",
   "view:3vv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Park S, Won HS, Kim R, et al.",
   "title": "Fetal cardiac parameters for predicting postnatal operation type of fetuses with tetralogy of Fallot.",
   "journal": "Cardiovasc Ultrasound",
   "year": 2022,
   "figure": "Fig. 1",
   "pmcid": "PMC8859889",
   "url": "https://doi.org/10.1186/s12947-022-00274-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-12-07"
 },
 {
  "id": "pmc9589048-f1",
  "file": "img/pmc9589048-f1.jpg",
  "label": "Front Pediatr 2022, рис. 1",
  "title": "3VT: места измерения перешейка и протока (схема)",
  "titleStatus": "draft",
  "caption": "The diagram reproduces the three vessel and the tracheal view and shows the pulmonary artery (PA) leading into the arterial duct (D), the aortic arch (AO), and the superior vena cava (SVC). The lines show the measurement of, respectively, the isthmus (I), the duct, and the distal transverse aortic arch (TA) diameter.",
  "captionRu": "Схема среза трёх сосудов и трахеи: лёгочная артерия (PA), переходящая в артериальный проток (D), дуга аорты (AO) и верхняя полая вена (SVC). Линии — места измерения диаметров перешейка (I), протока и дистальной части поперечной дуги аорты (TA).",
  "group": "Другие ВПС",
  "cards": [
   "chd:coa",
   "view:3vt"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Tuo G, Paladini D, Marasini L, et al.",
   "title": "Fetal aortic coarctation: A combination of third-trimester echocardiographic parameters to improve the prediction of postnatal outcome.",
   "journal": "Front Pediatr",
   "year": 2022,
   "figure": "Figure 1",
   "pmcid": "PMC9589048",
   "url": "https://doi.org/10.3389/fped.2022.866994",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-agenesis-of-ductus-venosus-human-1400px",
  "file": "img/commons-agenesis-of-ductus-venosus-human-1400px.jpg",
  "label": "Wikimedia Commons: Agenesis of ductus venosus human.jpg",
  "title": "Агенезия венозного протока, I триместр",
  "titleStatus": "draft",
  "caption": "Figure 3. Agenesis of ductus venosus (ADV) in a first trimester case with umbilical vein drainage into inferior vena cava (IVC) and increased nuchal translucency. (A): Transverse plane of the FT fetal abdomen, with high-definition directional power Doppler applied. An ”H”-shaped variant of the intrahepatic portal veins connection is identified; (B): high-definition directional power Doppler in the sagittal plane of the fetal abdomen (same case) showing ADV with umbilical vein drainage into the inferior vena cava; (C): mid-sagittal view of the fetal face with the measurement of the thickened NT. MPV main portal vein, St stomach, LPV left portal vein, UV umbilical vein, RPVa anterior branch of right portal vein, RPVp posterior branch of right portal vein, Ao aorta, IVC inferior vena cava, ADV ductus venosus agenesis, P palate, NB nasal bone, NT nuchal translucency.",
  "captionRu": "Рисунок 3. Агенезия венозного протока (ADV) в первом триместре с дренажем пупочной вены в нижнюю полую вену и увеличенной толщиной воротникового пространства. (A) Поперечная плоскость живота плода в первом триместре, направленный энергетический допплер высокой чёткости: H-образный вариант соединения внутрипечёночных воротных вен. (B) Направленный энергетический допплер высокой чёткости в сагиттальной плоскости живота (тот же случай): агенезия венозного протока с дренажем пупочной вены в нижнюю полую вену. (C) Срединный сагиттальный срез лица плода с измерением увеличенной ТВП. MPV — основной ствол воротной вены, St — желудок, LPV — левая воротная вена, UV — пупочная вена, RPVa — передняя ветвь правой воротной вены, RPVp — задняя ветвь правой воротной вены, Ao — аорта, IVC — нижняя полая вена, ADV — агенезия венозного протока, P — нёбо, NB — носовая кость, NT — толщина воротникового пространства.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nagy RD, Ruican D, Zorilă GL, et al.",
   "title": "Agenesis of ductus venosus human.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Agenesis_of_ductus_venosus_human.jpg",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f1",
  "file": "img/pmc4928259-f1.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 1",
  "title": "Перерыв НПВ, 4CV: непарная вена рядом с аортой, 22 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 22-gestational-week fetus diagnosed with interrupted IVC and azygos continuation. In the 4CV, a venous-like structure was detected adjacent to the DAO (a). Gradual rotation of the ultrasound beam; this structure was visualized to drain into the RA (b), and suspected to be the azygos. The abnormal structures were missed by sonographer under Protocol A, while they were detected under Protocol B as this sonographer knew that this sign was an indication of interrupted IVC and azygos continuation. 4CV, four-chamber view; DAO, descending aorta; LA, left atrium; LV, left ventricle; RA, right atrium; RV, right ventricle; Z, azygos",
  "captionRu": "Эхограммы плода 22 недель с перерывом нижней полой вены и продолжением в непарную вену. На 4CV рядом с нисходящей аортой выявлена структура, похожая на вену (a). При постепенном повороте датчика видно, что она впадает в ПП (b); заподозрена непарная вена. Врач по протоколу A пропустил эти изменения, а врач по протоколу B выявил, так как знал, что этот признак указывает на перерыв НПВ с продолжением в непарную вену. 4CV — четырёхкамерный срез; DAO — нисходящая аорта; LA — левое предсердие; LV — левый желудочек; RA — правое предсердие; RV — правый желудочек; Z — непарная вена.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 1",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4928259-f3",
  "file": "img/pmc4928259-f3.jpg",
  "label": "BMC Pregnancy Childbirth 2016, рис. 3",
  "title": "Правая дуга аорты, 3VT: U-образная фигура, 23 нед",
  "titleStatus": "draft",
  "caption": "Sonographic images of a 23-gestational-week fetus diagnosed with right aortic arch. In the 3VT, the confluence of the DA and aortic arch formed a “U”-like structure, surrounding the trachea and esophagus. This was a characteristic sign of right aortic arch. 3VT, three-vessel-trachea view; DA, ductus arteriosus; E, esophagus; MPA, main pulmonary artery; S, spine; SVC, superior vena cava; T, trachea",
  "captionRu": "Эхограммы плода 23 недель с правой дугой аорты. На 3VT слияние артериального протока и дуги аорты образует U-образную структуру вокруг трахеи и пищевода. Это характерный признак правой дуги аорты. 3VT — срез трёх сосудов и трахеи; DA — артериальный проток; E — пищевод; MPA — ствол лёгочной артерии; S — позвоночник; SVC — верхняя полая вена; T — трахея.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
   "view:3vt"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhang Y, Cai AL, Ren WD, et al.",
   "title": "Identification of fetal cardiac anatomy and hemodynamics: a novel enhanced screening protocol.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2016,
   "figure": "Fig. 3",
   "pmcid": "PMC4928259",
   "url": "https://doi.org/10.1186/s12884-016-0933-9",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5809570-f1",
  "file": "img/pmc5809570-f1.jpg",
  "label": "Int J Cardiovasc Imaging 2018, рис. 1",
  "title": "4CV: стенка коронарного синуса",
  "titleStatus": "draft",
  "caption": "The fetal heart is imaged in a basic four-chamber view. The wall of the coronary sinus can be visualized",
  "captionRu": "Сердце плода на базовом четырёхкамерном срезе. Видна стенка коронарного синуса.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
   "view:4cv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Ma M, Tan Y, Chen R, et al.",
   "title": "Comparison of coronary sinus diameter Z-scores in normal fetuses and fetuses with persistent left superior vena cava (PLSVC).",
   "journal": "Int J Cardiovasc Imaging",
   "year": 2018,
   "figure": "Fig. 1",
   "pmcid": "PMC5809570",
   "url": "https://doi.org/10.1007/s10554-017-1229-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5809570-f2",
  "file": "img/pmc5809570-f2.jpg",
  "label": "Int J Cardiovasc Imaging 2018, рис. 2",
  "title": "ДЛВПВ, 4CV: широкий коронарный синус",
  "titleStatus": "draft",
  "caption": "A standard fetal apical four-chamber view. Dilatation of the coronary sinus with PLSVC can be visualized",
  "captionRu": "Стандартный апикальный четырёхкамерный срез сердца плода. Видно расширение коронарного синуса при ДЛВПВ.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
   "view:4cv"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Ma M, Tan Y, Chen R, et al.",
   "title": "Comparison of coronary sinus diameter Z-scores in normal fetuses and fetuses with persistent left superior vena cava (PLSVC).",
   "journal": "Int J Cardiovasc Imaging",
   "year": 2018,
   "figure": "Fig. 2",
   "pmcid": "PMC5809570",
   "url": "https://doi.org/10.1007/s10554-017-1229-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc5809570-f3",
  "file": "img/pmc5809570-f3.jpg",
  "label": "Int J Cardiovasc Imaging 2018, рис. 3",
  "title": "Коронарный синус, М-режим: норма и расширение",
  "titleStatus": "draft",
  "caption": "a M-mode tracing obtained from a normal coronary sinus. b M-mode tracing obtained from a dilated coronary sinus with PLSVC",
  "captionRu": "a — М-режим нормального коронарного синуса. b — М-режим расширенного коронарного синуса при ДЛВПВ.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Ma M, Tan Y, Chen R, et al.",
   "title": "Comparison of coronary sinus diameter Z-scores in normal fetuses and fetuses with persistent left superior vena cava (PLSVC).",
   "journal": "Int J Cardiovasc Imaging",
   "year": 2018,
   "figure": "Fig. 3",
   "pmcid": "PMC5809570",
   "url": "https://doi.org/10.1007/s10554-017-1229-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc6435603-f1",
  "file": "img/pmc6435603-f1.jpg",
  "label": "Arch Gynecol Obstet 2019, рис. 1",
  "title": "Правая дуга аорты, 3VT: U-образная фигура, 21 нед",
  "titleStatus": "draft",
  "caption": "a Right aortic arch at 21 weeks of gestation in gray scale mode. The transverse arch is on the right of the trachea with a left ductus arteriosus (DA). The aortic arch and DA form a U-shaped configuration with the trachea between the two vessels (U-sign). b Right aortic arch with color Doppler at 21 weeks of gestation",
  "captionRu": "a — Правая дуга аорты в 21 неделю в серой шкале. Поперечная дуга расположена справа от трахеи, артериальный проток (DA) — левый. Дуга аорты и проток образуют U-образную фигуру, трахея — между двумя сосудами (U-признак). b — Правая дуга аорты при цветовом допплере в 21 неделю.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
   "view:3vt"
  ],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Yerlikaya G, Efetürk T, Springer S, et al.",
   "title": "Prenatal detection of right aortic arch.",
   "journal": "Arch Gynecol Obstet",
   "year": 2019,
   "figure": "Fig. 1",
   "pmcid": "PMC6435603",
   "url": "https://doi.org/10.1007/s00404-019-05056-5",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc7552480-f2",
  "file": "img/pmc7552480-f2.jpg",
  "label": "BMC Pregnancy Childbirth 2020, рис. 2",
  "title": "Двойная дуга аорты, LVOT и 3VT: кольцо вокруг трахеи",
  "titleStatus": "draft",
  "caption": "Bifurcation of the ascending aorta and a complete vascular ring of the DAA on fetal echocardiography. a Left ventricular outflow tract view: The distal ascending aorta bifurcation is confirmed as the right arch and left arch. b Three-vessel tracheal view: A bifurcation of the ascending aorta into the right aortic arch and left aortic arch to form a complete O-shaped ring encircling the trachea, together with a number 9 configuration connecting with the left-sided ductus arteriosus. Both aortic arches demonstrate antegrade blood flow (AO or AAO: ascending aorta; R: right aortic arch; L: left aortic arch; PA: pulmonary artery; DA: ductus arteriosus; T: trachea)",
  "captionRu": "Бифуркация восходящей аорты и полное сосудистое кольцо при двойной дуге аорты на фетальной эхокардиографии. a — Срез выходного тракта левого желудочка: дистальная часть восходящей аорты раздваивается на правую и левую дуги. b — Срез трёх сосудов и трахеи: восходящая аорта раздваивается на правую и левую дуги, образуя полное O-образное кольцо вокруг трахеи, вместе с конфигурацией в виде цифры 9 при соединении с левосторонним артериальным протоком. В обеих дугах — антеградный кровоток. AO или AAO — восходящая аорта; R — правая дуга аорты; L — левая дуга аорты; PA — лёгочная артерия; DA — артериальный проток; T — трахея.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
    "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Guo Q, Kong Y, Zeng S, et al.",
   "title": "Fetal double aortic arch: prenatal sonographic and postnatal computed tomography angiography features, associated abnormalities and clinical outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2020,
   "figure": "Fig. 2",
   "pmcid": "PMC7552480",
   "url": "https://doi.org/10.1186/s12884-020-03300-4",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc7552480-f3",
  "file": "img/pmc7552480-f3.jpg",
  "label": "BMC Pregnancy Childbirth 2020, рис. 3",
  "title": "Двойная дуга аорты, 3VT: атрезия части левой дуги",
  "titleStatus": "draft",
  "caption": "DAA with distal left aortic arch atresia on fetal echocardiography. a Nonstandard three-vessel tracheal view of gray-scale imaging: The vascular echo at the distal end of the left aortic arch is interrupted and replaced by a fibrous cord (arrowhead). b. Nonstandard three-vessel tracheal view of color Doppler imaging shows the interruption of color flow at the distal end of the left aortic arch(arrowhead) and an incomplete vascular ring(L-ARCH: left aortic arch; DAO: descending aorta; T: trachea)",
  "captionRu": "Двойная дуга аорты с атрезией дистальной части левой дуги на фетальной эхокардиографии. a — Нестандартный срез трёх сосудов и трахеи в серой шкале: эхосигнал сосуда в дистальном отделе левой дуги прерывается и замещается фиброзным тяжом (наконечник стрелки). b — Тот же нестандартный срез при цветовом допплере: перерыв цветового сигнала в дистальном отделе левой дуги (наконечник стрелки) и неполное сосудистое кольцо. L-ARCH — левая дуга аорты; DAO — нисходящая аорта; T — трахея.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
   "view:3vt",
   "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Guo Q, Kong Y, Zeng S, et al.",
   "title": "Fetal double aortic arch: prenatal sonographic and postnatal computed tomography angiography features, associated abnormalities and clinical outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2020,
   "figure": "Fig. 3",
   "pmcid": "PMC7552480",
   "url": "https://doi.org/10.1186/s12884-020-03300-4",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc7552480-f4",
  "file": "img/pmc7552480-f4.jpg",
  "label": "BMC Pregnancy Childbirth 2020, рис. 4",
  "title": "Двойная дуга аорты: варианты ветвления",
  "titleStatus": "draft",
  "caption": "Branching pattern of DAA on fetal echocardiography. a Sagittal view of the right aortic arch: The dominant right arch gives rise to the RCCA and RSA. b Sagittal view of the left aortic arch: The small left aortic arch gives rise to the LCCA and LSA. c The coronal view of the aortic arch shows the symmetric appearance of the common carotid artery and subclavian artery originating from the ipsilateral aortic arch simultaneously(R-ARCH: right aortic arch; L-ARCH: left aortic arch; RCCA: right common carotid artery; RSA: right subclavian artery; LCCA: left common carotid artery; LSA: left subclavian artery)",
  "captionRu": "Варианты ветвления при двойной дуге аорты на фетальной эхокардиографии. a — Сагиттальный срез правой дуги: доминирующая правая дуга даёт правую общую сонную (RCCA) и правую подключичную (RSA) артерии. b — Сагиттальный срез левой дуги: небольшая левая дуга даёт левую общую сонную (LCCA) и левую подключичную (LSA) артерии. c — Корональный срез дуги аорты: симметричное отхождение общей сонной и подключичной артерий от дуги своей стороны. R-ARCH — правая дуга аорты; L-ARCH — левая дуга аорты; RCCA — правая общая сонная артерия; RSA — правая подключичная артерия; LCCA — левая общая сонная артерия; LSA — левая подключичная артерия.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
    "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Guo Q, Kong Y, Zeng S, et al.",
   "title": "Fetal double aortic arch: prenatal sonographic and postnatal computed tomography angiography features, associated abnormalities and clinical outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2020,
   "figure": "Fig. 4",
   "pmcid": "PMC7552480",
   "url": "https://doi.org/10.1186/s12884-020-03300-4",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc7552480-f5",
  "file": "img/pmc7552480-f5.jpg",
  "label": "BMC Pregnancy Childbirth 2020, рис. 5",
  "title": "Двойная дуга аорты: одна ветвь от левой дуги",
  "titleStatus": "draft",
  "caption": "Branching pattern variant of DAA on fetal echocardiography. a Sagittal view of the left aortic arch: One branch can be viewed from the left aortic arch (H: heart, 1: left common carotid artery). Sagittal view of the right aortic arch: Three branches can be viewed from the right aortic arch (H: heart, 1: right common carotid artery, 2: right subclavian artery, 3: left subclavian artery, L-ARCH: left aortic arch; R-ARCH: right aortic arch; DAO: descending aorta)",
  "captionRu": "Вариант ветвления при двойной дуге аорты на фетальной эхокардиографии. a — Сагиттальный срез левой дуги: от неё отходит одна ветвь (H — сердце, 1 — левая общая сонная артерия). Сагиттальный срез правой дуги: от неё отходят три ветви (H — сердце, 1 — правая общая сонная артерия, 2 — правая подключичная артерия, 3 — левая подключичная артерия). L-ARCH — левая дуга аорты; R-ARCH — правая дуга аорты; DAO — нисходящая аорта.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
    "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Guo Q, Kong Y, Zeng S, et al.",
   "title": "Fetal double aortic arch: prenatal sonographic and postnatal computed tomography angiography features, associated abnormalities and clinical outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2020,
   "figure": "Fig. 5",
   "pmcid": "PMC7552480",
   "url": "https://doi.org/10.1186/s12884-020-03300-4",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc7552480-f6",
  "file": "img/pmc7552480-f6.jpg",
  "label": "BMC Pregnancy Childbirth 2020, рис. 6",
  "title": "Двойная дуга аорты, 3D ЦДК: сосудистое кольцо",
  "titleStatus": "draft",
  "caption": "Three-dimensional color-rendered image with spatiotemporal image correlation of DAA: The left aortic arch and the dominant right aortic arch develop a complete vascular loop, join the left ductus arteriosus, and converge into the descending aorta together. Symmetrical initial parts of the two branches can probably be observed on each arch. (R-ARCH: right aortic arch; L-ARCH: left aortic arch; RCCA: right common carotid artery; RSA: right subclavian artery; LCCA: left common carotid artery; LSA: left subclavian artery; DA: ductus arteriosus; DAO: descending aorta)",
  "captionRu": "Трёхмерная цветовая реконструкция STIC при двойной дуге аорты: левая и доминирующая правая дуги образуют полное сосудистое кольцо, соединяются с левым артериальным протоком и вместе переходят в нисходящую аорту. На каждой дуге, вероятно, видны симметричные начальные отделы двух ветвей. R-ARCH — правая дуга аорты; L-ARCH — левая дуга аорты; RCCA — правая общая сонная артерия; RSA — правая подключичная артерия; LCCA — левая общая сонная артерия; LSA — левая подключичная артерия; DA — артериальный проток; DAO — нисходящая аорта.",
  "group": "Аномалии дуги аорты и вен",
  "cards": [
    "chd:raa"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Guo Q, Kong Y, Zeng S, et al.",
   "title": "Fetal double aortic arch: prenatal sonographic and postnatal computed tomography angiography features, associated abnormalities and clinical outcomes.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2020,
   "figure": "Fig. 6",
   "pmcid": "PMC7552480",
   "url": "https://doi.org/10.1186/s12884-020-03300-4",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "commons-embryofetal-heart-rates",
  "file": "img/commons-embryofetal-heart-rates.jpg",
  "label": "Wikimedia Commons: Embryofetal Heart Rates.jpg",
  "title": "ЧСС по срокам беременности (график)",
  "titleStatus": "draft",
  "caption": "The heart rate throughout gestation. The first month of beating the embryonic heart rate accelerates from about the mothers heart rate to a peak rate in the 9th LMP week at approximately 175 B/M.",
  "captionRu": "ЧСС на протяжении беременности. В первый месяц сердцебиения ЧСС эмбриона нарастает примерно от частоты сердечных сокращений матери до пика на 9-й неделе от последней менструации — около 175 уд/мин.",
  "group": "Нарушения ритма",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Terry J. DuBose",
   "title": "Embryofetal Heart Rates.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Embryofetal_Heart_Rates.jpg",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-017",
  "file": "img/commons-ultrasound-scan-nd-017.jpg",
  "label": "Wikimedia Commons: Ultrasound Scan ND 017.jpg",
  "title": "Сердечная деятельность плода, М-режим, снимок 1",
  "titleStatus": "draft",
  "caption": "Ultrasound scan. Provided as-is. Fetal cardiac activity. Please feel free to categorise, add description, crop or rename.",
  "captionRu": "УЗ-снимок без доработки. Сердечная деятельность плода. Автор разрешает классифицировать, описывать, кадрировать и переименовывать.",
  "group": "Нарушения ритма",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 017.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_017.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-062",
  "file": "img/commons-ultrasound-scan-nd-062.jpg",
  "label": "Wikimedia Commons: Ultrasound Scan ND 062.jpg",
  "title": "ЧСС 200 уд/мин, М-режим, 9–10 нед",
  "titleStatus": "draft",
  "caption": "Fetal heart beat 200 bpm. Ultrasound scan. Provided as-is. Please feel free to categorize, add description, crop or rename.",
  "captionRu": "ЧСС плода 200 уд/мин. УЗ-снимок без доработки. Автор разрешает классифицировать, описывать, кадрировать и переименовывать.",
  "group": "Нарушения ритма",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 062.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_062.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-180",
  "file": "img/commons-ultrasound-scan-nd-180.jpg",
  "label": "Wikimedia Commons: Ultrasound Scan ND 180.jpg",
  "title": "Сердечная деятельность плода, М-режим, снимок 2",
  "titleStatus": "draft",
  "caption": "Ultrasound scan. Fetal cardiac activity",
  "captionRu": "УЗ-снимок. Сердечная деятельность плода.",
  "group": "Нарушения ритма",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 180.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_180.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc4219454-f1",
  "file": "img/pmc4219454-f1.jpg",
  "label": "BMC Pregnancy Childbirth 2013, рис. 1",
  "title": "AV-блокада, М-режим: сокращения предсердий и желудочков",
  "titleStatus": "draft",
  "caption": "Ultrasonograms of two-dimensional foetal echocardiograpy. Atrial (A) and ventricular (V) contractions.",
  "captionRu": "Двумерная фетальная эхокардиография: сокращения предсердий (A) и желудочков (V).",
  "group": "Нарушения ритма",
  "cards": [
    "chd:avb"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Di Mauro A, Caroli Casavola V, Favia Guarnieri G, et al.",
   "title": "Antenatal and postnatal combined therapy for autoantibody-related congenital atrioventricular block.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2013,
   "figure": "Figure 1",
   "pmcid": "PMC4219454",
   "url": "https://doi.org/10.1186/1471-2393-13-220",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc8934222-f2",
  "file": "img/pmc8934222-f2.jpg",
  "label": "Case Rep Obstet Gynecol 2022, рис. 2",
  "title": "НЖТ: ЧСС до и после дигоксина плоду, 194 и 152 уд/мин",
  "titleStatus": "draft",
  "caption": "Transabdominal ultrasound of fetus prior to and after fetal intramuscular injection of digoxin. Fetal heart rate is 194 bpm after 6 days of treatment with oral digoxin (a). After the procedure, fetal heart rate is 152 bpm (b).",
  "captionRu": "Трансабдоминальное УЗИ плода до и после внутримышечного введения дигоксина плоду. ЧСС плода 194 уд/мин после 6 дней приёма дигоксина матерью внутрь (a). После процедуры ЧСС плода 152 уд/мин (b).",
  "group": "Нарушения ритма",
  "cards": [
    "chd:svt"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Munoz JL, Lewis AL, Song J, et al.",
   "title": "Fetal Intervention for Refractory Supraventricular Tachycardia Complicated by Hydrops Fetalis.",
   "journal": "Case Rep Obstet Gynecol",
   "year": 2022,
   "figure": "Figure 2",
   "pmcid": "PMC8934222",
   "url": "https://doi.org/10.1155/2022/5148250",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc9003959-f2",
  "file": "img/pmc9003959-f2.jpg",
  "label": "BMC Pregnancy Childbirth 2022, рис. 2",
  "title": "Узловая эктопическая тахикардия, М-режим: ВА-диссоциация",
  "titleStatus": "draft",
  "caption": "Fetal M-mode ultrasound. Ventriculo-atrial dissociation in atypical junctional ectopic tachycardia; junctional ectopic tachycardia was diagnosed postnatally, and the findings were detected retrospectively. In the four-chamber view of the heart, which shows the left ventricle and right atrium, the wide arrow indicates atrial contraction, the narrow arrow indicates ventricular contraction, and the arrowhead indicates a premature ventricular contraction",
  "captionRu": "М-режим у плода. Вентрикулоатриальная диссоциация при атипичной узловой эктопической тахикардии; диагноз узловой эктопической тахикардии поставлен после рождения, изменения выявлены ретроспективно. На четырёхкамерном срезе виден левый желудочек и правое предсердие; широкая стрелка — сокращение предсердия, узкая — сокращение желудочка, наконечник стрелки — желудочковая экстрасистола.",
  "group": "Нарушения ритма",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Katsura D, Tsuji S, Tokoro S, et al.",
   "title": "Atypical fetal junctional ectopic tachycardia: a case report and literature review.",
   "journal": "BMC Pregnancy Childbirth",
   "year": 2022,
   "figure": "Fig. 2",
   "pmcid": "PMC9003959",
   "url": "https://doi.org/10.1186/s12884-022-04655-6",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc9319402-f1",
  "file": "img/pmc9319402-f1.jpg",
  "label": "Diagnostics (Basel) 2022, рис. 1",
  "title": "Трепетание предсердий 2:1: желудочки 245, предсердия 490",
  "titleStatus": "draft",
  "caption": "(A) M-mode shows a ventricular rate of (v) 245 bpm and an atrial rate of (a) 490 bpm; (B) Doppler waveforms of the renal vein (a-rate: 245 bpm) and renal artery (v-rate: 505 bpm); (C): Atrial septal aneurysm (*): wide excursion of the foramen ovale flap; (D): Color flow mapping in the septal aneurysm shows turbulent reversed flow returning back to the right atrium (FFo: flap of foramen ovale; LA: left atrium; RA: right atrium).",
  "captionRu": "(A) М-режим: частота желудочков (v) 245 уд/мин, частота предсердий (a) 490 уд/мин. (B) Допплеровские кривые почечной вены (частота a — 245 уд/мин) и почечной артерии (частота v — 505 уд/мин). (C) Аневризма межпредсердной перегородки (*): широкая экскурсия клапана овального окна. (D) Цветовое картирование в аневризме: турбулентный обратный поток в правое предсердие. FFo — клапан овального окна; LA — левое предсердие; RA — правое предсердие.",
  "group": "Нарушения ритма",
  "cards": [
    "chd:flutter"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Tongprasert F, Luewan S, Srisupundit K, et al.",
   "title": "Fetal Atrial Flutter Associated with Atrial Septal Aneurysm.",
   "journal": "Diagnostics (Basel)",
   "year": 2022,
   "figure": "Figure 1",
   "pmcid": "PMC9319402",
   "url": "https://doi.org/10.3390/diagnostics12071722",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc9319402-f2",
  "file": "img/pmc9319402-f2.jpg",
  "label": "Diagnostics (Basel) 2022, рис. 2",
  "title": "Экстрасистолия (бигеминия) и трепетание 2:1",
  "titleStatus": "draft",
  "caption": "(A) Umbilical artery waveforms show premature atrial contraction/bigeminy (a): (B) M-mode shows atrial flutter; atrial rate (a): ventricular rate (v) 2:1).",
  "captionRu": "(A) Кривые пупочной артерии: предсердные экстрасистолы по типу бигеминии (a). (B) М-режим: трепетание предсердий; соотношение частоты предсердий (a) и желудочков (v) 2:1.",
  "group": "Нарушения ритма",
  "cards": [
    "chd:flutter",
    "chd:ectopy"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Tongprasert F, Luewan S, Srisupundit K, et al.",
   "title": "Fetal Atrial Flutter Associated with Atrial Septal Aneurysm.",
   "journal": "Diagnostics (Basel)",
   "year": 2022,
   "figure": "Figure 2",
   "pmcid": "PMC9319402",
   "url": "https://doi.org/10.3390/diagnostics12071722",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc9319402-f3",
  "file": "img/pmc9319402-f3.jpg",
  "label": "Diagnostics (Basel) 2022, рис. 3",
  "title": "НЖТ 1:1 (М-режим) и трепетание предсердий 2:1 (допплер)",
  "titleStatus": "draft",
  "caption": "(A) M-mode shows supraventricular tachycardia; atrial rate (a): ventricular rate (v) (A): ascites; LA: left atrium; RA: right atrium); (B) cardiac Doppler waveforms at left inflow and outflow shows atrial flutter; atrial rate (a): ventricular rate (v) 2:1 (440:226).",
  "captionRu": "(A) М-режим: наджелудочковая тахикардия; соотношение частоты предсердий (a) и желудочков (v); (A) — асцит; LA — левое предсердие; RA — правое предсердие. (B) Допплеровские кривые притока и выброса левых отделов: трепетание предсердий, соотношение частоты предсердий (a) и желудочков (v) 2:1 (440:226).",
  "group": "Нарушения ритма",
  "cards": [
    "chd:svt",
    "chd:flutter"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Tongprasert F, Luewan S, Srisupundit K, et al.",
   "title": "Fetal Atrial Flutter Associated with Atrial Septal Aneurysm.",
   "journal": "Diagnostics (Basel)",
   "year": 2022,
   "figure": "Figure 3",
   "pmcid": "PMC9319402",
   "url": "https://doi.org/10.3390/diagnostics12071722",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc10059978-f1",
  "file": "img/pmc10059978-f1.jpg",
  "label": "Pediatr Rep 2023, рис. 1",
  "title": "Рабдомиома, 4CV: опухоль в правых отделах, 25 нед",
  "titleStatus": "draft",
  "caption": "Echocardiographic four-chamber view at 25 + 1 GW showing a large rhabdomyoma covering nearly the entire right side of the cardiac structures. TM: tumor, IVS: interventricular septum; RA: right atrium; RV: right ventricle; LV: left ventricle (tumor circumference in green).",
  "captionRu": "Эхокардиография, четырёхкамерный срез в 25+1 недели: крупная рабдомиома, занимающая почти всю правую половину сердца. TM — опухоль; IVS — межжелудочковая перегородка; RA — правое предсердие; RV — правый желудочек; LV — левый желудочек (контур опухоли — зелёным).",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [
    "chd:rhabdo"
  ],
  "status": "draft",
  "source": {
   "kind": "article",
   "authors": "Will JC, Siedentopf N, Schmid O, et al.",
   "title": "Successful Prenatal Treatment of Cardiac Rhabdomyoma in a Fetus with Tuberous Sclerosis.",
   "journal": "Pediatr Rep",
   "year": 2023,
   "figure": "Figure 1",
   "pmcid": "PMC10059978",
   "url": "https://doi.org/10.3390/pediatric15010020",
   "license": "CC BY",
   "licenseUrl": ""
  }
 },
 {
  "id": "pmc12010453-f1",
  "file": "img/pmc12010453-f1.jpg",
  "label": "Cureus 2025, рис. 1",
  "title": "Сужение протока: широкая ЛА, извитой проток",
  "titleStatus": "draft",
  "caption": "Fetal echocardiographic findings on the day of presentation in Case 1(A) Enlargement of the ductus arteriosus and pulmonary artery with reduced prograde flow; (B) Narrowing and tortuosity of the ductus arteriosus and acceleration of ductal blood flow velocity (white arrow); (C) Doppler of ductal blood flow velocity (systolic velocity of 3.5 m/second and diastolic velocity of 1.87 m/second) and ductus arteriosus pulsatility index of 0.65.PA, pulmonary artery; Ao, aorta; duct, ductus arteriosus.",
  "captionRu": "Данные фетальной эхокардиографии в день обращения, случай 1. (A) Расширение артериального протока и лёгочной артерии со сниженным антеградным кровотоком. (B) Сужение и извитость артериального протока, ускорение кровотока в протоке (белая стрелка). (C) Допплерография протока: систолическая скорость 3,5 м/с, диастолическая 1,87 м/с, пульсационный индекс протока 0,65. PA — лёгочная артерия; Ao — аорта; duct — артериальный проток.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Katsura D, Inatomi A, Tokoro S, et al.",
   "title": "Changes During Reopening in Premature Constriction or Closure of the Ductus Arteriosus: A Report of Two Cases.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 1",
   "pmcid": "PMC12010453",
   "url": "https://doi.org/10.7759/cureus.80983",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12010453-f2",
  "file": "img/pmc12010453-f2.jpg",
  "label": "Cureus 2025, рис. 2",
  "title": "Сужение протока: допплер, систола 2,9 м/с",
  "titleStatus": "draft",
  "caption": "Fetal echocardiographic findings on the second day in Case 1(A) The prograde flow into the pulmonary artery; (B) Doppler of ductal blood flow velocity (systolic velocity of 2.9 m/second and diastolic velocity of 0.88 m/second) and ductus arteriosus pulsatility index of 1.12.PA, pulmonary artery; Ao, aorta",
  "captionRu": "Данные фетальной эхокардиографии на второй день, случай 1. (A) Антеградный кровоток в лёгочную артерию. (B) Допплерография протока: систолическая скорость 2,9 м/с, диастолическая 0,88 м/с, пульсационный индекс протока 1,12. PA — лёгочная артерия; Ao — аорта.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Katsura D, Inatomi A, Tokoro S, et al.",
   "title": "Changes During Reopening in Premature Constriction or Closure of the Ductus Arteriosus: A Report of Two Cases.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 2",
   "pmcid": "PMC12010453",
   "url": "https://doi.org/10.7759/cureus.80983",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12010453-f3",
  "file": "img/pmc12010453-f3.jpg",
  "label": "Cureus 2025, рис. 3",
  "title": "Сужение протока: гребень в месте сужения",
  "titleStatus": "draft",
  "caption": "Fetal echocardiographic findings in Case 1 showing ridge of the site of stenosis and tortuosity (white arrow)PA, pulmonary artery; aA, ascending aorta; dA, descending aorta; duct, ductus arteriosus.",
  "captionRu": "Фетальная эхокардиография, случай 1: гребень в месте сужения и извитость протока (белая стрелка). PA — лёгочная артерия; aA — восходящая аорта; dA — нисходящая аорта; duct — артериальный проток.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Katsura D, Inatomi A, Tokoro S, et al.",
   "title": "Changes During Reopening in Premature Constriction or Closure of the Ductus Arteriosus: A Report of Two Cases.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 3",
   "pmcid": "PMC12010453",
   "url": "https://doi.org/10.7759/cureus.80983",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc12010453-f5",
  "file": "img/pmc12010453-f5.jpg",
  "label": "Cureus 2025, рис. 5",
  "title": "Закрытие артериального протока: широкая ЛА",
  "titleStatus": "draft",
  "caption": "Fetal echocardiogram in Case 2 showing enlargement of the ductus arteriosus and pulmonary artery, closure of the ductus arteriosus (white arrow)aA, ascending aorta; dA, descending aorta; duct, ductus arteriosus.",
  "captionRu": "Фетальная эхокардиография, случай 2: расширение артериального протока и лёгочной артерии, закрытие артериального протока (белая стрелка). aA — восходящая аорта; dA — нисходящая аорта; duct — артериальный проток.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Katsura D, Inatomi A, Tokoro S, et al.",
   "title": "Changes During Reopening in Premature Constriction or Closure of the Ductus Arteriosus: A Report of Two Cases.",
   "journal": "Cureus",
   "year": 2025,
   "figure": "Figure 5",
   "pmcid": "PMC12010453",
   "url": "https://doi.org/10.7759/cureus.80983",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8189142-f1",
  "file": "img/pmc8189142-f1.jpg",
  "label": "Ann Med 2021, рис. 1",
  "title": "Сужение протока, 4CV: расширенный ПЖ, выпот, 33 нед",
  "titleStatus": "draft",
  "caption": "(A) Four chamber view at 33 gestational weeks: hypertrophic and dilated right ventricle, with mild pericardial effusion. (B) Tricuspid valve regurgitation peak velocity (130 cm/s).",
  "captionRu": "(A) Четырёхкамерный срез в 33 недели: гипертрофированный и расширенный правый желудочек, небольшой перикардиальный выпот. (B) Пиковая скорость трикуспидальной регургитации — 130 см/с.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Battistoni G, Montironi R, Di Giuseppe J, et al.",
   "title": "Foetal ductus arteriosus constriction unrelated to non-steroidal anti-Inflammatory drugs: a case report and literature review.",
   "journal": "Ann Med",
   "year": 2021,
   "figure": "Figure 1",
   "pmcid": "PMC8189142",
   "url": "https://doi.org/10.1080/07853890.2021.1921253",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8189142-f2",
  "file": "img/pmc8189142-f2.jpg",
  "label": "Ann Med 2021, рис. 2",
  "title": "Сужение протока: RVOT, дуга протока, 3VV",
  "titleStatus": "draft",
  "caption": "Two-dimensional echocardiography, showing ductus arteriosus constriction (arrow). (A) Right outflow tract. (B) Ductal arch view. (C) three-vessel view.",
  "captionRu": "Двумерная эхокардиография: сужение артериального протока (стрелка). (A) Выходной тракт правого желудочка. (B) Срез дуги протока. (C) Срез трёх сосудов.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Battistoni G, Montironi R, Di Giuseppe J, et al.",
   "title": "Foetal ductus arteriosus constriction unrelated to non-steroidal anti-Inflammatory drugs: a case report and literature review.",
   "journal": "Ann Med",
   "year": 2021,
   "figure": "Figure 2",
   "pmcid": "PMC8189142",
   "url": "https://doi.org/10.1080/07853890.2021.1921253",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc8908010-f1",
  "file": "img/pmc8908010-f1.jpg",
  "label": "Front Genet 2022, рис. 1",
  "title": "Некомпактная кардиомиопатия, стеноз ЛА, AV-блокада 2:1, 25 нед",
  "titleStatus": "draft",
  "caption": "Clinical phenotypes and molecular findings of the fetus. (A–D): Echocardiography of the fetus at 25 weeks’ gestation. The phenotype includes biventricular noncompaction cardiomyopathy (A), pulmonary stenosis (B), sinus bradycardia (C) and second-degree 2:1 atrioventricular block (D). A. The area between the white arrows indicate numerous ventricular trabeculae (C). Sinus bradycardia was seen with ventricular rate of 113 bpm by umbilical artery blood flow spectrum (D). Mitral inflow and left ventricular outflow spectrum shows a 2:1 second-degree atrioventricular block (E): Pathological anatomy shows that the noncompaction myocardium below the level of the left ventricular papillary muscle is obvious. The white arrows indicate the noncompaction myocardium (F): Sanger sequencing shows that the mutation is heterozygous in the fetus. LA: left atrium; LV: left ventricle; RA: right atrium; RV: right ventricle.",
  "captionRu": "Клинический фенотип и молекулярные данные плода. (A–D) Эхокардиография плода в 25 недель. Фенотип: бивентрикулярная некомпактная кардиомиопатия (A), стеноз лёгочной артерии (B), синусовая брадикардия (C) и атриовентрикулярная блокада II степени 2:1 (D). A — между белыми стрелками многочисленные трабекулы желудочков. (C) Синусовая брадикардия: частота желудочков 113 уд/мин по спектру кровотока в пупочной артерии. (D) Спектр митрального притока и выброса из левого желудочка: АВ-блокада II степени 2:1. (E) Патологическая анатомия: некомпактный миокард ниже уровня папиллярных мышц левого желудочка выражен отчётливо (белые стрелки). (F) Секвенирование по Сэнгеру: мутация у плода в гетерозиготном состоянии. LA — левое предсердие; LV — левый желудочек; RA — правое предсердие; RV — правый желудочек.",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Sun H, Liu X, Hao X, et al.",
   "title": "Case Report: Biventricular Noncompaction Cardiomyopathy With Pulmonary Stenosis and Bradycardia in a Fetus With KCNH2 Mutation.",
   "journal": "Front Genet",
   "year": 2022,
   "figure": "FIGURE 1",
   "pmcid": "PMC8908010",
   "url": "https://doi.org/10.3389/fgene.2022.821226",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc9682154-f1",
  "file": "img/pmc9682154-f1.jpg",
  "label": "Front Pediatr 2022, рис. 1",
  "title": "Кардиомиопатия при синдроме Барта: большие ЛП и ЛЖ, выпот",
  "titleStatus": "draft",
  "caption": "Clinical characteristics of the fetus in this study. (A) Ultrasound showed that the fetal cardiothoracic area ratio was increased, approximately 0.45, and the left atrium and left ventricle sizes were increased substantially. (B) Ultrasound showed hypertrophy of fetal myocardium and free fluid in the pericardial cavity (white arrow). (C) Ultrasound showed a large amount of free fluid in the fetal abdominal cavity and thickened abdominal skin tissue (white arrow). (D) After induced labor, autopsy revealed the heart was considerably enlarged. (E) Pathological sections showed thickening and fibrosis of the endocardial tissue (red arrows). (F) The muscular trabeculae were thick, the sinus recess of the myocardium persisted, the deep depression was staggered, the formation of dense myocardium in the corresponding area was reduced and thin, and the ventricular wall muscle layer remained loose (red circle).",
  "captionRu": "Клинические характеристики плода. (A) УЗИ: кардиоторакальное отношение площадей увеличено, около 0,45; левое предсердие и левый желудочек значительно увеличены. (B) УЗИ: гипертрофия миокарда плода и свободная жидкость в полости перикарда (белая стрелка). (C) УЗИ: большое количество свободной жидкости в брюшной полости плода и утолщение кожи живота (белая стрелка). (D) Аутопсия после индуцированных родов: сердце значительно увеличено. (E) Гистология: утолщение и фиброз эндокарда (красные стрелки). (F) Мышечные трабекулы толстые, межтрабекулярные углубления сохранены, глубокие карманы расположены в шахматном порядке, компактный миокард в соответствующей зоне истончён, мышечный слой стенки желудочка остаётся рыхлым (красный круг).",
  "group": "Опухоли, кардиомиопатии, сужение протока",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Zhao X, Li X, Sun W, et al.",
   "title": "Prenatal case report of Barth syndrome caused by novel TAFAZZIN mutation: Clinical characteristics of fetal dilated cardiomyopathy with ascites.",
   "journal": "Front Pediatr",
   "year": 2022,
   "figure": "Figure 1",
   "pmcid": "PMC9682154",
   "url": "https://doi.org/10.3389/fped.2022.1004485",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f1",
  "file": "img/pmc13325693-f1.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 1",
  "title": "Фракция укорочения: как измерять",
  "titleStatus": "draft",
  "caption": "Assessment of ventricular shortening fraction (SF). (a) Optimized four‐chamber view with adjustment of two‐dimensional image depth and magnification so that the fetal heart occupies more than two‐thirds of the image sector. Plane of the M‐mode cursor passes through the right ventricular free wall, ventricular septum and left ventricular free wall perpendicular to their plane and just below the mitral valve annulus. (b) The four‐chamber M‐mode tracing acquired demonstrates multiple cardiac cycles. The end‐diastolic diameter (EDD) is measured as the largest diameter of the ventricle, shown here in the left ventricle, and the end‐systolic diameter (ESD) as the smallest diameter. SF (%) is calculated as ((EDD − ESD)/EDD) × 100. (c) From a four‐chamber view with the ventricular septum and free walls perpendicular to the ultrasound beam, the transducer is rotated 90°, and an M‐mode tracing through the ventricular short axis at the level of the ventricular papillary muscles can also be used to assess SF. Dashed line indicates M‐mode cursor.",
  "captionRu": "Оценка фракции укорочения желудочка (SF). (a) Оптимизированный четырёхкамерный срез: глубина и увеличение 2D-изображения подобраны так, чтобы сердце плода занимало более двух третей сектора. Курсор М-режима проходит через свободную стенку правого желудочка, межжелудочковую перегородку и свободную стенку левого желудочка перпендикулярно им, чуть ниже кольца митрального клапана. (b) Полученная запись М-режима на четырёхкамерном срезе показывает несколько сердечных циклов. Конечно-диастолический диаметр (EDD) измеряют как наибольший диаметр желудочка (здесь левого), конечно-систолический (ESD) — как наименьший. SF (%) = ((EDD − ESD)/EDD) × 100. (c) Из четырёхкамерного среза, где перегородка и свободные стенки перпендикулярны лучу, датчик поворачивают на 90°; для оценки SF можно использовать и запись М-режима по короткой оси желудочков на уровне папиллярных мышц. Пунктир — курсор М-режима.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 1",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f2",
  "file": "img/pmc13325693-f2.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 2",
  "title": "TAPSE и MAPSE: как измерять",
  "titleStatus": "draft",
  "caption": "Assessment of tricuspid (TAPSE) and mitral (MAPSE) annular plane systolic excursion. (a) TAPSE and MAPSE are obtained from an apical four‐chamber view with the apex oriented toward the transducer, and the M‐mode cursor (dashed lines) placed from the ventricular apex to the lateral aspect of each valve. (b) Longitudinal annular motion is displayed by M‐mode, and TAPSE and MAPSE can be calculated as the distance that the annulus moves between systole and diastole (double‐headed arrow). (c) Example of spatiotemporal image correlation (STIC) (red arrow) used to assess TAPSE in a 26‐week fetus with hydrops. Despite suboptimal fetal position for M‐mode cursor alignment, STIC permits maneuvering of the image to optimize cursor placement.",
  "captionRu": "Оценка систолической экскурсии плоскости трикуспидального (TAPSE) и митрального (MAPSE) кольца. (a) TAPSE и MAPSE получают из апикального четырёхкамерного среза с верхушкой, направленной к датчику; курсор М-режима (пунктир) проводят от верхушки желудочка к латеральному краю каждого клапана. (b) Продольное движение кольца отображается в М-режиме; TAPSE и MAPSE рассчитывают как расстояние, на которое смещается кольцо между систолой и диастолой (двунаправленная стрелка). (c) Пример использования STIC (красная стрелка) для оценки TAPSE у плода 26 недель с водянкой. Несмотря на неоптимальное для курсора М-режима положение плода, STIC позволяет повернуть изображение и правильно установить курсор.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 2",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f3",
  "file": "img/pmc13325693-f3.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 3",
  "title": "Фракция выброса и FAC: как измерять",
  "titleStatus": "draft",
  "caption": "Assessment of ventricular ejection fraction (EF) and fractional area change (FAC). (a) EF is measured from a high frame rate (> 60 fps) apical four‐chamber view, avoiding ventricular foreshortening. Ventricular cavity measurement using Phillips Intelli Space Cardiovascular software (Phillips Healthcare, Andover, MA, USA) to calculate end‐diastolic volume (EDV) by tracing the ventricular endocardial border at end‐diastole (largest cavity, just before atrioventricular (AV) valve closure) is shown. (b) For measurement of end‐systolic volume (ESV), the frame with the smallest ventricular cavity, just before AV valve opening, is selected and the endocardial border traced from one side to the other of the AV valve annulus. EF is then calculated using the equation (EDV − ESV)/EDV. (c) Measurement of the right ventricular (RV) end‐diastolic area (EDA) using the image with the largest RV cavity is shown. (d) To obtain the RV end‐systolic area (ESA), RV is measured when the cavity is smallest. FAC (%) is then calculated as ((RV‐EDA − RV‐ESA)/RV‐EDA) × 100. For the 20‐week (w) fetus shown in (c,d), the FAC would be ((0.89−0.61)/0.89) × 100 = 31%. L, left; P, posterior.",
  "captionRu": "Оценка фракции выброса (EF) и фракционного изменения площади (FAC). (a) EF измеряют на апикальном четырёхкамерном срезе с высокой частотой кадров (> 60 кадров/с), избегая укорочения желудочка. Показано измерение полости желудочка в программе Philips IntelliSpace Cardiovascular (Philips Healthcare, Андовер, Массачусетс, США): конечно-диастолический объём (EDV) рассчитывают, обводя эндокардиальный контур в конце диастолы (наибольшая полость, непосредственно перед закрытием атриовентрикулярных клапанов). (b) Для конечно-систолического объёма (ESV) выбирают кадр с наименьшей полостью желудочка, непосредственно перед открытием АВ-клапанов, и обводят эндокардиальный контур от одного края кольца АВ-клапана до другого. EF = (EDV − ESV)/EDV. (c) Измерение конечно-диастолической площади ПЖ (EDA) по кадру с наибольшей полостью ПЖ. (d) Конечно-систолическую площадь ПЖ (ESA) измеряют, когда полость наименьшая. FAC (%) = ((ПЖ-EDA − ПЖ-ESA)/ПЖ-EDA) × 100. Для плода 20 недель на (c, d) FAC = ((0,89 − 0,61)/0,89) × 100 = 31%. L — слева; P — кзади.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 3",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f4",
  "file": "img/pmc13325693-f4.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 4",
  "title": "Диастолическая функция: допплер притока",
  "titleStatus": "draft",
  "caption": "Assessment of diastolic function through pulsed‐wave Doppler interrogation. (a) Normal left (LV) and right (RV) ventricular Doppler inflow acquisition requires alignment of the Doppler sample volume parallel to flow (< 20°), at or just below the atrioventricular valve annulus, as demonstrated for the LV (left panel). Normal Doppler flow profile sampled through the mitral (left) and tricuspid (right) valves demonstrates the usual biphasic flow pattern with E‐ (early diastole) and A‐ (atrial contraction) waves and a duration of nearly half the cardiac cycle length. (b) Uniphasic ventricular inflow (ID, inflow duration) of very short duration (during atrial systole) relative to the cardiac cycle length (CCL) is shown in a fetus with dilated cardiomyopathy. (c) Normal inferior vena cava and hepatic venous Doppler profile demonstrates three phases: forward flow in systole (S), forward flow in early diastole (E) and short velocity A‐wave reversal during atrial contraction (A). (d) With increased ventricular and atrial filling pressures there is loss of flow in early diastole and progressive A‐wave reversal (velocity and duration). Eventually flow may become bidirectional. (e) The normal ductus venosus flow profile has the same three phases as seen for the systemic veins; however, during atrial systole there is a reduction in forward flow velocity and no flow reversal should be present. (f) With increasing central venous pressures due to poor function, there is eventual reversal of flow in the ductus venous during atrial systole. (g) Umbilical venous Doppler demonstrates abnormal pulsatility with reduction or cessation of flow in atrial systole. Normally, there is low velocity non‐phasic flow or undulating flow with fetal breathing.",
  "captionRu": "Оценка диастолической функции импульсно-волновым допплером. (a) Для записи нормального притока в левый (LV) и правый (RV) желудочки контрольный объём устанавливают параллельно потоку (угол < 20°) на уровне или чуть ниже кольца атриовентрикулярного клапана, как показано для ЛЖ (левая панель). Нормальный спектр через митральный (слева) и трикуспидальный (справа) клапаны — обычный двухфазный: волны E (ранняя диастола) и A (сокращение предсердий), длительность около половины сердечного цикла. (b) Однофазный приток очень короткой длительности (во время систолы предсердий) относительно длительности цикла (CCL) у плода с дилатационной кардиомиопатией. ID — длительность притока. (c) Нормальный допплеровский спектр нижней полой и печёночных вен трёхфазный: антеградный поток в систолу (S), антеградный поток в раннюю диастолу (E) и кратковременная реверсия волны A при сокращении предсердий (A). (d) При повышении давления наполнения желудочков и предсердий исчезает раннедиастолический поток и нарастает реверсия волны A (скорость и длительность). В итоге поток может стать двунаправленным. (e) Нормальный спектр венозного протока имеет те же три фазы, что и системные вены, но в систолу предсердий антеградная скорость лишь снижается, реверсии быть не должно. (f) При нарастании центрального венозного давления из-за сниженной функции в итоге появляется реверсия потока в венозном протоке в систолу предсердий. (g) Допплерография пупочной вены: патологическая пульсация со снижением или прекращением потока в систолу предсердий. В норме поток низкоскоростной, нефазный или волнообразный при дыхательных движениях плода.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 4",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f5",
  "file": "img/pmc13325693-f5.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 5",
  "title": "Сердечный выброс: расчёт для ЛЖ и ПЖ",
  "titleStatus": "draft",
  "caption": "Calculation of fetal left and right ventricular outputs. Still‐frame 2D ultrasound images and Doppler spectra demonstrating the Doppler‐based method of calculating fetal ventricular stroke volumes and outputs. Aortic (top left) and pulmonary (bottom left) valve annuli are measured in systole in as close to an axial plane as possible. The cross sectional area (CSA, in cm) of the valve is then calculated using the equation π × (valve diameter/2)2. Pulsed‐wave Doppler interrogation through the aortic (top right) and pulmonary (bottom right) valves with the cursor aligned parallel to flow (and no angle correction) provides a spectral tracing for each valve, which are then planimetered to generate the velocity time integral (VTI) in cm. The ventricular stroke volume (SV) is calculated using CSA × VTI (in cm3 or mL) and ventricular output is calculated using SV × fetal heart rate. By combining the ventricular outputs (usually measured in units of mL/min and indexed by estimated fetal weight (mL/kg/min)), the combined cardiac output can be derived. Ao, aorta; LV, left ventricle; LVOT, left ventricular outflow tract; MV, mitral valve; PA, pulmonary artery; RVOT, right ventricular outflow tract.",
  "captionRu": "Расчёт выброса левого и правого желудочков плода. Стоп-кадры 2D-УЗИ и допплеровские спектры, показывающие допплеровский метод расчёта ударного объёма и выброса желудочков. Кольца аортального (вверху слева) и лёгочного (внизу слева) клапанов измеряют в систолу, по возможности в осевой плоскости. Площадь поперечного сечения (CSA, см²) клапана рассчитывают по формуле π × (диаметр клапана/2)². Импульсно-волновой допплер через аортальный (вверху справа) и лёгочный (внизу справа) клапаны при курсоре, параллельном потоку (без коррекции угла), даёт спектр для каждого клапана; его обводят и получают интеграл скорости по времени (VTI, см). Ударный объём (SV) = CSA × VTI (см³ или мл), выброс желудочка = SV × ЧСС плода. Суммируя выброс обоих желудочков (обычно в мл/мин, с индексацией на предполагаемую массу плода, мл/кг/мин), получают общий сердечный выброс. Ao — аорта; LV — левый желудочек; LVOT — выходной тракт ЛЖ; MV — митральный клапан; PA — лёгочная артерия; RVOT — выходной тракт ПЖ.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 5",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f6",
  "file": "img/pmc13325693-f6.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 6",
  "title": "Индекс MPI: как измерять",
  "titleStatus": "draft",
  "caption": "Assessment of myocardial performance index (MPI). (a) Left ventricular (LV) inflow‐outflow Doppler waveform with a sample gate placed within the LV in a location where both inflow (above baseline) and outflow (below baseline) signals are captured simultaneously, with measurement of ‘a’ (offset of one inflow to onset of next inflow) and ‘b’ (ejection time (ET)). Note the ‘valve clicks’, which can guide measurement. The MPI is calculated using the equation (a − b)/b. (b,c) Calculation of MPI for the right ventricle (RV) requires separate inflow and outflow Doppler signals. (b) From inflow tracings, ‘a’ can be measured from the offset of one inflow to the onset of the other. (c) From the outflow tracings, ‘b’ is measured as the ET. (d) The numerator in the MPI equation (a − b) equates to the sum of the isovolumetric relaxation time (IRT, from offset of outflow to onset of inflow) and isovolumetric contraction time (ICT, from offset of inflow to onset of outflow), as measured in this LV inflow‐outflow Doppler waveform. (e) MPI can also be assessed using tissue Doppler for both RV and LV. Similarly, valve clicks are helpful to guide measurement. Unlike with pulsed‐wave Doppler, a simultaneous inflow‐outflow tissue Doppler signal can be used to measure RV‐MPI. A major disadvantage is lack of availability of tissue Doppler imaging software/resources on many ultrasound systems.",
  "captionRu": "Оценка индекса производительности миокарда (MPI). (a) Спектр притока-выброса левого желудочка: контрольный объём в ЛЖ установлен так, чтобы одновременно регистрировались приток (над изолинией) и выброс (под изолинией); измеряют «a» (от окончания одного притока до начала следующего) и «b» (время выброса, ET). Обратите внимание на «щелчки клапанов» — они помогают при измерении. MPI = (a − b)/b. (b, c) Для правого желудочка MPI рассчитывают по раздельным спектрам притока и выброса. (b) По спектру притока измеряют «a» — от окончания одного притока до начала следующего. (c) По спектру выброса измеряют «b» — время выброса. (d) Числитель (a − b) равен сумме времени изоволюмического расслабления (IRT, от окончания выброса до начала притока) и изоволюмического сокращения (ICT, от окончания притока до начала выброса), как показано на спектре притока-выброса ЛЖ. (e) MPI можно оценивать и тканевым допплером для ПЖ и ЛЖ; щелчки клапанов также помогают при измерении. В отличие от импульсно-волнового допплера, для MPI ПЖ можно использовать одновременную запись притока и выброса тканевым допплером. Главный недостаток — программы и возможности тканевой допплерографии есть не на всех аппаратах.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 6",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "pmc13325693-f7",
  "file": "img/pmc13325693-f7.jpg",
  "label": "Ultrasound Obstet Gynecol 2026, рис. 7",
  "title": "Деформация желудочков (strain): как измерять",
  "titleStatus": "draft",
  "caption": "Assessment of ventricular strain. (a) Fetal left ventricular (LV) apical four‐chamber strain is derived from speckle‐tracking echocardiography using GE EchoPAC/Voluson integrated strain package. The LV endocardial border is planimetered in an apical four‐chamber view, and the myocardial ‘speckles’ are then tracked throughout systole and diastole with generation of tracings and measurement of strain and strain rate. The graph shown is a strain curve, demonstrating smooth systolic deformation with normal peak systolic strain followed by diastolic relaxation. Importantly, assessment of strain requires high frame rates to generate accurate measures and may differ between different software. (b) Similarly, the right ventricular strain and strain rate can be assessed. ED Border, end‐diastolic endocardial border; ES Border, end‐systolic endocardial border.",
  "captionRu": "Оценка деформации (strain) желудочков. (a) Деформацию левого желудочка (LV) плода на апикальном четырёхкамерном срезе получают методом speckle-tracking в пакете GE EchoPAC/Voluson. Эндокардиальный контур ЛЖ обводят на апикальном четырёхкамерном срезе, затем «спеклы» миокарда отслеживаются в систолу и диастолу; строятся кривые и измеряются деформация и скорость деформации. На графике — кривая деформации: плавная систолическая деформация с нормальным пиковым систолическим значением и последующим диастолическим расслаблением. Важно: для точной оценки деформации нужна высокая частота кадров, а результаты разных программ могут различаться. (b) Аналогично оценивают деформацию и скорость деформации правого желудочка. ED Border — конечно-диастолический эндокардиальный контур; ES Border — конечно-систолический эндокардиальный контур.",
  "group": "Функция сердца",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "article",
   "authors": "Patel SR, Madan N, Eckersley L, et al.",
   "title": "How to assess ventricular function by fetal echocardiography: expert guidance from the Fetal Heart Society.",
   "journal": "Ultrasound Obstet Gynecol",
   "year": 2026,
   "figure": "Figure 7",
   "pmcid": "PMC13325693",
   "url": "https://doi.org/10.1002/uog.70276",
   "license": "CC BY",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-2916-fetal-circulatory-system-02",
  "file": "img/commons-2916-fetal-circulatory-system-02.jpg",
  "label": "Wikimedia Commons: 2916 Fetal Circulatory System-02.jpg",
  "title": "Кровообращение плода: три шунта (схема)",
  "titleStatus": "draft",
  "caption": "The fetal circulatory system includes three shunts to divert blood from undeveloped and partially functioning organs, as well as blood supply to and from the placenta.",
  "captionRu": "Кровообращение плода включает три шунта, которые направляют кровь в обход недоразвитых и частично функционирующих органов, а также сосуды, несущие кровь к плаценте и от неё.",
  "group": "Схемы и модели",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "OpenStax College",
   "title": "2916 Fetal Circulatory System-02.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:2916_Fetal_Circulatory_System-02.jpg",
   "license": "CC BY 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ductus-arteriosusl",
  "file": "img/commons-ductus-arteriosusl.jpg",
  "label": "Wikimedia Commons: Ductus arteriosusl.jpg",
  "title": "Артериальный проток (схема)",
  "titleStatus": "draft",
  "caption": "DA is a blood vessel in the unborn child, conducting blood from the pulmonary artery to the systemic artery, the aorta",
  "captionRu": "Артериальный проток — сосуд плода, по которому кровь идёт из лёгочной артерии в большой круг кровообращения, в аорту.",
  "group": "Схемы и модели",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Hjaland",
   "title": "Ductus arteriosusl.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ductus_arteriosusl.jpg",
   "license": "CC0",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-fig1-hebee",
  "file": "img/commons-fig1-hebee.jpg",
  "label": "Wikimedia Commons: Fig1 HeBee.jpeg",
  "title": "Модель сердца плода",
  "titleStatus": "draft",
  "caption": "fetal heart model for prenatal diagnosis and fetal echocardiography",
  "captionRu": "Модель сердца плода для пренатальной диагностики и фетальной эхокардиографии.",
  "group": "Схемы и модели",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Bertrand Stos",
   "title": "Fig1 HeBee.jpeg",
   "url": "https://commons.wikimedia.org/wiki/File:Fig1_HeBee.jpeg",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-doppler-heartbeat-0218103423-1038270-7w-3d",
  "file": "img/commons-doppler-heartbeat-0218103423-1038270-7w-3d.gif",
  "label": "Wikimedia Commons: Doppler heartbeat 0218103423 1038270 7w 3d.gif",
  "title": "Сердцебиение, 7 нед",
  "titleStatus": "draft",
  "caption": "Heart beat",
  "captionRu": "Сердцебиение.",
  "group": "Ранние сроки и общие снимки",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Doppler heartbeat 0218103423 1038270 7w 3d.gif",
   "url": "https://commons.wikimedia.org/wiki/File:Doppler_heartbeat_0218103423_1038270_7w_3d.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-fetal-anomaly-ultrasound-scan-in-navi-mumbai",
  "file": "img/commons-fetal-anomaly-ultrasound-scan-in-navi-mumbai.jpg",
  "label": "Wikimedia Commons: Fetal Anomaly Ultrasound Scan in Navi Mumbai.jpg",
  "title": "Анатомия плода, II триместр: шесть срезов",
  "titleStatus": "draft",
  "caption": "A composite image displaying six distinct ultrasound views captured during a fetal anomaly scan (often referred to as a mid-pregnancy or TIFFA scan). The sonograms provide detailed visualization of fetal anatomical structures, clearly showing the hands with visible digits, the facial profile, and skeletal elements. This type of detailed prenatal imaging is a routine part of maternal-fetal medicine and is commonly conducted at diagnostic imaging centers and maternity hospitals across Navi Mumbai, including areas such as Vashi, Nerul, and Kharghar, Taloja, Kalamboli, Kamothe, Panvel, Seawoods, Ulwe, to monitor fetal development and screening for potential congenital conditions.",
  "captionRu": "Составное изображение из шести УЗ-срезов, полученных при скрининговом исследовании анатомии плода во втором триместре (TIFFA). Видны кисти с пальцами, профиль лица и элементы скелета. Далее в оригинале — перечисление районов Нави-Мумбаи, где проводят такие исследования; к содержанию снимка оно не относится.",
  "group": "Ранние сроки и общие снимки",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Goleisureintl",
   "title": "Fetal Anomaly Ultrasound Scan in Navi Mumbai.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Fetal_Anomaly_Ultrasound_Scan_in_Navi_Mumbai.jpg",
   "license": "CC BY",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-fetus-hartbeat",
  "file": "img/commons-fetus-hartbeat.jpg",
  "label": "Wikimedia Commons: Fetus hartbeat.jpg",
  "title": "Сердцебиение, 14 нед",
  "titleStatus": "draft",
  "caption": "Ultrasound with heartbeat at 14 weeks. Baby was born on 2006-05-20.",
  "captionRu": "УЗИ с сердцебиением в 14 недель. Ребёнок родился 20.05.2006.",
  "group": "Ранние сроки и общие снимки",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Marcel Berteler",
   "title": "Fetus hartbeat.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Fetus_hartbeat.jpg",
   "license": "Public domain",
   "licenseUrl": ""
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-pregnancy-ultrasound-110303135229-1358380",
  "file": "img/commons-pregnancy-ultrasound-110303135229-1358380.jpg",
  "label": "Wikimedia Commons: Pregnancy ultrasound 110303135229 1358380.jpg",
  "title": "Сердце плода: УЗ-изображения",
  "titleStatus": "draft",
  "caption": "Ultrasound images of fetal heart",
  "captionRu": "УЗ-изображения сердца плода.",
  "group": "Ранние сроки и общие снимки",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Pregnancy ultrasound 110303135229 1358380.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Pregnancy_ultrasound_110303135229_1358380.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-scan13semanas2",
  "file": "img/commons-scan13semanas2.png",
  "label": "Wikimedia Commons: Scan13semanas2.png",
  "title": "Плод 13 нед: голова, туловище, сердцебиение",
  "titleStatus": "draft",
  "caption": "Ecografía (scan) de un feto de 13 semanas. Realizada externamente, por encima de la tripa. En la parte izquierda se puede apreciar la cabeza y el cuerpo del feto, mientras que a la derecha se muestran los latidos del corazón. El feto mide 81 mm y pesa 88 gramos.",
  "captionRu": "УЗИ плода 13 недель, трансабдоминально. Слева видны голова и туловище плода, справа — сердцебиение. Длина плода 81 мм, масса 88 г. (Оригинал на испанском.)",
  "group": "Ранние сроки и общие снимки",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Guimi",
   "title": "Scan13semanas2.png",
   "url": "https://commons.wikimedia.org/wiki/File:Scan13semanas2.png",
   "license": "CC BY-SA 2.5",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0105122250-1227390",
  "file": "img/commons-ultrasound-scan-nd-0105122250-1227390.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0105122250 1227390.png",
  "title": "Срез не указан автором, снимок 1",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0105122250 1227390.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0105122250_1227390.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0105122250-1227570",
  "file": "img/commons-ultrasound-scan-nd-0105122250-1227570.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0105122250 1227570.png",
  "title": "Срез не указан автором, снимок 2",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0105122250 1227570.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0105122250_1227570.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0110114646-1156270",
  "file": "img/commons-ultrasound-scan-nd-0110114646-1156270.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0110114646 1156270.png",
  "title": "Срез не указан автором, снимок 3",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0110114646 1156270.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0110114646_1156270.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0117122151-1228560",
  "file": "img/commons-ultrasound-scan-nd-0117122151-1228560.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0117122151 1228560.png",
  "title": "Срез не указан автором, снимок 4",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0117122151 1228560.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0117122151_1228560.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0121101156-1017510",
  "file": "img/commons-ultrasound-scan-nd-0121101156-1017510.gif",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0121101156 1017510.gif",
  "title": "Срез не указан автором, снимок 5",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0121101156 1017510.gif",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0121101156_1017510.gif",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0121101156-1017514",
  "file": "img/commons-ultrasound-scan-nd-0121101156-1017514.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0121101156 1017514.png",
  "title": "Срез не указан автором, снимок 6",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0121101156 1017514.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0121101156_1017514.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0121145201-1456230",
  "file": "img/commons-ultrasound-scan-nd-0121145201-1456230.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0121145201 1456230.png",
  "title": "Срез не указан автором, снимок 7",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0121145201 1456230.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0121145201_1456230.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0125150351-1512250",
  "file": "img/commons-ultrasound-scan-nd-0125150351-1512250.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0125150351 1512250.png",
  "title": "Срез не указан автором, снимок 8",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0125150351 1512250.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0125150351_1512250.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0126102338-1029270",
  "file": "img/commons-ultrasound-scan-nd-0126102338-1029270.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0126102338 1029270.png",
  "title": "Срез не указан автором, снимок 9",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0126102338 1029270.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0126102338_1029270.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0126102338-1029500",
  "file": "img/commons-ultrasound-scan-nd-0126102338-1029500.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0126102338 1029500.png",
  "title": "Срез не указан автором, снимок 10",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0126102338 1029500.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0126102338_1029500.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0126102338-1030150",
  "file": "img/commons-ultrasound-scan-nd-0126102338-1030150.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0126102338 1030150.png",
  "title": "Срез не указан автором, снимок 11",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0126102338 1030150.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0126102338_1030150.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0128160735-1611300",
  "file": "img/commons-ultrasound-scan-nd-0128160735-1611300.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0128160735 1611300.png",
  "title": "Срез не указан автором, снимок 12",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0128160735 1611300.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0128160735_1611300.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0128160735-1615520",
  "file": "img/commons-ultrasound-scan-nd-0128160735-1615520.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0128160735 1615520.png",
  "title": "Срез не указан автором, снимок 13",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0128160735 1615520.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0128160735_1615520.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-0128160735-1615590",
  "file": "img/commons-ultrasound-scan-nd-0128160735-1615590.png",
  "label": "Wikimedia Commons: Ultrasound Scan ND 0128160735 1615590.png",
  "title": "Срез не указан автором, снимок 14",
  "titleStatus": "draft",
  "caption": "Medical ultrasound image. Provided as-is. Please feel free to categorise, add description, crop.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 0128160735 1615590.png",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_0128160735_1615590.png",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-093",
  "file": "img/commons-ultrasound-scan-nd-093.jpg",
  "label": "Wikimedia Commons: Ultrasound Scan ND 093.jpg",
  "title": "Срез не указан автором, снимок 15",
  "titleStatus": "draft",
  "caption": "Ultrasound scan. Provided as-is. Please feel free to categorise, add description, crop or rename.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 093.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_093.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
 {
  "id": "commons-ultrasound-scan-nd-253",
  "file": "img/commons-ultrasound-scan-nd-253.jpg",
  "label": "Wikimedia Commons: Ultrasound Scan ND 253.jpg",
  "title": "Срез не указан автором, снимок 16",
  "titleStatus": "draft",
  "caption": "Ultrasound scan. Provided as-is. Please feel free to categorise, add description, crop or rename.",
  "captionRu": "УЗ-снимок без описания. Срез автор не указал.",
  "group": "Срез не определён (Nevit Dilmen)",
  "cards": [],
  "status": "approved",
  "source": {
   "kind": "commons",
   "authors": "Nevit Dilmen",
   "title": "Ultrasound Scan ND 253.jpg",
   "url": "https://commons.wikimedia.org/wiki/File:Ultrasound_Scan_ND_253.jpg",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "reviewedBy": "Жумагулов Н.М.",
  "reviewedAt": "2026-11-12"
 },
  {
    "id": "pmc8306830-f1a",
    "file": "img/pmc8306830-f1a.jpg",
    "label": "Diagnostics 2021, рис. 1a",
    "title": "Норма, 4CV, 20 нед",
    "titleStatus": "draft",
    "caption": "High-resolution ultrasonography of the fetal heart at 20 weeks' gestation: (a) Four-chamber view showing right atrium (RA), left atrium (LA), right ventricle (RV), and left ventricle (LV).",
    "captionRu": "Четырёхкамерный срез сердца плода 20 недель: правое (RA) и левое (LA) предсердия, правый (RV) и левый (LV) желудочки.",
    "group": "Норма и методика",
    "cards": [
      "view:4cv"
    ],
    "status": "approved",
    "reviewedBy": "Жумагулов Н.М.",
    "reviewedAt": "2026-11-26",
    "source": {
      "kind": "article",
      "authors": "Leung KY.",
      "title": "Applications of Advanced Ultrasound Technology in Obstetrics.",
      "journal": "Diagnostics (Basel)",
      "year": 2021,
      "figure": "Fig. 1a",
      "pmcid": "PMC8306830",
      "url": "https://doi.org/10.3390/diagnostics11071217",
      "license": "CC BY",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    "id": "pmc8306830-f1b",
    "file": "img/pmc8306830-f1b.jpg",
    "label": "Diagnostics 2021, рис. 1b",
    "title": "Норма, LVOT, 20 нед",
    "titleStatus": "draft",
    "caption": "High-resolution ultrasonography of the fetal heart at 20 weeks' gestation: (b) Five-chamber view showing ascending aorta (AAo) arising from the left ventricle, the right and left superior pulmonary veins (RSPV, LSPV) enter the left atrium (LA), and descending aorta (DAo) behind the LA.",
    "captionRu": "Пятикамерный срез (LVOT), 20 недель: восходящая аорта (AAo) отходит от левого желудочка; правая и левая верхние лёгочные вены (RSPV, LSPV) впадают в левое предсердие (LA); нисходящая аорта (DAo) — позади ЛП.",
    "group": "Норма и методика",
    "cards": [
      "view:lvot"
    ],
    "status": "approved",
    "reviewedBy": "Жумагулов Н.М.",
    "reviewedAt": "2026-11-26",
    "source": {
      "kind": "article",
      "authors": "Leung KY.",
      "title": "Applications of Advanced Ultrasound Technology in Obstetrics.",
      "journal": "Diagnostics (Basel)",
      "year": 2021,
      "figure": "Fig. 1b",
      "pmcid": "PMC8306830",
      "url": "https://doi.org/10.3390/diagnostics11071217",
      "license": "CC BY",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    "id": "pmc8306830-f1c",
    "file": "img/pmc8306830-f1c.jpg",
    "label": "Diagnostics 2021, рис. 1c",
    "title": "Норма, 3VV, 20 нед",
    "titleStatus": "draft",
    "caption": "High-resolution ultrasonography of the fetal heart at 20 weeks' gestation: (c) Three-vessel view showing the PA dividing into the left (LPA) and right (RPA) PA, AAo, and the superior vena cava (SVC).",
    "captionRu": "Срез трёх сосудов, 20 недель: лёгочная артерия (PA) делится на левую (LPA) и правую (RPA) ветви; восходящая аорта (AAo) и верхняя полая вена (SVC).",
    "group": "Норма и методика",
    "cards": [
      "view:3vv"
    ],
    "status": "approved",
    "reviewedBy": "Жумагулов Н.М.",
    "reviewedAt": "2026-11-26",
    "source": {
      "kind": "article",
      "authors": "Leung KY.",
      "title": "Applications of Advanced Ultrasound Technology in Obstetrics.",
      "journal": "Diagnostics (Basel)",
      "year": 2021,
      "figure": "Fig. 1c",
      "pmcid": "PMC8306830",
      "url": "https://doi.org/10.3390/diagnostics11071217",
      "license": "CC BY",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    "id": "pmc8306830-f1d",
    "file": "img/pmc8306830-f1d.jpg",
    "label": "Diagnostics 2021, рис. 1d",
    "title": "Норма, 3VT, 20 нед",
    "titleStatus": "draft",
    "caption": "High-resolution ultrasonography of the fetal heart at 20 weeks' gestation: (d) Three-vessel and trachea view showing PA with the ductal branch (DA) joining the DAo, AAo, SVC, and trachea (T); Thymus is anterior to the three vessels.",
    "captionRu": "Срез трёх сосудов и трахеи, 20 недель: лёгочная артерия (PA) с артериальным протоком (DA), впадающим в нисходящую аорту (DAo); восходящая аорта (AAo), ВПВ (SVC), трахея (T); кпереди от сосудов — тимус.",
    "group": "Норма и методика",
    "cards": [
      "view:3vt"
    ],
    "status": "approved",
    "reviewedBy": "Жумагулов Н.М.",
    "reviewedAt": "2026-11-26",
    "source": {
      "kind": "article",
      "authors": "Leung KY.",
      "title": "Applications of Advanced Ultrasound Technology in Obstetrics.",
      "journal": "Diagnostics (Basel)",
      "year": 2021,
      "figure": "Fig. 1d",
      "pmcid": "PMC8306830",
      "url": "https://doi.org/10.3390/diagnostics11071217",
      "license": "CC BY",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
    }
  }
];
