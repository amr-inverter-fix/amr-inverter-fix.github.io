# Directive checklist (owner directive 2026-11-30 14:37). Status per item with evidence.
Statuses: PASS / FAIL / PARTIAL / NOT TESTED / BLOCKED. Updated each release. Release 2.115 (generated numbers: CURRENT_STATUS.md).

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
| 7 CI pipeline (15 checks) | PARTIAL | ci_checks.py runs items 1,2,3,4,5,7,10,13,14,15(report part) locally with PASS; item 6 is warn-only (7 of 64 source links not reachable by script, not manually checked); items 8, 9, 11, 12 need a browser and are NOT in CI yet; workflow ci.yml added, first GitHub run result is recorded when seen |
| 8 Versioning and cache | PARTIAL | footer label was stale (inv-v93, date 11-29) and is now checked against sw.js and dev-data by consistency_check; still hand-bumped, not one generated source; update scenario test NOT TESTED; earlier finding: three unrelated markers (app label, sw cache name, build); update scenario test not done |
| 9 Multi-size UI tests | PARTIAL | headless Chrome 360px and 880px only; no tablet matrix; no real phone (stated) |
| 10 Performance, privacy, security | NOT TESTED | |
| 11 Dashboard driven from real data | PARTIAL | dev.html reads dev-data.json (generated); commit SHA, open-review list, test pass/fail from real runs not yet |
