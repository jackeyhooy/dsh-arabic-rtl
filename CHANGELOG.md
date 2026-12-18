# Changelog

## 0.3.1 - 2026-12-18

- Added compatibility with the recent non-alpha DeepSeek Harness releases:
  `0.2.2-rc.4`, `0.2.2-rc.5`, and `0.3.0-rc.1` through `0.3.0-rc.4`; alpha
  releases are excluded from `engines.dsh`.
- Fixed model/reasoning menu placement in RTL on `0.2.2-rc.4` and
  `0.2.2-rc.5`, which do not expose `data-model-menu`.
- Mirrored the docked session side card and aligned native menu labels in RTL.
- Rebuilt `client.js` and updated documentation and release metadata.

## 0.3.0 - 2026-12-18

- Added Arabic as a selectable interface language with translations for 88
  built-in client locale namespaces.
- Applied the right-to-left layout only while Arabic is the active language;
  selecting another language immediately restores the host layout.
- Fixed the placement of the model/reasoning selector, language settings menu,
  and other anchored popup menus in right-to-left mode.
- Added display metadata in Arabic, English, and Chinese, plus packaging,
  documentation, screenshots, and release metadata.
