## 2026-12-04 (r200) - Huawei: 4 official names adopted, favorites and links migrated

2003, 2021, 2032, 2063 renamed to the official SUN2000MB names (old 2032/2063 names kept as search aliases). fkey migration in app.js for favorites and #f= links. fav_migrate_test.js: all checks pass on this build; r199 control fails 4 of 6 categories. db_verify 0 mismatches, counts V 2705 / A 3 / T 20. No device test.

## 2026-12-04 (r199) - Huawei SUN2000MB: 8 records T to V, 2063 fix text completed

8 huawei records (2004, 2005, 2036, 2038, 2040, 2061, 2067, 2068) moved T to V after record-by-record comparison of code, name and fix text with the official Huawei Inverter Alarm Reference SUN2000MB topic pages (EDOC1100345192, Issue 14). All exact matches; fix text verbatim since the 2026-12-02 rewrite, verification state only changed here. 2063 fix text expanded from a 3-step paraphrase to the full per-Cause-ID suggestion text; every new step verbatim-checked against the official topic text (control: a made-up sentence is flagged). 2105/2106/2107 not in this edition: stay T. Name changes for 2003/2021/2032/2063 deliberately NOT in this build: renaming changes the card key (brand|code|name) that favorites and shared links resolve by, so the renames ship next release with a one-time key migration. Verified: db_export_js + db_build + db_verify 0 mismatches on 2728 records / 64 sources; review_meta --check OK. No device test.

## 2026-12-03 (r196) - Phase 4: one-tap DB-verified code alternatives on the photo read

When the AI reads a code that is not in the database, the confirm screen now offers alternatives that already exist in the manual database, built only from single letter/digit confusions the app already warns about (O/0, I/1, S/5, B/8, Z/2). Nothing is substituted automatically: the card keeps showing the text as read, each alternative is a button the user taps, and every offered code is checked against the database first, so no code is invented. Example from real data: a read of O90008 offers 090008 (both are checked against the DB).

Tests: ocr_fix_test.js 5/5 on this build with the worker replies faked (misread offers the DB code, the card keeps the raw text, tapping the fix moves the confirm to the DB code, an existing code offers nothing, an unknown code with no DB neighbour offers nothing); the r194 build fails the first check. i18n coverage: 0 unexpected Arabic strings in English mode. ai_error_test.js 10/10 unchanged.

# Test Report (running log, real counts)

Release 1.0 (build 2026-11-28-r20), date 2026-11-28. Tester: the development agent (single operator, no independent review).

**Totals for this session: 23 checks run, 22 passed, 1 failed (96% passed).** The one failure is the 360px layout check that exposed the mobile overflow bug, fixed in r15 and re-tested.
The 18-photo regression counts as one suite check; its detail is in INVERTER_FIX_TEST_REPORT.md (9 of 18 photos read automatically and correctly, 0 wrong codes).

## NOT tested (do not read this report as proof of these)
- Owner's real phone, real camera capture, real touch input, 4G, slow-CPU phones, HEIC, other browsers.
- Any real inverter.
- Browser print dialog on the owner's phone (the print event was simulated by script).
- Most of the 43 brands in the database (no photos of them).
- Real AI reading for the r19 report test (the daily limit was used up; that test used a mocked reply for the read step only).

## Checks
| Build | Check | Kind | Result |
|---|---|---|---|
| r7 | 12.4MB 4000x5333 image read through the Worker | automated, desktop Chrome, published site | pass |
| r8-11 | camera-tab flow: read, brand chosen, diagnosis inside the camera tab | automated | pass |
| r12 | result element visible on the camera tab (root-cause check) | automated | pass |
| r14 | 18-photo regression (suite): 0 wrong codes, 9 read automatically, 2 via chooser, 6 no automatic code | automated, owner photos not stored | pass |
| r14 | device suggestion button (Deye) shows and diagnosis says no match for a code not in the DB | automated | pass |
| r15 | 360px layout BEFORE fix: button row overflowed | iframe 360px emulation | fail |
| r15 | 360px layout AFTER fix: scrollWidth = clientWidth, 0 overflowing elements | iframe 360px emulation | pass |
| r16 | clean load: DCL 194ms, 0 long tasks, 0 JS errors, 61 fps, scroll ok, 5 tabs switch | automated, desktop Chrome | pass |
| r17 | capture path via file input: card appears, code 52 | automated | pass |
| r17 | capture path via camera input: card appears, code 52 | automated | pass |
| r17 | removed buttons hidden, remaining buttons visible | automated | pass |
| r18 | PDF generated from the published code, text selectable, A4, 2 pages | automated, Chrome print-to-PDF | pass |
| r19 | report contains the compressed captured image and caption (worker reply mocked, daily AI limit reached) | automated, mocked read | pass |
| r19 | manual search report has no image | automated | pass |
| r20 | print path A: report button on a card | automated | pass |
| r20 | print path B: print button in the menu | automated | pass |
| r20 | print path C: browser print in Browse tab (empty notice page) | automated, event simulated | pass |
| r20 | print path D: browser print in Favorites (2 faults) | automated, event simulated | pass |
| r20 | print path E: browser print on 5 search results | automated, event simulated | pass |
| r20 | print path F: browser print on Home without results | automated, event simulated | pass |
| r20 | database validation: db_check.js | automated | pass |
| r20 | syntax check app.js sw.js data*.js steps-ar.js | automated (node --check) | pass |
| r20 | JSON validity (4 json files) | automated | pass |

