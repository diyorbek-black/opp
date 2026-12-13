#!/usr/bin/env python3
"""Qidiruvchi: awesome-chatgpt-prompts (3259 ta act) ichidan prompt topadi.

Ishlatish:
  python prompt_find.py --list                 # turlar va soni
  python prompt_find.py "ethereum"             # nomi/matni bo'yicha qidirish (top 20)
  python prompt_find.py --act "Linux Terminal" # aniq act nomi bo'yicha to'liq prompt
  python prompt_find.py --dev "sql"            # faqat for_devs=TRUE
  python prompt_find.py --random               # tasodifiy bitta prompt
"""
import argparse
import csv
import os
import random
import re
import sys

CSV = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                   "awesome-chatgpt-prompts", "prompts.csv")
csv.field_size_limit(10 ** 9)


def load():
    with open(CSV, encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def show(row, full=True):
    print("=" * 70)
    print(f"ACT: {row['act']}   [type={row['type']}, dev={row['for_devs']}]")
    print(f"CONTRIBUTOR: {row.get('contributor', '')}")
    print("-" * 70)
    print(row["prompt"] if full else row["prompt"][:300].replace("\n", " ") + " ...")
    print("=" * 70)


def main():
    ap = argparse.ArgumentParser(add_help=True)
    ap.add_argument("query", nargs="?", default="")
    ap.add_argument("--act")
    ap.add_argument("--dev", action="store_true")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--random", action="store_true")
    a = ap.parse_args()
    rows = load()

    if a.list:
        counts = {}
        for r in rows:
            counts[r["type"]] = counts.get(r["type"], 0) + 1
        print(f"{len(rows)} prompt:", ", ".join(f"{k}={v}" for k, v in sorted(counts.items())))
        devs = sum(1 for r in rows if r["for_devs"] == "TRUE")
        print(f"for_devs=TRUE: {devs}")
        print(f"CSV: {CSV}")
        return

    if a.random:
        show(random.choice(rows))
        return

    if a.act:
        key = a.act.lower()
        hits = [r for r in rows if r["act"].lower() == key]
        if not hits:
            hits = [r for r in rows if key in r["act"].lower()]
        if not hits:
            sys.exit(f"topilmadi: {a.act}")
        show(hits[0])
        return

    q = a.query.lower()
    if not q:
        sys.exit("qidiruv so'zi kerak (yoki --list / --random / --act)")

    def score(r):
        act = r["act"].lower()
        if act == q:
            return 0
        if act.startswith(q):
            return 1
        if q in act:
            return 2
        if re.search(r"\b" + re.escape(q) + r"\b", act):
            return 3
        if q in r["prompt"].lower():
            return 4
        return 99

    hits = [(score(r), r) for r in rows if score(r) < 99]
    if a.dev:
        hits = [(s, r) for s, r in hits if r["for_devs"] == "TRUE"]
    hits.sort(key=lambda x: (x[0], x[1]["act"].lower()))
    if not hits:
        sys.exit(f"topilmadi: {a.query}")
    for s, r in hits[:20]:
        print(f"[{r['act']}] ({r['type']}{', dev' if r['for_devs'] == 'TRUE' else ''}) {r['prompt'][:110].replace(chr(10), ' ')}...")
    if len(hits) > 20:
        print(f"... yana {len(hits) - 20} ta. Aniqlashtiring yoki --act \"<nom>\".")


if __name__ == "__main__":
    main()
