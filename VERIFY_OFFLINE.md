# Image Measurement v1.0.0 — Release and offline verification

Use this checklist after running the canonical Windows build.

## Build / repository

```powershell
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-powershell-syntax.ps1
.\build-standalone.bat
.\scripts\check-repository.ps1
node --test
```

- [ ] `dist/index.html` opens directly from `file://`.
- [ ] `dist/index.self-extract.html` opens directly and restores byte-identical app HTML.
- [ ] DevTools Network shows no unexpected external request after load, export, or project import.
- [ ] Header icon and browser favicon match `assets/favicon.svg`.
- [ ] Header and body content edges align at desktop width.

## Image / calibration / measurements

- [ ] Load PNG, JPEG, WebP by file picker, drop, and paste.
- [ ] Unsupported, >30MiB, >25MP, >12,000px-side, and corrupt inputs show actionable errors.
- [ ] Failed replacement keeps the previous image/project.
- [ ] Use a 1000px reference as 100mm; scale shows 0.1mm/px.
- [ ] Fit / 100% / + / − / wheel / pan / pinch do not change source-image measurement geometry.
- [ ] Change only result display unit from mm to cm; 42.6mm becomes 4.26cm without changing scale.
- [ ] Distance, Path, Angle, Circle, Area, Count create/finalize correctly; finalized edits and Undo/Redo still work.
- [ ] Self-intersecting polygon is rejected with an actionable message.

## PNG export regression

- [ ] Save page preview reflects annotation color, line width, text size, and calibration/ID/name/value visibility.
- [ ] Original-resolution PNG matches the oriented source dimensions; 50% and 25% modes use the requested explicit scale.
- [ ] Output PNG contains finalized visible annotations only; no edit handles, draft geometry, selection outline, or touch magnifier.
- [ ] Transparent PNG source follows the selected transparent/background behavior.
- [ ] A blocked/failed download or Canvas export shows failure feedback without destroying the project. Full-size PNG failure suggests retrying at 50% / 25%.

## CSV export regression

- [ ] File starts with UTF-8 BOM and uses the exact APP_SPEC header:
  `id,name,type,value,unit,secondary_json,points_json,calibration_reference_px,calibration_known_length,calibration_unit,scale_mm_per_px`
- [ ] Quotes, commas, and embedded newlines are CSV-escaped.
- [ ] Text beginning with `=`, `+`, `-`, or `@` (including leading whitespace) is protected from spreadsheet formula interpretation.
- [ ] Source-image points and calibration metadata remain machine-readable JSON/numeric data.

## Project ZIP save / reload regression

- [ ] Saving creates `<image-stem>-measurement-project.zip` with `project.json` and exactly one source image under `images/`.
- [ ] `project.json` uses `schemaVersion: 1` and records source SHA-256, dimensions, calibration, measurements, display/output settings, and timestamps.
- [ ] Open the project ZIP in a fresh app instance; calibration, measurement IDs/names/geometry/labels/visibility, display unit, and output settings match the saved project.
- [ ] Change a restored measurement and save another ZIP; the second ZIP is loadable and reflects the edit.
- [ ] Corrupt CRC, malformed central directory, missing file, extra unexpected file, path traversal, future schema, unsupported MIME, SHA-256 mismatch, duplicate/invalid measurement ID, out-of-range point, invalid calibration, >5,000 measurements, or >100,000 aggregate points is rejected **before** current work is replaced.
- [ ] Unsafe/empty/very long output base names are sanitized before download.
- [ ] With unsaved edits, replacing the image/project offers Save project and continue / Continue without saving / Cancel.

## Keyboard / accessibility / bilingual UI — v0.7.0 retained in v0.8.0

- [ ] Using keyboard controls after choosing an image, calibrate from numeric coordinates, create a Distance from X/Y coordinate input, rename the measurement, and save PNG without clicking the Canvas.
- [ ] Draft coordinate input rejects X/Y outside the normalized source-image bounds and announces the error.
- [ ] Select a finalized measurement, choose a point number, edit X/Y numerically, then Undo/Redo the change.
- [ ] Selected results show visible `選択中 / Selected` text and are not identified by color alone.
- [ ] Tab focus is visible on header, tool, form, result, and save controls; Enter/Space activate buttons; Escape cancels a draft/closes dialogs; Delete removes the selected measurement only where intended.
- [ ] Help dialog is fully reachable and internally scrollable at 360px portrait and 640×360 landscape; Escape returns focus to the Help button.
- [ ] Screen reader/accessibility tree exposes names for important buttons, textboxes, comboboxes, and checkboxes; mode/result changes are announced by the polite status region.
- [ ] Switch Japanese ↔ English and verify no untranslated keys, clipped actions, or horizontal page scroll.
- [ ] `prefers-reduced-motion: reduce` does not hide state changes or require animation to understand the result.

## Smartphone precision / responsive regression

