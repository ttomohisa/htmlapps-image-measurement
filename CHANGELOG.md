# Changelog

All notable changes are documented here. Version numbers follow Semantic Versioning.

## Unreleased

- Place the version and app license in the desktop footer. Make version details, source and the license available offline in Help on phones and desktops.
- Add a version-only copy action with a manual fallback when clipboard access is denied.

## [1.0.0] - 2026-09-25

### Released

- Promoted the frozen v0.9.0 feature set to the first formal **v1.0.0** release.
- Rewrote `README.md` and `README.ja.md` to follow the established `html-pdf-organizer` repository structure: badges, demo, screenshot, features, quick start, usage, Pages deployment, build layout, privacy, limitations, browser support, contributing, and license.
- Synchronized app metadata, visible version badge, release documentation, and standalone tests to v1.0.0.
- Refreshed Japanese, English, and mobile screenshots from the v1.0.0 generated HTML.
- Added `V100_RELEASE_REPORT.md` as the formal release-package verification record.
- Reduced the calibration/measurement separator in the left tool rail to a thin divider so it no longer resembles an empty control.

### Verification

- Automated Node tests: **33/33 PASS**.
- Deterministic sample remains **1000 px = 100 mm → 426 px = 42.6 mm**, with all six measurement types covered by tests.
- Standalone HTML retains `connect-src 'none'`, the canonical embedded favicon, no runtime dependency, no unresolved build placeholder, and byte-identical self-extract restoration in the automated verification path.
- Canonical BAT / PowerShell build files and `scripts/*.ps1` remain unchanged from the Release Candidate.
- Managed Chromium regression confirms the v1.0.0 UI, joined zoom control, desktop/mobile layout, and zero external HTTP/HTTPS requests in the tested flow.

### Deployment note

- The release package is ready for repository publication. The GitHub repository/Pages deployment, Windows canonical PowerShell build, direct `file://` checks, and physical-device/browser matrix remain environment-specific publication checks and are documented in `VERIFY_OFFLINE.md` and `V100_RELEASE_REPORT.md`.

## [0.9.0] - 2026-09-25

### Changed

- Entered **Release Candidate**: the v1.0.0 feature set is frozen and remaining changes should be defect fixes only.
- Reworked canvas zoom into a joined **− / current percentage / +** control. The middle percentage is clickable and resets to **100%**.
- Moved **Fit image** to a separate SVG icon button immediately to the right of the joined zoom control.
- Refreshed Japanese, English, and mobile screenshots for the Release Candidate UI.
- README, implementation status, offline checklist, and roadmap synchronized to v0.9.0.

### Verification

- Automated tests: **33/33 PASS**.
- Managed Chromium parity execution verified joined zoom geometry, 66% → 83% → 100% reset → Fit, 1000px=100mm calibration, 426px=42.6mm distance, desktop header/body alignment, and 390px layout with no horizontal overflow.
- Browser execution produced zero external HTTP/HTTPS requests and zero page exceptions in the tested readable-HTML flow.
- `assets/favicon.svg` remains SHA-256 identical to the user-supplied canonical icon.
- Canonical BAT / PowerShell build files and every `scripts/*.ps1` file remain byte-identical to v0.8.1.
- Self-extract archive regression restores byte-identical standalone HTML in automated tests.

### Release-environment gates still required before v1.0.0

- Canonical Windows PowerShell build and `scripts/check-repository.ps1`.
- Direct `file://` opening of readable and self-extract HTML on a normal release machine (managed Chromium here blocks `file://`).
- Hosted GitHub Actions / GitHub Pages run.
- Real-device Android Chrome and iPhone Safari, plus desktop Firefox/Safari.

## [0.8.1] - 2026-09-25

### Changed

