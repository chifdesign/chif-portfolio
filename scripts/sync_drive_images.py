#!/usr/bin/env python3
"""Download portfolio media from a shared Google Drive folder into img/.

Auth: a Google Cloud service account JSON key.
The Drive folder must be shared with that service account email (Viewer is enough).

Environment:
  GOOGLE_SERVICE_ACCOUNT_JSON  Full JSON key string, or path to a .json key file
  DRIVE_FOLDER_ID              Drive folder id (default: configured below)

This script mirrors files under the Drive folder into img/, preserving relative
paths (Beauty/…, F&B/…, Ent/…, LifeStyle/…, and any root-level media that
matches the site layout). It then rebuilds img/catalog.json.
"""

from __future__ import annotations

import argparse
import io
import json
import os
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
IMG_DIR = REPO_ROOT / "img"
DEFAULT_FOLDER_ID = "1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT"
SCOPES = ["https://www.googleapis.com/auth/drive.readonly"]

# Never delete these when --prune is used (site chrome / hand-authored assets).
PROTECTED_RELATIVE = {
    "catalog.json",
    "logo.png",
    "about.jpg",
    "chif-intro.jpg",
    "chif-intro.mp4",
}

# Folders that Drive is allowed to prune against (missing remote → delete local).
PRUNE_ROOTS = ("Beauty", "F&B", "Ent", "LifeStyle")

FOLDER_MIME = "application/vnd.google-apps.folder"
SHORTCUT_MIME = "application/vnd.google-apps.shortcut"
GOOGLE_APP_PREFIX = "application/vnd.google-apps."

MEDIA_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm", ".mov"}


def load_service_account_info(raw: str) -> dict:
    raw = raw.strip()
    if not raw:
        raise SystemExit(
            "Missing GOOGLE_SERVICE_ACCOUNT_JSON. Paste the service-account key JSON "
            "into the GitHub secret, or set the env var to a path/file contents."
        )
    if raw.startswith("{"):
        return json.loads(raw)
    path = Path(raw)
    if path.is_file():
        return json.loads(path.read_text(encoding="utf-8"))
    raise SystemExit(
        "GOOGLE_SERVICE_ACCOUNT_JSON must be the key JSON text or a path to the key file."
    )


def build_drive_service(credentials_info: dict):
    try:
        from google.oauth2 import service_account
        from googleapiclient.discovery import build
    except ImportError as exc:  # pragma: no cover
        raise SystemExit(
            "Missing Drive API deps. Install with:\n"
            "  pip install -r scripts/requirements-drive-sync.txt"
        ) from exc

    creds = service_account.Credentials.from_service_account_info(
        credentials_info, scopes=SCOPES
    )
    return build("drive", "v3", credentials=creds, cache_discovery=False)


def list_children(service, folder_id: str) -> list[dict]:
    files: list[dict] = []
    page_token = None
    query = f"'{folder_id}' in parents and trashed = false"
    while True:
        response = (
            service.files()
            .list(
                q=query,
                spaces="drive",
                fields="nextPageToken, files(id, name, mimeType, shortcutDetails, size, md5Checksum)",
                pageToken=page_token,
                pageSize=1000,
                supportsAllDrives=True,
                includeItemsFromAllDrives=True,
            )
            .execute()
        )
        files.extend(response.get("files", []))
        page_token = response.get("nextPageToken")
        if not page_token:
            break
    return files


def walk_drive(service, folder_id: str, prefix: str = "") -> list[tuple[str, dict]]:
    """Return [(relative_posix_path, file_metadata), ...] for downloadable files."""
    found: list[tuple[str, dict]] = []
    for item in list_children(service, folder_id):
        name = item.get("name") or ""
        if not name or name.startswith("."):
            continue
        mime = item.get("mimeType") or ""
        rel = f"{prefix}/{name}" if prefix else name

        if mime == FOLDER_MIME:
            found.extend(walk_drive(service, item["id"], rel))
            continue

        if mime == SHORTCUT_MIME:
            details = item.get("shortcutDetails") or {}
            target_id = details.get("targetId")
            target_mime = details.get("targetMimeType") or ""
            if not target_id:
                continue
            if target_mime == FOLDER_MIME:
                found.extend(walk_drive(service, target_id, rel))
                continue
            if target_mime.startswith(GOOGLE_APP_PREFIX):
                print(f"skip google-native shortcut: {rel}", file=sys.stderr)
                continue
            meta = (
                service.files()
                .get(
                    fileId=target_id,
                    fields="id, name, mimeType, size, md5Checksum",
                    supportsAllDrives=True,
                )
                .execute()
            )
            found.append((rel, meta))
            continue

        if mime.startswith(GOOGLE_APP_PREFIX):
            print(f"skip google-native file: {rel}", file=sys.stderr)
            continue

        found.append((rel, item))
    return found


