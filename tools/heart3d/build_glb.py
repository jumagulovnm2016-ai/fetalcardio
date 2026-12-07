"""Сборка 3D-моделей сердца плода (models/heart-<id>.glb) из атласов KCL.

Источник: Uus A. et al. J Cardiovasc Magn Reson 2022;24:71, doi:10.1186/s12968-022-00902-z.
Атласы black-blood T2w, 0,6 мм, III триместр (29–34 нед.): норма, коарктация аорты (COA),
правая дуга аорты с аберрантной левой подключичной артерией (RAA), двойная дуга аорты (DAA).
Лицензия CC0 1.0. Все атласы в одном пространстве (одна матрица, одни оси).
Разметка t2w-heart-labels-<ATLAS>-06.nii.gz используется без изменений. Кровяное русло (все метки,
кроме трахеи) — одна сглаженная поверхность по объединённой маске (marching cubes + сглаживание
Таубина + упрощение сетки); каждая грань получает метку ближайшего вокселя, и поверхность делится
на сегменты по меткам. Так соседние сегменты (дуга и нисходящая аорта и т. п.) сходятся без швов.

Оси модели (Three.js): X — к левой стороне плода, Y — краниально, Z — кпереди.
Запуск: python3 tools/heart3d/build_glb.py <папка t2w_black_blood атласа> [id ...]
  id: normal, coa, raa, daa (по умолчанию все) → models/heart-<id>.glb, tools/heart3d/build-info-<id>.json
Нужны: nibabel, numpy, scipy, scikit-image, trimesh, fast-simplification.
После сборки: python3 tools/heart3d/clean_septa.py models/heart-*.glb — убирает из МЖП/МПП обрывки наружной стенки.
"""
import sys, json, numpy as np, nibabel as nib, trimesh
from scipy import ndimage
from skimage import measure

# id метки → (ключ, цвет). Названия и номера — в data/heart3d.js.
LABELS = {
    21: ("ra", "#4f7fd6"), 20: ("rv", "#2f5fc4"), 19: ("la", "#e0605a"), 18: ("lv", "#c8403a"),
    5: ("aoarch", "#d63a32"), 7: ("dao", "#b8302a"), 9: ("lsa", "#e07068"), 10: ("bca", "#e07068"), 11: ("lcca", "#e07068"),
    8: ("mpa", "#6c8fe0"), 4: ("rpa", "#86a4ea"), 3: ("lpa", "#86a4ea"), 6: ("duct", "#d9a636"),
    2: ("svc", "#3a6ab8"), 1: ("ivc", "#3a6ab8"), 14: ("innv", "#5a82c8"), 13: ("azv", "#5a82c8"),
    12: ("pv", "#e88a84"), 22: ("trachea", "#c9c9c9"),
}
# Отличия меток в атласах пороков (по файлам Label-descriptions-*.txt):
# RAA: 5 — правая дуга, 9 — аберрантная левая подключичная, 10 — правая общая сонная, 23 — правая подключичная;
# DAA: 5 — две дуги (доминирует правая), 10 — правая общая сонная, 23 — правая подключичная.
ATLASES = {
    "normal": ("normal", {}),
    "coa": ("COA", {}),
    "raa": ("RAA", {9: ("alsa", "#e07068"), 10: ("rcca", "#e07068"), 23: ("rsa", "#e07068")}),
    "daa": ("DAA", {10: ("rcca", "#e07068"), 23: ("rsa", "#e07068")}),
}
# уровни срезов в вокселях атласа (ось S), подобраны по срезам меток каждого атласа
PLANES_K = {
    "normal": {"4cv": 87, "3vv": 108, "3vt": 116},
    "coa": {"4cv": 87, "3vt": 115},
    "raa": {"4cv": 87, "3vt": 119},
    "daa": {"4cv": 87, "3vt": 124},
}

