"""Удаляет узлы (с их сетками, аксессорами и данными) из glb-моделей 3D-сердца без пересборки из атласа.
Остальные узлы, сетки и данные сохраняются побайтно.
Запуск: python3 tools/heart3d/strip_node.py <имя_узла> models/heart-normal.glb [models/heart-coa.glb ...]"""
import json, struct, sys


def read_glb(path):
    b = open(path, "rb").read()
    magic, ver, _ = struct.unpack("<4sII", b[:12])
    if magic != b"glTF" or ver != 2: raise SystemExit(f"{path}: не glb 2.0")
    jl, jt = struct.unpack("<I4s", b[12:20])
    j = json.loads(b[20:20 + jl])
    off = 20 + jl
    bl, bt = struct.unpack("<I4s", b[off:off + 8])
    if bt != b"BIN\x00": raise SystemExit(f"{path}: нет BIN-блока")
    return j, b[off + 8:off + 8 + bl]


def write_glb(path, j, bin_):
    js = json.dumps(j, ensure_ascii=False, separators=(",", ":")).encode("utf8")
    js += b" " * (-len(js) % 4)
    bin_ += b"\x00" * (-len(bin_) % 4)
    total = 12 + 8 + len(js) + 8 + len(bin_)
    with open(path, "wb") as f:
        f.write(struct.pack("<4sII", b"glTF", 2, total))
        f.write(struct.pack("<I4s", len(js), b"JSON")); f.write(js)
        f.write(struct.pack("<I4s", len(bin_), b"BIN\x00")); f.write(bin_)


def strip(path, name):
    j, bin_ = read_glb(path)
    drop = [i for i, n in enumerate(j["nodes"]) if n.get("name") == name]
    if not drop: print(f"{path}: узла {name} нет"); return
    if any(n.get("children") for n in j["nodes"]): raise SystemExit("вложенные узлы не поддерживаются")
    keep_nodes = [i for i in range(len(j["nodes"])) if i not in drop]
    nmap = {o: n for n, o in enumerate(keep_nodes)}
    j["nodes"] = [j["nodes"][i] for i in keep_nodes]
    for sc in j["scenes"]: sc["nodes"] = [nmap[i] for i in sc["nodes"] if i in nmap]
    # сетки, на которые ещё ссылаются узлы
    used_mesh = sorted({n["mesh"] for n in j["nodes"] if "mesh" in n})
    mmap = {o: n for n, o in enumerate(used_mesh)}
    j["meshes"] = [j["meshes"][i] for i in used_mesh]
    for n in j["nodes"]:
        if "mesh" in n: n["mesh"] = mmap[n["mesh"]]
    # аксессоры и bufferView, на которые ссылаются оставшиеся сетки
    used_acc = set()
    for m in j["meshes"]:
        for p in m["primitives"]:
            used_acc.update(p["attributes"].values())
            if "indices" in p: used_acc.add(p["indices"])
            for t in p.get("targets", []): used_acc.update(t.values())
    used_acc = sorted(used_acc)
    amap = {o: n for n, o in enumerate(used_acc)}
    acc = [j["accessors"][i] for i in used_acc]
    used_bv = sorted({a["bufferView"] for a in acc if "bufferView" in a})
    out, bvs = bytearray(), []
    for i in used_bv:
        bv = dict(j["bufferViews"][i])
        out += b"\x00" * (-len(out) % 4)
        start = bv.get("byteOffset", 0)
        data = bin_[start:start + bv["byteLength"]]
        bv["byteOffset"] = len(out); out += data
        bvs.append(bv)
    bmap = {o: n for n, o in enumerate(used_bv)}
    for a in acc:
        if "bufferView" in a: a["bufferView"] = bmap[a["bufferView"]]
    for m in j["meshes"]:
        for p in m["primitives"]:
            p["attributes"] = {k: amap[v] for k, v in p["attributes"].items()}
            if "indices" in p: p["indices"] = amap[p["indices"]]
            if "targets" in p: p["targets"] = [{k: amap[v] for k, v in t.items()} for t in p["targets"]]
    j["accessors"], j["bufferViews"] = acc, bvs
    j["buffers"] = [{"byteLength": len(out)}]
    write_glb(path, j, bytes(out))
    print(f"{path}: удалён узел {name}, узлов {len(j['nodes'])}, {len(out)} байт данных")


if __name__ == "__main__":
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    for p in sys.argv[2:]: strip(p, sys.argv[1])
