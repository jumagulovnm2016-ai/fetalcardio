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

Клапаны («mvalve», «tvalve», «avalve», «pvalve») — схематические, тоже черновик.
По атласу берутся только плоскость и размер кольца: стык меток ПП–ПЖ, ЛП–ЛЖ, ПЖ–ЛС, ЛЖ–Ао
(воксели одной метки не дальше 1 мм от другой) → центр, нормаль (наименьшая ось PCA),
эллипс кольца (полуоси 2√λ). Створки — условная геометрия в фазе диастолы: створки
атриовентрикулярных клапанов открыты и свисают в желудочек, полулунные заслонки сомкнуты.
Передняя створка МК — к аортальному клапану, септальная ТК — к митральному.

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
VALVE_COLOR = "#efd9a0"
VALVES = {  # ключ: (метка «до», метка «после»)
    "tvalve": (21, 20), "mvalve": (19, 18), "pvalve": (20, 8), "avalve": (18, 5)}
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

def sheet(P, t):
    """сетка точек P[nu, nv, 3] → замкнутая пластина толщиной t (мм)"""
    du = np.gradient(P, axis=0); dv = np.gradient(P, axis=1)
    N = np.cross(du, dv); N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-9
    top, bot = P + N * t / 2, P - N * t / 2
    nu, nv = P.shape[:2]
    V = np.vstack([top.reshape(-1, 3), bot.reshape(-1, 3)]); off = nu * nv
    ix = lambda i, j: i * nv + j
    F = []
    for i in range(nu - 1):
        for j in range(nv - 1):
            a, b, c, d = ix(i, j), ix(i + 1, j), ix(i + 1, j + 1), ix(i, j + 1)
            F += [[a, b, c], [a, c, d], [a + off, c + off, b + off], [a + off, d + off, c + off]]
    edge = [ix(i, 0) for i in range(nu)] + [ix(nu - 1, j) for j in range(1, nv)] + \
           [ix(i, nv - 1) for i in range(nu - 2, -1, -1)] + [ix(0, j) for j in range(nv - 2, 0, -1)]
    for k in range(len(edge)):
        a, b = edge[k], edge[(k + 1) % len(edge)]
        F += [[a, b + off, b], [a, a + off, b + off]]
    m = trimesh.Trimesh(V, np.array(F), process=True); m.fix_normals()
    return m

def ring(c, e1, e2, R1, R2, n, tube=0.35):
    th = np.linspace(0, 2 * np.pi, 72, endpoint=False); ph = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    V, F = [], []
    for t in th:
        p = c + e1 * R1 * np.cos(t) + e2 * R2 * np.sin(t)
        rad = p - c; rad /= np.linalg.norm(rad)
        for f in ph: V.append(p + tube * (np.cos(f) * rad + np.sin(f) * n))
    a, b = len(th), len(ph)
    for i in range(a):
        for j in range(b):
            p0, p1, p2, p3 = i * b + j, ((i + 1) % a) * b + j, ((i + 1) % a) * b + (j + 1) % b, i * b + (j + 1) % b
            F += [[p0, p1, p2], [p0, p2, p3]]
    m = trimesh.Trimesh(np.array(V), np.array(F), process=True); m.fix_normals()
    return m

def valve_planes(d, W, vox):
    out = {}
    for key, (a, b) in VALVES.items():
        da = ndimage.distance_transform_edt(d != a) * vox; db = ndimage.distance_transform_edt(d != b) * vox
        Pa = W(np.argwhere((d == a) & (db <= 1.0))); Pb = W(np.argwhere((d == b) & (da <= 1.0)))
        P = np.vstack([Pa, Pb]); c = P.mean(0)
        w, v = np.linalg.eigh(np.cov((P - c).T))
        n = v[:, 0] * (1 if v[:, 0] @ (Pb.mean(0) - Pa.mean(0)) > 0 else -1)
        out[key] = dict(c=c, n=n, e1=v[:, 2], e2=np.cross(n, v[:, 2]), R1=2 * np.sqrt(w[2]), R2=2 * np.sqrt(w[1]))
    return out

