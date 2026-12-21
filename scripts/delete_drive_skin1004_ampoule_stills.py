#!/usr/bin/env python3
"""Delete duplicate SKIN1004 ampoule trio stills from Drive Concert folder.

Removes the product still that was listed twice on project.html (frames 01 + 02).
Keeps Lab In Nature Visual film (…-03.mp4), later stills, and the project thumb.

Matches Featured/*_SKIN1004_Concert_poster/ and deletes basenames:

  F_NN_NN-01.jpg
  F_NN_NN-02.jpg

(also accepts legacy unprefixed names). Idempotent when already gone.
Does not delete F_NN_NN-thumb.jpg — that thumb is the live Concert preview.

Auth: GOOGLE_SERVICE_ACCOUNT_JSON — needs Editor (files.delete).
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rename_drive_f_nn import (  # noqa: E402
    build_drive_service_write,
    log_folder_capabilities,
    print_viewer_blocker,
)
from sync_drive_images import (  # noqa: E402
    DEFAULT_FOLDER_ID,
    FOLDER_MIME,
    list_children,
    load_service_account_info,
    probe_folder,
)

RENAME_SCOPES_NOTE = "drive"  # noqa: F841 — documented in module docstring

CONCERT_FOLDER_RE = re.compile(
    r"(?:^|/)(?:Featured/)?\d{1,2}_SKIN1004_Concert_poster(?:/|$)",
    re.IGNORECASE,
)
# Frames 01/02 only — the identical ampoule stills. Keep the Concert thumb.
DELETE_NAME_RE = re.compile(
    r"^(?:F_)?(?:\d{1,2}_)?(?:\d{1,2}-)?(?:01|02)(?:\s*\d*)?\.(?:jpe?g|png|webp)$",
    re.IGNORECASE,
)
KEEP_NAME_RE = re.compile(
    r"^(?:F_)?\d{1,2}_\d{1,2}-03\.(?:mp4|webm|mov)$",
    re.IGNORECASE,
)


def walk_folders(service, folder_id: str, prefix: str = "") -> list[tuple[str, str]]:
    found: list[tuple[str, str]] = []
    for item in list_children(service, folder_id):
        name = item.get("name") or ""
        if not name or name.startswith("."):
            continue
        if item.get("mimeType") != FOLDER_MIME:
            continue
        drive_rel = f"{prefix}/{name}" if prefix else name
        found.append((drive_rel, item["id"]))
        found.extend(walk_folders(service, item["id"], drive_rel))
    return found


def find_concert_folder(folders: list[tuple[str, str]]) -> tuple[str, str] | None:
    for rel, fid in folders:
        if CONCERT_FOLDER_RE.search(rel.replace("\\", "/")):
            return rel, fid
    return None


def should_delete(name: str) -> bool:
    if KEEP_NAME_RE.match(name):
        return False
    return bool(DELETE_NAME_RE.match(name))


def delete_ampoule_stills(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    from googleapiclient.errors import HttpError

    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id, client_email)
    log_folder_capabilities(meta)

    folders = walk_folders(service, folder_id)
    hit = find_concert_folder(folders)
    if not hit:
        print(
            "ERROR: Featured/*_SKIN1004_Concert_poster not found on Drive.",
            file=sys.stderr,
        )
        return 3
    rel, parent_id = hit
    print(f"using {rel} id={parent_id}")

    targets = []
    for item in list_children(service, parent_id):
        if item.get("mimeType") == FOLDER_MIME:
            continue
        name = item.get("name") or ""
        if should_delete(name):
            targets.append(item)

    if not targets:
        print("no ampoule stills to delete (already clean)")
        return 0

    for item in targets:
        name = item.get("name")
        print(f"  delete {name} id={item.get('id')}")
        if dry_run:
            continue
        try:
            service.files().delete(
                fileId=item["id"],
                supportsAllDrives=True,
            ).execute()
        except HttpError as exc:
            status = getattr(exc, "status_code", None) or getattr(
                getattr(exc, "resp", None), "status", "?"
            )
            if str(status) in {"401", "403"}:
                print_viewer_blocker(client_email)
                return 4
            print(f"ERROR delete HTTP {status}: {exc}", file=sys.stderr)
            return 2

    print(f"done deleted={0 if dry_run else len(targets)} dry_run={dry_run}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument(
        "--folder-id",
        default=os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID,
    )
    args = parser.parse_args(argv)
    info = load_service_account_info(os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON") or "")
    return delete_ampoule_stills(
        folder_id=args.folder_id,
        credentials_info=info,
        dry_run=args.dry_run,
    )


if __name__ == "__main__":
    raise SystemExit(main())
