#!/usr/bin/env python3
"""Move Drive media into Featured/NN_ProjectName folders (keep F_NN_ basenames).

Auth: GOOGLE_SERVICE_ACCOUNT_JSON (same secret as sync). Needs 편집자 (Editor)
on folder 1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT for *moves*. Creating brand-new
folders inside a shared personal My Drive often fails for service accounts
(`insufficientParentPermissions` / no SA storage) even with 편집자 — in that
case create the Featured tree in the Drive UI, then re-run this script to move.

Environment:
  GOOGLE_SERVICE_ACCOUNT_JSON  Full JSON key string, or path to a .json key file
  DRIVE_FOLDER_ID              Drive folder id (default: configured below)

Layout after run:
  Featured/
    01_COSMAX/
      F_01_01-01.mp4 …
    …
    19_SKIN1004_Concert_poster/
    20_SKIN1004/   (optional staging; hidden on site)

(or the same under a leading img/ on Drive). Slot 20 optional. Idempotent.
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

# Slot → Drive-safe project folder basename (NN_Title). Slot 20 staging omitted.
FEATURED_PROJECT_FOLDERS: dict[int, str] = {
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
}

LEGACY_TOPS = {"Beauty", "F&B", "Ent", "LifeStyle"}
# Slots that must exist for moves (20 is optional — assets-only / hidden on site).
REQUIRED_MOVE_SLOTS = tuple(sorted(FEATURED_PROJECT_FOLDERS))
HIDDEN_STAGING_SLOT = 20
ALREADY_F = re.compile(r"^F_(\d+)(?:_|-|\.)?", re.IGNORECASE)
SLOT_BASENAME = re.compile(
    r"^(?P<slot>\d{1,2})(?=$|[-_. ]|thumb|main)",
    re.IGNORECASE,
)
PROJECT_FOLDER_PREFIX = re.compile(r"^(\d{1,2})_(.+)$")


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


def log_folder_capabilities(meta: dict) -> None:
    caps = meta.get("capabilities") or {}
    print(
        "folder capabilities:"
        f" canEdit={caps.get('canEdit')!r}"
        f" canRename={caps.get('canRename')!r}"
        f" canAddChildren={caps.get('canAddChildren')!r}"
        f" canShare={caps.get('canShare')!r}"
    )


def normalize_drive_rel(rel: str) -> str:
    """Strip a single leading img/ so layout matches repo img/ paths."""
    parts = [p for p in rel.replace("\\", "/").split("/") if p and p != "."]
    if parts and parts[0].lower() == "img":
        parts = parts[1:]
    return "/".join(parts)


def slot_from_basename(basename: str) -> int | None:
    stem = os.path.splitext(basename)[0]
    m = ALREADY_F.match(stem)
    if m:
        return int(m.group(1))
    m = SLOT_BASENAME.match(stem)
    if m:
        return int(m.group("slot"))
    return None


def print_viewer_blocker(client_email: str) -> None:
    print(
        "PERMISSION BLOCKER: service account cannot move files "
        "(Viewer-only or 403).\n"
        f"Raise share role to 편집자 for {client_email}.\n"
        "Exact Korean Drive UI steps:\n"
        "1. Open folder https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT\n"
        "2. Click 공유 (or 액세스 관리).\n"
        f"3. Find {client_email} (add via 사용자 및 그룹 추가 if missing).\n"
        "4. Change role from 뷰어 → 편집자.\n"
        "5. 보내기 / 완료, wait ~1 minute, re-run this workflow.",
        file=sys.stderr,
    )


def print_manual_folder_steps(*, under_img: bool) -> None:
    root = "img/Featured" if under_img else "Featured"
    print(
        "FOLDER CREATE BLOCKER: service account cannot create new folders in this "
        "shared My Drive parent (HTTP 403 insufficientParentPermissions — common "
        "even with 편집자; SA has no personal Drive storage).\n"
        "Create the folders once in Google Drive UI, then re-run this workflow "
        "(moves only).\n"
        "Exact Korean Drive UI steps:\n"
        "1. Open https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT\n"
        f"2. If media lives under img/, open that img folder first. Create folder "
        f"named exactly: Featured  (target path: {root}/).\n"
        "3. Open Featured. 새로 만들기 → 폴더 — create each name below (copy-paste):\n",
        file=sys.stderr,
    )
    for slot in sorted(FEATURED_PROJECT_FOLDERS):
        print(f"   - {FEATURED_PROJECT_FOLDERS[slot]}", file=sys.stderr)
    print(
        "4. Slot 20 is optional staging (any 20_* folder; hidden on site).\n"
        "5. Leave Beauty / F&B / Ent / LifeStyle in place for now; the script moves "
        "files into Featured/NN_* after folders exist.\n"
        "6. Tell the agent to retry (or re-run Actions workflow "
        "Reorganize Drive Featured projects + sync).",
        file=sys.stderr,
    )


def walk_tree(service, folder_id: str, prefix: str = "") -> tuple[dict[str, str], list[tuple[str, str, dict]], bool]:
    """Return (folder_path→id, [(raw_rel, parent_id, file_meta), ...], has_img_root)."""
    folders: dict[str, str] = {prefix: folder_id} if prefix else {"": folder_id}
    files: list[tuple[str, str, dict]] = []
    has_img_root = False

    def walk(fid: str, pref: str) -> None:
        nonlocal has_img_root
        for item in list_children(service, fid):
            name = item.get("name") or ""
            if not name or name.startswith("."):
                continue
            mime = item.get("mimeType") or ""
            rel = f"{pref}/{name}" if pref else name
            if mime == FOLDER_MIME:
                folders[rel] = item["id"]
                if name.lower() == "img" and not pref:
                    has_img_root = True
                walk(item["id"], rel)
                continue
            suffix = Path(name).suffix.lower()
            if suffix not in MEDIA_SUFFIXES:
                continue
            files.append((rel, fid, item))

    walk(folder_id, prefix)
    return folders, files, has_img_root


def ensure_folder(service, parent_id: str, name: str, *, dry_run: bool) -> str | None:
    """Return folder id for parent/name, creating if needed."""
    for item in list_children(service, parent_id):
        if (item.get("mimeType") == FOLDER_MIME) and item.get("name") == name:
            return item["id"]
    if dry_run:
        print(f"would create folder {name!r} under {parent_id}")
        return None
    created = (
        service.files()
        .create(
            body={"name": name, "mimeType": FOLDER_MIME, "parents": [parent_id]},
            fields="id, name",
            supportsAllDrives=True,
        )
        .execute()
    )
    print(f"created folder {name!r} id={created['id']}")
    return created["id"]


def move_file(service, file_id: str, *, add_parent: str, remove_parent: str) -> None:
    service.files().update(
        fileId=file_id,
        addParents=add_parent,
        removeParents=remove_parent,
        fields="id, parents",
        supportsAllDrives=True,
    ).execute()


def featured_parent_raw(folders: dict[str, str], *, under_img: bool) -> tuple[str, str | None]:
    """Return (raw Featured path key, folder id or None)."""
    if under_img and "img/Featured" in folders:
        return "img/Featured", folders["img/Featured"]
    if "Featured" in folders:
        return "Featured", folders["Featured"]
    if under_img and "img" in folders:
        return "img/Featured", None
    return "Featured", None


def reorganize(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    try:
        from googleapiclient.errors import HttpError
    except ImportError:  # pragma: no cover
        HttpError = Exception  # type: ignore

    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id, client_email)
    log_folder_capabilities(meta)

    folders, files, has_img_root = walk_tree(service, folder_id)
    # Infer img root from media paths too.
    under_img = has_img_root or any(
        normalize_drive_rel(rel) != rel and rel.lower().startswith("img/") for rel, _, _ in files
    )
    if not under_img:
        under_img = any(rel.split("/", 1)[0].lower() == "img" for rel, _, _ in files)

    print(
        f"walk folders={len(folders)} media_files={len(files)} under_img={under_img}"
    )

    featured_raw, featured_id = featured_parent_raw(folders, under_img=under_img)
    project_ids: dict[int, str] = {}
    discovered_names: dict[int, str] = {}
    missing_projects: list[str] = []

    def ingest_featured_children() -> None:
        """Map Featured/NN_* children by numeric prefix (allows renamed 18_* etc.)."""
        prefix = featured_raw + "/"
        for path, fid in folders.items():
            if not path.startswith(prefix):
                continue
            name = path[len(prefix) :]
            if not name or "/" in name:
                continue
            m = PROJECT_FOLDER_PREFIX.match(name)
            if not m:
                print(f"note: Featured child without NN_ prefix: {name!r}")
                continue
            slot = int(m.group(1))
            project_ids[slot] = fid
            discovered_names[slot] = name

    # Prefer whatever NN_* folders already exist (user-created names included).
    ingest_featured_children()
    for slot, name in FEATURED_PROJECT_FOLDERS.items():
        if slot in project_ids:
            continue
        path = f"{featured_raw}/{name}"
        existing = folders.get(path)
        if existing:
            project_ids[slot] = existing
            discovered_names[slot] = name
        else:
            missing_projects.append(name)

    if HIDDEN_STAGING_SLOT in discovered_names:
        print(
            f"slot {HIDDEN_STAGING_SLOT:02d} folder present: "
            f"Featured/{discovered_names[HIDDEN_STAGING_SLOT]} (assets only; hidden on site)"
        )
    else:
        print(
            f"slot {HIDDEN_STAGING_SLOT:02d} folder: not found under Featured/ "
            f"(optional; look for {HIDDEN_STAGING_SLOT:02d}_*)"
        )

    for slot in sorted(discovered_names):
        expected = FEATURED_PROJECT_FOLDERS.get(slot)
        actual = discovered_names[slot]
        if expected and actual != expected:
            print(f"slot {slot:02d} folder name differs: Drive={actual!r} expected={expected!r}")
        else:
            print(f"slot {slot:02d} folder ok: {actual}")

    create_attempted = False
    if featured_id is None or missing_projects:
        # Try API create once (often fails for SA on shared My Drive).
        try:
            parent_for_featured = folder_id
            if under_img and "img" in folders:
                parent_for_featured = folders["img"]
            if featured_id is None:
                create_attempted = True
                featured_id = ensure_folder(
                    service, parent_for_featured, "Featured", dry_run=dry_run
                )
                if featured_id:
                    folders[featured_raw] = featured_id
            if featured_id:
                for slot, name in FEATURED_PROJECT_FOLDERS.items():
                    if slot in project_ids:
                        continue
                    create_attempted = True
                    pid = ensure_folder(service, featured_id, name, dry_run=dry_run)
                    if pid:
                        folders[f"{featured_raw}/{name}"] = pid
                        project_ids[slot] = pid
                        discovered_names[slot] = name
                        if name in missing_projects:
                            missing_projects.remove(name)
                # Re-walk not needed; created ids are recorded.
        except HttpError as exc:
            status = getattr(exc, "status_code", None) or getattr(
                getattr(exc, "resp", None), "status", "?"
            )
            err_s = str(exc)
            print(f"ERROR creating folders: HTTP {status} {exc}", file=sys.stderr)
            if "insufficientParentPermissions" in err_s or str(status) == "403":
                print_manual_folder_steps(under_img=under_img)
                return 5
            if str(status) in {"401"} or "insufficientPermissions" in err_s:
                print_viewer_blocker(client_email)
                return 4
            return 2

    missing_required = [s for s in REQUIRED_MOVE_SLOTS if s not in project_ids]
    if dry_run and missing_required:
        print(
            f"dry-run: Featured ready move-slots="
            f"{len(REQUIRED_MOVE_SLOTS) - len(missing_required)}/{len(REQUIRED_MOVE_SLOTS)}; "
            f"missing_required={missing_required}; discovered={sorted(discovered_names)}"
        )

    if not dry_run and missing_required:
        print(
            f"ERROR: Featured project folders incomplete for moves "
            f"(missing slots {missing_required}). discovered={discovered_names}",
            file=sys.stderr,
        )
        print_manual_folder_steps(under_img=under_img)
        return 5

    planned: list[tuple[str, str, int, dict, str]] = []
    already = 0
    skipped = 0
    for raw_rel, parent_id, item in files:
        norm = normalize_drive_rel(raw_rel)
        parts = [p for p in norm.split("/") if p]
        if not parts:
            continue
        basename = parts[-1]
        slot = slot_from_basename(basename)
        if slot is None:
            skipped += 1
            continue
        if slot == 18:
            # Optional holding folder — do not invent moves into 18 unless dest exists
            # and file is still under a legacy genre top.
            if 18 not in project_ids:
                skipped += 1
                continue
        elif slot not in FEATURED_PROJECT_FOLDERS:
            skipped += 1
            continue
        target_folder = discovered_names.get(slot) or FEATURED_PROJECT_FOLDERS.get(slot)
        if not target_folder:
            skipped += 1
            continue
        target_rel = f"Featured/{target_folder}/{basename}"
        # Already in the right project folder?
        if len(parts) >= 3 and parts[0] == "Featured" and parts[1] == target_folder:
            already += 1
            continue
        top = parts[0]
        if top not in LEGACY_TOPS and top != "Featured":
            skipped += 1
            continue
        planned.append((norm, target_rel, slot, item, parent_id))

    print(
        f"move candidates={len(planned)} already_placed={already} skipped={skipped} "
        f"project_folders_ready={len(project_ids)} create_attempted={create_attempted}"
    )
    for old_rel, new_rel, _, _, _ in planned[:30]:
        print(f"  {old_rel} → {new_rel}")
    if len(planned) > 30:
        print(f"  … +{len(planned) - 30} more")

    if dry_run:
        print("dry-run: no Drive moves applied")
        return 0

    if not planned:
        print("nothing to move")
        return 0

    moved = 0
    permission_fail = False
    for old_rel, new_rel, slot, item, parent_id in planned:
        dest_id = project_ids.get(slot)
        file_id = item.get("id")
        if not dest_id or not file_id:
            print(f"skip missing dest/id: {old_rel}", file=sys.stderr)
            continue
        if parent_id == dest_id:
            already += 1
            continue
        try:
            move_file(service, file_id, add_parent=dest_id, remove_parent=parent_id)
            print(f"moved {old_rel} → {new_rel}")
            moved += 1
        except HttpError as exc:
            status = getattr(exc, "status_code", None) or getattr(
                getattr(exc, "resp", None), "status", "?"
            )
            status_s = str(status)
            print(f"ERROR move {old_rel}: HTTP {status_s} {exc}", file=sys.stderr)
            if status_s in {"403", "401"} or "insufficientPermissions" in str(exc):
                permission_fail = True
                break
            return 2

    if permission_fail:
        print_viewer_blocker(client_email)
        return 4

    print(f"done moved={moved}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="List planned folder creates / moves without writing",
    )
    parser.add_argument(
        "--folder-id",
        default=os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID,
        help="Drive folder id (default env DRIVE_FOLDER_ID or built-in)",
    )
    args = parser.parse_args(argv)
    raw = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON") or ""
    info = load_service_account_info(raw)
    return reorganize(
        folder_id=args.folder_id,
        credentials_info=info,
        dry_run=args.dry_run,
    )


if __name__ == "__main__":
    raise SystemExit(main())

# Retry: discover NN_* incl. optional 18_*; strip img/; exit 5 if required folders missing.
