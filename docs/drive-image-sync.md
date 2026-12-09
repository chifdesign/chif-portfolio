# Google Drive → site image sync

Portfolio Work / Featured media under `img/Beauty`, `img/F&B`, `img/Ent`, and `img/LifeStyle` can be mirrored from a shared Google Drive folder. After each sync, `img/catalog.json` is rebuilt so the live site (via `content.js`) discovers the new files without editing HTML.

**Drive folder (default):** [chif portfolio images](https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT)  
**Folder id:** `1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT`

## How the site uses images today

| Piece | Role |
| --- | --- |
| `img/{Beauty\|F&B\|Ent\|LifeStyle}/…` | Project media. Naming like `01-thumb.jpg`, `01-01.jpg`…`01-10`, `01-03-main.mp4` (see comments in `content.js`). |
| `img/catalog.json` | Sorted list of those relative paths. Production loads this once instead of probing missing files. |
| `content.js` `discoverFileWorks()` | Maps folder files onto design works / Featured lists. |
| Root `img/*` (logo, about, intro, `c*`, `s*`) | Hand-referenced site chrome / About & Featured category cards — not listed in `catalog.json`. |

Expected Drive layout: mirror the site folders (e.g. `Beauty/01-thumb.jpg` at the Drive folder root, or nested the same way). Relative paths are preserved under `img/`.

## One-time Google setup (service account)

Do **not** paste key values into chat or commit them. Create the key in Google Cloud, then add it only as a GitHub secret.

1. In [Google Cloud Console](https://console.cloud.google.com/), create or pick a project.
2. Enable **Google Drive API** for that project.
3. Create a **service account** (IAM & Admin → Service Accounts).
4. Create a JSON key for the service account and download it. Note the `client_email` inside the JSON (looks like `…@….iam.gserviceaccount.com`).
5. In Google Drive, open the portfolio folder → **Share** → add that `client_email` as **Viewer** (Editor also works). Wait a minute after sharing.
6. In the GitHub repo **Settings → Secrets and variables → Actions**:
   - Add secret **`GOOGLE_SERVICE_ACCOUNT_JSON`** = the **entire** JSON key file contents (one secret, raw JSON).
   - Optional repository variable **`DRIVE_FOLDER_ID`** = another folder id if you stop using the default above.

No OAuth client is required for this path. A service account is enough once the folder is shared with it.

### Secret / variable names (you fill the values)

| Name | Type | Purpose |
| --- | --- | --- |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Actions **secret** (required) | Full service-account key JSON |
| `DRIVE_FOLDER_ID` | Actions **variable** (optional) | Override folder id; defaults to `1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT` |

`GITHUB_TOKEN` is provided by Actions automatically for committing sync results; you do not create it.

## GitHub Action

Workflow: [`.github/workflows/sync-drive-images.yml`](../.github/workflows/sync-drive-images.yml)

- **Manual:** Actions → “Sync Drive images” → Run workflow  
- **Schedule:** daily at 00:00 UTC  
- Behavior: download/update files from Drive → prune category-folder files missing remotely → rebuild `img/catalog.json` → bump `content.js` catalog `?v=` → commit & push if anything changed  

Protected from prune: root chrome such as `logo.png`, `about.jpg`, `chif-intro.*`, and other root-level `img/` files not under the four category folders.

## Local commands

```bash
# Rebuild catalog only (no Drive credentials needed)
python3 scripts/rebuild_catalog.py
python3 scripts/rebuild_catalog.py --check

# Full Drive sync (needs the service account JSON)
export GOOGLE_SERVICE_ACCOUNT_JSON=/path/to/key.json   # or paste JSON
# export DRIVE_FOLDER_ID=1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT
pip install -r scripts/requirements-drive-sync.txt
python3 scripts/sync_drive_images.py --dry-run --prune
python3 scripts/sync_drive_images.py --prune --bump-cache
```

## After secrets are added

1. Run **Sync Drive images** once from the Actions tab.  
2. Confirm the run lists downloads (or “unchanged”) and, if needed, a bot commit on `main`.  
3. Hard-refresh the live site and check Work / Featured media.  

If the job fails with auth / “not found” / empty listing, re-check Drive sharing with the service account email and that Drive API is enabled on the same GCP project as the key.