## Bugs found and fixed this session
hidden result element on the camera tab; prompt regression reading the wrong number; misleading "not clear" message; tab switch scope bug; non-wrapping button row on small screens; blank PDF (missing display rule); page not scrolling after r15 (suspected cause: overflow rule on html/body, removed in r16, not reproduced before the fix).

## Open
Real-phone verification of the print dialog and paper size; Deye W-codes missing from the database; 237 records without a code and 6 duplicate brand+code groups (see audit); verification statuses (Phase 3) not started.

## r21 usage counter (local + live Worker, 2026-11-28)
Run: 7 checks, 6 passed, 1 failed and fixed (the open ping was skipped by an onLine check). Worker logic with fake KV (devices, sessions, diagnoses, bad id, bad event, wrong origin, no store) pass; live Worker /ping and /stats with the allowed origin pass, wrong origin rejected (403); headless Chrome on the dev files: one "open" per session, one "diag" per diagnosis, device ID 32 hex, no page errors, pass. Not tested: real phone, real inverter, concurrent writes.

## r22 Deye US/AM2 series (local, 2026-11-28)
7 run, 7 passed, 0 failed: db_check OK (1810 records, 44 brands, 1 real duplicate group); syntax check app.js and sw.js; 28 codes in data5.js equal the 28 codes in the manual table (none missing, none extra); headless Chrome: US/AM2 + F55 gives BAT1_VoltHigh_Fault, Deye (EU) + F55 unchanged, Deye (EU) + F52 not found and suggests the US/AM2 entry, US/AM2 + F99 shows not found. Not tested: real phone, real inverter, text translation to Arabic for the new steps.

## r23 verification badge (local, 2026-11-28)
6 run, 6 passed, 0 failed: headless Chrome shows the badge with the right state for Sungrow 002 (automatic), Deye US/AM2 F55 (automatic), Huawei 2001 (third-party), Axpert 01 (conflict), Sol-Ark (dead link), Must (not yet checked); state counts over all 1810 records = V 142, A 615, T 138, C 12, B 33, N 870 (sum 1810); syntax checks pass. Not tested: real phone, print report with the badge, manual state V rendering on a card.


## r25 (Hypontech HPS-9000~10000 Pro, 21 codes)
5 run, 5 passed, 0 failed: db_check OK (1831 records, 45 brands, same 1 duplicate group as before); db_build and db_verify 1831 records compared, 0 mismatches; syntax check of app.js, sw.js, dbload.js, verif.js, data6.js; 21 codes in data6.js checked against the 21 rows of the manual table (codes 1-18, 21, 26, 27); record count never below the old 1810. Not tested: browser load of the new DB in this round (to be checked live after merge), real phone, real inverter.


## r26 (Solinteg MHT, 29 named faults)
5 run, 5 passed, 0 failed: db_check OK (1860 records, 46 brands, same 1 duplicate group); db_build and db_verify 1860 compared, 0 mismatches; syntax check; 29 names in data7.js checked against the 29 rows of the manual table; headless Chrome load of index.html (see log). Not tested: real photo, real phone, real inverter.


## r27 (Hypontech HES 22 codes + brand keyword accuracy fix)
8 run, 8 passed, 0 failed: db_check OK (1882 records, 47 brands, same 1 duplicate group); db_build and db_verify 1882 compared, 0 mismatches; syntax check app.js; 22 codes in data8.js checked against the manual table (codes 1-18, 21-24); page loads from the SQLite database (DBSRC=sqlite, 1882 faults) in headless Chrome; UI search test with 8 queries, before the fix 3 wrong results (Hypontech HES 23 gave Studer, MHT-10K Hard Fault gave Hypontech 10, Hypontech 8 gave an extra unrelated card), after the fix all 8 give the expected record (Deye F13 and Sungrow 532 unchanged); no regression seen in those 8. Not tested: real phone, real photo, real inverter, other 40 brands' keyword behavior beyond these queries.


## r28 (Livoltek 28 + Sineng 15 named faults, keyword fix)
8 run, 8 passed, 0 failed: db_check OK (1925 records, 49 brands, same 1 duplicate group); db_build and db_verify 1925 compared, 0 mismatches; syntax check app.js; 28 and 15 records checked against the manual tables; page loads from SQLite (DBSRC=sqlite, 1925 faults); UI search test with 10 queries: before the keyword fix 3 wrong or extra results (SP-120K-BL insulation gave SRNE, Hyper 5kW EPS Short gave Hypontech 5, Livoltek BMS Lost extra card), after the fix all correct, the other 7 queries unchanged. Small sample, not a full regression. Not tested: real phone, real photo, real inverter.

## r29 (2026-11-29)
- db_check OK (1970 records, 50 brands), db_verify 0 mismatches. Headless Chrome UI: 6 Sigenergy queries correct, 4 control queries unchanged. No real-phone test.

## r30 (2026-11-29)
- db_check OK (1998 records, 51 brands), db_verify 0 mismatches. Headless Chrome UI (page loaded directly): 10 queries, new GoodWe series found; one query (ET 13) shows both GoodWe families. No real-phone test.

## r31 (2026-11-29)
- db_check OK (2035 records, 52 brands), db_verify 0 mismatches. Headless Chrome UI: 10 queries, Anern found; controls unchanged. No real-phone test.

