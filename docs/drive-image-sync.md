# Google Drive → site image sync

Portfolio Work / Featured media under `img/Featured/NN_ProjectName/` (preferred) can be mirrored from a shared Google Drive folder. Legacy genre folders (`img/Beauty`, `img/F&B`, `img/Ent`, `img/LifeStyle`) are still indexed during transition. After each sync, `img/catalog.json` is rebuilt so the live site (via `content.js`) discovers the new files without editing HTML.

**Drive folder (default):** [chif portfolio images](https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT)  
**Folder id:** `1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT`

## How the site uses images today

| Piece | Role |
| --- | --- |
| `img/Featured/NN_ProjectName/…` | Preferred project media tree (Featured order + Work slots). |
| `img/{Beauty\|F&B\|Ent\|LifeStyle}/…` | Legacy genre trees (still discovered if present). |
| `img/catalog.json` | Sorted list of those relative paths. Production loads this once instead of probing missing files. |
| `content.js` `discoverFileWorks()` | Maps folder files onto design works / Featured lists. Reads optional `F_NN` for Featured order. Genre labels come from `works[].featured`. |
| Root `img/*` (logo, about, intro, `c*`, `s*`) | Hand-referenced site chrome / About & strategy cards — not listed in `catalog.json`. |

### Preferred Drive layout — `Featured/NN_ProjectName/`

One parent folder **`Featured`**, with one subfolder per project (slot 20 optional holding folder; hidden on site):

```
Featured/
  01_COSMAX/
  02_SKIN1004_Concert_poster/
  03_NO力_STUDIO_Brand_Film/
  04_Belfry_Whiskey/
  05_MO:RE/
  06_SKIN1004_Magazine/
  07_COMMONLABS/
  …
  18_Cookie_Run_Pop-up/
  19_Yune/
  20_…          ← optional holding folder (any name starting 20_; staging)
  21_SkinCeuticals_AGE/  ← shown as Featured #02 via mediaSlot:21 in content.js
  22_LG_PraL/            ← shown as Featured #03 via mediaSlot:22 in content.js
  23_GLOW_M/             ← shown as Featured #04 via mediaSlot:23 in content.js
```

Media filenames keep the `F_NN_` prefix (and Work-slot basename), e.g. `Featured/01_COSMAX/F_01_01-thumb.jpg`.

**Slot 20:** Images may live in `Featured/20_*` and sync into `img/catalog.json`, but `content.js` keeps `design-twenty` empty (`featured:''`, no title) and **never** shows slot 20 in Featured Work or the Work grid (`HIDDEN_DESIGN_SLOTS = {20}`). Put files there to stage assets only (“추가하면 뒤에서부터”); opt in later by filling the work row. Public Featured list shows media slots **01–19** plus **21–23**.

**Inserted projects (`mediaSlot`):** `design-twentyone` (SkinCeuticals — A.G.E) stores media in `Featured/21_SkinCeuticals_AGE/` and is placed second in the `content.js` design list. Its list number comes from that position, and `F_NN` values at or after it shift down by one. `design-twentytwo` (LG Pra.L, `Featured/22_LG_PraL/`, position 3) and `design-twentythree` (GLOW M, `Featured/23_GLOW_M/`, position 4) work the same way. Other works keep their existing media slot numbers.

Reorganize script (Editor required for moves): `scripts/reorganize_drive_featured_projects.py`  
Workflow: `.github/workflows/reorganize-drive-featured-projects.yml`

**Note:** A service account often cannot *create* new folders inside a shared personal My Drive (`insufficientParentPermissions`) even with **편집자**. Create `Featured` + the `NN_…` project folders once in the Drive UI (names above), then re-run the workflow — the script will only move existing media. The reorg script also accepts user-named folders that start with `NN_` (e.g. a custom `20_…` staging folder).

### Featured order (`F_NN`) — Drive에서 이름만 바꿔 순서 변경

프로젝트 폴더를 유지한 채 **파일명 앞**에 `F_NN`을 붙이면 Featured Work 리스트 순서가 `NN` 기준이 됩니다. Work 슬롯(프로젝트 번호 `01`…)과 장르 라벨(`works[].featured`)은 바꾸지 않습니다.

| Drive / `img/` 파일명 | 의미 |
| --- | --- |
| `Featured/01_COSMAX/01-thumb.jpg` | F_ 없음 → 폴더/슬롯 `01` 순 |
| `Featured/01_COSMAX/F_01_01-thumb.jpg` | Featured **01**, Work 슬롯 **01** |
| `Featured/06_SM_ENT_…/F_06_06-01.jpg` | Featured **06**, 슬롯 **06** |

