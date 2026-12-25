# Image Measurement

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-image-measurement/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-image-measurement/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-image-measurement/)

[日本語版 README](README.ja.md)

A single-HTML browser app for calibrating an image from a known reference length and manually measuring distance, path length, angle, circle size, polygon area, and item count. Selected images and measurement data are processed in the browser and are not uploaded by the app.

## 🚀 Live demo

### [Open Image Measurement on GitHub Pages](https://ttomohisa.github.io/htmlapps-image-measurement/)

GitHub Pages delivers the initial HTML. After it loads, image decoding, calibration, measurement, annotation rendering, PNG/CSV export, and project ZIP creation are performed on the device.

[![Image Measurement screenshot](assets/screenshot.png)](https://ttomohisa.github.io/htmlapps-image-measurement/)

## Features

- **Calibrate from a known length** — Mark two endpoints of a ruler, scale bar, or other known reference and enter its real length in µm, mm, cm, m, or inches.
- **Measure six kinds of geometry** — Distance, path length, angle, circle diameter/radius/circumference/area, polygon area/perimeter, and count groups.
- **Edit after measuring** — Move endpoints and vertices, rename measurements, reposition labels, toggle annotations, and use Undo/Redo.
- **Work precisely on desktop and mobile** — Zoom/pan, pinch zoom, touch magnifier, keyboard coordinate entry, and numeric point editing are available.
- **Export results in useful forms** — Save an annotated PNG, UTF-8 BOM CSV, or a project ZIP that can be reopened for further editing.
- **Single-file and local runtime** — The generated app has no runtime CDN, analytics, telemetry, or API dependency; its CSP includes `connect-src 'none'`.

## Quick start

### Use the web demo

Open the [GitHub Pages demo](https://ttomohisa.github.io/htmlapps-image-measurement/). No installation or account is required.

### Use the downloaded HTML

1. Download [`dist/index.html`](https://github.com/ttomohisa/htmlapps-image-measurement/blob/main/dist/index.html) from this repository.
2. Open it in a current browser.
3. Add an image and start measuring. No local web server is required.

The repository also includes `dist/index.self-extract.html`, a smaller self-extracting distribution that restores the readable standalone app locally in browsers that support `DecompressionStream`.

### Build it locally (advanced)

1. Download or clone this repository on Windows.
2. Double-click `build-standalone.bat`, or run `./build-standalone.ps1` from PowerShell.
3. Run `./scripts/check-repository.ps1` for the full repository/build verification.
4. Use the generated `dist/index.html` or `dist/index.self-extract.html`.

The v1.0.0 app has no third-party runtime dependency in `dependencies.json`. The canonical builder uses Windows PowerShell and the built-in `tar.exe`; Node.js is only needed for the repository's `node --test` test suite.

## Usage

Use **EN** or **JA** in the header to switch languages. Select the adjacent **?** to open Help and press Esc to close it.

1. Add one PNG, JPEG, or WebP image by file picker, drag-and-drop, or clipboard paste.
2. If you need real-world units, choose **Calibrate**, mark both ends of a known reference, enter its length and unit, then apply the scale. Calibration is optional; uncalibrated measurements use px / px².
3. Choose **Distance**, **Path**, **Angle**, **Circle**, **Area**, or **Count** and place points on the image.
4. Check the live preview and finish the measurement. Path, area, and count stay editable until you explicitly finish them.
5. Select a finalized measurement to rename it, move points, reposition the annotation label, or hide/show the annotation.
6. Use the joined `− / current % / +` zoom control. Clicking the current percentage returns to 100%; the icon to its right fits the image to the workspace.
7. Open **Save** to preview and export an annotated PNG, measurement CSV, or a project ZIP.
8. Open a saved project ZIP later to restore the source image, calibration, measurements, labels, display unit, and output settings.

### Measurement types

| Tool | Result |
| --- | --- |
| Distance | Straight-line distance between two points |
| Path | Sum of connected line segments |
| Angle | Angle from A → vertex B → C, from 0° to 180° |
| Circle | Diameter, radius, circumference, and circle area from two diameter endpoints |
| Area | Polygon area and perimeter from three or more vertices |
| Count | Numbered points grouped as one count measurement |

### Keyboard operation

| Shortcut / control | Action |
| --- | --- |
| `Ctrl` / `⌘` + `Z` | Undo |
| `Ctrl` / `⌘` + `Shift` + `Z` | Redo |
| `Delete` / `Backspace` | Delete the selected measurement where applicable |
| `Esc` | Cancel the current draft or close a dialog |
| Arrow keys | Nudge a selected measurement point by 1 source-image pixel |
| `Shift` + Arrow keys | Nudge by 10 source-image pixels |
| X / Y coordinate fields | Add draft points or edit finalized points without Canvas pointer input |

## GitHub Pages deployment

The repository includes a workflow that builds the standalone files, runs repository checks and tests, and deploys `dist/` to GitHub Pages.

1. Push the repository to GitHub as `htmlapps-image-measurement`.
2. Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`, or manually run **Deploy standalone app to GitHub Pages** from the Actions tab.
4. After a successful deployment, the app is available at `https://ttomohisa.github.io/htmlapps-image-measurement/`.

Each push to `main` runs the canonical Windows build, repository verification, and `node --test` before publishing.

## Development and build layout

```text
.
├─ src/index.template.html       # Editable app source
├─ app.config.json               # App metadata and v1.0.0 version
├─ dependencies.json             # Runtime dependencies (empty in v1.0.0)
├─ build-standalone.bat          # Windows build entry point
├─ build-standalone.ps1          # Standalone HTML builder
├─ scripts/check-repository.ps1  # Repository/build verification
├─ tests/                        # Geometry, state, export, sample, standalone tests
├─ assets/                       # favicon and release screenshots
└─ dist/
   ├─ index.html                 # Readable standalone app
   └─ index.self-extract.html    # Self-extracting distribution
```

The generated `dist/` files should not be edited directly. Change `src/index.template.html` or configuration files and rebuild.

## Privacy and runtime network protection

The generated app includes:

- a Content Security Policy containing `connect-src 'none'`;
- no runtime external script, stylesheet, font, analytics, telemetry, or API dependency;
- browser-local image decoding, geometry calculation, annotation rendering, CSV/PNG generation, and project ZIP generation;
- no automatic storage of imported images or measurement data outside the current browser session; only the UI language preference is stored automatically.

Opening the GitHub Pages version requires the initial page request. For use without a network connection, open the generated standalone HTML locally.

## Accuracy and limitations

- A one-line calibration applies one isotropic scale to the whole image. It does **not** correct perspective, different subject depths, or lens distortion.
- Keep the reference and the object being measured in the same plane and photograph them as square-on as practical.
- More displayed decimal places do not mean the photograph was captured or calibrated to that accuracy. This app is not a certified metrology instrument.
- The initial design limits are 30 MiB per source image, 25 megapixels after decoding, and 12,000 px per side. Actual capacity also depends on browser/device memory.
- The app accepts one source image per project. Save a project ZIP before replacing it if you want to continue later.
- Full-resolution annotated PNG export can fail on memory-constrained devices. Retry at 50% or 25% output resolution if needed.
- Perspective correction, lens correction, automatic contour detection, and 3D measurement are not included in v1.0.0.

## Browser support

Chrome and Edge desktop are the primary development targets. The app uses standard browser APIs also available in current Firefox and Safari, but file download behavior, available memory, and touch handling can vary by platform. `DecompressionStream` is required only for the optional self-extracting HTML; the readable `dist/index.html` does not depend on that wrapper.

## Dependencies

v1.0.0 has **no third-party runtime dependency** in `dependencies.json`. Geometry, ZIP store-format handling, SHA-256 fallback, Canvas drawing, and UI behavior are implemented in the app source using browser APIs and plain JavaScript.

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [SECURITY.md](SECURITY.md) for repository notices and security details.

## Contributing

Bug reports and feature proposals are welcome through GitHub Issues. See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidance.

## License

Copyright © 2026 ttomohisa

Licensed under the [MIT License](LICENSE).

## Version and licensing

In Help, open **About this app** for the version, UTC build time, full app license and source address. This works even in a saved HTML file with no connection. **Copy version info** copies only public build details. Input and filenames stay out of the clipboard.