## r32 (2026-11-29)
- db_check OK (2060 records, 53 brands), db_verify 0 mismatches. Headless Chrome UI: 10 queries, Tigo found; controls unchanged. No real-phone test.

## r33 (2026-11-29)
- db_check OK (2097 records, 54 brands), db_verify 0 mismatches. Headless Chrome UI: 8 queries, SAJ found; 'SAJ no grid error' 0 cards before alias fix, 2 after; controls unchanged. No real-phone test.

## r34 (2026-11-29)
- db_check OK (2139 records, 55 brands), db_verify 0 mismatches. Headless Chrome UI: 8 queries, PVS-330 found; controls unchanged. No real-phone test.

## r35 (2026-11-29)
- db_check OK (2177 records, 56 brands), db_verify 0 mismatches. Headless Chrome UI: 9 queries, EG4 found; controls unchanged. No real-phone test.

## r36 (2026-11-29)
- db_check OK (2177 records, 56 brands), db_verify 0 mismatches. Verification column: V429 A752 T138 C12 B33 N813. Headless Chrome UI: Kostal 5023 shows A badge, Victron 30 stays N. No real-phone test.

## r37 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A896 T138 C12 B33 N669. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r38 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A915 T138 C12 B33 N650. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r39 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A922 T138 C12 B33 N650. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r40 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1032 T138 C12 B33 N650. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r41 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1081 T138 C12 B33 N650. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r42 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1140 T138 C12 B33 N650. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r43 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1256 T138 C12 B33 N534. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r44 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1345 T138 C12 B33 N445. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r45 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1366 T138 C12 B33 N424. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r46 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1409 T138 C12 B33 N381. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r47 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1439 T138 C12 B33 N351. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r48 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1461 T138 C12 B33 N329. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r49 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1486 T138 C12 B33 N304. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r50 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1502 T138 C12 B33 N288. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r51 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1517 T138 C12 B33 N273. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r52 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1531 T138 C12 B33 N259. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r53 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1539 T138 C12 B33 N251. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r54 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1546 T138 C12 B33 N244. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r55 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1551 T138 C12 B33 N239. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r56 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1555 T138 C12 B33 N235. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r57 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1560 T138 C12 B33 N230. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r58 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1581 T138 C12 B33 N209. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r59 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1587 T138 C11 B33 N203. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r60 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1751 T138 C11 B33 N39. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r61 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1753 T138 C11 B33 N37. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r62 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1780 T138 C11 B33 N10. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r63 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1785 T138 C11 B33 N5. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r64 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1787 T138 C11 B33 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r65 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1820 T138 C11 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r66 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1867 T91 C11 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r67 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1926 T32 C11 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r68 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V429 A1937 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r69 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V499 A1867 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r70 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V537 A1829 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r71 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V578 A1788 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r72 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V578 A1788 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r73 (2026-11-29)
- db_check OK, db_verify 0 mismatches. Verification column: V620 A1746 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r75 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V900 A1466 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r76 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V979 A1387 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r77 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V979 A1387 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r78 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1036 A1330 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r79 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1090 A1276 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r79 mobile layout check (headless Chrome, CDP emulation)
Widths 320, 360 and 412 px: page scrollWidth equals viewport width before and after a search, and no element extends past the right edge. Result: no horizontal overflow at any width. Emulated viewport only, not a real phone.

## r80 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1133 A1233 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r80 load speed measurement (headless Chrome, local server, CPU throttled 4x, 3 loads)
DOMContentLoaded 146 to 222 ms, load event 146 to 295 ms. Measurement only, no code change in this round. Local server, not real network or a real phone.

## r81 accessibility audit (headless Chrome, CDP, 190 focusable elements)
Buttons, links, inputs and selects without an accessible name: 0. Images without alt attribute: 0. html lang=ar, dir=rtl. No code change needed. Automated name check only, not a screen reader test.

## r81 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1184 A1182 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r82 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1225 A1141 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r83 printed report check (headless Chrome, CDP printToPDF)
Search Hoymiles code 141, open the report from the result card, print to PDF: 2 A4 pages, header, reference number, date, brand, code and fault name present in the PDF text. Print dialog itself not exercised (window.print replaced in the test), emulated browser only.

## r83 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1246 A1120 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r84 regression re-check of older V brands (scripts run against the live data)
Kostal 129 of 129 still match the manual by /tmp/kchk.py (0 bad). Steca 54 and ABB blocks re-read by the same scripts, no change found. Automated re-check only.

## r84 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1261 A1105 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r85 (2026-11-30)
- Non-data improvement: index.html gets a meta description and a noscript message. Mobile overflow test at 320/360/412 px: no overflow, 0 wide cards. Print report test: pdf 113352 bytes, report built (1725 chars).
- CPS 15: word-coverage script over manual Table 7-2 plus hand check; only connective words differ. Solplanet 11: hand check against the troubleshooting table; code 6 is listed in both the presumable list and the permanent fault group in the manual, so both records are faithful.

## r85 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1287 A1079 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r86 (2026-11-30)
- EPEVER IPower 5 and Enphase 5 compared by hand with the manual LED table, protection table, troubleshooting table and the Enphase LED, DC Resistance Low and Inoperable Microinverter sections. One defect (IQ 7A voltage exception), fixed and logged. No non-data improvement this round.

