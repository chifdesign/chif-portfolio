#!/usr/bin/env python3
"""Upload SKIN1004 Lab In Nature Visual film to Drive Featured Concert folder.

Copies bytes as-is (no re-encode) from the repo path:

  img/Featured/02_SKIN1004_Concert_poster/F_02_02-03.mp4

into the matching Drive project folder so later Sync Drive images keeps the
file. Idempotent: skips when a same-name file with matching md5 already exists;
replaces content when the name exists with a different checksum.

Auth: GOOGLE_SERVICE_ACCOUNT_JSON (Editor on the shared folder). Same secret as
sync — Viewer cannot create children.
"""

from __future__ import annotations

import argparse
import hashlib
import mimetypes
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
    load_service_account_info,
    probe_folder,
    walk_drive,
)

REPO_ROOT = Path(__file__).resolve().parents[1]
LOCAL_REL = Path("img/Featured/02_SKIN1004_Concert_poster/F_02_02-03.mp4")
DRIVE_REL = "Featured/02_SKIN1004_Concert_poster/F_02_02-03.mp4"
TARGET_BASENAME = "F_02_02-03.mp4"
PROJECT_FOLDER_RE = re.compile(
    r"(?:^|/)(?:Featured/)?\d{1,2}_SKIN1004_Concert_poster(?:/|$)",
    re.IGNORECASE,
)


def md5_file(path: Path) -> str:
    h = hashlib.md5()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def find_project_folder_id(entries_folders: list[tuple[str, str]]) -> str | None:
    for rel, folder_id in entries_folders:
        if PROJECT_FOLDER_RE.search(rel.replace("\\", "/")):
            return folder_id
    return None


def walk_folders(service, folder_id: str, prefix: str = "") -> list[tuple[str, str]]:
    """Return [(relative_posix_path, folder_id), ...] for all folders under root."""
    from sync_drive_images import list_children

    found: list[tuple[str, str]] = []
    for item in list_children(service, folder_id):
        name = item.get("name") or ""
        if not name or name.startswith("."):
            continue
        mime = item.get("mimeType") or ""
        drive_rel = f"{prefix}/{name}" if prefix else name
        if mime != FOLDER_MIME:
            continue
        found.append((drive_rel, item["id"]))
        found.extend(walk_folders(service, item["id"], drive_rel))
    return found


def upload_lab_film(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    try:
        from googleapiclient.errors import HttpError
        from googleapiclient.http import MediaFileUpload
    except ImportError as exc:  # pragma: no cover
        raise SystemExit(
            "Missing Drive API deps. Install with:\n"
            "  pip install -r scripts/requirements-drive-sync.txt"
        ) from exc

    local_path = REPO_ROOT / LOCAL_REL
    if not local_path.is_file():
        print(f"ERROR: missing local file {LOCAL_REL}", file=sys.stderr)
        return 2

    local_md5 = md5_file(local_path)
    local_size = local_path.stat().st_size
    print(f"local {LOCAL_REL} size={local_size} md5={local_md5}")

    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id, client_email)
    log_folder_capabilities(meta)

    stats: dict = {"listed": 0, "folders": 0, "skipped_native": 0, "samples": []}
    entries = walk_drive(service, folder_id, stats=stats)
    print(
        f"walk listed={stats['listed']} folders={stats['folders']} "
        f"downloadable={len(entries)}"
    )

    existing = None
    for repo_rel, item in entries:
        if repo_rel.replace("\\", "/").endswith(DRIVE_REL) or repo_rel.split("/")[-1] == TARGET_BASENAME:
            # Prefer exact project path match
            if PROJECT_FOLDER_RE.search(repo_rel.replace("\\", "/")) or repo_rel.endswith(
                TARGET_BASENAME
            ):
                if PROJECT_FOLDER_RE.search(repo_rel.replace("\\", "/")):
                    existing = (repo_rel, item)
                    break
                if existing is None:
                    existing = (repo_rel, item)

    if existing:
        repo_rel, item = existing
        remote_md5 = (item.get("md5Checksum") or "").lower()
        print(f"found existing {repo_rel} id={item.get('id')} md5={remote_md5 or '?'}")
        if remote_md5 and remote_md5 == local_md5:
            print("unchanged: Drive already has identical bytes; skip upload")
            return 0
        if dry_run:
            print(f"dry-run: would update content of {repo_rel}")
            return 0
        mime, _ = mimetypes.guess_type(TARGET_BASENAME)
        media = MediaFileUpload(
            str(local_path),
            mimetype=mime or "video/mp4",
            resumable=True,
            chunksize=8 * 1024 * 1024,
        )
        try:
            service.files().update(
                fileId=item["id"],
                media_body=media,
                supportsAllDrives=True,
                fields="id, name, md5Checksum, size",
            ).execute()
        except HttpError as exc:
            status = getattr(exc, "status_code", None) or getattr(
                getattr(exc, "resp", None), "status", "?"
            )
            if str(status) in {"403", "401"}:
                print_viewer_blocker(client_email)
                return 4
            raise
        print(f"updated Drive file → {DRIVE_REL}")
        return 0

    folders = walk_folders(service, folder_id)
    parent_id = find_project_folder_id(folders)
    if not parent_id:
        # Fallback: Featured/NN_SKIN1004_Concert_poster by suffix
        for rel, fid in folders:
            base = rel.split("/")[-1]
            if re.match(r"^\d{1,2}_SKIN1004_Concert_poster$", base, re.IGNORECASE):
                parent_id = fid
                print(f"using folder {rel}")
                break
    if not parent_id:
        print(
            "ERROR: Drive folder Featured/*_SKIN1004_Concert_poster not found. "
            "Create it in Drive UI (or re-run Featured reorganize), then retry.",
            file=sys.stderr,
        )
        return 3

    if dry_run:
        print(f"dry-run: would create {DRIVE_REL} in parent={parent_id}")
        return 0

    mime, _ = mimetypes.guess_type(TARGET_BASENAME)
    media = MediaFileUpload(
        str(local_path),
        mimetype=mime or "video/mp4",
        resumable=True,
        chunksize=8 * 1024 * 1024,
    )
    body = {"name": TARGET_BASENAME, "parents": [parent_id]}
    try:
        created = (
            service.files()
            .create(
                body=body,
                media_body=media,
                supportsAllDrives=True,
                fields="id, name, md5Checksum, size, parents",
            )
            .execute()
        )
    except HttpError as exc:
        status = getattr(exc, "status_code", None) or getattr(
            getattr(exc, "resp", None), "status", "?"
        )
        if str(status) in {"403", "401"}:
            print_viewer_blocker(client_email)
            return 4
        raise

    print(
        f"uploaded {DRIVE_REL} id={created.get('id')} "
        f"md5={created.get('md5Checksum')} size={created.get('size')}"
    )
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="List plan only; do not upload",
    )
    parser.add_argument(
        "--folder-id",
        default=os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID,
        help="Root Drive folder id (default: portfolio images folder)",
    )
    args = parser.parse_args(argv)
    info = load_service_account_info(os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON") or "")
    return upload_lab_film(
        folder_id=args.folder_id,
        credentials_info=info,
        dry_run=args.dry_run,
    )


if __name__ == "__main__":
    raise SystemExit(main())
