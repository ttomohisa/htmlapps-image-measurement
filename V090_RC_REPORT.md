# Image Measurement v0.9.0 — Release Candidate report

Date: 2026-09-25

## Scope

v0.9.0 freezes the planned v1.0.0 feature set. This RC includes the v0.8.1 workspace cleanup plus the final zoom-control refinement requested before release-candidate testing:

- joined `− / current percentage / +` zoom control;
- clicking the percentage resets to 100%;
- Fit image is a separate SVG icon button immediately to the right;
- no feature expansion beyond the existing v1 APP_SPEC.

## Automated verification

- `node --test`: **33/33 PASS**.
- Geometry/calibration/sample-scenario tests retain the 1000px = 100mm → 426px = 42.6mm reference result.
- Finalized editing, Undo/Redo, count-point restore, touch pinch suppression, stale image decode protection, PNG failure recovery, filename/CSV/ZIP hardening, keyboard coordinate input, and source-coordinate editing remain covered.
- Standalone contract checks: v0.9.0 config, embedded canonical favicon ×2, no unresolved placeholders, no remote script/stylesheet import, `connect-src 'none'`.
- Self-extract regression restores byte-identical `dist/index.html`.

## Managed Chromium parity execution

The managed Chromium policy in this environment blocks navigation to `file://` and `data:`. The exact generated readable HTML bytes were therefore loaded into a Chromium page for UI/runtime checks.

Verified:

- app version: `v0.9.0`;
- initial Fit zoom: **66%** on the synthetic 1400×800 sample at 1800×1200 viewport;
- Zoom in: **83%**;
- middle percentage click: **100%**;
- Fit icon: back to **66%**;
- all three joined zoom segments touch without a visual gap; Fit icon is positioned immediately to their right;
- 1000px reference = 100mm and 426px distance = **42.6 mm**;
- result count increments after finalizing the measurement;
- desktop `.header-inner` and `.main` have matching x-position and width;
- 390px viewport has `scrollWidth == clientWidth` and reset-to-100% works;
- external HTTP/HTTPS requests: **0**;
- page exceptions: **0**.

Japanese, English, and 390×844 mobile screenshots were refreshed from the v0.9.0 generated HTML.

## Template / icon integrity

- User-supplied `Image_Measurement_light2.svg` SHA-256: `bec65655a15236987a99af15b8498aeff8d15872c12e5b9967cde7623e7351e2`.
- `assets/favicon.svg` has the same SHA-256.
- `build-standalone.bat`, `build-standalone.ps1`, and all canonical `scripts/*.ps1` files are byte-identical to the v0.8.1 source package.
- No runtime dependency was added.

## AC-01–AC-16 RC status

| AC | RC evidence | Status before v1.0.0 |
| --- | --- | --- |
| AC-01–04 | geometry + sample automated tests | Pass |
| AC-05–07 | edit / count Undo / recalibration automated tests | Pass |
| AC-08–10 | PNG / CSV / project ZIP automated and earlier browser roundtrip evidence | Pass |
| AC-11–12 | v0.6 EXIF/transparent/stale-operation regression evidence | Pass |
| AC-13 | automated pinch suppression + managed Chromium touch evidence from v0.4–v0.7 | Pass in managed environment; real-device gate remains |
| AC-14 | deletion / Undo / confirmation regression | Pass |
| AC-15 | Japanese/English, 360/390 responsive evidence; 390px rechecked in RC | Pass in managed environment; real-device gate remains |
| AC-16 | standalone/self-extract byte regression, CSP/network-zero parity execution | Partial: direct `file://` and hosted Pages remain release-machine gates |

## Remaining release-machine/device gates

These are not missing product features, but they must be completed before v1.0.0 public release:

1. Run the canonical Windows PowerShell build and `scripts/check-repository.ps1`.
2. Open both generated HTML files directly from `file://` on the normal release machine.
3. Run the real GitHub Actions / GitHub Pages workflows.
4. Complete Android Chrome and iPhone Safari real-device flows (calibrate → measure → edit → PNG/CSV/ZIP → ZIP reload).
5. Complete desktop Firefox and Safari smoke checks.

No v1 feature addition is planned after this RC; remaining changes should be release-blocking defect fixes only.
