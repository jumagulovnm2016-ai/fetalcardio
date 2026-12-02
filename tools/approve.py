#!/usr/bin/env python3
"""Переводит записи контента из draft в approved с рецензентом и датой.

Использование:
  python3 tools/approve.py ДАТА [--except КОЛЛЕКЦИЯ:ID ...] ФАЙЛ...

ФАЙЛ — data/*.js. Меняется только строка "status": "draft" — после неё
добавляются "reviewedBy" и "reviewedAt" с тем же отступом. Для схем атласа
(data/anatomy.js) обновляются и сами SVG: data-status, метаданные, текст
описания и плашка «Проверено автором» вместо DRAFT.

Исключения: --except quiz:64 (номер вопроса с 0), --except atlas:coa-arch,
--except views:situs и т. п. — запись остаётся черновиком.
Скрипт ничего не решает сам: запускайте его только по решению автора.
"""
import json, os, re, sys

REVIEWER = "Жумагулов Н.М."
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DRAFT = re.compile(r'^(\s*)"status": "draft"(,?)$')
ID = re.compile(r'^\s*"id": "([^"]+)"')


def approve_file(path, date, skip):
    coll = os.path.basename(path)[:-3]
    lines = open(path, encoding="utf8").read().split("\n")
    out, cur_id, qi, done = [], None, -1, []
    for ln in lines:
        m = ID.match(ln)
        if m:
            cur_id = m.group(1)
        if coll == "quiz" and re.match(r'^\s*"q": ', ln):
            qi += 1
            cur_id = str(qi)
        d = DRAFT.match(ln)
        if d and f"{coll}:{cur_id}" not in skip:
            ind, comma = d.groups()
            out += [f'{ind}"status": "approved",', f'{ind}"reviewedBy": "{REVIEWER}",', f'{ind}"reviewedAt": "{date}"{comma}']
            done.append(cur_id)
            continue
        out.append(ln)
    open(path, "w", encoding="utf8").write("\n".join(out))
    return done


def approve_svg(svg_path, date):
    s = open(svg_path, encoding="utf8").read()
    d = ".".join(reversed(date.split("-")))
    rep = [
        ('data-status="draft"', 'data-status="approved"'),
        ('"status":"draft"', f'"status":"approved","reviewedBy":"{REVIEWER}","reviewedAt":"{date}"'),
        (" Статус: черновик, требует проверки экспертом.", f" Проверено автором ({REVIEWER}) {d}."),
        ('<rect class="dr" x="24" y="48" width="262" height="28" rx="6"/>', '<rect class="ok" x="24" y="48" width="330" height="28" rx="6"/>'),
        ('<text class="drt" x="155" y="67" text-anchor="middle">DRAFT · REQUIRES EXPERT REVIEW</text>',
         f'<text class="okt" x="189" y="67" text-anchor="middle">✓ Проверено автором · {REVIEWER} · {d}</text>'),
    ]
    for a, b in rep:
        if a not in s:
            raise SystemExit(f"{svg_path}: не найдено «{a[:40]}»")
        s = s.replace(a, b)
    if ".okt{" not in s:
        s = s.replace(".ok{", ".okt{fill:#16794a;font-size:12.5px;font-weight:700}\n.ok{", 1)
    open(svg_path, "w", encoding="utf8").write(s)


def main(argv):
    date, skip, files = argv[0], set(), []
    it = iter(argv[1:])
    for a in it:
        if a == "--except":
            skip.add(next(it))
        else:
            files.append(a)
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", date):
        raise SystemExit("дата ГГГГ-ММ-ДД")
    for f in files:
        ids = approve_file(f, date, skip)
        print(f"{f}: {len(ids)}")
        if f.endswith("anatomy.js"):
            for i in ids:
                approve_svg(os.path.join(ROOT, "atlas", f"{i}.svg"), date)


if __name__ == "__main__":
    main(sys.argv[1:])
