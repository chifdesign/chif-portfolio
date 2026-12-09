# chif-portfolio

Static portfolio site (GitHub Pages). Edit copy and project metadata in `content.js`; Work / Featured media live under `img/` and are indexed by `img/catalog.json`.

## Google Drive image sync

Portfolio category images can be mirrored from a shared Drive folder via GitHub Actions.

Setup (service account secret names, folder sharing, local commands): **[docs/drive-image-sync.md](docs/drive-image-sync.md)**

Required Actions secret (value provided by you, never committed):

- `GOOGLE_SERVICE_ACCOUNT_JSON`
