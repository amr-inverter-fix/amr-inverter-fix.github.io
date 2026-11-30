# Directive checklist (owner directive 2026-11-30 14:37). Status per item with evidence.
Statuses: PASS / FAIL / PARTIAL / NOT TESTED / BLOCKED. Updated each release. Release 2.117 (generated numbers: CURRENT_STATUS.md).

## Section 2: data and report conflicts
| # | Item | Status | Evidence |
|---|---|---|---|
| 2.1 | Primary source of truth | PASS | data*.js + verif.js evaluated by db_export_js.js, then built into inverterfix.db (db_verify 0 mismatches). Stated in CURRENT_STATUS.md |
| 2.2 | One generator for all reports | PARTIAL | report_gen.py makes current_status.json + CURRENT_STATUS.md; dev-data.json by devgen.py; db_quality_report.json and retrieval_metrics.json are not regenerated yet (marked HISTORICAL) |
| 2.3 | Auto counts of records, brands, V/A/T/C/B/N | PASS | current_status.json (2728 / 64 / V2690 A3 T32 C0 B0 N3) |
| 2.4 | Time, version, commit SHA on each report | PARTIAL | time, version, build, base commit present; the release commit SHA cannot exist before the commit |
| 2.5 | Old reports not used as current | PASS | HISTORICAL banner on 5 files, 1 large file listed in historical_reports.json; consistency_check.py requires it |
| 2.6 | Automatic cross-file number check | PASS | consistency_check.py; negative test: a wrong count made it exit FAIL |
| 2.7 | Publish fails on a real conflict | PARTIAL | check is mandatory in my release pipeline before upload; the GitHub Action does not run it yet (workflow edit pending, section 7) |
| 2.8 | Keep historical reports, mark them | PASS | files kept, banner added, no deletion |

## Sections 3 to 11: not yet done in this release
| Section | Status | Note |
|---|---|---|
| 3 DB fields (20 fields), applicability scope, safe migration | PARTIAL | Schema v2 (2.114): stable uid per record (2728 unique, CI-checked), model_confirmed (0 everywhere: no model is claimed), review_method (manual_comparison on 2690 V). Old columns identical to v1 (compared). Applicability today = the source manual title in sources.doc (manual level). STILL EMPTY: model, source_page, cause, manual version, publication date, last verified date, product family: the data holds no per-record value and none is invented. Backup: previous DB is in git history; v1 copy kept in the release notes only |
| 4 Source reliability system, conflict detection | PARTIAL | V/A/T/N exist with defined meaning; no per-record last-verified date, method, reviewed models; duplicate/conflict detector exists in db_check.js (5 pairs) |
| 5 Search accuracy, fixed test set, confirmed vs approximate, no auto-pick | PARTIAL | search_test.js (in repo) PASS: exact brand+code 122/122, name only 69/69, negative must-return-nothing 10/10, cross-brand leak 60/60 (live data, headless Chrome). It found and fixed 1 real defect (phrase aliases outranking the full-name match). Control sets unchanged (113 set 107/93, 100/81, 84/71, 104/87, 105/80). NOT DONE: reason shown on each result for all paths, confirmed vs approximate separation, model-level priority (no model data), similar-code multi-result rule, not in CI yet |
| 6 AI and image path | NOT TESTED | OCR removed in 2.110; no image test set with accuracy by category yet |
| 7 CI pipeline (15 checks) | PARTIAL | (item 11 UI JS errors is covered by ui_matrix_test.js locally, not yet in a workflow) Two workflows pass on GitHub: ci (ci_checks.py: items 1,2,3,4,5,7,10,13,14,15 report part; item 6 warn-only, 7 of 64 source URLs not reachable by script, not manually checked) and ci-browser (search_test.js in headless Chrome: items 8 and wrong-result part of 9). NOT in CI: 11 UI JS errors, 12 report generation in browser, sw_update_test.js, full wrong-diagnosis set |
| 8 Versioning and cache | PARTIAL | sw_update_test.js PASS 5/5: site served as 2.112 (inv-v202), files replaced with current build, one reload cycle shows the new build and sw, old cache deleted, 2728 records load; then offline reload loads page and DB from cache. Footer vs sw.js vs dev-data checked by consistency_check. STILL: version numbers are bumped by my release scripts, not generated from one file; sw is network-first so updates apply on the next online load. Offline covers code search only; AI image reading and chat need internet (stated in the app footer) |
| 9 Multi-size UI tests | PARTIAL | ui_matrix_test.js (headless Chrome EMULATION, not real devices): widths 320/360/414/768/1280, tabs home/browse/cam/fav/ask, light and dark = 50 views. After fixes: horizontal overflow 0/50, JS errors 0, tap targets under 32px 0 (touch widths), text under 11px 0. Defects found and fixed in 2.117: 42 views with 24px list rows, 10.88px tab labels. NOT tested: image upload flow end-to-end on live AI, error messages for every failure, print layout, Arabic/English reading ease (no measure), real phone |
| 10 Performance, privacy, security | PARTIAL | load_timing.js: DB ready median 256 ms (schema v2) vs 259 ms (v1), 5 cold runs each, local server, headless Chrome, no network latency. Not measured: memory, search time, real network. Not done: privacy and image-service permission review, hostile-file input test |
| 11 Dashboard driven from real data | PARTIAL | dev.html reads dev-data.json (generated); commit SHA, open-review list, test pass/fail from real runs not yet |