## r86 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1297 A1069 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r87 (2026-11-30)
- EPEVER UP-Hi 30 compared with manual table 5.1 (checked on the rendered page 52: code column is 7-segment 3-character codes, indicators, buzzer) and 5.2 Solutions. No defects. The manual also lists 4 BMS status rows (full charge, charge protection, discharge protection, limit current) that the app does not have; not added (records frozen).
- Improvement: style.css prefers-reduced-motion rule. Tested: page loads with the rule, no horizontal overflow at 320/360/412 px, 1 result card rendered at each width. The reduced-motion effect itself was not measured.

## r87 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1327 A1039 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r88 (2026-11-30)
- Afore 28 records compared with the fault tables on manual pages 39-45 (rendered pages read; merged Description and Solution cells checked, including A22-A56, B09-B32, E01-E60 groups). Names, groupings, descriptions and solutions match. No defects. The manual also lists E56-E60 and F01-F20 rows that the app does not have; not added (records frozen).
- No non-data improvement this round. ABB checker script re-run as a partial re-check: it only lists the flagged records already reviewed by hand in r76; I did not re-read all 79.

## r88 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1355 A1011 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r89 (2026-11-30)
- Solis 27 compared with manual Table 9.1 (rendered page 46-47 read, merged rows checked). One defect: UN-G-V01/02 had the OV-G-V cable advice instead of the manual row it shares with OV-G-F, UN-G-F and G-IMP. Fixed. Also 9 steps lost unlabelled extras. The manual also lists the "No power" and "LCD show initializing" rows that the app does not have; not added (records frozen). Defect logged in REVIEW_DEFECT_LOG.md.
- No non-data improvement this round.

## r89 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1382 A984 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r90 (2026-11-30)
- APsystems 4 LED records compared with manual sections 6.1.1 to 6.5 (LED table, GFDI, ECU_APP, installer EMA, safety notes). Faithful, no defects. The fifth APsystems record (startup, no ten green blinks) stays N on purpose: the manual gives no failure state for it.
- Improvement: the code and search inputs now have autocapitalize, autocorrect off and spellcheck off, so phone keyboards do not change codes like E36. Tested: attributes present in the served page (2 inputs), page loads, 1 result card and no overflow at 320/360/412 px. Not tested on a real phone keyboard.

## r90 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1386 A980 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r91 (2026-11-30)
- GoodWe 17 compared with manual section 6 Troubleshooting (table read in layout text, rows and the grouped "Inverter Failure" row checked). Faithful except 2 unlabelled extras, removed and logged. The 2 GoodWe symptom records stay N. No non-data improvement this round.

## r91 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1403 A963 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r92 (2026-11-30)
- Victron 25 VE.Bus error records compared with the official VE.Bus Error Codes page (codes, names and every fix sentence; text checked by 6-word runs against the manual). Faithful, no defects. The only differences are dash spelling (for example "split-" and "-obviously-") and the kept Qualified technician line on code 8. Ghost errors 30 and 31 are one manual section ("Error 30 and 31").
- Improvement: visible keyboard focus ring (3 px outline on inputs, buttons, links, summary) for keyboard users. Before: the search input had outline none and no ring. Tested in headless Chrome by pressing Tab 14 times: every focused element shows a 3 px solid outline (before, the search input showed none). No overflow at 320/360/412 px, 1 result card. Not tested with a real keyboard or phone.

## r92 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1428 A938 T32 C0 B0 N3.

## r92 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1428 A938 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r93 (2026-11-30)
- Schneider (Conext SW) 30 records compared with Table 5-3 (faults) and Table 5-4 (warnings) of the official manual 975-0638-01-03, read in layout text (multi-row causes F44, F48, F57 matched to their solutions). 7 records had small unlabelled extras not in the manual ("(technician)" on F46, F62, F63, F67, F73; "24 V models" on F49; "manufacturer's" on F59). Removed and logged. All 30 now V.
- Improvement: bigger touch targets on screens up to 820 px wide. Measured at 360 px in headless Chrome: before, 3 header buttons 36 px, expand link 24 px, bar rows 16 px, source links 15 px, quick chips 38 px, close button 28 px. After: only the close button measures 28 px visible, with its tap area extended by 8 px on each side (hit area not measured by a real tap). Others measure 44 px or more. No overflow at 320/360/412 px; screenshot of the home page checked by eye, layout intact. Not tested on a real phone.

## r93 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1458 A908 T32 C0 B0 N3.

## r93 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1458 A908 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r94 (2026-11-30)
- Deye (SG04LP3 three-phase hybrid) 25 records compared with Chart 7-1 Fault information (manual pages 46-48, read in extracted text; code, name and every step, rows matched across the split table). 6 defects: unlabelled extras on F01, F07, F58, F63, F64, and F20 was missing manual step 3 (turn off the DC and AC switch, wait one minute, turn on). Fixed and logged; the F58 and F63 advice is kept as a line labelled "Added safety note (not from the manual)". All 25 now V.
- Improvement: enterkeyhint="search" on the search, code and database filter inputs, so phone keyboards show a search key. Tested: attribute present on all 3 inputs in the served page, page loads, 1 result card and no overflow at 320/360/412 px. Not tested on a real phone keyboard.

## r94 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1483 A883 T32 C0 B0 N3.