- [ ] One-finger tap adds measurement points; finalized/draft/calibration handle drag shows magnifier and updates live.
- [ ] Two-finger pinch/pan in an active measurement mode changes the view without adding points.
- [ ] Mobile canvas actions expose Undo point / Finish measurement / Cancel.
- [ ] Bottom navigation exposes Image / Measure / Results / Save; Save page fits at 360–390px without horizontal page scroll.
- [ ] Short portrait and landscape layouts keep save actions/dialogs reachable above safe areas.
- [ ] **Android Chrome real device:** calibrate → measure → edit → export ZIP → reload ZIP.
- [ ] **iPhone Safari real device:** same flow including PNG/CSV/project downloads and project reload.

## Automated checks currently included

- Geometry/calibration/display-unit regression tests.
- Finalized edit, Undo/Redo, count-point deletion, touch pinch suppression, touch-handle editing, stale image decode invalidation, and previous-bitmap release tests.
- Filename sanitation (including Windows device names/bidi controls/length), CSV escaping/formula protection, SHA-256 fallback vector, ZIP roundtrip, CRC/path-traversal/central-directory rejection tests, and PNG export failure guidance.
- Standalone/template/icon/self-extract contract tests.

## v0.8.0 integration / release-preparation checks

- [ ] Open `assets/sample-reference.png`, calibrate `(150,665)` → `(1150,665)` as 100 mm, and confirm `(320,290)` → `(746,290)` is 42.6 mm.
- [ ] Run the remaining sample coordinates in `examples/sample-scenario.json` and compare with `docs/SAMPLE_SCENARIO.md`.
- [ ] Review `REQUIREMENTS_TRACEABILITY.md`; no v1 functional requirement should be marked unimplemented.
- [ ] Confirm `README.md` / `README.ja.md` state the same limits, accuracy caveats, privacy behavior, and browser targets as the app.
- [ ] Confirm `docs/BROWSER_KITTY_CONTENT.md` is only publication copy and has not changed the Browser Kitty site.
- [ ] On GitHub, run build and deploy workflows and confirm Pages uses the generated `dist/` without runtime network dependencies.

## v0.8.0 environment note

The managed Chromium available in the implementation container blocks direct `file://` navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`. The exact readable/self-extract HTML bytes were still executed in Chromium with zero external requests. Run the two direct `file://` checks above on the normal Windows release machine before public release. See `V080_RELEASE_PREP_REPORT.md`, `REQUIREMENTS_TRACEABILITY.md`, `V070_ACCESSIBILITY_REPORT.md`, and `V060_TEST_REPORT.md`.

## v0.8.1 UI layout patch

- Header Save action removed; Save remains available from the desktop inspector and mobile bottom navigation.
- Desktop inspector uses five mutually exclusive tabs and caps long content with internal scrolling.
- Duplicate body privacy callout removed; the local-processing badge remains.
- Add image hover color rechecked against the Browser Kitty palette.
- Canonical BAT / PowerShell build files are unchanged from v0.8.0.

## v0.9.0 Release Candidate UI / regression

- [x] Zoom is one joined `− / current % / +` control; the center percentage resets to 100%.
- [x] Fit is a separate SVG icon button immediately to the right of the joined zoom control.
- [x] Managed Chromium parity execution: 66% fit → 83% zoom-in → 100% reset → 66% fit.
- [x] Managed Chromium parity execution: 1000px = 100mm and 426px = 42.6mm.
- [x] Desktop header/body left and right edges remain aligned.
- [x] 390px viewport has no horizontal page overflow.
- [x] Tested readable-HTML execution made no external HTTP/HTTPS request and raised no page exception.
- [x] `node --test`: 33/33 PASS.
- [x] Canonical favicon remains byte-identical to the supplied icon.
- [x] BAT / PowerShell / `scripts/*.ps1` remain byte-identical to v0.8.1.
- [ ] Windows canonical build + `scripts/check-repository.ps1`.
- [ ] Normal release-machine direct `file://` for readable and self-extract HTML.
- [ ] GitHub Actions / Pages hosted run.
- [ ] Real-device Android Chrome / iPhone Safari and desktop Firefox / Safari.


## v1.0.0 formal release package

- [x] App/config/source visible version updated to `v1.0.0`.
- [x] English and Japanese README rewritten in the established Browser Kitty repository style.
- [x] Release screenshots refreshed from the v1.0.0 generated HTML.
- [x] `node --test`: 33/33 PASS in the packaging environment.
- [x] No runtime dependency added; `dependencies.json` remains empty.
- [x] `connect-src 'none'`, canonical favicon embedding, and self-extract roundtrip retained.
- [ ] Run canonical Windows `build-standalone.bat` + `scripts/check-repository.ps1` on the publication machine.
- [ ] Push repository, enable GitHub Pages, and confirm hosted workflow success.
- [ ] Complete direct `file://` and physical-device/browser smoke checks.
