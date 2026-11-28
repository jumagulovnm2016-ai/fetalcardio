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

def surface(mask, A, M, center, faces):
    """Маска → сглаженная замкнутая поверхность в осях модели (мм)."""
    pad = np.pad(mask, 3).astype(np.float32)
    v, f, _, _ = measure.marching_cubes(ndimage.gaussian_filter(pad, 0.9), 0.45)
    vox = v - 3
    mesh = trimesh.Trimesh((vox @ A[:3, :3].T + A[:3, 3]) @ M.T - center, f[:, ::-1], process=True)
    trimesh.smoothing.filter_taubin(mesh, iterations=15)
    if len(mesh.faces) > faces:
        mesh = mesh.simplify_quadric_decimation(face_count=faces)
    mesh.fix_normals()
    return mesh

def main(path, out_glb, out_json, extra=None, planes_k=None):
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
    vox_cm3 = float(np.prod(img.header.get_zooms()[:3])) / 1000

    blood = separate(np.where(d == TRACHEA, 0, d), CONTINUOUS)
    pool = surface(blood > 0, A, M, center, 70000)
    # каждой грани — метка ближайшего вокселя исходной разметки
    _, idx = ndimage.distance_transform_edt(blood == 0, return_indices=True)
    Minv = np.linalg.inv(M); Ainv = np.linalg.inv(A)
    cen = (pool.triangles_center + center) @ Minv.T
    ijk = np.rint(cen @ Ainv[:3, :3].T + Ainv[:3, 3]).astype(int)
    ijk = np.clip(ijk, 0, np.array(d.shape) - 1)
    near = tuple(idx[:, ijk[:, 0], ijk[:, 1], ijk[:, 2]])
    flab = blood[near]
    # сглаживание границ сегментов: метка грани = большинство среди соседей (2 прохода)
    adj = pool.face_adjacency
    for _ in range(2):
        nb = [[] for _ in range(len(flab))]
        for a, b in adj: nb[a].append(flab[b]); nb[b].append(flab[a])
        new = flab.copy()
        for i, n in enumerate(nb):
            if len(n) >= 2 and n.count(n[0]) == len(n) and n[0] != flab[i]: new[i] = n[0]
        flab = new
    normals = pool.vertex_normals.copy()

    scene = trimesh.Scene(); stats = {}
    for lid, (key, color) in labels.items():
        if lid == TRACHEA:
            part = surface(d == TRACHEA, A, M, center, 2500)
        else:
            fi = np.where(flab == lid)[0]
            if not len(fi): raise SystemExit(f"метка {lid} не получила граней")
            part = pool.submesh([fi], append=True, repair=False)
            used = np.unique(pool.faces[fi])
            # нормали — от общей поверхности, чтобы на стыках не было ступеньки освещения
            remap = {int(o): n for n, o in enumerate(used)}
            part = trimesh.Trimesh(pool.vertices[used], np.vectorize(remap.get)(pool.faces[fi]),
                                   vertex_normals=normals[used], process=False)
        rgb = trimesh.visual.color.hex_to_rgba(color)
        part.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=rgb, metallicFactor=0.0, roughnessFactor=0.55, name=key))
        scene.add_geometry(part, node_name=key, geom_name=key)
        stats[key] = {"label": lid, "faces": int(len(part.faces)),
                      "volume_cm3": round(float((d == lid).sum()) * vox_cm3, 2),
                      "centroid": [round(float(x), 1) for x in part.vertices.mean(0)]}
    scene.export(out_glb, include_normals=True)
    planes = {k: round(float((A[2, 2] * kk + A[2, 3]) - center[1]), 2) for k, kk in planes_k.items()}
    json.dump({"planesY": planes, "structures": stats}, open(out_json, "w"), ensure_ascii=False, indent=1)
    print(out_glb, sum(s["faces"] for s in stats.values()), "faces", planes)

if __name__ == "__main__":
    import os
    folder = sys.argv[1]
    for mid in sys.argv[2:] or list(ATLASES):
        name, extra = ATLASES[mid]
        main(os.path.join(folder, f"t2w-heart-labels-{name}-06.nii.gz"), f"models/heart-{mid}.glb",
             f"tools/heart3d/build-info-{mid}.json", extra, PLANES_K[mid])