def download_file(service, file_id: str, dest: Path) -> None:
    from googleapiclient.http import MediaIoBaseDownload

    dest.parent.mkdir(parents=True, exist_ok=True)
    request = service.files().get_media(fileId=file_id, supportsAllDrives=True)
    with io.FileIO(dest, "wb") as fh:
        downloader = MediaIoBaseDownload(fh, request)
        done = False
        while not done:
            _, done = downloader.next_chunk()


def should_keep_local(rel: str) -> bool:
    if rel in PROTECTED_RELATIVE:
        return True
    # Protect consulting/strategy stills and other root chrome unless Drive owns them.
    if "/" not in rel:
        return True
    top = rel.split("/", 1)[0]
    return top not in PRUNE_ROOTS


def prune_missing(img_dir: Path, remote_paths: set[str], dry_run: bool) -> list[str]:
    removed: list[str] = []
    for root_name in PRUNE_ROOTS:
        root = img_dir / root_name
        if not root.is_dir():
            continue
        for path in sorted(root.rglob("*")):
            if not path.is_file():
                continue
            rel = path.relative_to(img_dir).as_posix()
            if rel in remote_paths or should_keep_local(rel):
                continue
            removed.append(rel)
            if dry_run:
                print(f"would prune {rel}")
            else:
                path.unlink()
                print(f"pruned {rel}")
    return removed


def sync(
    *,
    folder_id: str,
    img_dir: Path,
    credentials_info: dict,
    dry_run: bool,
    prune: bool,
    bump_cache: bool,
) -> int:
    service = build_drive_service(credentials_info)
    remote_files = walk_drive(service, folder_id)
    if not remote_files:
        print(
            "No downloadable files found in the Drive folder. "
            "Confirm the folder is shared with the service account and contains media.",
            file=sys.stderr,
        )
        return 2

    remote_paths = {rel for rel, _ in remote_files}
    changed = 0

    for rel, meta in sorted(remote_files, key=lambda x: x[0].lower()):
        dest = img_dir / rel
        file_id = meta["id"]
        remote_md5 = meta.get("md5Checksum")
        skip = False
        if dest.is_file() and remote_md5:
            import hashlib

            local_md5 = hashlib.md5(dest.read_bytes()).hexdigest()
            if local_md5 == remote_md5:
                skip = True
        if skip:
            print(f"unchanged {rel}")
            continue
        if dry_run:
            print(f"would download {rel}")
            changed += 1
            continue
        print(f"download {rel}")
        download_file(service, file_id, dest)
        changed += 1

    pruned: list[str] = []
    if prune:
        pruned = prune_missing(img_dir, remote_paths, dry_run=dry_run)

    # Always rebuild catalog from local category folders after a real sync.
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from rebuild_catalog import bump_catalog_cache_buster, collect_catalog, write_catalog

    entries = collect_catalog(img_dir)
    if dry_run:
        print(f"would write catalog.json ({len(entries)} entries); downloads={changed}; prune={len(pruned)}")
        return 0

    write_catalog(entries, img_dir / "catalog.json")
    bumped = bump_catalog_cache_buster() if bump_cache else False
    print(
        f"sync complete: downloads/updates={changed}; pruned={len(pruned)}; "
        f"catalog={len(entries)}"
        + ("; bumped content.js cache buster" if bumped else "")
    )
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--folder-id", default=os.environ.get("DRIVE_FOLDER_ID", DEFAULT_FOLDER_ID))
    parser.add_argument("--img-dir", type=Path, default=IMG_DIR)
    parser.add_argument(
        "--credentials",
        default=os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", ""),
        help="Service account JSON text, or path to the key file",
    )
    parser.add_argument("--dry-run", action="store_true", help="List actions without writing")
    parser.add_argument(
        "--prune",
        action="store_true",
        help="Delete local Beauty/F&B/Ent/LifeStyle files missing from Drive",
    )
    parser.add_argument(
        "--bump-cache",
        action="store_true",
        help="Increment content.js catalog.json?v= after writing catalog",
    )
    args = parser.parse_args(argv)

    info = load_service_account_info(args.credentials)
    return sync(
        folder_id=args.folder_id,
        img_dir=args.img_dir.resolve(),
        credentials_info=info,
        dry_run=args.dry_run,
        prune=args.prune,
        bump_cache=args.bump_cache,
    )


if __name__ == "__main__":
    raise SystemExit(main())
