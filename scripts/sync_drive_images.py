#!/usr/bin/env python3
"""Download portfolio media from a shared Google Drive folder into img/.

Auth: a Google Cloud service account JSON key.
The Drive folder must be shared with that service account email (Viewer is enough).

Environment:
  GOOGLE_SERVICE_ACCOUNT_JSON  Full JSON key string, or path to a .json key file
  DRIVE_FOLDER_ID              Drive folder id (default: configured below)

This script mirrors files under the Drive folder into img/, preserving relative
paths (Featured/NN_Project/… preferred; legacy Beauty/…, F&B/…, Ent/…,
LifeStyle/… still mirrored). It then rebuilds img/catalog.json.

Featured list order can be set on Drive by renaming files with an F_NN prefix
(e.g. Featured/01_COSMAX/F_01_01-thumb.jpg). Sync keeps those names; content.js
reads order from catalog paths after rebuild. See docs/drive-image-sync.md.

When Drive still has a previous Featured numbering, sync rewrites each
Featured/NN_Project path to the identity slot in scripts/reorder_featured_slots.py
so a later prune cannot restore the old list order.
"""

from __future__ import annotations

import argparse
import io
import json
import os
import shutil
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

# Repo-managed project folders that are not on Drive yet. --prune keeps them.
PROTECTED_FOLDERS = (
    "Featured/21_SkinCeuticals_AGE/",
    "Featured/22_LG_PraL/",
    "Featured/23_GLOW_M/",
)

# Folders that Drive is allowed to prune against (missing remote → delete local).
PRUNE_ROOTS = ("Featured", "Beauty", "F&B", "Ent", "LifeStyle")

FOLDER_MIME = "application/vnd.google-apps.folder"
SHORTCUT_MIME = "application/vnd.google-apps.shortcut"
GOOGLE_APP_PREFIX = "application/vnd.google-apps."

MEDIA_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4", ".webm", ".mov"}


def normalize_repo_rel(rel: str) -> str:
    """Map Drive-relative paths onto repo img/ layout.

    Drive folder 'Web' often contains an 'img/' tree matching the site. Strip a
    single leading img/ so files land at img/Featured/... not img/img/Featured/...
    Does not reorganize Featured/project folders on Drive.
    """
    parts = [p for p in rel.replace("\\", "/").split("/") if p and p != "."]
    if parts and parts[0].lower() == "img":
        parts = parts[1:]
    repo_rel = "/".join(parts)
    # Lazy import: reorder_featured_slots already imports this module.
    from reorder_featured_slots import rewrite_featured_rel

    return rewrite_featured_rel(repo_rel)