## r94 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1483 A883 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r95 (2026-11-30)
- Growatt XH (MIN/MIC TL-XH) 23 records compared with manual sections 11.2 to 11.4 (system fault, inverter warning, inverter fault tables, read in layout text; the two-column page layout checked so each solution sits with its own code). Faithful, no defects. Only spelling normalisations (multimeter, kOhm). Manual Warning 405 (firmware not consistent) has no record in the app; frozen, not added.
- Improvement: skip-to-content link for keyboard users. Tested in headless Chrome: first Tab focuses the link (visible at top 8 px, 171x50), Enter moves focus to the main content, next Tab goes to the first control inside it; hidden off-screen when not focused. No overflow at 320/360/412 px. Not tested with a real screen reader or phone.

## r95 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1506 A860 T32 C0 B0 N3.

## r95 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1506 A860 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r96 (2026-11-30)
- Axpert (Axpert King / MAX class manual) 28 records compared with Fault Reference Code (p40), Warning Indicator (p41) and the Trouble Shooting table (p45, read on the rendered page because the Fault code column spans several rows). Found 11 fault records (05, 06, 58, 08, 09, 53, 57, 51, 52, 55, 59) that carried only the fault name while the manual gives a remedy; the manual remedy rows were added. Merged cells checked: the "check air flow" remedy covers both the 120 C row (code 05) and the 100 C row (code 02); "restart the unit" covers 51, 52 and 55. All 28 now V. The manual warning table has two rows (Battery equalization, Battery is not connected) with no record in the app; frozen, not added.
- Improvement: touch-action manipulation on buttons, links, selects and inputs (removes the tap delay some mobile browsers add for double-tap zoom). Tested: computed style is "manipulation" on 592 of 592 controls in headless Chrome; no overflow at 320/360/412 px. The tap delay itself was not measured and no real phone was used.

## r96 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1534 A832 T32 C0 B0 N3.

## r96 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1534 A832 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r97 (2026-11-30)
- Sol-Ark 12K 33 records compared with the manual's "Sol-Ark 12K Error Codes" table (code, name, remedy text; 2-line wrapped cells and the page break between F47 and F48 checked in the layout text). Faithful, no defects. Records that say "Contact Sol-Ark (manual gives no other remedy)" match manual rows that only say to contact Sol-Ark. All 33 now V.
- Accessibility audit of the page (headings, titles, image alt, duplicate ids, unlabelled inputs): no problems found, so no change made from it.
- Improvement: text-size-adjust 100% so iPhone browsers do not enlarge text in landscape. Tested: computed value is 100% in headless Chrome; no overflow at 320/360/412 px. The landscape iPhone effect itself was not tested (no real device).

## r97 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Expected column: V1567 A799 T32 C0 B0 N3.

## r97 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1567 A799 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r98 (2026-11-30)
- SOFAR 59 records compared with Table 7-1 of the HYD 3K~6K-ES manual (code, name, fix text): 59 V, 38 records edited.
- Change: format-detection telephone=no meta tag (stops mobile browsers turning code numbers into phone links). Tested in headless Chrome: tag present in the page; overflow test at 320, 360, 412 px shows no wide elements. Effect on a real phone not tested.
- db_check OK, db_verify 0 mismatches. Expected column: V1626 A740 T32 C0 B0 N3.

## r98 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1626 A740 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r99 (2026-11-30)
- Studer 32 records compared with the Troubleshooting table (section 15) of the Xtender off-grid manual V1.3.1 (code, name, fix text): 32 V, no defects.
- Change: html scroll-padding-bottom 86px (bottom nav height 68px plus 18px) so a focused field is not hidden under the bottom nav. Tested in headless Chrome: computed value 86px; overflow test at 320, 360, 412 px shows no wide elements. Scrolling behaviour on a real phone not tested.
- db_check OK, db_verify 0 mismatches. Expected column: V1658 A708 T32 C0 B0 N3.

## r99 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1658 A708 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r100 (2026-11-30)
- Must 43 records compared with the fault code table, warning table and Trouble Shooting page 27 (scanned manual, rendered page read): 43 V, 43 records edited (extras relabelled).
- Change: html scroll-behavior smooth when the user has not asked for reduced motion. Tested in headless Chrome: computed value smooth; overflow test at 320, 360, 412 px shows no wide elements. Feel on a real phone not tested.
- db_check OK, db_verify 0 mismatches. Expected column: V1701 A665 T32 C0 B0 N3.

## r100 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1701 A665 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r101 (2026-11-30)
- Growatt 18 records compared with Troubleshooting for Growatt TL&MTL Ver 1.3 (official copy on growatt.pl, rendered text read, 21 pages): 18 V, 3 records edited.
- Change: accent-color on the page root. Computed value rgb(15,122,85) tested on all inputs and selects in headless Chrome; overflow test at 320, 360, 412 px shows no wide elements. The app has no checkbox, radio or range control, so no visible effect was found; this is a style default only, not a measured gain.
- db_check OK, db_verify 0 mismatches. Expected column: V1719 A647 T32 C0 B0 N3.