# Сосуды и камеры, просветы которых в норме и при этих аномалиях переходят друг в друга (по номерам меток).
# Поверхность кровяного русла строится по объединённой маске, поэтому на этих стыках швов нет.
# Касающиеся метки вне списка (например, безымянная вена и дуга, непарная вена и нисходящая аорта)
# перед объединением разводятся на один воксель, чтобы сглаживание не создало ложного соустья.
CONTINUOUS = {
    frozenset(p) for p in [
        (21, 20), (19, 18), (19, 12), (1, 21), (8, 20), (5, 18),      # камеры, вены, клапанные стыки
        (6, 7), (6, 8), (3, 8), (4, 8), (3, 4), (6, 3), (6, 4),        # лёгочный ствол, ветви, проток
        (2, 21), (14, 2), (13, 2),                                     # ВПВ, безымянная и непарная вены
        (5, 7), (5, 6), (5, 9), (5, 10), (5, 11), (5, 23),             # аорта: перешеек, ветви дуги
        (6, 9),                                                        # RAA: проток — аберрантная ЛПкА
    ]
}
TRACHEA = 22

# Миокард и перегородки — по МРТ-изображению атласа (t2w-atlas-<ATLAS>-06.nii.gz): на black-blood T2w полости
# тёмные, миокард серый, лёгкие светлые. Ткань = воксели вне просветов, темнее порога, не дальше MYO_MAX_MM
# от камер и связанные с ними. Перегородки — ткань, лежащая ближе MYO_MAX_MM к обеим камерам пары.
# Яркость атласов в разных единицах, поэтому порог относительный: доля пути от медианы полостей камер
# до медианы ткани в 6–8 мм от камер (лёгкие). У нормы (полости ~240, лёгкие ~1360) доля 0,68 даёт ~1000.
MYO_MODELS = {"normal", "coa", "raa", "daa"}
MYO_THR_FRAC = 0.68
MYO_MAX_MM = 4.2
MYO_KEYS = {1: ("myo", "#c48a7c"), 2: ("ivs", "#b0675c"), 3: ("ias", "#b0675c")}

def myocardium(T, d, vox_mm):
    ch = np.isin(d, [18, 19, 20, 21]); blood = d > 0
    dist = ndimage.distance_transform_edt(~ch) * vox_mm
    lo = np.median(T[ch]); hi = np.median(T[(dist > 6) & (dist <= 8) & ~blood])
    thr = lo + MYO_THR_FRAC * (hi - lo)
    m = (dist <= MYO_MAX_MM) & ~blood & (T < thr)
    lab, _ = ndimage.label(m | ch)
    m &= np.isin(lab, np.unique(lab[ch]))
    m = ndimage.binary_closing(m | ch, iterations=2) & ~blood
    m = ndimage.binary_opening(m, iterations=1)
    m = ndimage.binary_fill_holes(m | ch) & ~blood
    dd = {l: ndimage.distance_transform_edt(d != l) * vox_mm for l in (18, 19, 20, 21)}
    out = np.zeros(d.shape, np.int16); out[m] = 1
    out[m & (dd[18] < MYO_MAX_MM) & (dd[20] < MYO_MAX_MM)] = 2      # МЖП: между ЛЖ и ПЖ
    out[m & (dd[19] < MYO_MAX_MM) & (dd[21] < MYO_MAX_MM)] = 3      # МПП: между ЛП и ПП
    return out, dd

def label_wall_faces(mesh, dd, A, M, center):
    """Грань стенки → МЖП / МПП, если её центр ближе MYO_MAX_MM (+1 воксель) к обеим камерам пары, иначе миокард."""
    Minv = np.linalg.inv(M); Ainv = np.linalg.inv(A)
    ijk = np.rint(((mesh.triangles_center + center) @ Minv.T) @ Ainv[:3, :3].T + Ainv[:3, 3]).astype(int)
    ijk = tuple(np.clip(ijk, 0, np.array(dd[18].shape) - 1).T)
    lim = MYO_MAX_MM + 0.6
    lab = np.ones(len(mesh.faces), np.int16)
    lab[(dd[18][ijk] < lim) & (dd[20][ijk] < lim)] = 2
    lab[(dd[19][ijk] < lim) & (dd[21][ijk] < lim)] = 3
    return lab

