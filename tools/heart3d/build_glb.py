"""Сборка 3D-моделей сердца плода (models/heart-<id>.glb) из атласов KCL.

Источник: Uus A. et al. J Cardiovasc Magn Reson 2022;24:71, doi:10.1186/s12968-022-00902-z.
Атласы black-blood T2w, 0,6 мм, III триместр (29–34 нед.): норма, коарктация аорты (COA),
правая дуга аорты с аберрантной левой подключичной артерией (RAA), двойная дуга аорты (DAA).
Лицензия CC0 1.0. Все атласы в одном пространстве (одна матрица, одни оси).
Разметка t2w-heart-labels-<ATLAS>-06.nii.gz используется без изменений: каждая метка →
сглаженная поверхность (marching cubes + сглаживание Таубина + упрощение сетки).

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

def main(path, out_glb, out_json, extra=None, planes_k=None):
    labels = {**LABELS, **(extra or {})}
    img = nib.load(path)
    d = np.asarray(img.dataobj).astype(np.int16)
    A = img.affine
    # RAS (мм) → оси Three.js: X = -R (влево плода), Y = S, Z = A
    M = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float)
    allv = np.argwhere(d > 0) @ A[:3, :3].T + A[:3, 3]
    center = ((allv.min(0) + allv.max(0)) / 2) @ M.T
    scene = trimesh.Scene()
    stats = {}
    present = set(np.unique(d).tolist()) - {0}
    if present != set(labels):
        raise SystemExit(f"метки атласа {sorted(present)} не совпадают со списком {sorted(labels)}")
    for lid, (key, color) in labels.items():
        m = (d == lid)
        if m.sum() == 0:
            raise SystemExit(f"нет метки {lid}")
        pad = np.pad(m, 3).astype(np.float32)
        sm = ndimage.gaussian_filter(pad, 0.9)
        v, f, _, _ = measure.marching_cubes(sm, 0.45)
        v = v - 3
        v = (v @ A[:3, :3].T + A[:3, 3]) @ M.T - center
        f = f[:, ::-1]  # нормали наружу после смены осей/порядка
        mesh = trimesh.Trimesh(v, f, process=True)
        trimesh.smoothing.filter_taubin(mesh, iterations=15)
        target = 6000 if lid in (18, 19, 20, 21, 7, 5) else 2500
        if len(mesh.faces) > target:
            mesh = mesh.simplify_quadric_decimation(face_count=target)
        mesh.fix_normals()
        rgb = trimesh.visual.color.hex_to_rgba(color)
        mesh.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=rgb, metallicFactor=0.0, roughnessFactor=0.55, name=key))
        scene.add_geometry(mesh, node_name=key, geom_name=key)
        stats[key] = {"label": lid, "faces": int(len(mesh.faces)),
                      "volume_cm3": round(float(m.sum()) * float(np.prod(img.header.get_zooms()[:3])) / 1000, 2),
                      "centroid": [round(float(x), 1) for x in mesh.centroid]}
    scene.export(out_glb)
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
