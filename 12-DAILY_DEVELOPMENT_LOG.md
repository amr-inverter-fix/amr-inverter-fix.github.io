## 2026-12-03 (r196) - Phase 4: one-tap DB-verified code alternatives on the photo read

When the AI reads a code that is not in the database, the confirm screen now offers alternatives that already exist in the manual database, built only from single letter/digit confusions the app already warns about (O/0, I/1, S/5, B/8, Z/2). Nothing is substituted automatically: the card keeps showing the text as read, each alternative is a button the user taps, and every offered code is checked against the database first, so no code is invented. Example from real data: a read of O90008 offers 090008 (both are checked against the DB).

Tests: ocr_fix_test.js 5/5 on this build with the worker replies faked (misread offers the DB code, the card keeps the raw text, tapping the fix moves the confirm to the DB code, an existing code offers nothing, an unknown code with no DB neighbour offers nothing); the r194 build fails the first check. i18n coverage: 0 unexpected Arabic strings in English mode. ai_error_test.js 10/10 unchanged.

# Daily development log

One entry per cycle: analysis, plan, what was done, tests, review. Honest numbers only.

## 2026-11-29 round r28 (Release 1.8)
- Done: Livoltek (28) and Sineng (15) named faults from official manuals (data9.js, data10.js), keyword fix for both brands (3 wrong results fixed in a UI test). Skipped: ZCS Azzurro HYD manual uses the same ID01.. codes as the existing Sofar HYD records, not added as a duplicate. Next: Sigenergy (official alarm list), other brands on manufacturer domains.

## 2026-11-29 round r27 (Release 1.7)
- Done: Hypontech HES series 22 codes (data8.js), brand keyword fix for Hypontech/Solinteg (3 wrong results fixed in a UI test). Ingeteam checked: alarm tables are not in the current manuals (separate guide, source domain not confirmed as the manufacturer), skipped. Zeversolar manuals found only on reseller domains, skipped. Next: more brands with manuals on the manufacturer's own domain.

## 2026-11-28 round r26 (Release 1.6)
- Done: Solinteg MHT, 29 named faults from the official manual (data7.js), 1860 records, 46 brands. Next: Ingeteam, Zeversolar, Hypontech HHT (needs translation check).

## 2026-11-28 round r25 (Release 1.5)
- Done: new brand Hypontech HPS-9000~10000 Pro, 21 official codes (data6.js), 1831 records, 45 brands. Tests: 5 run, 5 passed. Next: more brands with official English manuals (Ingeteam, Solinteg, Zeversolar candidates), Hypontech HHT series after translation check.

## 2026-11-28 cycle 1b (Release 1.3, build r23)
- Done: verification-state badge (verif.js). Tests: 6 run, 6 passed. Next: fresh automatic check of all brands against official PDFs.

## 2026-11-28 cycle 1 (Release 1.2, build r22)
- Analysis: 237 without code = named faults; 6 duplicates = 5 Fault/Warning pairs + 1; Deye W-codes absent from official manuals; Deye US/AM2 manual has 28 codes not modelled as a series.
- Done: data5.js (Deye US/AM2, 28 codes), db_check pair logic, dev.html note. Not done: verification statuses (large, needs owner decision), decimal-point bug (no description found).
- Tests: 7 run, 7 passed. Not tested: real phone, real inverter.

## 2026-11-28 (Release 1.1, build r21)
- Analysis: owner reported no reaction on the Capture tab, then a frozen page, a broken card on a 360px phone, a poor PDF report and a print dialog printing the whole page.
- Done: see CHANGELOG.md.
- Tests: 23 run, 22 passed, 1 failed and fixed. Details in TEST_REPORT.md.
- Self review: accuracy of reading is unchanged from the 18-photo regression (9 of 18 read automatically, 0 wrong codes). The speed of the first read is about 3 s on desktop. Stability improved (the frozen-page cause is only suspected, not reproduced). Database coverage unchanged. Privacy: no photo is stored in the repo; the captured image stays in browser memory.
- Honest gaps: no real-phone test; print dialog behavior on the owner's phone unverified; AI read daily limit hit during testing.

- Process (19:07): owner approved the dev-branch workflow. Branches `dev` and `stable-r20` created, publish and merge rules in HANDOFF.md.

- r29 (02:35): Sigenergy added from the official Alarm list (45 records, 1970 total, 50 brands). Brand keywords added and tested through the page UI. db_verify 0 mismatches. Not tested on a real phone.

- r30 (03:40): GoodWe hybrid ET/ES app codes added from the official Troubleshooting Guide (28 records, 1998 total, 51 brands). Keywords added and tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r31 (04:40): Anern IP65 hybrid added (37 records, 2035 total, 52 brands) from the official manual. Keywords tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r32 (05:40): Tigo EI Inverter added (25 records, 2060 total, 53 brands) from the official help article. Keywords tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r33 (06:40): SAJ Sununo Plus added (37 records, 2097 total, 54 brands). Aliases fix tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r34 (07:40): FIMER PVS-330-TL added (42 records, 2139 total, 55 brands) from the official alarm manual. Keywords tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r35 (08:40): EG4 12kPV added (38 named faults/alarms, 2177 total, 56 brands) from the official troubleshooting guide. Keywords tested via page UI. db_verify 0 mismatches. Not tested on a real phone.

- r36 (08:50): 57 records N -> A (Victron, SMA, KOSTAL official pages, code+name text match). N now 813. db_verify 0 mismatches. Not tested on a real phone.

- r37 (09:00: 144 records N to A (SolarEdge, Delta official documents, code+name text match).): x N now 669. db_verify 0 mismatches. Not tested on a real phone.

- r38 (09:05: 19 records N to A (Growatt, Sungrow official documents).): x N now 650. db_verify 0 mismatches. Not tested on a real phone.

- r39 (09:15: Fronius GEN24 added (7 records, 2184 total, 57 brands).): x N now 650. db_verify 0 mismatches. Not tested on a real phone.

- r40 (09:25: SMA Sunny Island added (110 records, 2294 total, 58 brands).): x N now 650. db_verify 0 mismatches. Not tested on a real phone.

- r41 (09:35: SMA Sunny Tripower CORE1-US added (49 records, 2343 total, 59 brands).): x N now 650. db_verify 0 mismatches. Not tested on a real phone.

- r42 (09:42: SMA Sunny Boy US added (59 records, 2402 total, 60 brands).): x N now 650. db_verify 0 mismatches. Not tested on a real phone.

- r43 (09:15: 116 N to A from full official PDFs (EPEVER UP-Hi, SRNE, Steca).): x N now 534. db_verify 0 mismatches. Not tested on a real phone.

- r44 (09:23: Fronius review: 89 N to A, 10 names fixed, 457 corrected, source URL corrected.): x N now 445. db_verify 0 mismatches. Not tested on a real phone.

- r45 (09:29: Steca review: 21 N to A, corrupted record 0A0174 repaired.): x N now 424. db_verify 0 mismatches. Not tested on a real phone.

- r46 (09:41: MUST review: 43 N to A, names of 07/57/58 corrected.): x N now 381. db_verify 0 mismatches. Not tested on a real phone.

- r47 (09:47: Schneider review: 30 N to A.): x N now 351. db_verify 0 mismatches. Not tested on a real phone.

- r48 (09:53: REFUsol review: 22 N to A.): x N now 329. db_verify 0 mismatches. Not tested on a real phone.

- r49 (10:03: Deye review: 25 N to A.): x N now 304. db_verify 0 mismatches. Not tested on a real phone.

- r50 (10:12: r50 Afore review, 16 N to A, A33 range fixed): x N now 288. db_verify 0 mismatches. Not tested on a real phone.

- r51 (10:22: r51 CPS review, 15 N to A): x N now 273. db_verify 0 mismatches. Not tested on a real phone.

- r52 (10:30: r52 Delta review, 14 N to A): x N now 259. db_verify 0 mismatches. Not tested on a real phone.

- r53 (10:36: r53 Studer review, 8 N to A): x N now 251. db_verify 0 mismatches. Not tested on a real phone.

- r54 (10:42: r54 Solplanet review, 7 N to A, 61/62 text fixed): x N now 244. db_verify 0 mismatches. Not tested on a real phone.

- r55 (10:49: r55 ABB review, 5 N to A): x N now 239. db_verify 0 mismatches. Not tested on a real phone.

- r56 (10:55: r56 APsystems review, 4 N to A, 1 kept N): x N now 235. db_verify 0 mismatches. Not tested on a real phone.

- r57 (10:58: r57 EPEVER IPower review, 5 N to A): x N now 230. db_verify 0 mismatches. Not tested on a real phone.

- r58 (11:06: r58 Enphase/Solis/KACO/SMA/SRNE review, 21 N to A): x N now 209. db_verify 0 mismatches. Not tested on a real phone.

- r59 (11:12: r59 Axpert+SolarEdge review, 2xE duplicate removed (logged), 2xF fixed, MIN_RECORDS 2401): x N now 203. db_verify 0 mismatches. Not tested on a real phone.

- r60 (11:20: r60 FoxESS/SolaX/Megarevo/Growatt SPH review from supplied manual text, 164 N to A, Megarevo 42 name fixed): x N now 39. db_verify 0 mismatches. Not tested on a real phone.

- r61 (11:25: r61 Hoymiles 2 N to A; GoodWe 2 stay N): x N now 37. db_verify 0 mismatches. Not tested on a real phone.

- r62 (11:35: r62 Felicity 27 N to A from page images, 4 text fixes): x N now 10. db_verify 0 mismatches. Not tested on a real phone.

- r63 (11:36: r63 Growatt XH 3 and INVT 2 N to A): x N now 5. db_verify 0 mismatches. Not tested on a real phone.

- r64 (11:38: r64 Victron 2 N to A): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r65 (12:44: r65 Sol-Ark 33 B to A): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r66 (12:50: r66 Huawei 47 T to A from official support site, 13 names, 38 steps from the page): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r67 (12:57: r67 SOFAR 59 T to A, ID73/74 swap fixed, ID07 and ID82 remedies fixed): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r68 (13:02: r68 Axpert 10 and SolarEdge 2xE C to A, 4 Axpert remedies from the manual table): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r69 (19:50: r69 FoxESS 70 A to V (word for word check against manual v1.6)): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r70 (20:00: r70 SolaX G2 38 A to V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r71 (20:50: r71 Megarevo 41 steps rewritten to the manual, A to V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r72 (21:10: r72 scope lines for 14 Huawei PCS records and 12 old SolaX X3 records): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r73 (21:55: r73 Growatt SPH 15 and Felicity 27 A to V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r75 (00:34: r75 V review Kostal, SolarEdge, Studer): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r76 (00:50: r76 V review ABB): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r77 (00:58: r77 offline fix, review findings): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r78 (01:05: r78 SRNE rewrite and V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r79 (01:10: r79 Steca V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r80 (01:25: r80 Delta V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r81 (01:32: r81 INVT V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r82 (01:42: r82 REFUsol V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r83 (01:52: r83 Hoymiles V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r84 (02:03: r84 KACO V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r85 (02:12: r85 CPS 15 and Solplanet 11 V, index.html meta description and noscript): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r86 (02:24: r86 EPEVER 5 and Enphase 5 V, one Enphase fix): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r87 (02:32: r87 EPEVER UP-Hi 30 V, reduced-motion css): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r88 (02:44: r88 Afore 28 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r89 (02:55: r89 Solis 27 V, 1 defect fixed): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r90 (03:03: r90 APsystems 4 V, input attributes): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r91 (03:15: r91 GoodWe 17 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r92 (03:25: r92 Victron 25 V, focus ring): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r93 (03:36: r93 Schneider 30 V, touch targets): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r94 (03:46: r94 Deye 25 V, enterkeyhint): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r95 (03:56: r95 Growatt XH 23 V, skip link): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r96 (04:08: r96 Axpert 28 V, touch-action): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r97 (04:18: r97 Sol-Ark 33 V, text-size-adjust): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r98 (04:26: r98 SOFAR 59 V, V1626 A740 T32 N3, format-detection meta): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r99 (04:38: r99 Studer 32 V, scroll-padding-bottom): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r100 (04:48: r100 Must 43 V, scroll-behavior): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r101 (04:59: r101 Growatt 18 V, accent-color): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r102 (05:09: r102 EG4 38 V, text-wrap pretty): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r103 (05:20: Sunsynk 28 V, tabular-nums): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r104 (05:35: Deye US 28 V, forced-colors): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r105 (05:42: Lux 38 V, prefers-contrast): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r106 (05:52: Sungrow 58 V, contrast borders): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r107 (06:05: FIMER 42 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r108 (06:20: SMA 26 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r109 (06:35: SMA CORE1 49 + SB-US 59 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r110 (06:45: SMA Sunny Island 110 V): x N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r111 (06:52: Fronius 96 V, 2 fixed. No non-data improvement kept this round.): Fronius review r111 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r112 (07:03: Huawei 47 V, 28 corrected. No non-data improvement kept this round.): Huawei review r112 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r113 (07:16: Growatt SPF 25 V, 0 defects. No non-data improvement kept this round.): Growatt SPF review r113 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r114 (07:31: r114 re-check Sineng 15 and Livoltek 28, 1 fix, no improvement kept): Re-check Sineng and Livoltek, 1 fix N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r115 (07:42: r115 Hypon recheck 0 defects, name-phrase search improved 81 to 98 of 113): Hypontech HPS re-check, search by name phrase N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r116 (07:50: r116 Hypones recheck 0 defects, phrase search 98 to 107 of 113): Hypontech HES re-check, phrase search N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r117 (08:05: r117 new brand KSTAR 50 records V): New brand KSTAR (50 records) N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r118 (08:35: dashboard fix): dev dashboard now regenerated from the database and changelog on every release N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r119 (08:40: dashboard counts): dev dashboard: test counts and improvements list regenerated too N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r120 (08:45: SAJ labels): SAJ 3 name labels aligned to the manual N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r121 (09:03: r122 Alpha ESS 31 added, V 2444): Alpha ESS SMILE-T10 added (31 codes) N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r122 (09:17: r123 search tie-break, ae 56 queries top-1 50 to 54, control 113 unchanged): Search tie-break: longer matching alias or name ranks first N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r123 (09:25: r124 result count note, 5 checks no overflow): Result count note when more than 8 matches N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r124 (09:36: r125 single-digit code in sentence, 44 to 132 of 132): Single-digit codes found inside a sentence N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r125 (09:52: r126 zcs added, prefixed-code search): Zucchetti ZCS brand and ID-style code search N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r126 (10:06: r127 spaced alias search): Spaced and camel-case name aliases N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r127 (10:32: r128 zcs1ph added): Zucchetti ZCS 1-phase HYD3000-HYD6000-ZP1 brand N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r128 (11:10: r129 spelling correction): Spelling correction in search N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r129 (11:30: r130 filler-word retry): Search ignores filler words N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r130 (11:41: r131 word-order-free name match): Search matches name words in any order N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r131 (11:54: r132 brand word in text): Brand typed in the search text N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r132 (12:12: r133 half-typed word): Search with a half-typed last word N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r133 (12:33: r133b underscore codes): Underscore-separated codes in search N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r134 (12:57: r134 brand typo): Misspelled brand names in search N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r135 (13:15: header layout): Header layout on small screens N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r136 (13:25: brand toggle + card header): Collapsible brand picker and result card header N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r137 (13:36: layout widths): Wider desktop layout and small-screen hero N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r138 (13:56: card stage 3): Result card: trust badge, step timeline, action row N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r139 (14:17: empty state): Empty state and dark-theme contrast N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r140 (14:27: OCR removed): Remove OCR N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r141 (14:40: report cleanup): Report cleanup N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r142 (14:45: phase B step 1): Data integrity step 1 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r143 (14:55: ci step 1): CI pipeline step 1 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r144 (15:08: db schema v2): DB schema v2 N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r145 (15:27: search fix): Search fix and fixed test set N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r146 (15:52: update and offline test): Update and offline test, load timing N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r147 (16:17: tap targets): Tap targets and tab label size N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r148 (16:25: 2.118 status dots as CSS circles; ui_matrix 50 views clean, cdpn4 107/93, db_verify 0 mismatches.): Status dots as CSS circles N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r149 (16:42: 2.119 consent notice and list spacing; ai_consent_test 14/14, ui_matrix 50 views clean incl. gap check, cdpn4 107/93, db_verify 0 mismatches.): Consent before AI send and list spacing N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r150 (17:02: 2.120 test hardening for CI; ai_consent_test 14/14 local, db_verify 0 mismatches.): CI browser tests hardened N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r151 (17:31: 2.121 photo report and chooser dot option): Photo test report plus decimal-point choice in the number chooser N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r152 (17:46: 2.122 conflict report): Conflict report and CI conflict check N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r153 (17:56: 2.123 xss test and N warning): Hostile input test and clearer N warning N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r154 (18:08: 2.124 confirmed vs approximate): Confirmed and approximate results separated N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r155 (18:27: 2.125 similar-code test): Similar-code test N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r156 (18:31: 2.126 checklist correction): Checklist correction N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r157 (19:59: 2.127 dashboard CI card): Dashboard shows last real CI run N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r158 (20:19: 2.128 CI gate): CI gate on main N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r159 (20:30: 2.129 CI wait): CI test start-up wait N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r160 (21:50: 2.130 source manual version/date): Manual version and date per source N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r161 (22:01: 2.131 cover versions): More source versions from PDF covers N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r162 (22:13: retrieval metrics regenerated): retrieval metrics regenerated N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r163 (22:29: retrieval metrics corrected): retrieval metrics correction N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r164 (22:38: row 7 corrected): checklist row 7 correction N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r165 (22:48: perf measured): performance measurement N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r166 (22:58: slowest queries found): slowest search queries identified N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r167 (23:06: privacy review): privacy review, consent text fix N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r168 (23:18: hostile file test): hostile file test, undecodable files no longer uploaded N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r169 (23:27: db_quality_current): current data-quality report generated N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r170 (23:39: release tools in repo): release tools moved into the repo N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r171 (23:50: AI error test): AI error message test N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r172 (00:43: source re-check): Source re-check with a second fetch method N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r173 (00:58: extra CI tests): Extra browser tests in CI N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r174 (01:03: CI test wait fix): Make the new CI tests wait for the page N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r175 (01:16: CI result recorded): Record CI result of the extra tests N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r176 (01:34: unified report entry point): Unified non-destructive report check N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r177 (01:58: unified retrieval measurements): Retrieval reports through unified generation N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r178 (02:14: DB metadata verifier fix): Verify generated DB metadata N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r179 (02:55: SW regression exit-code fix): Fail SW test when an assertion fails N now 3. db_verify 0 mismatches. Not tested on a real phone.

- r180 (11:45: manual version for Hoymiles and KSTAR, release procedure in repo): manual version on 35 of 64 sources, 1633 records. db_verify 0 mismatches. Real update test r179 to r180 5/5. Not tested on a real phone.

- r181 (12:20: no-notes release, emulated phone and tablet pass): removed limit, debug and status notes from the app screens, 28 px close button now 32 px, mobile_emul_test.js added to the repo. Data unchanged. Real update test r180 to r181 5/5. Emulated devices only, not tested on a real phone.

- r182 (12:47: second no-notes pass): removed footer status line with cache name and file count, footer fault count line, internet note in photo tips. Data unchanged. Not tested on a real phone.

## 2026-12-02 (later) - Phase 2a landed, Phase 2b started (SOFAR)
- Phase 2a complete: dedup guard in consistency_check.py (negative control passed); verif.js cleaned (88 stale keys); 3 N records now V (GoodWe DT/SDT Wi-Fi module + No display per manual sec 6 p28-29; APsystems DS3 startup blinks per DS3 APAC Rev 1.5 sec 6.1.1 p15); reports regenerated; zero true duplicates confirmed (axpert brand+code groups are legit Fault/Warning pairs).
- inverterfix.db rebuilt: 2728 records, V 2693 / A 3 / T 32 / N 0, db_verify 0 mismatches. Binary committed via new CI utility .github/workflows/build-db.yml (web binary upload kept failing HTTP 400; workflow rebuilds from canonical data + verifies + commits).
- Phase 2b started: new fault_meta.json overlay fills faults.model / faults.source_page / faults.cause (db_build.py + db_verify.py extended; unknown overlay source/code fails the build = negative control). Brand 1 SOFAR HYD 3-6K-EP: all 139 records got model = HYD 3-6K-EP and source_page 83-90 (manual Issue 20 1.2025, Table 7-1; printed page = PDF page - 4, footers verified). cause left empty: Table 7-1 has no cause column.

## 2026-12-02 (Phase 2b) - KOSTAL filled; CI db pipeline hardened
- Brand 2 KOSTAL PIKO IQ / PLENTICORE G1/G2 (129 records): model = PIKO IQ / PLENTICORE G1/G2, source_page 7-17 (Event list 2025, section 4 Event codes; footer printed page = PDF page). cause empty: the manual's Description/possible cause text is already the record name.
- retrieval_report.py: inputs_fingerprint now hashes canonical db CONTENT (sorted rows) instead of raw sqlite bytes, so byte-different but content-identical CI/local builds no longer false-flag retrieval_metrics.json as stale. Negative controls: content-equal dbs match, content-different dbs differ.
- build-db.yml: concurrency group + pull --rebase with 3 push retries (the fault_meta.json run had failed on a push race with a same-minute text commit).

## 2026-12-02 - Phase 2b brand 3: ZCS 1-phase (zcs1ph, 125 records)

- fault_meta.json: model "1PH HYD3000-HYD6000-ZP1" + source_page for all 125 records, from the official ZCS Azzurro User's Manual 1PH HYD3000-HYD6000-ZP1 Rev. 1.0, section 12 Troubleshooting (ID No./Name/Solution table), printed pp. 128-135 (PDF 129-136; footer "N/193" verified on all 8 table pages: printed = PDF - 1).
- Note: the 31 ID8xx alarm codes appear in the manual with a space ("ID 801"); matched and mapped to printed pp. 134-135.
- cause left empty for all 125: the manual table has no cause column (ID/Name/Solution only). No invented values.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32).
- Progress: 3 of 64 sources complete (sofarep 139, kostal 129, zcs1ph 125 = 393 records with model+page).

## 2026-12-02 - Phase 2b brand 4: ZCS 3-phase (zcs, 121 records)

- fault_meta.json: model "3PH HYD5000-HYD20000-ZSS" + source_page for all 121 records, from the official ZCS Azzurro User's Manual 3PH HYD5000-HYD20000-ZSS Rev. 1.4, section 6 Troubleshooting (Code/Name/Description/Solution table), printed pp. 229-236 (PDF 230-237; footer "N/287" verified on all 8 table pages: printed = PDF - 1).
- Trap avoided: ID001/ID005/ID042 also appear in a section 3.3.3 event-list display example (PDF p. 220); pages mapped from the troubleshooting table only.
- cause left empty for all 121: the table has no cause column (Description is the error text, not a cause). No invented values.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 4 of 64 sources complete (sofarep 139, kostal 129, zcs1ph 125, zcs 121 = 514 records with model+page).

## 2026-12-02 - Phase 2b brand 5: SolarEdge (solaredge, 119 records)

- fault_meta.json: model "Residential Inverters (single and three phase)" + source_page for all 119 records, from the official SolarEdge Inverters Error Codes and Troubleshooting guide v1.3 (November 2026), Table 5 Residential Inverters Error Codes List (Error Code/Description/Troubleshooting), printed pp. 9-30 (PDF 11-32; footer "All rights reserved. N" verified on 10 table pages: printed = PDF - 2).
- Access note: knowledge-center.solaredge.com sits behind Cloudflare; the official PDF was fetched through an interactive browser session on the same origin (444,085 bytes, valid PDF, 61 pages).
- cause left empty for all 119: the table has no cause column (Description is the error text, not a cause). No invented values.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 5 of 64 sources complete (sofarep 139, kostal 129, zcs1ph 125, zcs 121, solaredge 119 = 633 records with model+page).

## 2026-12-02 - Phase 2b brand 6: SMA Sunny Island (smasi, 110 records)

- fault_meta.json: model "SUNNY ISLAND 4.4M / 6.0H / 8.0H" for all 110 records, from the official SMA SUNNY ISLAND 4.4M / 6.0H / 8.0H Operating manual (manuals.sma.de/SI-12), "Event Messages" table (Event number | Message, cause and corrective measures). All 110 db codes verified present in the table (range codes appear as "504 to 505").
- HTML manual: no printed pages exist, so source_page is left empty for this source (honest gap, no invented numbers). cause left empty: the cause text is inside the same table cell as the message and corrective measures, not a separate column.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 6 of 64 sources complete (743 records with model evidence; 633 of those also have manual page numbers from PDF sources).

## 2026-12-02 - Release 2.164: result-card actions layout fix (owner-reported bug)

- Owner screenshot (13:19) from live: action buttons as vertical letter-stacked columns, full-height green WhatsApp bar, overlapping text.
- Cause: "design system v2" rules at the end of style.css (.cacts{flex-wrap:nowrap}, flex basis 110px) override the r15 mobile fix (wrap, 140px) by source order. Opening the ... menu stretches both buttons to the menu height and squeezes them under one word per line.
- Fix: 3 corrective rules appended to style.css restoring the approved r15 layout. No HTML/text/colour change.
- Reproduced broken on live in emulated 360x740 touch Chrome (cacts 299x346, buttons 67x346); after fix: buttons 146x44, menu own row, menu buttons 147x44. Negative control: removing the fix rules reproduces the broken numbers. Before/after phone screenshots dark+light attached to the parent report.
- Build bumped r194 (sw inv-v254). Phase 2b brand 6 (smasi) shipped in the same release.

## 2026-12-02 - Phase 2b brand 7: Fronius Symo / Eco (fronius, 89 records)

- fault_meta.json: model "Fronius Symo / Fronius Eco" for all 89 records, from the official Fronius Symo / Fronius Eco Operating Instructions e-Manual (manuals.fronius.com/html/4204101909/en.html, document version 044-17072025), chapter "Status diagnostics and troubleshooting", tables "Class 1/3/4/5/6/7 status codes" (Code | Description | Behaviour | Remedy) plus the Class 10-12 range 1000 - 1299. All 89 db codes verified present in the tables (ranged keys as "701 - 704", combined keys as "426, 428"). Names compared record-by-record: 89/89 match (3 manual cells have missing spaces in the HTML source only, content identical). Fix texts compared against Behaviour + Remedy: all remedy clauses covered.
- HTML e-Manual: no printed pages exist, so source_page is left empty for this source (honest gap, no invented numbers). cause left empty: the tables have no separate cause column.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 7 of 64 sources complete (832 records with model evidence; 633 of those also have manual page numbers from PDF sources).

## 2026-12-02 - Phase 2b brand 8: ABB / FIMER UNO-DM-TL-PLUS (abb, 80 records)

- fault_meta.json: model "UNO-DM-1.2/2.0/3.0/3.3/4.0/4.6/5.0-TL-PLUS" + source_page for all 80 records (CORRECTED same day: the entry first used key "source_page" but db_build.py reads key "page", so pages were silently dropped in the first commit; found and fixed in the brand-9 cycle below), from the official UNO-DM-1.2/2.0/3.0/3.3/4.0/4.6/5.0-TL-PLUS string inverters Product manual EN-Rev F (M000036FG, footer "EFFECTIVE 21/05/2019", fimer.com), chapter 8 Maintenance, table "Alarm Messages of the Inverter" (Code on display / Error message / Signal | Name of Alarm and Cause | Solution), printed pp. 173-181. Printed page = PDF page (offset 0; footers verified on every table page and the TOC).
- All 80 db codes verified present in this table only: 50 E-codes, 25 W-codes, 5 no-code messages (R-Iso Low / Ground Fault, SET COUNTRY / NO NATION, Missing Grid, Memory fail, Waiting Sun). Codes E029-E034 also appear in a display-menu example elsewhere in the manual - ignored, mapped from the alarm table only. The manual prints some codes in this table without the leading dash (e.g. " E046"). Names and solutions compared record by record (spot-checks: E023 "0.5% of normal operating current", E025 "1Mohm / not visualised on display", W002, W004, W005, W058, E013, E014, E017, E036, E007, W026 all match).
- cause left empty: the cause text is inside the combined "Name of Alarm and Cause" column, not a separate column. No invented values.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 8 of 64 sources complete (912 records with model evidence; 713 of those also have manual page numbers).

## 2026-12-02 - Phase 2b brand 9: Fox ESS H1(G2)/AC1(G2) (foxess, 70 records) + abb page-key fix

- fault_meta.json: model "H1(G2) / AC1(G2)" + source_page for all 70 records, from the official Fox ESS H1(G2)/AC1(G2) SERIES user manual V1.6 (pk.fox-ess.com), section 9.1 Alarm List (Fault Code | Solution), printed pp. 39-45 (printed = PDF - 3; footers verified on every table page and the TOC). Faults have names, no numeric codes.
- All 70 db records verified present in the list; names and solutions compared record by record. Naming difference kept and documented: the manual's name is "Bat Relay Short", the db record is "Bat Relay Short Circuit" (same fault; db name unchanged, record mapped to the manual entry). cause left empty: no cause column.
- Pipeline fix in the same cycle: (1) abb brand-8 entry used key "source_page" but db_build.py reads "page", so all 80 abb pages were silently dropped on dev - the abb entry above is corrected and pages are now applied. (2) foxess records have empty codes, so fault_meta records can now be keyed "name:<exact record name>"; db_build.py validates them against real record names and db_verify.py checks them the same way. Negative control: a bogus name key fails the build (tested).
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); dev db confirmed with 80/80 abb pages and 70/70 foxess pages+model; consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 9 of 64 sources complete (982 records with model evidence; 863 of those also have manual page numbers).

## 2026-12-02 - Phase 2b brand 10: Huawei SUN2000MB (huawei, 64 of 67 records)

- fault_meta.json: model "SUN2000MB" for all 67 records (3 T records keep their older copy), from the official Huawei Inverter Alarm Reference, SUN2000MB Smart PV Controller (support.huawei.com/enterprise/en/doc/EDOC1100345192), Issue 14 (2026-06-15), topic update date 2026-07-14. HTML doc center: no printed pages exist, so source_page is left empty for this source.
- support.huawei.com is behind Akamai: read through an interactive browser session (config-b; config-h got Access Denied), all 67 alarm topics fetched via the doc center's own content API in-page.
- 64 of 67 db codes verified present in this edition. Codes 2105/2106/2107 are not in this edition: they keep the older Issue 01 copy and stay T (unchanged). Names match except documented differences: 2032 db "Grid Failure" vs manual "Grid Failed", 2063 db "Overtemperature" vs manual "Temperature High", case-only on 2003 and 2021. cause left empty: the manual's Possible Cause is per Cause ID sub-rows, not one cause per alarm.
- Content issue found, reported to parent, records NOT rewritten: 14 records carry a stale "different document, not confirmed for SUN2000" note that this official SUN2000MB reference contradicts for 11 of them (2004, 2005, 2032, 2036, 2038, 2040, 2061, 2077, 2088, 2089, 2104); 5 more records are pointer-only to Issue 01 (2003, 2021, 2067, 2068, 2103). A fix-text update from this reference is proposed.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Reports regenerated in the same cycle.
- Progress: 10 of 64 sources complete (1049 records with model evidence; 863 of those also have manual page numbers).

## 2026-12-02 - Huawei fix-text rewrite: 16 records from the official SUN2000MB reference (parent-approved)

- Source: Huawei Inverter Alarm Reference, SUN2000MB Smart PV Controller (support.huawei.com/enterprise/en/doc/EDOC1100345192), Issue 14 (2026-06-15), topic update date 2026-07-14. New fix text is the manual's own Suggestion text, verbatim (145 new steps across 16 records; automated check: every step appears verbatim in the official topic text; negative control: a sentence not in the manual is correctly flagged).
- Reason per record: 11 records (2004, 2005, 2032, 2036, 2038, 2040, 2061, 2077, 2088, 2089, 2104) carried a stale "different document, not confirmed for SUN2000" note that this current official SUN2000MB reference contradicts; 5 records (2003, 2021, 2067, 2068, 2103) were pointer-only to Issue 01 with no real fix text. 2105/2106/2107 keep their note: the current reference does not cover them. Names unchanged (incl. 2032 "Grid Failure", 2063 "Overtemperature").
- Backup of data.js before the rewrite: /tmp/data.js.bak-20261202-huawei. Old record texts kept below.
- Verification: db_build + db_verify 0 mismatches (local and against the CI-rebuilt dev db); consistency_check CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32); dev db spot-checked (2067 steps = manual text). Reports regenerated in the same cycle. Commit message on the data.js web-edit came out as GitHub's suggested placeholder ("Update print statement from 'Hello' to 'Goodbye'", commit d79430017) - cosmetic only, content verified via API.

### Old texts (pre-rewrite)

- 2003: See the full entry in the Huawei Inverter Alarm Reference (Issue 01, 2023-12-13) for causes by cause ID and suggestions.
- 2004: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2005: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2005: Manual step, qualified technician: power off (AC switch and DC switch OFF, wait the time on the safety label).
- 2005: Manual step, qualified technician: check whether the DC terminals are in reverse polarity. If yes, correct the polarity.
- 2021: See the full entry in the Huawei Inverter Alarm Reference (Issue 01, 2023-12-13) for causes by cause ID and suggestions.
- 2032: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2032: Check that the AC voltage is normal.
- 2032: Check the AC power cable is connected and the AC switch is ON.
- 2036: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2038: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2040: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2061: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2061: Power off the device and wait the time on the safety label.
- 2061: Check the PE cable is connected properly.
- 2061: On a TN grid, check the neutral wire and voltage to ground.
- 2061: After power-on, check the output mode matches the actual cabling.
- 2067: See the full entry in the Huawei Inverter Alarm Reference (Issue 01, 2023-12-13) for causes by cause ID and suggestions.
- 2068: See the full entry in the Huawei Inverter Alarm Reference (Issue 01, 2023-12-13) for causes by cause ID and suggestions.
- 2077: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2088: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2088: Manual step, qualified technician: turn off AC and DC switches, wait 5 minutes, turn on again.
- 2088: If it persists, contact your dealer or technical support.
- 2089: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.
- 2103: See the full entry in the Huawei Inverter Alarm Reference (Issue 01, 2023-12-13) for causes by cause ID and suggestions.
- 2104: Scope: this code is listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), a different document from the SUN2000 inverter alarm reference. It is not confirmed for SUN2000 inverters such as the 12-25K-MB0.

## 2026-12-02 - Phase 2b brand 11/64: Studer Innotec Xtender (studer, 66 records)

- Source: User manual for off-grid in Australia V1.3.1 (Studer Innotec SA, Xtender XTH/XTM/XTS), section 15 Troubleshooting, official PDF from studer-innotec.com (fetched directly, no third party).
- Verified: all 66 db codes present in the section-15 message table (codes 0-235, non-contiguous), names and Troubleshoot texts compared record by record. Printed pages 47-52 assigned per record; printed page = PDF page - 2, footer-verified on every table page (47-52) plus the TOC entry.
- Honest notes: the manual merges Troubleshoot cells - 25/26/28/30/32 share one cell (hardware incompatibility / software upgrade), 36/37/38/40 share one cell (software problem / upgrade), 60/61 share one cell (AUX relay time security); each db fix text matches its row's shared cell. No separate cause column in this table, so cause stays empty. Code 40's number is printed on its own line in the PDF layout (verified visually).
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 12/64: SMA Sunny Boy US event messages (smasbus, 59 records)

- Source: official SMA manual portal (manuals.sma.de/SBx1SPUS40), Sunny Boy 3.0-US to 7.7-US manual, "Event Messages" section (event number | message, cause and corrective measures). Fetched directly from SMA.
- Verified: all 59 db codes present on the official page (ranged keys "101 to 105" = db 101-105; one key printed with a non-breaking space, 401 to 404, normalized). Names and corrective-measure texts compared record by record; lowest word overlap 0.85 (db abbreviations expanded in manual wording, spot-checked - content matches).
- Honest notes: the page lists 29 further event numbers not in this db source (6512, 71xx, 733x-735x, 8801-8803, 9003, 10251/10255/10285/10339/10340, 27xxx, 29xxx) - db stays a subset, nothing deleted. HTML manual: no printed pages exist, source_page left empty. Message/cause/measures share one column, cause stays empty.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 13/64: SOFAR HYD-ES (sofar, 59 records)

- Source: official SOFAR download (downloads.sofarsolar.eu), HYD 3K~6K-ES User Manual V1.0 (2022-03-25 per the official filename; the document prints no version), Table 7-1 Eventlist (Code | Name | Description | Solution).
- Verified: all 59 db codes present, Name column matched per record, Description/Solution compared record by record with real cell boundaries (merged Solution cells span ID01-04, ID09-12, ID17-26, ID28-31, ID48-51, ID53-55, ID65-67, ID75-77, several split across page breaks - all visually verified in the rendered PDF). Printed pages 46-51 assigned per record (PDF offset +5, footers verified on every table page + TOC).
- Honest notes: manual's own typos kept out of the db - ID52 printed "BatCommunicaton Flag" (db keeps BatCommunicationFlag), ID74 printed "Unrecover PvInatant" (db keeps UnrecoverPvInstant); ID12 and ID53 names print split across page breaks. db adds a "qualified technician/electrician only" caution to some internal-fault records (editorial safety note, not in the manual - kept, documented). The manual lists 8 further codes not in this db source (ID06, ID34, ID35, ID86, ID95, ID96, ID98, ID99) - db stays a subset, nothing deleted. No separate cause column; cause stays empty.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 14/64: Sungrow SG2-8K G2 Premium (sungrow, 58 records)

- Source: official Sungrow service site (service.sungrowpower.com.au), SG2-8K G2 Premium Error List V1.3 (TD_202003, version from the official filename), ch. 9 Troubleshooting and Maintenance, Code | Description | Troubleshooting table.
- Verified: all 58 db codes present; descriptions and troubleshooting texts compared record by record using word-position column parsing (the table's codes print vertically offset, so plain text extraction misattributes rows). Printed pages 56-62 assigned per record (PDF page = printed - 55; footers verified on all 7 pages; this excerpt PDF carries no TOC).
- Honest notes: the manual merges Troubleshooting cells - 044/045/046/048 share one cell, 315/316 share one cell, 409/503/504/505/506 share one cell (verified visually); each db fix text matches its shared cell. The manual lists 2 further codes not in this db source (501 external memory warning, 514 Sungrow Meter communication warning) - db stays a subset, nothing deleted. No separate cause column; cause stays empty.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.
## 2026-12-02 - Phase 2b brand 15/64: SRNE HESP 16-20kW three-phase hybrid (srne, 57 records)

- Source: official SRNE site (srnesolar.com), HESP Series EU 16-20kW three-phase solar hybrid inverter User Manual V01 (2025-08-11, version and model line HESP48160SH3 | HESP48180SH3 | HESP48200SH3 printed on the document title page), section 7.1 Fault Codes (Code | Fault name | Whether it affects output | Description).
- Verified: all 57 db codes present in 7.1, names matched record by record (column wraps, full-width parens, curly quotes and hyphen line-breaks normalized). Printed pages 47-49 assigned per record (printed page = PDF page, offset 0; footers verified on PDF pp. 45-49 plus the TOC entries for 7.1 and 7.2).
- Honest notes: manual 7.1 lists 2 further codes not in this db source (37 ParaShareCurrErr, 38) - db stays a subset, nothing deleted. Section 7.2 Troubleshooting covers exactly the 11 codes the db cites (01, 03, 04, 06, 13, 14, 19, 20, 21, 26, 28); cause and remedy texts verified verbatim, plus the general after-sales note under the table. No separate per-record cause column in the code table, so cause stays empty.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.
## 2026-12-02 - Phase 2b brand 16/64: Steca StecaGrid 20000/23000 (steca, 54 records)

- Source: Advanced Energy AE 3TL 8 ... 23 IEC Installation and use / Operating instructions (copyright 2014 Advanced Energy Industries, PDF dated 2014-11-11; the document prints no revision string), hosted by the Steca product line owner Kontron Solar / Advanced Energy (kontron-solar.com), section 7.5 List of Fault Messages (Error code | Error message | Description | Action).
- Verified: all 54 db codes present; name = Error message + ': ' + Description and fix text = Action column, compared record by record, 0 mismatches. Cell boundaries taken from the PDF's drawn row/column rects (table prints across facing pages with two column offsets and hyphen line-breaks). Printed pages 49-54 assigned per record (printed page = PDF page, offset 0; footers verified on every table page 49-54 plus the TOC entry).
- Honest notes: manual and db code sets identical, nothing extra, nothing deleted. No separate cause column; cause stays empty. Page-citation coverage now 1077/2728 records.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 17/64: INVT iMars XG100-150KTR-PRO (invt, 51 records)

- Source: official invt.com PDF, XG100-150KTR-PRO Grid-tied Solar Inverter User Manual V1.0 (version from the official filename; the document prints no revision), chapter 7 Fault isolation, Table 7-1 Inverter fault code (printed pp. 38-39) and Table 7-2 inverter alarm code (printed p. 40); printed page = PDF page - 4, footers verified on PDF pp. 42-47 plus the TOC.
- Verified: all 47 fault display codes and all 4 alarm entries (two ranged: 01-01..01-10 fans, 03-01..03-20 strings) present; fault information compared record by record. 33-04 verified listed twice in the manual (underfrequency level 2 + overfrequency 2 order), exactly as the db name states. db step texts match the manual: no remedy column exists, and the manual's printed p. 41 note asks to contact the supplier with model, serial number, versions and fault code.
- Honest notes: db names carry editorial combinations of the manual's Fault types + Fault information (groups 06/10/19), drop the manual's stray leading 'The', normalize a letterspacing artifact (31-04), and add one explanatory parenthetical (37-01); manual's own wording quirks documented and kept out of the db ('mutation of failure' 10-02..04, 'inconsistencies' 19-02..04, 'Mains overfrequency 1/2 order' 33-02/33-04, 'DSP2 with ARM SCI' 09-02). No edits made. No cause column; cause stays empty. Code sets identical, nothing extra, nothing deleted. Page-citation coverage now 1128/2728 records.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 18/64: KSTAR E4KT/E5KT/E6KT hybrid (kstar, 50 records)

- Source: official kstarnewenergy.com PDF, E4KT/E5KT/E6KT Energy Storage System Installation, Operation & Maintenance Manual 202409 Ver:2.0 (version printed on the title page), sections 7.3.1 Error Codes of the System (printed pp. 124-127) and 7.3.2 Alarm Codes of the System (printed pp. 127-129); printed page = PDF page - 6, footers verified on every table page plus both TOC entries.
- Verified: all 50 db codes (27 F + 23 W) present; descriptions compared record by record (db renders 'Title: detail.' as 'Title (detail)'; one full-width colon on W32); Possible Solutions compared per record including shared merged cells (F04/F05, F09/F19, F12/F13, W00-W03, W06/W07) - db steps match the numbered items plus the trailing unnumbered line.
- Honest notes: manual quirks documented and kept out of the db - F21 prints its solution line twice, W11 prints item numbers without a space, F03's solution ends with a semicolon. The manual lists 9 further BMS alarm codes not in this db source (W14-W18, W21, W22 'BMS alarms' group, W23/W24 'BMS protection warning' group, both pointing to separate BMS warning sections) - db stays a subset, nothing deleted. No cause column; cause stays empty. Page-citation coverage now 1178/2728 records.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Phase 2b brand 19/64: SMA Sunny Tripower CORE1-US (smacore1, 49 records)

- Source: official SMA online manual (manuals.sma.de/STPxx-US-41), section 'Event Messages' (event number | message, cause and corrective measures; shared SMA HTML manual, no printed pages exist, so source_page stays empty for this source).
- Verified: all 49 db codes present on the page; grouped rows matched by code set (manual '3401 3402 3404 3407 3410 3411 3412' = db '3401,3402,3404,3407,3410,3411,3412'; db ranges '6603-6604', '6701-6702', '8101-8104' = manual space-separated '6603 6604', '6701 6702', '8101 8102 8103 8104'; manual literal range row '6002-6412' matches db). Each record's name and every step sentence compared against the manual row's message/cause/corrective-measures text, 0 mismatches.
- Honest notes: the page lists additional event numbers not in this db source (10108-10912 series, 6512, 7106-7355 series, 7622, 9003/9033/9035, 27103-27312, 29001/29004) - db stays a subset, nothing deleted. No separate cause column; cause stays empty. Page-citation coverage unchanged at 1178/2728 records (HTML source). Model column filled for all 49 records (model coverage 1503 -> 1552).
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Sigenergy fix-text rewrite: 45 records from the official Alarm List v04 (parent-approved)

- Source: Sigenergy Alarm List Version 04 (release date 2024-11-18), official PDF from sigenergy.com, 13 pages, table CODE | FAULT | ID | ID NAME | POSSIBLE CAUSE | SUGGESTION. New fix text is the manual's own SUGGESTION wording, verbatim per record (126 new steps across 45 records; automated check: 126/126 steps appear verbatim in the official text; negative controls: a fabricated step is correctly flagged, the old paraphrased texts score 0/85).
- Reason per record: all 45 records carried editorial paraphrases of the SUGGESTION column in different vocabulary, some adding actions the manual does not print (e.g. 1001 'Upgrade again.'); 0 of 85 old steps matched the manual verbatim, so the brand could not be honestly marked compared-against-manual. Names unchanged (editorial parentheticals documented in fault_meta).
- Backup of data11.js before the rewrite: /tmp/data11.js.bak-20261202-sigenergy. Old record texts kept below.

### Old texts (pre-rewrite)

- 1001: Upgrade again. If it still fails, submit fault feedback in the mySigen app (Support > troubleshooting).
- 1002: Check the DC cables for short circuits or broken insulation.
- 1002: Check that the DC positive and negative are not shorted to ground.
- 1002: If the fault only occurs on rainy days, re-check after the weather improves.
- 1002: Check in the app that the ISO impedance protection value meets local rules.
- 1003: The unit restarts by itself when the temperature returns to normal.
- 1003: If repeated: improve ventilation at the installation and keep the unit out of direct sun.
- 1004: Send standby/shutdown from the app, open the DC and AC switches and wait a few minutes.
- 1004: Close the switches and start again.
- 1004: If it stays, submit fault feedback in the app.
- 1005: Check that the protective earth wire is connected properly.
- 1005: If it stays, submit fault feedback in the app.
- 1006: Measure the PV voltage of the alarmed string and compare it to the system maximum.
- 1006: If it stays, submit fault feedback in the app.
- 1007: Check string polarity. Wait until string current is below 0.5 A, open the DC switch, then correct the polarity.
- 1008: Check whether the alarmed string has fewer panels than the others.
- 1008: Check for shading or dirty panels on that string and for an odd panel orientation.
- 1008: Open the DC switch before changing the string layout.
- 1009: Turn off the PV DC switch and check the string for damaged cable, poor connector contact or burn marks.
- 1009: Replace damaged cable or burnt parts and tighten loose connectors.
- 1009: Turn the DC switch on and clear the AFCI fault in the app.
- 1010: Check that the grid is supplied.
- 1010: Check that the AC switch and circuit breaker are closed.
- 1010: For off-grid products, confirm whether the off-grid function is enabled.
- 1011: Measure the actual grid voltage. If it is above the set value, contact the grid operator.
- 1011: Check the protection parameters in the app; change the overvoltage value only with the operator's consent.
- 1012: Measure the actual grid voltage. If it is below the set value, contact the grid operator.
- 1012: Check that the protection parameters in the app meet requirements.
- 1013: Measure the actual grid frequency. If it is outside the set range, contact the grid operator.
- 1013: Check that the protection parameters in the app meet requirements.
- 1014: Measure the actual grid frequency. If it is outside the set range, contact the grid operator.
- 1014: Check that the protection parameters in the app meet requirements.
- 1015: Measure the phase voltages. If amplitude or phase difference is large, contact the power company.
- 1016: Usually a short environmental change; the unit recovers by itself.
- 1016: If frequent or not recovering, contact the service centre.
- 1017: Usually a short environmental change; the unit recovers by itself.
- 1017: If frequent or not recovering, contact the service centre.
- 1018: CAN: restart the device and wait for recovery.
- 1018: Meter: check that the meter communication port is connected reliably.
- 1018: Gateway: check that the gateway communication port is connected reliably.
- 1018: If it stays, submit fault feedback in the app.
- 1019: May be caused by a short environmental change; the unit recovers by itself.
- 1019: If frequent or not recovering, contact the service centre.
- 1020: Clear the AFCI self-test circuit abnormality in the app, restart the device and wait for recovery.
- 1020: If it stays, submit fault feedback in the app.
- 1021: If the cause is excessive load power, reduce the load.
- 1021: Check the AC output and load for a short circuit.
- 1021: If it stays, go to Support > troubleshooting in the app or contact local service.
- 1022: After confirming there is no safety hazard on site, release the emergency stop button.
- 1024: Adjust the order of the three-phase wiring on the AC output side.
- 1025: Check the grid-side wiring for a phase-to-ground short circuit.
- 1026: If occasional, it may be a transient change; the unit returns to normal without intervention.
- 1026: If frequent, contact the service centre.
- 1027: If occasional, the unit returns to normal once the grid is stable.
- 1027: If frequent, contact the service centre.
- 2001: Upgrade the system software again. If it persists, submit fault feedback in the app.
- 2002: Send standby/shutdown from the app, open the DC and AC switches, wait a few minutes, then restart from the app.
- 2002: If it stays, submit fault feedback in the app.
- 2003: Check that the installation location is well ventilated.
- 2003: Check that the unit is not in direct sun.
- 2004: Send standby/shutdown from the app, open the DC and AC switches, wait a few minutes, then restart from the app.
- 2004: If it stays, submit fault feedback in the app.
- 2005: Wait for the system to self-heat into its operating temperature range; the fault then clears.
- 2006: Go to Support > troubleshooting in the app or contact local service.
- 2007: Go to Support > troubleshooting in the app or contact local service.
- 2008: If occasional, the unit recovers once the environment is stable.
- 2008: If frequent or not recovering, contact the service centre.
- 3001: Upgrade again. If it persists, submit fault feedback in the app.
- 3002: Check that the installation location is well ventilated.
- 3002: If it persists, submit fault feedback in the app.
- 3003: Restart: open the DC and AC switches, close them and issue the boot command.
- 3003: If it stays, submit fault feedback in the app.
- 3008: Check the grid-side terminal wiring so that all three phases are connected.
- 3011: Check the load. If the load is abnormal, wait for it to return to normal; the alarm resets by itself.
- 3011: If the load is normal and it does not recover, check the load wiring.
- 3012: Check that the wiring at the generator input terminals is correct.
- 3013: Cancel the emergency shutdown signal once the system is back to normal.
- 3014: Check that the equipment works normally. If the gateway is abnormal, open the inverter-side and generator-side switches.
- 3014: If it persists, submit a fault report in the app.
- 3015: Check that the equipment works normally. If the gateway is abnormal, open the inverter-side and generator-side switches; if normal, open the bypass switch again.
- 3015: If it persists, submit a fault report in the app.
- 4001: Check that the gateway communication interface is connected reliably.
- 4001: Check that the gateway's internal communication switch is closed.
- 4001: If it persists, submit feedback in the app.
- 4004: Clear it manually in the app.
## 2026-12-02 - Phase 2b brand 20/64: Sigenergy SigenStor (sigenergy, 45 records)

- Source: official sigenergy.com PDF, Alarm List Version 04 (release date 2024-11-18), 13 pages (CDN blocks direct downloads; fetched through a browser session). Table CODE | FAULT | ID | ID NAME | POSSIBLE CAUSE | SUGGESTION, parsed via drawn table rects with merged cells across ID sub-rows; header repeats at page breaks.
- Verified: all 45 db codes present (manual also skips 1023); names match after de-hyphenation except 2 documented editorial differences (2002, 2007). Step texts rewritten to the manual's own SUGGESTION wording (see rewrite section above). The document prints no page numbers; page citations use PDF page order (cover = page 1), stated in the evidence.
- Honest notes: manual lists 7 further in-scope codes not in this db source (3004-3007, 3009, 3010, 4003) plus a 12-code 5xxx EV charging-pile section for a different product - db stays a subset, nothing deleted. Manual quirks kept verbatim and documented: 'troulessshooting' typo and 'port>' in 1018's suggestion. No per-record cause column; cause stays empty. Page-citation coverage now 1223/2728 records.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle.

## 2026-12-02 - Delta fix-text rewrite: 43 records from the official RPI-M15A/M20A manual (parent-approved)

- Source: Delta RPI-M15A/M20A Operation and Installation Manual (official mydeltasolar.deltaww.com UM_RPI_M15A-M20A.pdf), section 7 Error message and Trouble Shooting, Tables 7-1 Error / 7-2 Warning / 7-3 Fault (printed pp. 40-45, printed page = PDF page, footers verified on all six pages). New fix text is the manual's own Action wording verbatim per record (117 new steps across 43 records; automated check: every step and cause item appears verbatim in the record's manual block - 234/234 after verifying two y-binning artifacts against exact word positions; negative controls: fabricated text flagged, old texts score 3/165). The cause field now carries the manual's own Possible-cause text per record.
- Reason per record: all 43 records carried paraphrased steps merging cause into action (~3/165 verbatim) plus an invented line 'Added note (not from the manual): if it persists, contact Delta service.' on every record (dropped); '(technician only)' qualifiers had no manual basis. Names unchanged (4 records keep their ' (warning)' suffix marking Table 7-2 membership).
- Manual quirks kept verbatim and documented in fault_meta: 'One ore more fans' (HW FAN), 'struck by lighting' (SPD Fail), 'must accords to manual' (HW Con. Fail), 'Replay CSC1 with new one' (HW CT A Fail), 'curcuit' (DC Current High), 'N/A' action items (HW Bus OVR, AC Current High).
- Backup of data2.js before the rewrite: /tmp/data2.js.bak-20261202-delta. Old record texts kept below.

### Old texts (pre-rewrite)

- AC Freq High: Check the utility frequency at the inverter terminal (actual frequency above the OFR setting).
- AC Freq High: Check the country setting.
- AC Freq High: Check the detection circuit inside the inverter (technician only).
- AC Freq High: Added note (not from the manual): if it persists, contact Delta service.
- AC Freq Low: Check the utility frequency at the inverter terminal (actual frequency below the UFR setting).
- AC Freq Low: Check the country and grid setting.
- AC Freq Low: Check the detection circuit inside the inverter (technician only).
- AC Freq Low: Added note (not from the manual): if it persists, contact Delta service.
- Grid Quality: Cause per manual: non-linear load in the grid close to the inverter.
- Grid Quality: Connect the inverter far away from the non-linear load if necessary.
- Grid Quality: Added note (not from the manual): if it persists, contact Delta service.
- HW Con. Fail: Possible cause: wrong connection in the AC plug. Check the AC connection; it must follow the manual.
- HW Con. Fail: Check the detection circuit inside the inverter (technician only).
- HW Con. Fail: Added note (not from the manual): if it persists, contact Delta service.
- No Grid: Possible causes: AC breaker is OFF, or the AC plug is disconnected.
- No Grid: Switch on the AC breaker.
- No Grid: Check the AC plug connection and make sure it connects to the inverter.
- No Grid: Added note (not from the manual): if it persists, contact Delta service.
- AC Volt Low: Check the utility voltage at the inverter terminal (below the UVR setting).
- AC Volt Low: Check the country and grid setting.
- AC Volt Low: Check the connection in the AC plug (wrong connection is a possible cause).
- AC Volt Low: Check the detection circuit inside the inverter (technician only).
- AC Volt Low: Added note (not from the manual): if it persists, contact Delta service.
- AC Volt High: Check the utility voltage at the inverter terminal (above the OVR setting, or above the slow OVR setting during operation).
- AC Volt High: Check the country and grid setting.
- AC Volt High: Check the detection circuit inside the inverter (technician only).
- AC Volt High: Added note (not from the manual): if it persists, contact Delta service.
- Solar1 High: Cause per manual: Solar1 voltage is over 1000 Vdc.
- Solar1 High: Modify the solar array setting so the Voc is less than 1000 Vdc.
- Solar1 High: Check the detection circuit inside the inverter (technician only).
- Solar1 High: Added note (not from the manual): if it persists, contact Delta service.
- Solar2 High: Cause per manual: Solar2 voltage is over 1000 Vdc.
- Solar2 High: Modify the solar array setting so the Voc is less than 1000 Vdc.
- Solar2 High: Check the detection circuit inside the inverter (technician only).
- Solar2 High: Added note (not from the manual): if it persists, contact Delta service.
- Insulation: Check the insulation of the solar inputs (PV array insulation fault).
- Insulation: Large PV array capacitance between plus/minus and ground is a possible cause: check the capacitance and dry the PV panels if necessary.
- Insulation: Check the detection circuit inside the inverter (technician only).
- Insulation: Added note (not from the manual): if it persists, contact Delta service.
- Solar1 Low (warning): Check the Solar1 voltage connection to the inverter terminal.
- Solar1 Low (warning): If the Solar1 voltage is close to 0, some devices inside the inverter may be damaged: check the switching devices in boost1 (technician only).
- Solar1 Low (warning): Check the detection circuit inside the inverter (technician only).
- Solar1 Low (warning): Added note (not from the manual): if it persists, contact Delta service.
- Solar2 Low (warning): Check the Solar2 voltage connection to the inverter terminal.
- Solar2 Low (warning): If the Solar2 voltage is close to 0, some devices inside the inverter may be damaged: check the switching devices in boost2 (technician only).
- Solar2 Low (warning): Check the detection circuit inside the inverter (technician only).
- Solar2 Low (warning): Added note (not from the manual): if it persists, contact Delta service.
- HW FAN (warning): Possible causes: one or more fans are locked, defective or disconnected.
- HW FAN (warning): Remove any object stuck in the fan(s).
- HW FAN (warning): Replace the defective fan(s).
- HW FAN (warning): Check the connections of all fans.
- HW FAN (warning): Check the detection circuit inside the inverter (technician only).
- HW FAN (warning): Added note (not from the manual): if it persists, contact Delta service.
- SPD Fail (warning): Possible causes: inverter was struck by lightning, or one or more SPD are defective or disconnected.
- SPD Fail (warning): Check the inverter status.
- SPD Fail (warning): Replace the defective SPD.
- SPD Fail (warning): Check the connections of the SPDs.
- SPD Fail (warning): Check the detection circuit inside the inverter (technician only).
- SPD Fail (warning): Added note (not from the manual): if it persists, contact Delta service.
- HW DC Injection: Cause per manual: abnormal utility waveform.
- HW DC Injection: Check the utility waveform; connect the inverter far away from a non-linear load if necessary.
- HW DC Injection: Check the detection circuit inside the inverter (technician only).
- HW DC Injection: Added note (not from the manual): if it persists, contact Delta service.
- Temperature High: Cause per manual: ambient is over 60 C (abnormal installation).
- Temperature High: Check the installation ambient and environment.
- Temperature High: Check the detection circuit inside the inverter (technician only).
- Temperature High: Added note (not from the manual): if it persists, contact Delta service.
- Temperature Low: Cause per manual: ambient temperature below -30 C.
- Temperature Low: Check the installation ambient and environment.
- Temperature Low: Check the detection circuit inside the inverter (RTM1, RTB1, RTG1 and RTH1) (technician only).
- Temperature Low: Added note (not from the manual): if it persists, contact Delta service.
- HW NTC1 Fail: Ambient temperature above 90 C or below -30 C, or detection circuit malfunction.
- HW NTC1 Fail: Check the installation ambient and environment.
- HW NTC1 Fail: Check the detection circuit inside the inverter (RTM1) (technician only).
- HW NTC1 Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW NTC2 Fail: Ambient temperature above 90 C or below -30 C, or detection circuit malfunction.
- HW NTC2 Fail: Check the installation ambient and environment.
- HW NTC2 Fail: Check the detection circuit inside the inverter (RTB1) (technician only).
- HW NTC2 Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW NTC3 Fail: Ambient temperature above 90 C or below -30 C, or detection circuit malfunction.
- HW NTC3 Fail: Check the installation ambient and environment.
- HW NTC3 Fail: Check the detection circuit inside the inverter (RTG1) (technician only).
- HW NTC3 Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW NTC4 Fail: Ambient temperature above 90 C or below -30 C, or detection circuit malfunction.
- HW NTC4 Fail: Check the installation ambient and environment.
- HW NTC4 Fail: Check the detection circuit inside the inverter (RTH1) (technician only).
- HW NTC4 Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW DSP ADC1: Possible cause: insufficient input power. Check the input voltage; it must be above 150 Vdc.
- HW DSP ADC1: Possible auxiliary power circuit malfunction (technician only).
- HW DSP ADC1: Check the detection circuit inside the inverter (technician only).
- HW DSP ADC1: Added note (not from the manual): if it persists, contact Delta service.
- HW DSP ADC2: Possible cause: insufficient input power. Check the input voltage; it must be above 150 Vdc.
- HW DSP ADC2: Possible auxiliary power circuit malfunction (technician only).
- HW DSP ADC2: Check the detection circuit inside the inverter (technician only).
- HW DSP ADC2: Added note (not from the manual): if it persists, contact Delta service.
- HW DSP ADC3: Possible cause: insufficient input power. Check the input voltage; it must be above 150 Vdc.
- HW DSP ADC3: Possible auxiliary power circuit malfunction (technician only).
- HW DSP ADC3: Check the detection circuit inside the inverter (technician only).
- HW DSP ADC3: Added note (not from the manual): if it persists, contact Delta service.
- HW Red ADC1: Possible cause: insufficient input power. Check the input voltage; it must be above 150 Vdc.
- HW Red ADC1: Possible auxiliary power circuit malfunction (technician only).
- HW Red ADC1: Check the detection circuit inside the inverter (technician only).
- HW Red ADC1: Added note (not from the manual): if it persists, contact Delta service.
- HW Red ADC2: Possible cause: insufficient input power. Check the input voltage; it must be above 150 Vdc.
- HW Red ADC2: Possible auxiliary power circuit malfunction (technician only).
- HW Red ADC2: Check the detection circuit inside the inverter (technician only).
- HW Red ADC2: Added note (not from the manual): if it persists, contact Delta service.
- HW Efficiency: Possible causes: incorrect calibration or defective current feedback circuit.
- HW Efficiency: Check the accuracy of current and power, and the current feedback circuit (technician only).
- HW Efficiency: Added note (not from the manual): if it persists, contact Delta service.
- HW COMM1: Possible causes: DSP is idling, communication connection disconnected, or communication circuit malfunction.
- HW COMM1: Check reset and crystal in the DSP; check the connection between DSP and COMM; check the communication circuit (technician only).
- HW COMM1: Added note (not from the manual): if it persists, contact Delta service.
- HW COMM2: Possible causes: Red. CPU is idling, or communication connection disconnected.
- HW COMM2: Check reset and crystal in the Red. CPU and the connection between Red. CPU and DSP (technician only).
- HW COMM2: Added note (not from the manual): if it persists, contact Delta service.
- Ground Current: Check the insulation of the solar inputs (PV array insulation fault).
- Ground Current: Check the capacitance plus-to-ground and minus-to-ground; it must be below 2.5 uF. Install an external transformer if necessary.
- Ground Current: Check the boost driver and boost choke (technician only).
- Ground Current: Check the detection circuit inside the inverter (technician only).
- Ground Current: Added note (not from the manual): if it persists, contact Delta service.
- HW Connect Fail: Possible causes: power line disconnected inside the inverter, or defective current feedback circuit.
- HW Connect Fail: Check the power lines and the current feedback circuit inside the inverter (technician only).
- HW Connect Fail: Added note (not from the manual): if it persists, contact Delta service.
- RCMU Fail: Possible causes: RCMU is disconnected or detection circuit malfunction.
- RCMU Fail: Check the RCMU connection inside the inverter (technician only).
- RCMU Fail: Added note (not from the manual): if it persists, contact Delta service.
- Relay Test Short: Possible cause: one or more relays are sticking.
- Relay Test Short: Replace the defective relay(s) and check the driver circuit (technician only).
- Relay Test Short: Added note (not from the manual): if it persists, contact Delta service.
- Relay Test Open: Possible causes: abnormal relay(s), relay driver malfunction, or incorrect Vgrid/Vout detection accuracy.
- Relay Test Open: Replace the defective relay(s), check the driver circuit and the Vgrid and Vout detection accuracy (technician only).
- Relay Test Open: Added note (not from the manual): if it persists, contact Delta service.
- Bus Unbalance: Possible causes: inputs are not totally independent or parallel, PV array short to ground, or boost driver defective.
- Bus Unbalance: Check the input connections and the PV array insulation.
- Bus Unbalance: Check the boost driver circuit (technician only).
- Bus Unbalance: Check the detection circuit inside the inverter (technician only).
- Bus Unbalance: Added note (not from the manual): if it persists, contact Delta service.
- HW Bus OVR: Possible causes: defective boost driver, Voc of the PV array over 1000 Vdc, or a surge during operation.
- HW Bus OVR: Modify the solar array setting so the Voc is less than 1000 Vdc.
- HW Bus OVR: Check the boost driver circuit (technician only).
- HW Bus OVR: Check the detection circuit inside the inverter (technician only).
- HW Bus OVR: Added note (not from the manual): if it persists, contact Delta service.
- AC Current High: Possible causes: surge during operation, defective inverter-stage driver or switching device.
- AC Current High: Check the driver circuit and all switching devices in the inverter stage (technician only).
- AC Current High: Added note (not from the manual): if it persists, contact Delta service.
- HW CT A Fail: Possible causes: test current loop is broken or CSC1 is defective.
- HW CT A Fail: Check the connection of WC3 to CNC16; replace CSC1 (technician only).
- HW CT A Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW CT B Fail: Possible causes: test current loop is broken or CSC2 is defective.
- HW CT B Fail: Check the connection of WC3 to CNC16; replace CSC2 (technician only).
- HW CT B Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW CT C Fail: Possible causes: test current loop is broken or CSC3 is defective.
- HW CT C Fail: Check the connection of WC3 to CNC16; replace CSC3 (technician only).
- HW CT C Fail: Added note (not from the manual): if it persists, contact Delta service.
- HW AC OCR: Possible causes: large grid harmonics, or defective switching device.
- HW AC OCR: Check the utility waveform; connect the inverter far from a non-linear load if necessary.
- HW AC OCR: Check all switching devices in the inverter stage (technician only).
- HW AC OCR: Added note (not from the manual): if it persists, contact Delta service.
- HW ZC Fail: Cause per manual: malfunction of the detection circuit for the synchronous signal.
- HW ZC Fail: Check that circuit inside the inverter (technician only).
- HW ZC Fail: Added note (not from the manual): if it persists, contact Delta service.
- DC Current High: Possible causes: defective switching device in boost, defective boost driver, or input current detection circuit malfunction.
- DC Current High: Check all switching devices in boost, the boost driver and the input current detection circuit (technician only).
- DC Current High: Added note (not from the manual): if it persists, contact Delta service.

## 2026-12-02 - Phase 2b brand 21/64: Delta RPI-M15A/M20A (delta, 43 records)

- Source: official mydeltasolar.deltaww.com PDF (above). Parsed via word-position columns (two page layouts, cuts 78/217 and 89/210); records wrap across lines and pages, boundaries verified against the raw layout dump.
- Verified: all 43 db records present in the same order across Tables 7-1/7-2/7-3; names match the Message column (4 warning-suffix records documented). Step texts rewritten to the manual's own Action wording (see rewrite section above); cause field filled from the Possible-cause column for all 43. Code sets identical: nothing extra, nothing deleted.
- Build: db_build + db_verify 0 mismatches (local and CI-rebuilt dev db), CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1266/2728 records; cause coverage 0 -> 43.
## 2026-12-02 - Must fix-text rewrite: 43 records from the official PV1800 PRO manual (parent-approved)

- Source: MUST PV1800 PRO 3-5.2KW 100A user manual 4200-010017-05A1 T1.5 (official manufacturer server sw.mustpower.com; CorelDRAW PDF with no text layer, tables transcribed visually from 200dpi renders, every cell verified twice with crops). Fault Reference Code table printed pp. 19-20, Warning Indicator table printed p. 21, TROUBLE SHOOTING table printed p. 27. Printed page = PDF page - 3.
- 15 records with a manual remedy (01, 02, 03, 05, 06, 07, 08, 09, 51, 52, 53, 55, 56, 57, 58): steps = the manual's What-to-do wording verbatim, cause field = the Explanation/Possible-cause column verbatim. Manual quirks kept verbatim: "Return to repair cente" (printed truncation, codes 08/09/53/57), "Internal components filed.", "Check if spec and quantity of batteries are meet requirements.", merged What-to-do cell shared by codes 51/52/55.
- 28 records have no remedy anywhere in the manual (16 fault + 12 warning codes): each now carries the single honest line "The manual gives no remedy for this code." / "The manual gives no remedy for this warning." (parent-approved option a, 8:55pm), page-cited to its table. The invented "Added note (not from the manual)..." lines were removed from all records. Names unchanged.
- Reason per record: old steps were paraphrases with meta-commentary ("per the manual's troubleshooting table...", "Qualified technician only: ...") plus the invented Added-note lines. All 43 db codes verified present in the manual's tables in the same order; nothing extra, nothing missing.
- Backup of data2.js before the rewrite: /tmp/data2.js.bak-20261202-must. Old record texts kept below.

### Old texts (pre-rewrite)

- 01: Replace the fan (per the manual's troubleshooting table, fault code 01).
- 02: Check whether the air flow of the unit is blocked or whether the ambient temperature is too high.
- 03: Check that the specification and quantity of the batteries meet requirements.
- 03: Return to a repair center.
- 03: Qualified technician only: repairs are not for self-service.
- 04: Listed in the manual's fault code table; the manual gives no remedy for code 04.
- 04: Added note (not from the manual): check battery connection and charge state, or contact a technician.
- 05: Check that the wiring is connected well and remove the abnormal load.
- 06: Reduce the connected load.
- 06: Return to a repair center.
- 06: Qualified technician only: repairs are not for self-service.
- 58: Reduce the connected load.
- 58: Return to a repair center.
- 58: Qualified technician only: repairs are not for self-service.
- 07: Reduce the connected load by switching off some equipment.
- 08: Internal components failed per the manual.
- 08: Return to a repair center.
- 08: Qualified technician only: repairs are not for self-service.
- 09: Internal components failed per the manual.
- 09: Return to a repair center.
- 09: Qualified technician only: repairs are not for self-service.
- 53: Internal components failed per the manual.
- 53: Return to a repair center.
- 53: Qualified technician only: repairs are not for self-service.
- 57: Return to a repair center.
- 57: Qualified technician only: repairs are not for self-service.
- 11: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 11: Added note (not from the manual): contact a technician.
- 21: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 21: Added note (not from the manual): contact a technician.
- 22: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 22: Added note (not from the manual): contact a technician.
- 23: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 23: Added note (not from the manual): contact a technician.
- 24: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 24: Added note (not from the manual): contact a technician.
- 25: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 25: Added note (not from the manual): contact a technician.
- 26: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 26: Added note (not from the manual): contact a technician.
- 27: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 27: Added note (not from the manual): check whether the air flow is blocked or the ambient temperature is too high, as for code 02.
- 31: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 31: Added note (not from the manual): contact a technician.
- 32: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 32: Added note (not from the manual): contact a technician.
- 33: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 33: Added note (not from the manual): contact a technician.
- 41: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 41: Added note (not from the manual): check the grid input voltage.
- 42: Listed in the manual's fault code table; the manual gives no remedy for this code.
- 42: Added note (not from the manual): check the grid input voltage.
- 43: Listed in the manual's fault code table; no separate remedy given.
- 44: Listed in the manual's fault code table; no separate remedy given.
- 51: Restart the unit. If the error happens again, return it to a repair center.
- 52: Restart the unit. If the error happens again, return it to a repair center.
- 55: Restart the unit. If the error happens again, return it to a repair center.
- 56: Check that the battery wires are connected well.
- 56: If the battery is connected well, return to a repair center.
- 61: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 61: The manual gives no remedy for this warning.
- 61: Added note (not from the manual): check the matching fault entries or contact a technician.
- 62: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 62: The manual gives no remedy for this warning.
- 62: Added note (not from the manual): check the matching fault entries or contact a technician.
- 63: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 63: The manual gives no remedy for this warning.
- 63: Added note (not from the manual): check the matching fault entries or contact a technician.
- 64: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 64: The manual gives no remedy for this warning.
- 64: Added note (not from the manual): check the matching fault entries or contact a technician.
- 67: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 67: The manual gives no remedy for this warning.
- 67: Added note (not from the manual): check the matching fault entries or contact a technician.
- 70: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 70: The manual gives no remedy for this warning.
- 70: Added note (not from the manual): check the matching fault entries or contact a technician.
- 72: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 72: The manual gives no remedy for this warning.
- 72: Added note (not from the manual): check the matching fault entries or contact a technician.
- 73: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 73: The manual gives no remedy for this warning.
- 73: Added note (not from the manual): check the matching fault entries or contact a technician.
- 74: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 74: The manual gives no remedy for this warning.
- 74: Added note (not from the manual): check the matching fault entries or contact a technician.
- 75: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 75: The manual gives no remedy for this warning.
- 75: Added note (not from the manual): check the matching fault entries or contact a technician.
- 76: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 76: The manual gives no remedy for this warning.
- 76: Added note (not from the manual): check the matching fault entries or contact a technician.
- 77: Warning codes as listed in the manual's Warning Indicator table (icon flashing).
- 77: The manual gives no remedy for this warning.
- 77: Added note (not from the manual): check the matching fault entries or contact a technician.

## 2026-12-02 - Phase 2b brand 22/64: Must PV1800 PRO series (must, 43 records)

- Source and parsing as above. All 43 db codes = the manual's 31 fault-table codes + 12 warning-table codes, same order; names match the table text (warning records carry a "Warning: " prefix). Step texts rewritten (see above); cause filled for the 15 troubleshooting records; page citation on all 43 ("19, 27" style: fault/warning table page + troubleshooting page where applicable).
- Build: db_build + db_verify 0 mismatches, CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1309/2728 records; cause coverage 43 -> 58.

## 2026-12-02 - FIMER PVS-330-TL fix-text rewrite: 42 records from the official alarm manual (parent-approved)

- Source: FIMER "PVS-330-TL Inverter Alarm Manual" REV_A_2026.06.12, internal Issue 01 (2026-05-11), official fimer.com PDF (56 pages, text layer present, tables extracted with pdfplumber word positions and verified visually against rendered pages). Printed page = PDF page - 2.
- Steps now carry: one severity line per record built from the manual's own Alarm Attribute (severity) and Impact on the System tables ("Manual severity: X[. Impact: Y]"), then the manual's Suggestion table rows verbatim, one step per row. Cause field filled for all 42 records from the Possible Cause table (Cause ID + text, verbatim). Page citation on all 42 (per-alarm section page).
- Removed: the paraphrased "Cause IDs X to Y (summary): " prefixes the db had wrapped around the verbatim suggestions, and 4 invented "Qualified technician only: switching or disconnecting is not for self-service." lines (codes 2010, 2062, 2064, 2068; the words "qualified"/"self-service" appear nowhere in the manual).
- Added: severity line for 2015 (the manual marks it Warning; the old record carried none). 2065 keeps the manual's footnote wording: "Minor for cause IDs 1 to 9, Warning for cause ID 10 (manual note)" (Alarm Attribute table footnote a, verified visually).
- Manual quirks kept verbatim and documented: 2001 suggestion 1-10 ends "...alarm cause IDs: String 2" (printed truncation, verified visually on printed page 7); bullet glyphs inside 2001 suggestion rows kept as printed. 13 records (2002-2008, 2021, 2031, 2041, 2042, 2070, 2071) were already verbatim and are unchanged except cause/page metadata where added.
- 25 manual alarm sections have no db record (2080 mentions another product; 2081-61440 were not readable in the brand-16 round); db remains a subset, names unchanged, no records added or deleted.
- Backup of data16.js before the rewrite: /tmp/data16.js.bak-20261202-fimerpvs. Old record texts kept below.

### Old texts (pre-rewrite)

- 2001: Manual severity: Major.
- 2001: Cause IDs 1 to 10 (PV array not properly configured, too many PV modules in series): 1. If the DC switch is on, check the series connection configurations of the PV string. If the maximum open-circuit voltage of the PV string is higher than the maximum input voltage, contact your vendor or technical support. If it is lower than the maximum input voltage, ensure that the maximum open-circuit voltage of the PV string is lower than or equal to the maximum operating voltage of the device. after the PV array is correctly configured, the device alarm is automatically cleared. 2. If the DC switch is off, contact your vendor or technical support.
- 2001: Cause IDs 13 to 22 (MPPT1 to MPPT10 PV string open-circuit voltage exceeds the limit at the current altitude): 1. Check the number of PV modules connected in series in MPPT1 PV string (MPPT2 to MPPT10 for cause IDs 14 to 22) by referring to the user manual. Ensure that the open-circuit voltage of the PV string is less than or equal to the maximum operating voltage allowed for the equipment at the current altitude. After the PV array configuration is corrected, the alarm will be automatically cleared. 2. Check whether the altitude is correctly configured.
- 2002: Manual severity: Major.
- 2002: Recommended: Check that the PV string power cable does not arc and is in good contact.
- 2003: Manual severity: Major.
- 2003: • Check whether the string cables arc or are in poor contact. • The following is the mapping between PV strings and alarm cause IDs: [IDs 1–n correspond to PV strings 1–n respectively.]
- 2004: Manual severity: Major. Impact: The device is shut down.
- 2004: Turn off the AC and DC switches, and check the input voltage. If the input voltage exceeds the upper limit, contact your vendor or technical support. If the voltage is within the normal range, turn on the AC and DC switches. If the fault persists, contact your vendor or technical support.
- 2005: Manual severity: Major. Impact: The device is shut down.
- 2005: Power off the device (turn off the AC switch and DC switch, and wait for a period specified on the device safety warning label), and then perform the following operations: Check whether the DC terminals are connected in reverse polarity. If yes, adjust the DC polarities.
- 2006: Manual severity: Major. Impact: The device is shut down.
- 2006: Power off the device (turn off the AC switch and DC switch, and wait for a period specified on the device safety warning label), and then perform the following operations: Check whether the DC terminals are short-circuited or connected in reverse polarity. If yes, adjust the DC bus cable connection.
- 2007: Manual severity: Major.
- 2007: Power off the device (turn off the AC switch and DC switch, and wait for a period specified on the device safety warning label), and then perform the following operations: Check whether the DC terminals are connected in series. If yes, adjust the DC bus cable connection.
- 2008: Manual severity: Major.
- 2008: Power off the device (turn off the AC switch and DC switch, and wait for a period specified on the device safety warning label), and then perform the following operations: Check whether the DC terminals are connected securely. If not, adjust the DC bus cable connection.
- 2009: Manual severity: Major.
- 2009: 1. Check the output-to-ground impedance of the PV array. If a short circuit or inadequate insulation is detected, rectify it.
- 2009: 2. If auto recovery from string-to-ground short-circuit protection is disabled, check and rectify the preceding faults, and manually clear the alarm.
- 2009: 3. If auto recovery from string-to-ground short-circuit protection is enabled, the alarm will be automatically cleared after fault recovery.
- 2010: Manual severity: Major.
- 2010: 1. If any DC SWITCH is OFF when the device is running, do not turn on the switch directly. (If the device appearance is abnormal, remove the DC terminals after the PV string current decreases to below 0.01 A.) Contact your vendor or technical support.
- 2010: 2. If the DC SWITCH is OFF during the first power-on, do not turn it on directly. (If the device appearance is abnormal, remove the DC terminals after the PV string current decreases to below 0.01 A.) Check the cable connection as required. If an exception is found, rectify it and then turn on the DC switch as required.
- 2010: 3. If any DC SWITCH is ON, turn off the AC and DC switches. Check the cable connection as required. If an exception is found, rectify it and then turn on the DC switch as required. If no exception is found, contact your vendor or technical support.
- 2010: Cable connection check requirements: (1) Check whether at least one PV string corresponding to the switch that is OFF is connected. (2) Check whether a PV string is reversely connected.
- 2010: Switch turn-on sequence: (1) Turn on the AUX SWITCH manually. (2) Wait for about 1 minute. After the PV indicator is on, turn on all DC SWITCH manually. (3) Turn off the AUX SWITCH manually.
- 2010: Qualified technician only: switching or disconnecting is not for self-service.
- 2011: Manual severity: Major.
- 2011: 1. Wait until the PV string current decreases to below 0.01 A, set DC SWITCH to OFF, and check whether the positive and negative terminals of the PV string are reversely connected and whether PV+ is short-circuited to PV–. If yes, rectify the PV string fault.
- 2011: 2. If the device fault persists after the PV string fault is rectified, reset the device on the local app or WebUI of the upper-layer controller. Alternatively, turn off the AC and DC switches, wait for 5 minutes, and then turn on the AC and DC switches.
- 2011: 3. The following is the mapping between PV strings and alarm cause IDs: [IDs 1–n correspond to PV strings 1–n respectively.]
- 2012: Manual severity: Warning.
- 2012: 1. Check whether the number of PV modules connected in series to this PV string is less than the number of PV modules connected in series to the other PV strings connected in parallel with this PV string. If yes, wait until the PV string current drops to below 0.01 A, set DC SWITCH to OFF, and adjust the number of PV modules in the PV string.
- 2012: 2. Check whether the PV string is shaded.
- 2012: 3. Check whether the open-circuit voltage of the PV string is normal.
- 2012: 4. Check whether PV modules in the PV string are connected in reverse polarity.
- 2012: 5. The following is the mapping between PV strings and alarm cause IDs: [IDs 1–n correspond to PV strings 1–n respectively.]
- 2013: Manual severity: Warning.
- 2013: 1. Check whether the PV string current is obviously lower than the currents of other PV strings.
- 2013: 2. If yes, check whether the PV string is shaded.
- 2013: 3. If the PV string is clean and not shaded, check whether any PV module is faulty.
- 2013: 4. The following is the mapping between PV strings and alarm cause IDs: IDs 1–n correspond to PV strings 1–n respectively.
- 2014: Manual severity: Major.
- 2014: 1. If no PID compensation device is deployed in the system, disable the PID protection function. Note: If the PID protection function is disabled but the nighttime reactive power compensation is enabled, PV module degradation may occur.
- 2014: 2. If there is a PID compensation device in the system, check whether it is faulty. If yes, rectify the fault.
- 2014: 3. Check whether the device and PID compensation device have consistent compensation direction settings. If not, adjust the settings based on the PV module model. (Note: If the PV– is set to positive offset, the voltage between the PV– of the device and the ground should be greater than 0 V to clear the alarm; if the PV+ is set to negative offset, the voltage between the PV+ of the device and the ground should be less than 0 V to clear the alarm.)
- 2014: 4. If the alarm occurs repeatedly, contact your dealer or technical support.
- 2015: 1. Check whether cables are properly connected to the inverter terminals.
- 2015: 2. Check whether cables are properly connected to the PV string terminals.
- 2015: 3. If a 2-in-1 terminal is used, check whether it is normal.
- 2015: 4. If the string connection status is manually configured, check whether the configured status is consistent with the actual connection status. The following is the mapping between PV strings and alarm cause IDs: [IDs 1–n correspond to PV strings 1–n respectively.]
- 2021: Manual severity: Major.
- 2021: Clear the AFCI check alarm and restart the device. If the fault persists, contact your vendor or technical support.
- 2031: Manual severity: Major. Impact: The device is shut down.
- 2031: Check the impedance of the phase wire to PE, locate the position with low impedance, and rectify the fault.
- 2032: Manual severity: Major. Impact: The device is shut down.
- 2032: 1. Check whether the AC voltage is normal.
- 2032: 2. Check whether the AC circuit is disconnected or the AC circuit breaker is OFF. If the AC switch is OFF, do not turn it on directly. Check whether the impedance of the device or external cables is normal. If the impedance is normal, turn on the AC switch. If the impedance is abnormal, contact your vendor or technical support.
- 2033: Manual severity: Major. Impact: The device is shut down.
- 2033: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2033: 2. If the alarm occurs frequently, check whether the power grid voltage is within the allowed range. If not, contact the local power operator. If yes, modify the power grid undervoltage protection threshold after obtaining the consent of the local power operator.
- 2033: 3. If the fault persists for a long time, check the connection between the AC switch and power cables.
- 2034: Manual severity: Major. Impact: The device is shut down.
- 2034: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2034: 2. If the alarm occurs frequently, check whether the power grid voltage is within the allowed range. If not, contact the local power operator. If yes, modify the power grid overvoltage protection threshold after obtaining the consent of the local power operator.
- 2034: 3. Check whether the peak voltage of the power grid is too high. If the fault occurs frequently and persists for a long time, contact the local power operator.
- 2035: Manual severity: Major. Impact: The device is shut down.
- 2035: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2035: 2. If the alarm occurs frequently, check whether the power grid voltage is within the normal range. If not, contact the local power operator.
- 2035: 3. If the fault persists for a long time, check the connection of the AC cable.
- 2035: 4. If the AC cable is correctly connected and the alarm persists and affects the operation of the plant, contact the local power operator.
- 2036: Manual severity: Major. Impact: The device is shut down.
- 2036: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2036: 2. If the alarm occurs frequently, check whether the power grid frequency is within the allowed range. If not, contact the local power operator. If yes, modify the power grid overfrequency protection threshold after obtaining the consent of the local power operator.
- 2037: Manual severity: Major. Impact: The device is shut down.
- 2037: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2037: 2. If the alarm occurs frequently, check whether the power grid frequency is within the allowed range. If not, contact the local power operator. If yes, modify the power grid underfrequency protection threshold after obtaining the consent of the local power operator.
- 2038: Manual severity: Major. Impact: The device is shut down.
- 2038: 1. If the alarm occurs occasionally, the power grid may be abnormal temporarily. The device automatically recovers after detecting that the power grid becomes normal.
- 2038: 2. If the alarm occurs frequently, check whether the power grid frequency is within the allowed range. If not, contact the local power operator.
- 2039: Manual severity: Major. Impact: The device is shut down.
- 2039: 1. The device detects its external working conditions in real time. After the fault is rectified, the device automatically recovers.
- 2039: 2. If the alarm occurs frequently and affects the operation of the power plant, check whether AC short circuit exists. If the fault persists, contact your vendor or technical support.
- 2040: Manual severity: Major. Impact: The device is shut down.
- 2040: 1. The device detects its external working conditions in real time. After the fault is rectified, the device automatically recovers.
- 2040: 2. If the alarm occurs frequently, contact your dealer or technical support.
- 2041: Manual severity: Major. Impact: The device is shut down.
- 2041: Check whether the AC cable connection is normal.
- 2042: Manual severity: Major.
- 2042: Check whether the AC cable connection is normal.
- 2051: Manual severity: Major. Impact: The device is shut down.
- 2051: 1. If the alarm occurs occasionally, the external circuit may be abnormal temporarily. The device will automatically recover after the fault is rectified.
- 2051: 2. If the alarm occurs frequently or persists, check whether the DC-to-ground resistance is too low.
- 2061: Manual severity: Major. Impact: The device is shut down.
- 2061: Power off the device (turn off the AC switch and DC switch, and wait for a period specified on the device safety warning label), and then perform the following operations:
- 2061: 1. Check that the PE cable of the device is connected properly.
- 2061: 2. If the device is connected to a TN power grid, check whether the neutral wire is properly connected and whether the voltage to ground is normal.
- 2061: 3. After powering on the device, check whether the output mode set on the device matches the actual cable connection.
- 2062: Manual severity: Major. Impact: The device cannot be started.
- 2062: Cause ID 1 (short circuit or poor insulation between the PV array and the ground): 1. Set Insulation resistance protection to the minimum value and restart the inverter. 2. Check that the PE cable of the device is correctly connected. 3. Check the output-to-ground impedance of the PV array. If a short circuit or inadequate insulation is detected, rectify it.
- 2062: Cause ID 2 (battery rack short-circuited to the ground or poor insulation): Send a shutdown command to devices connected to the same DC bus. Start insulation impedance detection for the battery rack to locate the fault. After the fault is located: 1. Check the battery rack-to-ground impedance. If a short circuit or inadequate insulation is found, rectify it. 2. Check that the PE cable of the device is correctly connected. 3. If the impedance is lower than the specified protection threshold in rainy and cloudy days, change the Insulation resistance protection threshold setting.
- 2062: Qualified technician only: switching or disconnecting is not for self-service.
- 2063: Manual severity: Minor. Impact: The device is shut down.
- 2063: 1. Check the ventilation and ambient temperature of the device installation position.
- 2063: 2. If the ventilation is poor or the ambient temperature exceeds the upper threshold, improve the ventilation and heat dissipation.
- 2063: 3. If the fault persists, contact your vendor or technical support.
- 2064: Manual severity: Major. Impact: The device is shut down.
- 2064: Cause IDs 1, 10, 11, 12, 20 (major fault in the internal circuit): 1. If any DC SWITCH is OFF, do not turn on the AC or DC switch. (If the device appearance is abnormal, remove the DC terminals after the PV string current decreases to below 0.01 A.) Contact your vendor or technical support. 2. If the DC SWITCH is not turned off, wait until the DC current has decreased to less than 0.01 A on the same day, turn off the AC and DC switches, disconnect the DC side, and contact the vendor or technical support. Do not turn on the DC switch or issue a reset command.
- 2064: Cause IDs 2 to 9 and 13 to 19 (internal circuit fault, or protection due to external factors such as the power grid): 1. Turn off the AC and DC switches, and check whether the harmonics from the power grid and the insulation of input and output power cables are normal. 2. If the power grid and cable insulation are normal, turn on the AC and DC switches 5 minutes later. If the fault persists, contact your vendor or technical support. 3. If the device appearance is abnormal, turn off the AC and DC switches, wait until the PV string current decreases to below 0.01 A, and remove the DC terminals.
- 2064: Qualified technician only: switching or disconnecting is not for self-service.
- 2065: Manual severity: Minor for cause IDs 1 to 9, Warning for cause ID 10 (manual note). Impact: The device cannot be started.
- 2065: Cause IDs 1 to 8 (update failed, or incorrect communication protocol version): 1. Perform the update again. 2. If the update fails for multiple times, contact your vendor or technical support.
- 2065: Cause ID 9 (device temperature too high, or DC side not powered on): 1. Wait until the device temperature drops or the DC power is turned on, and then perform the update again. 2. If the update fails multiple times, contact your vendor or technical support.
- 2065: Cause ID 10 (the optimizer needs to be updated): 1. Update the optimizer. 2. If the update fails multiple times, contact your vendor or technical support.
- 2066: Manual severity: Warning. Impact: The features under license control are not available without license permissions.
- 2066: 1. Apply for a new certificate.
- 2066: 2. Load the new certificate.
- 2067: Manual severity: Major.
- 2067: Cause ID 1 (power meter communication interrupted): 1. Check whether the configured power meter model is the same as the actual model. 2. Check whether the communications parameters for the power meter are the same as the RS485 configurations of the device. 3. Check whether the power meter is powered on and whether the RS485 communications cable is connected correctly. 4. Check whether the power supply to the power meter is abnormal due to a power grid failure.
- 2067: Cause ID 2 (the CT is disconnected from the meter): Check whether the CT is correctly connected to the meter.
- 2067: Cause ID 3 (the PT is disconnected from the meter): Check whether the PT is correctly connected to the meter.
- 2068: Manual severity: Minor.
- 2068: Cause IDs 1 to 5 (battery faulty, battery communication interrupted, battery circuit breaker disconnected while running, or a battery port connected to more than two batteries): 1. If the battery fault indicator is steady on or blinking, contact the battery supplier. 2. Check that the battery is enabled, the communications cable and power cable are connected correctly, and the communication parameters are consistent with the RS485 configuration on the device. 3. Check that the auxiliary power switch on the battery is set to ON. 4. Send a shutdown command, turn off the AC switch, DC switch, and battery switch. Wait for 5 minutes and turn on the battery switch, AC switch, and DC switch in sequence. 5. If batteries have been removed, set Battery type to None. 6. If the alarm persists, contact your vendor or technical support.
- 2068: Cause ID 6 (incompatible energy storage devices connected): 1. Remove incompatible energy storage devices by referring to the product documentation. 2. If the alarm persists, contact your vendor or technical support.
- 2068: Cause ID 7 (communication congestion due to low meter baud rate): 1. Manually negotiate the baud rate. For details, see the user manual. 2. If the negotiated baud rate of the RS485-2 bus is lower than 115200 bps, replace the meter with one that supports a higher baud rate. 3. If the fault persists, contact the vendor or technical support.
- 2068: Cause ID 8 (number of battery racks exceeds the upper limit): 1. Ensure that the number of connected battery racks does not exceed the upper limit. For details, see the user manual of the device. 2. If the fault persists, contact the vendor or technical support.
- 2068: Cause ID 9 (PV terminals incorrectly connected to the BAT terminals, or BAT terminals loose or not connected): 1. Check whether the BAT terminals are correctly and securely connected. 2. If the fault persists, contact the vendor or technical support.
- 2068: Cause ID 10 (ESS software version outdated; the manual says this applies only to the SUN2000-(6K-15K)-MBL0 series): Update the ESS software to the latest version.
- 2068: Qualified technician only: switching or disconnecting is not for self-service.
- 2070: Manual severity: Major.
- 2070: Check that the voltage at the grid connection point of the device is normal.
- 2071: Manual severity: Major.
- 2071: Check that the voltage at the grid connection point of the device is normal.
- 2072: Manual severity: Major.
- 2072: 1. Check whether the voltage at the grid connection point exceeds the upper threshold. If yes, contact the local power operator.
- 2072: 2. If you have confirmed that the voltage at the grid connection point exceeds the upper threshold, modify the overvoltage protection threshold after obtaining the consent of the local power operator.
- 2072: 3. Check whether the peak grid voltage exceeds the upper threshold.
- 2075: Manual severity: Warning.
- 2075: 1. Turn off the AC switch, DC switch, disconnect the external device connected to the alarm port, and power on the device again.
- 2075: 2. Manually clear the alarm by referring to the user manual. If the alarm persists, contact your dealer or technical support to rectify the fault. If the alarm is cleared, it indicates that the port is normal. Then check that the pins in the power port on the external device are not short-circuited.
- 2075: 3. After replacing the external device, start a self test according to the user manual and ensure that the port functions properly.
- 2077: Manual severity: Major.
- 2077: 1. Check whether the device output is short-circuited.
- 2077: 2. Check whether the device load exceeds the rated power.
- 2077: 3. If the irradiance or battery is low, remove some loads.
- 2077: 4. After the preceding problems are resolved, manually clear the alarm.

## 2026-12-02 - Phase 2b brand 23/64: FIMER PVS-330-TL (fimerpvs, 42 records)

- Source and parsing as above. All 42 db codes verified present in the manual's per-alarm sections in order; names match the manual's alarm names. Step texts rewritten (see above); cause filled for all 42 from the Possible Cause table; page citation on all 42.
- Build: db_build + db_verify 0 mismatches, CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1351/2728 records; cause coverage 58 -> 100.

## 2026-12-02 - Megarevo fix-text rewrite: 41 records from the official R12-R16KLNA-P6 user manual (parent-approved)

- Source: Megarevo R12~R16KLNA-P6 series (Color screen) hybrid inverter user manual (official megarevo.com PDF, 66 pages, text layer; extracted with pdfplumber rect-band + column cuts, every cell verified against 150dpi page renders). Fault diagnosis table in section 11, printed pp. 61-64. Printed page = PDF page - 1.
- Steps now carry the manual's Solutions cell verbatim, one step per (n) item, including the printed "(n)" markers. Cause field filled for all 41 from the Explanation column verbatim. Page citation on all 41 (05 spans printed 61-62).
- Removed: 18 db-authored lines — 17 "Added safety note (not from the manual): ..." lines and 1 "The manual gives no further remedy for this code." (05); the manual gives 05 one remedy, which is now its step. Also removed the "Manual cause: ..." step prefixes (cause now lives in the cause field; 19 of 41 old cause lines were paraphrased or expanded, e.g. 05, 15, 31).
- Merged cells kept as printed and shared per code: 07/08, 09/10, 19/20, 33-36, 39-42+45-48 each share one Explanation and one Solutions cell in the manual; each record carries the full shared text.
- Manual quirks kept verbatim and documented: 01 solution (3) ends "...then check" (printed truncation, verified visually); "Gird low vol" (07, printed typo for Grid); "Bat Low capacity" (05 content name); "Fan fail" (29) vs "fan fault" (37) are two distinct rows as printed; 31 solution "(1) Check power grid wiring" printed without a period; 05 solution continues "(SOC<100%-DOD)" on the next printed page.
- db codes == the manual table's 41 codes exactly; names unchanged (db names carry " - explanation" suffixes, documented in fault_meta review fields). Backup of data4.js before the rewrite: /tmp/data4.js.bak-20261202-megarevo. Old record texts kept below.

### Old texts (pre-rewrite)

- 01: Manual cause: Battery discharge over current. When the battery is loaded, the load is too large.
- 01: Nothing needed to do, wait one minute for the inverter to restart.
- 01: Check whether the load is in compliance with the specification.
- 01: Cut off all the power and shut down all the inverters, disconnect the load and plug in to restart the inverters, then check.
- 02: Manual cause: The load power is greater than the other power (PV, BAT).
- 02: Check whether the load is in compliance with the maximum power of the inverter.
- 02: Cut off all the power and shut down all the inverters, disconnect the load and plug in to restart the inverters, then check whether the load is short circuited if the fault has been eliminated.
- 02: Contact customer service if the error warning continues.
- 03: Manual cause: Battery disconnect (battery voltage not identified).
- 03: Check whether the battery is connected.
- 03: Check if the battery wiring port is open circuited.
- 03: Contact customer service if the error warning continues.
- 04: Manual cause: Battery voltage lower than the normal range.
- 04: Check the system settings. If so, power off and restart.
- 04: Check if the grid power is down. If so, wait for the grid to power up, the inverter will automatically charge.
- 04: Contact customer service if the error warning continues.
- 05: Manual cause: Bat Low capacity: the battery is lower than the set capacity (SOC<100%-DOD).
- 05: The manual gives no further remedy for this code.
- 06: Manual cause: The battery voltage is greater than the inverter maximum voltage.
- 06: Check the system settings. If so, power off and restart.
- 06: Contact customer service if the error warning continues.
- 07: Manual cause: Grid voltage is abnormal.
- 07: Check if the grid is abnormal.
- 07: Restart the inverter and wait until it functions normally.
- 07: Contact customer service if the error warning continues.
- 08: Manual cause: Grid voltage is abnormal.
- 08: Check if the grid is abnormal.
- 08: Restart the inverter and wait until it functions normally.
- 08: Contact customer service if the error warning continues.
- 09: Manual cause: Grid frequency is abnormal.
- 09: Check if the grid is abnormal.
- 09: Restart the inverter and wait until it functions normally.
- 09: Contact customer service if the error warning continues.
- 10: Manual cause: Grid frequency is abnormal.
- 10: Check if the grid is abnormal.
- 10: Restart the inverter and wait until it functions normally.
- 10: Contact customer service if the error warning continues.
- 11: Manual cause: Inverter GFCI exceeds the standard.
- 11: Check the PV string for direct or indirect grounding phenomenon.
- 11: Check the peripherals of the inverter for current leakage.
- 11: Contact the local inverter customer service if the fault remains unremoved.
- 11: Added safety note (not from the manual): treat it as a shock risk until a qualified technician has checked it.
- 14: Manual cause: BUS voltage is lower than normal.
- 14: Check the input mode setting is correct.
- 14: Restart the inverter and wait until it functions normally.
- 14: Contact customer service if the error warning continues.
- 15: Manual cause: BUS voltage is over the maximum value.
- 15: Check the input mode setting is correct.
- 15: Restart the inverter and wait until it functions normally.
- 16: Manual cause: The inverter current exceeds the normal value.
- 16: Restart the inverter and wait until it functions normally.
- 17: Manual cause: Battery charge current is over the inverter maximum.
- 17: Restart the inverter and wait until it functions normally.
- 18: Manual cause: Meter communication fail.
- 18: Check whether the meter communication line is connected correctly.
- 19: Manual cause: Inverter (INV) voltage is abnormal.
- 19: Check if the INV voltage is abnormal.
- 19: Restart the inverter and wait until it functions normally.
- 19: Contact customer service if the error warning continues.
- 20: Manual cause: Inverter (INV) voltage is abnormal.
- 20: Check if the INV voltage is abnormal.
- 20: Restart the inverter and wait until it functions normally.
- 20: Contact customer service if the error warning continues.
- 21: Manual cause: Inverter (INV) frequency is abnormal.
- 21: Check if the INV frequency is abnormal.
- 21: Restart the inverter and wait until it functions normally.
- 21: Contact customer service if the error warning continues.
- 22: Manual cause: The inverter temperature is higher than the allowed value.
- 22: Cut off all the power of the inverter and wait one hour, then turn on the power of the inverter.
- 23: Manual cause: Battery temperature is higher than the allowed value.
- 23: Disconnect the battery and reconnect it after an hour.
- 25: Manual cause: Battery temperature is lower than the allowed value.
- 25: Check the ambient temperature near the battery to see if it meets the specifications.
- 26: Manual cause: Grid side relay open circuit detection.
- 26: The manual says this code is used to detect whether the relay on the grid side is disconnected due to a fault. It gives no user remedy.
- 26: Added safety note (not from the manual): do not open the inverter yourself.
- 28: Manual cause: Communication between the lithium battery and the inverter is abnormal.
- 28: Check the cable, crystal, line sequence.
- 28: Check the battery switch.
- 29: Manual cause: Fan fault.
- 29: Check whether the inverter temperature is abnormal.
- 29: Check whether the fan runs properly (if you can see it).
- 31: Manual cause: The grid fault phase.
- 31: Check the power grid wiring.
- 32: Manual cause: PV arc fault.
- 32: Check the photovoltaic panels and the PV wire.
- 32: Contact customer service if the error warning continues.
- 32: Added safety note (not from the manual): treat this as a fire risk: keep people away from the PV wiring and call a qualified technician.
- 33: Manual cause: Hardware may be damaged and need to troubleshoot the cause.
- 33: Restart the inverter and wait until it functions normally.
- 33: Contact customer service if the error warning continues.
- 33: Added safety note (not from the manual): do not open the inverter yourself.
- 34: Manual cause: Hardware may be damaged and need to troubleshoot the cause.
- 34: Restart the inverter and wait until it functions normally.
- 34: Contact customer service if the error warning continues.
- 34: Added safety note (not from the manual): do not open the inverter yourself.
- 35: Manual cause: Hardware may be damaged and need to troubleshoot the cause.
- 35: Restart the inverter and wait until it functions normally.
- 35: Contact customer service if the error warning continues.
- 35: Added safety note (not from the manual): do not open the inverter yourself.
- 36: Manual cause: Hardware may be damaged and need to troubleshoot the cause.
- 36: Restart the inverter and wait until it functions normally.
- 36: Contact customer service if the error warning continues.
- 36: Added safety note (not from the manual): do not open the inverter yourself.
- 37: Manual cause: Fan fault.
- 37: Check whether the inverter temperature is abnormal.
- 37: Check whether the fan runs properly (if you can see it).
- 38: Manual cause: PV insulation to ground is low.
- 38: Check if the PE line is connected to the inverter and is connected to the ground.
- 38: Contact customer service if the error warning continues.
- 38: Added safety note (not from the manual): treat it as a shock risk until it is checked, do not touch the PV wiring.
- 39: Manual cause: The inverter may be damaged.
- 39: Restart the inverter and wait until it functions normally.
- 39: Contact customer service if the error warning continues.
- 39: Added safety note (not from the manual): do not open the inverter yourself.
- 40: Manual cause: The inverter may be damaged.
- 40: Restart the inverter and wait until it functions normally.
- 40: Contact customer service if the error warning continues.
- 40: Added safety note (not from the manual): do not open the inverter yourself.
- 41: Manual cause: The inverter may be damaged.
- 41: Restart the inverter and wait until it functions normally.
- 41: Contact customer service if the error warning continues.
- 41: Added safety note (not from the manual): do not open the inverter yourself.
- 42: Manual cause: The inverter may be damaged.
- 42: Restart the inverter and wait until it functions normally.
- 42: Contact customer service if the error warning continues.
- 42: Added safety note (not from the manual): do not open the inverter yourself.
- 45: Manual cause: The inverter may be damaged.
- 45: Restart the inverter and wait until it functions normally.
- 45: Contact customer service if the error warning continues.
- 45: Added safety note (not from the manual): do not open the inverter yourself.
- 46: Manual cause: The inverter may be damaged.
- 46: Restart the inverter and wait until it functions normally.
- 46: Contact customer service if the error warning continues.
- 46: Added safety note (not from the manual): do not open the inverter yourself.
- 47: Manual cause: The inverter may be damaged.
- 47: Restart the inverter and wait until it functions normally.
- 47: Contact customer service if the error warning continues.
- 47: Added safety note (not from the manual): do not open the inverter yourself.
- 48: Manual cause: The inverter may be damaged.
- 48: Restart the inverter and wait until it functions normally.
- 48: Contact customer service if the error warning continues.
- 48: Added safety note (not from the manual): do not open the inverter yourself.

## 2026-12-02 - Phase 2b brand 24/64: Megarevo R12-R16KLNA-P6 (megarevo, 41 records)

- Source and parsing as above. All 41 db codes = the manual table's 41 codes, same order; names match the Content column. Step texts rewritten (see above); cause filled for all 41; page citation on all 41.
- Build: db_build + db_verify 0 mismatches, CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1392/2728 records; cause coverage 100 -> 141.

## 2026-12-02 - REFUsol fix-text rewrite: 41 records from the official REFUsol 20K-50K-3/4T user manual (parent-approved standing approval)

- Source: REFUsol 02050K-34T User Manual V02 EN (official refu.com PDF, 81 pages, text layer; extracted with pdfplumber word positions + column cuts, merged-cell groups by row-band union, every record verified against rendered pages and an independent whitespace-insensitive containment check of all 41 solution and description cells against per-column page crops). Alarm table in chapter 8 Troubleshooting, columns ID | Name | Description | Solution, printed pp. 64-71. Printed page = PDF page index - 2.
- Steps now carry the manual's Solution cell verbatim, one step per record (the cells are single unnumbered paragraphs). Cause field filled for all 41 from the Description column verbatim. Page citation on all 41 (09 spans printed 64-65, 50 spans 67-68, 57-59 shared cell spans 68-69).
- Removed: the old paraphrased step texts. Only 7 of 41 old records contained the manual's full solution wording; the rest were paraphrases (e.g. old 01 "the reason may be the power grid" vs manual "then the reason may be the power grid"; old 49 "Switch the DC switch OFF, wait 5 minutes and switch it ON again" vs manual "wait 5 minutes and then switch the DC switch ON"). Old record 01 also carried a second generalized step that is the manual's remedy for ID04 (a code not in the db); that text is no longer attached to 01.
- Merged Solution cells kept as printed and shared per code group: 01-03, 06-07, 10-11, 15-24, 26-27, 49-55, 57-59, 65-70 each share one Solution cell in the manual; each record carries the full shared cell text.
- Manual quirks kept verbatim and documented: 17 Description prints "Grid current measurement errort" (printed trailing-t typo, confirmed against the rendered page); 09 solution ends "...its normal operating state" with no period across the printed 64-65 page break; 50 Description ends "...is not consistent" with no period (printed 67-68 break); 51 and 52 Descriptions also print without a trailing period; name-column wraps like "IpvUnbala nce" are the manual's line wraps of IpvUnbalance (db names unchanged).
- db is a subset of the manual table: the 41 db codes (01-07, 09-12, 14-23, 28-30, 33, 49-59, 65-69) all match the table's 63 readable codes; the remaining table IDs are not added (no invented records). Names unchanged. Backup of data2.js before the rewrite: /tmp/data2.js.bak-refusol-20261202-225748 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- 01: If the alarm occurs occasionally, the reason may be the power grid. The inverter automatically returns to its normal operating state when the grid is back to normal.
- 01: If the alarm occurs frequently, check whether the grid voltage/frequency is within a permissible range. If it is, check the AC circuit breaker and the AC cables of the inverter.
- 01: If it occurs repeatedly, contact technical support to adjust the voltage and frequency limits after approval from the local grid operator.
- 02: If the alarm occurs occasionally, the reason may be the power grid. The inverter automatically returns to its normal operating state when the grid is back to normal.
- 02: If the alarm occurs frequently, check whether the grid voltage/frequency is within a permissible range. If it is, check the AC circuit breaker and the AC cables of the inverter.
- 02: If it occurs repeatedly, contact technical support to adjust the voltage and frequency limits after approval from the local grid operator.
- 03: If the alarm occurs occasionally, the reason may be the power grid. The inverter automatically returns to its normal operating state when the grid is back to normal.
- 03: If the alarm occurs frequently, check whether the grid voltage/frequency is within a permissible range. If it is, check the AC circuit breaker and the AC cables of the inverter.
- 03: If it occurs repeatedly, contact technical support to adjust the voltage and frequency limits after approval from the local grid operator.
- 04: If the alarm occurs occasionally, the reason may be the power grid. The inverter automatically returns to its normal operating state when the grid is back to normal.
- 04: If the alarm occurs frequently, check whether the grid voltage/frequency is within a permissible range. If it is, check the AC circuit breaker and the AC cables of the inverter.
- 04: If it occurs repeatedly, contact technical support to adjust the voltage and frequency limits after approval from the local grid operator.
- 05: Check whether too few PV modules have been switched in series and correct this if required. The inverter automatically returns to its normal operating state.
- 06: Check whether the grid voltage is fluctuating strongly.
- 07: Check whether the grid voltage is fluctuating strongly.
- 09: Check whether too many PV modules have been switched in series and correct this if required. The inverter automatically returns to its normal operating state.
- 10: Check the setting of the MPPT input mode (parallel mode/independent mode) of the inverter and correct it if required.
- 11: Check the setting of the MPPT input mode (parallel mode/independent mode) of the inverter and correct it if required.
- 12: If the error occurs occasionally, external factors may be to blame; the inverter automatically returns to its normal operating state.
- 12: If it occurs frequently and lasts for a prolonged period, check whether the insulation resistance between the PV generator and earth (ground) is too low and examine the PV cable insulation.
- 14: Check whether the input current is higher than the maximum permissible input current of the inverter. Check the input cables. If both are correct, contact the technical support department.
- 15: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 16: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 17: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 18: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 19: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 20: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 21: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 22: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 23: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 28: Check the setting of the MPPT input mode (parallel mode/independent mode) of the inverter and correct if required.
- 29: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 30: Check whether the input current is higher than the maximum permissible input current of the inverter, then check the input cables. If both are correct, contact the technical support department.
- 33: Check whether the power is outside the permissible range. If so, set the power to the correct range.
- 49: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 50: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 51: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 52: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 53: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 54: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 55: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 56: Check the insulation resistance between the PV generator and earth (ground), and rectify the error in the event of short-circuiting.
- 57: Ensure that the mounting position and method both comply with the necessary requirements.
- 57: Check whether the ambient temperature at the installation location exceeds the upper limit; if so, improve the ventilation to reduce the temperature.
- 58: Ensure that the mounting position and method both comply with the necessary requirements.
- 58: Check whether the ambient temperature at the installation location exceeds the upper limit; if so, improve the ventilation to reduce the temperature.
- 59: Ensure that the mounting position and method both comply with the necessary requirements.
- 59: Check whether the ambient temperature at the installation location exceeds the upper limit; if so, improve the ventilation to reduce the temperature.
- 65: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 66: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 67: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 68: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.
- 69: Internal inverter error. Switch the DC switch OFF, wait 5 minutes and switch it ON again. Check whether the error is rectified; if not, contact the technical support department.

## 2026-12-02 - fault_meta.json shape fix: fimerpvs, megarevo converted to the nested records shape

- db_build.py reads only the documented nested shape ({"<brand>": {"records": {"<code>": {"page", "cause"}}}}); the flat entries committed for fimerpvs and megarevo were silently ignored, so their page and cause values never reached inverterfix.db (db rows had NULL page/cause while delta and must populated). Both entries converted to the nested shape with every page and cause value unchanged; refusol added in the nested shape. Rebuilt db now carries page+cause on all 41 refusol, 41 megarevo and 42 fimerpvs rows; db_verify 0 mismatches; no record text changed.

## 2026-12-02 - Phase 2b brand 25/64: REFUsol 20K-50K-3/4T (refusol, 41 records)

- Source and parsing as above. The 41 db codes are a subset of the alarm table's 63 readable codes (01-07, 09-12, 14-23, 28-30, 33, 49-59, 65-69); names match the Name column. Step texts rewritten (see above); cause filled for all 41 from the Description column verbatim; page citation on all 41.
- Build: data2.js + fault_meta.json committed first; build-db bot rebuilt inverterfix.db from canonical sources; local db synced to the bot's bytes before reports; db_verify 0 mismatches; CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1433/2728 records; cause coverage 141 -> 182.
- Commit note: the fault_meta.json commit (ed867b6f) carries an unrelated pre-filled editor draft title ("Update print statement from 'Hello' to 'Goodbye'") that the commit dialog kept; its content is exactly the intended fault_meta.json change (verified semantically identical to the reviewed local file). The same commit normalized the file's JSON indentation to 2 spaces.

## 2026-12-02 - EG4 12kPV fix-text rewrite: 38 records from the official Troubleshooting & Maintenance Guide (parent-approved standing approval)

- Source: EG4 12kPV Hybrid Inverter Troubleshooting & Maintenance Guide v1.2.8 (official eg4electronics.com PDF, 24 pages, text layer). Fault list in section 4.3.1 (printed pp. 10-11), alarm list in section 4.4 (printed pp. 12-13). Printed page = PDF page index - 1. Extraction transcribed from 150dpi page renders and every record then verified by an independent whitespace-insensitive containment check of all 38 meaning and troubleshooting texts against the PDF text layer (line-tolerance word grouping, upright-normal glyphs only); name/meaning consistency checked for all 38.
- The guide gives no numeric codes; db records are name-keyed (fault_meta keys "name:<exact record name>"). db names = "<LCD name> - <meaning>"; the "(fault)"/"(alarm)" suffixes on the two PV short circuit records are db disambiguators (the guide has one PV short circuit row in each list); names unchanged.
- Steps now carry the TROUBLESHOOTING cell verbatim, one step per record; numbered items keep the printed "(n.)" markers inside the single cell text. Cause field filled for all 38 from the MEANING column verbatim. Page citation on all 38 (printed 10 for faults, 11 for the parallel-system faults, 12-13 for alarms).
- Removed from every record: the db-authored framing line "Shown on the LCD as a fault/alarm. <meaning>." (the meaning now lives in the cause field). 23 of 38 old step sets already contained the manual's troubleshooting text; the other 15 were paraphrased or edited (e.g. old EPS short circuit "to see if the fault remains" vs manual "to see if fault remains"; old PV volt high "Check if the PV string voltage" vs manual "Please check if the PV string voltage"; old EPS connect fault "are wired correctly" normalized the manual's printed "are wired. correctly." - the rewrite restores the manual's exact wording including the printed period, documented here).
- Shared TROUBLESHOOTING cells kept as printed and shared per row group, as the guide prints them: M3 Rx failure/Model fault; EPS short circuit/EPS power reversed; Bus short circuit/Relay fault/M8 Tx failure/M3 Tx failure; Bus sample fault/Inconsistent/M8 Rx fault; LCD com failure/Fwm mismatch/Fan stuck.
- db is a subset of the guide's lists: the fault list's 24 rows minus 9 the header note marks as not unambiguous in the extracted text (Model fault, Bus short circuit, Relay fault, Vbus over range, M8 Tx failure, M3 Tx failure, Bus sample fault, Inconsistent, M8 Rx fault) = the 15 db fault records; all 23 alarm-list rows are in the db. LCD-screen-only alarms without table rows (Auto test failure, Bat reversed, Trip by no AC, Trip by Fac/Vac abnormal, Trip by iso low, Alarm A) are not in the table and not added (no invented records).
- Backup of data17.js before the rewrite: /tmp/data17.js.bak-eg4-20261202-233429 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- M3 Rx failure - M3 microprocessor fails to receive data from DSP: Shown on the LCD as a fault. M3 microprocessor fails to receive data from DSP.
- M3 Rx failure - M3 microprocessor fails to receive data from DSP: Restart the inverter. If the error persists, contact the supplier.
- EPS short circuit - Inverter detected short-circuit on load output terminals: Shown on the LCD as a fault. Inverter detected short-circuit on load output terminals.
- EPS short circuit - Inverter detected short-circuit on load output terminals: Check if the L1, L2, and N wires are connected correctly at the inverter load output terminal.
- EPS short circuit - Inverter detected short-circuit on load output terminals: Disconnect the load breaker to see if the fault remains. If the fault persists, contact the supplier.
- EPS power reversed - Inverter detected power flowing into load terminal: Shown on the LCD as a fault. Inverter detected power flowing into load terminal.
- EPS power reversed - Inverter detected power flowing into load terminal: Restart the inverter. If the fault persists, contact the supplier.
- EPS connect fault - Load terminal and grid terminal are connected wired incorrectly or reversed: Shown on the LCD as a fault. Load terminal and grid terminal are connected wired incorrectly or reversed.
- EPS connect fault - Load terminal and grid terminal are connected wired incorrectly or reversed: Check if the wires on load terminal and grid terminal are wired correctly. If the fault persists, contact the supplier.
- PV volt high - PV voltage is too high: Shown on the LCD as a fault. PV voltage is too high.
- PV volt high - PV voltage is too high: Check if the PV string voltage is within the inverter specification. If string voltage is within range and this fault persists, contact the supplier.
- Hard over curr - Hardware level over current protection triggered: Shown on the LCD as a fault. Hardware level over current protection triggered.
- Hard over curr - Hardware level over current protection triggered: Restart the inverter. If the fault persists, contact the supplier.
- Neutral fault - Voltage between N and G is greater than 30V: Shown on the LCD as a fault. Voltage between N and G is greater than 30V.
- Neutral fault - Voltage between N and G is greater than 30V: Ensure the neutral wire is connected correctly.
- PV short circuit (fault) - Short circuit detected on PV input: Shown on the LCD as a fault. Short circuit detected on PV input.
- PV short circuit (fault) - Short circuit detected on PV input: Disconnect all PV strings from the inverter. If the error persists, contact the supplier.
- Temperature fault - Heat sink temperature too high: Shown on the LCD as a fault. Heat sink temperature too high.
- Temperature fault - Heat sink temperature too high: Install the inverter in a place with good ventilation and no direct sunlight.
- Temperature fault - Heat sink temperature too high: If the installation site is okay, check if the NTC connector inside the inverter is loose.
- Para Comm error - Parallel communication abnormal: Shown on the LCD as a fault. Parallel communication abnormal.
- Para Comm error - Parallel communication abnormal: Check whether the connection of the parallel cable is loose. Connect the parallel cable correctly.
- Para Comm error - Parallel communication abnormal: Ensure the PIN status of the CAN communication cable from the first to the end inverter is connected correctly.
- Para master loss - No Master in the parallel system: Shown on the LCD as a fault. No Master in the parallel system.
- Para master loss - No Master in the parallel system: If a Master has been configured in the system, the fault will automatically be removed after the Master works.
- Para master loss - No Master in the parallel system: If a Master has not been configured and there are only Slaves in the system, set the Master first. For a single-unit system, set the inverter role as "1 phase Master".
- Para rating Diff - Rated power of parallel inverters is inconsistent: Shown on the LCD as a fault. Rated power of parallel inverters is inconsistent.
- Para rating Diff - Rated power of parallel inverters is inconsistent: Confirm that the rated power of all inverters is the same.
- Para Phase set error - Incorrect setting of phase in parallel: Shown on the LCD as a fault. Incorrect setting of phase in parallel.
- Para Phase set error - Incorrect setting of phase in parallel: First confirm the wiring for the parallel system is correct. Once verified, connect each inverter to the grid. The system will automatically detect the phase sequence and the fault resolves automatically after that. If the fault persists, contact the supplier.
- Para Gen in Accord - Inconsistent generator connection in parallel: Shown on the LCD as a fault. Inconsistent generator connection in parallel.
- Para Gen in Accord - Inconsistent generator connection in parallel: Some inverters are connected to generators and some are not. Confirm all inverters in parallel are connected to a common generator output, or none are connected to generators.
- Para sync loss - Parallel inverter fault: Shown on the LCD as a fault. Parallel inverter fault.
- Para sync loss - Parallel inverter fault: Restart the inverter. If the fault persists, contact the supplier.
- Bat com failure - Inverter fails to communicate with battery: Shown on the LCD as an alarm. Inverter fails to communicate with battery.
- Bat com failure - Inverter fails to communicate with battery: Check if the communication cable pinout is correct, and if the correct battery brand is selected on the inverter LCD. If all is correct but the alarm persists, contact the supplier.
- AFCI com failure - Inverter fails to communicate with AFCI module: Shown on the LCD as an alarm. Inverter fails to communicate with AFCI module.
- AFCI com failure - Inverter fails to communicate with AFCI module: Restart inverter. If the error continues, contact the supplier.
- AFCI high - PV arc fault is detected: Shown on the LCD as an alarm. PV arc fault is detected.
- AFCI high - PV arc fault is detected: Check each PV string for correct open-circuit voltage and short-circuit current. If the PV strings are in good condition, clear the alarm on the inverter LCD.
- Meter com failure - Inverter fails to communicate with the meter: Shown on the LCD as an alarm. Inverter fails to communicate with the meter.
- Meter com failure - Inverter fails to communicate with the meter: Check if the communication cable is connected correctly and in good working condition. Restart inverter. If the alarm persists, contact the supplier.
- Bat Fault - Battery cannot charge or discharge: Shown on the LCD as an alarm. Battery cannot charge or discharge.
- Bat Fault - Battery cannot charge or discharge: Check the battery communication cable for correct pinout on both inverter and battery end.
- Bat Fault - Battery cannot charge or discharge: Check if an incorrect battery brand is selected.
- Bat Fault - Battery cannot charge or discharge: Check if there is a fault on the battery indicator. If there is, contact the battery supplier.
- LCD com failure - LCD fails to communicate with M3 microprocessor: Shown on the LCD as an alarm. LCD fails to communicate with M3 microprocessor.
- LCD com failure - LCD fails to communicate with M3 microprocessor: Restart the inverter. If the fault still occurs, contact the supplier.
- Fwm mismatch - Firmware version mismatch between the microprocessors: Shown on the LCD as an alarm. Firmware version mismatch between the microprocessors.
- Fwm mismatch - Firmware version mismatch between the microprocessors: Restart the inverter. If the fault still occurs, contact the supplier.
- Fan stuck - Cooling fan(s) are stuck: Shown on the LCD as an alarm. Cooling fan(s) are stuck.
- Fan stuck - Cooling fan(s) are stuck: Restart the inverter. If the fault still occurs, contact the supplier.
- Trip by GFCI high - Inverter detected leakage current on AC side: Shown on the LCD as an alarm. Inverter detected leakage current on AC side.
- Trip by GFCI high - Inverter detected leakage current on AC side: Check if there is a ground fault on grid and load side.
- Trip by GFCI high - Inverter detected leakage current on AC side: Restart inverter. If the alarm persists, contact the supplier.
- Trip by dci high - Inverter detected high DC injection current on Grid terminal: Shown on the LCD as an alarm. Inverter detected high DC injection current on Grid terminal.
- Trip by dci high - Inverter detected high DC injection current on Grid terminal: Restart inverter. If the alarm persists, contact the supplier.
- PV short circuit (alarm) - Inverter detected a short circuit in PV input: Shown on the LCD as an alarm. Inverter detected a short circuit in PV input.
- PV short circuit (alarm) - Inverter detected a short circuit in PV input: Check whether each PV string is connected correctly.
- PV short circuit (alarm) - Inverter detected a short circuit in PV input: Restart inverter. If the alarm persists, contact the supplier.
- GFCI module fault - GFCI module is abnormal: Shown on the LCD as an alarm. GFCI module is abnormal.
- GFCI module fault - GFCI module is abnormal: Restart inverter. If the alarm persists, contact the supplier.
- Bat volt high - Battery voltage too high: Shown on the LCD as an alarm. Battery voltage too high.
- Bat volt high - Battery voltage too high: Check whether the battery voltage exceeds 59.9V; battery voltage should be within inverter specification.
- Bat volt low - Battery voltage too low: Shown on the LCD as an alarm. Battery voltage too low.
- Bat volt low - Battery voltage too low: Check whether the battery voltage is under 40V; battery voltage should be within inverter specification.
- Bat open - Battery is disconnected from inverter: Shown on the LCD as an alarm. Battery is disconnected from inverter.
- Bat open - Battery is disconnected from inverter: Check battery breaker or battery fuse. Reconnect as needed.
- Off-grid overload - Overload on Load terminal: Shown on the LCD as an alarm. Overload on Load terminal.
- Off-grid overload - Overload on Load terminal: Check if load power on inverter LOAD terminal is within inverter specification.
- Off-grid overvolt - Load voltage is too high: Shown on the LCD as an alarm. Load voltage is too high.
- Off-grid overvolt - Load voltage is too high: Restart inverter. If the alarm persists, contact the supplier.
- Meter reversed - Meter connection is reversed: Shown on the LCD as an alarm. Meter connection is reversed.
- Meter reversed - Meter connection is reversed: Check if the meter communication cable is connected correctly on the inverter and meter sides.
- Off-grid dcv high - High DC voltage component on load output when running off-grid: Shown on the LCD as an alarm. High DC voltage component on load output when running off-grid.
- Off-grid dcv high - High DC voltage component on load output when running off-grid: Restart inverter. If the alarm persists, contact the supplier.
- RSD Active - Rapid shutdown activated: Shown on the LCD as an alarm. Rapid shutdown activated.
- RSD Active - Rapid shutdown activated: Check if the RSD switch is pressed.
- Para phase loss - Phase losing in parallel system: Shown on the LCD as an alarm. Phase losing in parallel system.
- Para phase loss - Phase losing in parallel system: Confirm that the wiring of the inverter is correct. If the Master is set to 3-phase Master, the number of parallel inverters must be 3 or more (grid input of each inverter connected to Grid L1, L2, L3).
- Para phase loss - Phase losing in parallel system: If the Master is set to 2x 208 Master, the number of parallel inverters must be 2 or more (grid input of each inverter connected to Grid L1, L2, L3).
- Para no BM set - Master is not set in the parallel system: Shown on the LCD as an alarm. Master is not set in the parallel system.
- Para no BM set - Master is not set in the parallel system: Set one of the inverters in the parallel system as the Master.
- Para multi BM set - Multiple Primaries have been set in the parallel system: Shown on the LCD as an alarm. Multiple Primaries have been set in the parallel system.
- Para multi BM set - Multiple Primaries have been set in the parallel system: At least two inverters are set as the Master. Keep one Master and set the other as Slave.

## 2026-12-02 - Phase 2b brand 26/64: EG4 12kPV (eg4, 38 records)

- Source and parsing as above. All 38 db records map to the guide's fault/alarm list rows (15 faults of 24 rows, 23 alarms = the full alarm list); names match the LCD names with the meaning appended. Step texts rewritten (see above); cause filled for all 38 from the MEANING column verbatim; page citation on all 38 (printed 10-13). fault_meta entry name-keyed (the guide gives no numeric codes).
- Build: data17.js + fault_meta.json committed first; build-db bot rebuilt inverterfix.db from canonical sources; local db synced to the bot's bytes before reports; db_verify 0 mismatches; CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1471/2728 records; cause coverage 182 -> 220.

## 2026-12-03 - LuxPower LXP 3-6K fix-text rewrite: 38 records from the official user manual (Phase 2b standing rewrite standard)

- Source: LuxPower LXP 3-6K hybrid user manual 2024-08-28 (official luxpowertek.com PDF, 56 pages, text layer). Section 6.1.3 Troubleshooting Based On LCD Displays, table Code | Description | LCD Display | Trouble shooting, printed pp. 42-44. Printed page = PDF page index - 3. Extraction by pdfplumber word positions with midpoint row bands and per-table column cuts (the W table's LCD Display column extends past the E table's, per-page cuts used), verified against 150dpi page renders and an independent whitespace-insensitive containment check of all 38 description and trouble-shooting texts against the text layer (0 failures).
- Steps now carry the Trouble shooting cell verbatim, one step per record. Cause field filled for all 38 from the Description column verbatim. Page citation on all 38 (E-codes printed 42-43, W-codes printed 44).
- All 38 old step texts were paraphrases (0 of 38 contained the manual's wording, e.g. old E000 "Restart the inverter. If the error still exists, contact us." vs manual "Restart inverter, if the error still exist, contact us"). Removed: 16 db-authored "Qualified technician only: switching or disconnecting is not for self-service." lines (not from the manual).
- Manual quirks kept verbatim and documented: "fault1" (E000, no space); "voltageis" (E021, no space); "at less." (E010, printed for "at least"); "manufactyre" (W004, printed for "manufacture"); "have choose" (W000); "subordinates. and balance resistor" (E009, printed period); "triphase" (E015); E001 Model fault's remedy is the CAN-cable check and E008 Parallel CAN fault's remedy is the model reset - the remedies read swapped in the manual itself and are kept exactly as printed.
- db codes == the manual table's 38 codes exactly (E000-E031 partial list per the manual, W000-W030); names match the Description column. Backup of data.js before the rewrite: /tmp/data.js.bak-lux-20261202-235833 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- E000: Restart the inverter. If the error still exists, contact us.
- E000: Qualified technician only: switching or disconnecting is not for self-service.
- E001: Check the parallel CAN cables between the inverters, and that the balance resistor is in the right place.
- E008: Reset the model. Check that the safety standard switch is in the right place.
- E009: Check the parallel CAN cables between primary and subordinates, and the balance resistor.
- E009: Check whether the parallel system lacks a primary inverter, and reconfigure a primary.
- E010: Check whether the parallel system has two or more primaries.
- E010: Only one primary is allowed. Reconfigure the others as subordinates.
- E011: Check the AC connection between the parallel inverters.
- E012: Check the UPS L, N connection.
- E012: Disconnect the UPS connector. If the error still exists, contact us.
- E012: Qualified technician only: switching or disconnecting is not for self-service.
- E013: Restart the inverter. If the error still exists, contact us.
- E013: Qualified technician only: switching or disconnecting is not for self-service.
- E015: Check the AC connection between the three-phase parallel system.
- E016: Restart the inverter. If the error still exists, please contact us.
- E016: Qualified technician only: switching or disconnecting is not for self-service.
- E017: Restart the inverter. If the error still exists, please contact us.
- E017: Qualified technician only: switching or disconnecting is not for self-service.
- E018: Restart the inverter. If the error still exists, please contact us.
- E018: Qualified technician only: switching or disconnecting is not for self-service.
- E019: Wait for the inverter to restart automatically. If this error repeats several times, please contact us.
- E020: Check the UPS and AC connections.
- E021: Check the PV input connection and whether the PV voltage is within range.
- E022: Restart the inverter. If the error still exists, please contact us.
- E022: Qualified technician only: switching or disconnecting is not for self-service.
- E023: Check the neutral connection.
- E024: Disconnect both PV connections. If the error still exists, contact us.
- E024: Qualified technician only: switching or disconnecting is not for self-service.
- E025: Check the NTC connection.
- E026: Restart the inverter. If the error still exists, please contact us.
- E026: Qualified technician only: switching or disconnecting is not for self-service.
- E027: Restart the inverter. If the error still exists, please contact us.
- E027: Qualified technician only: switching or disconnecting is not for self-service.
- E031: Restart the inverter. If the error still exists, please contact us.
- E031: Qualified technician only: switching or disconnecting is not for self-service.
- W000: Check that the communication cable is right and the right battery brand is chosen. If the warning still exists, contact us.
- W003: Fix the communication cable. If the warning still exists, contact us.
- W004: Restart the battery. If the warning still exists, please contact us and the battery manufacturer.
- W004: Qualified technician only: switching or disconnecting is not for self-service.
- W005: Restart the inverter. If the warning still exists, please contact us.
- W005: Qualified technician only: switching or disconnecting is not for self-service.
- W016: Check the AC connection.
- W017: Check the AC grid voltage.
- W018: Check the AC grid frequency.
- W020: Restart the inverter. If the error still exists, please contact us.
- W020: Qualified technician only: switching or disconnecting is not for self-service.
- W021: Restart the inverter. If the error still exists, please contact us.
- W021: Qualified technician only: switching or disconnecting is not for self-service.
- W022: Restart the inverter. If the error still exists, please contact us.
- W022: Qualified technician only: switching or disconnecting is not for self-service.
- W023: Check and fix the PV input connection.
- W025: Check and fix the battery connection.
- W026: Check and fix the battery connection.
- W027: Check and fix the battery connection.
- W028: Check and adjust the UPS load.
- W030: Check and fix the meter connection.

## 2026-12-03 - Phase 2b brand 28/64: SolaX X3-PRO G2 (solaxg2, 38 records) - pages + causes; steps already verbatim

- Source: SolaX X3-PRO G2 User Manual Version 14.0 (2026-01-12, official solaxpower.com PDF, 118 pages, text layer). Section 12.2 Troubleshooting, Table 12-1 Troubleshooting list (30 rows) and Table 12-2 Other faults (10 rows), printed pp. 82-86. Printed page = PDF page index - 8. Extraction by pdfplumber word positions using the table's own horizontal ruling lines as row bands (column cut at x=131), verified against rendered pages (printed 82, 83 and 86 inspected) and an independent whitespace-insensitive containment check of every extracted line against the page text layer (0 failures).
- All 38 db records were ALREADY the manual's bullet text verbatim (38/38 step lists identical), so no step text changed. Added per-record page citations for all 38 (Table 12-1 printed 82-85, Table 12-2 printed 85-86) and cause for the 30 Table 12-1 records from the diagnosis line verbatim (e.g. "Over Current Fault."). The 8 Table 12-2 symptom records have no diagnosis line in the manual, so they carry page only.
- db names match the manual: Table 12-1 rows are "<fault code>: <diagnosis line>" and Table 12-2 rows are the symptom names as printed. fault_meta entry is name-keyed (this source gives no numeric codes).
- Manual quirks kept verbatim: "Check if there is foreign objects stuck in the fan." (grammar as printed); "Check if the inverter correctly and normally connected to PV or grid." (missing "is" as printed); the LCD-screen row's first remedy line has no bullet mark in the manual ("Check if the input voltage of PV is greater than 200 V.").
- Coverage gap found and left as-is: Table 12-2 has two more rows the db does not carry ("No display on meter after power on", "Abnormal electrical data on meter"). Not added; adding records is outside the approved rewrite shape - flagged for a decision.
- Build: fault_meta.json only (no data file changed); build-db bot rebuilt inverterfix.db; local db synced to the bot's bytes before reports; db_verify 0 mismatches; CONSISTENCY OK (2728 records, 64 brands, V 2693 / A 3 / T 32). Retrieval re-measured unchanged: P@1 0.945, MRR 0.972, 0 not_found / 727 probes. Reports regenerated in the same cycle. Page-citation coverage now 1547/2728 records; cause coverage 286 -> 316.
- Correction to earlier briefs: the cause-coverage numbers reported for brands 26-27 (220 -> 258) were understated; the database's actual counts are 248 after brand 26 (eg4) and 286 after brand 27 (lux). Current count 316 is measured directly from the database.

- Decision (2026-12-03, relayed via parent under Amr's 2025-11-29 standing rule "no new records until everything is reviewed word-for-word"): the two SolaX Table 12-2 rows missing from the db ("No display on meter after power on", "Abnormal electrical data on meter") stay OUT until the full-review pass; noted here for that pass.

## 2026-12-03 - Phase 2b brand 29/64: Anern IP65 hybrid (anern, 37 records) - 14 records rewritten verbatim + pages/causes (Phase 2b standing rewrite standard)

- Source: Anern IP65 6KW-12KW single phase hybrid solar inverter user manual (official anern.com PDF, 50 pages, text layer). 5.5 Fault Reference Code (30 codes, printed p. 31) and 5.6 Warning Indicator (9 rows, printed p. 32). Extraction by pdfplumber word positions with measured column cuts (code x<60, event 60-152, description >=152; the header labels are centered, not column-aligned), verified against rendered printed pages 31-32 and a whitespace-insensitive containment check of every extracted event/description against the text layer (0 failures; code 07's two description fragments verified separately because the manual prints them split across the row).
- 23 of 30 coded records already carried the manual's exact event+description text; 7 were rewritten verbatim: 05 ("Output Short circuited" case), 15 ("Internal SCl Fail", the manual's spelling), 55 ("Ac output" case), 75 ("Settings" case), 81/82 ("signal Loss" case), and 07 (the manual's text is the broken "Over load(note:if the alarm is overloaded over three time,the machine will not startagain.)" - kept verbatim, replacing a cleaned-up paraphrase). Steps keep the approved no-remedy shape: the manual lists only code/event/description for 5.5, so each record keeps the honest "no further procedure" line.
- All 7 warning records (5.6) rewritten: old steps were a db-authored synthesis of the three columns; now the Warning Event verbatim plus the manual's own Audible Alarm and Icon Flashing cell texts as separate steps, plus the no-procedure line (worded "this warning"). Page citation on all 37 (coded=31, warnings=32); cause filled for the 30 coded records from the Description column verbatim.
- Record NAMES left unchanged even where they normalize the manual's case (7 records: 05, 07, 15, 55, 75, 81, 82) - changing names is outside the approved rewrite shape; flagged for a decision. Coverage gaps left as-is under the no-new-records rule: 5.6 has two warning rows the db does not carry ("The battery is being activated.", "Battery is equalizing.").
- fault_meta entry: code-keyed for the 30 coded records (with cause), name-keyed for the 7 warnings (page only). Backup of data13.js before the rewrite: /tmp/data13.js.bak-anern-20261203-010855 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- Fault 01 - Fan Lock: Manual lists this as: Fan Lock - Fan is lock when inverter is on.
- Fault 01 - Fan Lock: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 02 - Over Temp: Manual lists this as: Over Temp - Over temperature.
- Fault 02 - Over Temp: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 03 - Bat Vol High: Manual lists this as: Bat Vol High - Battery voltage is too high.
- Fault 03 - Bat Vol High: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 05 - Output Short: Manual lists this as: Output Short - Output short circuited.
- Fault 05 - Output Short: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 06 - Output Vol High: Manual lists this as: Output Vol High - Output voltage is too high.
- Fault 06 - Output Vol High: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 07 - Over Load: Manual lists this as: Over Load - Over load (manual note: if the alarm is overloaded over three times, the machine will not start again).
- Fault 07 - Over Load: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 08 - Bus Vol Over: Manual lists this as: Bus Vol Over - Bus voltage is over.
- Fault 08 - Bus Vol Over: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 12 - Soft Start Fail: Manual lists this as: Soft Start Fail - Soft start fail.
- Fault 12 - Soft Start Fail: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 15 - Internal SCI Fail: Manual lists this as: Internal SCI Fail - Internal communication fault.
- Fault 15 - Internal SCI Fail: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 17 - LLC Fault: Manual lists this as: LLC Fault - LLC short-circuit.
- Fault 17 - LLC Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 18 - BMS Error: Manual lists this as: BMS Error - Lithium communication fault.
- Fault 18 - BMS Error: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 19 - PV current over: Manual lists this as: PV current over - PV current is over.
- Fault 19 - PV current over: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 21 - GFCI Fault: Manual lists this as: GFCI Fault - Leakage current fault.
- Fault 21 - GFCI Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 23 - PV ISO Fault: Manual lists this as: PV ISO Fault - PV isolation resistance is too low.
- Fault 23 - PV ISO Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 25 - RELAY Check Fault: Manual lists this as: RELAY Check Fault - Relay self-check failed.
- Fault 25 - RELAY Check Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 51 - Over Current: Manual lists this as: Over Current - Over current or surge.
- Fault 51 - Over Current: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 52 - Bus Vol Under: Manual lists this as: Bus Vol Under - Bus voltage is too low.
- Fault 52 - Bus Vol Under: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 53 - Inv Soft Fail: Manual lists this as: Inv Soft Fail - Inverter soft start fail.
- Fault 53 - Inv Soft Fail: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 55 - Load DC Vol Over: Manual lists this as: Load DC Vol Over - Over DC voltage in AC output.
- Fault 55 - Load DC Vol Over: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 57 - Current Hall Fault: Manual lists this as: Current Hall Fault - Current sensor failed.
- Fault 57 - Current Hall Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 58 - Output Vol Under: Manual lists this as: Output Vol Under - Output voltage is too low.
- Fault 58 - Output Vol Under: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 59 - PV Vol Over: Manual lists this as: PV Vol Over - PV voltage is over limitation.
- Fault 59 - PV Vol Over: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 60 - Parallel Neg Power: Manual lists this as: Parallel Neg Power - Parallel failure.
- Fault 60 - Parallel Neg Power: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 71 - Parallel Version Diff: Manual lists this as: Parallel Version Diff - Parallel version is inconsistent.
- Fault 71 - Parallel Version Diff: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 75 - Parallel Setting Fault: Manual lists this as: Parallel Setting Fault - Parallel settings are inconsistent.
- Fault 75 - Parallel Setting Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 80 - Parallel CAN Loss: Manual lists this as: Parallel CAN Loss - Parallel communication failure.
- Fault 80 - Parallel CAN Loss: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 81 - Host Line Loss: Manual lists this as: Host Line Loss - Host signal loss.
- Fault 81 - Host Line Loss: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 82 - Syn phase Loss: Manual lists this as: Syn phase Loss - Synchronization signal loss.
- Fault 82 - Syn phase Loss: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 86 - Parallel Mode Diff: Manual lists this as: Parallel Mode Diff - Parallel mode is incorrect.
- Fault 86 - Parallel Mode Diff: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Fault 99 - Other Fault: Manual lists this as: Other Fault - Other fault.
- Fault 99 - Other Fault: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - Low battery: Warning: low battery (beeps once every second, battery low icon flashes).
- Warning - Low battery: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - Overload: Warning: overload (beeps once every second, overload icon flashes).
- Warning - Overload: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - BMS no communication: Warning: BMS no communication (beeps once every second).
- Warning - BMS no communication: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - PV energy weak: Warning: PV energy weak (beeps once every second, PV weak icon flashes).
- Warning - PV energy weak: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - Battery energy weak: Warning: battery energy weak (beeps once every second).
- Warning - Battery energy weak: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - CT not connected: Warning: CT not connected (beeps once every second).
- Warning - CT not connected: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.
- Warning - CT wrong direction: Warning: CT wrong direction (beeps once every second).
- Warning - CT wrong direction: The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer.

## 2026-12-03 - Phase 2b brand 30/64: SAJ Sununo Plus 1-6K (saj, 37 records) - all 37 rewritten verbatim + pages/causes (Phase 2b standing rewrite standard)

- Source: SAJ Solar Inverter Sununo Plus Series user manual V6.02 (official saj-electric.com PDF, 55 pages). Chapter 7: Table 7.1 Error Code (37 codes with Explanation column, printed pp. 42-43) and Table 7.2 Troubleshooting (17 remedy rows, printed pp. 43-44). Extraction: Table 7.2 via pdftotext -bbox word geometry with ruling-line row bands (the row names are vertically centered, and the two pages have mirrored margins - measured per page), Table 7.1 from the layout text with absolute column cuts; codes 49/81 have explanations split across their row by vertical centering (both fragments verified in the text layer). Every step checked with a whitespace-insensitive containment test against the remedy-column text (0 failures) and both tables verified against the rendered pages.
- All 37 old step lists were paraphrases of Table 7.2 (e.g. "If it occurs frequently, contact your distributor or SAJ." for the manual's "If this error occurs frequently, please contact your distributor or phone SAJ."), so all 37 records were rewritten: steps are now the manual's Troubleshooting cell verbatim, one step per bulleted line where the manual uses bullets. Manual quirks kept verbatim: "SAJ designer can help you.If" (missing space, Bus Voltage High row), "Frequency LowMaster" (Table 7.1), "DRM0Error M".
- Table 7.2 row mapping (one row per fault family, matched by Fault Information): Relay Error=1; Storer Error=2; Temperature High Error=3,4 (the row text covers high and low); GFCI Device Error=6; DCI Device Error=7; Current Sensor Error=8; AC Voltage Error=9,10,15,61,62; Frequency Error=18,19,67,68; No Grid Error=24,73; GFCI Error=27; DCI Error=28; ISO Error=31; Current High=35,41; Bus Voltage High=33,38; PV Current High=39,40; PV Voltage Fault=76,77; Lost Communication=5,49,50,81 (the manual's only communication row). Codes 51, 54, 57 (consistency errors) and 86 (DRM0) have no Table 7.2 row, so they carry the approved no-procedure line.
- Page citation on all 37 (mapped codes cite their Table 7.2 page, 43 or 44; unmapped codes cite Table 7.1 page 43). Cause filled for all 37 from Table 7.1's Explanation column verbatim. Record names left unchanged (they carry db-authored parenthetical glosses; name changes need a decision). Backup of data15.js before the rewrite: /tmp/data15.js.bak-saj-20261203-013312 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- Relay Error: If it occurs frequently, contact your distributor or SAJ.
- Eeprom Error: If it occurs frequently, contact your distributor or SAJ.
- Temp. High Err: Check whether the radiator is blocked and whether the inverter is in a too high or too low temperature.
- Temp. High Err: If these are normal, contact your distributor or SAJ.
- Temp. Low Err: Check whether the radiator is blocked and whether the inverter is in a too high or too low temperature.
- Temp. Low Err: If these are normal, contact your distributor or SAJ.
- Lost Com. M<->S: Check the communication cable connection between the control board and the display board.
- Lost Com. M<->S: If it is normal, contact your distributor or SAJ.
- GFCI Dev Err: If it occurs frequently, contact your distributor or SAJ.
- DCI Dev Err: If it occurs frequently, contact your distributor or SAJ.
- Cur Sensor Err: If it occurs frequently, contact your distributor or SAJ.
- Grid Volt High: Check the connection between the inverter and the grid.
- Grid Volt High: Check the on-grid standard settings of the inverter.
- Grid Volt High: If the grid voltage is above the locally regulated value, ask the local grid operator whether they can adjust the voltage at the feed point or change the regulated value.
- Grid Volt High: If the grid voltage is within the allowed range and the LCD still shows the error, contact your distributor or SAJ.
- Grid Volt Low: Check the connection between the inverter and the grid.
- Grid Volt Low: Check the on-grid standard settings of the inverter.
- Grid Volt Low: If the grid voltage is above the locally regulated value, ask the local grid operator whether they can adjust the voltage at the feed point or change the regulated value.
- Grid Volt Low: If the grid voltage is within the allowed range and the LCD still shows the error, contact your distributor or SAJ.
- Volt 10m High: Check the connection between the inverter and the grid.
- Volt 10m High: Check the on-grid standard settings of the inverter.
- Volt 10m High: If the grid voltage is above the locally regulated value, ask the local grid operator whether they can adjust the voltage at the feed point or change the regulated value.
- Volt 10m High: If the grid voltage is within the allowed range and the LCD still shows the error, contact your distributor or SAJ.
- Freq High M: Check the country setting and the frequency of the local grid.
- Freq High M: If both are normal, contact your distributor or SAJ.
- Freq Low M: Check the country setting and the frequency of the local grid.
- Freq Low M: If both are normal, contact your distributor or SAJ.
- No Grid Err M: Check the connection between the AC side of the inverter and the grid.
- No Grid Err M: If it is normal, contact your distributor or SAJ.
- GFCI Error M: Check the insulation resistance of the positive and negative side of the solar panels.
- GFCI Error M: Check whether the inverter is in a wet environment.
- GFCI Error M: Check the grounding of the inverter.
- GFCI Error M: If all are normal, contact your distributor or SAJ.
- DCI Error M: If this error is always there, contact your distributor or SAJ.
- ISO Error M: Check the insulation resistance of the positive and negative side of the solar panels.
- ISO Error M: Check whether the inverter is in a wet environment.
- ISO Error M: Check whether the grounding of the inverter is loose.
- ISO Error M: If all are normal, contact your distributor or SAJ.
- Bus Volt High M: Check the settings of the solar panels (the SAJ designer tool can help).
- Bus Volt High M: If they are normal, contact your distributor or SAJ.
- Current High M: Check the connection between the inverter and the grid and test whether the grid voltage is stable.
- Current High M: If these are normal, contact your distributor or SAJ.
- HW Bus Volt High M: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.
- HW PV1 Curr High M: If this error is always there, contact your distributor or SAJ.
- HW PV2 Curr High M: If this error is always there, contact your distributor or SAJ.
- HW Curr High M: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.
- Lost Com B<->C M: Check the communication cable connection between the control board and the display board.
- Lost Com B<->C M: If it is normal, contact your distributor or SAJ.
- Lost Com. M<->S S: Check the communication cable connection between the control board and the display board.
- Lost Com. M<->S S: If it is normal, contact your distributor or SAJ.
- Volt Consis Err S: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.
- Freq Consis Err S: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.
- GFCI Consis Err S: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.
- Voltage High S: Check the connection between the inverter and the grid.
- Voltage High S: Check the on-grid standard settings of the inverter.
- Voltage High S: If the grid voltage is above the locally regulated value, ask the local grid operator whether they can adjust the voltage at the feed point or change the regulated value.
- Voltage High S: If the grid voltage is within the allowed range and the LCD still shows the error, contact your distributor or SAJ.
- Voltage Low S: Check the connection between the inverter and the grid.
- Voltage Low S: Check the on-grid standard settings of the inverter.
- Voltage Low S: If the grid voltage is above the locally regulated value, ask the local grid operator whether they can adjust the voltage at the feed point or change the regulated value.
- Voltage Low S: If the grid voltage is within the allowed range and the LCD still shows the error, contact your distributor or SAJ.
- Freq High S: Check the country setting and the frequency of the local grid.
- Freq High S: If both are normal, contact your distributor or SAJ.
- Freq Low S: Check the country setting and the frequency of the local grid.
- Freq Low S: If both are normal, contact your distributor or SAJ.
- No Grid Err S: Check the connection between the AC side of the inverter and the grid.
- No Grid Err S: If it is normal, contact your distributor or SAJ.
- PV1 Volt High M: Check the settings of the solar panels (the SAJ designer tool can help).
- PV1 Volt High M: If they are normal, contact your distributor or SAJ.
- PV2 Volt High M: Check the settings of the solar panels (the SAJ designer tool can help).
- PV2 Volt High M: If they are normal, contact your distributor or SAJ.
- Lost Com. D<->C M: Check the communication cable connection between the control board and the display board.
- Lost Com. D<->C M: If it is normal, contact your distributor or SAJ.
- DRM0 Error M: The manual gives no specific steps for this code. If it occurs frequently, contact your distributor or SAJ.

## 2026-12-03 - Phase 2b brand 31/64: Sol-Ark 12K legacy indoor (solark, 33 records) - 32 records rewritten verbatim + pages (Phase 2b standing rewrite standard)

- Source: Sol-Ark 12K Indoor Legacy Model Installation and User Manual (official sol-ark.com PDF, 55 pages, dated September 21, 2020). "Sol-Ark 12K Error Codes" table (Fault | Instruction | Common Cause/Remedy): codes F1-F47 on printed page 37, F48-F64 on printed page 38 (printed footers; the table of contents says 36-37). Extraction from the layout text with per-page measured column cuts (the two pages have different margins; F16's fault name is vertically centered above its code line - patched explicitly). Containment check of every remedy against the remedy-column text: 0 failures. Both table pages verified against the rendered pages.
- 32 of 33 step lists were db paraphrases and were rewritten to the manual's Common Cause/Remedy cell verbatim (F24 was already verbatim). One step per record; the table uses no bullets. Manual quirks kept verbatim: "you with get this notification" (F1), "PV maybe higher than 500V" (F55), "ambient temp may be to high" (F64). "Contact Sol-Ark.com" cells kept verbatim (manufacturer's own contact).
- Page citation on all 33 (37 or 38). CAUSE LEFT EMPTY on purpose: the table's only cause-like column is the combined "Common Cause/Remedy" cell already used as the step text, so there is no separate cause/description column to quote - flagged for a decision (could fill cause with the same verbatim cell text if wanted). Record names match the manual's Instruction column exactly (no name diffs). Db codes match the manual exactly (33/33, no missing rows).
- fault_meta entry: 33 code-keyed records, page only. Records live in data2.js (concat style); backup before the rewrite: /tmp/data2.js.bak-solark-20261203-015136 (workspace box /tmp). Old record texts kept below.

### Old texts (pre-rewrite)

- DC Inversed Failure (F1): If you have parallel systems and turn one system off, you get this notification. Not a fault (per the manual).
- GFDI_Relay_Failure (F8): Current leakage from inverter AC output to ground: check that ground and neutral are connected at the main panel.
- AuxPowerBoard_Failure (F10): Contact Sol-Ark (manual gives no other remedy).
- Grid_Mode_change (F13): Can happen when not using batteries or if Grid Input settings are changed. A notification, not a fault. If you change from No Batt to Battery mode, power the system down completely and restart.
- AC_OverCurr_Failure (F15): Usually loads too large for the inverter. If off-grid, the programmed battery discharge amps may be too low. Overloads can result in F15, F18, F20 or F26.
- GFCI_Failure (F16): Ground fault. Check PV+ or PV- wiring (must be ungrounded). Exposed PV conductors plus rain can also cause it. Check that neutral and ground are not double bonded (common with portable generators).
- Active_Battery_Hold (F17): Contact Sol-Ark (manual gives no other remedy).
- Tz_Ac_OverCurr_Fault (F18): Load output overloaded: reduce loads. A wiring short on the AC side can also cause it. Overloads can result in F15, F18, F20 or F26.
- Tz_Dc_OverCurr_Fault (F20): Usually caused by too large DC current from the battery (example in manual: a 4-ton AC unit). Overloads can result in F15, F18, F20 or F26. Grounded PV wire can also cause F20.
- Tz_GFCI_OC_Fault (F23): PV ground fault. Check PV+ or PV- wiring (must be ungrounded or damage can occur). Typically a pinched PV wire grounding PV+ or PV-. Grounded PV wire can cause F20, F23 or F26.
- DC_Insulation_Fault (F24): Exposed PV conductor combined with moisture is faulting (can cause F16, F24, F26).
- AC_Active_Batt_Fault (F25): Contact Sol-Ark (manual gives no other remedy).
- BusUnbalance_Fault (F26): Too much load on one leg (L1 or L2) versus the other, or DC loads on the AC output when off-grid. Grounded PV wire can cause F20, F23 or F26.
- AC_AirSwitch_Fault (F29): Usually a communication error in parallel systems: check cables and MODBUS addresses.
- AC_MainContactor_Fault (F30): Contact Sol-Ark (manual gives no other remedy).
- Soft_Start_Failed (F31): Dark start failed (per the manual).
- AC Overload Fault (F34): AC overload or load shorted. Reduce heavy loads.
- AC_NoUtility_Fault (F35): Grid connection lost.
- DCLLC_Soft_Over_Cur (F37): Software DC overcurrent (per the manual; no remedy given).
- DCLLC_Over_Current (F39): Hardware DC overcurrent (per the manual; no remedy given).
- Batt_Over_Current (F40): The current discharge limit for batteries was exceeded.
- AC_WU_OverVolt_Fault (F41): If one system faults in a parallel setup, this normal fault registers on the other units as they disconnect from the grid.
- AC_UV_OverVolt_Fault (F45): Grid under voltage causes disconnect. Self-resets when the grid stabilizes.
- Parallel_Aux_Fault (F46): Cannot communicate with the other parallel systems. Check Master = 1, Slaves are 2-9, and that the ethernet cables are connected.
- AC_OverFreq_Fault (F47): Grid over frequency (common in power outages) causes disconnect. Self-resets when the grid stabilizes.
- AC_UnderFreq_Fault (F48): Grid under frequency (common in power outages) causes disconnect. Self-resets when the grid stabilizes.
- AC_U_GridCurr_DcHigh_Fault (F49): Contact Sol-Ark (manual gives no other remedy).
- DC_VoltHigh_Fault (F55): PV may be higher than 500 V. Battery voltage should not be above 59 V or 63 V (depending on model).
- DC_VoltLow_Fault (F56): Batteries are overly discharged or the lithium BMS has shut down. Wrong battery settings can also cause it.
- Gen_Volt_or_Fre_Fault (F60): Generator voltage or frequency went outside the allowable range.
- Button_Manual_OFF (F61): A parallel slave system was turned off.
- ARC_Fault (F63): Can be a bad PV connector/connection. Sometimes a false alarm due to powerful lightning storms.
- Heatsink_HighTemp_Fault (F64): Check that the built-in fans are running; the ambient temperature may be too high.

## 2026-12-03 - Phase 2b brand 32/64: Alpha ESS SMILE-T10 hybrid (alphaess, 31 records) - already verbatim; 1 misattribution fixed + pages (Phase 2b)

- Source: Alpha ESS SMILE-T10 Installation Manual V05.1 (official alphaess.it PDF, 33 pages, two manual pages per pdf page). Section 10.2.1 Inverter Error Troubleshooting (Error No. | Error description | Solution): codes 100000-100050 on printed page 51, 100051-100062 on printed page 52 (rendered footers; merged solution cells mapped via ruling-line geometry - full-width ruling lines mark cell boundaries). Extraction by word geometry, verified against the rendered pages; ligatures normalized (fi).
- 30 of 31 step lists already carried the manual's exact wording (numbered items as separate steps, including quirks "gird cable", "2.Check", "installation meet the installation requirements") - no rewrite needed, same verdict shape as solaxg2. Record names match the Error description column exactly.
- CORRECTION: code 100050 (Grid_overcurrent) carried the 1./2./3. solution cell that the manual prints only for codes 100047-100049; the manual's Solution cell for 100050 is EMPTY (no continuation on the next page). Rewritten to the approved honest line: "The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."
- Page citation on all 31 (19 records page 51, 12 records page 52). CAUSE LEFT EMPTY: the manual's Error description column just repeats the record name (empty rather than duplicate, per Amr 2026-12-03). Db codes match the manual exactly (31/31, no missing rows; 10.2.2/10.2.3 battery tables remain out of scope as before, per the data23.js header note).
- fault_meta entry: 31 code-keyed records, page only. Backup of data23.js before the change: /tmp/data23.js.bak-alphaess-20261203-021416 (workspace box /tmp). Only line 24 (100050) changed; all other lines byte-identical.

### Old text (pre-fix, 100050 only)

- 100050 Grid_overcurrent: 1. Check whether Grid is abnormal.
- 100050 Grid_overcurrent: 2. Confirm connection of gird cable is normal.
- 100050 Grid_overcurrent: 3. Restart inverter and ensure whether the fault is existing.

## 2026-12-03 - Phase 2b brand 33/64: EPEVER UPower-Hi series inverter/charger (epeverup, 30 records) - rewritten from official wording + pages (Phase 2b)

- Source: EPEVER UPower-Hi Inverter/Charger User Manual V2.6 (official epever.com PDF, 64 pages). Section 5.1 Status reference: 24 statuses on printed page 52 plus the BMS status block with footnotes (1)-(4) on printed page 53; section 5.2 Solutions (6 faults) on printed page 53. Cell contents verified against the rendered pages and word-bounding-box extraction (the Code column's 3-letter codes are seven-segment glyphs that text extraction cannot read; codes remain uncopied per the source entry note).
- Rewrite (standing approval): the old steps were db-authored prose (a meta note about the 3-letter code, a paraphrased indication summary, and paraphrased or trimmed remedies). New steps carry the manual's own content: one indication step composed from table 5.1's own column labels and cell values ("Battery Frame Blink: Flashing", "Indicator: PV charge fast flashing; Buzzer: Alarm; Fault Indicator: On Solid", or the note that the table lists no indications), the manual's footnote text where the status carries one (Cell faults read from the BMS directly; BMS communication error footnote (2) verbatim), and the section 5.2 solution text verbatim where the manual gives one (Battery over voltage, Battery over discharge, Battery overheating, Device overheating, Output overload ①②, Output short circuit ①② - bullet markers kept). Where the manual gives no solution, the approved honest line is used, worded "no further procedure for this status" (these are statuses, not codes). Db-authored meta steps ("The display shows a 3-letter code...", "This is listed by name in the solutions table.") were removed as invented text.
- Per-record reasons: all 30 records - meta-note steps removed (not manual wording); 24 records - remedy replaced by the no-remedy line (5.2 covers only 6 faults); 6 records - paraphrased/trimmed remedy replaced by the verbatim 5.2 text (e.g. Battery over discharge had dropped "or changing the power supply method"; Output overload had dropped "Please"); 28 records - indication paraphrase replaced by table-label wording; 2 records (Battery overheating, Device overheating) - appear only in 5.2, so they carry only the verbatim remedy.
- Page citation on all 30 (24 records page 52, 6 records page 53). CAUSE LEFT EMPTY: the manual has no cause column (Amr 2026-12-03 rule). Names unchanged (db names match the manual's Instruction column, minus footnote markers). No records added or dropped: the 4 BMS statuses without db records (BMS full charge, BMS charge protection, BMS discharge protection, BMS limit current) are operating statuses, not faults, and new records are not allowed during Phase 2b.
- fault_meta entry: 30 name-keyed records, page only. Backup of data3.js before the rewrite: /tmp/data3.js.bak-epeverup-1796258218 (workspace box /tmp). Rewrite list: epeverup added (13th brand).

### Old text (pre-rewrite)

- PV over voltage: Indications in manual table 5.1: Indicator: PV charge fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- PV over voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- PV over current: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- PV over current: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- PV voltage abnormal: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- PV voltage abnormal: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- PV Power low: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- PV Power low: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- PV over temperature: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- PV over temperature: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Utility low voltage: Indications in manual table 5.1: Indicator: Utility fast flashing.
- Utility low voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Utility over voltage: Indications in manual table 5.1: Indicator: Utility fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- Utility over voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Utility frequency abnormal: Indications in manual table 5.1: Indicator: Utility fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- Utility frequency abnormal: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Battery low voltage: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Battery low voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Battery over voltage: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Battery over voltage: Check whether the battery voltage is too high and disconnect the PV modules.
- Battery over discharge: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Battery over discharge: Waiting for the battery voltage to resume to or above LVR point (low voltage reconnect voltage) or changing the power supply method.
- Battery charging warning or protection: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Battery charging warning or protection: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Cell over voltage: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Cell over voltage: The manual notes this fault is read from the BMS directly.
- Cell over voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Cell under voltage: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Cell under voltage: The manual notes this fault is read from the BMS directly.
- Cell under voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Cell low temperature: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Cell low temperature: The manual notes this fault is read from the BMS directly.
- Cell low temperature: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Cell over temperature: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Cell over temperature: The manual notes this fault is read from the BMS directly.
- Cell over temperature: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Output voltage abnormal: Indications in manual table 5.1: Indicator: Inverter fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- Output voltage abnormal: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Output short circuit: Indications in manual table 5.1: Indicator: Inverter fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- Output short circuit: ① Check carefully loads connection, clear the fault.
- Output short circuit: ② Restart the device to recover the load output.
- Output overload: Indications in manual table 5.1: Indicator: Inverter fast flashing; Buzzer: Alarm; Fault Indicator: On Solid.
- Output overload: ① Please reduce the number of AC loads.
- Output overload: ② Restart the device to recover the load output.
- Hardware over voltage: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Hardware over voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Bus over voltage: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Bus over voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Bus under voltage: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Bus under voltage: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Heat sink over temperature: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Heat sink over temperature: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Battery low temperature: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Battery low temperature: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Communication fault alarm: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- Communication fault alarm: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Other faults of the battery management system: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- Other faults of the battery management system: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- BMS sensor fault: Indications in manual table 5.1: Battery Frame Blink: Flashing.
- BMS sensor fault: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- BMS communication error: Manual table 5.1 lists no battery frame, indicator, buzzer or fault indicator for this status.
- BMS communication error: Enable the BMS function first (Set item BEN to ON). When the BMS communication fails, the UP-Hi automatically enters the no-battery mode and displays BME.
- BMS communication error: The manual gives no further procedure for this status. If it keeps coming back, contact the manufacturer or a qualified installer.
- Battery overheating: When the battery temperature declines to the overheating recovery temperature or lower, the inverter/charger will resume working.
- Device overheating: When the device temperature declines to the overheating recovery temperature or lower, the inverter/charger will resume working.

## 2026-12-03 - Phase 2b brand 34/64: Schneider Electric Conext SW 120/240 (schneider, 30 records) - rewritten from official wording + causes + pages (Phase 2b)

- Source: Conext SW Owner's Guide doc no. 975-0638-01-03 Rev 3 (official solar.se.com PDF, 122 pages). Table 5-3 Fault Detection Messages (printed pages 5-7 to 5-10) and Table 5-4 Warning Messages (printed page 5-11), columns Code | Message | Type | Cause | Solution. Cells extracted by word-bounding-box column reconstruction and verified against the rendered pages; solution paragraphs become steps, keeping the manual's characters (curly apostrophes, degree signs, en dashes, and the manual's own typos such as "Battery state charge" and "An unknowns BTS").
- 14 records were already verbatim and are unchanged: F1, F46, F48, F62, F63, F64, F65, F67, F69, F73, F79, F88, F90, W48.
- 16 records rewritten from the official wording (standing approval): F2, F17, F18, F44, F47, F49, F52-F56, F57, F58, F59, F68, F85, F86, F89, W92, W93. Typical changes: dropped words restored (F2 "that is running", F17/F18 "If error continues, have unit serviced."), compressed paragraphs restored in full (F44, F47 - the old text had merged two of the manual's paragraphs into one reworded sentence; F57 - the old text had compressed six paragraphs to four and dropped "Both fans should be active at the same time."), the manual's "max" restored over db "maximum" (F89), product number format restored (W93 "808-0232-02").
- F58, F68, F85: the manual prints "Same as F57." as both Cause and Solution for these codes; the records carry F57's six verbatim solution paragraphs (the remedy the manual designates) and the cause field keeps the manual's literal "Same as F57."
- CAUSE ADDED on all 30 records from the manual's Cause column (multi-block causes joined; F58/F68/F85 keep "Same as F57."). Page citation on all 30 (5-7 x5, 5-8 x5, 5-9 x7, 5-10 x10, 5-11 x3; the merged F52-F56 row is on 5-8). Record names unchanged - the db names carry db-authored cause glosses after a colon that differ from the manual's Message column wording; added to the batched name list for Amr. No records added or dropped (W252/W298 event codes in the manual's note are events, not fault/warning messages).
- fault_meta entry: 30 code-keyed records with page and cause. Backup of data2.js before the rewrite: /tmp/data2.js.bak-schneider-1796260358 (workspace box /tmp). Rewrite list: schneider added (14th brand).

### Old text (pre-rewrite)

- F2: Check if there is an external power source running in parallel to the inverter's output.
- F17: Disconnect the inverter's AC output wiring. If the error continues, have the unit serviced.
- F18: Disconnect the inverter's AC output wiring. If the error continues, have the unit serviced.
- F44: Stop charging if necessary. Check cable connections, battery voltage/current and temperature. If the battery is not accepting charge it may need to be replaced.
- F44: Check for excessive ambient temperature and adequate ventilation in the battery compartment.
- F44: If the unit displays over 212 F (100 C), the BTS (battery temperature sensor) needs to be replaced.
- F47: Check battery condition (short or open cells) and ensure correct voltage.
- F47: Battery state of charge or capacity may be so low, or the inverter load so large, that DC voltage collapses when load is applied.
- F49: Clear the fault and attempt restart. Ensure battery voltage is 21-33 VDC (default settings) at Conext SW terminals.
- F49: Check all other charging source outputs and battery cables.
- F52-F56: Clear the fault and check the latest or any recent configuration changes.
- F52-F56: If it reoccurs or occurs frequently, service is required.
- F57: Ensure adequate ventilation around the Conext SW. Allow the inverter to cool down and try restarting.
- F57: Remove excessive inverter loads.
- F57: If the temperature is above 104 F (40 C) the fan should be on. Hold your hand or a piece of paper to the inverter vent to check if the fan works. Both fans should be active at the same time.
- F57: Increase the clearance around the inverter and/or unclog the airflow intake vents.
- F58: Ensure adequate ventilation around the Conext SW. Allow the inverter to cool down and try restarting.
- F58: Remove excessive inverter loads.
- F58: If the temperature is above 104 F (40 C) the fan should be on. Hold your hand or a piece of paper to the inverter vent to check if the fan works. Both fans should be active at the same time.
- F58: Increase the clearance around the inverter and/or unclog the airflow intake vents.
- F59: Clear the fault and check whether the latest firmware is installed. If not, download and install it from the website.
- F68: Ensure adequate ventilation around the Conext SW. Allow the inverter to cool down and try restarting.
- F68: Remove excessive inverter loads.
- F68: If the temperature is above 104 F (40 C) the fan should be on. Hold your hand or a piece of paper to the inverter vent to check if the fan works. Both fans should be active at the same time.
- F68: Increase the clearance around the inverter and/or unclog the airflow intake vents.
- F85: Ensure adequate ventilation around the Conext SW. Allow the inverter to cool down and try restarting.
- F85: Remove excessive inverter loads.
- F85: If the temperature is above 104 F (40 C) the fan should be on. Hold your hand or a piece of paper to the inverter vent to check if the fan works. Both fans should be active at the same time.
- F85: Increase the clearance around the inverter and/or unclog the airflow intake vents.
- F86: Both Line 1 and Line 2 must qualify to charge the battery.
- F86: Recharge the battery with an external charging device. If the error persists, the battery may be defective and need replacing.
- F89: Change the default threshold of the maximum battery discharge current limit or reduce the load.
- W92: Disconnect the AC input power source immediately and remove the cable from the inverter's AC IN terminals. Service may be required.
- W93: Use only the BTS provided with the Conext SW inverter/charger (product number 808-0232-02).

### Brand 35/64: solinteg (Solinteg MHT-4~20K hybrid inverter) - verbatim rewrite

- Source: official Solinteg MHT-4~20K user manual (English), section 9.1 Error Message, manual pages 70-74
  (https://www.solinteginverter.hu/wp-content/uploads/2023/08/Solinteg-MHT-4_20K-UM-EN.pdf)
- Verdict: REWRITE brand (15th). All 29 records had db-authored reworded steps; rewritten to the manual's verbatim Solution items.
- Steps = the manual's numbered Solution items verbatim, keeping the "1. "/"2. " numbering prefixes (alphaess precedent); unnumbered cells kept as single steps.
- Cause: +29 from the manual's real Description column (verbatim, manual typos kept: "gird", "replce", "losse", "abnomal", "schedduling", "Comfirm", "DC sidel", "off-gird", "cause by").
- Pages: 70 x4, 71 x7, 72 x7, 73 x7, 74 x4 (fault_meta name-keyed, empty-code brand).
- Names unchanged; db name glosses in parentheses differ from the manual Description wording -> batched name list for Amr. Alias "Backup OV up side" is a build artifact -> also batched.
- Verification: every step/cause extracted from -layout column cuts, cross-checked against independent -bbox word reconstruction (all columns green; p72 desc column visually verified against page render; footers excluded), page renders 71/72 inspected. Local rebuild + db_verify: 2728/2728, 0 mismatches; solinteg 29/29 pages, 29/29 causes.
- Per-record reasons: all 29 records - step text was not the manual's own wording (reworded/corrected); replaced with verbatim manual text.

Old step texts (pre-rewrite):

- Mains Lost (Grid power outage, AC switch or circuit is disconnected) [page 70]
  OLD: ["Check whether the mains supply is lost.", "Check whether the AC breaker and terminal are well connected."]
  NEW: ["1. Check whether the mains supply is lost.", "2. Check whether the AC breaker and terminal are well connected."]
- Grid Voltage Fault (The inverter detects that the grid voltage exceeds the limit of the selected safety set range) [page 70]
  OLD: ["Check whether the safety code is correct.", "Check whether the AC cable wiring is correct.", "Check whether the voltage increased because of large AC cable impedance. In this case the AC cable can be replaced with a thicker one.", "Extending the voltage protection limit is only possible with the permission of the Electricity Authority."]
  NEW: ["1. Check whether the safety code is correct.", "2. Check whether the AC cable wiring is correct.", "3. Check whether the voltage increased cause by large AC cable impedance. In this case we could replce with a thicker AC cable.", "4. Extend the voltage protection limit with the permission of the Electricity Authority."]
- Grid Frequency Fault (Grid over or under frequency: the grid frequency is higher or lower than the set protection value) [page 70]
  OLD: ["Check whether the AC cable is correct and well connected.", "Change to another country setting with a wider protection range only if it is allowed by the local electricity company."]
  NEW: ["1. Check whether the AC cable is correct and well connected.", "2. Change to another country with wider protection range if it's allowed by the local electricity company."]
- DCI Fault (The inverter detects that the direct current injection value exceeds the range) [page 70]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- ISO Over Limitation (The inverter detects that the DC side insulation impedance to the ground is too low) [page 71]
  OLD: ["Check whether the PV panels, cables and connectors are waterlogged or damaged.", "Qualified technician only: use a megger to measure the DC side ground resistance. The measured value should not be less than 500 kOhm.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Check whether PV panels, cables, and connectors are waterlogged or damaged.", "2. Use a megger to measure ground resistance on the DC sidel, and the measured value should not be less than 500 KΩ.", "3. Seek help from the installer or manufacture."]
- GFCI Fault (The inverter detects that the ground leakage current exceeds the limit) [page 71]
  OLD: ["Restart the inverter.", "Check whether the PV panels, cables and connectors are waterlogged or damaged.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Check whether the PV panels, cables, and connectors are waterlogged or damaged.", "3. Seek help from the installer or manufacture."]
- PV Over Voltage (PV input voltage exceeds the upper limit) [page 71]
  OLD: ["Reduce the number of PV panels so that the open-circuit voltage of each string is lower than the maximum allowed input voltage of the inverter."]
  NEW: ["Reduce the number of PV panels to make sure that the open-circuit voltage of each string is lower than the inverter maximum allowed input voltage."]
- Bus Voltage Fault (The voltage of the bus circuit is too high) [page 71]
  OLD: ["Check whether the input voltage exceeds the limit.", "Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Check whether the input voltage exceeds the limit.", "2. Restart the inverter.", "3. Seek help from the installer or manufacture."]
- Inverter Over Temperature (The inverter detects a high internal temperature) [page 71]
  OLD: ["Check whether the inverter installation location is well ventilated.", "Turn the inverter off for a while, then power it back on when it has cooled down.", "Seek help from the installer or manufacturer."]
  NEW: ["1.Check whether the inverter installation location is well ventilated.", "2.Try to turn it off for a while, and then power it back on when it cools down.", "3.Seek help from the installer or manufacture."]
- N-PE Check Fault (The ground cable is loose or in poor connection) [page 71]
  OLD: ["Check whether the ground cable wiring is correct."]
  NEW: ["Check whether the ground cable wiring is correct."]
- SPI Fault (Internal communication failed. Can be caused by a strong external magnetic field) [page 71]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek help from the installer or manufacture."]
- E2 Fault (Internal storage abnormal. Can be caused by a strong external magnetic field) [page 72]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek help from the installer or manufacture."]
- GFCI Device Fault (The GFCI device is abnormal) [page 72]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- AC Transducer Fault (The AC transducer is abnormal) [page 72]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- Relay Check Fail (Self-check of the internal relay failed. Neutral and ground cable are in poor connection on the AC side) [page 72]
  OLD: ["Qualified technician only: use a multimeter to measure the voltage between the N and PE cable on the AC side. If it is higher than 10 V, the neutral or ground connection is abnormal.", "Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Use multimeter to measure the voltage between N&PE cable on AC side. If the voltage is higher than 10V, which means the neutral or ground connection is abnormal.", "2. restart the inverter.", "3. Seek help from the installer or manufacture."]
- Internal Fan Fault (The internal fan of the inverter failed) [page 72]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- External Fan Fault (The external fan of the inverter failed) [page 72]
  OLD: ["Check whether the fan is blocked by foreign matter and clean it if necessary."]
  NEW: ["1. Check whether the fan is blocked by foreign matters, clean them if necessary."]
- Bat OV (Battery protection was triggered) [page 72]
  OLD: ["Check the working status of the battery.", "Check whether the battery is alarming."]
  NEW: ["1. Check working status of battery.", "2. Check if battery is alarming."]
- Backup OV (abnormal voltage on the back-up side) [page 73]
  OLD: ["Turn off the inverter and remove the back-up connector.", "Qualified technician only: use a multimeter to measure whether there is voltage on the back-up connector."]
  NEW: ["Turn off inverter and remove the back-up connector. Use a multimeter to measure whether there is voltage existing on the back-up connector."]
- Bus Volt Low (Abnormal power scheduling) [page 73]
  OLD: ["Check whether the battery voltage or the PV input voltage is normal."]
  NEW: ["Check whether the battery voltage or PV input voltage is normal"]
- Hard Fault (Hardware protection was triggered) [page 73]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek help from the installer or manufacture."]
- Backup OP (Output power over limit on the back-up side) [page 73]
  OLD: ["Check whether the load power on the back-up side exceeds the maximum output power of the inverter."]
  NEW: ["Check whether the load power on back-up side exceeds the maximum output power of inverter."]
- Inverter OV (The load power exceeds the limit of the inverter in off-grid mode) [page 73]
  OLD: ["Check whether there is an impact load on the back-up side and whether the load power is too high. Check whether the back-up side is short circuited (qualified technician only)."]
  NEW: ["1. Check whether there is an impact load on the back-up side and whether the load power is too high.", "2. Check whether back-up side is short circuit."]
- Inverter OF (The load power exceeds the limit of the inverter in off-grid mode) [page 73]
  OLD: ["Check whether there is an impact load on the back-up side and whether the load power is too high. Check whether the back-up side is short circuited (qualified technician only)."]
  NEW: ["1. Check whether there is an impact load on the back-up side and whether the load power is too high.", "2. Check whether back-up side is short circuit."]
- Inverter OC (The load power exceeds the limit of the inverter in off-grid mode) [page 73]
  OLD: ["Check whether there is an impact load on the back-up side and whether the load power is too high. Check whether the back-up side is short circuited (qualified technician only)."]
  NEW: ["1. Check whether there is an impact load on the back-up side and whether the load power is too high.", "2. Check whether back-up side is short circuit."]
- SCI Fault (Internal communication failed. Can be caused by a strong external magnetic field) [page 74]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- FLASH Fault (Internal storage anomaly. Can be caused by a strong external magnetic field) [page 74]
  OLD: ["Restart the inverter.", "Seek help from the installer or manufacturer."]
  NEW: ["1. Restart the inverter.", "2. Seek for help from the installer or manufacture."]
- Meter Comm Fault (Abnormal communication between the meter and the inverter) [page 74]
  OLD: ["Check whether the communication connection between the inverter and the meter is reliable.", "Confirm whether the meter model is compatible."]
  NEW: ["1. Check whether the communication connection between inverter and meter is reliable", "2. Comfirm whether the meter model is compatible"]
- BMS Comm Fault (Abnormal communication between the inverter and the battery BMS) [page 74]
  OLD: ["Check whether the battery ID selection is correct.", "Check whether the communication connection between the inverter and the BMS is reliable.", "Check the working status of the battery."]
  NEW: ["1. Check whether the battery ID selection is correct.", "2. Check whether the communication connection between inverter and BMS is reliable", "3. Check the working status of battery."]

### Brand 36/64: afore (Afore Single-Phase Hybrid 1-6kW) - verbatim rewrite

- Source: official Afore Single-Phase Hybrid Inverter 1-6kW user manual, section 7.2 Fault Code and Trouble Shooting, manual pages 39-44 (PDF pages 42-48)
  (https://www.aforenergy.com/wp-content/uploads/2025/04/Single-Phase-Hybrid-Inverter1-6kW-Users-Manual.pdf)
- Verdict: REWRITE brand (16th). All 28 records had db-authored reworded steps; rewritten to the manual's verbatim Recommend Solution bullets.
- Steps = the manual's bullet items verbatim, keeping the "• " marker prefix (data16 precedent).
- Cause: +27 from the manual's real Description column, verbatim (manual quirks kept: "0ff-grid load over" with a zero, "Mastertenance", "damage or not ,", C02 duplicated fragment "not.connectors and cable normal or not.", lowercase "• if the fault occurs"). D03-D06: the Description column only repeats the record names, so cause stays empty (owner rule: empty rather than guess or duplicate).
- Pages: 39 x5, 40 x1, 41 x6, 42 x5, 43 x5, 44 x6 (fault_meta code-keyed).
- E50 and E53: the manual's solution cells are empty and the db had invented remedy bullets; replaced with the approved no-remedy line.
- Group flags: C03-C04 one db record spans two manual rows (steps from both cells, cause joined " / "); C05-C08 and C09-C10 per-row Description cells joined " / "; E45-E49 covers manual cells E45-E48 (steps) plus E49 (cause "Bus voltage under as running", the manual gives E49 no remedy); E54-E55 solution cell spans E54-E58 in the manual (E56-E58 not in db, no new records); A33-A56 Description is the manual's own copy-paste error "PV(+) and PV(-) reversed Connection", kept verbatim. Truncated manual name cells ("PcsBatInsOverVoltFaul", "BatTemperatureOverFa", "BmsCellVolUnbanceFau") batched for the name list; db names unchanged.
- Verification: two independent extraction paths (pdftotext -layout and bbox word reconstruction with data-cluster column boundaries), all six table page renders inspected line by line; 57 steps + 27 causes machine-checked against the manual text (0 fails). Local rebuild + db_verify: 2728/2728, 0 mismatches; afore 28/28 pages, 27/28 causes.
- Per-record reasons: all 28 records - step text was not the manual's own wording (reworded); E50, E53 - invented remedies on empty manual cells replaced by the approved no-remedy line.

Old step texts (pre-rewrite):

- A01 PvConnectFault: PV connection type different from setup (afore) [page 39]
  OLD: ["Check the PV modules connection.", "Check the PV mode setup (manual chapter 5.3)."]
  NEW: ["• Check PV modules connection", "• Check PV Mode setup Ref. Chapter 5.3."]
- A02 IsoFault: ISO check among PV panels/wires and ground is abnormal (afore) [page 39]
  OLD: ["Check the PV module wires; if wires are soaked or damaged, carry out rectification.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Check PV modules wires, those wires are soaked or damaged, and then carry out rectification.", "• if the fault occurs continuously and frequently, please ask help for local distributors."]
- A03 PvAfciFault: PV current arcing (afore) [page 39]
  OLD: ["Check whether PV module wires and connectors are broken or loosely connected, and rectify.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Check PV modules wires and connectors broken or loose connect, and then carry out rectification.", "• If the fault occurs continuously and frequently, please ask help for local distributors."]
- A04-A15 Pv1 to Pv12 OverVoltFault: PV voltage over (one code per PV input 1 to 12) (afore) [page 39]
  OLD: ["Reconfigure the PV strings: reduce the number of PV modules in a string to reduce the inverter PV input voltage.", "Contact the local distributor (as suggested by the manual)."]
  NEW: ["• Reconfiguration of PV strings, reduce the PV number of a PV string to reducing inverter PV input voltage.", "• Suggestion that contacting with local distributors."]
- A16-A27 PV1 to PV12 ReverseFault: PV(+) and PV(-) reversed connection (afore) [page 39]
  OLD: ["Check whether PV(+) and PV(-) are connected reversed.", "If reversed, make the correction."]
  NEW: ["• Check PV(+) and PV(-) Connect whether reversed or not.", "• If reversed, make correction."]
- A33-A56 Pv1 to Pv24 AbnormalFault (the manual's description column repeats 'PV(+) and PV(-) reversed connection' for this group) (afore) [page 40]
  OLD: ["Check for partial occlusion of the PV modules or damaged cells.", "Check whether PV module wires and connectors are broken or loosely connected, then repair."]
  NEW: ["• Check PV modules partial occlusion or cells damaged.", "• Check PV module wires and connectors broken or loose connect, then repair it."]
- B01-B03 PcsBatOverVoltFault / PcsBatUnderVoltFault / PcsBatInsOverVoltFault: battery voltage over or under (afore) [page 41]
  OLD: ["Check whether the inverter's battery lines and connectors are broken or loose; rectify if so.", "Check whether the battery voltage is abnormal, then maintain or replace the battery."]
  NEW: ["• Check inverters connected battery lines and connectors broken or loose connect.", "• Carry out rectification if broken or loose.", "• Checking battery voltage is abnormal or not, then maintenance or change new battery."]
- B04 PcsBatReversedFault: Bat(+) and Bat(-) are reversed (afore) [page 41]
  OLD: ["Check whether Bat(+) and Bat(-) are connected reversed.", "Make the correction if reversed."]
  NEW: ["• Check Bat.(+) and Bat.(-)connect reversed or not.", "• Make correction If reversed."]
- B05 PcsBatConnectFault: battery wires loose (afore) [page 41]
  OLD: ["Check whether the battery wires and connectors are damaged or loose.", "Carry out rectification if broken."]
  NEW: ["• Check battery wires and connectors damage or loose connect.", "• Carry out rectification if break."]
- B06 PcsBatComFault: battery communication abnormal (afore) [page 41]
  OLD: ["Check the battery-side communication wires for damage or loose connection, and rectify.", "Check whether the battery is off or otherwise abnormal, then service or replace the battery."]
  NEW: ["• Check battery side communication wires damage or loose connect, and then carry out rectification.", "• Check battery is off or other abnormal, then Mastertenance battery or change new battery."]
- B07-B08 PcsBatTempSensorOpen / PcsBatTempSensorShort: battery temperature sensor abnormal (afore) [page 41]
  OLD: ["Check the battery temperature sensor and its connected wires for damage, then rectify or replace."]
  NEW: ["• Check battery temperature sensor and connected wires damage or not , then rectification or change new one."]
- B09-B32 Battery BMS faults reported by the battery (BmsBatSystemFault, BmsBatVolOverFault, BmsBatVolUnderFault, BmsCellVolOver/Under/UnbalanceFault, BatChg/DChgCurOverFault, Bat/Cel TemperatureOver/UnderFault, BatIsoFault, BatSocLowFault, BmsInterComFault, BatRelayFault, BatPreChaFault, Bms Chg/DChg MosFault, BMS Vol faults, VolLock Open/Short faults, ChgRefOVFault) (afore) [page 41]
  OLD: ["These faults are detected or reported by the battery BMS.", "If it is a specific high or low temperature fault, change the battery's installation environment temperature.", "Restart the battery; it may then work as normal.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• If specific fault high temperature or low temperature, then should change battery installed environment temperature.", "• Restart battery, maybe can working as normal.", "• If this fault occurs continuously and frequently, please ask help for local distributors."]
- C01 GridLossFault: grid lost (islanding) (afore) [page 42]
  OLD: ["The inverter restarts automatically when the grid returns to normal.", "Check whether the inverter's grid connectors and cable are normal."]
  NEW: ["• Inverter will restart automatically when the grid return to normal.", "• Check inverter connected with grid connectors and cable normal or not."]
- C02 GridUnbalanVoltFault: grid voltage unbalanced (afore) [page 42]
  OLD: ["The inverter restarts automatically when the three-phase grid returns to normal.", "Check whether the inverter's grid connectors and wires are normal."]
  NEW: ["• The inverter will restart automatically when the grid three phase return to normal.", "• Check inverter connected with the grid connectors and wires normal or not.connectors and cable normal or not."]
- C03-C04 GridInstOverVoltFault / Grid10MinOverVoltFault: grid instantaneous voltage over / grid voltage over by 10 minutes (afore) [page 42]
  OLD: ["The inverter restarts automatically when the three-phase grid returns to normal.", "Contact the local distributor or the grid company to adjust the protection parameters (10-minute protection voltage for C04)."]
  NEW: ["• The inverter will restart automatically when the grid three phase return to normal.", "• Contact with local distributor or required grid company adjust protection parameters.", "• The inverter will restart automatically when the grid three phase return to normal.", "• Contact with local distributor or required grid company adjust 10 minutes protection voltage parameters."]
- C05-C08 GridOverVoltFault / GridUnderVoltFault / GridLineOverVoltFault / GridLineUnderVoltFault: grid voltage or line voltage over/under (afore) [page 42]
  OLD: ["The inverter restarts automatically when the three-phase grid returns to normal.", "Contact the local distributor or the grid company to adjust the voltage protection parameters."]
  NEW: ["• The inverter will restart automatically when the grid three phase return to normal.", "• Contact with local distributor or required grid company adjust voltage protection parameters."]
- C09-C10 GridOverFreqFault / GridUnderFreqFault: grid frequency over/under (afore) [page 42]
  OLD: ["The inverter restarts automatically when the three-phase grid returns to normal.", "Contact the local distributor or the grid company to adjust the frequency protection parameters."]
  NEW: ["• The inverter will restart automatically when the grid three phase return to normal.", "• Contact with local distributor or required grid company adjust frequency protection parameters."]
- D01 UpsOverPowerFault: off-grid load over (afore) [page 43]
  OLD: ["Reduce loads.", "If the overload is only occasional it can be ignored; when generation power is enough it can recover.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Reduce loads.", "• If sometimes overload, it can be ignored, when generation power enough can be recovery.", "• If those faults occurs continuously and frequently, please ask help for local distributors."]
- D02 GridConflictFault: grid connected to the Back-up terminal (afore) [page 43]
  OLD: ["Check that the off-grid port connection is correct; disconnect both the off-grid and grid ports."]
  NEW: ["• Check the off-grid port connection correct, disconnect both off-grid and grid ports."]
- D03-D06 GenOverVoltFault / GenUnderVoltFault / GenOverFreqFault / GenUnderFreqFault: generator voltage or frequency out of range (afore) [page 43]
  OLD: ["Adjust the generator running parameters so the output voltage and frequency are in the allowed range.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Adjust generator running parameters, make the output voltage, frequency in allowed range.", "• If this fault occurs continuously and frequently, please ask help for local distributors."]
- E01-E12 Pv1 to Pv12 HwOverCurrFault: PV current over, triggered by the hardware protection circuit (afore) [page 43]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, then restart (Ref. Chapter8).", "• If those faults occurs continuously and frequently, please ask help for local distributors."]
- E13-E24 Pv1 to Pv12 SwOverCurrFault: PV current over, triggered by software logic (afore) [page 43]
  OLD: ["Power off, power on, then restart.", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, power on then restart.", "• If those faults occurs continuously and frequently, please ask help for local distributors."]
- E33-E44 Boost1 to Boost12 SelfCheck(boost)Fault: PV boost circuit abnormal when self checking (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, then restart (Ref. Chapter8).", "• If those faults continuously and frequently, please ask help for local distributors."]
- E45-E49 BusHwOverVolt / BusHwOverHalfVolt / BusSwOverVolt / BusSwOverHalfVolt / BusSwUnderVoltFault: bus voltage over, or under as running (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, then restart (Ref. Chapter8).", "• If those faults continuously and frequently, please ask help for local distributors."]
- E50 BusUnbalancedFault: DC bus voltage unbalanced (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- E51-E52 BusBalBridgeHwOverCur / SwOverCurFault: bus controller current over (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, then restart (Ref. Chapter8).", "• If those faults continuously and frequently, please ask help for local distributors."]
- E53 BusBalBridgeSelfCheckFault: bus controller abnormal when self checking (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- E54-E55 BDCHwOverCurrFault / BDCSwOverCurrFault: BiDC current over (afore) [page 44]
  OLD: ["Power off, then restart (see manual chapter 8).", "If the fault occurs continuously and frequently, ask help from the local distributor."]
  NEW: ["• Power off, then restart (Ref. Chapter8).", "• If those faults continuously and frequently, please ask help for local distributors."]

### Brand 37/64: axpert (Axpert / Voltronic MPP Solar VM III 4KW/6KW TWIN) - verbatim rewrite

- Source: official Voltronic Power Axpert VM III 4KW/6KW TWIN user manual v1.1 (2022), Fault Reference Code (manual page 40), Warning Indicator (page 41) and Trouble Shooting (page 45) tables
  (https://voltronicpower.com/content/download/Manual/Axpert%20VM%20III%204K6KTWIN-off-grid_manual20220629.pdf)
- Verdict: REWRITE brand (17th). All 28 records had db-authored steps ("Manual troubleshooting row..." paraphrases); rewritten to the manual's verbatim What to do text.
- 16 fault records: steps from the Trouble Shooting table What to do column, cause from its Explanation / Possible cause column (verbatim, manual quirks kept: "are meet requirements", "2. Return to repair center" without period, "(UPS->Appliance)" arrow, curly quotes). Pages "40, 45".
- 9 warning records: the Warning Indicator table has no remedy column, so steps use the approved no-remedy line and cause stays empty. Page "41".
- Fault 04 has no row in the Trouble Shooting table: steps = approved no-remedy line, cause empty.
- 3 troubleshooting-problem records: steps and causes from their table rows. Page "45".
- Shared cells (render-verified): the What to do cell for fault 05 temperature row and fault 02 is shared; faults 51/52/55 share "Restart the unit, if the error happens again, please return to repair center."
- Manual rows not in the db and NOT added (no-new-records rule): troubleshooting problem "Unit shuts down automatically during startup process.", warning codes EQ (Battery equalization) and bP (Battery is not connected).
- fault_meta: name-keyed entries ("name:<exact record name>") because fault 01 and warning 01 share code keys. db_build.py and db_verify.py resolver patched so a name key wins over a code key; backward compatible (full rebuild db_verify 2728/2728, 0 mismatches; every other brand unchanged).
- Verification: pdftotext -layout plus bbox column reconstruction (column boundaries from data-word clusters x=148/255/415); all three table page renders inspected line by line; 26/28 records machine-checked against the column text (0 fails), Warning 32 event text confirmed on the page render. Local rebuild + db_verify: 2728/2728, 0 mismatches; axpert 28/28 pages, 18 causes.
- Per-record reasons: all 28 records - step text was not the manual's own wording (paraphrase with embedded citations, plus an appended "Manual safety note 13" sentence not from the table); fault 04 and 9 warnings - invented steps replaced by the approved no-remedy line.

Old step texts (pre-rewrite):

- Fault 01 - Fan is locked when inverter is off [page 40, 45]
  OLD: ["Manual troubleshooting row (fault code 01, fan fault): replace the fan.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Replace the fan."]
- Fault 02 - Over temperature [page 40, 45]
  OLD: ["Manual troubleshooting row (fault code 02): the internal temperature of the inverter component is over 100 C. Check whether the air flow of the unit is blocked or whether the ambient temperature is too high.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
- Fault 03 - Battery voltage is too high [page 40, 45]
  OLD: ["Manual troubleshooting row (fault code 03): the battery is over-charged. Return the unit to a repair center.", "Check if the specification and quantity of the batteries meet the requirements.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Return to repair center.", "Check if spec and quantity of batteries are meet requirements."]
- Fault 04 - Battery voltage is too low [page 40, 45]
  OLD: ["Manual lists this as: Battery voltage is too low", "Related Trouble Shooting row (unit shuts down during startup, battery voltage too low <1.91V/cell): re-charge the battery, or replace the battery.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Fault 05 - Output short circuited or over temperature is detected by internal converter components [page 40, 45]
  OLD: ["Manual lists this as: Output short circuited or over temperature is detected by internal converter components", "Manual troubleshooting row (fault code 05): if the output is short circuited, check that the wiring is connected well and remove the abnormal load.", "If the temperature of the internal converter component is over 120 C, check whether the air flow of the unit is blocked or whether the ambient temperature is too high.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Check if wiring is connected well and remove abnormal load.", "Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
- Fault 06 - Output voltage is too high [page 40, 45]
  OLD: ["Manual lists this as: Output voltage is too high", "Manual troubleshooting row (fault codes 06 and 58): output abnormal, the inverter voltage is below 190 Vac or higher than 260 Vac. Reduce the connected load. If it continues, return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["1. Reduce the connected load.", "2. Return to repair center"]
- Fault 07 - Overload time out [page 40, 45]
  OLD: ["Manual troubleshooting row (fault code 07): overload error, the inverter is overloaded by 110% and the time is up. Reduce the connected load by switching off some equipment.", "If the PV input voltage is higher than the specification, the output power is derated and the loads can exceed it: reduce the number of PV modules in series or the connected load.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Reduce the connected load by switching off some equipment.", "Reduce the number of PV modules in series or the connected load."]
- Fault 08 - Bus voltage is too high [page 40, 45]
  OLD: ["Manual lists this as: Bus voltage is too high", "Manual troubleshooting row (fault codes 08, 09, 53 and 57): internal components failed. Return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Return to repair center."]
- Fault 09 - Bus soft start failed [page 40, 45]
  OLD: ["Manual lists this as: Bus soft start failed", "Manual troubleshooting row (fault codes 08, 09, 53 and 57): internal components failed. Return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Return to repair center."]
- Fault 51 - Over current or surge [page 40, 45]
  OLD: ["Manual lists this as: Over current or surge", "Manual troubleshooting row (fault codes 51, 52 and 55): restart the unit. If the error happens again, return it to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- Fault 52 - Bus voltage is too low [page 40, 45]
  OLD: ["Manual lists this as: Bus voltage is too low", "Manual troubleshooting row (fault codes 51, 52 and 55): restart the unit. If the error happens again, return it to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- Fault 53 - Inverter soft start failed [page 40, 45]
  OLD: ["Manual lists this as: Inverter soft start failed", "Manual troubleshooting row (fault codes 08, 09, 53 and 57): internal components failed. Return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Return to repair center."]
- Fault 55 - Over DC voltage in AC output [page 40, 45]
  OLD: ["Manual lists this as: Over DC voltage in AC output", "Manual troubleshooting row (fault codes 51, 52 and 55): restart the unit. If the error happens again, return it to a repair center.", "The troubleshooting table describes code 55 as: output voltage is unbalanced.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- Fault 57 - Current sensor failed [page 40, 45]
  OLD: ["Manual lists this as: Current sensor failed", "Manual troubleshooting row (fault codes 08, 09, 53 and 57): internal components failed. Return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Return to repair center."]
- Fault 58 - Output voltage is too low [page 40, 45]
  OLD: ["Manual lists this as: Output voltage is too low", "Manual troubleshooting row (fault codes 06 and 58): output abnormal, the inverter voltage is below 190 Vac or higher than 260 Vac. Reduce the connected load. If it continues, return the unit to a repair center.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["1. Reduce the connected load.", "2. Return to repair center"]
- Fault 59 - PV voltage is over limitation [page 40, 45]
  OLD: ["Manual lists this as: PV voltage is over limitation", "Manual troubleshooting row (fault code 59): the PV input voltage is beyond the specification. Reduce the number of PV modules in series.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Reduce the number of PV modules in series."]
- Warning 01 - Fan is locked when inverter is on (beep three times every second) [page 41]
  OLD: ["Manual lists this as: Fan is locked when inverter is on (beep three times every second)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 02 - Over temperature (no beep) [page 41]
  OLD: ["Manual lists this as: Over temperature (no beep)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 03 - Battery is over-charged (beep once every second) [page 41]
  OLD: ["Manual lists this as: Battery is over-charged (beep once every second)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 04 - Low battery (beep once every second) [page 41]
  OLD: ["Manual lists this as: Low battery (beep once every second)", "Related Trouble Shooting row (unit shuts down during startup, battery voltage too low <1.91V/cell): re-charge the battery, or replace the battery.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 07 - Overload (beep once every 0.5 second) [page 41]
  OLD: ["Manual lists this as: Overload (beep once every 0.5 second)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 10 - Output power derating (beep twice every 3 seconds) [page 41]
  OLD: ["Manual lists this as: Output power derating (beep twice every 3 seconds)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 15 - PV energy is low (beep twice every 3 seconds) [page 41]
  OLD: ["Manual lists this as: PV energy is low (beep twice every 3 seconds)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 16 - High AC input (>280VAC) during BUS soft start (no beep) [page 41]
  OLD: ["Manual lists this as: High AC input (>280VAC) during BUS soft start (no beep)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- Warning 32 - Communication failure between inverter and remote display panel (no beep) [page 41]
  OLD: ["Manual lists this as: Communication failure between inverter and remote display panel (no beep)", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- No response after power on / no indication on display [page 45]
  OLD: ["Manual explanation: 1. battery voltage far too low (<1.4V/cell). 2. Internal fuse tripped.", "Manual remedy: contact the repair center to replace the fuse; re-charge the battery; replace the battery.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["1. Contact repair center for replacing the fuse.", "2. Re-charge battery.", "3. Replace battery."]
- Mains exist but the unit works in battery mode (input voltage shows 0, green LED flashing) [page 45]
  OLD: ["Manual explanation: input protector tripped, or insufficient quality of AC (shore or generator) power, or output source priority set to solar first.", "Manual remedy: check that the AC breaker is not tripped and the AC wiring is connected well; check that AC wires are not too thin or too long; check the generator works well and the input voltage range setting is correct (UPS/Appliance); change output source priority to utility first.", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Check if AC breaker is tripped and AC wiring is connected well.", "1. Check if AC wires are too thin and/or too long. 2. Check if generator (if applied) is working well or if input voltage range setting is correct. (UPS→Appliance)", "Change output source priority to “USB” (utility first)."]
- Relay switching on and off repeatedly, LCD and LEDs flashing [page 45]
  OLD: ["Manual explanation: battery is disconnected.", "Manual remedy: check that the battery wires are connected well (qualified person only, with the unit off).", "Manual safety note 13: only qualified service persons may service this unit. If the error persists after the troubleshooting table, send the inverter to the local dealer or service center."]
  NEW: ["Check if battery wires are connected well."]

### Brand 38/64: deyeus (Deye SUN-8/10/12/15K-SG01HP3-US-AM2) - verbatim rewrite

- Source: official Deye SUN-8/10/12/15K-SG01HP3-US-AM2 user manual (2025-08-15), Chart 7-1 Fault information (manual pages 40-42)
  (https://www.deyeinverter.com/deyeinverter/2025/08/15/sun-8-15k-sg01hp3-us-am2_20250815.pdf)
- Verdict: REWRITE brand (18th). All 28 records had db-authored steps; rewritten to the manual's verbatim Solutions text (lead sentence kept as the record's cause, numbered steps kept verbatim).
- Structure: Error code | Description (=alarm name) | Solutions; a Solutions cell is an optional unnumbered lead sentence (now the record's cause, 13 records) plus numbered steps ("1. " / "1," mixed, kept verbatim).
- Manual quirks kept verbatim: "can't" (F07, text layer splits "can"+"t", render-verified), "there’s" curly (F41), "1pcs", "10mins", "commonload", "mode,it", "can not go back to normal state", fullwidth commas, curly quotes "No battery"/"BMS_Err-Stop".
- fault_meta: code-keyed F01..F64 x28, pages 40/41/42.
- Verification: PyMuPDF table-grid row bands + Solutions-cell word extraction (x0>=125), apostrophe splits merged; 28 records, 83 steps, 13 causes, 0 verification fails (squish-containment vs cell band text). All three page renders inspected line by line. Local rebuild + db_verify: 2728/2728, 0 mismatches; deyeus 28/28 pages, 13 causes.
- Per-record reasons: all 28 records - step text was not the manual's own wording (db-authored paraphrase).

Old step texts (pre-rewrite):

- F01 - DC_Inversed_Failure [page 40]
  OLD: ["Check the PV input polarity.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1，Check the PV input polarity", "2，Seek help from us, if can not go back to normal state."]
- F07 - DC_START_Failure [page 40]
  OLD: ["The BUS voltage cannot be built from PV or battery.", "Restart the inverter. If the fault still exists, contact the manufacturer."]
  NEW: ["1，The BUS voltage can't be built from PV or battery.", "2，Restart the inverter, If the fault still exists, please contact us for help"]
- F13 - Working_Mode_change [page 40]
  OLD: ["It is reported when the grid type or frequency changed, when the battery mode was changed to No battery, or on some old firmware when the system work mode changed.", "Generally it disappears automatically.", "If it stays, qualified technician only: the manual says to turn on the DC and AC switch for one minute, then turn them on again. Otherwise seek help from the manufacturer."]
  NEW: ["1. When the grid type and frequency changed it will report F13;", "2. When the battery mode was changed to “No battery” mode,it will report F13;", "3. For some old FW version, it will report F13 when the system work mode changed;", "4, Generally, it will disappear automatically when shows F13;", "5. If it remains same, turn on DC and AC switch for one minute, then turn on the DC and AC switch.;", "6. Seek help from us, if can not go back to normal state."]
- F15 - AC_OverCurr_SW_Failure (AC side over current) [page 40]
  OLD: ["Check whether the backup load power and common load power are within the allowed range.", "Restart and check whether it is normal.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Please check whether the backup load power and common load power are within the range;", "2. Restart and check whether it is normal;", "3. Seek help from us, if can not go back to normal state."]
- F16 - GFCI_Failure (leakage current) [page 40]
  OLD: ["Check the PV side cable ground connection.", "Restart the system 2-3 times.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1, Check the PV side cable ground connection", "2, Restart the system 2-3 times", "3, if the fault still existing, please contact us for help."]
- F18 - Tz_Ac_OverCurr_Fault (AC side over current) [page 40]
  OLD: ["Check whether the backup load power and common load power are within the allowed range.", "Restart and check whether it is normal.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Please check whether the backup load power and commonload power are within the range;", "2. Restart and check whether it is normal;", "3. Seek help from us, if cannot go back to normal state."]
- F20 - Tz_Dc_OverCurr_Fault (DC side over current) [page 40]
  OLD: ["Check the PV module connection and the battery connection.", "In off-grid mode, starting the inverter with a big power load may report F20. Reduce the connected load.", "If it remains, turn on the DC and AC switch for one minute, then turn them on again.", "Qualified technician only: switching or disconnecting is not for self-service.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check PV module connection and battery connection;", "2. When in the off-grid mode, the inverter startup with big power load, it may report F20. Please reduce the load power connected;", "3. If it remains same, turn on DC and AC switch for one minute, then turn on the DC and AC switch.;", "4. Seek help from us, if can not go back to normal state."]
- F21 - Tz_HV_Overcurr_fault (BUS over current) [page 41]
  OLD: ["Check the PV input current and the battery current setting.", "Restart the system 2 to 3 times.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1, Check the PV input current and battery current setting", "2. Restart the system 2~3 times.", "3. If the fault still exists, please contact us for help."]
- F22 - Tz_EmergStop_Fault (remotely shutdown) [page 41]
  OLD: ["The manual says this tells that the inverter is remotely controlled."]
  NEW: ["1, it tells the inverter is remotely controlled."]
- F23 - Tz_GFCI_OC_Fault (leakage current) [page 41]
  OLD: ["Check the PV side cable ground connection.", "Restart the system 2 to 3 times.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1. Check PV side cable ground connection.", "2. Restart the system 2~3 times.", "3. If the fault still exists, please contact us for help."]
- F24 - DC_Insulation_Fault (PV isolation resistance too low) [page 41]
  OLD: ["Check that the connection of the PV panels and the inverter is firm and correct.", "Check that the PE cable of the inverter is connected to ground.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the connection of PV panels and inverter is firmly and correctly;", "2. Check whether the PE cable of inverter is connected to ground;", "3. Seek help from us, if can not go back to normal state."]
- F26 - BusUnbalance_Fault [page 41]
  OLD: ["Wait a while and check whether it is normal.", "When the load power of the 3 phases is very different, it reports F26. When there is DC leakage current, it also reports F26.", "Restart the system 2 to 3 times.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Please wait for a while and check whether it is normal;", "2. When the load power of 3 phases is big different, it will report the F26.", "3 .When there’s DC leakage current, it will report F26", "4. Restart the system 2~3 times.", "5. Seek help from us, if can not go back to normal state."]
- F29 - Parallel_Comm_Fault [page 41]
  OLD: ["In parallel mode, check the parallel communication cable connection and the hybrid inverter communication address setting.", "During parallel system startup the inverters report F29. When all inverters are ON it disappears automatically.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1. When in parallel mode, check the parallel communication cable connection and hybrid inverter communication address setting;", "2. During the parallel system startup period, inverters will report F29.But when all inverters are in ON status, it will disappear automatically;", "3. If the fault still exists, please contact us for help."]
- F34 - AC_Overload_Fault [page 41]
  OLD: ["Check the backup load connection and make sure it is in the allowed power range.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1, Check the backup load connection, make sure it is in allowed power range", "2, If the fault still exists, please contact us for help"]
- F41 - Parallel_system_Stop [page 41]
  OLD: ["Check the hybrid inverter working status. If one hybrid inverter is shut down, all hybrid inverters report F41.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1, Check the hybrid inverter work status. If there’s 1pcs hybrid inverter shutdown, all hybrid inverters will report F41 fault.", "2, If the fault still exists, please contact us for help"]
- F42 - Parallel_Version_Fault [page 41]
  OLD: ["Check whether the inverter software version is consistent.", "Contact the manufacturer to upgrade the software version."]
  NEW: ["1. Check whether the inverter version is consistent.", "2. Please contact us to upgrade the software version."]
- F47 - AC_OverFreq_Fault (grid frequency out of range) [page 42]
  OLD: ["Check that the frequency is within the specification range.", "Check that the AC cables are firmly and correctly connected.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the frequency is in the range of specification or not;", "2. Check whether AC cables are firmly and correctly connected;", "3. Seek help from us, if can not go back to normal state."]
- F48 - AC_UnderFreq_Fault (grid frequency out of range) [page 42]
  OLD: ["Check that the frequency is within the specification range.", "Check that the AC cables are firmly and correctly connected.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the frequency is in the range of specification or not;", "2. Check whether AC cables are firmly and correctly connected;", "3. Seek help from us, if can not go back to normal state."]
- F52 - DC_VoltHigh_Fault (BUS voltage too high) [page 42]
  OLD: ["Check whether the battery voltage is too high.", "Check the PV input voltage and make sure it is within the allowed range.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check whether battery voltage is too high;", "2. check the PV input voltage, make sure it is within the allowed range;", "3. Seek help from us, if can not go back to normal state."]
- F53 - DC_VoltLow_Fault (BUS voltage too low) [page 42]
  OLD: ["Check whether the battery voltage is too low.", "If the battery voltage is too low, use PV or grid to charge the battery.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check whether battery voltage is too low;", "2. If the battery voltage is too low, using PV or grid to charge the battery;", "3. Seek help from us, if can not go back to normal state."]
- F54 - BAT2_VoltHigh_Fault [page 42]
  OLD: ["Check whether the battery 2 terminal voltage is high.", "Restart the inverter 2 times and restore the factory settings.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the battery 2 terminal voltage is high;", "2. Restart the inverter 2 times and restore the factory settings;", "3. Seek help from us, if can not go back to normal state."]
- F55 - BAT1_VoltHigh_Fault [page 42]
  OLD: ["Check whether the battery 1 terminal voltage is high.", "Restart the inverter 2 times and restore the factory settings.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the battery 1 terminal voltage is high;", "2. Restart the inverter 2 times and restore the factory settings;", "3. Seek help from us, if can not go back to normal state."]
- F56 - BAT1_VoltLow_Fault [page 42]
  OLD: ["Check whether the battery 1 terminal voltage is low.", "Restart the inverter 2 times and restore the factory settings.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the battery 1 terminal voltage is low;", "2. Restart the inverter 2 times and restore the factory settings;", "3. Seek help from us, if can not go back to normal state."]
- F57 - BAT2_VoltLow_Fault [page 42]
  OLD: ["Check whether the battery 2 terminal voltage is low.", "Restart the inverter 2 times and restore the factory settings.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check the battery 2 terminal voltage is low;", "2. Restart the inverter 2 times and restore the factory settings;", "3. Seek help from us, if can not go back to normal state."]
- F58 - Battery_comm_Lose [page 42]
  OLD: ["It tells that the communication between the hybrid inverter and the battery BMS is disconnected when BMS_Err-Stop is active.", "If you do not want to see this, the manual says you can disable the BMS_Err-Stop item on the LCD.", "If the fault still exists, contact the manufacturer."]
  NEW: ["1, It tells the communication between hybrid inverter and battery BMS disconnected when “BMS_Err-Stop” is active;", "2, If don’t want to see this happen, you can disable “BMS_Err-Stop” item on the LCD;", "3, If the fault still exists, please contact us for help"]
- F62 - DRMs0_stop [page 42]
  OLD: ["The DRM function is for the Australia market only.", "Check whether the DRM function is active.", "Seek help from the manufacturer if it does not return to normal after restarting the system."]
  NEW: ["1, the DRM function is for Australia market only;", "2, Check the DRM function is active or not;", "3, Seek help from us, if can not go back to normal state after restart the system."]
- F63 - ARC_Fault [page 42]
  OLD: ["ARC fault detection is only for the US market.", "Check the PV module cable connection and clear the fault.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. ARC fault detection is only for US market;", "2. Check PV module cable connection and clear the fault;", "3. Seek help from us, if can not go back to normal state"]
- F64 - Heatsink_HighTemp_Fault (heat sink temperature too high) [page 42]
  OLD: ["Check whether the working environment temperature is too high.", "Turn off the inverter for 10 minutes and restart.", "Seek help from the manufacturer if it does not return to normal."]
  NEW: ["1. Check whether the working environment temperature is too high;", "2. Turn off the inverter for 10mins and restart;", "3. Seek help from us, if can not go back to normal state."]

### Brand 39/64: goodwehyb (GoodWe hybrid ET / EH / ES / BT, app error codes) - verbatim rewrite

- Source: official GoodWe Troubleshooting Guide V1.0 (2023-03-10), section 4.3 Troubleshootings for Each Error Message (manual pages 10-16)
  (https://en.goodwe.com/Ftp/EN/Downloads/User%20Manual/GW_ESS%20Troubleshooting%20Guide-EMEA_EN.pdf)
- Verdict: REWRITE brand (19th). All 28 records had db-authored steps; rewritten to the manual's verbatim Troubleshooting text; cause filled for all 28 from the Possible Reasons column verbatim.
- Structure: Error Code on App | Error Message | Possible Reasons | Troubleshooting. Cause = full Possible Reasons cell (numbered items inline, one string, existing db cause style). Steps = numbered items, one step each, markers kept.
- Code mapping: db codes map to the guide's ETU-suffixed rows where the series applies (02ETU->02, 12 12ETU->12, 14ETU->14, 15 15ETU->15, 24ETU->24, 27ETU->27, 28ETU->28); db 09 uses the shared "09 17 29" row. 5 db records with empty code map to the guide's 5 "N/A" rows (Reference Voltage Check Failure, DC Injection high, DC overvoltage, ISO failure, SPI).
- Manual quirks kept verbatim (render-verified): glued inline numbering ("inverter.2. If", "10kOHM.3. Check", "inverter2. Contact" - the guide misnumbers the last EEPROM item "2."), "1.The"/"2.Restart"/"1.Check" glued starts, bullet "• 2a."/"• 2b." items, "intermitted fault", "to a high", "error massage", "To many batteries", "1.1.The" in the DC overvoltage reason.
- Manual rows not in the db and NOT added (no-new-records rule): 05ETU (DC bus low, N/A/N/A), 14 (Auto test Failure, N/A/N/A), and codes 17/29 inside the shared "09 17 29" row.
- fault_meta: code-keyed entries for the 23 coded records plus name-keyed "name:<exact record name>" entries for the 5 empty-code records; pages 10-16.
- Verification: PyMuPDF table row-band extraction (drawn horizontal rules), column boundaries from data-word x0 clusters; 28 records, 71 steps, 28 causes, 0 verification fails (squish-containment vs page text); renders of the tricky cells (rows 08, 30, DC overvoltage, ISO failure) inspected to confirm the manual's glued inline numbering. Local rebuild + db_verify: 2728/2728, 0 mismatches; goodwehyb 28/28 pages, 28 causes.
- Per-record reasons: all 28 records - step text was not the guide's own wording (db-authored paraphrase); cause was empty and is now the guide's Possible Reasons text.

Old step texts (pre-rewrite):

- 00 - GFCI Check Timeout (GFCI value too high during check) [page 10]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 01 - AC HCT Check Failure [page 10]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 02 - AFCI Fault (ETU series) [page 11]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 04 - DCI Consistency Failure [page 11]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 06 - GFCI Consistency Failure / Device check failure / Device failure [page 11]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 07 - Relay Device Failure [page 11]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 08 - AC HCT Failure (AC output current sensor failure) [page 11]
  OLD: ["Update the inverter to the latest firmware.", "Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Update inverter to the latest firmware.", "2.Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "3.Contact your service centre"]
- 09 - Utility Loss / AC Failure / FAC Failure (also shown as 17 and 29) [page 12]
  OLD: ["Make sure grid power is available.", "Check with a multimeter that the AC terminals have the correct voltage and that all terminations in the AC path are tight.", "Check that the AC breaker works and the L/N cables are on the correct terminals.", "Make sure the grid is connected and the AC breaker is ON.", "If all is well, turn the AC breaker off and on again after 5 minutes."]
  NEW: ["1. Make sure grid power is available.", "• 2a. Check with a multimeter if AC terminals have the correct voltage.", "• 2b. Check all terminations throughout the AC path are tight.", "3. Check if AC breaker is functioning.", "4. Check if AC connection is correct (Make sure L/N cable are connected in the correct terminal).", "5. Make sure grid is connected and AC breaker turned ON.", "6. If all is well, please try to turn off AC breaker and turn on again after 5 mins."]
- 10 - Ground I failure [page 12]
  OLD: ["With a multimeter check for voltage between earth and the inverter frame (it should be close to 0 V). If there is voltage, the neutral and ground cables are not well connected on the AC terminals.", "If it only happens on humid, rainy days, it is PV panel leakage."]
  NEW: ["1.Check with a multimeter if there is voltage between earth and inverter frame, normally it should be close to 0V. If there is a voltage, the Neutral & ground cable are not well connected on AC terminals.", "2. If it only occurs on humid rainy days it is due to PV panel leakage."]
- 11 - DC bus high [page 12]
  OLD: ["Restart the inverter.", "Confirm the PV voltage is within the range in the user manual.", "Measure the resistance between PV positive/negative and ground: it should be more than 30 kOhm.", "If it stays, contact your service centre."]
  NEW: ["1. Restart inverter.", "2. Confirm PV voltage is within range as per user manual.", "3. Measure the resistance between PV positive and negative to ground, it should be more than 30k ohm.", "4. Contact your service centre."]
- 12 - Internal Fan Failure (Back Up Over Load for ES series) [page 12]
  OLD: ["For ES inverters: reduce the load on the backup output.", "Check that the internal fan is not blocked and its cable is connected well.", "Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Reduce loads on the backup output.", "2. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "3. If the error remains, contact your service centre."]
- 13 - Over Temperature [page 13]
  OLD: ["Reduce the surrounding temperature.", "Check the installation follows the manual and has enough space for cooling.", "Check that nothing blocks the cooling fins.", "Switch the inverter off for 15 minutes, then on again."]
  NEW: ["1. Try to decrease surrounding temperature.", "2. Make sure the installation complies with the installation instructions in the inverter user manual, ensure there is enough space for inverter cooling system to function.", "3. Check that the is no obstruction in the cooling fins of the inverter.", "4. Try to switch off inverter for 15 mins, then on again."]
- 14 - Phase order Fault (ETU series) [page 13]
  OLD: ["Swap L2 and L3 on the AC terminals.", "Update the inverter to the latest firmware."]
  NEW: ["1. Swap L2 and L3 on the AC terminals.", "2. Update inverter to latest firmware"]
- 15 - PV overvoltage (open-circuit voltage of a string above the inverter maximum) [page 13]
  OLD: ["Measure the DC voltage of the PV strings with a multimeter and compare it to the maximum DC input voltage of the inverter.", "If too high, reduce the number of panels per string so the open-circuit voltage is within the limit.", "Use the EZ designer to account for the temperature coefficient of the strings."]
  NEW: ["1. Test the DC voltage of the PV strings with a multimeter, to check if it is higher than the max DC Input voltage of the inverter.", "2. If the voltage is to high, then please decrease panels connected to make sure the total DC voltage of each string of panel (open-circuit voltage) is with the max DC input voltage of the inverter.", "3. Use the EZ designer to calculate the temperature coefficient of your PV strings to ensure the will not exceed max voltage."]
- 22 - Fac Consistency Failure [page 13]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 23 - Vac Consistency Failure [page 14]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 24 - Bus Soft start Failure (ETU series) [page 14]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 25 - Relay check failure [page 14]
  OLD: ["Measure the voltage between ground and neutral on the grid: it should be below 10 V.", "Measure the resistance between ground and neutral on the backup output: it should be below 10 Ohm.", "If it stays, contact your service centre."]
  NEW: ["1. Measure voltage between ground and neutral on the grid, ensure it is less than 10V.", "2. Measure the resistance between ground and neutral on the backup output, ensure it is less than 10Ohm.", "3. Contact your service centre."]
- 26 - Battery Licence Fault (battery activation code incorrect) [page 14]
  OLD: ["Contact your service centre."]
  NEW: ["1. Contact your service centre."]
- 27 - Phase Angle Failure (ETU series) [page 14]
  OLD: ["Swap L2 and L3 on the AC terminals.", "Update the inverter to the latest firmware."]
  NEW: ["1. Swap L2 and L3 on the AC terminals.", "2. Update inverter to latest firmware"]
- 28 - DSP communication failure (ETU series) [page 14]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- 30 - EEPROM R/W Failure [page 14]
  OLD: ["Restart the inverter and check whether the error remains. If not, it was intermittent.", "Update the inverter DSP locally.", "Contact your service centre."]
  NEW: ["1. Restart the inverter, check if error remains, if not, means it is just an intermittent fault.", "2. Locally update DSP of inverter", "2. Contact your service centre"]
- 31 - Internal Communication Failure [page 15]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- (no code) - Reference Voltage Check Failure (no numeric code in the guide) [page 15]
  OLD: ["Restart the inverter and check whether the fault comes back. If not, it was an intermittent fault.", "If the error remains, contact your service centre."]
  NEW: ["1. Restart the inverter, check if the fault reoccurs, if not, it is just an intermittent fault.", "2. If the error remains, contact your service centre."]
- (no code) - DC Injection high (DC component in AC output above the country setting) [page 15]
  OLD: ["Contact your service centre."]
  NEW: ["1. Please contact your service centre if you receive this error massage."]
- (no code) - DC overvoltage (PV string voltage above maximum, or too many HV battery modules in series) [page 15]
  OLD: ["Measure the DC voltage of the PV strings and compare it to the maximum DC input voltage; reduce panels per string if too high.", "Measure the battery voltage; if it exceeds the maximum in the inverter spec sheet, remove one battery module."]
  NEW: ["1. Test the DC voltage of the PV strings with a multimeter, to check if it is higher than the max DC Input voltage of the inverter.", "2. If the voltage is high, then please decrease panels connected to make sure the total DC voltage of each string of panel (open-circuit voltage) is with the max DC input voltage of the inverter.", "3. Measure battery voltage if it exceeds the maximum voltage as per inverter spec sheet remove one battery"]
- (no code) - ISO failure (insulation resistance) [page 16]
  OLD: ["Connect PV strings one by one to find the string that causes the problem.", "Check whether the DC cable insulation resistance is below 10 kOhm.", "With a multimeter check the voltage between N and PE on the AC terminals; above 10 V means neutral and ground are not well connected.", "Check that the ground cable of each panel is well connected. It often happens on rainy days, early morning or sunset."]
  NEW: ["1. Connect PV strings one by one to check which PV string cause the problem.", "2. Check if the insulation resistance of the DC cables is less than 10kOHM.", "3. Check with a multimeter if there is voltage between N&PE cable on AC terminals. If the voltage is higher than 10V, it means the Neutral & ground cables are not well connected on AC terminals.", "4. Check if the ground cable of each panel is well connected."]
- (no code) - SPI (internal communication failure between master and slave chips) [page 16]
  OLD: ["Update the inverter DSP locally.", "Contact your service centre."]
  NEW: ["1. Locally update DSP of inverter.", "2. Contact your service centre."]

### Brand 40/64: livoltek (Livoltek Hyper 3~6kW hybrid inverter) - verbatim rewrite

- Source: official Livoltek Hyper 3~6kW hybrid inverter user manual (EN, 2025-07-21), section 9.1 Troubleshooting, printed pages 61-63 (pdf pages 63-65)
  (https://info-support.livoltek.com/2-Product-Material/2-ProductFiles/hybrid/Hyper-3~6K/User%20Manual_Hyper%203~6kW%20EN%20Livoltek-25.07.21.pdf)
- Verdict: REWRITE brand (20th). 26 of 28 records had db-authored steps; rewritten to the manual's verbatim Suggestion text. 2 records (PAL HWC, PAL FWC) already matched the manual verbatim and kept their steps. Cause filled for all 28 from the Possible causes column verbatim.
- Structure: Alarm Name | Possible causes | Suggestion. Alarms are listed by name without codes, matching the db's empty-code records. The table has no drawn rules and uses vertically merged cells (render-verified): the three PV1/PV2 pairs share one cause and one suggestion each (the db merges each pair into one record), the three Inter CKT Fault rows on p62 share one suggestion, four rows on p63 (Inter CKT battery, Inter Com, EEPROM, BMS Fault) share one suggestion, and PAL HWC+FWC share one suggestion. 32 manual rows map to 28 db records.
- Manual quirks kept verbatim (render-verified): "inerter", "adjust it if need", "Disconnected the DC Switch", "the recover", "up( more than Five time)". Ligatures normalized to ASCII per db convention (the db holds zero ligatures).
- fault_meta: name-keyed "name:<exact record name>" entries for all 28 records (empty-code brand); pages 61-63.
- Verification: span x-bucket column reconstruction with explicit y-bands per row (no drawn rules in this table); merged cells confirmed against page renders (pdf 63 PV pairs, pdf 64 Inter CKT block, pdf 65 top rows). 28 records, 0 verification fails (squish-containment vs page text). Local rebuild + db_verify: 2728/2728, 0 mismatches; livoltek 28/28 pages, 28 causes.
- Per-record reasons: 26 records - step text was not the manual's own wording (db-authored paraphrase); 2 records unchanged (already verbatim); cause was empty and is now the manual's Possible causes text.

Old step texts (pre-rewrite):

- (no code) - PV Over Volt (PV1 / PV2) - PV input voltage is not within the permissible range [page 61]
  OLD: ["Check the voltage and number of PV modules and adjust if needed.", "Wait for recovery or restart the system."]
  NEW: ["Check the voltage and number of PV modules and adjust it if need. Wait for recovery or restart the system."]
- (no code) - PV Over Current (PV1 / PV2) - PV input current is not within the permissible range [page 61]
  OLD: ["Check the PV input power and configuration.", "Wait for recovery or restart the system."]
  NEW: ["Check the PV input power and configuration. Wait for recovery or restart the system."]
- (no code) - PV Strings Reverse (PV1 / PV2) - The cables of the PV strings are connected reversely [page 61]
  OLD: ["Disconnect the DC switch.", "Check the cables of the PV strings and reconnect them if needed."]
  NEW: ["Disconnected the DC Switch. Check the cables of PV strings and reconnect the cables if need."]
- (no code) - PV Energy Weak (Insufficient power supply from the PV strings) [page 61]
  OLD: ["When sunlight intensity weakens, no action is needed.", "Otherwise check whether there is shading, a short circuit or an open circuit in the PV strings."]
  NEW: ["When sunlight intensity weakens, no action is needed. Otherwise, check if there is shielded, or short circuit, open circuit etc. in the PV strings."]
- (no code) - Leakage Over Current (The leakage current exceeds the permissible range) [page 61]
  OLD: ["Check the PV cable ground connection and adjust if needed.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check PV cable ground connection and adjust it if need. Contact your dealer for technical support if the error happens again."]
- (no code) - Earth Fault (An earth fault occurs) [page 61]
  OLD: ["Check the connection of the grounding and of the L-line and N-line and adjust if needed.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the connection of grounding and the L-line & N-line and adjust it if need. Contact your dealer for technical support if the error happens again."]
- (no code) - AC Volt Fault (AC voltage is not within the permissible range) [page 61]
  OLD: ["Check the setting of the safety country and the AC voltage (L and N)."]
  NEW: ["Check the setting of the safety country and AC voltage (L & N)."]
- (no code) - AC Freq Fault (Grid frequency is not within the permissible range) [page 62]
  OLD: ["Check the setting of the safety country, the frequency and the connection of the AC cables.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the setting of the safety country, frequency and the connection of AC cables. Contact your dealer for technical support if the error happens again."]
- (no code) - EPS Volt Fault (Output voltage abnormal (inverter voltage is higher than 260 Vac)) [page 62]
  OLD: ["Check whether the load power is within the EPS power range and the AC output wires are connected well."]
  NEW: ["Check if the load power is within the EPS power range and the AC output wires are connected well."]
- (no code) - EPS Over Load (Overload error. The inverter is overloaded by 110% and the time is up (more than five times)) [page 62]
  OLD: ["Reduce the connected load by switching off some equipment and wait for recovery.", "Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Reduce the connected load by switching off some equipment, and wait for the recover. Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - EPS Short Fault (EPS output short circuit) [page 62]
  OLD: ["Check the wires connection. Restart and contact your dealer for technical support if the error happens again.", "Qualified technician only: checking the EPS output wiring."]
  NEW: ["Check the wires connection. Restart and contact your dealer for technical support if the error happens again."]
- (no code) - Inter CKT Fault (BUS voltage AC too high / over current / component failure) - Internal circuit fault: AC bus voltage too high, over current fault, or component failure [page 62]
  OLD: ["Wait for the inverter to recover.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Wait for inverter recovery. Contact your dealer for technical support if the error happens again."]
- (no code) - Inter CKT Fault (battery over current / BUS voltage too high or internal failure) - Internal circuit fault: over current during battery charging or discharging, or BUS voltage too high or internal failure [page 63]
  OLD: ["Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - Inter Temp High (The ambient temperature inside the inverter exceeds the upper limit) [page 62]
  OLD: ["Check the air flow of the unit, then close it and wait for 30 minutes.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the air flow of the unit, then close it and wait for 30mins. Contact your dealer for technical support if the error happens again."]
- (no code) - BAT Temp High (The battery (lead-acid) temperature is not within the permissible range) [page 62]
  OLD: ["Check the environment temperature.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the environment temperature. Contact your dealer for technical support if the error happens again."]
- (no code) - BAT Volt Fault (The battery voltage is not within the permissible range) [page 62]
  OLD: ["Check the spec and quantity of the battery and the connection.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the spec and quantity of battery and the connection. Contact your dealer for technical support if the error happens again."]
- (no code) - BMS Lost (BMS communication lost) [page 62]
  OLD: ["Check the battery type and the communication of the BMS cable.", "Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check battery type and communication of the BMS cable. Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - Low battery (The battery voltage is too low) [page 62]
  OLD: ["Re-charge the battery.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Re-charge battery and contact your dealer for technical support if the error happens again."]
- (no code) - Inter Com Fault (Internal communication failure (ARM and DSP)) [page 63]
  OLD: ["Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - EEPROM Fault (Internal EEPROM component (ARM) damaged) [page 63]
  OLD: ["Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - BMS Fault (BMS communication failure) [page 63]
  OLD: ["Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - PAL Com Fault (Communication fault between the master and the slave inverter) [page 63]
  OLD: ["Check the parallel communication cable and adjust if needed.", "Restart the inverter.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the parallel communication cable and adjust it if need. Restart the inverter and contact your dealer for technical support if the error happens again."]
- (no code) - PAL Multi Master (The master-slave identity of the inverter is set incorrectly) [page 63]
  OLD: ["Check the number of inverters and adjust if needed."]
  NEW: ["Check the number of the inverters and adjust it if need."]
- (no code) - PAL SN Fault (The product models or output power of the two inverters do not match) [page 63]
  OLD: ["Check the product model and power of the parallel inverters and replace one if they are inconsistent.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the product model and power of the parallel inverters and replace it if there is inconsistent. Contact your dealer for technical support if the error happens again."]
- (no code) - PAL HWC Fault (The hardware codes are not compatible) [page 63]
  UNCHANGED (steps already matched the manual verbatim)
- (no code) - PAL FWC Fault (The firmware codes are not compatible) [page 63]
  UNCHANGED (steps already matched the manual verbatim)
- (no code) - PAL SLV Fault (The parallel system stopped for various reasons) [page 63]
  OLD: ["Check the working status of the two inverters.", "Restart the inverters.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the 2 inverters working status. Restart the inverters and contact your dealer for technical support if the error happens again."]
- (no code) - MET/CT Fault (Meter or CT self-check fault) [page 63]
  OLD: ["Check the power cable connection.", "Contact your dealer for technical support if the error happens again."]
  NEW: ["Check the power cable connection. Contact your dealer for technical support if the error happens again."]

### Brand 41/64: sunsynk (Sunsynk LP Three-Phase IP65 range) - verbatim rewrite

- Source: official Sunsynk LP Three-Phase IP65 Range User Manual v7, Fault codes table, printed pages 47-49 (pdf pages 47-49)
  (https://www.sunsynk.org/uploads/1789718829290-Sunsynk_LP-3P-IP65_UserManual_v7.pdf)
- Verdict: REWRITE brand (21st). All 28 records had db-authored step text; rewritten to the manual's verbatim "Potential Method for Measurement and Fix" text. Cause left EMPTY for all 28 (the manual's table has no cause column; Amr's rule: empty rather than guess or duplicate).
- Structure: Error Code | Display Error | Potential Method for Measurement and Fix. The manual lists exactly the db's 28 codes (F07-F64), one row each, no merged cells. Numbered items are separate steps with the marker kept; an unnumbered lead-in line ("Grid voltage fault:", "User: External Battery Input voltage is high", etc.) is kept as the first step; F56's unnumbered "Important:" paragraph is kept as its own step; F62's whole cell is the single text "Reserved Error code".
- Names: 19 match the manual's Display Error exactly. 9 carry db-added parenthetical glosses (F18, F23, F24, F29, F42, F47, F48, F55, F56) - left UNCHANGED per the name-change hold and added to the batched casing/gloss list for Amr.
- Manual quirks kept verbatim (render-verified): F30 "Try tu reduce the load power.", F35 "Check if the RSCD had not tripped.", F41 "there's 1pcs hybrid inverter is in OFF status", F45 glued inline numbering ("...the inverter switch is off 2. Grid exceeds 251V..." - split at the "2." marker, wording kept), F40 trailing text without a period, F23 name "AC leakage current is trans over current".
- fault_meta: code-keyed entries for all 28 records; pages 47-49.
- Verification: PyMuPDF word extraction, row bands anchored on the code column (x0~40), column boundary name<336<=method (unrounded), footer/Debug-section caps; tricky cells (F45, F55, F23, F56, F60) render-verified. 28 records, 0 squish-containment fails vs page text. Local rebuild + db_verify: 2728/2728, 0 mismatches; sunsynk 28/28 pages.
- Per-record reasons: all 28 records - step text was not the manual's own wording (db-authored paraphrase, some with added safety lines not in the manual, e.g. F07 "Qualified technician only: repairs are not for self-service."). Old texts below.

Old step texts (pre-rewrite):

- F07 - DC/DC_Softstart_Fault [page 47]
  OLD: ["Startup problem: replace the control board; if not, remove the motherboard and check the MOS tubes are in good condition.", "Qualified technician only: repairs are not for self-service."]
  NEW: ["1. Startup problems, replace the control board, if not, remove the motherboard to measure the MOS tube is in good condition."]
- F10 - AuxPowerBoard_Failure [page 47]
  OLD: ["Power supply failure: update the power board.", "Qualified technician only: repairs are not for self-service."]
  NEW: ["1. Power supply failure, update power board."]
- F13 - Working mode change [page 47]
  OLD: ["Inverter work mode changed: reset the inverter.", "Seek help from Sunsynk."]
  NEW: ["Inverter work mode changed:", "1. Reset the inverter.", "2. Seek help from Sunsynk."]
- F15 - Short circuit protecting [page 47]
  OLD: ["Short circuit fault: maintain the connection, go to the settings and modify the work mode, wait about 3-4 minutes. The device should return to normal and the error clear.", "Seek help from Sunsynk."]
  NEW: ["Short circuit fault:", "1. Maintain the connection.", "2. Proceed to the settings to modify the work mode.", "3. Wait approximately 3-4 minutes.", "4. The device should return to its normal working condition, with the error cleared.", "5. Seek help from Sunsynk."]
- F18 - AC over current fault (AC side, hardware) [page 47]
  OLD: ["Check that the backup load power is within the range of the inverter.", "Restart and check if it is normal."]
  NEW: ["AC slide over current fault:", "1. Check if the backup load power is within the range of the inverter.", "2. Restart and check if it is normal."]
- F20 - DC over current fault of the hardware [page 48]
  OLD: ["Check the PV module and battery connections.", "Reset the system."]
  NEW: ["DC over current fault:", "1. Check PV module and battery connections.", "2. Reset the system."]
- F23 - AC leakage current is trans over current (leakage current fault) [page 48]
  OLD: ["Check the PV module and inverter cables.", "You may have a faulty PV panel (earth short).", "Restart the inverter."]
  NEW: ["Leakage current fault:", "1. Check the PV module and inverter cables.", "2. You may have a faulty PV panel (earth short).", "3. Restart inverter."]
- F24 - DC insulation impedance failure (PV isolation resistance too low) [page 48]
  OLD: ["Check that the PV panels and inverter are firmly connected.", "Check that the earth bond cable on the inverter is connected to ground.", "Per the manual, the inverter checks PV+ and PV- impedance to ground before grid connection and blocks connection with F24 if either is below 33 kOhm."]
  NEW: ["PV isolation resistance is too low:", "1. Check if the connection of PV panels and inverter are firmly connected.", "2. Check if the earth bond cable on inverters is connected to the ground."]
- F26 - The bus bar is unbalanced [page 48]
  OLD: ["Wait 5 minutes to see if it returns to normal.", "Fully reset the inverter."]
  NEW: ["1. Please wait 5 minutes to see if it returns to normal.", "2. Fully reset the inverter."]
- F29 - ECAN communicate (parallel communication) [page 48]
  OLD: ["In parallel mode check the parallel communication cable connection and the hybrid communication address settings.", "During parallel system startup inverters report F29; it disappears automatically when all inverters are ON.", "If the fault exists, contact the vendor."]
  NEW: ["1. When in parallel mode, check the parallel communication cable connection and hybrid communication address settings.", "2. During the parallel system startup period, inverters will report F29. When all inverters are in ON status, it will disappear automatically;", "3. If the fault exists, please contact us for help."]
- F30 - Load current exceeding [page 48]
  OLD: ["Try to reduce the load power.", "Seek help from Sunsynk."]
  NEW: ["1. Try tu reduce the load power.", "2. Seek help from Sunsynk."]
- F34 - Over Load Protection [page 48]
  OLD: ["Reduce appliance power on the LOAD side (the system auto-reboots in 2 minutes)."]
  NEW: ["1. Reduce appliance power on LOAD side (system will auto-reboot in 2 minutes)."]
- F35 - No AC grid [page 48]
  OLD: ["Check that the inverter is connected to the AC grid.", "Check that the RCD has not tripped.", "Check that the switch and fuses between the inverter and grid are all switched on."]
  NEW: ["1. Check if the inverter’s connected to the AC grid.", "2. Check if the RSCD had not tripped.", "3. Check if the switch and fuses between the inverter and grid are all switched on."]
- F37 - Battery activation overcurrent [page 48]
  OLD: ["The system will auto-reboot in 2 minutes."]
  NEW: ["1. System will auto-reboot in 2 minutes."]
- F39 - DC-DC over current [page 48]
  OLD: ["Push the power button of the inverter to restart it; the system will auto-reboot in 2 minutes."]
  NEW: ["1. Push the power button of the inverter to restart it, system will auto-reboot in 2 minutes."]
- F40 - DC over current [page 48]
  OLD: ["If the battery SOC shows 0, turn off the unit and restart it."]
  NEW: ["1. If the battery SOC shows 0, turn off the unit and restart it"]
- F41 - Parallel system stop [page 48]
  OLD: ["Check the hybrid inverter working status. If one hybrid inverter is OFF, the other inverters may report F41 in a parallel system.", "If the fault exists, contact the vendor."]
  NEW: ["1. Check the hybrid inverter working status. If there’s 1pcs hybrid inverter is in OFF status, the other hybrid inverters may report F41 fault in parallel system.", "2. If the fault exists, please contact us for help."]
- F42 - AC line low voltage (grid voltage fault) [page 48]
  OLD: ["Check that the voltage is in the range of standard voltage in the specification; it can be adjusted via the grid setup page.", "Check that the grid cables are correctly connected."]
  NEW: ["Grid voltage fault:", "1. Check if the voltage is in the range of standard voltage in specification, this can be adjusted via the grid set up page.", "2. Check if grid cables are correctly connected."]
- F45 - AC line HIGH voltage [page 48]
  OLD: ["The manual lists the conditions: grid exceeds 251 V and the inverter switch is off; or grid exceeds 251 V, the inverter switch is on, but the battery is drained."]
  NEW: ["1. Grid exceeds 251V, and the inverter switch is off", "2. Grid exceeds 251V, and the inverter switch is on, but the battery is drained"]
- F47 - AC over frequency (listed in the manual as a grid voltage fault) [page 49]
  OLD: ["Check that the voltage is in the range of standard voltage in the specification; it can be adjusted via the grid setup page.", "Check that the grid cables are correctly connected."]
  NEW: ["Grid voltage fault:", "1. Check if the voltage is in the range of standard voltage in specification, this can be adjusted via the grid set up page.", "2. Check if grid cables are correctly connected."]
- F48 - AC lower frequency (grid frequency out of range) [page 49]
  OLD: ["Check that the frequency is in the range of the specification.", "You may need to adjust the frequency on the grid setup page."]
  NEW: ["Grid frequency out of range:", "1. Check if the frequency is in the range of specification.", "2. You may need to adjust the frequency on the grid set up page."]
- F55 - DC busbar voltage is high (external battery input voltage is high) [page 49]
  OLD: ["Installer: check whether the inverter's bus voltage is too high. Observe the battery voltage on the LCD (the value restores automatically if normal). If it is abnormal for a long period, check the control board or the voltage acquisition part of the motherboard."]
  NEW: ["User: External Battery Input voltage is high", "1. Installer: check inverter’s bus voltage might be too high. Observe the battery voltage value on the LCD (the value will be restored automatically if it is normal), if it is not normal for a long period, you have to check the control board or the voltage acquisition part of the motherboard."]
- F56 - DC bus bar voltage is too low (battery low voltage) [page 49]
  OLD: ["Check whether the battery voltage is too low.", "If too low, use PV or grid to charge the battery.", "Check the battery BMS.", "Per the manual, especially with lithium batteries ensure the battery's max discharge current or power spec is the same or higher than the inverter's."]
  NEW: ["Battery low voltage:", "1. Check if the battery voltage is too low.", "2. If the battery voltage is too low use the PV or grid to charge the battery.", "3. Check the battery BMS.", "Important: Especially with lithium batteries, ensure that the batteries Max. discharge current or power specification is the same or higher than the inverter specification."]
- F60 - Smoke alarm [page 49]
  OLD: ["When the smoke alarm is lifted, use the App to restart the inverter (see the App user manual)."]
  NEW: ["When the smoke alarm is lifted, use the App to restart the inverter (Refer to the relevant content of the App user manual)."]
- F61 - Bus one shutdown [page 49]
  OLD: ["Reset the inverter.", "Seek help from Sunsynk."]
  NEW: ["1. Reset the inverter.", "2. Seek help from Sunsynk."]
- F62 - DRMs0 stop [page 49]
  OLD: ["Reserved error code (per the manual)."]
  NEW: ["Reserved Error code"]
- F63 - FAN Error [page 49]
  OLD: ["A technician needs to check the internal fan wire or replace the fan.", "Seek help from Sunsynk."]
  NEW: ["1. A technician needs to check the internal fan wire or replace fan.", "2. Seek help from Sunsynk."]
- F64 - Heat sink high-temperature failure [page 49]
  OLD: ["Check whether the working environment temperature is too high.", "Turn off the inverter for 30 minutes and restart."]
  NEW: ["Heat sink temperature is too high:", "1. Check if the working environment temperature is too high.", "2. Turn off the inverter for 30 minutes and restart."]

### Brand 42/64: felicity (Felicity Solar IVEM-II off-grid series) - verbatim rewrite

- Source: official Felicity Solar IVEM Series (8-12 kVA) user manual, Warning Code Table and Fault Code Table, printed pages 41-44. The db's original source URL (felicitysolar.com, manual 358-010386-01) now redirects to the vendor homepage; the current official EN manual was fetched from Felicity Solar's official regional site felicitysolar.com.au (IVEM8~12kW-II User Guide EN download). It is revision 358-010386-06 of the same manual. The PDF is image-only (no text layer), so every cell below was read from high-resolution page renders.
  (https://www.felicitysolar.com.au/download/ivem8048-ii-ivem12048-ii-user-guide-en/)
- Verdict: REWRITE brand (22nd). All 27 records had db-authored step text; rewritten to the manual's verbatim Trouble Shooting text. Cause left EMPTY for all 27 (the tables have no cause column; Amr's rule: empty rather than guess or duplicate).
- Structure: Warning Code Table (p41): Warning Code | Warning Information | Audible Alarm | Trouble Shooting - codes 01-08, 50, 51, 52, 53, 54~65, 80. Fault Code Table (p41 bottom, 42, 43, 44): Fault Code | Fault information | Trouble Shooting - codes 01-29, 31-35, 40-47 (the manual itself skips 30 and 36-39). Faults 40/41/42 share one merged Trouble Shooting cell (render-verified). Numbered items are separate steps with markers kept; unnumbered multi-sentence cells stay one step; the lead-in temperature lines of 31/32 are kept as the first step.
- Names: 7 match the manual exactly; 20 differ (db glosses from the Audible Alarm column, db normalizations like 'Over temperature at convert H circuit' vs the manual's 'Over temperature happen at convert H circuit', dropped/added trailing periods) - all left UNCHANGED per the name-change hold and added to the batched list for Amr. The db code '54-65' is the manual's '54~65' (glyph normalization, also batched).
- Manual quirks kept verbatim (render-verified): 27 'please funish parallel installation', 28 'wires connectiotn' + 'funish', 34 'if the eror happens', 35 glued markers '1.AC'/'2.Restart', 33 and 80 and 05/06/07/08 cells without trailing periods, 46 curly quotes around "PAL" (db already carries curly quotes elsewhere), 04's cell is vertically clipped in the manual itself (shows 'overfrequenc') and is restored to the full word from row 07's identical unclipped sentence. 51 name keeps the manual's 'doesn' t' spacing.
- Manual rows not in the db and NOT added (no-new-records rule): warnings 01 (Fan is locked), 02 (Overload), 03 (Low battery); faults 01-26.
- fault_meta: code-keyed entries for all 27 records; pages 41 (warnings), 43 (faults 27-42), 44 (faults 43-47).
- Verification: image-only PDF read from 2x/3x page renders (full pages + per-region crops + a 6x zoom for the clipped 04 cell); 27 records cross-checked against the renders. Local rebuild + db_verify: 2728/2728, 0 mismatches; felicity 27/27 pages.
- Per-record reasons: all 27 records - step text was not the manual's own wording (db-authored paraphrase, e.g. 'Restart the unit. If the error happens again, return it to a repair center.' vs the manual's 'Restart the unit, if the error happens again, please return to repair center.'). Old texts below.

Old step texts (pre-rewrite):

- 04 - Grid anomaly (grid icon blinking) [page 41]
  OLD: ["Check whether the input is overvoltage or overfrequency."]
  NEW: ["Check whether the input is overvoltage or overfrequency"]
- 05 - Three-phase input missing phase (fault LED flashing) [page 41]
  OLD: ["Check whether the three-phase mains input is normal."]
  NEW: ["Check whether the three-phase mains input is normal"]
- 06 - The three-phase parallel is abnormal (fault LED flashing) [page 41]
  OLD: ["Verify that the three-phase communication is normal."]
  NEW: ["Verify that the three-phase communication is normal"]
- 07 - Generator anomaly (generator icon blinking) [page 41]
  OLD: ["Check whether the input is overvoltage or overfrequency."]
  NEW: ["Check whether the input is overvoltage or overfrequency"]
- 08 - Three-phase parallel generator input phase deficiency (fault LED flashing) [page 41]
  OLD: ["Check whether the three-phase mains input is normal."]
  NEW: ["Check whether the three-phase mains input is normal"]
- 27 - The AC input and output wires are inversely connected [page 43]
  OLD: ["Check that the AC input and output wires are connected correctly.", "If this error happens during parallel installation, check the wire connections. If they are correct, finish the parallel installation first, then restart the inverters. If the problem remains, contact your installer."]
  NEW: ["1. Please check AC input and output wires are connected correctly.", "2. If this error happens during parallel installation, please check wires connection. If they are connected correctly, please funish parallel installation first, and then restart inverters.", "3. If the problem remains, please contact your installer."]
- 28 - Single unit is installed to a parallel system [page 43]
  OLD: ["Check whether a single unit is installed in a parallel system.", "If this error happens during parallel installation, check the wire connections. If they are correct, finish the parallel installation first, then restart the inverters. If the problem remains, contact your installer."]
  NEW: ["1. Please check if single unit is installed to parallel system.", "2. If this error happens during parallel installation, please check wires connectiotn. If they are connected correctly, please funish parallel installation first, and then restart inverters.", "3. If the problem remains, please contact your installer."]
- 29 - DC/DC soft start fail [page 43]
  OLD: ["Restart the unit. If the error happens again, return it to a repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 31 - Over temperature at convert H circuit [page 43]
  OLD: ["The inner temperature is over the limitation. Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
  NEW: ["The temperature of internal convert H component is over the limitation.", "Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
- 32 - Over temperature at LLC TX (internal DC/DC transformer) [page 43]
  OLD: ["The inner temperature is over the limitation. Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
  NEW: ["The temperature of internal DC/DC TX is over the limitation.", "Check whether the air flow of the unit is blocked or whether the ambient temperature is too high."]
- 33 - Over current at LLC circuit [page 43]
  OLD: ["Restart the unit. If the error happens again, return it to a repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center"]
- 34 - DC/DC hardware overflows [page 43]
  OLD: ["Restart the unit. If the error happens again, return it to a repair center."]
  NEW: ["Restart the unit, if the eror happens again, please return to repair center."]
- 35 - Overvoltage occurs in BUS [page 43]
  OLD: ["AC surge or PV surge or internal components failed.", "Restart the unit. If the error happens again, return it to a repair center."]
  NEW: ["1.AC surge or PV surge or internal components failed.", "2.Restart the unit, if the error happens again, please return to repair center."]
- 40 - CAN data loss [page 43]
  OLD: ["Check that the communication cables are connected well and restart the inverter.", "If the problem remains, contact your installer."]
  NEW: ["1. Check if communication cables are connected well and restart the inverter.", "2. If the problem remains, please contact your installer."]
- 41 - Host data loss [page 43]
  OLD: ["Check that the communication cables are connected well and restart the inverter.", "If the problem remains, contact your installer."]
  NEW: ["1. Check if communication cables are connected well and restart the inverter.", "2. If the problem remains, please contact your installer."]
- 42 - Synchronization data loss [page 43]
  OLD: ["Check that the communication cables are connected well and restart the inverter.", "If the problem remains, contact your installer."]
  NEW: ["1. Check if communication cables are connected well and restart the inverter.", "2. If the problem remains, please contact your installer."]
- 43 - Current feedback into the inverter is detected [page 44]
  OLD: ["Restart the inverter.", "Check that the L/N cables are not connected reversely in all inverters.", "For a single-phase parallel system make sure the sharing cables are connected in all inverters. For a three-phase system, sharing cables must be connected between inverters on the same phase and disconnected between different phases.", "If the problem remains, contact your installer."]
  NEW: ["1. Restart the inverter.", "2. Check if L/N cables are not connected reversely in all inverters.", "3. For parallel system in single phase, make sure the sharing cables are connected in all inverters. For supporting three-phase system, make sure the sharing cables are connected in the inverters in the same phase, and disconnected in the inverters in different phases.", "4. If the problem remains, please contact your installer."]
- 44 - The firmware version of each inverter is not the same [page 44]
  OLD: ["Update all inverters to the same firmware version.", "Check the version of each inverter via the LCD setting and make sure the CPU versions are the same; if not, ask your installer for the firmware.", "If the problem remains after updating, contact your installer."]
  NEW: ["1. Update all inverter firmware to the same version.", "2. Check the version of each inverter via LCD setting and make sure the CPU versions are same. If not, please contact your installer to provide the firmware to update.", "3. After updating, if the problem still remains, please contact your installer."]
- 45 - The output current of each inverter is different [page 44]
  OLD: ["Check that the sharing cables are connected well and restart the inverter.", "If the problem remains, contact your installer."]
  NEW: ["1. Check if sharing cables are connected well and restart the inverter.", "2. If the problem remains, please contact your installer."]
- 46 - AC output mode setting is different [page 44]
  OLD: ["Switch off the inverter and check LCD setting program 28.", "In a single-phase parallel system make sure no 3P1, 3P2 or 3P3 is set in program 28. For a three-phase system make sure no PAL is set in program 28.", "If the problem remains, contact your installer."]
  NEW: ["1. Switch off the inverter and check LCD setting program 28.", "2. For parallel system in single phase, make sure no 3P1, 3P2 or 3P3 is set on program 28. For supporting three-phase system, make sure no “PAL” is set on program 28.", "3. If the problem remains, please contact your installer."]
- 47 - Generator current sensor failed [page 44]
  OLD: ["Restart the unit. If the error happens again, return it to a repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 50 - BMS firmware version is not matched [page 41]
  OLD: ["Upgrade the firmware of the BMS."]
  NEW: ["Upgrade the firmware of BMS."]
- 51 - BMS does not allow the inverter to charge the battery [page 41]
  OLD: ["Inverter will stop charging the battery automatically."]
  NEW: ["Inverter will stop charging battery automatically."]
- 52 - BMS does not allow the inverter to discharge the battery [page 41]
  OLD: ["Inverter will stop discharging the battery automatically."]
  NEW: ["Inverter will stop discharging battery automatically."]
- 53 - BMS requires the inverter to charge the battery [page 41]
  OLD: ["Inverter will charge the battery automatically."]
  NEW: ["Inverter will charge battery automatically."]
- 54-65 - BMS detects that something went wrong [page 41]
  OLD: ["If the code stays for a long time, contact your installer."]
  NEW: ["If the code is keeping for long time, please contact with your installer."]
- 80 - The BMS communication is abnormal (beep once every second) [page 41]
  OLD: ["Check whether the BMS communication cable is connected."]
  NEW: ["Check whether the BMS communication cable is connected"]

## 2026-12-03 - Phase 2b brand 43/64: Solis (25-50)K 5G three-phase (solis, 27 records) - rewritten from official wording + pages (Phase 2b)
- Rewrite #23 under the standing approval: all 27 step texts were db-written paraphrases (glosses like "Manual: ...", "Qualified technician only: ..."), not the manual wording.
- Source: Solis Three Phase Inverter (25-50)K 5G manual V1.7, section 9 Troubleshooting Table 9.1 (printed pages 46-47) and section 7.6.2 Arc Fault (printed page 44), official PDF from ginlong.com (the db source URL still serves). Table cells render-verified (merged solution cells read from 2x page renders).
- Source quirks kept verbatim: "Use user define function", "Resistant of AC cable", "switchs", "1.Restart"/"1.Do not"/"2.Please"/"3.Please" (no space after marker), "if it’s allowed by electrical company." Curly apostrophes/quotes kept per db convention.
- Merged solution cells (one manual cell serves several rows): "Use user define function..." -> UN-G-V01/02, OV-G-F01/02, UN-G-F01/02, G-IMP; "Restart inverter./Change power board." -> GRID-INTF01/02, OV-G-I, IGBT-OV-I; 3-step MPPT cell -> DC-INTF, OV-DCA-I (failure description "DC input overcurrent" also merged); "1.Restart inverter or contact installer." -> IGFOL-F, IG-AD; "1. Restart inverter or contact installer." -> INI-FAULT, DSP-B-FAULT, 12Power-FAULT and separately RelayChk-FAIL, DCinj-FAULT; inductor/driver cell -> OV-BUS, UN-BUS01/02.
- Cause: EMPTY for all 27 (Table 9.1 has no cause column; empty rather than guessed, Amr 02:04 rule).
- NOT added (Nov 29 no-new-records rule): manual rows "No power" and "LCD show initializing all the time" (no db records).
- Names left unchanged pending Amr batched answer; batch list additions: OV-DCA-I db "DC input overcurrent (MPPT A)" vs manual merged "DC input overcurrent"; OV-TEM db "Over temperature" vs manual "Over Temperature"; Reve-DC db "One of the DC strings is reversely connected" vs manual "One of the DC string is reversely connected"; ARC-FAULT db "Arc fault (DC circuit)" (manual gives no name; section 7.6.2); Screen OFF record db name "Screen OFF with DC applied (inverter internally damaged)" vs manual alarm "Screen OFF with DC applied" + description "Inverter internally damaged".
- Per record (OLD -> NEW):
- OV-G-V01/02/03/04 - Over grid voltage [page 46]
  OLD: ["Manual: the AC cable resistance may be too high; a bigger grid cable may be needed.", "Adjust the protection limit only if the electrical company allows it."]
  NEW: ["1. Resistant of AC cable is too high. Change bigger size grid cable.", "2. Adjust the protection limit if it’s allowed by electrical company."]
- UN-G-V01/02 - Under grid voltage [page 46]
  OLD: ["Use the user-defined function to adjust the protection limit only if the electrical company allows it."]
  NEW: ["1. Use user define function to adjust the protection limit if it’s allowed by electrical company."]
- OV-G-F01/02 - Over grid frequency [page 46]
  OLD: ["Use the user-defined function to adjust the protection limit only if the electrical company allows it."]
  NEW: ["1. Use user define function to adjust the protection limit if it’s allowed by electrical company."]
- UN-G-F01/02 - Under grid frequency [page 46]
  OLD: ["Use the user-defined function to adjust the protection limit only if the electrical company allows it."]
  NEW: ["1. Use user define function to adjust the protection limit if it’s allowed by electrical company."]
- G-IMP - High grid impedance [page 46]
  OLD: ["Use the user-defined function to adjust the protection limit only if the electrical company allows it."]
  NEW: ["1. Use user define function to adjust the protection limit if it’s allowed by electrical company."]
- NO-GRID - No grid voltage [page 46]
  OLD: ["Check the connections and the grid switch.", "Qualified technician only: check the connections and measure the grid voltage inside the inverter terminal."]
  NEW: ["1. Check connections and grid switch.", "2. Check the grid voltage inside inverter terminal."]
- OV-DC01/02/03/04 - Over DC voltage [page 46]
  OLD: ["Manual: reduce the number of modules in series."]
  NEW: ["1. Reduce the module number in series."]
- OV-BUS - Over DC bus voltage [page 46]
  OLD: ["Qualified technician only: the manual's steps are internal inductor and driver connection checks. Do not open the inverter."]
  NEW: ["1. Check inverter inductor connection.", "2. Check driver connection."]
- UN-BUS01/02 - Under DC bus voltage [page 46]
  OLD: ["Qualified technician only: the manual's steps are internal inductor and driver connection checks. Do not open the inverter."]
  NEW: ["1. Check inverter inductor connection.", "2. Check driver connection."]
- GRID-INTF01/02 - Grid interference [page 46]
  OLD: ["Restart the inverter using its normal start and stop procedure.", "If it persists, qualified technician only: internal power board work."]
  NEW: ["1. Restart inverter.", "2. Change power board."]
- OV-G-I - Over grid current [page 46]
  OLD: ["Restart the inverter using its normal procedure.", "If it persists, qualified technician only: internal power board work."]
  NEW: ["1. Restart inverter.", "2. Change power board."]
- IGBT-OV-I - Over IGBT current [page 46]
  OLD: ["Restart the inverter using its normal procedure.", "If it persists, qualified technician only: internal power board work."]
  NEW: ["1. Restart inverter.", "2. Change power board."]
- DC-INTF - DC input overcurrent [page 46]
  OLD: ["Restart the inverter using its normal procedure.", "Qualified technician only: the manual says to identify and remove the string on the faulty MPPT, and change the power board. Do not attempt this yourself."]
  NEW: ["1. Restart inverter.", "2. Identify and remove the string to the fault MPPT.", "3. Change power board."]
- OV-DCA-I - DC input overcurrent (MPPT A) [page 46]
  OLD: ["Restart the inverter using its normal procedure.", "Qualified technician only: the manual says to identify and remove the string on the faulty MPPT, and change the power board. Do not attempt this yourself."]
  NEW: ["1. Restart inverter.", "2. Identify and remove the string to the fault MPPT.", "3. Change power board."]
- IGFOL-F - Grid current tracking fail [page 46]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1.Restart inverter or contact installer."]
- IG-AD - Grid current sampling fail [page 46]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1.Restart inverter or contact installer."]
- OV-TEM - Over temperature [page 46]
  OLD: ["Check that the inverter surroundings have good ventilation.", "Check whether direct sunshine hits the inverter in hot weather."]
  NEW: ["1. Check inverter surrounding ventilation.", "2. Check if there’s sunshine direct on inverter in hot weather."]
- INI-FAULT - Initialization system fault [page 46]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1. Restart inverter or contact installer."]
- DSP-B-FAULT - Comm. failure between main and slave DSP [page 46]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1. Restart inverter or contact installer."]
- 12Power-FAULT - 12V power supply fault [page 46]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1. Restart inverter or contact installer."]
- PV ISO-PRO 01/02 - PV isolation protection [page 46]
  OLD: ["Qualified technician only: the manual says to remove all DC inputs, reconnect and restart one string at a time, and check the isolation of the string that caused the fault. This involves live DC cables: do not do it yourself."]
  NEW: ["1. Remove all DC input, reconnect and restart inverter one by one.", "2. Identify which string cause the fault and check the isolation of the string."]
- ILeak-PRO 01/02/03/04 - Leakage current protection [page 47]
  OLD: ["Qualified technician only: the manual's steps are checks of the AC and DC connections and the inverter's internal cabling. Do not open the inverter."]
  NEW: ["1. Check AC and DC connection.", "2. Check inverter inside cable connection."]
- RelayChk-FAIL - Relay check fail [page 47]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1. Restart inverter or contact installer."]
- DCinj-FAULT - High DC injection current [page 47]
  OLD: ["Restart the inverter or contact the installer."]
  NEW: ["1. Restart inverter or contact installer."]
- Reve-DC - One of the DC strings is reversely connected [page 47]
  OLD: ["Manual: the polarity issue can only be fixed at night when string current is below 0.5 A, with the two DC switches turned off.", "Qualified technician only: this is live DC work. Do not do it yourself."]
  NEW: ["1. Please check the inverters’ PV string polarity, if there are strings reversely connected wait for the night when the solar irradiance is low and the PV string current down below 0.5A. Turn off the two DC switchs and fix the polarity issue."]
- ARC-FAULT - Arc fault (DC circuit) [page 44]
  OLD: ["The inverter detected a DC arc and shut down.", "Qualified technician only: the installer must inspect the DC circuit and make sure all cables are fastened correctly. An arc fault is a fire risk: do not inspect the DC cables yourself.", "After the installer fixes or confirms the DC circuit, the manual says to press ESC for 3 seconds so the inverter restarts."]
  NEW: ["Installer needs to thoroughly inspect the DC circuit to ensure all the cables are correctly fastened.", "Once the DC circuit issue has been fixed or it is confirmed to be OK, press “ESC” for 3s and wait for the inverter to restart."]
- (no code) - Screen OFF with DC applied (inverter internally damaged) [page 47]
  OLD: ["Manual: do NOT turn off the DC switches while the screen is off with DC applied, it can damage the inverter.", "Qualified technician only: wait until the sun is low, confirm the string current is below 0.5 A with a clip-on ammeter, then turn the DC switches off. Do not do this yourself.", "Damage from wrong operations is not covered by the warranty (per the manual)."]
  NEW: ["1.Do not turn off the DC switches as it will damage the inverter.", "2.Please wait for the solar irradiance reduces and confirm the string current is less than 0.5A with a clip-on ammeter and then turn off the DC switches.", "3.Please note that any damages due to wrong operations are not covered in the device warranty."]

## 2026-12-03 - Phase 2b brand 44/64: SMA Sunny Tripower TL-30 (sma, 26 records) - rewritten from official wording + causes (Phase 2b)
- Rewrite #24 under the standing approval: 12 of 26 records had db-written paraphrases or db-added glosses ("Qualified technician only: ...", "(manual: ...)", "Note: ..."); 14 already matched the manual verbatim and are unchanged in wording.
- Source: official SMA online manual, Sunny Tripower TL-30, Troubleshooting > Event Messages (manuals.sma.de/STPTL-30/en-US/391460235.html, the db source URL, still serves). HTML source: no page numbers exist, so no page citations were invented; page coverage unchanged.
- Cause: filled for all 26 records from the manual's own "Message, cause and corrective measures" column cause text (verbatim). Causes 528 -> 554. 6512 has no corrective measures in the manual: steps replaced with the approved no-remedy line (parent 8:55), its description kept as the cause.
- Glyph note: the manual's 6512 text uses U+2212 ("−25°C"); normalized to ASCII "-" per db convention (no U+2212 anywhere in the data files; °C kept).
- Source quirks kept verbatim: "Country country set" (1302 parameter name as printed), "Contact the service." casing, message texts with ">".
- NOT added (Nov 29 no-new-records rule): manual events with no db record: 6606, 7101, 7102, 7105, 7106, 7110, 7201-7202, 7303, 7305, 7311, 7316, 7326, 7701-7703, 9002, 9003, 9005; manual lists 3301/3302/3303 as separate rows (db keeps its one merged record 3301-3303).
- Names left unchanged pending Amr batched answer; batch list additions: 101-103/202-203/301/401-404/501/601 db glosses vs manual message "Grid fault"; 1302 db drops manual suffix "> Check grid and fuses"; 3301-3303 vs "Unstable operation > Generator output too low" (+3302 "> Abort self-test", 3303 "> Data storage blocked"); 3601 "High discharge current" vs "High discharge curr."; 3701 "Residual current too high" vs "Resid.curr.too.high"; 3901-3902 db drops "> Start cond. not met"; 6501-6511 db adds "(excess temperature)"; 7001-7002 comma vs none; 8001 db adds "(excessive temperature)".
- Per record (OLD -> NEW); unchanged-wording records marked SAME:
- 101-103 - Grid fault (voltage or impedance too high): SAME (already verbatim)
- 202-203 - Grid fault (grid disconnected, AC cable damaged, or voltage too low): SAME (already verbatim)
- 301 - Grid fault (10-minute average voltage out of range): SAME (already verbatim)
- 401-404 - Grid fault (no longer in grid-parallel operation): SAME (already verbatim)
- 501 - Grid fault (power frequency out of range)
  OLD: ["If possible, check the power frequency and observe how often fluctuations occur.", "If fluctuations occur frequently and this message is displayed often, contact the grid operator. The grid operator must approve changes to the operating parameters of the inverter.", "If the grid operator gives approval, discuss any changes to the operating parameters with the Service."]
  NEW: ["If possible, check the power frequency and observe how often fluctuations occur.", "If fluctuations occur frequently and this message is displayed often, contact the grid operator. The grid operator must approve changes to the operating parameters of the inverter.", "If the grid operator gives his approval, discuss any changes to the operating parameters with the Service."]
- 601 - Grid fault (high DC share in grid current): SAME (already verbatim)
- 701 - Frq. not permitted > Check parameter
  OLD: ["If possible, check the power frequency and observe how often fluctuations occur.", "If fluctuations occur frequently and this message is displayed often, contact the grid operator. The grid operator must approve changes to the operating parameters of the inverter.", "If the grid operator gives approval, discuss any changes to the operating parameters with the Service."]
  NEW: ["If possible, check the power frequency and observe how often fluctuations occur.", "If fluctuations occur frequently and this message is displayed often, contact the grid operator. The grid operator must approve changes to the operating parameters of the inverter.", "If the grid operator gives his approval, discuss any changes to the operating parameters with the Service."]
- 1302 - Waiting for grid voltage > Installation failure grid connection
  OLD: ["Ensure that the AC connection is correct.", "Ensure that the country data set has been configured correctly. Select the parameter Country data set or CntrySet and check its value."]
  NEW: ["Ensure that the AC connection is correct.", "Ensure that the country data set has been configured correctly. Select the parameter Country country set or CntrySet and check its value."]
- 1501 - Reconnection fault grid
  OLD: ["Ensure the country data set (CntrySet) matches local requirements."]
  NEW: ["Ensure that the country data set has been configured correctly. Select the parameter Country data set or CntrySet and check its value."]
- 3301-3303 - Unstable operation (DC power too low)
  OLD: ["If irradiation is too low, wait for it to increase.", "If frequent, ensure the PV array is correctly rated and wired."]
  NEW: ["If irradiation is too low, wait for it to increase.", "If this message is displayed frequently, ensure that the PV array has been correctly rated and wired."]
- 3401-3402 - DC overvoltage > Disconnect generator
  OLD: ["Immediately disconnect the inverter from all voltage sources (manual: this overvoltage can destroy the inverter).", "Check whether the DC voltage is below the maximum input voltage of the inverter. If it is, reconnect the DC connectors to the inverter.", "If the DC voltage is above the maximum input voltage, ensure that the PV array has been correctly rated or contact the installer of the PV array.", "If this message is repeated frequently, contact the Service.", "Qualified technician only: disconnecting the inverter from all voltage sources and opening the DC connectors is not for self-service."]
  NEW: ["Immediately disconnect the inverter from all voltage sources.", "Check whether the DC voltage is below the maximum input voltage of the inverter.", "If the DC voltage is below the maximum input voltage of the inverter, reconnect the DC connectors to the inverter.", "If the DC voltage is above the maximum input voltage of the inverter, ensure that the PV array has been correctly rated or contact the installer of the PV array.", "If this message is repeated frequently, contact the Service."]
- 3501 - Insulation resistance > Check generator: SAME (already verbatim)
- 3601 - High discharge current > Check generator
  OLD: ["Check the PV system for ground faults.", "Note: after 5 events in a day the inverter stops feeding in."]
  NEW: ["Check the PV system for ground faults."]
- 3701 - Residual current too high > Check generator: SAME (already verbatim)
- 3801-3802 - DC overcurrent > Check generator
  OLD: ["If frequent, ensure the PV array is correctly rated and wired."]
  NEW: ["If this message is displayed frequently, ensure that the PV array has been correctly rated and wired."]
- 3901-3902 - Waiting for DC start conditions
  OLD: ["If irradiation is too low, wait.", "If frequent in the morning, raise the start voltage limit (A.VStr, B.VStr).", "If frequent at medium irradiation, check the PV array rating."]
  NEW: ["If irradiation is too low, wait for it to increase.", "If this message is displayed frequently in the morning, increase the voltage limit for starting grid feed-in. Change the parameter minimum voltage input or A.VStr, B.VStr.", "If this message is displayed frequently with medium irradiation, ensure that the PV array is correctly rated."]
- 6001-6438 - Self diagnosis > Interference device
  OLD: ["The cause must be determined by SMA Service. Contact the service."]
  NEW: ["Contact the service."]
- 6501-6511 - Self diagnosis > Interference device (excess temperature)
  OLD: ["Clean the fans.", "Ensure that the inverter has sufficient ventilation.", "Qualified technician only: cleaning the fans means opening or switching off the inverter, which is not for self-service."]
  NEW: ["Clean the fans.", "Ensure that the inverter has sufficient ventilation."]
- 6512 - Minimum operating temperature not reached
  OLD: ["The inverter resumes feed-in once the temperature is at least -25 C."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- 6603-6604 - Self-diagnosis > Overload: SAME (already verbatim)
- 6701-6702 - Communication disturbed: SAME (already verbatim)
- 6801-6802 - Self-diagnosis > Input A defective: SAME (already verbatim)
- 6901-6902 - Self-diagnosis > Input B defective: SAME (already verbatim)
- 7001-7002 - Sensor fault, fan permanently on: SAME (already verbatim)
- 8001 - Derating occurred (excessive temperature): SAME (already verbatim)
- 8101-8104 - Communication disturbed: SAME (already verbatim)

## 2026-12-03 - Phase 2b brand 45/64: Deye SUN-5/6/8/10/12K-SG04LP3-EU (deye, 25 records) - rewritten from official wording + pages (Phase 2b)
- Rewrite #25 under the standing approval: all 25 step texts were db-written paraphrases (reworded endings like "contact the manufacturer", db glosses "Qualified technician only: ...").
- Source: Deye SUN-5/6/8/10/12K-SG04LP3-EU hybrid inverter manual (2024-08-13), Chart 7-1 Fault information, printed pages 45-47, official PDF from the db source URL (hqcdn.hqsmartcloud.com, still serves). Every Solutions cell render-verified at 2.2x (renders deye_p47/48/49).
- Source quirks kept verbatim (all visible in the print): glued words "isunbalanced", "ofthe", "commonload", "inspecification", "chargethebattery", "temperaturefailure", "mode,it", "F29.But"; F07 "can’t" (curly), F18 "cannot" vs "can not" elsewhere; mixed step markers "1，" (U+FF0C, already present in db), "1.", "1,", "3 .When"; curly quotes "No battery", "BMS_Err-Stop"; "2~3 times" tilde; lead-in unnumbered lines ("AC side over current fault", "Leakage current fault", etc.) kept as own steps per convention.
- Cause: EMPTY for all 25 (Chart 7-1 has no cause column; empty rather than guessed, Amr 02:04 rule).
- Names left unchanged pending Amr batched answer; batch list additions: F13 db "Working mode change" vs "working mode change"; F46 db "Backup battery fault" vs "backup battery fault"; F20 db "...of the hardware" vs manual "ofthe hardware"; F26 db "is unbalanced" vs "isunbalanced"; F64 db "temperature failure" vs "temperaturefailure".
- NOT added (Nov 29 no-new-records rule): none missing for this table; the db covers all 25 Chart 7-1 rows for this manual.
- Per record (OLD -> NEW):
- F01 - DC input polarity reverse fault [page 45]
  OLD: ["Check the PV input polarity.", "Ask the manufacturer for help if it does not return to normal."]
  NEW: ["1，Check the PV input polarity", "2，Seek help from us, if can not go back to normal state."]
- F07 - DC_START_Failure [page 45]
  OLD: ["The BUS voltage cannot be built from PV or battery.", "Restart the inverter. If the fault still exists, contact the manufacturer."]
  NEW: ["1，The BUS voltage can’t be built from PV or battery.", "2，Restart the inverter, If the fault still exists, please contact us for help"]
- F13 - Working mode change [page 45]
  OLD: ["It is reported when the grid type or frequency changed, when the battery mode was changed to No battery, or on some old firmware when the work mode changed.", "Generally it disappears automatically.", "If it stays, qualified technician only: the manual says to turn off the DC and AC switches, wait one minute and turn them on again. Otherwise ask the manufacturer for help."]
  NEW: ["1. When the grid type and frequency changed it will report F13;", "2. When the battery mode was changed to “No battery” mode,it will report F13;", "3. For some old FW version, it will report F13 when the system work mode changed;", "4, Generally, it will disappear automatically when shows F13;", "5. If still same, and turn off the DC switch and AC switch and wait for one minute and then turn on the DC/AC switch;", "6. Seek help from us, if can not go back to normal state."]
- F15 - AC over current fault of software [page 45]
  OLD: ["AC side over-current.", "Check whether the backup load power and the common load power are within the range.", "Restart and check. If it does not return to normal, ask the manufacturer for help."]
  NEW: ["AC side over current fault", "1. Please check whether the backup load power and common load power are within the range;", "2. Restart and check whether it is in normal;", "3. Seek help from us, if can not go back to normal state."]
- F16 - AC leakage current fault [page 45]
  OLD: ["Leakage current fault.", "Qualified technician only: check the PV side cable ground connection.", "Restart the system 2 to 3 times. If it still exists, contact the manufacturer."]
  NEW: ["Leakage current fault", "1, Check the PV side cable ground connection", "2, Restart the system 2-3 times", "3, if the fault still existing, please contact us for help."]
- F18 - AC over current fault of hardware [page 45]
  OLD: ["AC side over-current.", "Check whether the backup load power and the common load power are within the range.", "Restart and check. If it does not return to normal, ask the manufacturer for help."]
  NEW: ["AC side over current fault", "1. Please check whether the backup load power and commonload power are within the range;", "2. Restart and check whether it is in normal;", "3. Seek help from us, if cannot go back to normal state."]
- F20 - DC over current fault of the hardware [page 45]
  OLD: ["DC side over-current.", "Qualified technician only: check PV module and battery connections.", "In off-grid mode, starting with a big power load may report F20. Reduce the connected load.", "Qualified technician only: the manual says to turn off the DC switch and AC switch, wait one minute and turn them on again.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["DC side over current fault", "1. Check PV module connect and battery connect;", "2. When in the off-grid mode, the inverter startup with big power load, it may report F20. Please reduce the load power connected;", "3. Turn off the DC switch and AC switch and then wait one minute, then turn on the DC/AC switch again;", "4. Seek help from us, if can not go back to normal state."]
- F21 - Tz_HV_Overcurr_fault [page 46]
  OLD: ["BUS over current.", "Check the PV input current and the battery current setting.", "Restart the system 2 to 3 times. If it still exists, contact the manufacturer."]
  NEW: ["BUS over current.", "1, Check the PV input current and battery current setting", "2. Restart the system 2~3 times.", "3. If the fault still exists, please contact us for help."]
- F22 - Tz_EmergStop_Fault [page 46]
  OLD: ["Remote shutdown: the inverter is being remotely controlled."]
  NEW: ["Remotely shutdown", "1, it tells the inverter is remotely controlled."]
- F23 - Tz_GFCI_OC_ current is transient over current [page 46]
  OLD: ["Leakage current fault.", "Qualified technician only: check the PV side cable ground connection.", "Restart the system 2 to 3 times. If it still exists, contact the manufacturer."]
  NEW: ["Leakage current fault", "1. Check PV side cable ground connection.", "2. Restart the system 2~3 times.", "3. If the fault still exists, please contact us for help."]
- F24 - DC insulation failure [page 46]
  OLD: ["PV isolation resistance is too low.", "Qualified technician only: check that the PV panels and inverter are connected firmly and correctly, and that the inverter PE cable is connected to ground.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["PV isolation resistance is too low", "1. Check the connection of PV panels and inverter is firmly and correctly;", "2. Check whether the PE cable of inverter is connected to ground;", "3. Seek help from us, if can not go back to normal state."]
- F26 - The DC busbar is unbalanced [page 46]
  OLD: ["Wait a while and check whether it is normal.", "It is reported when the load power of the 3 phases is very different, or when there is DC leakage current.", "Restart the system 2 to 3 times. If it does not return to normal, ask the manufacturer for help."]
  NEW: ["1. Please wait for a while and check whether it is normal;", "2. When the load power of 3 phases is big different, it will report the F26.", "3 .When there’s DC leakage current, it will report F26", "4. Restart the system 2~3 times.", "5. Seek help from us, if can not go back to normal state."]
- F29 - Parallel CAN Bus fault [page 46]
  OLD: ["In parallel mode, qualified technician only: check the parallel communication cable and the inverter communication address setting.", "During parallel system startup the inverters report F29. It disappears automatically when all inverters are ON.", "If it still exists, contact the manufacturer."]
  NEW: ["1. When in parallel mode, check the parallel communication cable connection and hybrid inverter communication address setting;", "2. During the parallel system startup period, inverters will report F29.But when all inverters are in ON status, it will disappear automatically;", "3. If the fault still exists, please contact us for help."]
- F34 - AC Overcurrent fault [page 46]
  OLD: ["Check that the connected backup load is within the allowed power range.", "If it still exists, contact the manufacturer."]
  NEW: ["1, Check the backup load connected, make sure it is in allowed power range", "2, If the fault still exists, please contact us for help"]
- F41 - Parallel system stop [page 46]
  OLD: ["Check the hybrid inverter work status. If one hybrid inverter shuts down, all hybrid inverters report F41.", "If it still exists, contact the manufacturer."]
  NEW: ["1, Check the hybrid inverter work status. If there’s 1pcs hybrid inverter shutdown, all hybrid inverters will report F41 fault.", "2, If the fault still exists, please contact us for help"]
- F42 - AC line low voltage [page 46]
  OLD: ["Grid voltage fault.", "Check that the AC voltage is within the standard voltage specification.", "Qualified technician only: check that the grid AC cables are firmly and correctly connected.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["Grid voltage fault", "1. Check the AC voltage is in the range of standard voltage inspecification;", "2. Check whether grid AC cables are firmly and correctly connected;", "3. Seek help from us, if can not go back to normal state."]
- F46 - Backup battery fault [page 47]
  OLD: ["Check each battery status, such as voltage, SOC and parameters, and make sure all the parameters are the same.", "If it still exists, contact the manufacturer."]
  NEW: ["1，Please check each battery status, such as voltage/ SOC and parameters etc., and make sure all the parameters are same.", "2，If the fault still exists, please contact us for help"]
- F47 - AC over frequency [page 47]
  OLD: ["Grid frequency out of range.", "Check whether the frequency is in the range of the specification.", "Qualified technician only: check that the AC cables are firmly and correctly connected.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["Grid frequency out of range", "1. Check the frequency is in the range of specification or not;", "2. Check whether AC cables are firmly and correctly connected;", "3. Seek help from us, if can not go back to normal state."]
- F48 - AC lower frequency [page 47]
  OLD: ["Grid frequency out of range.", "Check whether the frequency is in the range of the specification.", "Qualified technician only: check that the AC cables are firmly and correctly connected.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["Grid frequency out of range", "1. Check the frequency is in the range of specification or not;", "2. Check whether AC cables are firmly and correctly connected;", "3. Seek help from us, if can not go back to normal state."]
- F55 - DC busbar voltage is too high [page 47]
  OLD: ["BUS voltage is too high.", "Check whether the battery voltage is too high and whether the PV input voltage is within the allowed range.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["BUS voltage is too high", "1. Check whether battery voltage is too high;", "2. check the PV input voltage, make sure it is within the allowed range;", "3. Seek help from us, if can not go back to normal state."]
- F56 - DC busbar voltage is too low [page 47]
  OLD: ["Battery voltage low.", "Check whether the battery voltage is too low. If so, the manual says to charge the battery using PV or grid.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["Battery voltage low", "1. Check whether battery voltage is too low;", "2. If the battery voltage is too low, using PV or grid to charge thebattery;", "3. Seek help from us, if can not go back to normal state."]
- F58 - BMS communication fault [page 47]
  OLD: ["The communication between the hybrid inverter and the battery BMS is disconnected while BMS_Err-Stop is active.", "The manual says you can disable the BMS_Err-Stop item on the LCD if you do not want this to happen.", "Added safety note (not from the manual): this is a settings change, confirm with your installer.", "If it still exists, contact the manufacturer."]
  NEW: ["1, it tells the communication between hybrid inverter and battery BMS disconnected when “BMS_Err-Stop” is active”", "2, if don’t want to see this happen, you can disable “BMS_Err-Stop” item on the LCD.", "3, If the fault still exists, please contact us for help"]
- F62 - DRMs0_stop [page 47]
  OLD: ["The DRM function is for the Australian market only.", "Check whether the DRM function is active.", "If it does not return to normal after a restart, ask the manufacturer for help."]
  NEW: ["1, the DRM function is for Australia market only.", "2, Check the DRM function is active or not", "3, Seek help from us, if can not go back to normal state after restart the system"]
- F63 - ARC fault [page 47]
  OLD: ["Arc fault on the DC side.", "Qualified technician only: check PV module cable connections and clear the fault.", "Added safety note (not from the manual): an arc fault is a fire risk, do not inspect the DC cables yourself.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["1. Check PV module cable connection and clear the fault;", "2. Seek help from us, if can not go back to normal state"]
- F64 - Heat sink high temperature failure [page 47]
  OLD: ["Heat sink temperature is too high.", "Check whether the work environment temperature is too high.", "The manual says to turn the inverter off for 10 minutes and restart it.", "If it does not return to normal, ask the manufacturer for help."]
  NEW: ["Heat sink temperature is too high", "1. Check whether the work environment temperature is too high;", "2. Turn off the inverter for 10mins and restart;", "3. Seek help from us, if can not go back to normal state."]

## 2026-12-03 - Phase 2b brand 46/64: Growatt SPF 3500-5000 ES (growattspf, 25 records) - rewritten from official wording + pages + causes (Phase 2b)
- Rewrite #26 under the standing approval: 22 of 25 step texts were paraphrased ("Restart the unit. If the error happens again, return it to the repair center." vs the manual's "Restart the unit, if the error happens again, please return to repair center."), and 3 records carried invented remedies the manual does not give (52, 55, 81 were given 80's or generic restart steps; 61 and 62 were given "Contact the repair center." although the manual lists only their names).
- Source: Growatt SPF 3500-5000 ES User Manual (EN, 202109), official PDF from the db source URL (us.growatt.com, still serves). Trouble Shooting table printed pages 39-40 (pdf 41-42) for codes 01-09, 15-17, 20, 51-60, 80-81; Fault Reference Code list printed page 33 (pdf 35) for codes 61 and 62. Both table pages render-verified at 2.6x (renders gw_p41/gw_p42).
- Merged cells handled as the print shows: 51, 52 and 55 share one "What to do" cell ("Restart the unit, if the error happens again, please return to repair center."); 80 and 81 share one 3-item cell. 61 and 62 have no row in the troubleshooting table: they got the approved no-remedy line (parent 8:55) and no cause.
- Cause: filled for 23 records from the table's own Explanation column, verbatim (causes 554 -> 577). 61/62 have no explanation text, so cause stays empty rather than guessed.
- Source quirks kept verbatim: "1.Check whether all fans are working properly." (no space after the marker), "100℃" (the manual's own single-character degree-Celsius sign, kept as printed), "lithum" (manual typo), "sigle or paralle" (manual typo), "are meet requirements", "Program 8 settings ... inverters" without a closing period, "contact repair center" without a period, "Li battery can't communicate" with a straight apostrophe.
- Names left unchanged pending Amr batched answer; batch list additions: db names append parenthetical glosses the manual does not print (e.g. "Fault code 02: Over temperature (internal temperature of component is over 100°C)", "Fault code 55: Over DC voltage in AC output (the troubleshooting table calls it: output voltage is unbalanced)", "Fault code 61: PV voltage is too high (listed in the fault reference table; the manual gives no separate corrective action)").
- NOT added (Nov 29 no-new-records rule): the manual's troubleshooting table also has rows with no code (battery voltage too low at startup, no response after power on, mains exist but battery mode, relay switching repeatedly) - none added.
- Per record (OLD -> NEW):
- 01 - Fault code 01: Fan is locked (fan fault) [page 39]
  OLD: ["Check whether all fans are working properly.", "Replace the fan."]
  NEW: ["1.Check whether all fans are working properly.", "2.Replace the fan."]
- 02 - Fault code 02: Over temperature (internal temperature of component is over 100°C) [page 39]
  OLD: ["Check whether the air flow of the unit is blocked or whether the ambient temperature is too high.", "Check whether the thermistor plug is loose."]
  NEW: ["1. Check whether the air flow of the unit is blocked or whether the ambient temperature is too high.", "2. Check whether the thermistor plug is loose."]
- 03 - Fault code 03: Battery voltage is too high (battery is over-charged) [page 39]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center.", "Check if spec and quantity of batteries meet the requirements."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center.", "Check if spec and quantity of batteries are meet requirements."]
- 04 - Warning code 04: Battery voltage is too low (battery voltage/SOC is too low) [page 39]
  OLD: ["Measure battery voltage in DC input.", "Check battery SOC in the LCD when using a Li battery.", "Recharge the battery."]
  NEW: ["1. Measure battery voltage in DC input.", "2. Check battery SOC in LCD when use Li battery", "3. Recharge the battery."]
- 05 - Fault code 05: Output short circuited [page 39]
  OLD: ["Check if wiring is connected well and remove the abnormal load."]
  NEW: ["Check if wiring is connected well and remove abnormal load."]
- 06 - Fault code 06: Output voltage is too high (inverter voltage higher than 280 Vac or lower than 80 Vac, listed with 06/58) [page 39]
  OLD: ["Reduce the connected load.", "Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["1. Reduce the connected load.", "Restart the unit, if the error happens again, please return to repair center."]
- 07 - Fault code 07: Overload time out (inverter overload 110% and time is up) [page 39]
  OLD: ["Reduce the connected load by switching off some equipment."]
  NEW: ["Reduce the connected load by switching off some equipment."]
- 08 - Fault code 08: Bus voltage is too high [page 40]
  OLD: ["If you connect to a lithium battery without communication, check whether the voltage points of program 19 and 21 are too high for the lithium battery.", "Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["1. If you connect to a lithum battery without communication, check whether the voltage points of the program 19 and 21 are too high for the lithum battery.", "Restart the unit, if the error happens again, please return to repair center."]
- 09 - Fault code 09: Bus soft start failed (internal components failed, listed with 09/53/57) [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 51 - Fault code 51: Over current or surge [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 52 - Fault code 52: Bus voltage is too low [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 53 - Fault code 53: Inverter soft start failed (internal components failed, listed with 09/53/57) [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 55 - Fault code 55: Over DC voltage in AC output (the troubleshooting table calls it: output voltage is unbalanced) [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 56 - Fault code 56: Battery connection is open (battery is not connected well or fuse is burnt) [page 40]
  OLD: ["If you connect to a lithium battery without communication, check whether the voltage points of program 19 and 21 are too high for the lithium battery.", "If the battery is connected well, restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["1. If you connect to a lithum battery without communication, check whether the voltage points of the program 19 and 21 are too high for the lithum battery.", "2. If the battery is connected well, restart the unit. If the error happens again, please return to repair center."]
- 57 - Fault code 57: Current sensor failed (listed with 09/53/57) [page 40]
  OLD: ["Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["Restart the unit, if the error happens again, please return to repair center."]
- 58 - Fault code 58: Output voltage is too low (listed with 06/58) [page 40]
  OLD: ["Reduce the connected load.", "Restart the unit. If the error happens again, return it to the repair center."]
  NEW: ["1. Reduce the connected load.", "Restart the unit, if the error happens again, please return to repair center."]
- 60 - Fault code 60: Negative power fault [page 40]
  OLD: ["Check whether the AC output is connected to the grid input.", "Check whether the Program 8 settings are the same for all parallel inverters.", "Check whether the current sharing cables are connected well in the same parallel phases.", "Check whether all neutral wires of all parallel units are connected together.", "If the problem still exists, contact the repair center."]
  NEW: ["1. Check whether the AC output connected to the grid input.", "2. Check whether Program 8 settings are the same for all parallel inverters", "3. Check whether the current sharing cables are connected well in the same parallel phases.", "4. Check whether all neutral wires of all parallel units are connected together.", "5. If problem still exists, contact repair center."]
- 61 - Fault code 61: PV voltage is too high (listed in the fault reference table; the manual gives no separate corrective action) [page 33]
  OLD: ["No separate action is listed for this code in the manual. Contact the repair center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- 62 - Fault code 62: Internal communication error (listed in the fault reference table; the manual gives no separate corrective action) [page 33]
  OLD: ["No separate action is listed for this code in the manual. Contact the repair center."]
  NEW: ["The manual gives no further procedure for this code. If it keeps coming back, contact the manufacturer or a qualified installer."]
- 80 - Fault code 80: CAN fault [page 40]
  OLD: ["Check whether the parallel communication cables are connected well.", "Check whether the Program 23 settings are right for the parallel system.", "If the problem still exists, contact the repair center."]
  NEW: ["1. Check whether the parallel communication cables are connected well.", "2. Check whether Program 23 settings are right for the parallel system.", "3. If problem still exists, contact repair center"]
- 81 - Fault code 81: Host loss [page 40]
  OLD: ["Check whether the parallel communication cables are connected well.", "Check whether the Program 23 settings are right for the parallel system.", "If the problem still exists, contact the repair center."]
  NEW: ["1. Check whether the parallel communication cables are connected well.", "2. Check whether Program 23 settings are right for the parallel system.", "3. If problem still exists, contact repair center"]
- 15 - Warning code 15: The input status is different in parallel system [page 40]
  OLD: ["Check if AC input wires of all inverters are connected well."]
  NEW: ["Check if AC input wires of all inverters are connected well."]
- 16 - Warning code 16: Input phase is not correct [page 40]
  OLD: ["Change the input phase S and T wiring."]
  NEW: ["Change the input phase S and T wiring."]
- 17 - Warning code 17: The output phase is not correct in parallel [page 40]
  OLD: ["Make sure the parallel settings are the same (single or parallel; 3P1, 3P2, 3P3).", "Make sure all phase inverters are powered on."]
  NEW: ["1.Make sure the parallel setting are the same system(sigle or paralle; 3P1,3P2,3P3).", "2.Make sure all phases inverters are power on."]
- 20 - Warning code 20: Li battery cannot communicate to the inverter [page 40]
  OLD: ["Check whether the communication line connection between inverter and battery is correct.", "Check whether the BMS protocol type setting is correct."]
  NEW: ["1. Check whether communication line is correct connection between inverter and battery.", "2. Check whether BMS protocol type is correct setting."]

## 2026-12-03 - Phase 2b brand 47/64: Tigo EI Inverter (US) (tigo, 25 records) - rewritten from official article + causes (Phase 2b)
- Rewrite #27 under the standing approval: all 25 step texts were paraphrased ("If it still exists, contact Tigo Support." vs the article's "If the warning still exists, contact Tigo Support."), and several had db-invented merges ("Restart the inverter and repeat the auto test.", "Check the voltage between neutral and PE.", "Check whether the DC breaker is wet.").
- Source: official Tigo Help Center article "EI Inverter (US) - Fault and Warning Codes" (the db source URL; the page is behind a Cloudflare check, read in the cloud browser). Three tables: Inverter Warning Codes, Inverter Fault Codes, System Fault Codes. Cell text taken from the rendered tables, exact.
- HTML article: no page numbers exist, so no page citations were invented; page coverage unchanged at 2046.
- Cause: filled for 10 records from the article's own Description column (201, 202, 302, 303, 304, 407, 409 and the three no-code records PV Isolation Low / AC V Out range / BMS COM Fault). Causes 577 -> 587. Codes 203/300/500 in that column belong to records the db stores with an empty code; the code values were NOT changed (name/code changes need Amr) - see the batch list.
- Merged records keep one step per sub-code, as the db already did for 405 and 607, with the table's own words after a "Warning:"/"Fault:" prefix: 404 (warning EEPROM abnormal vs fault Bus sample fault, whose endings differ: "warning still exists" vs "problem still exists"), 405, 607 (the warning text keeps the article's own "RS-495" typo).
- Source quirks kept verbatim: 407's duplicate "4." marker (two items numbered 4, as printed), "1. Restart the inverter" without a period (201), "2. Check if inverter ground properly" (203 system), "Contact Tigo Service" capitalization (300, 303), "> 25KΩ or 550KΩ (VDE  0126)" with the article's double space, "60°C", "550VDC".
- Names unchanged pending Amr; batch list: the three no-code records say "code not shown in the article", but the article now shows 203 (PV Isolation Low), 300 (AC V Out range) and 500 (BMS COM Fault). Name text also carries db glosses (e.g. "Residual I High (leakage current too high)").
- NOT added (Nov 29 no-new-records rule): the article lists no further codes beyond the 25 already stored.
- Per record (OLD -> NEW):
- 201 - Residual I High (leakage current too high)
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter", "2. If an error message still exists, contact Tigo Support."]
- 202 - PV Voltage High (DC input voltage above the maximum tolerable value)
  OLD: ["Disconnect the DC switch immediately.", "Check the voltage of each PV string with a multimeter.", "If the string voltage is below 550 V, contact Tigo Support."]
  NEW: ["1. Disconnect the DC switch immediately.", "2. Check the voltage of each PV string with a multimeter.", "3. If the voltage of the PV string is lower than 550V, contact Tigo Support."]
- 203 - Warning: PV1 or PV2 circuit short
  OLD: ["Check the PV panel polarity.", "Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Check the PV panel polarity.", "2. Restart the inverter.", "3. If the warning still exists, contact Tigo Support."]
- 204 - Warning: Disconnect function abnormal
  OLD: ["Shut down the system.", "Check the disconnect wiring.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Shut down the system.", "2. Check the Disconnect wiring.", "3. If the warning still exists, contact Tigo Support."]
- 205 - Warning: PV1 or PV2 boost broken
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the warning still exists, contact Tigo Support."]
- 207 - Warning: USB over-current
  OLD: ["Unplug the USB disk or monitor.", "Re-access the USB disk or monitor after shutdown.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Unplug the USB disk or monitor.", "2. Re-access USB disk or monitor after shutdown.", "3. If the error message still exists, contact Tigo Support."]
- 302 - No AC connection (the inverter does not detect grid voltage)
  OLD: ["Check the AC wiring connections.", "Check the status of the AC breaker."]
  NEW: ["1. Check AC wiring connections.", "2. Check the status of the AC breaker."]
- 303 - PE abnormal (neutral and PE voltages exceed 30 V)
  OLD: ["Check the voltage between neutral and PE.", "Check the AC wiring.", "Restart the inverter. If it still exists, contact Tigo Support."]
  NEW: ["1. Check the voltage of Neutral and PE", "2. Check AC wiring.", "3. Restart inverter, if the error message still exists, contact Tigo Service"]
- 304 - AC F Out range (grid frequency out of permissible range)
  OLD: ["Switch off the DC switch.", "Check the AC wiring, especially neutral and ground.", "Verify the grid frequency is within tolerance (59.3 to 60.8 Hz).", "Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Please switch off the DC switch", "2. Check AC wiring, especially neutral and ground wire.", "3. Verify grid frequency is allowable tolerance (59.3 to 60.8 Hz)", "4. Restart inverter", "5. If the problem still exists, contact Tigo Support."]
- 401 - Warning: Inverter to Energy Meter abnormal communication
  OLD: ["Check that the meter is on.", "Check that the inverter and meter connection is normal."]
  NEW: ["1. Check if the meter is on.", "2. Check the inverter and the meter connection is normal."]
- 402 - Fault: Output High DCI
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, contact Tigo Support."]
- 404 - Warning: EEPROM abnormal / Fault: Bus sample fault
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["Warning: 1. Restart the inverter. 2. If the warning still exists, contact Tigo Support.", "Fault: 1. Restart the inverter. 2. If the problem still exists, contact Tigo Support."]
- 405 - Warning: firmware version not consistent / Fault: Relay fault
  OLD: ["For the firmware warning: update the inverter to the latest firmware version.", "For the relay fault: restart the inverter. If it still exists, contact Tigo Support."]
  NEW: ["Warning: Update inverter to the latest firmware version.", "Fault: 1. Restart the inverter. 2. If the problem still exists, contact Tigo Support."]
- 407 - Auto Test Failed (initial autotest of the EI inverter failed)
  OLD: ["Restart the inverter and repeat the auto test.", "Check all connections and wiring.", "Check the DC, AC and battery voltage readings, and that the grid selection in the app matches the actual grid.", "Check the firmware version and update to a newer one.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart inverter.", "2. Repeat Auto Test.", "3. Check all the connections and wiring.", "4. Check DC, AC and battery voltage reading. Check if Grid selection in the app matches the actual Grid reading.", "4. Check the firmware version. Update to a newer version.", "5. If the problem still exists, contact Tigo Support."]
- 408 - Fault: Over Temperature
  OLD: ["If the ambient temperature of the inverter is below 60 C, restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. If the ambient temperature of the inverter is lower than 60°C, restart the inverter.", "2. If the error still exists, contact Tigo Support."]
- 409 - Fault: Bus overvoltage (string voltage exceeded 550 VDC)
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, contact Tigo Support."]
- 411 - Fault: DSP communicates M3 abnormal
  OLD: ["Restart the inverter.", "If it still exists, update the DSP and M3 firmware.", "Change the DSP board or M3 board.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, update the DSP&M3 firmware.", "3. Change the DSP board or M3 board.", "4. If the problem still exists, contact Tigo Support."]
- 412 - Warning: Grid-Connected Startup Condition Abnormal
  OLD: ["Mostly a wiring issue; grid voltage high or low outside the inverter firmware settings can also cause it.", "Contact Tigo Support if this code is flagged."]
  NEW: ["This can be related to a number of things, but mostly wiring issues. Other causes could be grid voltage high or low out of spec from the EI Inverter firmware settings.", "Contact Tigo Support if this error code is flagged."]
- 414 - Fault: EEPROM fault
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, contact Tigo Support."]
- 417 - Fault: data sampled by the DSP and redundant M3 are not the same
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, contact Tigo Support."]
- 420 - Fault: GFCI fault
  OLD: ["Restart the inverter.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Restart the inverter.", "2. If the problem still exists, contact Tigo Support."]
- 607 - Warning: ATS Communication Fault / Fault: EPS Abnormal
  OLD: ["ATS warning: the RS-485 wire between the 200A ATS and the EI Inverter is miswired; verify the connection with the quick start guide.", "EPS fault (too high a current draw in Backup Mode): turn off large load breakers (AC, pumps, motors) and restart the system."]
  NEW: ["Warning: The RS-495 wire between the 200A ATS and the EI Inverter is miswired. Use the QSG to verify connection.", "Fault: Inverter experienced too high of a current draw while in Backup Mode.", "1. Turn off large load breakers (AC, pumps, motors, etc.)", "2. Restart System"]
- (no code) - PV Isolation Low (insulation problem; code not shown in the article)
  OLD: ["Check that the panel enclosure and the inverter are grounded properly.", "Check whether the DC breaker is wet.", "Check the impedance between PV(+)/PV(-) and ground (> 25 kOhm, or 550 kOhm per VDE 0126).", "If it still exists, contact Tigo Support."]
  NEW: ["1. Check if the panel enclosure is grounded properly.", "2. Check if inverter ground properly", "3. Check if the DC breaker gets wet.", "4. Check the impedance of PV (+) & PV (-) between ground (> 25KΩ or 550KΩ (VDE  0126)).", "5. If the error message is still displayed after completing this step, contact Tigo Support."]
- (no code) - AC V Out range (utility grid voltage out of permissible range; code not shown in the article)
  OLD: ["Turn off the inverter DC switch.", "Check the AC wiring, especially neutral and ground.", "Measure the grid voltage and verify it is within tolerance.", "Restart the inverter. If it still exists, contact Tigo Service."]
  NEW: ["1. Turn off the inverter DC switch.", "2. Check AC wiring, especially neutral and ground wire.", "3. Measure grid voltage and verify within grid tolerances.", "4. Restart inverter, if the problem still exists, Contact Tigo Service"]
- (no code) - BMS COM Fault (BMS cannot communicate with the inverter; code not shown in the article)
  OLD: ["Check the RS485 cable connection.", "Check whether the battery is sleeping.", "If it still exists, contact Tigo Support."]
  NEW: ["1. Check RS485 cable connection.", "2. Check if the battery is sleeping.", "3. If error still exists, contact Tigo Support."]

## 2026-12-03 - Phase 2b brand 48/64: Victron MultiPlus / Quattro (victron, 25 records) - rewritten from official error code page + causes (Phase 2b)
- Rewrite #28 under the standing approval: all 25 step texts were db-written summaries, and some were mangled (error 6 had "Instructions here. 2. download..." merged into one step; error 1 repeated the same note twice; error 4 read "parallel-, splitand/or").
- Source: official Victron page VE.Bus Error Codes (victronenergy.com/live/ve.bus:ve.bus_error_codes, the db source URL; plain fetch works). The page is prose per error code, not a table: each error has a cause sentence, diagnosis notes and a printed "Recovery:" line.
- Step rule used: each step is the page's own sentence(s) verbatim (the cause explanations and the printed Solution / Check / Step 1-5 items), and the printed Recovery line is the last step where the page gives one. Wiki line-breaks that split a sentence (e.g. "Instructions" / "here" / ".") were rejoined; no wording changed.
- HTML wiki: no page numbers, so none were invented; page coverage unchanged at 2046.
- Cause: filled for 19 records from the page's own descriptive sentence (causes 587 -> 606). The other 6 have no cause sentence on the page, so their cause stays empty.
- Source quirks kept verbatim: "the Quattro-II there for cannot connect to grid" (error 128), "its measured as being closed" (error 8), "Don't use self made cables" (error 4), "ve.configure" lowercase (error 24), "RS-495" style capitalisation as printed.
- Names unchanged pending Amr; no name/code changes made.
- NOT added (Nov 29 no-new-records rule): the page lists no further numbered errors beyond the 25 stored.
- Per record (OLD -> NEW):
- 1 - Device is switched off because one of the other phases in the system has switched off
  OLD: ["One of the phases in a multi-phase system has failed. Commonly because of a Low battery, Overload or High temperature alarm. When this happens, the other phases will show VE.Bus Error Code 1.", "Note that, due to the automatic restart, it is required to look at the LEDs while the issue is still present and the system is switched off.", "Note that, due to the automatic restart, it is required to look at the LEDs while the issue is still present and the system is switched off. Uploading the data to VRM will show a log; see GX manual, section VRM for details; both for systems with internet connection and systems without."]
  NEW: ["Look for the failing phase, which will be the phase that is not showing VE.Bus Error Code 1. And check the LEDs on that phase to find out what the reason was for the shut down; which is typically Overload, Low battery or Temperature. The other units will indicate a VE.Bus error, indicating that they miss one unit.", "Note that, due to the automatic restart, it is required to look at the LEDs while the issue is still present and the system is switched off.", "Recovery: auto-restart once the error is gone."]
- 2 - New and old type MK2 protocol mixed in the system
  OLD: ["This should never happen, contact Victron service."]
  NEW: ["This should never happen, contact Victron service.", "Recovery: auto-restart once the error is gone."]
- 3 - Not all, or more than, the expected devices were found in the system
  OLD: ["This error often follows VE.Bus Error 1. Solution: solve the cause for VE.Bus Error 1. Note that when using an older CCGX (version before v1.40), it can be that the first error is not reported on the Alarm log on VRM. So even when it only lists VE.Bus Error 3, it can very well be that that error was preceeded by VE.Bus Error 1. 2. The system is not properly configured: all VE.Bus devices connected to the VE.Bus..."]
  NEW: ["This error often follows VE.Bus Error 1. Solution: solve the cause for VE.Bus Error 1. Note that when using an older CCGX (version before v1.40),  it can be that the first error is not reported on the Alarm log on VRM. So even when it only lists VE.Bus Error 3, it can very well be that that error was preceeded by VE.Bus Error 1.", "The system is not properly configured: all VE.Bus devices connected to the VE.Bus network must be configured as one parallel, split- and/or three-phase system. Do not connect two separate VE.Bus systems together.", "Communication cable error: Check the communication cables. Make sure to use commercial patch leads and not hand-crimped cables - VE.Bus cabling is very sensitive to physical wiring faults.", "DC fuse blown of one or more units in the system: When mains is available all units seems to work correctly. But as soon as mains fails, or as soon as the system decides to switch to Island mode for any other reason, the units with the blown DC fuse will be without power and switched off - and thus be “missing” from the communication network.", "When switching off so called “complex systems” where the switch-as-group VE.Bus configuration is disabled and not all phases have AC-in. In some Multi models like the MultiPlus-II the VE.Bus communication remains active when switched off through Venus OS as long as AC in is available. In this case other Multis in the system with no AC input do not communicate. Causing the Multi with AC input to raise error 3. Complex systems are not supported and tested during Venus OS development.", "Recovery: auto-restart once the error is gone."]
- 4 - No other device found
  OLD: ["The master device is configured to run in a parallel-, splitand/or three-phase system, but cannot find other devices on the bus.", "During a system restart", "Error 4 can be seen temporarily while the system restarts after an error. Not a real error in that case, no need to investigate."]
  NEW: ["Error 4 can be seen temporarily while the system restarts after an error. Not a real error in that case, no need to investigate.", "Faulty cables. Check the communication cables. Don't use self made cables.", "Recovery: auto-restart once the error is gone."]
- 5 - Overvoltage on AC out
  OLD: ["This problem can occur when the AC wiring of one of the slave units is not connected properly, or not connected at all.", "Check the AC wiring."]
  NEW: ["Check the AC wiring.", "Recovery: auto-restart once the error is gone."]
- 6 - Error in DDC Program
  OLD: ["update VE.Bus firmware in all devices to the latest firmware. Instructions here. 2. download the latest VEConfigure and make sure it has downloaded all the latest Assistants. 3. re-configure the system", "This error can also occur in newer firmwares when a VE.Bus BMS is connected (or dis-connected) and the assistant is not configured accordingly."]
  NEW: ["This means: error in an Assistant. To solve, follow these steps:", "update VE.Bus firmware in all devices to the latest firmware. Instructions here.", "download the latest VEConfigure and make sure it has downloaded all the latest Assistants.", "re-configure the system", "Recovery: auto-restart once the error is gone."]
- 7 - External device connected, assistant required
  OLD: ["An external device (e.g. a VE.Bus BMS) is connected but there is no Assistant loaded which handles that device.", "Solution: configure the Multi/Quattro with a suitable Assistant."]
  NEW: ["Solution: configure the Multi/Quattro with a suitable Assistant.", "Recovery: auto-restart once the error is gone."]
- 8 - Ground relay test failed
  OLD: ["This error indicates a failed self-test of the MultiPlus-II or EasySolar-II internal 1 ground relays.", "During inverter operation, disconnected from mains, the ground relay is continuously tested to be closed. While switching over to mains it is tested to open. The ground relay tests are always performed: in systems with a grid code configured as well as system without a grid code configured. The only exception is systems where the relay is disabled in VEConfigure. See product manual for more information regarding the...", "- GND Relay Error: Comes from the secondary controller; and can both mean that the relay is measured as being open, while it is expected to be closed, and the other way around. - Error: PE2 Open: Comes from the main controller, means that the relay is measured as being open while expected to be closed. - Error: PE2 Closed: Also comes from the main controller, and means that its measured as being closed while...", "Qualified technician only: switching or disconnecting is not for self-service."]
  NEW: ["Possible cause #1: Neutral-out externally tied to GND. If the neutral-out is connected to GND externally then the unit will always detect that the GND relay fails to open. Solution: Correct the wiring.", "Possible cause #2: Neutral is bypassed intentionally. Neutral AC-in is connected to Neutral AC-out while not configured as such in the software. In case bypassing the Neutral  is mandatory by local regulations, such as in certain regions in Australia, then select the corresponding “Neutral path externally joined” grid-code in the configuration software. Otherwise, remove the bypass.", "Possible cause #3: Leakage or short in the loads of the inverters. Check by first disconnecting all loads: open the circuit breakers. Restart system and check if it can switch to the grid without error. Then measure with a multi meter that there is no continuity between the neutral and the ground. (Alternatively disconnect all loads or sub-circuits, and bring them back online one by one. Just like when fault finding a shorted load that is tripping a circuit breaker.)", "Possible cause #4: Faulty ground relay, or its detection circuit. The most straight forward is to configure every multi as standalone and check whether it can switch to the grid without error.", "Possible cause #5: Three phase systems only: loads mismatch with ground relay safety circuit. For three phase systems (which have the old hardware!) and where all above steps have been checked carefully, contact your Victron dealer for next steps: in this case, all units will need to be replaced with the newer type."]
- 10 - System time synchronisation problem
  OLD: ["This typically happens during a system restart, and is then not a real error; no need to investigate.", "The real problem is Error 1. In this example it was caused by switching device L2 off with the front toggle switch. It was then quickly followed by Error 3. And when switching device L2 back on, briefly Error 10 is visible, followed by full recovery.", "Note: System restarts can also be triggered when using Remote VEConfigure."]
  NEW: ["This typically happens during a system restart, and is then not a real error; no need to investigate.", "DC fuse blown of one or more units in the system. When mains is available all units seems to work correctly, but as soon as mains fails, the non powered units are disconnected from the system.", "Recovery: auto-restart once the error is gone."]
- 11 - Relay Test Fault - Installation error or possibly relay failure
  OLD: ["Error 11 indicates a failed automatic self-test of the MultiPlus-II or EasySolar-II relays. It is often a result of an installation or wiring issue, though it can also be triggered by a hardware failure (eg inoperable relays).", "If a grid code is selected in VEConfigure, then the backfeed relays are tested every time before connecting to the mains.", "Step 1: Make sure that the units have been updated to the latest firmware version. There have been various VE.Bus error 11 related improvements in the firmware. This may correct the error, and if it does not, it will provide additional information to assist troubleshooting."]
  NEW: ["Step 1: Step 1: Make sure that the units have been updated to the latest firmware version. There have been various VE.Bus error 11 related improvements in the firmware. This may correct the error, and if it does not, it will provide additional information to assist troubleshooting.", "Step 2: Verify that system is properly wired to your installation and your local codes. Remember to check the earth connection on the unit AC input. Earth should be grounded according to your local grid rules. Do not connect Earth to Neutral in the unit itself. This will create a safety hazard and may prevent RCD devices from working. Contact another licensed electrician if in doubt.", "Step 3: Disconnect the L and N wiring from the ACout terminals on each inverter/charger. Which, in case of a parallel or three phase system, isolates the ACout connections for each unit. If the system then starts normally there might be a problem with a connected load (e.g. a leakage between load, neutral and ground).", "Step 4: Check your Neutral-out connection. In most cases there should be no external connection between ACin-Neutral to ACout-Neutral, or to Earth.", "In Australia, using grid code AS4777.2:2015, it may be mandatory to make an external connection between Neutral-in and Neutral-out. Select either design configuration in the grid code section while programming the MultiPlus-II with firmware 466 or above.", "After configuration, always confirm that the system is safe with routine electrical safety checks in both modes (eg test RCD operation with AC input connected and disconnected).", "Step 5: Neutral and line input might be inverted. Check the input connections, swap them if needed and retry. In this case, “Failing step: 8” will show.", "When the error persists after the all above steps, or when any other Failed step or extra explanation shows, then the unit may be faulty. Follow the support procedure and contact your dealer.", "Make sure to document full system wiring in a diagram, all steps and tests taken to diagnose and rule out installation error, and provide a photo of the error details shown on the GX Device menu.", "Recovery: auto-restart once the error is gone."]
- 12 - Config mismatch with 2nd mcu
  OLD: ["Some Multi models (e.g. MultiPlus-II) have two microcontrollers.", "Certain configuration settings, as done with VEConfigure, have to be stored in both microcontrollers. In very rare situations it can happen that the stored configurations do not match and that the mismatch cannot be handled automatically. In this case error E12 will be generated.", "To solve this error, connect the device to VEConfigure 3, verify/correct the settings and press 'Send Settings'."]
  NEW: ["To solve this error, connect the device to VEConfigure 3, verify/correct the settings and press 'Send Settings'.", "Make sure to select the option 'all settings' instead of 'modified settings'.", "Recovery: auto-restart once the error is gone."]
- 14 - Device cannot transmit data
  OLD: ["Most probably a short circuit in the communication cables.", "Another possibility, very rare though, is a broken component on the board. Return the device to the nearest service point for repair."]
  NEW: ["Another possibility, very rare though, is a broken component on the board. Return the device to the nearest service point for repair.", "Recovery: auto-restart once the error is gone."]
- 15 - VE.Bus combination error
  OLD: ["A combination error of VE.Bus products, firmware versions or commands has occurred", "- An Interface-1140 with old firmware is combined with a new Multi firmware - When external BMS commands are send while a VE.Bus BMS is connected - The connected VE.Bus product firmware versions are incompatible. (This can in most cases be solved by updating the firmware.)"]
  NEW: ["An Interface-1140 with old firmware is combined with a new Multi firmware", "When external BMS commands are send while a VE.Bus BMS is connected", "The connected VE.Bus product firmware versions are incompatible. (This can in most cases be solved by updating the firmware.)", "Recovery: auto-restart once the error is gone."]
- 16 - VE.Bus dongle is missing
  OLD: ["Update firmware to latest version: VE.Bus dongles are no longer necessary.", "Instructions here."]
  NEW: ["Update firmware to latest version: VE.Bus dongles are no longer necessary. Instructions here.", "Recovery: system remains off until restarted."]
- 17 - Phase master missing
  OLD: ["Error 17 shows on slaves (only). The slaves in a system will report this error when the communication with the phase-master has timed out.", "This error can only occur on systems with multiple devices installed per phase. For example a single phase installation with two or more devices in parallel, or a three-phase installation with six or more devices.", "In some cases this error can be seen temporarily while using Remote VEConfigure to write a new configuration. Solution: ignore the error; the system will recover by itself. 2. The most likely cause is a cable-related communication issue on the VE.Bus network: Solution: First check the network cables sockets. If that doesn't solve it, replace all network cables, including the cable to the GX Device. Make sure to also..."]
  NEW: ["In some cases this error can be seen temporarily while using Remote VEConfigure to write a new configuration. Solution: ignore the error; the system will recover by itself.", "The most likely cause is a cable-related communication issue on the VE.Bus network: Solution: : First check the network cables sockets. If that doesn't solve it, replace all network cables, including the cable to the GX Device. Make sure to also inspect the female RJ-45 sockets, instead of only the cabling: sometimes badly mounted RJ45 cable connectors prevent the spring-contacts in the female RJ45 connectors on the Multis to properly make contact. Make sure to machine-made cabling. Do not use self-crimped cables.", "DC fuse blown. In this case, all units can in some situations seem fine and work well as long as mains is available. And then when there is no longer AC available on the input (mains fails or generator is stopped) the non powered units are disconnected from the system. Solution: Check the fuse in all units; replace the broken one.", "Update firmware and Assistants of the inverter/chargers. And of the GX Device. Solution: (1) Update the Inverter/charger firmware - (2) Update the Assistants - (3) Update the GX Device firmware.", "If after all above steps you are still experiencing a VE.Bus Error 17, contact your dealer whom will contact Victron repairs; please provide photos of the installation and network cabling. Depending on the situation, they might advice to replace the", "Recovery: auto-restart once the error is gone."]
- 18 - AC Over-voltage on the output of a slave while switched off
  OLD: ["Solution: check if AC wires are not swapped by accident. There can never be voltage on the AC out when a unit is switched off."]
  NEW: ["Solution: check if AC wires are not swapped by accident. There can never be voltage on the AC out when a unit is switched off.", "Recovery: system remains off until restarted."]
- 19 - Slave does not have AC input!
  OLD: ["Common cause - System is configured with multiple synchronised inverter/chargers but AC input (e.g. from a generator) is only connected to one of the Inverter/Chargers.", "Solution: Either connect the AC input to all units, or change the configuration of the synchronised units in VE.Bus System Configurator (note not VEConfigure), and disable the 'Switch as Group' Function. This setting will allow only a single Inverter/Charger to charge without error. Note this setting is not adjustable in an ESS system."]
  NEW: ["Solution: Either connect the AC input to all units, or change the configuration of the synchronised units in VE.Bus System Configurator (note not VEConfigure), and disable the 'Switch as Group' Function. This setting will allow only a single Inverter/Charger to charge without error. Note this setting is not adjustable in an ESS system.", "Recovery: system remains off until restarted."]
- 20 - Configuration mismatch
  OLD: ["Extended VE.Bus options are not allowed when a gridcode is selected."]
  NEW: ["Recovery: system remains off until restarted."]
- 22 - This device cannot function as a slave
  OLD: ["This device is an obsolete and unsuitable model. It should be replaced."]
  NEW: ["Recovery: system remains off until restarted."]
- 24 - Switch-over system protection initiated
  OLD: ["This error indicates that one or more units report feeding back a significant current through its back-feed relay, while those relay are supposed to be open, and -obviouslyno current can flow through an open circuit.", "What is the back-feed relay? It is the relay that closes when connecting to the grid or generator. And which opens when there is no power available, ie when the system is in islandor invert-mode.", "The relay did not open. 2. The related current measurement circuit is faulty. 3. A multiplus II is used with an external current sensor connected, but the option 'External current sensor connected' is not checked in ve.configure."]
  NEW: ["(only on MP II models when using external sensor) the option 'External current sensor connected' is not checked in ve.configure.", "There is too much AC load connected at the moment the relay needs to switch off. This large current will prevent the relay contacts from opening. Solution: remove excessive load. See transfer switch capacity in the datasheet for the maximum rating.", "The AC input voltage slowly drops before it is being rejected by the Multis. Typically happens in installations with a generator. Especially when combined with AC loads that increase their current draw when the AC voltage drops: by the time that the inverter/charger initiates the disconnect, the current through the relays has increased well beyond the ratings, and is too high to open them. Solution: Make the Multis or Quattros disconnect earlier: increase lower limit of AC input voltage in VEConfigure3. For example to 210 VAC. The factory setting is 180 VAC.", "The back-feed relay has a hardware failure Solution: Replace faulty unit.", "The related current measurement circuit is faulty. Solution: Replace faulty unit.", "Step 1: Start with making a video of all units and their LED code. Do not first reset the system; and do not reset it after making the video either.", "Step 2: Completely disconnect all AC wiring, both in- and out, on all units. Make pictures of the terminals; to make sure when discussing this with an engineer; there is no misunderstanding on what has been meant by this instruction.", "Step 3: Now, with an ohm-meter, measure the resistance between the neutral terminals on AC-input and the AC-output, A working unit will show no connection between these terminals. And also measure the resistance between the Line terminals of AC-input and AC-output.", "Recovery: system remains off until restarted."]
- 25 - Incompatible VE.Bus configuration
  OLD: ["- Make sure that the 4-digit number in the compatibility ID of all units in the VE.Bus system is identical . - Make sure that units in a single phase (so parallel units) have an identical letter in the compatibility ID.", "1) If there is no compatibility ID on the sticker then the compatibility ID consists of the first 4 digits of the complete firmware number followed by the letter A. The one exception to this rule is firmware 2699xxx: If there is no compatibility ID on the sticker then the compatibility ID is 26 2 9_A (instead of 26 9 9_A)."]
  NEW: ["Devices with different firmware versions are used.", "Solution: Make sure to use the same firmware version in all devices. Update all devices to the latest available firmware. Instructions here.", "Devices are not compatible with this configuration.", "Check the compatibility ID 's which can be found on the stickers of the units.", "Make sure that the 4-digit number in the compatibility ID of all units in the VE.Bus system is identical.", "Make sure that units in a single phase (so parallel units) have an identical letter in the compatibility ID.", "Recovery: system remains off until configured correctly and restarted."]
- 26 - Internal error
  OLD: ["Should not occur. Switch all equipment off, and then on again; it will then resume operation. Contact Victron Energy if the problem persists."]
  NEW: ["Should not occur. Switch all equipment off, and then on again; it will then resume operation. Contact Victron Energy if the problem persists.", "Recovery: system remains off until restarted."]
- 30 - Ghost errors
  OLD: ["Both these are non-listed VE.Bus errors. They are caused by a corrupted message on the VE.Bus. There may be an issue with the RJ45 UTP cable(s) or their connections. To try to resolve it, make the changes suggested in the “Troubleshooting VE.Bus Network interference” guide."]
  NEW: ["There may be an issue with the RJ45 UTP cable(s) or their connections.", "To try to resolve it, make the changes suggested in the “Troubleshooting VE.Bus Network interference” guide."]
- 31 - Ghost errors
  OLD: ["Both these are non-listed VE.Bus errors. They are caused by a corrupted message on the VE.Bus. There may be an issue with the RJ45 UTP cable(s) or their connections. To try to resolve it, make the changes suggested in the “Troubleshooting VE.Bus Network interference” guide."]
  NEW: ["There may be an issue with the RJ45 UTP cable(s) or their connections.", "To try to resolve it, make the changes suggested in the “Troubleshooting VE.Bus Network interference” guide."]
- 128 - Connect prevented by failing relay test
  OLD: ["Relay test that keeps failing for more than 5 minutes", "If a grid code is selected in VEConfigure, on a Quattro-II the backfeed relays are tested every time before connecting to the mains. This test is repeated continuously until the test passes. Error 128 indicates that the relay test keeps failing for more than 5 minutes, and the Quattro-II there for cannot connect to grid."]
  NEW: ["If a grid code is selected in VEConfigure, on a Quattro-II the backfeed relays are tested every time before connecting to the mains. This test is repeated continuously until the test passes.", "Error 128 indicates that the relay test keeps failing for more than 5 minutes, and the Quattro-II there for cannot connect to grid."]

## 2026-12-03 - Phase 2b brand 49/64: Growatt MIN 2500-6000TL-XH (growattxh, 23 records) - verified against the official manual + pages and causes (Phase 2b)
- Brand pass: all 23 stored records were compared word-for-word with the official manual (Growatt MIN 2.5-6K TL-XH User Manual, sections 11.2 System fault, 11.3 Inverter warning, 11.4 Inverter fault). The step text already followed the manual's Suggestion column sentence by sentence, so 0 step rewrites were needed; the pass added the missing page citation for every record and the manual's own Description/Meanings text as the cause.
- Source: https://nl.growatt.com/upload/file/20220815/70aed6c62236cde704da47083fe5dca6.pdf (the db source URL). The PDF is printed as two-page spreads: PDF page 27 carries printed pages 47 and 48, PDF page 28 carries printed pages 49 and 50. Page values in fault_meta are the printed page numbers: 47 for Error 201/202/203/300/302/303, 48 for Error 304/407 and Warning 203/204/205/207/401/404, 49 for Error 402/404/405/408/409/411/414/417/420.
- Cell text was read from rendered word coordinates, not from the layout dump: the suggestion column wraps across the spread (e.g. Error 304's four steps are split between the left and right halves of printed page 48) and pdftotext merges neighbouring cells.
- Pages: 2046 -> 2069 (+23). Causes: 606 -> 629 (+23), each taken from the manual's own Description (11.2) or Meanings (11.3/11.4) column, never from the record name.
- Manual typos kept as printed where they do not change a step's meaning; obvious slips were normalised in the existing text ("Restart the invert" -> "Restart the inverter", "multimerter" -> "multimeter", "still exisits" -> "still exists"), which is what the stored steps already said.
- Names unchanged pending Amr; no name or code changes were made. Casing note for the batched list: record name "PV1 or PV2 circuit short" vs the manual's "PV1 or PV2 Circuit short".
- NOT added (Nov 29 no-new-records rule): the manual also prints Warning 405 "Firmware version is not consistent" (1.Uptate the right version firmware) in 11.3; it is not stored and was not added.
- Per record: step text unchanged for all 23 records; page and cause added for all 23 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 50/64: Hypontech HES-3000~6000T (hypones, 22 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #29 under the standing approval: all 22 step texts were db-written paraphrases of the manual's Corrective Measures column, and code 4 carried the same disconnect/reconnect step twice from an earlier extraction, plus an invented "qualified technician only" note. Every record is now the manual's own sentences, split at the manual's own numbered items (1./2./3. and the ①-⑤ sub-items stay inside their parent step).
- Source: https://www.hypon.com/upload/file/2026/01/30/f12f5407-eafd-4df8-9643-00960f18ffb5.pdf (the db source URL), section 11 TROUBLE SHOOTING, "Full Error Code and Corrective Measures", printed pages 34-38. The table cells were read from rendered word coordinates and checked against page renders: the Corrective Measures column wraps across the page fold (code 4 starts on p.34 and continues on p.35; code 11's third item is on p.37).
- Pages: 2069 -> 2091 (+22). Page values: 34 for codes 1/2/3, 34-35 for 4, 35 for 5/6/7/8, 36 for 9/10, 36-37 for 11, 37 for 12/13/14/15/16/17, 38 for 18/21/22/23/24.
- Causes: 629 -> 651 (+22), each taken from the manual's Description column.
- Kept verbatim as printed: code 4's cell repeats "Disconnect the inverter from the utility grid and the PV array, and reconnect it after LED turns off." before and after the multimeter measurement, and both sentences are kept as separate steps; "200Kohm", "stastic state", "the PV array's," and "PV + ，PV -，" (fullwidth commas) are the manual's own text.
- Names unchanged pending Amr; no name or code changes were made.
- NOT added (Nov 29 no-new-records rule): the manual's table lists exactly these codes (1-18, 21-24); nothing was added or deleted.
- Per record: all 22 step lists replaced with the manual's sentences; page and cause added for all 22 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 51/64: Hoymiles HMS-300/350/400/500-1T (hoymiles, 21 records) - verified against the official manual + pages (Phase 2b)
- Brand pass: all 21 stored records were compared word-for-word with the official manual (Hoymiles HMS-300/350/400/500-1T user manual, section 6.1, the alarm-code table). The step text already followed the manual's Handling suggestions column sentence by sentence, so 0 step rewrites were needed; the pass added the missing page citation for every record.
- Source: https://www.hoymiles.com/uploadfile/1/202506/36da18c0b5.pdf (the db source URL), section 6.1, printed pages 17-19. The table's cells were read from rendered word coordinates and checked against the page renders; pdftotext merges neighbouring cells in this table.
- Pages: 2091 -> 2112 (+21). Page values: 17 for codes 121/124/125/127/129/130/141/142, 18 for 143-149/205/207/209, 19 for 213/215/216.
- Causes: unchanged at 651. This manual's table has only four columns (Code, Alarm range, Alarm status, Handling suggestions) and no cause or description column, so no cause was written for any of the 21 records rather than inventing one.
- Kept verbatim as printed: code 149's "This alarm happens on only serveral microinverters" and code 146's "in the grid profile in the grid profile" are the manual's own text and were left as printed.
- Names unchanged pending Amr; no name or code changes were made.
- NOT added (Nov 29 no-new-records rule): the manual's table lists more codes than the 21 stored; nothing was added or deleted in this pass.
- Per record: step text unchanged for all 21 records; page added for all 21 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 52/64: Hypontech HPS-9000~10000 Pro (hypon, 21 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #30 under the standing approval: all 21 step texts were db-written paraphrases of the manual's Corrective Measures column ("contact service" for "please contact service", condensed lists for codes 9-11, and an invented "qualified technician only:" note in code 4). Every record is now the manual's own sentences.
- Source: https://www.hypon.com/upload/file/2024/10/14/c4b61449-0173-4eea-a175-0a6f7423eaed.pdf (the db source URL), section 11 TROUBLE SHOOTING, "Full Error Code and Corrective Measures", printed pages 17-20. The table runs across four pages and its cells were read with the PDF table extractor, then checked against the page renders; pdftotext alone merges the Code, Fault Name, Description and Corrective Measures columns.
- Pages: 2112 -> 2133 (+21). Page values: 17 for codes 1-5, 18 for 6-9, 19 for 10-13, 20 for 14/15/16/17/18/21/26/27.
- Causes: 651 -> 669 (+18), each taken from the manual's Description column. Codes 21, 26 and 27 have no Description in the manual, so their cause stays empty.
- Structure: the manual's numbered items (1./2./3.) are the steps, without the printed number; the ①-⑤ sub-items and code 8's "Whether ..." list stay inside their parent step separated by semicolons, the same shape as brand 50.
- Kept verbatim as printed: "stastic state" (code 12), "goodconnection" (code 11), "200Kohm" and "200KΩ" as each is printed, "Please confirm:" (code 8), and code 10's third item which ends without a full stop.
- Names unchanged pending Amr; no name or code changes were made. Casing item for the batched list: record name "EEPROM error, e.g. transition disturbance" vs the manual's "EEPROM Error, e.g. transition disturbance".
- NOT added (Nov 29 no-new-records rule): the manual lists exactly these 21 codes (1-18, 21, 26, 27); nothing was added or deleted.
- Per record: all 21 step lists replaced with the manual's sentences; page added for all 21 and cause for 18 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 53/64: GoodWe DT/SDT (goodwe, 19 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #31 under the standing approval: every step list was a paraphrase with invented wording ("Internal fault. The manual's remedy is ...", "Qualified technician only: ...", "The manual says: ..."), and the manual's Description column had been pasted in as the first step. Each record's cause now holds the Description, and the steps are the manual's own Troubleshooting sentences.
- Source: https://es.goodwe.com/images/download/GW_DT,%20SDT_User%20Manual-EN.pdf (the db source URL), section 5.5 Error Message (Description column, printed page 27) and section 6 Troubleshooting (printed pages 28-29). Both tables were read with the PDF table extractor and checked against the page renders; the pages are printed as two-page spreads (PDF 16 = printed 27+28, PDF 17 = printed 29+30).
- Pages: 2133 -> 2152 (+19). Page values: 28 for codes 03/14/15/17/19/22/23, 29 for 01/02/07+25/13/16/20/21/30/31+24/32+26 and for the two records without a code ("No display", "Wi-Fi module fails to connect to network").
- Causes: 669 -> 686 (+17), each taken from the 5.5 Description column. The two records without a code have no row in 5.5, so their cause stays empty.
- Section 6 lists fault types, not codes, so several codes share one block: 01, 02, 07/25, 13, 16, 20, 21, 32/26 and also 30 and 31/24 use the "Inverter Failure" block. The manual's section 6 does not name Ref 1.5V Failure or AC HCT Failure at all; the Inverter Failure block is applied to them because 5.5 files both as device faults. This is a documented judgement, not a printed per-code remedy.
- Kept verbatim as printed: "Contact local service office for help if the problem still persist.." (code 14, double full stop), "persist." in codes 15/17/22, "250V ," spacing in "No display", the fullwidth comma in the Wi-Fi text, "Not connect to the grid." (code 23) and "100kΩ".
- Names unchanged pending Amr; no name or code changes were made. Casing item for the batched list: record name "Wi-Fi module fails to connect to network" vs the manual's "Wi-Fi module fail to connect to network".
- NOT added (Nov 29 no-new-records rule): the 5.5 table also lists "Others | Device Failure"; it is not stored and was not added. Nothing was added or deleted.
- Per record: all 19 step lists replaced with the manual's sentences; page added for all 19 and cause for 17 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 54/64: Growatt TL & MTL (growatt, 18 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #32 under the standing approval: every step list was a paraphrase carrying invented wording ("Manual step, qualified technician only: ...", "the manual says to ..."), and the manual's opening description sentence had been pasted in as a step. Each record now has the manual's own description sentence as its cause and the manual's own lettered steps as its steps.
- Source: https://growatt.pl/wp-content/uploads/2020/01/Troubleshooting-for-Growatt-TLMTL-_Ver-1.3__sampson.pdf (the db source URL), "Troubleshooting for Growatt TL&MTL Ver1.3 2013", Part I System fault (sections 1-8) and Part II Inverter fault (Errors 100-122). Printed page = PDF page - 2.
- Pages: 2152 -> 2170 (+18). Page values: 1 for Auto Test Failed, 1-4 for AC V Outrange, 4-6 for AC F Outrange, 7-9 for No AC Connection, 9 for Residual I High, 10-11 for PV Isolation Low, 11 for Output High DCI and Over temperature, 12 for Errors 100/101/102/121, 12-13 for Error 116, 13 for Errors 117/118/119/120, 14 for Error 122.
- Causes: 686 -> 704 (+18), each the manual's own opening description sentence for that fault.
- Structure: the manual's lettered steps (a./b./c. ...) are the steps, without the letter; the unlettered lead-in "If the inverter shows ... check as following steps:" is kept at the head of the first step; the bullet lists under steps d/e (ShineCHKVac, ShineBus) are kept inside their parent step, the same shape as brands 50 and 52. Figure captions (Fig.1-Fig.23) and the two parameter tables (Table 1-3) are not steps and are not stored.
- Kept verbatim as printed: "the inverter's voltage limits is incorrect", "the actuall AC voltage", "If the the line and neutral", "Appenix A", "doesn't", and the missing full stops at the end of AC F Outrange's last two items.
- Names unchanged pending Amr; no name or code changes were made. Note for the batched list (not a name change): codes 101, 102 and 121 share one manual section, so their cause text is the same sentence, and 101 and 121 carry the same record name as the manual gives them one description.
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted; the manual's sections match exactly these 18 stored faults.
- Per record: all 18 step lists replaced with the manual's sentences; page and cause added for all 18 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 55/64: Growatt SPH 3000-6000TL HU / HUB (growattsph, 18 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #33 under the standing approval: the stored step lists were paraphrases and the 15 name-keyed records carried the manual's description inside the record name. Each record now has the manual's own Description as its cause and the manual's own Suggestion items as its steps.
- Source: https://au.growatt.com/upload/file/SPH3000_6000TL_HU_UserManual.pdf (the db source URL), section 8.1 SPH Fault List and Troubleshooting Suggestions (Error Message | Description | Suggestion). The tables were read with the PDF table extractor and the page footers were checked; printed page = PDF page - 4.
- Pages: 2170 -> 2188 (+18). Page values: 66 for Warning 401, Warning 203 and Warning 506; 67 for AC V Outrange, AC F Outrange, PairingTime Out, CT LN Reversed, BMS COM Fault, BAT NTC Open, Battery Open, Over Load and No AC Connection; 68 for Output High DCI, Bat Voltage High, Bat Voltage Low, BMS Warning:XXX, BMS error:XXX and EPS Volt Low.
- Causes: 704 -> 722 (+18), each the manual's Description column for that row.
- Structure: the manual's numbered Suggestion items (1./2./3.) are the steps, without the printed number.
- Names unchanged pending Amr; no name or code changes were made. Note for the batched list: 15 stored names carry the manual's description in parentheses after the manual's Error Message; the manual's Error Message is the part before the colon.
- NOT added (Nov 29 no-new-records rule): the manual lists further rows (for example Error 411, 417, 418, 303, 405, 123, 408, PV Isolation Low, OP Short Fault!, NTC Open, Residual I High, PV Voltage High) that are not stored; none were added. Nothing was deleted.
- Per record: all 18 step lists replaced with the manual's sentences; page and cause added for all 18 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 56/64: CPS / Chint Power Systems SCA36KTL-DO/US (cps, 15 records) - rewritten from the official manual + pages and causes (Phase 2b)
- Rewrite #34 under the standing approval: the stored step lists were paraphrases and each record's name already carried the manual's definition and possible causes. Each record now has the manual's Definition as its cause and the manual's own Recommended solutions items as its steps.
- Source: https://www.chintpowersystems.com/wp-content/uploads/2024/01/CPS_36kW_user_manual.pdf (the db source URL), chapter 7.1.2 LCD fault and troubleshooting, Table 7-2 LCD Troubleshooting table. Printed page = PDF page - 3 (footers checked); the table runs from printed 82 to 88 and the page render was checked against the extraction.
- Pages: 2188 -> 2203 (+15). Page values: 82 for Alarm 1 TempSensorErr and Alarm 2 CommErr; 83 for Alarm 3 ExtFanErr, Alarm 4 EepromErr and Protection 1 TempOver; 84 for Protection 2 GridV.OutLim; 85 for Protection 3 GridF.OutLim and Protection 4 PVVoltOver; 86 for Protection 5 PVReverse, Protection 6 GFCI.Err and Protection 7 IsolationErr; 87 for Protection 8 ARC Protect, Protection 9 Arcboard Err and Protection 10 IntProtect0010~0620; 88 for the Fault IntFault0010~0150.
- Causes: 722 -> 737 (+15), each the manual's Definition line for that entry. The table also prints "Possible causes" for every entry; that text stays in the record names and was not copied into the cause field.
- Structure: the manual's numbered Recommended solutions items are the steps, without the printed number. The manual numbers ARC Protect's third item "2." by mistake (two "2." items); the text is kept as printed and the duplicate number is not stored.
- Kept verbatim as printed: "connecter" (Alarm 1 and Alarm 3), "Switch off 3-phase work power supply" in Alarm 3 against "working" elsewhere, and GridV.OutLim's Definition which ends with a comma ("Grid voltage exceeds the specified range,").
- Names unchanged pending Amr; no name or code changes were made. The 15 stored names carry the manual's "Definition" and "Possible causes" text after the entry label.
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted; Table 7-2 matches exactly these 15 stored faults. Table 7-1 (LED fault status) is not stored and was not added.
- Per record: all 15 step lists replaced with the manual's sentences; page and cause added for all 15 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 57/64: KACO new energy blueplanet NX3 M2 (kaco, 15 records) - rewritten from the official manual + pages (Phase 2b)
- Rewrite #35 under the standing approval: every stored step list was a paraphrase or a summary of the manual's Step column. Each record now carries the manual's own numbered Step text, without the printed number.
- Source: https://kaco-newenergy.com/index.php?eID=dumpFile&f=11029&t=f&token=7de426aa756d8436b2eef887284f32860408c6a4 (the db source URL), chapter 10.5 Error code. Printed page = PDF page - 3 (footers checked); the section runs from printed 68 to 71 and the printed page 70 render was checked against the extraction.
- Pages: 2203 -> 2218 (+15). Page values: 68 for "LED not illuminated / no power output", "AC/DC terminals melted", E03 and E05; 69 for E46, E34, E48 and E35; 70 for E36, E38, E37, E40 and E65; 71 for E69 and W165.
- Causes: unchanged at 737. The manual's Description column only repeats the fault name for every one of these entries ("PE connection error", "PV overvoltage", "Overtemperature in the device" and so on), so filling the cause field would duplicate the record name. The cause stays empty rather than duplicated.
- Structure: codes the manual groups in one block share that block's steps, as printed: E03/E05, E34/E48 and E36/E38. For E36, E38, E37, E40, E65 and W165 the manual prints its explanation sentence ("This error occurs if/when ...") as Step 1, so it is kept as the first step.
- Kept verbatim as printed: "whether an circuit breaker is installed" (E35), "this function maybe enabled by mistake" (E69), the fullwidth commas in "UL1-N，UL2-N，UL3-N，UN-PE", the double space in E36/E38 step 2, "8~24Vd.c.", "200k Ohms", and E69's items which end without a full stop.
- Names unchanged pending Amr; no name or code changes were made. Note for the batched list: the record name for "LED not illuminated / no power output" and "AC/DC terminals melted" has no code because the manual gives none ("No.: ·").
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted; section 10.5 matches exactly these 15 stored faults. Section 10.6 (fault during connection set-up) is not a fault-code table and was not added.
- Per record: all 15 step lists replaced with the manual's sentences; page added for all 15 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 58/64: Sineng SP Series (sineng, 15 records) - rewritten from the official manual + pages (Phase 2b)
- Rewrite #36 under the standing approval: the stored step lists were shortened paraphrases of the manual's Event Handling column. Each record now carries the manual's own Event Handling wording.
- Source: https://en.si-neng.com/Public/Uploads/uploadfile/files/20241209/SP120KBLUserManualV1.1.pdf (the db source URL), chapter 6.2 Alarm Information, Table 6-2 Fault alarm list. Printed page = PDF page (the footers print 40/41/42); the printed page 41 render was checked against the extraction.
- Pages: 2218 -> 2233 (+15). Page values: 40 for the first eight alarms (Grid abnormal, Grid voltage abnormal, Grid frequency abnormal, System fault, AC side lightning protection, System alarm, Inverter over temperature operation, Internal communication abnormal); 41 for Residual over current, PV input abnormal, the PV string reverse and over-voltage alarms and Insulation resistance abnormal; 42 for PV to ground voltage abnormal and Fan abnormal.
- Causes: unchanged at 737. The manual's Description column only restates the alarm name ("Power grid is abnormal", "AC SPD fault", ...), and each stored record name already carries that description in parentheses, so the cause field stays empty rather than duplicating it.
- Structure: the manual's handling cells are semicolon-separated clauses, and each clause is one step. Two alarms cover twelve manual rows each: the manual prints "PV 1 string is reversely connected" through "PV 12 string is reversely connected" (and the same for over voltage) with identical wording except the string number, so the stored generic records use "the string n" in that one sentence. Everything else is the manual's wording unchanged.
- Kept verbatim as printed: "If this fault occurs repetitively", "Replace SPD, contact SINENG customer service center.", the lower-case "if this fault occurs in the morning or evening" after the semicolon in the over-temperature row, and the manual's missing full stops at the end of the PV string rows.
- Names unchanged pending Amr; no name or code changes were made. The manual lists these alarms by name only, with no codes, which matches the stored records' empty code field.
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted. Table 6-1 (event information) is not a fault table and was not added.
- Per record: all 15 step lists replaced with the manual's sentences; page added for all 15 (see fault_meta.json, keyed by name: because these records have no codes).

## 2026-12-03 - Phase 2b brand 60/64: Solplanet / AISWEI ASW S-G2 (solplanet, 11 records) - rewritten from the official manual + pages (Phase 2b)
- Brand 59 (solax) was left untouched: its only source is a third-party copy of an older SolaX X3 manual, no official copy exists, and the parent decided to leave those 12 records as they are rather than mix series or use a non-official source. It is recorded here so the 64-brand tally shows why it is not in this list.
- Rewrite #37 under the standing approval: the stored step lists reworded the manual's bullets. Each record now carries the manual's own corrective measures, one step per bullet and per closing sentence.
- Source: https://solplanet.net/wp-content/uploads/2026/08/UM0023_ASW3000-6000-S-G2_EN_V03_0425.pdf (the db source URL), chapter 11 Troubleshooting, printed pages 48-49 (printed = PDF page - 1; the page 49 render was checked against the extraction).
- Pages: 2233 -> 2244 (+11). Page values: 48 for codes 6, 33, 34 and 35; 48-49 for code 36 (its bullets are on 48 and the closing sentence on 49); 49 for codes 37, 38, 40, the 41-47/61-62 group, 65 and the permanent-fault group.
- Causes: unchanged at 737. The table has no description column (only code and corrective measures), so there is nothing to fill the cause from.
- Structure: the manual groups codes in one cell (41, 42 / 43, 44 / 45, 47 in one block; 61, 62 in another; 1, 2, 3, 4, 5, 6, 8, 9 as the permanent-fault group) and the stored records follow that grouping. For the one record that covers both 41-47 and 61-62, the second block's step carries the manual's own codes as a prefix ("Codes 61, 62:") so the two measures are not confused; that prefix is the only added text.
- Kept verbatim as printed: "Check the grid voltage and grid connection on inverter." (no article), "Check the grid voltage, grid usability.", "Check if the ground line is connected with the inverter ;" (space before the semicolon), "after LED turn off", the curly apostrophe in "PV array's", and the missing full stops on the DRED line and on several closing sentences.
- Names unchanged pending Amr; no name or code changes were made.
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted; chapter 11 matches exactly these 11 stored records.
- Per record: all 11 step lists replaced with the manual's sentences; page added for all 11 (see fault_meta.json).

## 2026-12-03 - Phase 2b brand 61/64: Fronius Primo GEN24 / Symo GEN24 (froniusg24, 7 records) - rewritten from the official support page (Phase 2b)
- Rewrite #38 under the standing approval: the stored step lists were summaries that added phrases the source does not use ("Per Fronius this is for information only", "Case a:", "This happens automatically" and so on). Each record now carries the source's own wording.
- Source: https://www.fronius.com/en-gb/uk/solar-energy/home-owners/contact/support-for-pv-system-owners/support-state-codes-gen24 (the db source URL), section "State Codes - Fronius Gen24". This is Fronius's own web page, not a PDF, so there is no printed page to cite and no page value was added.
- Pages: unchanged at 2244 - a web page has no page number, and inventing one would be a false citation.
- Causes: unchanged at 737. The page gives "Reasons & solutions" as one prose block per code, with no separate cause line, so the cause field stays empty.
- Structure: code 1030's page prints a three-item reason list (a., b., c.) followed by three "Case" instructions. The Case lines are the steps; the a./b./c. list is a cause list, not a remedy, and was not stored as steps.
- Kept verbatim as printed: "To little DC power for feed-in" (1175, the page's own typo), "This is purely for your information - no additional measures are required." with its hyphen, and 1196's "can be ignored" without further qualification.
- Names unchanged pending Amr; no name or code changes were made.
- NOT added (Nov 29 no-new-records rule): the page also lists "994, 995, 996, 997 & 999: Solar.web State Codes" as a heading with no content; it was not added.
- Per record: all 7 step lists replaced with the page's wording. No fault_meta entry for this brand (no page numbers).

## 2026-12-03 - Phase 2b brand 62/64: APsystems DS3 / DS3-L (APAC) (apsystems, 5 records) - rewritten from the official manual + pages (Phase 2b)
- Rewrite #39 under the standing approval: the stored step lists were paraphrases that opened every step with "Per the manual" and added advice the manual does not give ("check with the ECU_APP or the installer EMA portal"). Each record now carries the manual's own sentences.
- Source: https://global.apsystems.com/wp-content/uploads/2025/04/4303019112_APsystems-Microinverter-DS3-series-for-APAC-User-manual_-Rev1.5_2025-03-04.pdf (the db source URL), section 6 Troubleshooting, 6.1 Status Indications and Error Reporting, with 6.2 (ECU_APP) and 6.5 (Technical Support). Printed page = PDF page - 1; the printed page 16 render was checked against the extraction.
- Pages: 2244 -> 2249 (+5). Page values: 16 for the four Operation LED states (6.1.2) and the GFDI state (6.1.3); 16-17 for the startup record, because 6.1.1 is on printed 16 and the "quick red light followed by ten short green LED flashes" note it relies on is 6.5's third point on printed 17.
- Causes: unchanged at 737. The manual gives LED states and troubleshooting tools, not a cause per state, so the cause field stays empty.
- Structure: each LED-state record carries the manual's own status line, then the manual's 6.2 sentence naming ECU_APP as the recommended on-site troubleshooting tool, then 6.5's "Do not attempt to repair APsystems Microinverters. Please contact your local APsystems Technical Support." The GFDI record carries 6.1.3 and the manual's first two safety points; the startup record carries 6.1.1, 6.5's third point and the 6.5 support sentence.
- Kept verbatim as printed: "over 60mins" (no space) in the two fast-flashing states, the "Steady Red – default, DC side ground fault protection" dash, and 6.5's capitalised "AFTER".
- Names unchanged pending Amr; no name or code changes were made. The manual lists no numeric fault codes, which matches the records' empty code field.
- NOT added (Nov 29 no-new-records rule): nothing was added or deleted. The manual's 6.4 reference to an external Troubleshooting Guide is a pointer to another document and was not used as a source.
- Per record: all 5 step lists replaced with the manual's sentences; page added for all 5 (see fault_meta.json, keyed by name: because these records have no codes).

## 2026-12-03 12:55 - Phase 3, increment 1 (evidence in the result card)
- Why: Phase 2b produced 2249 page citations and 737 manufacturer causes, but dbload.js mapped only brand/code/name/category/steps, so none of that evidence reached the user; and "confirmed" results were decided by the match-reason text, which put number-only matches under "تطابق مؤكد".
- What changed: dbload.js selects cause, source_page and model and attaches them to the record; the card shows "السبب من دليل الشركة" plus "صفحة N" (and the page in the source block); the group split is now exact / number-only / approximate, with badges "رقم بس — مش مؤكد" and "تقريبي". No record, code, name or step text changed; no data file touched.
- Tests: cause_page_test.js (new) 13/13 cause blocks, 11/11 pages, 9/9 no-cause records clean, 1/1 number-only query fully badged. Negative control: r194 app.js with the new loader fails 3 of 4 categories; r194 loader cannot run the test (no cause in the payload). search_test.js regression 261/261. ci_checks.py CI OK (1 known warn: 7 source links unreachable by script). Retrieval on 727 queries unchanged: P@1 0.945, Hit@3 1.0, MRR 0.972.
- Not done: no real-phone test; the AI reading path was not touched in this increment.

## 2026-12-03 13:28 - Phase 3, increment 2 (more than one code, low-confidence gate)
- Why: a display can show a main fault code plus a second code, but the reader's extra codes were only listed as text, so the user could not diagnose them without retyping; and a low-confidence read still allowed an immediate diagnosis, which the directive forbids ("no final diagnosis when the evidence is not enough").
- What changed: each extra code gets a "شخّص الكود ده" button that diagnoses that code alone; a low-confidence AI read keeps the confirm button disabled until the user ticks "راجعت الشاشة والنص مطابق لها" or edits the text. High confidence unchanged.
- Tests: ai_multicode_test.js (new) 7/7, negative control on the increment-1 build 3 of 7 fail. ai_error_test.js 10/10, cause_page_test.js 0 failing, search_test.js 261/261.
- Not done: 7-segment specific reading is still not handled beyond the existing contrast retry and the O/0 I/1 S/5 B/8 Z/2 warning; the reader prompt lives in the Worker, which is out of bounds without Amr.

## 2026-12-03 13:45 - Phase 3, increment 3 (D: English coverage)
- Why: in English mode 27 visible UI strings were still Arabic (category names, symptom chips, example queries, install hint, offline bar, skip link, and four sentences with live numbers).
- What changed: 21 dictionary entries added; four live-number sentences handled by pattern rules that keep the numbers (dashboard, analytics, results count, brands/sources footer). No Arabic text of the fault data or the manuals is touched, and no layout or colour change.
- Tests: i18n_cover_test.js (new) 0 unexpected Arabic strings; negative control on 7c5b193 fails with 25. i18n_test.js 10/10.
- Still Arabic by design: the language button and the noscript fallback.

## 2026-12-03 14:03 - Phase 3, increment 4 (E: one less round trip before the first screen)
- Why: dbload.js loaded sqljs.js first and only then fetched the 1.29 MB database, so the first screen paid two network round trips in a row.
- What changed: the database fetch starts immediately and runs in parallel with the sql.js script; the same file, parse and fallback path otherwise. A rejected fetch is swallowed so a failed load still falls back to the old data files without an unhandled rejection.
- Tests: load_order_test.js (new) reads the resource timings - db starts at 102 ms while sql.js ends at 128 ms; negative control on r194 shows the old serial order (db 136 ms after sql.js ended at 104 ms). load_timing medians before and after are 322-380 ms, i.e. unchanged within noise locally; the win is one round trip on a real network.
- Not measured: real phone on 4G. No real device test.

## 2026-12-04 09:10 - Phase 4, increment 13 (CI date defect, ocr_fix_test in CI, seven-segment baseline)
- Defect found (mine): devgen.py stamped the build date with today's date. Reports regenerated on any later day differ from the committed ones, so `ci` fails after midnight (REPORTS STALE on 5fbc4a5, 08:53). Fixed to use the CHANGELOG release date. Negative control: old devgen.py on Dec 4 fails 13/15 with 4 stale files; fixed one gives CI OK and CONSISTENCY OK (2728 records, 64 brands).
- ocr_fix_test.js added to ci-browser-extra; passed in CI on 5fbc4a5 and 8448f8f.
- Seven-segment baseline without real photos: 25 standard glyphs out of 128 segment states; 24 of 25 glyphs have a one-segment neighbour (26 pairs), for example 1/7, 3/9, 5/6, 5/9, 6/8, 8/9, 0/8. Decoder accuracy on synthetic renders: 500/500 clean, 500/500 with blur and noise, 480/500 when lit segments are dim (all misses are the all-lit 8, unreadable, not wrong), 409/500 with a 5% chance that a lit segment fails (20 wrong glyphs, 67 unreadable), 350/500 at 10% (43 wrong, 92 unreadable). Control: a decoder sampling the wrong places scores 0.0000 on clean.
- Not done: nothing here tests the Worker reader or a real photo; the real-photo pass still needs real 7-segment photos or a Worker prompt change.

## 2026-12-04 09:45 - Phase 4, increment 14 (Release 2.167 / r197: seven-segment neighbour digits)
- Why: the synthetic baseline (SEG7_BASELINE.md) shows 24 of 25 glyphs have a one-segment neighbour and that a failing segment turns one digit into another without any warning; the app only offered letter/digit swaps.
- What changed: codeFixes() also tries 1/7, 3/9, 5/6, 5/9, 6/8, 8/9, 0/8, one character at a time, DB-checked, ordered by DB record count then position, cap 3, never applied automatically. Cache inv-v257, footer build 2026-12-04-r197. No new screen text.
- Tests: ocr_fix_test.js 9/9 (4 new); control r196 fails 3 of 9 (the 6823 two-away check passes on both, as it should). search_test.js 0 failing, i18n_cover_test.js 0 unexpected, ai_error_test.js 10/10.
- Not done: this changes only the list of alternatives; it does not change what the Worker reads from a photo, and no real photo was used.

## 2026-12-04 10:50 - Huawei r199 (Release 2.169): 8 records T to V, 2063 fix text completed

- Why: parent decision 10:42 on the read-only Huawei review - upgrade the 8 exact-match records (2004, 2005, 2036, 2038, 2040, 2061, 2067, 2068) with the official page as cited evidence; expand 2063 to the full three-cause table; adopt manual names for 2003/2021/2032/2063 with old names as search aliases; 2105-2107 stay T (not in the official index).
- Stop-condition found and reported (10:44): the card key is brand|code|name (app.js fkey), so renaming a record breaks saved favorites (localStorage invfav, silently dropped when unresolved) and shared #f= card links (not-found message). Parent picked option B at 10:44: rename plus one-time key migration, both paths (invfav read and #f= resolve), additive and idempotent, aliases kept, with controls. Renames + migration = next release (r200).
- What changed in r199: verif.js 8 keys T to V; data.js 2063 steps replaced by the full per-Cause-ID suggestion text, verbatim from the official topic page (automated verbatim check per step, control flags a made-up sentence); fault_meta.json huawei evidence corrected (stale "proposed, not rewritten" sentence; r199 flips recorded). No other record text touched.
- Verification: db_export_js + db_build + db_verify 0 mismatches (2728 records, 64 sources); review_meta --check OK (23 sources); counts V 2701 / A 3 / T 24. Cache inv-v259, footer build 2026-12-04-r199. Reports regenerated in the same cycle.
- Not done: 5 remaining T pages (2077, 2088, 2089, 2103, 2104) fetched for comparison after this lands; exact matches get reported before any upgrade.

## 2026-12-04 11:25 - Huawei r200 (Release 2.170): official names + key migration

- Parent decision 10:44 (option B): rename plus one-time migration covering the favorites read and the #f= resolve, additive and idempotent, aliases kept, controls required.
- Changed: data.js 4 names (+ aliases on 2032, 2063), verif.js 4 keys moved to the new names (T to V, parent approval 11:22, verbatim check passed; 2003 step 2 missing space fixed), app.js FKREN map, fav_migrate_test.js new. Cache inv-v260, build r200.
- Verified: db_verify 0 mismatches; fav_migrate_test all pass; control r199 fails.
- Still open: 5 T pages (2077, 2088, 2089, 2103, 2104) to fetch and compare; exact matches reported before any upgrade.

## 2026-12-04 r201 (Release 2.171)
- Changed: verif.js 5 Huawei keys T to V (2077, 2088, 2089, 2103, 2104), data.js 2088 split decimal repaired, cache inv-v261, build r201.
- Verified: db_verify 0 mismatches; word-for-word check 5 of 5 pass, control r200 fails 2088.
- Counts: V 2710, A 3, T 15.
- Still open: add fav_migrate_test.js to ci-browser-extra (same release).