- Removed the header Save button; Save is now part of the workspace panel navigation.
- Reworked the desktop right panel into five tabs (Image / Calibrate / Measure / Results / Save) so the inspector no longer grows far below the canvas. Long Save content scrolls inside the panel.
- Removed the duplicated fully-local explanatory callout from the body while keeping the fully-local badge and privacy details in Help.
- Changed the Add image hover state to a lighter Browser Kitty green instead of the previous dark hover color.
- Kept the canonical Browser Kitty batch / PowerShell build scripts unchanged.

### Verification

- Automated tests: **32/32 PASS** after the UI layout patch.
- Desktop panel navigation, mobile bottom navigation, header/body width alignment, and no external runtime requests rechecked in Chromium.

## [0.8.0] - 2026-09-24

### Added

- `REQUIREMENTS_TRACEABILITY.md`, mapping all 65 v1 IN/CAL/MEA/EDT/UI/NFR/AC requirements to current implementation and verification evidence.
- Repository-created synthetic `assets/sample-reference.png` and machine-readable `examples/sample-scenario.json`, covering the 100 mm → 42.6 mm main case plus all six measurement types.
- `docs/SAMPLE_SCENARIO.md` with deterministic sample coordinates and expected values.
- `docs/BROWSER_KITTY_CONTENT.md` with Japanese/English tool-listing copy and HOW TO drafts, without modifying the Browser Kitty site.
- `V080_RELEASE_PREP_REPORT.md` for template/workflow/repository/release-preparation checks.
- Automated sample-scenario regression tests.

### Changed

- App/repository version advanced to v0.8.0 without changing the v1 measurement/edit/export behavior.
- README Japanese/English, offline verification, implementation status, roadmap status, screenshots/release-prep references, and repository entry guidance synchronized for the integration milestone.
- Current app tests are labeled v0.8.0 while retaining all earlier regression coverage.

### Verification

- Automated tests: **31/31 PASS** after the v0.8.0 integration changes.
- Latest `htmlapps-template(2).zip` comparison: canonical BAT/PowerShell/scripts remain byte-identical; app workflows differ only by the intentional `node --test` application-test step.
- Standalone HTML remains self-contained with the canonical favicon embedded twice, `connect-src 'none'`, no runtime dependency, and byte-identical self-extract restoration.
- Synthetic sample scenario is executable as test data and produces 42.6 mm, 20 mm path, 90°, 20 mm circle diameter, 200 mm² area, and count 5 as documented.

### Still planned

- v0.9.0 Release Candidate: canonical Windows PowerShell build/repository check, direct `file://`, GitHub Actions/Pages run, Android Chrome/iPhone Safari, desktop Firefox/Safari, and AC-01–AC-16 end-to-end matrix.

## [0.7.0] - 2026-09-24

### Added

- Visible **Next step** guidance for empty, ready-to-measure, and measured states.
- Keyboard coordinate entry for in-progress measurements, so measurement points can be added without using the Canvas pointer surface.
- Numeric point editing for finalized measurements, including keyboard point selection and X/Y updates with normal Undo/Redo history.
- Visible `選択中 / Selected` state in result cards in addition to the existing shape/border treatment.
- A global polite `aria-live` status region for mode changes, measurement completion, coordinate errors, and point updates.
- Keyboard help covering Tab, Enter, Escape, Delete, Undo/Redo, arrow-key nudging, and coordinate entry.
- `V070_ACCESSIBILITY_REPORT.md` with keyboard, responsive, dialog, accessibility-tree, bilingual, and local-network verification.

### Changed

- Canvas accessible name now includes the current interaction hint.
- Measurement/result focus handling returns to the next useful control after coordinate entry and preserves visible focus treatment.
- Help copy now separates keyboard operation from pointer/touch gestures and clarifies that only language preference is automatically stored.
- Japanese/English copy, long-text layouts, and 360px/landscape responsive states were rechecked for the current UI.

### Verification

