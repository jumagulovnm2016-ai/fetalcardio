"""Убирает обрывки наружной стенки из узлов перегородок (ivs, ias) в glb-моделях 3D-сердца без пересборки из атласа.

Откуда обрывки: поверхность стенки строится по всей ткани миокарда (не толще MYO_MAX_MM), и грань относится
к МЖП/МПП, если она ближе предела к обеим камерам пары. Этому условию отвечают и куски наружной
(эпикардиальной) поверхности у межжелудочковых борозд и верхушки: после того как миокард убрали, они видны
как пунктирный контур вокруг ЛЖ и пятна у аорты и ПП.

Правило: грань перегородки остаётся, если она прилежит к полости одной из камер пары (< TOUCH_MM)
или лежит между камерами (направления к ближайшим точкам двух камер почти противоположны, cos < BETWEEN_COS).
Затем остаются связные куски не меньше MIN_FACES граней. Координаты и нормали вершин не меняются,
остальные узлы glb сохраняются побайтно.
Запуск: python3 tools/heart3d/clean_septa.py models/heart-normal.glb [models/heart-coa.glb ...]
Нужны: numpy, trimesh, rtree."""
import sys, numpy as np, trimesh
from trimesh.proximity import closest_point
from strip_node import read_glb, write_glb

PAIRS = {"ivs": ("lv", "rv"), "ias": ("la", "ra")}
TOUCH_MM, BETWEEN_COS, MIN_FACES = 1.0, -0.5, 50
CT = {5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC3": 3}


def acc_data(j, bin_, i):
    a = j["accessors"][i]; bv = j["bufferViews"][a["bufferView"]]
    if bv.get("byteStride") or a.get("byteOffset", 0): raise SystemExit("нужны плотные аксессоры без смещения")
    s = bv.get("byteOffset", 0)
    return np.frombuffer(bin_, CT[a["componentType"]], a["count"] * NC[a["type"]], s).reshape(a["count"], -1).copy()


def node_mesh(j, bin_, name):
    n = next(x for x in j["nodes"] if x.get("name") == name)
    if any(k in n for k in ("matrix", "translation", "rotation", "scale")): raise SystemExit("узлы с трансформацией не поддерживаются")
    p = j["meshes"][n["mesh"]]["primitives"]
    if len(p) != 1: raise SystemExit(f"{name}: ожидался один примитив")
    p = p[0]
    return p, acc_data(j, bin_, p["attributes"]["POSITION"]), acc_data(j, bin_, p["attributes"]["NORMAL"]), acc_data(j, bin_, p["indices"]).reshape(-1, 3)


def clean(path):
    j, bin_ = read_glb(path)
    views = [bin_[bv.get("byteOffset", 0):bv.get("byteOffset", 0) + bv["byteLength"]] for bv in j["bufferViews"]]
    used = {}
    for a in j["accessors"]: used[a["bufferView"]] = used.get(a["bufferView"], 0) + 1
    for key, (ca, cb) in PAIRS.items():
        prim, pos, nor, tri = node_mesh(j, bin_, key)
        cav = {}
        for c in (ca, cb):
            _, cp, _, ct = node_mesh(j, bin_, c)
            cav[c] = trimesh.Trimesh(cp, ct, process=False)
        m = trimesh.Trimesh(pos, tri, process=False)
        ctr = m.triangles_center
        pa, da, _ = closest_point(cav[ca], ctr); pb, db, _ = closest_point(cav[cb], ctr)
        va = (pa - ctr) / np.maximum(da[:, None], 1e-6); vb = (pb - ctr) / np.maximum(db[:, None], 1e-6)
        keep = (np.minimum(da, db) < TOUCH_MM) | ((va * vb).sum(1) < BETWEEN_COS)
        fidx = np.where(keep)[0]
        comps = trimesh.graph.connected_components(m.face_adjacency[np.all(keep[m.face_adjacency], axis=1)],
                                                   nodes=fidx, min_len=1)
        faces = np.sort(np.concatenate([c for c in comps if len(c) >= MIN_FACES]))
        t = tri[faces]
        vid, inv = np.unique(t, return_inverse=True)
        newp, newn, newt = pos[vid], nor[vid], inv.reshape(-1, 3).astype(np.uint32)
        for acc_i, arr in ((prim["attributes"]["POSITION"], newp), (prim["attributes"]["NORMAL"], newn), (prim["indices"], newt)):
            a = j["accessors"][acc_i]
            if used[a["bufferView"]] != 1: raise SystemExit("bufferView используется несколькими аксессорами")
            arr = np.ascontiguousarray(arr, CT[a["componentType"]])
            views[a["bufferView"]] = arr.tobytes()
            a["count"] = int(arr.size if a["type"] == "SCALAR" else len(arr))
            flat = arr.reshape(-1, NC[a["type"]])
            a["min"] = [int(x) if a["type"] == "SCALAR" else float(x) for x in flat.min(0)]
            a["max"] = [int(x) if a["type"] == "SCALAR" else float(x) for x in flat.max(0)]
        print(f"{path}: {key} {len(tri)} → {len(faces)} граней, кусков {len([c for c in comps if len(c) >= MIN_FACES])}")
    out = bytearray()
    for bv, data in zip(j["bufferViews"], views):
        out += b"\x00" * (-len(out) % 4)
        bv["byteOffset"] = len(out); bv["byteLength"] = len(data); out += data
    j["buffers"] = [{"byteLength": len(out)}]
    write_glb(path, j, bytes(out))


if __name__ == "__main__":
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    for p in sys.argv[1:]: clean(p)
