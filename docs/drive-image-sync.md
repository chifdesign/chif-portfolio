# Google Drive → site image sync

Portfolio Work / Featured media under `img/Beauty`, `img/F&B`, `img/Ent`, and `img/LifeStyle` can be mirrored from a shared Google Drive folder. After each sync, `img/catalog.json` is rebuilt so the live site (via `content.js`) discovers the new files without editing HTML.

**Drive folder (default):** [chif portfolio images](https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT)  
**Folder id:** `1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT`

## How the site uses images today

| Piece | Role |
| --- | --- |
| `img/{Beauty\|F&B\|Ent\|LifeStyle}/…` | Project media. Naming like `01-thumb.jpg`, `01-01.jpg`…`01-10`, `01-03-main.mp4` (see comments in `content.js`). |
| `img/catalog.json` | Sorted list of those relative paths. Production loads this once instead of probing missing files. |
| `content.js` `discoverFileWorks()` | Maps folder files onto design works / Featured lists. Reads optional `F_NN` for Featured order. |
| Root `img/*` (logo, about, intro, `c*`, `s*`) | Hand-referenced site chrome / About & Featured category cards — not listed in `catalog.json`. |

Expected Drive layout: mirror the site folders (e.g. `Beauty/01-thumb.jpg` at the Drive folder root, or nested the same way). Relative paths are preserved under `img/`.

### Featured order (`F_NN`) — Drive에서 이름만 바꿔 순서 변경

장르 폴더(`Beauty` / `F&B` / `Ent` / `LifeStyle`)는 그대로 두고, **파일명 앞**에 `F_NN`을 붙이면 Featured Work 리스트 순서가 `NN` 기준이 됩니다. Work 슬롯(프로젝트 번호 `01`…)과 카테고리 스냅 UI는 바꾸지 않습니다.

| Drive / `img/` 파일명 | 의미 |
| --- | --- |
| `Beauty/01-thumb.jpg` | F_ 없음 → Featured 순서는 Work 슬롯 `01` (기존과 동일) |
| `Beauty/F_01_06-thumb.jpg` | Featured **01**번, Work 슬롯 **06**, 장르 Beauty |
| `F&B/F_03-09-01.jpg` | Featured **03**, 슬롯 **09** (`F_03-` / `F_03_` / `F_03.` 모두 OK) |
| `LifeStyle/F_02.11-main.mp4` | Featured **02**, 슬롯 **11** 메인 영상 |

**순서 바꾸기:** 같은 프로젝트 파일들의 `F_03` → `F_01`처럼 숫자만 바꾼 뒤 Drive sync(또는 `scripts/rebuild_catalog.py`)로 `catalog.json`을 갱신하면 Featured 목록이 다시 정렬됩니다. `F_`가 없는 파일은 예전 동작 그대로입니다.

## 빠른 설정 체크리스트 (한국어)

키 값·JSON 내용은 채팅에 붙여 넣지 마세요. GitHub Secret에만 넣습니다.

1. **Google Cloud**에서 프로젝트 선택/생성 → **Google Drive API** 사용 설정(Enable).
2. **서비스 계정** 만들기 (IAM → 서비스 계정) → JSON 키 발급·다운로드.
3. JSON 안의 `client_email` 확인 (`…@….iam.gserviceaccount.com`).
4. [Drive 폴더](https://drive.google.com/drive/folders/1mv1KxNlBE6I7Pgg8vUpI5Uqb82LWniRT) → **공유** → 위 이메일을 **뷰어(Viewer)** 로 추가.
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

- **Manual:** Actions → “Sync Drive images” → Run workflow (`workflow_dispatch`)  
- **Schedule:** daily at 00:00 UTC  
- **Also:** push to `main` that changes the workflow or `scripts/*sync*` files (used when API dispatch is unavailable)  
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
