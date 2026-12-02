# Phase 1 - Repository Audit (Master Development Directive, 2026-12-02)

State audited: Release 2.163, build 2026-12-02-r193, live and hash-verified. Method: full repo read, data analysis over all 26 data files (2728 records), git history, GitHub branch/PR state, existing quality reports. No device tests.

## 1. Repository state
- Branches: main (live 2.163), dev (in sync after PR 176), stable-r20..r24 (historical snapshots). Open PRs: 0. PR 175 (2.162) closed unmerged - owner rejected it 09:39 for keeping 2.161 elements; recorded in CHANGELOG as NOT RELEASED.
- 100 files: app (index.html, app.js, style.css), data (26 data*.js, verif.js, steps-ar.js, inverterfix.db), tooling (db_build.py, consistency_check.py, report_gen.py, generate_reports.py, conflict_report.py, review_meta.py, bump_version.py), 18 test scripts, 5 CI workflows, 19 docs.
- Image-reading Worker runs on the owner's Cloudflare account; its code is not in this repo. Daily AI-read limit 150/IP (owner-set). Secrets untouched.

## 2. Data reality (2728 records, 64 brands)
- Schema per record: b (brand), c (code), n (name), k (category), s (steps), a (aliases, 1980 records).
- All 2728 records have brand, name, category, steps. 362 have no code because the source manual lists none.
- 64/64 brands carry the official manual name + URL. Orphan records: 0. consistency_check.py: CONSISTENCY OK.
- Verification: V 2690 / A 3 / T 32 / C 0 / B 0 / N 3. V = record-by-record comparison vs the official manual, not a device test.
- Retrieval (synthetic code lookup only): P@1 0.945, Hit@3 1.0, MRR 0.972, n=727.

## 3. Duplicate analysis (evidence, 2026-12-02)
- Byte-identical records: 0.
- brand+code collisions: 5 groups, all axpert - checked each: they are Fault vs Warning pairs sharing a number (F01/W01 etc.), distinct names, steps and aliases. NOT duplicates. This is the case similar_code_test.js guards.
- brand+name collisions: 55 groups - spot-checked (huawei, growatt, sma, kostal): same condition name under different code numbers from the manuals. NOT duplicates.
- Conclusion: no true duplicates found. A dedup guard is still required by the directive (section 2) to keep it that way; planned for Phase 2 as a consistency_check.py assertion.

## 4. Gaps vs the directive
- Phase 2: model 0/2728, manual page 0/2728, root-cause field 0/2728, per-record source URL and review date are brand-level only. verif.js holds 2813 IDs vs 2728 records (85 stale) and 3 records have no verification entry. 32 T records await official-source confirmation.
- Phase 3: matching is normalization + code/substring only. No typo tolerance, synonyms, multi-fault ranking, or documented confidence score. Retrieval measured on synthetic code lookups only.
- Phase 4: Worker image reading works (consent, brand gate, tested error messages; 16-photo live test 2026-11-30, one unstable read p07). No graded image benchmark (tilt/low-light/no-code), no brand/model detection from image content.
- Phase 5: no local AI; all AI via the external Worker; no offline AI fallback; no local model evaluation yet.
- Phase 6: no feedback/correction capture, review queue, or change log for user-reported fixes.
- Phase 7: strong headless regression exists (xss, hostile files, sw update, offline, perf, ui matrix, nav, i18n, emul) but no typo/NL-symptom/multi-result search benchmark and no graded image benchmark.

## 5. Prioritized plan
1. Phase 2a: dedup guard in consistency_check.py; clean 85 stale verif IDs; verify the 3 unchecked records; re-check 32 T records.
2. Phase 2b: schema extension (model, page, cause, review date) with explicit Unverified states, filled only from official manuals, brand by brand; versioned update mechanism preserving old data.
3. Phase 3: build the section-8 search benchmark first (typo, NL symptom, similar codes), then matching improvements and documented confidence.
4. Phases 4-7 in directive order, each tested and documented before the next.

Audit by the continuous-development task agent. Numbers are from the repo and live site as of 2026-12-02 10:15 EET.