**순서 바꾸기:** 같은 프로젝트 파일들의 `F_03` → `F_01`처럼 숫자만 바꾼 뒤 Drive sync(또는 `scripts/rebuild_catalog.py`)로 `catalog.json`을 갱신하면 Featured 목록이 다시 정렬됩니다.

Sync maps each `Featured/NN_Project` folder by project identity (`scripts/reorder_featured_slots.py`). If Drive still has the previous numbering, the download lands under the current slot so the next prune does not restore the old Featured list.

## 빠른 설정 체크리스트 (한국어)

키 값·JSON 내용은 채팅에 붙여 넣지 마세요. GitHub Secret에만 넣습니다.

1. **Google Cloud**에서 프로젝트 선택/생성 → **Google Drive API** 사용 설정(Enable).
2. **서비스 계정** 만들기 (IAM → 서비스 계정) → JSON 키 발급·다운로드.
3. JSON 안의 `client_email` 확인 (`…@….iam.gserviceaccount.com`).
4. [Drive 폴더](https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT) → **공유** → 위 이메일을 **뷰어(Viewer)** 로 추가. (폴더 재배치·이름 변경은 **편집자**)
5. GitHub 저장소 **Settings → Secrets and variables → Actions** → Secret 이름 **`GOOGLE_SERVICE_ACCOUNT_JSON`** 에 JSON **전체** 붙여넣기.
6. (선택) Variable **`DRIVE_FOLDER_ID`** — 기본 폴더를 바꿀 때만.
7. PR 머지 후 **Actions → Sync Drive images → Run workflow** 한 번 실행해 확인.

OAuth 앱은 필요 없습니다. 폴더만 서비스 계정에 공유하면 됩니다.

## One-time Google setup (service account)

Do **not** paste key values into chat or commit them. Create the key in Google Cloud, then add it only as a GitHub secret.

1. In [Google Cloud Console](https://console.cloud.google.com/), create or pick a project.
2. Enable **Google Drive API** for that project.
3. Create a **service account** (IAM & Admin → Service Accounts).
4. Create a JSON key for the service account and download it. Note the `client_email` inside the JSON (looks like `…@….iam.gserviceaccount.com`).
5. In Google Drive, open the portfolio folder → **Share** → add that `client_email` as **Viewer** (Editor also works; Editor required for reorganize/rename). Wait a minute after sharing.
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

- **Manual:** Actions → “Sync Drive images” → Run workflow (`workflow_dispatch`)  
- **Schedule:** daily at 00:00 UTC  
- **Also:** push to `main` that changes the workflow or `scripts/*sync*` files (used when API dispatch is unavailable)  
- Behavior: download/update files from Drive → prune Featured/genre-folder files missing remotely → rebuild `img/catalog.json` → bump `content.js` catalog `?v=` → commit & push if anything changed  

Protected from prune: root chrome such as `logo.png`, `about.jpg`, `chif-intro.*`, and other root-level `img/` files not under Featured / the four legacy category folders. `PROTECTED_FOLDERS` in `scripts/sync_drive_images.py` also keeps `Featured/21_SkinCeuticals_AGE/`, `Featured/22_LG_PraL/`, and `Featured/23_GLOW_M/`, which are stored in the repo and are not on Drive.

Reorganize workflow: [`.github/workflows/reorganize-drive-featured-projects.yml`](../.github/workflows/reorganize-drive-featured-projects.yml) — creates `Featured/NN_*`, moves media from genre folders, then syncs.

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

# Reorganize Drive into Featured/NN_ProjectName (needs Editor)
python3 scripts/reorganize_drive_featured_projects.py --dry-run
python3 scripts/reorganize_drive_featured_projects.py

# Two-phase reorder of Featured slots / F_NN_ names (needs Editor)
python3 scripts/reorder_featured_slots.py --local --dry-run
python3 scripts/reorder_featured_slots.py --drive --dry-run
python3 scripts/reorder_featured_slots.py --drive
```

## After secrets are added

1. Run **Sync Drive images** once from the Actions tab.  
2. Confirm the run lists downloads (or “unchanged”) and, if needed, a bot commit on `main`.  
3. Hard-refresh the live site and check Work / Featured media.  

If the job fails with auth / “not found” / empty listing, re-check Drive sharing with the service account email and that Drive API is enabled on the same GCP project as the key.
