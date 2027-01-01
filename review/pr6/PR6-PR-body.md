## Independent review follow-up — two required visual corrections (head `88ca0e0b6dfa5ffd0cf394d87664e471788e8eda`)

**Draft; no merge.** The independent reviewer returned CHANGES REQUIRED for two visual issues only; all other reviewed criteria passed. The only new commit changes two declarations in `static/css/app.css`:
- Mobile LTR long-context uses `align-items: start` so the title starts alongside the first intro line rather than floating in the vertical centre. Retains the original two-column grid, text, and gold rule.
- At ≤759 CSS px the topbar now uses `padding-block-start: 0; padding-block-end: var(--s-3)` (12px, formerly 2px). This adds 10px of bottom breathing room. The previously reported 117px band height pertains to the prior head; the new spacing intentionally increases mobile band height.
- CSS only; no template, string, font, test, dependency, route, audit rule, worker, curriculum, or data changes.

**CSS byte-count correction:** `wc -c` on byte-exact downloads of the original private PR CSS and public review CSS returned **21,271 bytes each**; both were identical Git blob `d85ba855a97c9d91b8daeb1ca438e8ec37dfd65f`. The reviewer's 21,086-byte count is not reproducible from those stored bytes. The revised CSS is **21,287 bytes** (verified by `wc -c`, blob `176f19e67cd83e0c20c4975512c7d81cf6b41417`), under the 22KB budget.