- Automated tests: **29/29 PASS**.
- Managed Chromium completed image → calibration → keyboard-coordinate distance → 42.6 mm → PNG save without Canvas pointer input after image selection.
- Accessibility tree contained no unnamed actionable button/textbox/combobox/checkbox nodes in the tested state.
- Help dialog fits 390×844, 360×800, 640×360, and 1800×1200 viewports and Escape returns focus to the Help button.
- 390px, 360px, and 640×360 layouts had no horizontal page overflow; Japanese/English screenshots were refreshed.
- Browser execution produced zero external HTTP/HTTPS requests and no runtime exceptions in the tested flows.

### Still planned

- v0.8.0: specification traceability, final documentation, sample scenario, and release-preparation integration.
- Direct `file://`, canonical Windows PowerShell build/repository checks, iPhone Safari, and Android Chrome remain release-machine/device gates.

## [0.6.0] - 2026-09-24

### Added

- Large-image and abnormal-input regression coverage for 12 MP / 24 MP, EXIF orientation, transparent PNG, extreme aspect ratios, long filenames, and input limits.
- Generation checks that discard stale asynchronous image decodes and stale PNG/project-save results after another image becomes current.
- PNG export recovery guidance that suggests 50% / 25% output when full-size Canvas encoding fails.
- Project ZIP hardening for central-directory bounds, path traversal, entry names/counts, expanded bytes, measurement count, and aggregate point count.
- Filename hardening for control/bidi characters, Windows device names, trailing dots/spaces, and 120-character output-name bounds.
- `V060_TEST_REPORT.md` with performance/security test matrix and release-machine follow-ups.

### Changed

- Replaced/stale ImageBitmap instances are explicitly released where supported, and temporary export canvases are released after encoding.
- Pre-decode image rejection now explicitly states when the previous image remains open.
- Help, README, verification notes, and implementation status updated for v0.6.0.

### Verification

- Automated tests: 26/26 PASS.
- Chromium loaded 12 MP and 24 MP images and exported a 6000×4000 annotated PNG in the current environment.
- EXIF Orientation=6 normalized to 800×1200 and survived project ZIP roundtrip without coordinate drift.
- Transparent PNG export retained transparency.
- Future-schema, coordinate-corrupt, hash-mismatch, CRC/path-traversal ZIP variants were rejected while current work was retained.
- Readable and self-extract standalone execution produced zero external runtime requests.

### Still planned

- v0.7.0: UI/UX, bilingual copy, accessibility, and release-facing polish.
- Direct `file://`, Windows PowerShell repository checks, iPhone Safari, and Android Chrome remain release-machine/device gates.

## [0.5.0] - 2026-09-24

### Added

- Save workspace with editable output filename and an annotated-PNG preview.
- Annotated PNG export with selectable resolution, annotation color, line width, text size, and calibration/ID/name/value visibility.
- UTF-8 BOM CSV export using the APP_SPEC fixed header, source-coordinate JSON, quoting/newline escaping, and spreadsheet formula-injection protection.
- Dependency-free project ZIP export containing `project.json` and the original source image.
- Project ZIP reload with store-ZIP structure/CRC validation, schema checking, SHA-256 source verification, geometry/calibration validation, and state restoration.
- Unsaved-change flow before image/project replacement with save-and-continue, continue-without-saving, and cancel choices.
- Save mobile tab and project-open actions in the workspace/header.
- Pure-JavaScript SHA-256 fallback for local standalone contexts where WebCrypto is unavailable.
- Export/ZIP regression tests covering filename safety, CSV escaping, ZIP roundtrip, and CRC rejection.

### Changed

- Mobile bottom navigation now follows Image / Measure / Results / Save; calibration remains available from the measurement tools.
- Help, README, verification notes, screenshots, and implementation status updated for v0.5.0.

### Verification

- Automated tests pass for measurement/editing/mobile/export paths.
- Chromium roundtrip verified: save PNG/CSV/project ZIP → open ZIP in a fresh app instance → restore calibration and measurement → change display unit → save again.
- External runtime requests remained at zero during the roundtrip check.

