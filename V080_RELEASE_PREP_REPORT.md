# Image Measurement v0.8.0 — integration / release-preparation report

Date: 2026-09-24

## Scope

v0.8.0 is the integration/documentation milestone. It does not intentionally change measurement mathematics, export formats, or the editing interaction model introduced in v0.1.0–v0.7.0.

## Specification traceability

`REQUIREMENTS_TRACEABILITY.md` maps all **65** requirement IDs in `APP_SPEC.md`:

- IN: 8
- CAL: 9
- MEA: 6
- EDT: 8
- UI: 8
- NFR: 10
- AC: 16

No v1 functional requirement is marked unimplemented. Entries that remain open are release-environment verification gates: direct `file://`, canonical Windows PowerShell build/repository check, GitHub Actions/Pages execution, and target real-device/browser checks.

## Sample scenario

A synthetic repository-owned sample was added:

- `assets/sample-reference.png`
- `examples/sample-scenario.json`
- `docs/SAMPLE_SCENARIO.md`

The deterministic scenario uses a 1000 px reference calibrated to 100 mm, then verifies:

- distance: 426 px → **42.6 mm**
- path: **20 mm**
- angle: **90°**
- circle diameter: **20 mm**
- polygon area: **200 mm²**
- count: **5**

The sample is generated for this repository and does not depend on an external photograph or third-party image license.

## Automated tests

`node --test`: **31/31 PASS**.

The two v0.8-specific tests verify the sample scenario values and the sample PNG dimensions/header. Existing geometry, editing, touch, export, ZIP/security, accessibility-support, template, favicon, and self-extract regression tests remain active.

## Template alignment

Compared with the supplied `htmlapps-template(2).zip`:

- `build-standalone.bat`: byte-identical
- `build-standalone.ps1`: byte-identical
- every `scripts/*.ps1`: byte-identical
- `.github/workflows/dependency-updates.yml`: byte-identical
- build/deploy workflows differ only by the intentional Image Measurement `node --test` application-test step

No template build script was replaced or simplified in the repository.

## Standalone / privacy checks

- `dependencies.json` remains empty.
- `dist/index.html` has no unresolved build placeholders.
- canonical SVG favicon is embedded twice in the standalone output.
- `assets/favicon.svg` SHA-256 matches the user-supplied Image Measurement SVG.
- CSP retains `connect-src 'none'`.
- self-extract payload restores byte-identical `dist/index.html` in the automated test.
- v0.6/v0.7 managed-Chromium network checks remain applicable because v0.8 does not change runtime networking or measurement/export logic.

## README / publication preparation

Updated or added:

- `README.md`
- `README.ja.md`
- `README-FIRST.txt`
- `CHANGELOG.md`
- `ROADMAP.md`
- `IMPLEMENTATION_STATUS.md`
- `VERIFY_OFFLINE.md`
- `REQUIREMENTS_TRACEABILITY.md`
- `docs/BROWSER_KITTY_CONTENT.md`
- `docs/SAMPLE_SCENARIO.md`
- PC Japanese / PC English / mobile screenshots

`docs/BROWSER_KITTY_CONTENT.md` is only prepared copy. The Browser Kitty private site repository/top-page copy is not modified by this package.

## Remaining v0.9.0 Release Candidate gates

1. Run `build-standalone.bat` and `scripts/check-repository.ps1` on the normal Windows release machine.
2. Directly open normal and self-extract HTML using `file://` with the network disconnected.
3. Push to GitHub and verify the real build/deploy workflows and Pages path.
4. Run Android Chrome and iPhone Safari end-to-end measurement/export/project-restore checks.
5. Run desktop Firefox and Safari compatibility checks.
6. Execute the complete AC-01–AC-16 matrix and record any browser-specific limitation before v1.0.0.

These are verification gates, not known missing v1 product features.