def valve_mesh(key, V, all_v):
    c, n, e1, e2, R1, R2 = (V[k] for k in ("c", "n", "e1", "e2", "R1", "R2"))
    Rm = (R1 + R2) / 2
    ell = lambda t: e1 * R1 * np.cos(t) + e2 * R2 * np.sin(t)
    ang = lambda vec: np.arctan2((vec @ e2) / R2, (vec @ e1) / R1)   # угол на эллипсе в сторону вектора
    parts = [ring(c, e1, e2, R1, R2, n)]
    gap = np.radians(6)
    if key in ("mvalve", "tvalve"):
        # открытые створки (диастола): свисают в желудочек вдоль n, слегка сходясь воронкой
        if key == "mvalve":
            a0 = ang(all_v["avalve"]["c"] - c)            # передняя створка — к аортальному клапану
            sectors = [(a0 - np.radians(65), a0 + np.radians(65), .9), (a0 + np.radians(65), a0 + np.radians(295), .55)]
        else:
            a0 = ang(all_v["mvalve"]["c"] - c)            # септальная — к митральному кольцу (к перегородке)
            sectors = [(a0 + np.radians(120) * i - np.radians(60), a0 + np.radians(120) * i + np.radians(60), .65) for i in range(3)]
        for t0, t1, depth in sectors:
            u = np.linspace(t0 + gap / 2, t1 - gap / 2, 28)[:, None]; v = np.linspace(0, 1, 10)[None, :]
            h = depth * Rm * (.85 + .15 * np.sin(np.pi * (u - u.min()) / (u.max() - u.min())))
            P = c + (1 - .3 * v)[..., None] * np.stack([ell(t) for t in u[:, 0]])[:, None, :] + (h * v)[..., None] * n
            parts.append(sheet(P, .4))
    else:
        # сомкнутые полулунные заслонки (диастола): три кармана, провисающие к желудочку
        for i in range(3):
            t0 = np.radians(120) * i; t1 = t0 + np.radians(120)
            u = np.linspace(t0, t1, 24)[:, None]; v = np.linspace(.05, 1, 12)[None, :]
            sag = .35 * Rm * np.sin(np.pi * (u - t0) / (t1 - t0)) * np.sin(np.pi * v)
            P = c + v[..., None] * np.stack([ell(t) for t in u[:, 0]])[:, None, :] - sag[..., None] * n
            parts.append(sheet(P, .3))
    return trimesh.util.concatenate(parts)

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
    W = lambda ijk: (ijk @ A[:3, :3].T + A[:3, 3]) @ M.T - center
    vp = valve_planes(d, W, vox)
    for key in VALVES:
        mesh = valve_mesh(key, vp[key], vp)
        mesh.visual = trimesh.visual.TextureVisuals(material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=trimesh.visual.color.hex_to_rgba(VALVE_COLOR), metallicFactor=0.0, roughnessFactor=0.6, name=key))
        scene.add_geometry(mesh, node_name=key, geom_name=key)
        V = vp[key]
        stats[key] = {"label": "schematic", "faces": int(len(mesh.faces)), "center": [round(float(x), 1) for x in V["c"]],
                      "normal": [round(float(x), 2) for x in V["n"]], "annulus_mm": [round(float(2 * V["R1"]), 1), round(float(2 * V["R2"]), 1)]}
    scene.export(out_glb)
    planes = {k: round(float((A[2, 2] * kk + A[2, 3]) - center[1]), 2) for k, kk in PLANES_K.items()}
    json.dump({"planesY": planes, "myo": {"t2_threshold": MYO_T, "cap_vent_mm": MYO_CAP_VENT, "cap_atr_mm": MYO_CAP_ATR}, "structures": stats}, open(out_json, "w"), ensure_ascii=False, indent=1)
    print(out_glb, sum(s["faces"] for s in stats.values()), "faces", planes)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "models/heart-normal.glb",
         sys.argv[4] if len(sys.argv) > 4 else "tools/heart3d/build-info.json")
