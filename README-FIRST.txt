Image Measurement v1.0.0 - Browser Kitty

Start here:
  README.ja.md / README.md

Editable source:
  src/index.template.html

Build on Windows:
  .\build-standalone.bat
  .\scripts\check-repository.ps1
  node --test

v1.0.0 is the first formal release package. The v1 APP_SPEC requirements are
mapped in REQUIREMENTS_TRACEABILITY.md, the deterministic 100 mm -> 42.6 mm
sample scenario is included under assets/examples/docs, and the user-facing README
has been rewritten to match the established Browser Kitty repository style.

The released feature set includes calibration, six measurement tools, finalized
editing and Undo/Redo, mobile precision gestures, annotated PNG/CSV/project ZIP
export, project restore, large-image/input hardening, Japanese/English UI, keyboard
coordinate input, and accessibility support. Image and measurement processing stays
in the browser.
