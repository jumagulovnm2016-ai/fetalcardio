"""Сборка 3D-модели сердца плода (models/heart-normal.glb) из атласа KCL.

Источник: Uus A. et al. J Cardiovasc Magn Reson 2022;24:71, doi:10.1186/s12968-022-00902-z.
Атлас нормы (black-blood T2w, 0,6 мм, 29 плодов, 29–34 нед.), лицензия CC0 1.0.
Разметка t2w-heart-labels-normal-06.nii.gz используется без изменений: каждая метка →
сглаженная поверхность (marching cubes + сглаживание Таубина + упрощение сетки).

Миокард («myo») в разметке атласа отсутствует и строится здесь (приближение, черновик):
воксели вне всех меток, рядом с камерами (ЛЖ/ПЖ — не дальше MYO_CAP_VENT мм,
предсердия — MYO_CAP_ATR мм) и тёмные на T2-изображении атласа (< MYO_T: миокард и кровь
тёмные, лёгкие и жидкость — светлые). Внешний контур почти везде задаёт граница тёмного
силуэта сердца с лёгкими; предел толщины работает там, где этой границы нет (печень,
средостение). Перегородки — ткань между полостями.

Оси модели (Three.js): X — к левой стороне плода, Y — краниально, Z — кпереди.
Запуск: python3 tools/heart3d/build_glb.py <t2w-heart-labels-normal-06.nii.gz> <t2w-atlas-normal-06.nii.gz>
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
MYO_T, MYO_CAP_VENT, MYO_CAP_ATR = 1000.0, 4.8, 2.4   # порог яркости T2; пределы толщины, мм
MYO_COLOR = "#c98a86"
PLANES_K = {"4cv": 87, "3vv": 108, "3vt": 116}   # уровни срезов в вокселях атласа (ось S), подобраны по срезам меток

def myocardium(d, t2, vox):
    ch = np.isin(d, [18, 19, 20, 21])
    dist, idx = ndimage.distance_transform_edt(~ch, return_indices=True)
    near = d[idx[0], idx[1], idx[2]]
    cap = np.where(np.isin(near, [18, 20]), MYO_CAP_VENT, MYO_CAP_ATR) / vox
    m = (d == 0) & (dist <= cap) & (t2 < MYO_T)
    m = ndimage.binary_closing(m, iterations=1) & (d == 0)
    lab, n = ndimage.label(m)
    return lab == 1 + int(np.argmax(ndimage.sum(m, lab, range(1, n + 1))))

def surface(m, A, M, center, target, sigma=0.9):
    pad = np.pad(m, 3).astype(np.float32)
    sm = ndimage.gaussian_filter(pad, sigma)
    v, f, _, _ = measure.marching_cubes(sm, 0.45)
    v = v - 3
    v = (v @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    f = f[:, ::-1]  # нормали наружу после смены осей/порядка
    mesh = trimesh.Trimesh(v, f, process=True)
    trimesh.smoothing.filter_taubin(mesh, iterations=20)
    if len(mesh.faces) > target:
        mesh = mesh.simplify_quadric_decimation(face_count=target)
    mesh.fix_normals()
    return mesh

def main(path, t2path, out_glb, out_json):
    img = nib.load(path)
    d = np.asarray(img.dataobj).astype(np.int16)
    t2img = nib.load(t2path)
    assert np.allclose(t2img.affine, img.affine) and t2img.shape == d.shape, "сетки разметки и T2 не совпадают"
    t2 = np.asarray(t2img.dataobj).astype(np.float32)
    vox = float(img.header.get_zooms()[0])
    A = img.affine
    # RAS (мм) → оси Three.js: X = -R (влево плода), Y = S, Z = A
    M = np.array([[-1, 0, 0], [0, 0, 1], [0, 1, 0]], float)
    allv = np.argwhere(d > 0) @ A[:3, :3].T + A[:3, 3]
    center = ((allv.min(0) + allv.max(0)) / 2) @ M.T
    scene = trimesh.Scene()
    stats = {}
    items = list(LABELS.items()) + [(None, ("myo", MYO_COLOR))]
    for lid, (key, color) in items:
        m = myocardium(d, t2, vox) if lid is None else (d == lid)
        if m.sum() == 0:
            raise SystemExit(f"нет метки {lid}")
        target = 30000 if lid is None else 12000 if lid in (18, 19, 20, 21, 7) else 4000
        mesh = surface(m, A, M, center, target)
        rgb = trimesh.visual.color.hex_to_rgba(color)
        mesh.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=rgb, metallicFactor=0.0, roughnessFactor=0.55, name=key))
        scene.add_geometry(mesh, node_name=key, geom_name=key)
        stats[key] = {"label": lid if lid is not None else "derived", "faces": int(len(mesh.faces)),
                      "volume_cm3": round(float(m.sum()) * float(np.prod(img.header.get_zooms()[:3])) / 1000, 2),
                      "centroid": [round(float(x), 1) for x in mesh.centroid]}
    scene.export(out_glb)
    planes = {k: round(float((A[2, 2] * kk + A[2, 3]) - center[1]), 2) for k, kk in PLANES_K.items()}
    json.dump({"planesY": planes, "myo": {"t2_threshold": MYO_T, "cap_vent_mm": MYO_CAP_VENT, "cap_atr_mm": MYO_CAP_ATR}, "structures": stats}, open(out_json, "w"), ensure_ascii=False, indent=1)
    print(out_glb, sum(s["faces"] for s in stats.values()), "faces", planes)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "models/heart-normal.glb",
         sys.argv[4] if len(sys.argv) > 4 else "tools/heart3d/build-info.json")
