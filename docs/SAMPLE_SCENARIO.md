# Image Measurement — sample scenario

This repository includes a synthetic sample image created specifically for Image Measurement. It does not use an external photograph or third-party asset.

- Image: `assets/sample-reference.png`
- Machine-readable scenario: `examples/sample-scenario.json`
- Image size: 1400 × 800 px

## Main scenario

1. Open `assets/sample-reference.png`.
2. Choose **Calibrate** and use `(150, 665)` → `(1150, 665)` as the reference line.
3. Enter **100 mm** and apply the scale. The expected scale is **0.1 mm/px**.
4. Create a Distance from `(320, 290)` → `(746, 290)`. The expected result is **42.6 mm**.
5. Create the remaining example measurements from `examples/sample-scenario.json`.
6. Open **Save** and check the annotated PNG preview, CSV, and project ZIP.
7. Reopen the project ZIP and confirm the geometry can still be edited.

## Expected measurements

| Type | Source-image points | Expected result |
| --- | --- | --- |
| Distance | `(320,290)` → `(746,290)` | `42.6 mm` |
| Path | `(250,560)` → `(350,560)` → `(350,660)` | `20 mm` |
| Angle | `(980,460)` → vertex `(980,350)` → `(1100,350)` | `90°` |
| Circle | diameter `(380,430)` → `(580,430)` | diameter `20 mm`, radius `10 mm`, circumference `20π mm`, area `100π mm²` |
| Area | 200 × 100 px rectangle | `200 mm²`, perimeter `60 mm` |
| Count | 5 marked points | `5` |

These values are deterministic test coordinates. They demonstrate the app's calculation workflow; they are not a claim about measurement accuracy for arbitrary photographs.
