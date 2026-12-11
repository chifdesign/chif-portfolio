# chif-portfolio

Static portfolio site (GitHub Pages). Edit copy and project metadata in `content.js`; Work / Featured media live under `img/` and are indexed by `img/catalog.json`.

## Featured media layout + order (`F_NN`)

Preferred Drive/`img` tree: **`Featured/NN_ProjectName/`** (e.g. `Featured/01_COSMAX/F_01_01-thumb.jpg`). Prefix media with `F_NN` / `F_NN_` / `F_NN-` / `F_NN.` for **Featured Work** list order. Genre labels stay in `content.js` (`works[].featured`). Legacy `Beauty` / `F&B` / `Ent` / `LifeStyle` folders are still discovered during transition. Details: **[docs/drive-image-sync.md](docs/drive-image-sync.md)**.

## Google Drive image sync

Portfolio Featured/project images can be mirrored from a shared Drive folder via GitHub Actions.

Setup (service account secret names, folder sharing, local commands): **[docs/drive-image-sync.md](docs/drive-image-sync.md)**

Required Actions secret (value provided by you, never committed):

- `GOOGLE_SERVICE_ACCOUNT_JSON`

한국어 빠른 체크리스트는 `docs/drive-image-sync.md` 상단 **빠른 설정 체크리스트**를 보세요.
