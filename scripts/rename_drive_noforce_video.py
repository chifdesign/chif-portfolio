#!/usr/bin/env python3
"""Rename NO力 STUDIO Brand Film Drive video to Featured convention.

Finds an unnormalized video under Featured/05_NO力_STUDIO_Brand_Film/ (or the
legacy LifeStyle/05_* path) and renames it to F_05_05-06-main.mp4 so content.js
picks it up as both a project-page clip and the Featured/Work -main hover film.

Auth: GOOGLE_SERVICE_ACCOUNT_JSON (Editor on the shared folder). Same secret as
sync — Viewer is not enough for files.update.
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
    MEDIA_SUFFIXES,
    load_service_account_info,
    probe_folder,
    walk_drive,
)

TARGET_BASENAME = "F_05_05-06-main.mp4"
# Folder may appear as Featured/05_… or after img/ strip still under Featured/.
PROJECT_FOLDER_RE = re.compile(
    r"(?:^|/)(?:Featured/)?05_NO.?_STUDIO_Brand_Film(?:/|$)",
    re.IGNORECASE,
)
# Uploaded name from Drive screenshot: "NO力 STUDIO_VISUAL.MP4"
SOURCE_NAME_RE = re.compile(
    r"^no.?[\s_]*studio[\s_]*visual$",
    re.IGNORECASE,
)


def is_project_path(repo_rel: str) -> bool:
    norm = repo_rel.replace("\\", "/")
    if PROJECT_FOLDER_RE.search(norm):
        return True
    # Fallback: any path segment starting with 05_ and containing STUDIO + Brand
    parts = norm.split("/")
    return any(
        p.lower().startswith("05_")
        and "studio" in p.lower()
        and "brand" in p.lower()
        for p in parts
    )


def is_source_video(basename: str) -> bool:
    stem = Path(basename).stem
    suffix = Path(basename).suffix.lower()
    if suffix not in MEDIA_SUFFIXES or suffix not in {".mp4", ".webm", ".mov"}:
        return False
    if stem.lower() == Path(TARGET_BASENAME).stem.lower():
        return False
    # Already convention-named for this slot — leave alone.
    if re.match(r"^F_05_05-\d{1,2}(-main)?$", stem, re.IGNORECASE):
        return False
    if SOURCE_NAME_RE.match(stem):
        return True
    # Loose fallback: any non-F_ video in the project folder with VISUAL in name.
    if "visual" in stem.lower() and not stem.upper().startswith("F_"):
        return True
    return False


def rename_noforce_video(*, folder_id: str, credentials_info: dict, dry_run: bool) -> int:
    try:
        from googleapiclient.errors import HttpError
    except ImportError:  # pragma: no cover
        HttpError = Exception  # type: ignore

    client_email = str(credentials_info.get("client_email") or "")
    service = build_drive_service_write(credentials_info)
    meta = probe_folder(service, folder_id, client_email)
    log_folder_capabilities(meta)

    stats: dict = {"listed": 0, "folders": 0, "skipped_native": 0, "samples": []}
    entries = walk_drive(service, folder_id, stats=stats)
    print(
        f"walk listed={stats['listed']} folders={stats['folders']} "
        f"downloadable={len(entries)} skipped_native={stats['skipped_native']}"
    )

    candidates: list[tuple[str, str, dict]] = []
    already = []
    for repo_rel, item in entries:
        if not is_project_path(repo_rel):
            continue
        basename = repo_rel.split("/")[-1]
        if basename.lower() == TARGET_BASENAME.lower():
            already.append(repo_rel)
            continue
        if is_source_video(basename):
            candidates.append((repo_rel, basename, item))

    print(f"project videos already_named={len(already)} rename_candidates={len(candidates)}")
    for path in already:
        print(f"  ok {path}")
    for old_rel, basename, _ in candidates:
        new_rel = "/".join(old_rel.split("/")[:-1] + [TARGET_BASENAME])
        print(f"  {old_rel} → {new_rel}")

    if already and not candidates:
        print(f"nothing to rename; {TARGET_BASENAME} already present")
        return 0

    if not candidates:
        print(
            "ERROR: no matching video under 05_NO力_STUDIO_Brand_Film "
            f"(expected NO力 STUDIO_VISUAL.MP4 → {TARGET_BASENAME})",
            file=sys.stderr,
        )
        return 3

    if len(candidates) > 1:
        print(
            "ERROR: multiple unnormalized videos in Brand Film folder; rename manually",
            file=sys.stderr,
        )
        for old_rel, _, _ in candidates:
            print(f"  {old_rel}", file=sys.stderr)
        return 3

    if dry_run:
        print("dry-run: no Drive renames applied")
        return 0

    old_rel, _basename, item = candidates[0]
    file_id = item.get("id")
    if not file_id:
        print(f"ERROR: missing Drive id for {old_rel}", file=sys.stderr)
        return 2

    # Collision check: target name already exists as a different file.
    parent_parts = old_rel.split("/")[:-1]
    target_rel = "/".join(parent_parts + [TARGET_BASENAME])
    for repo_rel, other in entries:
        if repo_rel == target_rel and other.get("id") != file_id:
            print(f"ERROR: target already exists: {target_rel}", file=sys.stderr)
            return 2

    try:
        service.files().update(
            fileId=file_id,
            body={"name": TARGET_BASENAME},
            fields="id, name",
            supportsAllDrives=True,
        ).execute()
    except HttpError as exc:
        status = getattr(exc, "status_code", None) or getattr(
            getattr(exc, "resp", None), "status", "?"
        )
        status_s = str(status)
        print(f"ERROR rename {old_rel}: HTTP {status_s} {exc}", file=sys.stderr)
        if status_s in {"403", "401"} or "insufficientPermissions" in str(exc):
            print_viewer_blocker(client_email)
            return 4
        return 2

    print(f"renamed {old_rel} → {target_rel}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="List planned rename without calling files.update",
    )
    parser.add_argument(
        "--folder-id",
        default=os.environ.get("DRIVE_FOLDER_ID") or DEFAULT_FOLDER_ID,
        help="Drive folder id (default env DRIVE_FOLDER_ID or built-in)",
    )
    args = parser.parse_args(argv)
    raw = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON") or ""
    info = load_service_account_info(raw)
    return rename_noforce_video(
        folder_id=args.folder_id,
        credentials_info=info,
        dry_run=args.dry_run,
    )


if __name__ == "__main__":
    raise SystemExit(main())