### Still planned

- v0.6.0: large-image limits, abnormal-input hardening, output-failure recovery, and broader security/performance checks.
- Real-device iPhone Safari and Android Chrome checks before release.

## [0.4.0] - 2026-09-24

### Added

- Touch magnifier with a crosshair while dragging finalized, calibration, or draft handles on phones.
- Two-finger pan / pinch-zoom using active Pointer Events, with the gesture midpoint used as the zoom anchor.
- Multi-touch suppression so pinch gestures do not add measurement points when a measurement tool is active.
- Larger touch hit targets for handles/shapes and mobile-only draft actions directly below the canvas.
- Short-screen and orientation-resize handling for the mobile workspace.
- Automated touch regressions for AC-13-style pinch suppression and finalized handle editing.

### Changed

- One-finger touch in measurement modes now adds points by tap; dragging empty canvas in a measurement mode no longer creates a line accidentally.
- If a second finger arrives during a one-finger handle edit, the in-progress edit is restored before the two-finger gesture begins.
- README, help, screenshots, verification notes, and implementation status updated for v0.4.0.

### Still planned

- v0.5.0: annotated PNG, CSV, project ZIP, project reload, and the Save workflow.
- Real-device iPhone Safari and Android Chrome Gate 0.4 checks before release.

## [0.3.0] - 2026-09-24

### Added

- Finalized measurement selection synchronized between canvas shapes and the result list.
- Direct dragging for finalized endpoints/vertices/count points and annotation labels.
- Measurement renaming and per-measurement annotation visibility.
- Maximum-50 Undo/Redo history covering finalized geometry, labels, names, calibration changes, creation/deletion, and clear-all.
- Individual count-point deletion with Undo, delete-measurement Undo toast, clear-all confirmation, keyboard shortcuts, and point nudging.
- PC three-column layout with a dedicated left measurement tool rail.
- Result display unit can be switched among µm/mm/cm/m/in independently from the calibration reference unit; area follows the squared display unit.

### Changed

- `Pan` is now `Select / Pan`: dragging empty canvas pans, while finalized shapes can be selected and edited.
- Results now expose type/value/point count plus a selected-measurement editor.
- Help, README, verification notes, screenshots, and implementation status updated for v0.3.0.

### Still planned

- v0.4.0: smartphone precision workflow, magnifier, pinch/pan gesture handling.
- v0.5.0: annotated PNG, CSV, project ZIP, and project reload.

## [0.2.0] - 2026-09-24

### Added

- Six manual measurement tools: distance, polyline/path length, angle, circle from diameter endpoints, polygon area/perimeter, and count groups.
- Shared draft workflow with live preview, explicit finish, undo-last-point, cancel, and invalid-geometry feedback.
- Stable measurement IDs and an in-memory results list that recalculates from source-image geometry when calibration changes.
- Geometry tests for right angles, 3-4-5 style path calculations, circles, rectangles, counts, calibration scaling, and self-intersecting polygon rejection.

### Changed

- Header and main content now use the same desktop width and horizontal edges.
- Header subcopy now describes image calibration/measurement instead of duplicating the local-processing/install message; the existing local-processing badge remains.
- Canonical favicon/header brand icon replaced with the supplied Image Measurement SVG.
- Product copy, help, README, verification notes, and implementation status updated for v0.2.0.

### Still planned

- v0.3.0: edit finalized geometry/names, selection linkage, Undo/Redo, delete/restore.
- v0.4.0: smartphone precision workflow, magnifier, pinch/pan gesture handling.
- v0.5.0: annotated PNG, CSV, project ZIP, and project reload.

## [0.1.0] - 2026-09-24

### Added

- Initial local image import, Canvas viewport, EXIF-aware image display, Fit/zoom/pan, known-length calibration, and temporary distance probe.
- Japanese/English UI and Browser Kitty template integration.
