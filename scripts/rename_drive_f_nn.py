#!/usr/bin/env python3
"""Prefix Featured category media on Drive with F_NN_ matching Work slots 01–20.

Auth: GOOGLE_SERVICE_ACCOUNT_JSON (same secret as sync). Rename needs Editor on
the shared folder (Viewer is not enough). See docs/drive-image-sync.md.

Environment:
  GOOGLE_SERVICE_ACCOUNT_JSON  Full JSON key string, or path to a .json key file
  DRIVE_FOLDER_ID              Drive folder id (default: configured below)

Maps Category/NN-* → Category/F_NN_NN-* for slots that appear in Featured
(01 COSMAX … 19 SKIN1004 Concert). Slot 20 is empty/hidden and skipped. Files
that already start with F_NN_ are left alone.
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from pathlib import Path

# Reuse sync helpers (same package dir).
sys.path.insert(0, str(Path(__file__).resolve().parent))
from sync_drive_images import (  # noqa: E402
    DEFAULT_FOLDER_ID,
    MEDIA_SUFFIXES,
    PRUNE_ROOTS,
    load_service_account_info,
    probe_folder,
    walk_drive,
)

# Write scope required for files().update name changes.
RENAME_SCOPES = ["https://www.googleapis.com/auth/drive"]

# Featured titles for logging (slot → title). Slot 20 intentionally empty / hidden.
FEATURED_TITLES = {
    1: "COSMAX",
    2: "SKIN1004",
    3: "NO力 STUDIO Brand Film",
    4: "Belfry Whiskey",
    5: "MO:RE",
    6: "SKIN1004 New York Campaign",
    7: "COMMONLABS",
    8: "SM ENT RIIZE",
    9: "NO力 STUDIO Branding",
    10: "The Nostalgia Hotel",
    11: "alotof",
    12: "aiedo",
    13: "Sometimes FUNNYTURE",
    14: "Saahrang",
    15: "Bar IN YEON",
    16: "Round and Round Vol.01",
    17: "Dauspice",
    18: "Cookie Run Pop-up",
    19: "Yune",
}

SLOT_BASENAME = re.compile(
    r"^(?P<slot>\d{1,2})(?=$|[-_. ]|thumb|main)",
    re.IGNORECASE,
)
ALREADY_F = re.compile(r"^F_(\d+)(?:_|-|\.)?", re.IGNORECASE)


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


def target_name(basename: str) -> str | None:
    """Return new basename with F_NN_ prefix, or None if no change."""
    stem_ext = Path(basename)
    name = stem_ext.name
    # Keep extension on original; operate on full filename.
    stem, suffix = os.path.splitext(name)
    if ALREADY_F.match(stem):
        return None
    m = SLOT_BASENAME.match(stem)
    if not m:
        return None
    slot = int(m.group("slot"))
    if slot not in FEATURED_TITLES:
        return None
    pad = f"{slot:02d}"
    return f"F_{pad}_{stem}{suffix}"


def log_folder_capabilities(meta: dict) -> None:
    caps = meta.get("capabilities") or {}
    print(
        "folder capabilities:"
        f" canEdit={caps.get('canEdit')!r}"
        f" canRename={caps.get('canRename')!r}"
        f" canAddChildren={caps.get('canAddChildren')!r}"
        f" canShare={caps.get('canShare')!r}"
    )


def print_viewer_blocker(client_email: str) -> None:
    print(
        "PERMISSION BLOCKER: service account can list/read but cannot rename "
        "(Viewer-only or files.update 403).\n"
        f"Raise share role to 편집자 for {client_email}.\n"
        "Exact Korean Drive UI steps:\n"
        "1. Open folder https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT\n"
        "2. Click 공유 (or 액세스 관리).\n"
        f"3. Find {client_email} (add via 사용자 및 그룹 추가 if missing).\n"
        "4. Change role from 뷰어 → 편집자.\n"
        "5. 보내기 / 완료, wait ~1 minute, re-run this workflow.",
        file=sys.stderr,
    )


def rename_featured(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    try:
        from googleapiclient.errors import HttpError
    except ImportError:  # pragma: no cover
        HttpError = Exception  # type: ignore

    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id, client_email)
    # Do not early-exit on capabilities alone — shared My Drive folders can report
    # canEdit=false for SAs even when 편집자 works. Prove with files.update.
    log_folder_capabilities(meta)

    stats: dict = {"listed": 0, "folders": 0, "skipped_native": 0, "samples": []}
    entries = walk_drive(service, folder_id, stats=stats)
    print(
        f"walk listed={stats['listed']} folders={stats['folders']} "
        f"downloadable={len(entries)} skipped_native={stats['skipped_native']}"
    )

    planned: list[tuple[str, str, str, dict]] = []
    skipped_outside = 0
    already = 0
    for repo_rel, item in entries:
        parts = [p for p in repo_rel.split("/") if p]
        if len(parts) < 2:
            continue
        top = parts[0]
        if top not in PRUNE_ROOTS:
            skipped_outside += 1
            continue
        basename = parts[-1]
        suffix = Path(basename).suffix.lower()
        if suffix not in MEDIA_SUFFIXES:
            continue
        new_base = target_name(basename)
        if new_base is None:
            if ALREADY_F.match(os.path.splitext(basename)[0]):
                already += 1
            continue
        new_rel = "/".join(parts[:-1] + [new_base])
        planned.append((repo_rel, new_rel, new_base, item))

    print(f"rename candidates={len(planned)} already_prefixed={already} non_category_skipped={skipped_outside}")
    for old_rel, new_rel, _, _ in planned:
        print(f"  {old_rel} → {new_rel}")

    if dry_run:
        print("dry-run: no Drive renames applied")
        return 0

    if not planned:
        print("nothing to rename")
        return 0

    renamed = 0
    permission_fail = False
    for old_rel, new_rel, new_base, item in planned:
        file_id = item.get("id")
        if not file_id:
            print(f"skip missing id: {old_rel}", file=sys.stderr)
            continue
        try:
            service.files().update(
                fileId=file_id,
                body={"name": new_base},
                fields="id, name",
                supportsAllDrives=True,
            ).execute()
            print(f"renamed {old_rel} → {new_rel}")
            renamed += 1
        except HttpError as exc:
            status = getattr(exc, "status_code", None) or getattr(
                getattr(exc, "resp", None), "status", "?"
            )
            status_s = str(status)
            print(f"ERROR rename {old_rel}: HTTP {status_s} {exc}", file=sys.stderr)
            if status_s in {"403", "401"} or "insufficientPermissions" in str(exc):
                permission_fail = True
                break
            return 2

    if permission_fail:
        print_viewer_blocker(client_email)
        return 4

    print(f"done renamed={renamed}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="List planned renames without calling files.update",
    )
    parser.add_argument(
        "--folder-id",
        default=os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID,
        help="Drive folder id (default env DRIVE_FOLDER_ID or built-in)",
    )
    args = parser.parse_args(argv)
    raw = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON") or ""
    info = load_service_account_info(raw)
    return rename_featured(
        folder_id=args.folder_id,
        credentials_info=info,
        dry_run=args.dry_run,
    )


if __name__ == "__main__":
    raise SystemExit(main())

# Retry nudge after 편집자 grant (2026-12-11).
