#!/usr/bin/env python3
"""fabric patterns qidiruvchi/chiqaruvchi.

  python fabric_pattern.py --list                # 267 pattern nomi
  python fabric_pattern.py "claim"               # qidirish
  python fabric_pattern.py --show extract_wisdom # to'liq system.md
  python fabric_pattern.py --show summarize --head 40
"""
import argparse
import difflib
import os
import sys

BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fabric-patterns")


def names():
    return sorted(d for d in os.listdir(BASE) if os.path.isdir(os.path.join(BASE, d)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("query", nargs="?", default="")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--show")
    ap.add_argument("--head", type=int, default=0)
    a = ap.parse_args()
    ns = names()

    if a.list:
        print(" ".join(ns))
        print(f"\n{len(ns)} pattern. Batafsil: fabric-patterns/INDEX.md")
        return

    if a.show:
        p = os.path.join(BASE, a.show, "system.md")
        if not os.path.exists(p):
            sys.exit(f"yo'q: {a.show}\nO'xshashlar: " + ", ".join(difflib.get_close_matches(a.show, ns, 5)))
        txt = open(p, encoding="utf-8").read()
        if a.head:
            txt = "\n".join(txt.splitlines()[: a.head])
        print(txt)
        return

    if not a.query:
        sys.exit("qidiruv so'zi kerak (yoki --list / --show <nom>)")

    q = a.query.lower()
    scored = []
    for n in ns:
        s = 0
        if n == q:
            s = 100
        elif q in n:
            s = 80
        else:
            desc_path = os.path.join(BASE, n, "system.md")
            try:
                body = open(desc_path, encoding="utf-8", errors="ignore").read().lower()
            except OSError:
                body = ""
            if q in body:
                s = 40
        if not s:
            r = difflib.SequenceMatcher(None, q, n).ratio()
            if r > 0.6:
                s = int(r * 20)
        if s:
            scored.append((s, n))
    scored.sort(reverse=True)
    if not scored:
        sys.exit(f"topilmadi: {a.query}")
    for s, n in scored[:15]:
        print(n)
    print(f"\nTanlash: python fabric_pattern.py --show {scored[0][1]}")


if __name__ == "__main__":
    main()
