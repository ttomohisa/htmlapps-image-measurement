# Image Measurement v0.6.0 — performance & security test report

Date: 2026-09-24

This report records Gate 0.6 checks. Timings are **indicative only** from headless Chromium in the current container and are not performance promises for user devices.

## Image / output matrix

| Case | Fixture | Result | Indicative result |
| --- | --- | --- | --- |
| EXIF rotation | JPEG 1200×800, Orientation=6 | PASS | normalized to 800×1200; ~0.15 s load |
| Transparency | RGBA PNG 1600×1000 | PASS | PNG export retained alpha=0 at transparent pixel; ~0.12 s load |
| 12 MP | JPEG 4000×3000 | PASS | loaded; ~0.22 s |
| 24 MP | JPEG 6000×4000 | PASS | loaded; ~0.33 s |
| 24 MP PNG output | 6000×4000 source | PASS | output 6000×4000; ~0.36 s in this environment |
| Extreme aspect ratio | JPEG 12000×100 | PASS | loaded; ~0.12 s |
| Pixel-limit exceed | JPEG 5001×5000 | PASS (reject) | rejected; current image retained |
| Side-limit exceed | JPEG 12001×100 | PASS (reject) | rejected; current image retained |
| File-size exceed | declared JPEG >31 MiB | PASS (reject) | rejected before decode; current image retained |
| Long filename | >200-character source filename | PASS | UI did not overflow; output base normalized to 120 chars |

## Project ZIP / invalid-input matrix

| Case | Result | Expected recovery |
| --- | --- | --- |
| valid ZIP roundtrip | PASS | source image, calibration, measurements, annotations/output settings restored |
| future `schemaVersion` | PASS (reject) | current project retained; compatibility message shown |
| out-of-range measurement coordinate | PASS (reject) | current project retained; schema error shown |
| source SHA-256 mismatch | PASS (reject) | current project retained; integrity message shown |
| corrupted stored byte / CRC mismatch | PASS (reject) | current project retained |
| `../` ZIP path | PASS (reject) | rejected by ZIP parser |
| malformed central-directory size | PASS (reject) | rejected before entry extraction |
| measurement/point complexity bounds | implemented | >5,000 measurements or >100,000 aggregate points rejected |

## Async / resource behavior

- A slower first image decode cannot replace a newer second image.
- A stale decoded bitmap is closed when supported.
- Replacing an already loaded image closes the previous bitmap when supported.
- If PNG encoding finishes after another image becomes current, the outdated PNG is **not downloaded**.
- Project ZIP saving snapshots source/image/measurement settings before async source hashing and checks the image generation again before download.
- Temporary PNG export canvases are released after success/failure; generated Blob URLs are revoked.

## Network / standalone checks

- CSP contains `connect-src 'none'`.
- Static standalone scan found no external script/stylesheet/module URLs.
- Readable standalone execution produced zero HTTP/HTTPS requests.
- Self-extract execution produced zero external requests and completed measurement, PNG, CSV, ZIP save, and ZIP restore.
- Self-extract decompressed payload is byte-identical to `dist/index.html`.
- Direct `file://` navigation could not be exercised here because managed Chromium returns `ERR_BLOCKED_BY_ADMINISTRATOR`; test it on the Windows release machine.

## Automated tests

`node --test tests/*.test.mjs`: **26/26 PASS**.

## Release-machine checks still required

- `build-standalone.bat`
- `scripts/check-repository.ps1`
- readable `dist/index.html` opened directly via `file://`
- `dist/index.self-extract.html` opened directly via `file://`
- iPhone Safari and Android Chrome with a representative 12–24 MP camera photo