**Re-run on exact new head:** [ci #53103590976](https://github.com/zacharieblb/nakraw/actions/runs/53103590976) and [preview #53103590973](https://github.com/zacharieblb/nakraw/actions/runs/53103590973) both SUCCESS. CI jobs style, tests, preview-audit and preview build/publish-audit passed. Actual logs: 99 tests (96 baseline + 3 existing font-exception regression/security tests), 15/15 public audit, and full `make check-all`/pre-PR gate passed on the branch. Actual public deployment step skipped. Local full suite could not run because local Django/PostgreSQL are unavailable; these are actual remote Actions results, not inferred local results.

**Non-blocking reviewer notes (recorded, not changed in this two-fix revision):**
- The `--brand-700` plates behind `.brand`, `.band-intro h1`, and `.band-intro p` intentionally provide a solid 6.58:1 white-on-brand text contrast surface independent of the ornamental background; retained for accessibility despite not being in the mockup.
- English `html[lang="en"] .lesson-gate p` min-block-size is tied to the current two lines of copy and could become fragile with future text; prefer reserve space on the container in a separately scoped follow-up.
- Prefer fit-content sizing over `display: table` on `.practice-card h2` in a later scoped follow-up.
- `overflow-wrap: anywhere` on body can break Arabic words; prefer `break-word` after verifying RTL and reflow in a later scoped follow-up.

**New screenshots (all 390×844, original PNGs):** [French programme](https://github.com/zacharieblb/nakraw-preview/blob/main/review/pr6/after/programme-fr-390x844.png), [Arabic programme](https://github.com/zacharieblb/nakraw-preview/blob/main/review/pr6/after/programme-ar-390x844.png), [Arabic gate](https://github.com/zacharieblb/nakraw-preview/blob/main/review/pr6/after/gate-ar-390x844.png). Generated using Chromium 159.0.8154.112 in [private capture workflow #53105218472](https://github.com/zacharieblb/nakraw/actions/runs/53105218472) from the exact audited preview artifact of this PR head; the temporary capture workflow is on a separate private branch, not this PR. Before/after measured the French title-to-intro top difference 8.55 → 0 CSS px; the subtitle bottom gap increased 2 → 12 px on all three pages. Band height including preview strip: 126.38px French, 126.88px Arabic programme/gate (the requested additional padding supersedes the prior 118px target for these pages). Zero horizontal overflow; fonts loaded; gate has zero forms and zero lesson/exercise blocks. The four other images in the public evidence pack remain the historical previous-head captures, not newly shot.

---

## Historical evidence — Revision 2 before this two-line review follow-up

The remaining original report is preserved for the previous head `24bdb451`; its metrics, screenshots and run links refer to that head. The current head, byte count and checks are above.

## Revision 2 — appearance-only candidate, with owner-authorized font exception

**Draft; independent Builder review required.** Base `9b410e677ddc47f1e228ba4938070da515253aa9` (P1); head `24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f`. PR #5 remains separate. Applied the approved playful Nakraw direction: accessible dark-green ornamental brand band, gold rule, segmented language control, level cards and honest counts, unit icon tiles, secondary CTA, native progress, notes/exercises and original reader navigation. No route, curriculum, data, user-facing wording, gettext key, P1 logic, JavaScript, service worker, preview builder or existing test file changed. Theme colour only in manifest/meta.

## Owner-approved font exception, resolved

The original gate rejected legitimate WOFF2 (14/15 isolated negative test). The owner's ruling permits precisely four files under `static/fonts/`. The **only** audit change is a relative-path + exact SHA-256 exception in the public-asset-type check. The global extension allowlist and all other rules stay unchanged. Unknown WOFF2 paths and changed bytes at a permitted path still fail. Three **new** regression tests cover the exact approved assets/budget, an unapproved path and a modified approved file; all existing tests remain unchanged. No blanket suffix allowance, no gate bypass and no import of the preview static directory.

| Exact file | Bytes | SHA-256 |
|---|---:|---|
| ibm-plex-sans-arabic-400.woff2 | 36,648 | `0c203c13df6383796b7875b6d380cb8ca2ed4948b9fc8cfc1098737aa7d1b63d` |
| ibm-plex-sans-arabic-600.woff2 | 39,092 | `2a2aefd632cf8d5533369541e4ab154782d3df44e7eefed1a79ec5c4b609343a` |
| ibm-plex-sans-400.woff2 | 18,000 | `fcecb97c12786d7a9387a81e74e4179790fd84425c9c75be1aec3aed645bf6e2` |
| ibm-plex-sans-600.woff2 | 19,124 | `bf4eae9216be01f9a411ac93c5008eb38a3abdbb12fdb50ef974a4599e90220a` |
| **Total** | **112,864** | **under 120,000 bytes** |

Source: original, already language-subset WOFF2 assets from `@fontsource/ibm-plex-sans-arabic@4.5.10` and `@fontsource/ibm-plex-sans@4.5.10`, not the larger newer builds. FontTools 4.61.1 inspected cmap coverage, weights and metrics; no further local subsetting was necessary, and the upstream subset generator was not independently verified. Original font bytes preserve the reserved OFL family and the Arabic/Latin ranges for teacher-authored content. SIL OFL 1.1 notice in `static/fonts/OFL.txt`. No dependencies or CDN. Both weights cover every one of the 106 distinct non-whitespace codepoints from the final AR/FR browser captures; inspected screenshots show no tofu. `font-display:swap`, explicit Latin unicode-range, metric-adjusted local fallbacks. Worker caching unchanged; offline clients may use fallback fonts.

## Measured verification

- Base 96 tests + audit 15/15. Final `./scripts/pre_pr.sh` and `make check-all` both **99 tests + 15/15 audit**. Three narrow security tests also run individually. Django checks, migration dry run, PO/MO catalog check (56 messages per language), worker isolation and collectstatic pass. No existing test changed.
- **48 browser page/viewport checks** (ar/fr/en, 390 and effective 195 CSS px for 200% reflow), zero horizontal overflow, original language controls work without JS, targets ≥44px, actual native progress and two final-screen forms. Each public gate has zero forms or lesson/exercise content.
- **48/48 delayed 700ms font loads:** header/preview/card edge geometry identical to 0.1 CSS px at 390x844 and 1280x800 across all three locales. Maximum observed CLS 0.026943 (nonzero internal text movement; not a claim of zero CLS on every device).
- 15/15 static rendered lexical text multisets unchanged; 32 paired browser captures retain the same text, links and form actions/field names, except randomized practice parameters and intentionally replaced decorative breadcrumb glyph. No fabricated counters, lives, XP, skip, labels or URLs. Existing level label is the badge rather than printing a duplicate or new code. French long context sits beside the title at phone width. Existing navigation remains below the band. Final exercise forms retain independent submits; non-final reader keeps the fixed original Next/Previous.
- Band max **117px** including preview strip at 390 (ar programme 117, fr 116, en 99). CSS **21,271 bytes** (base 6,161; larger but under 22KB) one file. 4 WOFF2 / **112,864 bytes**. Built site **237,217 bytes**. Page response observer: 6 AR / 5 FR (document, CSS, 4/3 loaded font assets; browser-owned PWA requests may be separate); no additional JS/image request. Raw CSS color/radius/gap/shadow values confined to :root (specified SVG attributes excepted).

| Contrast pair (resolved on built page) | Ratio |
|---|---:|
| white / #2f8502 | 4.69 |
| white / #276b00 | 6.58 |
| white / #58cc02 (decorative only) | 2.09 |
| #3c3c3c / white | 11.03 |
| #5f6b78 / white | 5.44 |
| #5f6b78 / #f6f9fc | 5.15 |
| #1b5e00 / #e7f7d4 | 7.04 |
| #08688f / #e3f4fe | 5.50 |
| #6b5300 / #fff8e1 | 6.91 |
| #b91c1c / white | 6.47 |
| #b91c1c / #fdecec | 5.66 |
| #2f8502 / #e3e9ef (progress, non-text) | 3.83 |

## Review evidence (64 actual screenshots)

- [Full review report](https://github.com/zacharieblb/nakraw/blob/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/REFRESH-REVIEW.md)
- [Before](https://github.com/zacharieblb/nakraw/tree/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/before) / [After](https://github.com/zacharieblb/nakraw/tree/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/after), each 32 actual Chromium captures: home, programme, preview gate, preview login, live login, authenticated reader, example and exercise, ar/fr at 390×844 and 1280×800.
- [Raw logs, browser checks, font assets, delayed font-load measurements and exact whitelist tests](https://github.com/zacharieblb/nakraw/tree/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/evidence)
- [Arabic programme after](https://github.com/zacharieblb/nakraw/blob/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/after/programme-ar-390x844.png) · [French programme after](https://github.com/zacharieblb/nakraw/blob/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/after/programme-fr-390x844.png) · [Arabic exercise after](https://github.com/zacharieblb/nakraw/blob/24bdb4514b45f7f46b3a5c9d14c3b24aa5c4c53f/docs/design/after/reader-exercise-ar-390x844.png).
- Scope: original nine presentation files, four fonts + OFL notice, explicitly approved `scripts/audit_public_preview.py`, new `apps/core/tests/test_design_font_audit.py`, remaining files are private docs/design evidence. WORKBOARD/CHANGELOG untouched because Revision 2 excludes them; scoped claim in docs/design. No main push, no public publication; dark mode remains out of scope.

## GitHub Actions (final head)
- [preview run 53097991420](https://github.com/zacharieblb/nakraw/actions/runs/53097991420) — **SUCCESS**, completed on final head `24bdb45`.
- [ci run 53097991394](https://github.com/zacharieblb/nakraw/actions/runs/53097991394) — **SUCCESS**, completed on final head `24bdb45`.

Verified real CI jobs `style`, `tests`, `preview-audit` all successful. Preview `build` and `publish` jobs successful, including compiled catalogs, worker isolation, tests, static build, upload gate, full pre-PR and the second publishing audit. The actual public publication step was **skipped** on this branch. The local audit reported 15/15 checks. Keep draft for independent Builder review; only the owner merges.
