# Changelog

## 0.3.5 - 2026-12-29

- Added compatibility with DeepSeek Harness `0.4.0-rc.1` by extending
  `engines.dsh` to accept the 0.4 release candidates. The client locale API
  and the DOM hooks used by the plugin are still present in 0.4.

## 0.3.4 - 2026-12-25

- Applied automatic text direction to conversation titles, sidebar session
  titles, workspace titles, search results, and collapsed reasoning summaries,
  so Chinese, English, and French titles and thought summaries show correct
  punctuation and ellipsis placement inside the RTL interface.
- Kept title and reasoning-summary alignment on the RTL layout's start edge
  while letting the text content use its own LTR direction.

## 0.3.3 - 2026-12-25

- Made conversation content and the composer choose their direction from
  their own text (`dir="auto"`): Arabic paragraphs stay RTL while French and
  English paragraphs, user bubbles, lists, tables, and typed drafts stay LTR
  with correct punctuation, even while the surrounding UI is RTL.
- Restored the original `dir` attributes when Arabic is no longer active.

## 0.3.2 - 2026-12-23

- Added a compatibility bridge for DOM-based third-party localization:
  while Arabic is active, the `document.documentElement.lang` property reports
  `fr` so `dsh-skill-harbor` (which has no Arabic dictionary and reads that
  property) falls back to French. The real `lang` attribute remains `ar`, and
  selecting French or any other host language is unchanged.
- Added a notice inside the Skill Harbor panel explaining that Skill Harbor
  does not support Arabic and is displayed in French; the notice is removed
  when Arabic is no longer active.
- Updated contributor attribution from `yangcheng20106` to `llysc-ysykr`.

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
