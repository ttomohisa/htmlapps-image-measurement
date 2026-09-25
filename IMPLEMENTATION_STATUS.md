# Image Measurement — implementation status

Date: 2026-09-25  
Current milestone: **v1.0.0 — formal release package**  
Target specification: [`APP_SPEC.md`](APP_SPEC.md)  
Development history: [`ROADMAP.md`](ROADMAP.md)

## v1.0.0 status

| Area | Status / details |
| --- | --- |
| Product scope | The frozen v0.9.0 feature set is promoted unchanged: calibration, six measurements, finalized editing/Undo, mobile precision, annotated PNG/CSV/project ZIP, project restore/security hardening, Japanese/English UI, keyboard coordinate input, and accessibility behavior. |
| Requirement coverage | [`REQUIREMENTS_TRACEABILITY.md`](REQUIREMENTS_TRACEABILITY.md) maps all **65** IN/CAL/MEA/EDT/UI/NFR/AC IDs from `APP_SPEC.md`. No v1 functional requirement is marked unimplemented. |
| Deterministic sample | `assets/sample-reference.png` + `examples/sample-scenario.json` exercise 100 mm / 1000 px calibration, 42.6 mm distance, and all six measurement types. |
| README | English/Japanese README were rewritten for v1.0.0 using the established Browser Kitty repository structure from `html-pdf-organizer`. |
| Distribution | `dist/index.html` and `dist/index.self-extract.html` are generated from source; `dependencies.json` remains empty and runtime CSP retains `connect-src 'none'`. |
| Template alignment | `build-standalone.bat`, `build-standalone.ps1`, and `scripts/*.ps1` remain unchanged from the supplied template-aligned RC. |
| Release record | [`V100_RELEASE_REPORT.md`](V100_RELEASE_REPORT.md) records the v1.0.0 package verification and environment-specific publication checks. |

## Verification in this environment

- `node --test`: **33/33 passed**.
- Sample regression reproduces **42.6 mm distance, 20 mm path, 90°, 20 mm circle diameter, 200 mm² area, and count 5**.
- `dependencies.json` is empty; no runtime third-party package is introduced.
- Standalone contract confirms canonical favicon embedding, no unresolved placeholder, no remote script/stylesheet import, and `connect-src 'none'`.
- Self-extract regression restores byte-identical readable HTML in automated verification.
- Managed Chromium regression verifies the v1.0.0 UI and no external HTTP/HTTPS request in the tested app flow.

## Publication-environment checks

These are operational checks rather than missing v1 functionality:

1. Run the canonical Windows PowerShell build and `scripts/check-repository.ps1`.
2. Open `dist/index.html` and `dist/index.self-extract.html` directly from `file://` on the normal release machine.
3. Push the repository, enable GitHub Pages, and confirm the hosted GitHub Actions/Pages run.
4. Complete real-device Android Chrome and iPhone Safari smoke tests, plus desktop Firefox/Safari where available.

Perspective correction, lens correction, automatic contour detection, and 3D measurement remain intentionally outside v1.0.0 scope.