def separate(d, keep):
    """Обнуляет воксели касания несвязанных меток (у большей по объёму метки)."""
    d = d.copy()
    vol = {l: int((d == l).sum()) for l in np.unique(d) if l}
    for ax in range(3):
        a = np.moveaxis(d, ax, 0)
        for x, y, sl_x, sl_y in [(a[:-1], a[1:], np.s_[:-1], np.s_[1:]), (a[1:], a[:-1], np.s_[1:], np.s_[:-1])]:
            m = (x != y) & (x > 0) & (y > 0)
            if not m.any(): continue
            bad = np.zeros_like(m)
            for p, q in set(zip(x[m].tolist(), y[m].tolist())):
                if frozenset((p, q)) in keep or p == TRACHEA or q == TRACHEA: continue
                if vol[p] >= vol[q]: bad |= (x == p) & (y == q)
            x[bad] = 0
    return d

def surface(mask, A, M, center, faces, level=0.45):
    """Маска → сглаженная замкнутая поверхность в осях модели (мм)."""
    pad = np.pad(mask, 3).astype(np.float32)
    v, f, _, _ = measure.marching_cubes(ndimage.gaussian_filter(pad, 0.9), level)
    vox = v - 3
    mesh = trimesh.Trimesh((vox @ A[:3, :3].T + A[:3, 3]) @ M.T - center, f[:, ::-1], process=True)
    trimesh.smoothing.filter_taubin(mesh, iterations=15)
    if len(mesh.faces) > faces:
        mesh = mesh.simplify_quadric_decimation(face_count=faces)
    mesh.fix_normals()
    return mesh

def label_faces(mesh, vol, A, M, center):
    """Каждой грани — метка ближайшего ненулевого вокселя vol; затем сглаживание границ (большинство соседей)."""
    _, idx = ndimage.distance_transform_edt(vol == 0, return_indices=True)
    Minv = np.linalg.inv(M); Ainv = np.linalg.inv(A)
    cen = (mesh.triangles_center + center) @ Minv.T
    ijk = np.rint(cen @ Ainv[:3, :3].T + Ainv[:3, 3]).astype(int)
    ijk = np.clip(ijk, 0, np.array(vol.shape) - 1)
    flab = vol[tuple(idx[:, ijk[:, 0], ijk[:, 1], ijk[:, 2]])]
    adj = mesh.face_adjacency
    for _ in range(2):
        nb = [[] for _ in range(len(flab))]
        for a, b in adj: nb[a].append(flab[b]); nb[b].append(flab[a])
        new = flab.copy()
        for i, n in enumerate(nb):
            if len(n) >= 2 and n.count(n[0]) == len(n) and n[0] != flab[i]: new[i] = n[0]
        flab = new
    return flab

def face_part(mesh, flab, lid):
    """Грани с меткой lid как отдельная сетка; нормали — от общей поверхности (без ступенек освещения на стыках)."""
    fi = np.where(flab == lid)[0]
    if not len(fi): raise SystemExit(f"метка {lid} не получила граней")
    used = np.unique(mesh.faces[fi])
    remap = np.full(len(mesh.vertices), -1); remap[used] = np.arange(len(used))
    return trimesh.Trimesh(mesh.vertices[used], remap[mesh.faces[fi]], vertex_normals=mesh.vertex_normals[used], process=False)

# ---------- Схематичные клапаны и овальное окно ----------
# Клапанов на МРТ «чёрная кровь» не видно. Положение и размер кольца берутся из разметки: стык двух меток
# (например ПП и ПЖ) — плоскость кольца (главные оси точек стыка), радиус = 2·√(средняя дисперсия в плоскости).
# Створки — условные секторы диска (закрытый клапан), число створок по анатомии; ориентация комиссур условная.
VALVES = [  # (ключ, метка выше по току, метка ниже по току, число створок, цвет)
    ("tvalve", 21, 20, 3, "#efe3c2"), ("mvalve", 19, 18, 2, "#efe3c2"),
    ("pvalve", 20, 8, 3, "#efe3c2"), ("avalve", 18, 5, 3, "#efe3c2"),
]
FO_KEY, FO_COLOR = "foflap", "#efe3c2"
FO_HOLE_FRAC = 0.3      # радиус отверстия — доля радиуса МПП (условно)

