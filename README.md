# BrowserExtensionsTemplate

![CI](https://github.com/devvyyxyz/BrowserExtensionsTemplate/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/github/license/devvyyxyz/BrowserExtensionsTemplate)

A minimal Firefox WebExtension repository template (Manifest V3).

Quickstart
- Install dependencies (recommended):

```bash
npm ci
```

- Generate PNG icons (optional locally if you edit SVGs):

```bash
npm run generate-icons
```

- Run the extension in Firefox (requires `web-ext`):

```bash
npm run start
```

- Build an XPI archive (artifacts will be placed in `dist/`):

```bash
npm run build
```

Structure
- `manifest.json` — extension manifest (MV3)
- `src/` — source files
	- `background.js` — background service worker
	- `content-script.js` — injected script
	- `popup/` — action popup UI
	- `options/` — options page
- `icons/` — source SVGs and generated PNGs
- `package.json` — helper scripts (`web-ext`, generate-icons)

Using this as a GitHub Template
1. Click "Use this template" in the GitHub UI to create a new repo.
2. Update `manifest.json` `name`, `description`, and `version` for your extension.
3. Replace icons in `icons/` with your artwork (SVGs) and run `npm run generate-icons`.

CI
- A GitHub Actions workflow (`.github/workflows/ci.yml`) runs on push/PR, generates PNG icons, runs `web-ext build`, and uploads the `dist/` artifacts.

Publishing
- To publish to addons.mozilla.org (AMO), follow Mozilla's docs: https://extensionworkshop.com/
- You can use `web-ext sign`/`web-ext build` as part of a CI pipeline; see `package.json`.

Template Description
- See `.github/TEMPLATE.md` for a short description shown to template users.

License
This repo includes a `LICENSE` at the repository root. Customize as needed.