def load_service_account_info(raw: str) -> dict:
    raw = raw.strip().lstrip("\ufeff")
    if not raw:
        raise SystemExit(
            "Missing GOOGLE_SERVICE_ACCOUNT_JSON. Paste the service-account key JSON "
            "into the GitHub secret, or set the env var to a path/file contents."
        )
    # Allow accidental wrapping quotes from some secret UIs.
    if raw.startswith("'") and raw.endswith("'"):
        raw = raw[1:-1].strip()
    elif raw.startswith('"') and raw.endswith('"') and not raw.startswith("{"):
        raw = raw[1:-1].strip()
    if raw.startswith("{"):
        info = json.loads(raw)
    else:
        path = Path(raw)
        if path.is_file():
            info = json.loads(path.read_text(encoding="utf-8"))
        else:
            raise SystemExit(
                "GOOGLE_SERVICE_ACCOUNT_JSON must be the key JSON text or a path to the key file."
            )
    # GitHub secrets sometimes store literal \n sequences in private_key.
    key = info.get("private_key")
    if isinstance(key, str) and "\\n" in key and "\n" not in key:
        info["private_key"] = key.replace("\\n", "\n")
    if not info.get("client_email"):
        raise SystemExit("Service account JSON is missing client_email.")
    return info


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
        # Default params work for folders shared into a service account from My Drive.
        response = (
            service.files()
            .list(
                q=query,
                fields="nextPageToken, files(id, name, mimeType, shortcutDetails, size, md5Checksum, driveId)",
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


def probe_folder(service, folder_id: str, client_email: str) -> dict:
    """Confirm the SA can see the folder; print non-secret diagnostics."""
    try:
        from googleapiclient.errors import HttpError
    except ImportError:  # pragma: no cover
        HttpError = Exception  # type: ignore

    print(f"auth as {client_email}")
    print(f"folder id {folder_id}")
    try:
        meta = (
            service.files()
            .get(
                fileId=folder_id,
                fields="id, name, mimeType, driveId, owners(emailAddress), shared, capabilities",
                supportsAllDrives=True,
            )
            .execute()
        )
    except HttpError as exc:
        status = getattr(exc, "status_code", None) or getattr(getattr(exc, "resp", None), "status", "?")
        print(
            f"ERROR: cannot read folder {folder_id} (HTTP {status}). "
            f"Share that folder with {client_email} as Viewer, and enable Drive API "
            "on the same GCP project as this key.",
            file=sys.stderr,
        )
        raise SystemExit(3) from exc

    print(
        "folder ok:"
        f" name={meta.get('name')!r}"
        f" mime={meta.get('mimeType')}"
        f" driveId={meta.get('driveId') or 'my-drive'}"
        f" shared={meta.get('shared')}"
    )
    return meta


def walk_drive(
    service, folder_id: str, prefix: str = "", stats: dict | None = None
) -> list[tuple[str, dict]]:
    """Return [(relative_posix_path, file_metadata), ...] for downloadable files."""
    if stats is None:
        stats = {"listed": 0, "folders": 0, "skipped_native": 0, "samples": []}
    found: list[tuple[str, dict]] = []
    children = list_children(service, folder_id)
    stats["listed"] += len(children)
    for item in children:
        name = item.get("name") or ""
        if not name or name.startswith("."):
            continue
        mime = item.get("mimeType") or ""
        drive_rel = f"{prefix}/{name}" if prefix else name
        if len(stats["samples"]) < 20:
            stats["samples"].append(f"{drive_rel} ({mime})")

        if mime == FOLDER_MIME:
            stats["folders"] += 1
            found.extend(walk_drive(service, item["id"], drive_rel, stats=stats))
            continue

        if mime == SHORTCUT_MIME:
            details = item.get("shortcutDetails") or {}
            target_id = details.get("targetId")
            target_mime = details.get("targetMimeType") or ""
            if not target_id:
                continue
            if target_mime == FOLDER_MIME:
                stats["folders"] += 1
                found.extend(walk_drive(service, target_id, drive_rel, stats=stats))
                continue
            if target_mime.startswith(GOOGLE_APP_PREFIX):
                stats["skipped_native"] += 1
                print(f"skip google-native shortcut: {drive_rel}", file=sys.stderr)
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
            repo_rel = normalize_repo_rel(drive_rel)
            if not repo_rel:
                continue
            found.append((repo_rel, meta))
            continue

        if mime.startswith(GOOGLE_APP_PREFIX):
            stats["skipped_native"] += 1
            print(f"skip google-native file: {drive_rel}", file=sys.stderr)
            continue

        repo_rel = normalize_repo_rel(drive_rel)
        if not repo_rel:
            continue
        found.append((repo_rel, item))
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
    if rel.startswith(PROTECTED_FOLDERS):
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
    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service(credentials_info)
    probe_folder(service, folder_id, client_email)
    stats: dict = {"listed": 0, "folders": 0, "skipped_native": 0, "samples": []}
    remote_files = walk_drive(service, folder_id, stats=stats)
    print(
        f"walk summary: listed={stats['listed']} folders={stats['folders']} "
        f"downloadable={len(remote_files)} skipped_native={stats['skipped_native']}"
    )
    if stats["samples"]:
        print("sample entries:")
        for sample in stats["samples"]:
            print(f"  - {sample}")
    if not remote_files:
        print(
            "No downloadable binary files found under this Drive folder.\n"
            f"- Auth email: {client_email}\n"
            f"- Folder id: {folder_id}\n"
            f"- Items listed (all depths scanned via parents): {stats['listed']}\n"
            "If listed=0: share the folder (not only a parent link) with that email as Viewer,\n"
            "  or confirm images live in this folder id.\n"
            "If listed>0 but downloadable=0: upload real image/video files "
            "(not Google Docs/Slides-only), matching Featured/NN_Project or "
            "legacy Beauty/F&B/Ent/LifeStyle paths.",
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

    # Remove mistaken nested img/img from earlier syncs that kept Drive's img/ prefix.
    nested_img = img_dir / "img"
    if nested_img.is_dir():
        if dry_run:
            print(f"would remove nested {nested_img.relative_to(img_dir.parent)}")
        else:
            shutil.rmtree(nested_img)
            print(f"removed nested {nested_img.relative_to(img_dir.parent)}")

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
        help="Delete local Featured/Beauty/F&B/Ent/LifeStyle files missing from Drive",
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

# sync trigger 20261211T060746Z