## r101 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1719 A647 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r102 (2026-11-30)
- EG4 38 records compared with sections 4.3.1 (faults) and 4.4 (alarms) of the EG4 12kPV Troubleshooting and Maintenance Guide v1.2.8 (official copy on eg4electronics.com, rendered page read for merged cells): 38 V, no manual defects. 23 records had the typo "as a alarm", fixed.
- Change: text-wrap pretty on result list items. Tested in headless Chrome: computed value pretty on a result item; overflow test at 320, 360, 412 px shows no wide elements. Chrome only balances line ends when it supports the property; effect on real phones not tested.
- db_check OK, db_verify 0 mismatches. Expected column: V1757 A609 T32 C0 B0 N3.

## r102 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1757 A609 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r103 (2026-11-30)
- Sunsynk 28 records compared with the Error Code table (pages 47-49) of the official Sunsynk LP Three-Phase IP65 Range User Manual v7 (sunsynk.org): 28 V. 2 records fixed (F07, F10). Category is the app's own grouping. No device test.
- Change: tabular-nums on result headings. Only the computed style was checked in headless Chrome (tabular-nums); measured digit width did not change (48.375 px for 1111 and 0000), so no visible effect was shown. Counted as a small style hardening, not a measured improvement. Existing overflow-wrap test (360 px, 120-char unbroken text) shows no horizontal overflow.
- db_check OK, db_verify 0 mismatches. Expected column: V1785 A581 T32 C0 B0 N3.

## r103 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1785 A581 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r104 (2026-11-30)
- Deye US 28 records compared with Chart 7-1 (pages 40-42) of the official Deye SUN-8/15K-SG01HP3-US-AM2 manual (deyeinverter.com, Aug 2025): 28 V. 3 records fixed (F16, F20, F23). Category is the app's own grouping. No device test.
- Change: forced-colors (high contrast mode) border for buttons and chips. Tested in headless Chrome with forced-colors emulation: button border 0px none before, 1px solid after; with the rule switched off as a control, 0px again. Not tested on a real phone or a real Windows high contrast theme.
- db_check OK, db_verify 0 mismatches. Expected column: V1813 A553 T32 C0 B0 N3.

## r104 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1813 A553 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r105 (2026-11-30)
- Lux 38 records (22 E codes, 16 W codes) compared with section 6.1.3 (pages 42-44) of the official LXP 3-6K User Manual (luxpowertek.com, 2024.8.28): 38 V, no manual defects. Category is the app's own grouping. No device test.
- Change: stronger input borders when the system asks for more contrast (prefers-contrast: more). Tested in headless Chrome with the media feature emulated: code input border 1px before, 2px after. Not tested on a real phone.
- db_check OK, db_verify 0 mismatches. Expected column: V1851 A515 T32 C0 B0 N3.

## r105 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1851 A515 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r106 (2026-11-30)
- Sungrow 58 records compared with the official Sungrow SG2-8K G2 Premium Error List V1.3 (service.sungrowpower.com.au), codes 002 to 506. 58 V. 7 records fixed (010, 037, 039, 070, 088, 106, 203). Manual rows 501 and 514 are not in the app and were not added. The list is for the SG2-8K G2 model; the app brand record does not name a model. Category is the app's own grouping. No device test.
- Change: stronger borders on chips and buttons under prefers-contrast: more. Headless Chrome with the media feature emulated: chip border 1px light grey before, 2px dark after. Not tested on a real phone.
- db_check OK, db_verify 0 mismatches. Expected column: V1909 A457 T32 C0 B0 N3.

## r106 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1909 A457 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r107 (2026-11-30)
- FIMER PVS-330-TL 42 records compared with the official PVS-330-TL Inverter Alarm Manual (fimer.com, Issue 01 2026-05-11, REV_A 2026.06.12): 42 V. Method: name and every sentence of every record searched in the manual block of the same alarm ID (script, after the fix 0 unmatched except labelled cause-ID headings and technician lines), then hand reading of the cause tables for the records with several cause ID groups. 23 records fixed. Alarm IDs 2080 and later in the manual are not in the app (frozen, not added). Category is the app's own grouping. No device test.
- Improvement: none kept this round. scrollbar-gutter stable was tested in headless Chrome (900 px window, 4000 px content): input width 616 px before and after, no measurable layout shift in either case, so it was reverted and not claimed.
- db_check OK, db_verify 0 mismatches. Expected column: V1951 A415 T32 C0 B0 N3.

## r107 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1951 A415 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r108 (2026-11-30)
- SMA 26 records compared with the official SMA Sunny Tripower TL-30 manual, Event Messages page (manuals.sma.de/STPTL-30, local copy /tmp/sma.txt, 45 event rows): 26 V. Method: each record read side by side with the event row of the same event number (name, cause, corrective measures). 10 records fixed. Scope: the manual is the STP TL-30 model; the app groups these as brand SMA. Category is the app's own grouping. No device test.
- Growatt SPF 25 not reviewed: official us.growatt.com manual text reached only to the fault-code table by web fetch (50 KB limit, no troubleshooting section); browser fetch failed on config-h (proxy tunnel) and stalled on config-c. Records stay A.
- Improvement: none kept. Line length on a 1600 px window was measured in headless Chrome: content already capped at 680 px, about 57 characters per line at 16 px, so no change was needed.
- db_check OK, db_verify 0 mismatches. Expected column: V1977 A389 T32 C0 B0 N3.