def plane_fit(pts):
    c = pts.mean(0); w, v = np.linalg.eigh(np.cov((pts - c).T))
    return c, v[:, 0], v[:, 1], v[:, 2], 2 * np.sqrt(max((w[1] + w[2]) / 2, 1e-6))

def contact_points(d, p, q, A, M, center):
    pts = []
    for ax in range(3):
        a = np.moveaxis(d, ax, 0)
        for x, y in [(a[:-1], a[1:]), (a[1:], a[:-1])]:
            idx = np.argwhere((x == p) & (y == q)).astype(float)
            if not len(idx): continue
            idx[:, 0] += .5                                   # середина между соседними вокселями
            idx = np.insert(np.delete(idx, 0, 1), ax, idx[:, 0], 1)
            pts.append(idx)
    if not pts: return None
    v = np.vstack(pts)
    return (v @ A[:3, :3].T + A[:3, 3]) @ M.T - center

def disk_valve(c, n, e1, e2, R, leaflets, dome=0.15, thick=0.35, gap_deg=5, ring=True):
    """Закрытый клапан: n — направление тока; створки — секторы диска с куполом против тока + кольцо."""
    parts = []
    seg = 28 // leaflets * leaflets
    for k in range(leaflets):
        a0 = 2 * np.pi * k / leaflets + np.radians(gap_deg) / 2
        a1 = 2 * np.pi * (k + 1) / leaflets - np.radians(gap_deg) / 2
        rs = np.linspace(0, .94 * R, 6)[1:]; ang = np.linspace(a0, a1, max(4, seg // leaflets))
        top = [c - n * dome * R]
        for r in rs:
            for t in ang:
                top.append(c + r * (np.cos(t) * e1 + np.sin(t) * e2) - n * dome * R * (1 - (r / R) ** 2))
        top = np.array(top); bot = top + n * thick
        na = len(ang); F = []
        def vid(ri, ai): return 1 + ri * na + ai
        for ai in range(na - 1): F.append([0, vid(0, ai), vid(0, ai + 1)])
        for ri in range(len(rs) - 1):
            for ai in range(na - 1):
                a_, b_, c_, d_ = vid(ri, ai), vid(ri, ai + 1), vid(ri + 1, ai), vid(ri + 1, ai + 1)
                F += [[a_, c_, b_], [b_, c_, d_]]
        F = np.array(F); nv = len(top)
        V = np.vstack([top, bot]); F2 = np.vstack([F, F[:, ::-1] + nv])
        # боковые стенки по контуру сектора
        rim = [0] + [vid(ri, 0) for ri in range(len(rs))] + [vid(len(rs) - 1, ai) for ai in range(1, na)] + [vid(ri, na - 1) for ri in range(len(rs) - 2, -1, -1)] + [0]
        side = []
        for u, w in zip(rim[:-1], rim[1:]):
            side += [[u, w, w + nv], [u, w + nv, u + nv]]
        parts.append(trimesh.Trimesh(V, np.vstack([F2, side]), process=True))
    if ring:
        t = np.linspace(0, 2 * np.pi, 48, endpoint=False); ph = np.linspace(0, 2 * np.pi, 8, endpoint=False)
        rr = 0.3
        V = []
        for ti in t:
            radial = np.cos(ti) * e1 + np.sin(ti) * e2
            for pi in ph:
                V.append(c + (R + rr * np.cos(pi)) * radial + rr * np.sin(pi) * n)
        V = np.array(V); F = []
        for i in range(len(t)):
            for j in range(len(ph)):
                a_ = i * len(ph) + j; b_ = i * len(ph) + (j + 1) % len(ph)
                c_ = ((i + 1) % len(t)) * len(ph) + j; d_ = ((i + 1) % len(t)) * len(ph) + (j + 1) % len(ph)
                F += [[a_, c_, b_], [b_, c_, d_]]
        parts.append(trimesh.Trimesh(V, np.array(F), process=True))
    m = trimesh.util.concatenate(parts); m.fix_normals()
    return m

def foramen_ovale(wl, d, A, M, center, vox_mm):
    """Схематичное овальное окно: отверстие в центре МПП (воксели стенки → кровь ближайшего предсердия) и клапан со стороны ЛП."""
    ias = np.argwhere(wl == 3)
    if len(ias) < 20: return None
    pts = (ias @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    c, n, e1, e2, R = plane_fit(pts)
    ra = (np.argwhere(d == 21).mean(0) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    la = (np.argwhere(d == 19).mean(0) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    if np.dot(la - ra, n) < 0: n = -n                         # нормаль от ПП к ЛП
    r = FO_HOLE_FRAC * R
    world = (np.argwhere(wl > 0) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    rel = world - c; inplane = rel - np.outer(rel @ n, n)
    hole = (np.linalg.norm(inplane, axis=1) < r) & (np.abs(rel @ n) < 3)
    hv = np.argwhere(wl > 0)[hole]
    return {"c": c, "n": n, "e1": e1, "e2": e2, "r": r, "voxels": hv}

# ---------- Кровоток плода для анимации (схема) ----------
# Осевые линии — кратчайшие пути внутри просвета (стоимость шага растёт у стенки, путь держится середины),
# через центры клапанов и овального окна. Маршруты — классическая схема кровообращения плода:
# «venous»: ВПВ → ПП → ТК → ПЖ → КЛА → ЛС → проток → нисходящая аорта (+ ветви ЛА);
# «ovale»: НПВ → ПП → овальное окно → ЛП → МК → ЛЖ → АК → дуга (+ ветви дуги) → нисходящая аорта;
# «pulm»: лёгочные вены → ЛП. Пропорции потоков не моделируются.
from skimage.graph import route_through_array

def flow_paths(blood, d, fo, A, M, center, labels, valve_c):
    lab_of = {key: lid for lid, (key, _) in labels.items()}
    edt = ndimage.distance_transform_edt(blood > 0)
    box = np.argwhere(blood > 0); lo = np.maximum(box.min(0) - 2, 0); hi = box.max(0) + 3
    sl = tuple(slice(a, b) for a, b in zip(lo, hi))
    cost = np.where(blood[sl] > 0, 1.0 / (edt[sl] + 0.3) ** 2, 1e6)
    Minv = np.linalg.inv(M); Ainv = np.linalg.inv(A)
    def to_vox(p):
        v = np.rint(((p + center) @ Minv.T) @ Ainv[:3, :3].T + Ainv[:3, 3]).astype(int)
        # ближайший воксель просвета с максимальной глубиной в окрестности 2 вокселей
        best, bd = None, -1
        for dx in range(-2, 3):
            for dy in range(-2, 3):
                for dz in range(-2, 3):
                    q = v + (dx, dy, dz)
                    if blood[tuple(q)] > 0 and edt[tuple(q)] > bd: best, bd = q, edt[tuple(q)]
        return best if best is not None else v
    def deep(key, pick):
        """Точка метки: самая верхняя/нижняя/дальняя среди глубоких вокселей (не у стенки)."""
        pts = np.argwhere(blood == lab_of[key])
        dep = edt[tuple(pts.T)]; pts = pts[dep >= max(1.0, np.percentile(dep, 50))]
        w = (pts @ A[:3, :3].T + A[:3, 3]) @ M.T - center
        return pts[pick(w)]
    top = lambda w: np.argmax(w[:, 1]); bottom = lambda w: np.argmin(w[:, 1])
    def far_from(c):
        return lambda w: np.argmax(np.linalg.norm(w - c, axis=1))
    def route(points):
        out = []
        for a, b in zip(points[:-1], points[1:]):
            idx, _ = route_through_array(cost, tuple(np.asarray(a) - lo), tuple(np.asarray(b) - lo), fully_connected=True, geometric=True)
            seg = np.array(idx) + lo
            out.append(seg if not out else seg[1:])
        v = np.vstack(out).astype(float)
        w = (v @ A[:3, :3].T + A[:3, 3]) @ M.T - center
        # сглаживание и прореживание (~1 мм)
        k = 5; pad = np.vstack([np.repeat(w[:1], k, 0), w, np.repeat(w[-1:], k, 0)])
        w = np.array([pad[i:i + 2 * k + 1].mean(0) for i in range(len(w))])
        keep = [0]
        for i in range(1, len(w)):
            if np.linalg.norm(w[i] - w[keep[-1]]) >= 1.0: keep.append(i)
        if keep[-1] != len(w) - 1: keep.append(len(w) - 1)
        return np.round(w[keep], 2).tolist()
    V = lambda key: to_vox(valve_c[key])
    mpa_c = (np.argwhere(d == lab_of["mpa"]).mean(0) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    paths = []
    svc, ivc = deep("svc", top), deep("ivc", bottom)
    dao_end = deep("dao", bottom)
    duct = deep("duct", lambda w: np.argmax(w[:, 1]))
    paths.append({"kind": "venous", "pts": route([svc, V("tvalve"), V("pvalve"), duct, dao_end])})
    for br in ("rpa", "lpa"):
        paths.append({"kind": "venous", "pts": route([V("pvalve"), deep(br, far_from(mpa_c))])})
    arch_top = deep("aoarch", top)
    via = [ivc] + ([to_vox(fo["c"])] if fo is not None else []) + [V("mvalve"), V("avalve"), arch_top, dao_end]
    paths.append({"kind": "ovale", "pts": route(via)})
    for br in ("bca", "lcca", "lsa", "rcca", "rsa", "alsa"):
        if br in lab_of: paths.append({"kind": "ovale", "pts": route([V("avalve"), deep(br, top)])})
    paths.append({"kind": "pulm", "pts": route([deep("pv", far_from(valve_c["mvalve"])), V("mvalve")])})
    return paths

def main(path, out_glb, out_json, extra=None, planes_k=None, myo_img=None):
    labels = {**LABELS, **(extra or {})}
    img = nib.load(path)
    d = np.asarray(img.dataobj).astype(np.int16)
    A = img.affine
    # RAS (мм) → оси Three.js: X = -R (влево плода), Y = S, Z = A
    M = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float)
    allv = np.argwhere(d > 0) @ A[:3, :3].T + A[:3, 3]
    center = ((allv.min(0) + allv.max(0)) / 2) @ M.T
    present = set(np.unique(d).tolist()) - {0}
    if present != set(labels):
        raise SystemExit(f"метки атласа {sorted(present)} не совпадают со списком {sorted(labels)}")
    vox_mm = float(img.header.get_zooms()[0])
    vox_cm3 = float(np.prod(img.header.get_zooms()[:3])) / 1000
    info = {}

    wl = fo = None; blood_src = np.where(d == TRACHEA, 0, d); cont = set(CONTINUOUS)
    if myo_img is not None:
        T = np.asarray(nib.load(myo_img).dataobj).astype(float)
        if T.shape != d.shape or not np.allclose(nib.load(myo_img).affine, A): raise SystemExit("изображение атласа не совпадает с разметкой")
        wl, dd = myocardium(T, d, vox_mm)
        fo = foramen_ovale(wl, d, A, M, center, vox_mm)
        if fo is not None:
            # отверстие: воксели стенки в окне становятся кровью ближайшего предсердия; ПП–ЛП сообщаются только здесь
            hv = tuple(fo["voxels"].T); wl[hv] = 0
            near = np.where(dd[21][hv] <= dd[19][hv], 21, 19)
            blood_src = blood_src.copy(); blood_src[hv] = near
            cont.add(frozenset((19, 21)))
            info["fo_radius_mm"] = round(float(fo["r"]), 2)

    blood = separate(blood_src, cont)
    pool = surface(blood > 0, A, M, center, 70000)
    flab = label_faces(pool, blood, A, M, center)

    scene = trimesh.Scene(); stats = {}
    def add(part, key, color, lid, volume_vox):
        rgb = trimesh.visual.color.hex_to_rgba(color)
        part.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=rgb, metallicFactor=0.0, roughnessFactor=0.55, name=key))
        scene.add_geometry(part, node_name=key, geom_name=key)
        stats[key] = {"label": lid, "faces": int(len(part.faces)), "volume_cm3": round(float(volume_vox) * vox_cm3, 2),
                      "centroid": [round(float(x), 1) for x in part.vertices.mean(0)]}
    for lid, (key, color) in labels.items():
        if lid == TRACHEA:
            part = surface(d == TRACHEA, A, M, center, 2500)
        else:
            part = face_part(pool, flab, lid)
        add(part, key, color, lid, (d == lid).sum())
    if wl is not None:
        # уровень 0,55: поверхность миокарда чуть отступает от поверхности полостей — без мерцания на стыке
        wall = surface(wl > 0, A, M, center, 30000, level=0.55)
        wlab = label_wall_faces(wall, dd, A, M, center)
        for wid, (key, color) in MYO_KEYS.items():
            if key == "myo": continue   # миокард в модели не выводится (решение автора 01.12.2026), только МЖП и МПП
            add(face_part(wall, wlab, wid), key, color, 100 + wid, (wl == wid).sum())
        # схематичные клапаны по стыкам меток
        valve_c, motion = {}, {"valves": {}, "chambers": {}}
        for vi, (key, up, down, nl, color) in enumerate(VALVES):
            pts = contact_points(d, up, down, A, M, center)
            if pts is None or len(pts) < 10: raise SystemExit(f"нет стыка меток {up}/{down} для {key}")
            c, n, e1, e2, R = plane_fit(pts)
            cu = (np.argwhere(d == up).mean(0) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
            if np.dot(c - cu, n) < 0: n = -n                   # нормаль — по току крови
            add(disk_valve(c, n, e1, e2, R, nl), key, color, 200 + vi, 0)
            valve_c[key] = c
            motion["valves"][key] = {"c": np.round(c, 2).tolist(), "n": np.round(n, 4).tolist(), "R": round(float(R), 2),
                                     "phase": "av" if key in ("tvalve", "mvalve") else "sl"}
            info[key] = {"annulus_diameter_mm": round(float(2 * R), 1), "contact_points": int(len(pts))}
        if fo is not None:
            # клапан овального окна (первичная перегородка) — со стороны ЛП, купол в ЛП
            flap = disk_valve(fo["c"] + fo["n"] * 1.2, -fo["n"], fo["e1"], fo["e2"], fo["r"] * 1.35, 1,
                              dome=0.25, thick=0.3, gap_deg=0, ring=False)
            add(flap, FO_KEY, FO_COLOR, 210, 0)
        # параметры сокращения: центр и радиус каждой камеры (мм, оси модели)
        for lid, key in ((21, "ra"), (20, "rv"), (19, "la"), (18, "lv")):
            w = (np.argwhere(d == lid) @ A[:3, :3].T + A[:3, 3]) @ M.T - center
            motion["chambers"][key] = {"c": np.round(w.mean(0), 2).tolist(), "r": round(float(np.sqrt(((w - w.mean(0)) ** 2).sum(1).mean())), 2)}
        motion["paths"] = flow_paths(blood, d, fo, A, M, center, labels, valve_c)
        json.dump(motion, open(out_glb.replace(".glb", ".flow.json"), "w"), separators=(",", ":"))
    scene.export(out_glb, include_normals=True)
    planes = {k: round(float((A[2, 2] * kk + A[2, 3]) - center[1]), 2) for k, kk in planes_k.items()}
    json.dump({"planesY": planes, "schematic": info, "structures": stats}, open(out_json, "w"), ensure_ascii=False, indent=1)
    print(out_glb, sum(s["faces"] for s in stats.values()), "faces", planes, info)

if __name__ == "__main__":
    import os
    folder = sys.argv[1]
    for mid in sys.argv[2:] or list(ATLASES):
        name, extra = ATLASES[mid]
        main(os.path.join(folder, f"t2w-heart-labels-{name}-06.nii.gz"), f"models/heart-{mid}.glb",
             f"tools/heart3d/build-info-{mid}.json", extra, PLANES_K[mid],
             os.path.join(folder, f"t2w-atlas-{name}-06.nii.gz") if mid in MYO_MODELS else None)
