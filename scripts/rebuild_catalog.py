#!/usr/bin/env python3
"""Rebuild img/catalog.json from Featured + legacy category media folders.

The live site loads this list in content.js discoverFileWorks() instead of
probing files one-by-one. Keep the JSON as a sorted array of paths relative to
img/ (e.g. "Featured/01_COSMAX/F_01_01-thumb.jpg" or legacy
"Beauty/F_01_01-thumb.jpg").

Preferred Drive layout: Featured/NN_ProjectName/… with optional F_NN_ filename
prefixes. Legacy Beauty / F&B / Ent / LifeStyle trees are still indexed during
transition. Catalog rebuild does not rewrite filenames — reorganize/rename on
Drive (or locally), then rebuild/sync.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
IMG_DIR = REPO_ROOT / "img"
CATALOG_PATH = IMG_DIR / "catalog.json"
CONTENT_JS = REPO_ROOT / "content.js"

# Featured project tree first; legacy genre folders still discovered.
CATEGORY_FOLDERS = ("Featured", "Beauty", "F&B", "Ent", "LifeStyle")
MEDIA_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm", ".mov"}


def collect_catalog(img_dir: Path = IMG_DIR) -> list[str]:
    entries: list[str] = []
    for folder in CATEGORY_FOLDERS:
        root = img_dir / folder
        if not root.is_dir():
            continue
        for path in sorted(root.rglob("*")):
            if not path.is_file():
                continue
            if path.name.startswith("."):
                continue
            if path.suffix.lower() not in MEDIA_SUFFIXES:
                continue
            rel = path.relative_to(img_dir).as_posix()
            entries.append(rel)
    return sorted(entries)


def write_catalog(entries: list[str], dest: Path = CATALOG_PATH) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def bump_catalog_cache_buster(content_js: Path = CONTENT_JS) -> bool:
    """Bump img/catalog.json?v=N so GitHub Pages clients refetch after sync."""
    if not content_js.is_file():
        return False
    text = content_js.read_text(encoding="utf-8")
    match = re.search(r"(img/catalog\.json\?v=)(\d+)", text)
    if not match:
        return False
    next_v = int(match.group(2)) + 1
    updated = text[: match.start(2)] + str(next_v) + text[match.end(2) :]
    if updated == text:
        return False
    content_js.write_text(updated, encoding="utf-8")
    return True


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--img-dir",
        type=Path,
        default=IMG_DIR,
        help="Path to img/ (default: repo img/)",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=None,
        help="Catalog output path (default: <img-dir>/catalog.json)",
    )
    parser.add_argument(
        "--bump-cache",
        action="store_true",
        help="Increment content.js catalog.json?v= cache buster",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Exit 1 if catalog.json would change (no write)",
    )
    args = parser.parse_args(argv)

    img_dir = args.img_dir.resolve()
    out = (args.out or (img_dir / "catalog.json")).resolve()
    entries = collect_catalog(img_dir)
    payload = json.dumps(entries, indent=2, ensure_ascii=False) + "\n"

    if args.check:
        current = out.read_text(encoding="utf-8") if out.is_file() else ""
        if current != payload:
            print(f"catalog drift: {out} is stale ({len(entries)} expected entries)", file=sys.stderr)
            return 1
        print(f"catalog ok: {len(entries)} entries")
        return 0

    write_catalog(entries, out)
    bumped = bump_catalog_cache_buster() if args.bump_cache else False
    print(f"wrote {out} ({len(entries)} entries)" + (" ; bumped content.js cache buster" if bumped else ""))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
