# chif-portfolio

Static portfolio site (GitHub Pages). Edit copy and project metadata in `content.js`; Work / Featured media live under `img/` and are indexed by `img/catalog.json`.

## Featured order (`F_NN`)

In category folders, prefix media with `F_NN` / `F_NN_` / `F_NN-` / `F_NN.` to set **Featured Work** list order (e.g. `Beauty/F_01_06-thumb.jpg` = Featured #01, Work slot 06). Files without `F_` keep Work-slot order. Details: **[docs/drive-image-sync.md](docs/drive-image-sync.md)** (Featured order section).

## Google Drive image sync

Portfolio category images can be mirrored from a shared Drive folder via GitHub Actions.

Setup (service account secret names, folder sharing, local commands): **[docs/drive-image-sync.md](docs/drive-image-sync.md)**

Required Actions secret (value provided by you, never committed):

- `GOOGLE_SERVICE_ACCOUNT_JSON`

한국어 빠른 체크리스트는 `docs/drive-image-sync.md` 상단 **빠른 설정 체크리스트**를 보세요.