## r108 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V1977 A389 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r109 (2026-11-30)
- SMA Sunny Tripower CORE1-US 49 records (manuals.sma.de/STPxx-US-41, Event messages) and SMA Sunny Boy US 59 records (manuals.sma.de/SBx1SPUS40, Event Messages): 108 V. Method: script finds the manual row of the same event number, checks the record name and each sentence appear in that row, and checks the manual row for sentences the record omits; then hand reading of every flagged record. CORE1: 3 fixed (801 missing sentence, two code labels wider than the manual). Sunny Boy US: 0 defects (unmatched text was only link text such as (see "Contact") that the page fetch strips; the records carry it). Manual rows not in the app are frozen, not added. Category is the app's own grouping. No device test.
- Improvement (search accuracy): codes 3403 and 3804 no longer return a CORE1 card (headless Chrome, brand smacore1: 3403 1 result before, 0 after; 3804 1 before, 0 after; 3404 and 3805 still 1). Comma code lists use the existing app range logic.
- db_check OK, db_verify 0 mismatches. Expected column: V2085 A281 T32 C0 B0 N3.

## r109 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2085 A281 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r110 (2026-11-30)
- SMA Sunny Island 110 records compared with the official SMA Sunny Island SI-12 manual, Event Messages table (manuals.sma.de/SI-12, 214 rows, page text complete to the end of the table): 110 V, 0 defects. Method: per record, the manual row of the same event number; name and each sentence searched in it (cross-reference link text removed on both sides), then each sentence of the row's Corrective measures part searched in the record (0 omitted), plus a check for non-manual labels (0). Manual rows not in the app are frozen, not added. Category is the app's own grouping. No device test.
- Improvement: none kept. Search was measured in headless Chrome for all 117 Sunny Island codes (first and last code of each range, brand smasi selected): 117 found, 117 in first place, so nothing to fix.
- db_check OK, db_verify 0 mismatches. Expected column: V2195 A171 T32 C0 B0 N3.

## r110 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2195 A171 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.
- r111 review: Fronius 96 compared, V2291 A75 T32 N3. Improvement: none kept this round (nothing measured).

## r111 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2291 A75 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r112 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2338 A28 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.
- r112 review: Huawei 47 compared, V2338 A28 T32 N3. Improvement: none kept this round (nothing measured).

## r113 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2363 A3 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.
- r113 review: Growatt SPF 25 compared, V2363 A3 T32 N3. Improvement: none kept this round (nothing measured).

## r114 (2026-11-30)
Re-check of older V: Sineng 15, Livoltek 28 vs manuals (side-by-side). 1 defect fixed. Counts V 2363 A 3 T 32 N 3 total 2401, db_verify 0 mismatches. Search measurement in headless Chrome (120 sampled no-code records searched by their own name): 119 found, 119 first; 2 misses were generic word "Warning" not an alias (expected). No improvement kept this round.

## r114 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2363 A3 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r115 (2026-11-30)
Search change (app.js, fuzzy name fallback): when no result, a phrase whose 2+ words (over 3 letters) all appear in a record name now matches. Headless Chrome, 113 sampled records searched by first 3 words of the name, no code: before found 81, top-1 67; after found 98, top-1 79. Fallback only runs when there was no result, so existing hits are unchanged. Not tested on a real phone.

## r115 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2363 A3 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r116 (2026-11-30)
Search change (app.js): when nothing else matched, a typed phrase of 10+ characters that appears inside a record name now matches it. Headless Chrome, same 113 records searched by first 3 words of name (no code): r114 found 81 / top-1 67; r115 found 98 / top-1 79; r116 found 107 / top-1 93. Remaining misses are prefixes shared by many records (Kostal 1, SolarEdge 5). Only runs when there was no result. Not tested on a real phone.

## r116 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2363 A3 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r117 (2026-11-30)
New brand KSTAR E4KT/E5KT/E6KT hybrid (50 records, data22.js) from the official KSTAR manual (sections 7.3.1 and 7.3.2). Method: every name and step line checked against the manual text by script (0 of 50 unmatched), merged table rows checked on rendered pages 124-128. Headless Chrome: brand appears in the selector; searches F07 (code, brand picked), W11 (text, brand picked), "kstar E5KT F13" and "KSTAR W08" (no brand picked) each returned the right record as the only result. MIN_RECORDS raised to 2451. V 2413, A 3, T 32, N 3, total 2451. Not tested on a real phone or device.

## r117 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2413 A3 T32 C0 B0 N3. Headless Chrome UI spot checks passed (A badge shown for matched records, N kept for unmatched). No real-phone test.

## r118 (2026-11-30)
- Re-checked Anern 37 and SAJ 37 against official manuals by script and by reading (no data change). Dashboard fix: dev-data.json regenerated by devgen.py; checked by reading the regenerated file and comparing live files with the repo. No headless Chrome UI test of the app this round (the boilerplate line earlier in this entry about UI spot checks did not apply). No real-phone test.

## r119 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2413 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r120 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2413 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r121 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2444 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r122 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2444 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r123 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2444 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r124 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2444 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r125 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2565 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r126 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2565 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r127 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r128 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r129 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r130 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r131 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r132 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r133 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r134 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r135 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r136 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r137 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r138 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r139 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r140 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r141 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r142 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r143 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r144 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r145 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r146 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r147 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r148 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r149 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r150 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r151 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r152 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r153 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r154 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r155 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r156 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r157 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r158 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r159 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r160 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r161 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r162 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r163 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r164 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r165 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r166 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r167 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r168 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r169 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r170 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. ci_checks CI OK. Dates of older entries corrected from git history (see changelog 2.140).

