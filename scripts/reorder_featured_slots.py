#!/usr/bin/env python3
"""Two-phase reorder of Featured/NN_* folders and F_NN_ basenames.

Auth (Drive mode): GOOGLE_SERVICE_ACCOUNT_JSON — needs Editor on the portfolio folder.

Slot map (old → new), 2026-12-11 reorder:
  01→01 COSMAX
  20→02 MO:RE
  19→03 Belfry Whiskey
  03→04 … 17→18 (each +1)
  02→19 SKIN1004 Concert poster
  18→20 SKIN1004 staging (HIDDEN on site)

Phase 1 renames to __tmp_NN_… / F__tmp_NN_… to avoid collisions.
Phase 2 renames temp → final.

Modes:
  --local   reorder img/Featured under the repo (default when --drive omitted)
  --drive   reorder Google Drive Featured tree
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from sync_drive_images import (  # noqa: E402
    DEFAULT_FOLDER_ID,
    FOLDER_MIME,
    MEDIA_SUFFIXES,
    list_children,
    load_service_account_info,
    probe_folder,
)

RENAME_SCOPES = ["https://www.googleapis.com/auth/drive"]

SLOT_MAP: dict[int, int] = {
    1: 1,
    2: 19,
    3: 4,
    4: 5,
    5: 6,
    6: 7,
    7: 8,
    8: 9,
    9: 10,
    10: 11,
    11: 12,
    12: 13,
    13: 14,
    14: 15,
    15: 16,
    16: 17,
    17: 18,
    18: 20,
    19: 3,
    20: 2,
}

FINAL_FOLDERS: dict[int, str] = {
    1: "01_COSMAX",
    2: "02_MO_RE",
    3: "03_Belfry_Whiskey",
    4: "04_NO力_STUDIO_Brand_Film",
    5: "05_COMMONLABS",
    6: "06_SKIN1004_Magazine",
    7: "07_SM_ENT_RIIZE_GET_A_GUITAR_POP-UP",
    8: "08_NO力_STUDIO_Branding",
    9: "09_The_Nostalgia_Hotel",
    10: "10_alotof",
    11: "11_aiedo",
    12: "12_Sometimes_FUNNYTURE",
    13: "13_Saahrang",
    14: "14_Bar_IN_YEON",
    15: "15_Round_and_Round_Vol.01",
    16: "16_Dauspice",
    17: "17_Cookie_Run_Pop-up",
    18: "18_Yune",
    19: "19_SKIN1004_Concert_poster",
    20: "20_SKIN1004",
}

PROJECT_FOLDER_PREFIX = re.compile(r"^(\d{1,2})_(.+)$")
TMP_FOLDER_PREFIX = re.compile(r"^__tmp_(\d{1,2})_(.+)$")
F_PREFIX = re.compile(r"^F_(\d+)(?:_|-|\.)?(.*)$", re.IGNORECASE)
F_TMP_PREFIX = re.compile(r"^F__tmp_(\d+)(?:_|-|\.)?(.*)$", re.IGNORECASE)
SLOT_IN_REST = re.compile(r"^(\d{1,2})(?=$|[-_. ])")


def build_drive_service_write(credentials_info: dict):
    try:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build
    except ImportError as exc:  # pragma: no cover
        raise SystemExit(
            "Missing Drive API deps. Install with:\n"
            "  pip install -r scripts/requirements-drive-sync.txt"
        ) from exc

    creds = service_account.Credentials.from_service_account_info(
        credentials_info, scopes=RENAME_SCOPES
    )
    return build("drive", "v3", credentials=creds, cache_discovery=False)


def _rewrite_rest_slot(rest: str, old_slot: int, new_slot: int) -> str:
    if not rest:
        return rest
    m = SLOT_IN_REST.match(rest)
    if m and int(m.group(1)) == old_slot:
        return f"{new_slot:02d}{rest[len(m.group(1)) :]}"
    return rest


def final_basename(name: str, *, old_slot: int, new_slot: int) -> str:
    """Map a media basename from old slot numbering to new."""
    stem, suffix = os.path.splitext(name)
    pad_new = f"{new_slot:02d}"

    m = F_TMP_PREFIX.match(stem)
    if m:
        rest = _rewrite_rest_slot(m.group(2), old_slot, new_slot)
        # tmp already carries new_slot in F__tmp_NN_; rest may still have old digits
        rest = _rewrite_rest_slot(rest, int(m.group(1)), new_slot)
        return f"F_{pad_new}_{rest}{suffix}" if rest else f"F_{pad_new}{suffix}"

    m = F_PREFIX.match(stem)
    if m:
        f_slot = int(m.group(1))
        if f_slot != old_slot:
            return name
        rest = _rewrite_rest_slot(m.group(2), old_slot, new_slot)
        return f"F_{pad_new}_{rest}{suffix}" if rest else f"F_{pad_new}{suffix}"

    m = SLOT_IN_REST.match(stem)
    if m and int(m.group(1)) == old_slot:
        return f"{pad_new}{stem[len(m.group(1)) :]}{suffix}"
    return name


def temp_basename(name: str, *, old_slot: int, new_slot: int) -> str | None:
    final = final_basename(name, old_slot=old_slot, new_slot=new_slot)
    if final == name and not F_PREFIX.match(os.path.splitext(name)[0]):
        return None
    if final == name:
        # F_NN matched but already new? skip
        m = F_PREFIX.match(os.path.splitext(name)[0])
        if not m or int(m.group(1)) != old_slot:
            return None
    stem, suffix = os.path.splitext(final)
    m = F_PREFIX.match(stem)
    if m:
        rest = m.group(2)
        return f"F__tmp_{new_slot:02d}_{rest}{suffix}" if rest else f"F__tmp_{new_slot:02d}{suffix}"
    return f"__tmp_{final}"


def parse_folder_slot(name: str) -> tuple[int, str] | None:
    m = TMP_FOLDER_PREFIX.match(name)
    if m:
        return int(m.group(1)), m.group(2)
    m = PROJECT_FOLDER_PREFIX.match(name)
    if m:
        return int(m.group(1)), m.group(2)
    return None


def is_media(name: str) -> bool:
    return Path(name).suffix.lower() in MEDIA_SUFFIXES


def reorder_local(featured_dir: Path, *, dry_run: bool) -> int:
    if not featured_dir.is_dir():
        print(f"ERROR: missing {featured_dir}", file=sys.stderr)
        return 2

    # Collect current NN_* folders (not already temp)
    entries: list[tuple[Path, int, int, str]] = []
    for path in sorted(featured_dir.iterdir()):
        if not path.is_dir() or path.name.startswith("."):
            continue
        parsed = parse_folder_slot(path.name)
        if not parsed:
            print(f"skip non-slot folder: {path.name}")
            continue
        slot, suffix = parsed
        if path.name.startswith("__tmp_"):
            print(f"note: already temp {path.name}")
            continue
        if slot not in SLOT_MAP:
            print(f"skip unknown slot folder: {path.name}")
            continue
        entries.append((path, slot, SLOT_MAP[slot], suffix))

    print(f"local phase 1: {len(entries)} folders → __tmp_*")
    for path, old_slot, new_slot, suffix in sorted(entries, key=lambda t: t[1]):
        final_name = FINAL_FOLDERS.get(new_slot, f"{new_slot:02d}_{suffix}")
        if old_slot == new_slot and path.name == final_name:
            print(f"  folder {path.name} unchanged (identity)")
            continue
        tmp_name = f"__tmp_{new_slot:02d}_{suffix}"
        tmp_path = featured_dir / tmp_name
        print(f"  folder {path.name} → {tmp_name}")
        if tmp_path.exists() and tmp_path.resolve() != path.resolve():
            print(f"ERROR: temp exists {tmp_path}", file=sys.stderr)
            return 3

        # Rename files first while still in old folder
        for media in sorted(path.iterdir()):
            if not media.is_file() or not is_media(media.name):
                continue
            new_media = temp_basename(media.name, old_slot=old_slot, new_slot=new_slot)
            if not new_media or new_media == media.name:
                continue
            print(f"    file {media.name} → {new_media}")
            if not dry_run:
                dest = media.with_name(new_media)
                if dest.exists():
                    print(f"ERROR: temp file exists {dest}", file=sys.stderr)
                    return 3
                media.rename(dest)

        if not dry_run:
            path.rename(tmp_path)

    if dry_run:
        print("local dry-run: phase 2 would finalize")
        for _, _, new_slot, suffix in sorted(entries, key=lambda t: t[2]):
            final = FINAL_FOLDERS.get(new_slot, f"{new_slot:02d}_{suffix}")
            print(f"  __tmp_{new_slot:02d}_{suffix} → {final}")
        return 0

    temps = []
    for path in sorted(featured_dir.iterdir()):
        if not path.is_dir():
            continue
        m = TMP_FOLDER_PREFIX.match(path.name)
        if not m:
            continue
        temps.append((path, int(m.group(1)), m.group(2)))

    print(f"local phase 2: {len(temps)} temp folders → final")
    for path, new_slot, suffix in sorted(temps, key=lambda t: t[1]):
        final_name = FINAL_FOLDERS.get(new_slot, f"{new_slot:02d}_{suffix}")
        final_path = featured_dir / final_name
        print(f"  folder {path.name} → {final_name}")
        if final_path.exists():
            print(f"ERROR: final exists {final_path}", file=sys.stderr)
            return 3

        for media in sorted(path.iterdir()):
            if not media.is_file():
                continue
            stem, ext = os.path.splitext(media.name)
            mt = F_TMP_PREFIX.match(stem)
            if mt:
                rest = mt.group(2)
                final_media = (
                    f"F_{new_slot:02d}_{rest}{ext}" if rest else f"F_{new_slot:02d}{ext}"
                )
            elif media.name.startswith("__tmp_"):
                final_media = media.name[len("__tmp_") :]
            else:
                continue
            if final_media != media.name:
                print(f"    file {media.name} → {final_media}")
                dest = media.with_name(final_media)
                if dest.exists():
                    print(f"ERROR: final file exists {dest}", file=sys.stderr)
                    return 3
                media.rename(dest)

        path.rename(final_path)

    print("local reorder done")
    return 0


def rename_drive_item(service, file_id: str, new_name: str) -> None:
    service.files().update(
        fileId=file_id,
        body={"name": new_name},
        fields="id, name",
        supportsAllDrives=True,
    ).execute()


def find_featured(service, folder_id: str) -> tuple[str, str]:
    for item in list_children(service, folder_id):
        if item.get("mimeType") != FOLDER_MIME:
            continue
        name = item.get("name") or ""
        if name == "Featured":
            return item["id"], "Featured"
        if name.lower() == "img":
            for child in list_children(service, item["id"]):
                if child.get("mimeType") == FOLDER_MIME and child.get("name") == "Featured":
                    return child["id"], "img/Featured"
    raise SystemExit("ERROR: Featured folder not found")


def reorder_drive(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    from googleapiclient.errors import HttpError

    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id)
    client_email = credentials_info.get("client_email", "?")
    caps = (meta or {}).get("capabilities") or {}
    print(
        "folder capabilities:"
        f" canEdit={caps.get('canEdit')!r}"
        f" canRename={caps.get('canRename')!r}"
    )

    featured_id, featured_label = find_featured(service, folder_id)
    print(f"using {featured_label} id={featured_id}")

    children = [
        item
        for item in list_children(service, featured_id)
        if item.get("mimeType") == FOLDER_MIME and item.get("name")
    ]
    entries: list[tuple[dict, int, int, str]] = []
    for item in children:
        name = item["name"]
        parsed = parse_folder_slot(name)
        if not parsed:
            print(f"skip non-slot folder: {name}")
            continue
        slot, suffix = parsed
        if name.startswith("__tmp_"):
            print(f"note: already temp {name}")
            continue
        if slot not in SLOT_MAP:
            print(f"skip unknown slot folder: {name}")
            continue
        entries.append((item, slot, SLOT_MAP[slot], suffix))

    print(f"drive phase 1: {len(entries)} folders → __tmp_*")
    try:
        for item, old_slot, new_slot, suffix in sorted(entries, key=lambda t: t[1]):
            final_name = FINAL_FOLDERS.get(new_slot, f"{new_slot:02d}_{suffix}")
            if old_slot == new_slot and item["name"] == final_name:
                print(f"  folder {item['name']} unchanged (identity)")
                continue
            tmp_name = f"__tmp_{new_slot:02d}_{suffix}"
            print(f"  folder {item['name']} → {tmp_name}")
            for media in list_children(service, item["id"]):
                if media.get("mimeType") == FOLDER_MIME:
                    continue
                mname = media.get("name") or ""
                if not is_media(mname):
                    continue
                new_media = temp_basename(mname, old_slot=old_slot, new_slot=new_slot)
                if not new_media or new_media == mname:
                    continue
                print(f"    file {mname} → {new_media}")
                if not dry_run:
                    rename_drive_item(service, media["id"], new_media)
            if not dry_run:
                rename_drive_item(service, item["id"], tmp_name)

        if dry_run:
            print("drive dry-run: phase 2 skipped")
            return 0

        children = [
            item
            for item in list_children(service, featured_id)
            if item.get("mimeType") == FOLDER_MIME and item.get("name")
        ]
        temps = []
        for item in children:
            m = TMP_FOLDER_PREFIX.match(item["name"])
            if not m:
                continue
            temps.append((item, int(m.group(1)), m.group(2)))

        print(f"drive phase 2: {len(temps)} temp folders → final")
        for item, new_slot, suffix in sorted(temps, key=lambda t: t[1]):
            final_name = FINAL_FOLDERS.get(new_slot, f"{new_slot:02d}_{suffix}")
            print(f"  folder {item['name']} → {final_name}")
            for media in list_children(service, item["id"]):
                if media.get("mimeType") == FOLDER_MIME:
                    continue
                mname = media.get("name") or ""
                stem, ext = os.path.splitext(mname)
                mt = F_TMP_PREFIX.match(stem)
                if mt:
                    rest = mt.group(2)
                    final_media = (
                        f"F_{new_slot:02d}_{rest}{ext}" if rest else f"F_{new_slot:02d}{ext}"
                    )
                elif mname.startswith("__tmp_"):
                    final_media = mname[len("__tmp_") :]
                else:
                    continue
                if final_media != mname:
                    print(f"    file {mname} → {final_media}")
                    rename_drive_item(service, media["id"], final_media)
            rename_drive_item(service, item["id"], final_name)

    except HttpError as exc:
        status = getattr(exc, "status_code", None) or getattr(
            getattr(exc, "resp", None), "status", "?"
        )
        print(f"ERROR Drive rename HTTP {status}: {exc}", file=sys.stderr)
        if str(status) in {"401", "403"}:
            print(
                f"PERMISSION: raise share to 편집자 for {client_email}",
                file=sys.stderr,
            )
            return 4
        return 2

    print("drive reorder done")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--drive", action="store_true", help="Reorder Google Drive Featured/")
    ap.add_argument(
        "--local",
        action="store_true",
        help="Reorder repo img/Featured (default if --drive not set)",
    )
    ap.add_argument(
        "--img-featured",
        default=str(Path(__file__).resolve().parents[1] / "img" / "Featured"),
        help="Local Featured directory",
    )
    args = ap.parse_args()
    do_local = args.local or not args.drive
    code = 0
    if do_local:
        code = reorder_local(Path(args.img_featured), dry_run=args.dry_run)
        if code:
            return code
    if args.drive:
        info = load_service_account_info()
        folder_id = os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID
        code = reorder_drive(
            folder_id=folder_id, credentials_info=info, dry_run=args.dry_run
        )
    return code


if __name__ == "__main__":
    raise SystemExit(main())
