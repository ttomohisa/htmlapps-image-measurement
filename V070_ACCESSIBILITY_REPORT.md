# Image Measurement v0.7.0 — UI / accessibility verification

Date: 2026-09-24

## Scope

v0.7.0 polishes first-use guidance, Japanese/English copy, keyboard operation, focus behavior, non-color-only state, responsive layouts, and accessibility semantics. It does not change the v0.6.0 image/security limits.

## Automated tests

- `node --test`: **29 / 29 PASS**.
- New v0.7.0 regressions:
  - create a Distance using X/Y coordinate inputs without Canvas clicks;
  - edit a finalized point numerically and restore it with Undo;
  - reject coordinates outside the normalized source-image bounds.
- Previous calibration, six measurement types, mobile pinch/touch edit, PNG/CSV/project ZIP, stale async, ZIP validation, filename, and standalone/self-extract tests remain passing.

## Managed Chromium checks

| Check | Result |
| --- | --- |
| Keyboard-oriented primary flow | PASS — after image selection: calibration 1000px = 100mm → coordinate Distance 426px → 42.6mm → annotated PNG save |
| Canvas pointer required after image selection | No for tested Distance flow; numeric coordinate entry was used |
| Keyboard measurement rename | PASS — selected measurement renamed to `幅` and result list updated after keyboard focus/change |
| PNG download | PASS — `sample-reference-measured.png` |
| Help dialog / Escape | PASS — Escape closes the dialog and focus returns to `helpButton` |
| Actionable accessibility names | PASS — accessibility tree found 0 unnamed button/textbox/combobox/checkbox nodes in tested loaded-image state |
| Japanese → English switch | PASS — document language changed to `en` |
| Runtime exceptions | 0 in tested desktop/mobile flows |
| External HTTP/HTTPS runtime requests | 0 in tested desktop/mobile flows |
| 1800px header/main alignment | PASS — both x=145px, width=1510px |
| 390px page overflow | PASS — scrollWidth 390 / innerWidth 390 |
| 360px page overflow | PASS — scrollWidth 360 / innerWidth 360 |
| 640×360 page overflow | PASS — scrollWidth 640 / innerWidth 640 |

## Dialog bounds

The Help dialog stayed within the viewport and remained scrollable:

- 390×844: x=18, y=14, width=354, height=816
- 360×800: x=18, y=14, width=324, height=772
- 640×360: x=18, y=14, width=604, height=332
- 1800×1200: width=640, height≈1139

## UI semantics added in v0.7.0

- `次にすること / Next step` guidance for empty/ready/measured states.
- Visible `選択中 / Selected` badge on the selected result.
- Polite global status region for mode changes, measurement completion, point updates, and coordinate errors.
- Canvas accessible name includes the current interaction hint.
- Numeric draft-point entry and finalized-point editing provide a non-Canvas input path.
- Help now documents keyboard and pointer/touch operation separately.

## Remaining release-machine/device checks

- Direct `file://` opening is blocked by policy in this managed Chromium environment; check the generated files by double-click on the Windows release machine.
- Run the canonical PowerShell builder and `scripts/check-repository.ps1` on Windows.
- Test real iPhone Safari with VoiceOver/virtual keyboard/downloads and Android Chrome with TalkBack/virtual keyboard/downloads.
