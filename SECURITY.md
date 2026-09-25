# Security and privacy

Image Measurement v0.6.0 is designed as a local-first Browser Kitty tool.

## Runtime trust boundary

- Selected PNG/JPEG/WebP files are decoded and measured in the browser.
- Image, calibration, and measurement geometry are not uploaded by the application.
- The default Content Security Policy keeps `connect-src 'none'`.
- No analytics, telemetry, runtime CDN, remote font, API request, or silent update check is included.
- Only the chosen UI language is stored automatically in local storage.
- v0.6.0 can explicitly export annotated PNG, CSV, and a project ZIP to the user-selected download location. These files are generated locally and are not uploaded by the application.
- Project ZIP import validates central-directory bounds, path names/traversal, CRC32, schema version, image metadata, SHA-256, geometry, calibration, output settings, and project complexity limits before replacing the current project.
- A project ZIP must be under 45 MiB; store-only extraction is bounded to 8 entries / 42 MiB, with at most 5,000 measurements and 100,000 aggregate measurement points.
- Stale asynchronous image decode and PNG/project-export results are discarded when a newer image generation becomes current.

## File handling

- One image is active at a time.
- The design limit is 30 MiB, 25 megapixels, and 12,000px on either side; device memory may impose lower practical limits.
- Unsupported/oversized/corrupt replacement inputs must not silently destroy the current project.
- Output filenames remove path/control/bidi-dangerous characters, avoid Windows device names, and are capped before download.
- Temporary export canvases and Blob URLs are released after use; replaced/stale ImageBitmap objects are closed when the browser exposes `close()`.

## Dependencies

No third-party runtime dependency was added for v0.6.0. Keep `dependencies.json`, its lock file, and the template's reviewed-update workflow intact for later milestones.

## Reporting a vulnerability

Please use the repository's GitHub security reporting/contact process rather than publishing sensitive exploit details in a public issue.