## r171 (2026-11-30)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r172 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r173 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r174 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r175 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r176 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r177 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r178 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r179 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. UI checks, if any, are listed in the changelog entry for this round. No real-phone test.

## r180 (2026-12-01)
- db_check OK, db_verify 0 mismatches. Verification column: V2690 A3 T32 C0 B0 N3. Real service-worker update test old r179 to new r180: 5 of 5 PASS (new build shown after one reload, old cache deleted, 2728 records load, offline reload works), exit 0. No real-phone test.

## r181 (2026-12-01)
- mobile_emul_test.js on live r180 before the fix: 72 of 72 checks PASS per run, 1 WARN per device (28x28 px close button of the first-run card). Devices: 360x640 DPR3 Android UA, 390x844 DPR3 iPhone UA, 768x1024 DPR2 iPad UA, touch emulation. Checks: 5 tabs by touch tap, typed search, photo upload with consent notice, orientation change, offline reload. This is headless Chrome emulation, not real hardware: no real camera, no real touch screen, no real phone.
- sw_update_test.js old r180 to new r181: 5 of 5 PASS, exit 0.
- Retrieval measured on 727 synthetic queries: P@1 0.945, Hit@3 1.0, MRR 0.972, not found 0. db_check/db_verify unchanged (no data change).

## r182 (2026-12-01)
- sw_update_test.js old r181 to new r182 5 of 5 PASS. mobile_emul_test.js on the live site after release is reported in the chat and the changelog entry. Emulation only, no real phone.

## r195 (2026-12-03)
- cause_page_test.js (new, headless Chrome, local server, database loader path): 13 of 13 sampled records show their manufacturer cause read from inverterfix.db, 11 of 11 show the manual page, 9 of 9 records without a cause show no cause block, 1 of 1 number-only query has every card badged "رقم بس — مش مؤكد". Negative control: the same test against r194's app.js (new loader only) fails 3 of 4 categories (0/13, 0/11, 0/1); with r194's loader it refuses to run because no record carries a cause.
- search_test.js regression on r195: exact 122/122, name-only 69/69, negative 10/10, cross-brand 60/60.
- No data change: V2693 A3 T32 C0 B0 N0. No real-phone test.
- ai_multicode_test.js (new, headless Chrome, worker replies faked by interception): 7 of 7 PASS - the review card shows a second code with its own "شخّص الكود ده" button, the confirm button is disabled under low confidence until the review box is ticked, choosing the extra code diagnoses it, a high-confidence reply is not gated, 0 JS exceptions. Negative control on d39fe09 (increment 1 only): 3 of 7 fail. Nothing real was sent to the worker.
- Regression after increment 2: ai_error_test.js 10/10, cause_page_test.js 0 failing, search_test.js 122/122 + 69/69 + 10/10 + 60/60.
- i18n_cover_test.js (new): English mode, all five tabs plus the open analytics panel, fault cards and manual text excluded: 0 unexpected Arabic strings, PASS. Negative control on the increment-2 build: 25 unexpected strings, FAIL. i18n_test.js 10/10 on the same build.
- load_order_test.js (new): the database request starts before sql.js finishes (db 102 ms, sql.js ends 128 ms), app loads 2728 records with 737 causes: 4/4 PASS. Negative control on r194: db starts at 136 ms after sql.js ended at 104 ms, FAIL. load_timing.js medians: r194 322-330 ms, this build 335-380 ms (noise dominates on a local server).

### 2026-12-04 seg7_baseline.py (synthetic, not a device or photo test)
- seg7_baseline.py --check: SEG7 BASELINE CURRENT (fixed seed 20261204, 20 trials per glyph per level). Clean 500/500; dead-segment levels 409/500 and 350/500; negative control (wrong sampling places) 0.0000.
- ocr_fix_test.js now runs in ci-browser-extra: 5/5.

### 2026-12-04 r197 ocr_fix_test.js 9/9 (worker replies faked)
- New: 0107 offers 0101; 219 offers 215 before 213 (DB record count); 5099 shows 3 of 5; 6823 offers none. Control r196: 3 of 9 fail. search_test 0 failing; i18n_cover 0 unexpected; ai_error_test 10/10.

## r198 (Release 2.168) search tie-break for series-named queries
- Retrieval (synthetic code lookup, headless Chrome, n=727): Hit@3 1.0 unchanged; P@1 0.945 to 0.975; MRR 0.972 to 0.988; not top-1 40 to 18. The remaining 18 are shared codes across sibling series, shown together on purpose. Control: r197 build gives 0.945 on the same queries.
- search_test.js 0 categories failing, ocr_fix_test.js 9/9, ai_error_test.js pass, i18n_cover_test.js 0 unexpected. No real-phone test, no real-photo test.

## r201 (Release 2.171) Huawei 5 records T to V, 2088 repair
- Word-for-word check (code, name, fix text, whitespace-insensitive, "Cause ID n:" labels stripped) against the official topic pages: 5 of 5 pass on the new database (2104: 66 official lines, all 11 cause blocks). Control: the same check on the r200 database fails 2088 (the split "0." / "01 A" text is flagged), 4 of 5 pass.
- db_verify 0 mismatches; V 2705 to 2710, T 20 to 15. Cache inv-v261, build r201.
- Not a device test.
