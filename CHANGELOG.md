## Release 2.171 (2026-12-04, build r201)

### Huawei SUN2000MB: 5 records T to V, 2088 fix text repaired
Record-by-record comparison of code, name and fix text against the official Huawei Inverter Alarm Reference, SUN2000MB Smart PV Controller (support.huawei.com/enterprise/en/doc/EDOC1100345192, Issue 14, topic update date 2026-07-14), one official topic page per code: 2077 Off-Grid Output Overload, 2088 Abnormal DC protection unit, 2089 EL unit abnormal, 2103 AC Terminal Temperature Abnormal, 2104 DC Terminal Temperature Abnormal. All 5 are exact matches of code and name; fix text is word for word (2104 checked across all 11 cause blocks). Cause text is not part of this check, same gate as the previous release.
Defect fixed first: 2088 stored the decimal in "0.01 A" split across two steps twice ("below 0." then "01 A, ..."). The sentences are rejoined as the official page has them (9 steps to 7). This record moved to V only after the repaired text matched the page.
2105, 2106 and 2107 stay T (not in this edition of the reference).
- Verification column now: V 2710, A 3, T 15, C 0, B 0, N 0 (total 2728). This is a text match against the official page, not a device test.

## Release 2.170 (2026-12-04, build r200)

### Huawei SUN2000MB: 4 names adopt the official wording, saved favorites and shared links keep working

Parent-approved name changes, each taken from the official Huawei Inverter Alarm Reference, SUN2000MB Smart PV Controller (support.huawei.com/enterprise/en/doc/EDOC1100345192, Issue 14) topic page of that code: 2003 DC arc Fault to DC Arc Fault and 2021 AFCI self-check failure to AFCI Self-Check Failure (case only); 2032 Grid Failure to Grid Failed and 2063 Overtemperature to Temperature High (official name adopted). The old name of 2032 and 2063 is kept as a search alias, so a search for the old wording still finds the card. The 4 records move T to V (parent approval 11:22, conditional on code, name and fix text each verbatim against the official page): checked by script against the topic page text; 2021, 2032 and 2063 fully verbatim; 2003 had one missing space after the closing bracket in step 2 (the official page has a space), fixed, otherwise word for word. Evidence: the official topic page of each code under EDOC1100345192.
Why a migration: the card key is brand|code|name, so a rename changes the key that saved favorites (invfav) and shared card links (#f=) resolve by. app.js now maps each of the 4 old keys to its new key when favorites are read (and rewrites the stored list once) and when a #f= link is opened. The map only adds: a new key maps to itself, an unknown key is untouched and still shows the existing not-found message, running it twice changes nothing.
Tests: new fav_migrate_test.js (headless Chrome, local server): favorites seeded with the 4 old keys render the 4 renamed cards 4/4, stored keys migrated 4/4, second load changes nothing 1/1, shared link on each old key opens the right card 4/4, shared link on a new key 1/1, unknown key shows not-found 1/1, old names Overtemperature and Grid Failure still find the renamed cards 2/2. Negative control: the same test on the r199 build fails 4 of 6 original categories (favorites and links on old keys do not resolve to the renamed cards there).
- Verification column now: V 2705, A 3, T 20, C 0, B 0, N 0 (total 2728). This is a text match against the official page, not a device test.

## Release 2.169 (2026-12-04, build r199)

### Huawei SUN2000MB: 8 records T to V, 2063 fix text completed

Record-by-record comparison of code, name and fix text against the official Huawei Inverter Alarm Reference, SUN2000MB Smart PV Controller (support.huawei.com/enterprise/en/doc/EDOC1100345192, Issue 14, topic update date 2026-07-14; HTML doc center, no printed pages). 8 records move T to V, each an exact match of code and name with fix text already verbatim from the official topic page: 2004 DC Overvoltage, 2005 DC in Reverse Polarity, 2036 Grid overfrequency, 2038 Grid Frequency Unstable, 2040 DC Component Overhigh, 2061 Abnormal Grounding, 2067 Faulty power collector, 2068 Battery abnormal. These 8 were already rewritten verbatim from this reference on 2026-12-02; this release changes their verification state only, no text.
2063 (db name Overtemperature, manual name Temperature High): its 3-step shortened paraphrase is replaced by the full per-Cause-ID suggestion text from the official topic page (Cause ID 1-2: ventilation and ambient temperature checks; Cause ID 3: fan airflow or heat-sink blockage). Every new step is verbatim from the official text (automated check: each step, minus its Cause ID prefix, appears verbatim in the topic text; control: a made-up sentence is correctly flagged). The record name is unchanged in this release; the approved rename to the manual wording lands in the next release together with a saved-favorites key migration, so no saved favorite or shared card link breaks silently.
2105/2106/2107 are not in this edition of the reference at all: they stay T with their existing scope note, unchanged.
Review metadata corrected: the huawei evidence note in fault_meta.json still said the 2026-12-02 fix-text rewrite was only proposed; it now records what was actually done.
Method: record-by-record text comparison with the official manual; category is the app's own grouping; no device test.
- Verification column now: V 2701, A 3, T 24, C 0, B 0, N 0 (total 2728). This is a text match against the official page, not a device test.

## Release 2.168 (2026-12-04, build r198)

### Search: series-named queries order the matching series first

When a query matches several brand entries that share a code (for example a one-phase and a three-phase series of the same maker), the cards are now ordered with the series whose full name appears in the query first. This is a tie-break of 0.001 added to the score only when more than one brand matches. Nothing is filtered, no card is dropped, no automatic choice is made: both family members stay on screen. No new text in the app.

Numbers (synthetic code lookup, real headless Chrome, n=727, every third short-code record, source full name plus code, no brand filter): Hit@3 1.0 before and after (the headline); P@1 0.945 to 0.975; MRR 0.972 to 0.988. Not top-1 before: 40, after: 18. The 18 left (Deye US 7, GoodWe hybrid 4, SMA 5, Axpert 2) are genuinely shared codes across sibling series and stay at rank 2 on purpose. This is a tie-break gain on series-named queries, not a free-text or real-photo accuracy claim.

Tests on this build: search_test.js 0 categories failing, ocr_fix_test.js 9/9, ai_error_test.js pass, i18n_cover_test.js 0 unexpected Arabic strings. Negative control: the r197 build gives P@1 0.945 on the same 727 queries.

## Release 2.167 (2026-12-04, build r197)

### Phase 4: seven-segment neighbour digits in the photo-read alternatives

The confirm screen already offered database codes one letter/digit swap away (O/0, I/1, S/5, B/8, Z/2). It now also offers codes one digit away along the seven-segment confusions: 1/7, 3/9, 5/6, 5/9, 6/8, 8/9, 0/8. Same rules as before: one character at a time, never combined; every offered code exists in the database; nothing is substituted by itself (the card keeps the text as read and the text box stays editable); at most 3 buttons, ordered by how many database records carry that code, then by position. No new wording was added to the screen.

Tests: ocr_fix_test.js 9/9 on this build (5 old checks plus: 0107 offers 0101; 219 offers 215 (2 records) before 213 (1 record); 5099 has 5 neighbours and shows the first 3; 6823 is two digits from 5023 and offers nothing). Negative control: the r196 build fails 3 of 9 (0107, 219, 5099 offer nothing) and passes the other 6. search_test.js 0 failing, i18n_cover_test.js 0 unexpected, ai_error_test.js 10/10.

## Tooling note (2026-12-04, no app change, no version bump)

- devgen.py: the build date stamped into dev-data.json, current_status.json, CURRENT_STATUS.md and db_quality_current.json came from today's clock, not from the release entry above. A CI run on a later day than the release regenerated different reports and the `ci` check failed with REPORTS STALE (seen on 5fbc4a5 after midnight). It now uses the date of the newest release entry. Control: the old devgen.py fails check 13/15 on a different day, the new one reproduces the committed reports.
- ci-browser-extra now also runs ocr_fix_test.js (5/5).
- New seg7_baseline.py, seg7_baseline.json, SEG7_BASELINE.md: a synthetic seven-segment baseline (25 glyphs, fixed seed). It is not a test of the Worker reader or of real photos. `python3 seg7_baseline.py --check` runs in the `ci` workflow.

## Release 2.166 (2026-12-03, build r196)

### Phase 4: one-tap DB-verified code alternatives on the photo read

When the AI reads a code that is not in the database, the confirm screen now offers alternatives that already exist in the manual database, built only from single letter/digit confusions the app already warns about (O/0, I/1, S/5, B/8, Z/2). Nothing is substituted automatically: the card keeps showing the text as read, each alternative is a button the user taps, and every offered code is checked against the database first, so no code is invented. Example from real data: a read of O90008 offers 090008 (both are checked against the DB).

Tests: ocr_fix_test.js 5/5 on this build with the worker replies faked (misread offers the DB code, the card keeps the raw text, tapping the fix moves the confirm to the DB code, an existing code offers nothing, an unknown code with no DB neighbour offers nothing); the r194 build fails the first check. i18n coverage: 0 unexpected Arabic strings in English mode. ai_error_test.js 10/10 unchanged.

# Changelog

Newest first. A line is added only for a real change that was tested. Older session notes: INVERTER_FIX_CHANGELOG.md.

## Release 2.165 (2026-12-03, build r195)
Phase 3 of the owner's directive, first increment: the evidence built in Phase 2b now reaches the card, and the result grouping is decided by evidence instead of by the match-reason text. (1) dbload.js now reads cause, source_page and model from inverterfix.db and passes them to the app; the card shows "السبب من دليل الشركة" with the manual page ("صفحة N"), and the page number also appears in the source block. A record with no cause shows no cause block - nothing is invented or carried over. (2) A result is grouped under "تطابق مؤكد" only for an exact code match or an exact fault-name match with a known brand; a number-only match gets its own group ("الرقم مطابق، الحروف مش مؤكدة") and the badge "رقم بس — مش مؤكد"; similarity and Arabic-word matches keep the approximate group and now carry a "تقريبي" badge. No text, layout or colour change to the existing cards beyond the new cause block and the badges.
- Method: new cause_page_test.js (headless Chrome, local server, database loader path only): 13/13 sampled records show their manufacturer cause, 11/11 show the manual page, 9/9 records without a cause show none, 1/1 number-only query has every card badged. Negative control: the same test against the previous app.js (with the new loader only) fails 3 of 4 categories (0/13 cause, 0/11 page, 0/1 badge); against the previous loader it refuses to run because no record carries a cause. search_test.js regression on this build: exact 122/122, name-only 69/69, negative 10/10, cross-brand 60/60.
- Also in this build (Phase 3, increment 2): the AI reading card now handles more than one code on the same display - every extra code the reader reports gets its own "شخّص الكود ده" button that diagnoses that code alone, instead of only being listed. And a low-confidence read no longer allows a diagnosis straight away: the confirm button stays disabled until the user ticks "راجعت الشاشة والنص مطابق لها" or edits the text themselves. High-confidence reads behave exactly as before.
- Method (increment 2): new ai_multicode_test.js (headless Chrome, worker replies faked by request interception, nothing real sent): 7/7 checks - review card shown, extra-code button present, confirm disabled under low confidence, enabled after ticking, choosing the extra code diagnoses it, high confidence not gated, no JS exception. Negative control on the increment-1 build (d39fe09): 3 of 7 fail. Regression on this build: ai_error_test.js 10/10, cause_page_test.js 0 failing, search_test.js 261/261.
- Also in this build (Phase 3, increment 3, part D): English mode now covers the whole visible UI. 21 strings that stayed Arabic were added to the dictionary (category names in the browse filter, the Arabic symptom chips, the example queries, the iPhone install hint, the offline bar, the skip link, the AI-read button, the brand-link button, the Arabic-typing hint), and the four sentences that carry live numbers (dashboard line, analytics line, results count, brands-and-sources footer) are translated by pattern rules that keep the numbers. The only Arabic left in English mode is the language button and the noscript fallback.
- Method (increment 3): new i18n_cover_test.js (headless Chrome, English mode, walks every tab and the open analytics panel, ignores fault cards and manual text): 0 unexpected Arabic strings, PASS. Negative control on the increment-2 build (7c5b193): 25 unexpected strings, FAIL. i18n_test.js 10/10 unchanged.
- Also in this build (Phase 3, increment 4, part E): the fault database download now starts at the same time as the sql.js script instead of after it, so the first screen no longer waits for two network round trips in a row. Nothing else about the loader changed: the same file, the same sql.js parse, the same fallback to the old data files if the database cannot be loaded.
- Method (increment 4): new load_order_test.js reads the browser resource timings and asserts the inverterfix.db request starts before sql.js finishes: on this build db starts at 102 ms while sql.js ends at 128 ms (parallel), the app loads 2728 records with 737 causes. Negative control on r194: db starts at 136 ms after sql.js ended at 104 ms (serial), FAIL. End-to-end database-ready time is unchanged within noise on a local server (median 322-380 ms across rounds, before and after); the saving is one round trip, which shows on a real network, not here.
- Verification column unchanged: V 2693, A 3, T 32, C 0, B 0, N 0 (total 2728). This is a text match against the official page, not a device test.

## Release 2.164 (2026-12-02, build r194)
Owner report (13:19, screenshot from his phone on the live site): the result-card action buttons render as narrow vertical columns with letters stacked, a full-height green WhatsApp bar, and overlapping text ("واتساب لينك الكارت"). Cause found: two "design system v2" rules at the end of style.css (.cacts{flex-wrap:nowrap} and .cacts .sharebtn/.linkbtn flex basis 110px) silently override the r15 mobile fix (flex-wrap:wrap, basis 140px) by source order. With nowrap, opening the ... menu cannot wrap to its own line, so the single flex line stretches both buttons to the menu's full height and squeezes them below one word per line. Fix: three corrective rules appended at the end of style.css restoring the approved r15 layout exactly - wrapping row, 140px basis, opened menu takes its own full row. No HTML, text, colour or size change: this restores the layout he last approved, it does not redesign it.
- Method: reproduced on the live site in emulated 360x740 touch phone (headless Chrome, not a real phone): broken state measured (.cacts 299x346, buttons 67x346, letters stacked), then the same emulation against the fixed build (.cacts row 44px tall, buttons 146x44, menu on its own full row, menu buttons 147x44). Negative control: the fix rules removed again reproduce the broken numbers. Phone-size before/after screenshots, dark and light, taken and attached to the report.
- Verification column unchanged: V 2693, A 3, T 32, C 0, B 0, N 0 (total 2728). This is a text match against the official page, not a device test.
- Also in this release from the ongoing database work (already verified on dev, all CI green): model + manual page evidence added for 5 more brands from official manuals only (KOSTAL 129, ZCS 1-phase 125, ZCS 3-phase 121, SolarEdge 119, SMA Sunny Island 110; SOFAR 139 went in earlier). No record deleted, no value invented; cause left empty wherever the manual has no separate cause column.

## Release 2.163 (2026-12-02, build r193)
Owner rejected 2.162 at 09:39 before it merged: "I told you, back exactly like the first, and change ONLY the horizontal bar's colour." PR 175 was closed unmerged; 2.162 never went live. This release does exactly what he asked: the tab bar is restored identical to live 2.160 in every property - emoji icons, brand-green 42 px bead sticking out 9 px, 68 px bar, 24 px socket, .32 s slide with the original overshoot, 44 px header buttons on phones, original colours and shadows. The one and only change is the bar's background colour, now its own variable --tabbarbg: #1a3329 deep green in dark theme (clearly distinct from the #0d1512 page background) and #ffffff in light. Everything else in style.css and index.html is byte-identical to 2.160 except this variable. No 2.161 element remains in the tab bar: the SVG icons, gold bead, smaller sizes and faster timing are all reverted.
- Method: style.css and index.html taken from the exact 2.160 merge commit (0bfafa2) by git checkout, then the single --tabbarbg edit applied; verified by git diff that the only differences from 2.160 are the new variable and its one use. Pixel check: side-by-side phone-size screenshots of this build vs a clean 2.160 checkout, dark and light, confirm the tab bar is identical except the bar fill. nav_anim_test.js is the 2.160 file again (94 checks) and passes 94/94 on this build. i18n_test.js 10/10. Emulated 390x844 touch phone in headless Chrome, not a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.162 (2026-12-02, build r192) - NOT RELEASED: owner rejected it at 09:39 for keeping 2.161 elements (SVG icons, gold bead) he had not asked to keep; PR 175 closed unmerged, never live. Kept here as an honest record of the mistake.
Owner feedback (09:24, reply to the 2.161 recordings, then 09:25 clarification replying to his own 2.159 screenshot): "رجعة زي مكان الأول بس خلي لون الشريط الأفقي إلي بتتحرك علية الدائره مختلف عن الخلفية" - put the tab bar back like it was before, but make the horizontal bar the bead slides on a colour distinct from the page background. Changes: the 2.159 geometry is restored exactly (bar 68 px, bead 42 px sticking out 9 px, 24 px socket); the bar is now its own variable --tabbarbg, #1a3329 deep green in dark (clearly distinct from the #0d1512 page background) and #ffffff in light. Kept from 2.161, unchanged: the SVG line icons, the 36 px header buttons, the snappy .22 s slide, and the gold bead he picked (#ffc233 dark / #e69a00 light). Texts, RTL, five tabs, tap targets and the label rule unchanged.
- Method: nav_anim_test.js back to the 2.159 size ranges (94 checks: bead 40-44 px, about 9 px above the bar, 24 px socket, icon centred, slide + reduced-motion + LTR, language-toggle re-centre). i18n_test.js 10/10 on the build. Negative control: the restored size checks fail against 2.161 (38 px bead, 8 px). Emulated 390x844 touch phone in headless Chrome, not a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.161 (2026-12-02, build r191)
Owner feedback from his real phone (09:02, screenshot): "مش عايز الايقونات كبيرة كدا وشريط التابات تقيل بردو لسة عايز اغيرة لونة أخلية بلون مميز" - the icons are too big, the tab bar still feels heavy, and he wants its colour changed to a distinctive one. Changes: (1) the five tab icons are no longer colour emojis (which his phone renders oversized and inconsistent) but consistent inline SVG line icons, 22 px, stroke 1.75, currentColor, identical on every phone; (2) lighter bar: height 68 to 62 px, bead 42 to 38 px sticking out 8 px, slide .32 s to .22 s with a milder overshoot, lighter bead shadow; (3) header buttons are 36 px again on phones (a small-screen media rule had re-enlarged them to 44 px); (4) the tab accent is now a variable pair --tabacc/--tabtxt. He was shown two options (gold vs teal, dark and light, phone-size shots) and picked gold: bead #ffc233 in dark, #e69a00 in light, icon #241a00 both, active label in the accent. Green theme, five tabs, texts, RTL, tap targets and the label rule unchanged.
- Method: nav_anim_test.js updated (94 checks: bead 36-40 px, about 8 px above the bar, 22 px socket, icon centred in the bead, slide present and absent under reduced motion, LTR mapping, plus the 2.160 language-toggle re-centre checks). i18n_test.js 10/10 on the build. Negative control for the size/motion checks: they fail against live 2.160 (42 px bead, 9 px, .32 s). Emulated 390x844 touch phone in headless Chrome, not a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.160 (2026-12-02, build r190)
Owner report relayed by the parent at 08:31: the Arabic/English switch "doesn't respond", and dark/light mode too. Reproduced on live 2.159 in an emulated 390x844 touch phone: both toggles did flip state, but three real defects made the language switch look dead. Fixes: (1) Content rendered after the switch stayed Arabic - the translation pass only ran on the nodes present at toggle time and window.__i18n was never called after dynamic renders; a MutationObserver now re-runs the translation pass (debounced, converges because translated text has no Arabic) so anything rendered while English is active comes out translated. (2) The high-voltage warning never translated because its text starts with an emoji and the prefix match required position 0; the match now ignores leading emoji/punctuation, and the English warning keeps the warning sign. (3) After the direction flip the tab bead stayed at its old physical position and sat on the wrong tab (286 px off on the home tab); the bead is now re-centred after every language or font-size switch. The dictionary also grew by the visible blocks that were never covered: category tiles, brand chips header, onboarding, dashboard and analytics headings, favourites empty state, recent-searches row, compare bar, warning collapse button, "no results", share-link card note, and the font/consent toasts. Theme toggle needed no fix (verified flipping dark/light/dark with no errors); the dark theme already had overrides for the severity colours. Still Arabic in English mode, honestly: dashboard sentences with live numbers, brand names, the fault data itself (codes, names, steps stay as in the manuals), and the favourites heading counter suffix.
- Method: new i18n_test.js (10 checks at 390x844 touch emulation: theme flips both ways, dir flips, warning/category/chips/onboarding translated, bead re-centred after language and font switches, dynamically rendered browse steps translated, Arabic restore). Negative control against live 2.159: 7 of 10 fail. nav_anim_test.js gained two language-toggle checks (94 total); against live 2.159 the bead re-centre check fails with dx=286.2 px, on 2.160 all 94 pass. Emulated phone in headless Chrome, not a test on a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.159 (2026-12-02, build r189)
Owner feedback on 2.158 from his phone (07:25, screenshot, dark theme, Chrome Android): the bead was too big and the motion too heavy ("انت مخليها كبيرة كدا لية وتقيلة في الحركة"). He had already asked before not to make the bubble big. Changes, same meniscus design kept (socket cut in the bar's top edge, bead in it, both slide together): the bead is 42 px (was 60) and sticks out only 9 px above the bar (was 30); the socket is 24 px (was 33); the slide is a snappy .32 s (was .5 s) with a lighter overshoot; the bar background is now solid instead of a 16 px backdrop blur, so the slide only pays for the bead transform plus a cheap solid-fill mask repaint, and scrolling no longer re-blurs behind the bar on every frame. Green theme, texts, five tabs, RTL, tap targets and the label rule unchanged.
- Method: nav_anim_test.js updated (92 checks: bead 40-44 px, about 9 px above the bar, socket --nx still tracks the bead, icon centred, only the active label visible, slide and reduced-motion and LTR as before). Negative control: against live 2.158 it fails 21 checks (the size and protrusion ones). Performance measured with headless Chrome at 4x CPU throttling, per-slide rAF frame gaps over 6 slides: 2.158 live p95 34-113 ms, worst 295 ms on a content-heavy tab switch; 2.159 p95 17-112 ms, worst 368 ms on the same content-heavy switch - the bar slide itself shows no dropped frames in either, the heavy windows are the tab content renders, which are unchanged; the real wins are structural (no backdrop blur, shorter animation, smaller mask). Emulated phone in headless Chrome, not a test on a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.158 (2026-12-02, build r188)
User request relayed by the parent at 07:03 with a reference video (reel 'MENISCUS - HTML CSS JS' by Code & Chill): make the tab bar exactly like the video. The bottom tab bar now matches the meniscus design: the bar's top edge has a circular socket cut into it at the active tab (a masked radial cutout in the bar's background layer, 33 px radius) and a 60 px green bead sits in the socket, half above the bar (30 px), holding the active icon; the socket and the bead slide together to the tapped tab with the same easing. Inactive tabs are plain centred icons; the active tab's label shows inside the bar under the bead, as in the video. Green theme, texts, five tabs, RTL and tap targets unchanged. Position is set in physical pixels from the tapped button's box, so RTL and LTR both map exactly, and it is re-measured on resize and load. With reduced motion the bead and socket jump without sliding. Browsers without @property (registered custom property) show the socket jumping while the bead still slides; no other degradation.
- Method: nav_anim_test.js rewritten (92 checks at 390x844 touch emulation: bead centre equals active tab centre for all five tabs, bead about 60 px and about 30 px above the bar, bead bottom inside the socket, icon centred in the bead, the skin has the socket mask and --nx tracks the bead, only the active label is visible, bead mid-way shortly after a tap, no slide with reduced motion, same mapping with dir=ltr). Negative control: the same test against live 2.157 fails all 92 checks (no socket, no bead layer). Emulated phone in headless Chrome, not a test on a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.157 (2026-12-01, build r187)
Data documentation only, no app or UI change. Directive items 3 and 4 (parent 15:48, after Amr said to finish the task): source_meta.json now carries source-level review fields for 23 of the 64 sources: review_release, review_date (the date of that CHANGELOG release), review_section (the manual section, table or page as recorded in that release's entry, quoted verbatim) and review_scope. Nothing is per record: no per-record page, model, cause or last-verified date was added, and the other 41 sources stay empty because their CHANGELOG entries do not record a section. New review_meta.py --check (CI item 17) fails if a stored value is not found in the CHANGELOG block of its release; negative control: changing one section text to a value not in the entry makes it fail (rc 1), the real file passes.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). V means a record-by-record comparison of code, name and fix text with the official manual; category is the app's own grouping; no device test.

## Release 2.156 (2026-12-01, build r186)
User feedback relayed by the parent at 14:59 after trying 2.155 on his phone (dark theme, favorites tab, bubble circled): the raised bubble was too big. Change: the bubble is now 40 px (was 52 px) and sits lower (about 9 px above the bar, was 20 px); the active icon is smaller and centred in it. Same slide animation, colours, RTL and reduced-motion behaviour.
- Method: nav_anim_test.js updated (52 checks: margin above the bar now 4 px, plus a new size check that fails against 2.155) and run on an emulated 390x844 touch phone, not on a real device. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.155 (2026-12-01, build r185)
User request relayed by the parent at 14:31 (reel 'Navigation tabs V2', the middle bar): the bottom tab bar now has one filled circular bubble that slides to the tapped tab and holds the active icon, raised above the bar; the other tabs are plain icons. Green theme, RTL, five tabs, labels and tap targets are kept. With reduced motion the bubble moves without sliding. Found while testing: in the first draft the first tap after opening the app did not animate; fixed by setting the starting position at load.
- Method: new nav_anim_test.js (42 checks at 390x844 touch emulation: bubble centre equals active tab centre for all five tabs, bubble sticks out above the bar, icon inside the bubble, bubble is mid-way shortly after a tap, no slide with reduced motion, same mapping with dir=ltr). It fails against 2.154 (no bubble). This is an emulated phone in headless Chrome, not a test on a real phone. Category names are the app's own grouping.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.154 (2026-12-01, build r184)
User decision relayed by the parent at 14:00: remove the footer button that cleared the remembered photo and message consent. Removed from the app screens: that button. The consent logic is unchanged: accept once still sends only after the choice, accept and remember still stores the choice. Consequence: a remembered consent can now only be withdrawn by clearing the browser's site data for this site. ai_consent_test.js updated: check 13 now requires that the button is absent while the stored choice still works, check 14 clears site data and requires 0 requests again. Negative control: the same test against 2.153 fails check 13 (13/14). Method: automated browser test with the AI worker answer stubbed. No device test; not tested on a real phone.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.153 (2026-12-01, build r183)
Found by the public-photo test (user request 12:48, parent decision 13:22): when a photo is read and the brand is left on 'not sure', a code that exists under another brand showed that brand's fault card. Two of five public fault photos (EG4 6500EX code 61 and EG4 3000W code 20; EG4 is not among the app's sources) were shown Studer Xtender cards. Change: in the photo flow, if no brand is chosen and the text matches faults, no card is shown; the user first picks a brand (only the brands that match are offered) or taps that the device brand is not in the list, which gives a plain no-match result. A brand chosen up front behaves as before. No text notes added to the app; the new step is a brand choice. Test: brand_gate_test.js (EG4 61 and EG4 20 cases, 7 checks, added to the ci-browser-extra workflow), with a negative control: the same test run against 2.152 fails 3 checks. Method: automated browser test with the AI worker answer stubbed; the live re-run with real photos is reported separately. Category is the app's own grouping; no device test; not tested on a real phone.
- Owner credit (user decision 13:36 and 13:37, relayed by the parent): LICENSE (all rights reserved, Eng. Amr Abdelhamid), copyright header in app.js, sw.js, style.css and index.html, author and copyright meta tags, README with owner name, and one footer line in the app: (c) 2026 Eng. Amr Abdelhamid. This is the only owner-related line in the UI. Data files and tools carry no header yet.
- Verification column unchanged: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test.

## Release 2.152 (2026-12-01, build r182)
Second pass of the owner no-notes rule (parent 12:45), after the 2.151 screenshots still showed status text. Removed from the app screens: the footer status line that showed online state, the number of cached files and the service worker cache name; the footer line with the number of faults and sources; the sentence 'reading needs internet' in the photo tips. Checked and kept as working controls or messages: the button that forgets the remembered AI consent choice (it is how a user withdraws the remembered consent, part of the approved consent flow, tested by ai_consent_test.js), the offline banner shown only while the phone is offline, the sources list, the database dashboard tab, error messages shown after a failed action, the high-voltage safety text. Data and database unchanged (2728 records). Method: automated headless-Chrome checks and file comparison; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.151 (2026-12-01, build r181)
Owner instruction relayed by the parent at 12:03: no limit, disclaimer, test or status notes inside the app. Removed from the app screens: the debug trace line under the photo result, the connection-test button, the build label in the footer (kept in the page source, hidden, because the update and consistency checks read it), the footer sentence about offline use, the word (experimental) on the AI assistant heading, the disclaimer line on the report card, the approximate-translation notes, the may-be-wrong sentences on the review card and the approximate-estimate note in the sort option. Kept as working text, not notes: the heading of the approximate-match group (directive 5.3), the approved AI photo consent notice, the brand-mismatch card, and the high-voltage safety warning (no change to its safety content; only its first sentence, the disclaimer, was removed). The close button of the first-run card grew from 28 to 32 px (emulated-phone warning). mobile_emul_test.js added: emulated 360x640 Android, 390x844 iPhone and 768x1024 iPad, real touch taps on 5 tabs, typed search, photo upload with the consent notice, orientation change, offline reload; live r180 run 72/72 PASS with 1 WARN (the 28 px button, now fixed). Real update test r180 to r181 5/5 PASS. Data and database unchanged (2728 records). Method: automated headless-Chrome emulation on the live site; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.150 (2026-12-01, build r180)
Source metadata: manual version added for two more sources from the printed PDF cover, read with pdftotext from the official URL in the sources table on 2026-12-01: Hoymiles (cover line "Region: Europe V202403", version V202403, no separate date) and KSTAR (cover line "202409 Ver:2.0", version 2.0, date 202409). Sources with a manual version 35 of 64 (1633 of 2728 records), with a manual date 24 of 64, with at least one 47 of 64. Eleven PDF sources were opened; the other eight (GoodWe, SolaX, Delta, KACO, CPS, Megarevo, Solinteg, Alpha ESS) print no manual version on a readable page, Felicity's file could not be read as a PDF, and the 8 web-page sources (SMA x4, Fronius x2, Victron, Tigo) have no document version, so those 17 stay empty. Nothing was guessed. ci_checks item 16 checks each new value against its cover quote. Database rebuilt from the same records (2728, 64 sources, db_verify 0 mismatches). RELEASE_PROCEDURE.md added: the release steps with commands, in the repo. Real update test old r179 to new r180: 5/5 PASS, exit 0, including offline. Ruleset note: since 2026-12-01 11:30 the ruleset "main requires CI" requires ci, browser, ui and extra (user approved 02:28 "خلية اجباري ونفذ"); verified on a test PR (merge button disabled while only extra was running, enabled when it passed; PR closed unmerged). Method: record-by-record comparison against the official manual, not device testing; category is the app own grouping; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.149 (2026-12-01, build r179)
Fixed sw_update_test.js always returning success despite failed assertions. Same-build negative control exits 1; genuine update and offline test 5/5 exits 0; missing arguments rejected, directory with spaces passes. Unique temporary directory and file-copy API replace shell-interpolated paths. No workflow or ruleset change in this release; pending extra-check ruleset approval save still awaits email verification. No app/data change. Method: automated browser scenario and negative control; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.148 (2026-12-01, build r178)
db_verify.py now checks UID, model/cause/page, model_confirmed, review method, source version/date/basis and schema version, in addition to original fields. Before fix a fabricated model in a temporary DB passed unnoticed. Clean plus ten corrupted-copy regression controls now pass 11/11 and run in CI. Production DB unchanged. Method: field comparison against build inputs plus negative controls; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.147 (2026-12-01, build r177)
generate_reports.py --with-retrieval now measures synthetic retrieval in local Chrome and preserves previous runs. Fast check rejects stale input fingerprints. 727 queries: P@1 .945, Hit@3 1.0, MRR .972, 0 missing. Early harness misses caused by app/worker readiness preserved as historical, not app defects. Item 2.2 remains partial: no handwritten set A or photo/free-text measurement. No data change. Method: real page synthetic queries, no AI; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.146 (2026-12-01, build r176)
Added generate_reports.py as one entry point for five current reports. Its --check mode regenerates in isolation and rejects stale content without overwriting it; CI previously ran report_gen.py first and could repair a tampered report before comparison. Negative control: +1 records_js rejected with exit 1, restored output passes. Retrieval measurements remain separate, so item 2.2 stays PARTIAL. Corrected stale row 10 wording about tests already in CI. No app logic or record changed. Method: generation comparison and negative control; category is the app own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.145 (2026-12-01, build r175)
Documentation only, no app or data change. Checklist row 7 now records the GitHub results of workflow ci-browser-extra: first run failed on a test timing problem (fixed in 2.144), then push and pull_request runs passed all four tests. Method: GitHub check-run status read through the API; category is the app's own grouping; there is no device test; V meaning relayed by the parent at 19:46 after Amr answered 1; V stays 2690.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.144 (2026-12-01, build r174)
Test fix only, no app or data change. The first GitHub run of ci-browser-extra failed in xss_test.js (detector canary, 11/12) because the test acted before the page finished loading on the slower runner. xss_test.js, hostile_file_test.js and ai_error_test.js now wait for the page and fault list to load. Local runs: xss 12/12, hostile 36/36, ai_error 10/10. Method: automated tests; category is the app's own grouping; there is no device test; V meaning relayed by the parent at 19:46 after Amr answered 1; V stays 2690.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.143 (2026-12-01, build r173)
Added the workflow ci-browser-extra (.github/workflows/ci-browser-extra.yml), approved by Amr via the parent at 00:47. It runs xss_test.js, hostile_file_test.js, ai_error_test.js and perf_test.js (smoke only) in headless Chrome on GitHub. It is not a required check; the ruleset (ci, browser, ui) is unchanged. Local runs before upload: xss 12/12, hostile 36/36, ai_error 10/10. No app or data change. Method: automated tests; category is the app's own grouping; there is no device test; V meaning relayed by the parent at 19:46 after Amr answered 1; V stays 2690.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.142 (2026-12-01, build r172)
Documentation only, no app or data change. Seven source URLs that the CI script cannot download were re-read with a different fetch method and compared by code presence in the official text (not a full text comparison): Sigenergy 45/45, SolarEdge 119/119, Enphase 5/5 (date June 16, 2020 matches), Tigo 25/25. Schneider and Sol-Ark could not be verified (text cut) and Huawei is unreadable. Method: code presence check; category is the app's own grouping; there is no device test; V meaning relayed by the parent at 19:46 after Amr answered 1; no V status changed (V 2690).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.141 (2026-11-30, build r171)
Added ai_error_test.js (headless Chrome, worker replies faked, nothing real sent): rate_limited, daily_limit, too_large, bad_type, not_configured, network failure, non-JSON 502, upstream_error 500 and an unreadable photo each show their own Arabic message, no JS exception, page stays usable; a good reply shows the review card. 10/10 PASS, no app change. Method: automated headless test; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.140 (2026-11-30, build r170)
Added bump_version.py (one-run version bump of sw.js cache and footer build label, refuses a second run), devgen.py (generates dev-data.json) and the missing make_hostile_files.py (named in 2.138 but never uploaded) to the repo. devgen output is unchanged except the time stamp. Also corrected the release date label of 95 changelog entries and 94 test-report headings from 2026-11-29 to 2026-11-30: my release script had written a fixed 2026-11-29 for every release; the new date is the Cairo date of the first commit that added each entry (git history). Method: running the scripts and comparing output, git log; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.139 (2026-11-30, build r169)
report_gen.py now writes db_quality_current.json from inverterfix.db: counts, per-source records and verification, field fill (model, source_page, cause 0 of 2728; review_method 2690), 5 duplicate source+code pairs, manual version 33 and date 23 of 64 sources. consistency_check.py fails if it disagrees with the data (negative control: tampered total flagged). The old db_quality_report.json (2026-11-27) stays unchanged as HISTORICAL. Method: generated from the DB; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.138 (2026-11-30, build r168)
Added hostile_file_test.js and make_hostile_files.py (36 checks, headless Chrome, worker requests intercepted). Found that with consent given, files the browser cannot decode as an image (empty, text or html renamed .jpg, corrupt jpg, svg renamed .png, huge-dimension png, odd file names) were uploaded to the AI worker unchanged. Fixed: such files are not sent, the user sees the existing image-not-supported message. A valid image is still sent once. Method: automated headless test; category is the app's own grouping; there is no device test; no fault record changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.137 (2026-11-30, build r167)
Privacy review of the shipped code (PRIVACY_REVIEW.md). Found that the consent dialog did not mention the anonymous usage ping (random device ID plus open/diag event) sent after accept and remember, and that the forget button left the stored device ID. Fixed: the dialog now says it in Arabic and English, and forget also deletes the ID. ai_consent_test.js 14/14 passes. Method: code read and automated headless test; category is the app's own grouping; there is no device test; no fault record changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.136 (2026-11-30, build r166)
perf_test.js now prints the 6 slowest queries. In 2 more runs the slowest searches (139-183 ms) are no-brand nonsense queries that scan all 2728 records and find nothing; the slowest real query was sungrow 002 at 85-98 ms. Method: automatic timing run, desktop headless, local server; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.135 (2026-11-30, build r165)
Added perf_test.js and measured search time and JS heap in headless Chrome on a local server (3 runs, 308 searches each): search p50 7.4-9.2 ms, p95 25.9-34 ms, max 160-205 ms; heap 6.5-7.4 MB after load, 10.6-11.5 MB after the searches. Desktop headless only, not a phone, no network. Method: automatic timing run; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.134 (2026-11-30, build r164)
Corrected stale checklist row 7: UI JS errors (item 11) already run in CI through ui_matrix_test.js in the required ci-browser-ui workflow (green on the PR 145 head). Note text in ci_checks.py updated. Method: reading the workflow files and the GitHub run results; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.133 (2026-11-30, build r163)
Corrected the 2.132 retrieval finding: the 4 queries that returned nothing (solplanet 6, saj 1, saj 4, saj 7) were a test artifact (source full name with other digits before a single-digit code), not an app defect; typed as saj 1 etc. the right record is returned. New measured numbers on 727 queries: P@1 0.945, Hit@3 1.0, MRR 0.972, 0 not found. Method: automatic search run only; category is the app's own grouping; there is no device test; no record or app logic changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.132 (2026-11-30, build r162)
Regenerated retrieval_metrics.json from a real headless Chrome run of the app's own main search (retrieval_metrics_gen.js, brand name + code, every 3rd coded record, 727 queries): P@1 0.939, Hit@3 0.994, MRR 0.967, 4 not found (single-character numeric codes: solplanet 6, saj 1, saj 4, saj 7), logged as an open defect. Method: automatic search run only; category is the app's own grouping; there is no device test; no record changed (V 2690 stays, comparison V meaning relayed by the parent at 19:46 after Amr answered 1).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.131 (2026-11-30, build r161)
Manual version now on 33 of 64 sources (1562 records) and manual date on 23 of 64 sources (990 records), 45 sources with at least one. New values come from the PDF cover pages (anern, hypones, afore, steca, read with pdftotext on 2026-11-30) or the URL file name (sungrow). ci_checks.py item 16 checks each value against its stored evidence; a test with 3 invented values flagged all 3. One candidate (Hoymiles V1.4) was rejected because it labels an installation map sheet. Per-record model, page and cause remain empty. Method: comparison of each value with its evidence; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.130 (2026-11-30, build r160)
Added manual version (28 of 64 sources, 1374 records) and manual date (21 of 64 sources, 878 records) to the sources table (DB user_version 3, file source_meta.json). Values are copied only from the doc text already stored for each source; ci_checks.py item 16 fails if a value is missing from that text (negative control run: an invented value for SMA was flagged). The values were not re-read from the PDFs in this release. Per-record model, page and cause remain empty. Method: comparison of each value with the stored doc text; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.129 (2026-11-30, build r159)
search_test.js, load_timing.js and sw_update_test.js now wait up to 30 s for Chrome's debug port (was 12 s). A push run of ci-browser failed once on the runner with a start-up TypeError while the pull-request run on the same commit passed; with the new CI gate that blocked PR 140 until the job was re-run. Cause identified from the job log; the fix is not provable by a single run, only by future CI results. Row 2.7 note updated with the observed block. No app code change. Method: manual review of logs and settings; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.128 (2026-11-30, build r158)
A GitHub ruleset (id 28414612, Active) now requires the checks ci, browser and ui to pass before a pull request merges into main, so Pages publishes only checked code. Checked on the GitHub page and in the public rules API. Row 2.7 of DIRECTIVE_CHECKLIST.md is PASS (with limit): a blocked merge was not yet observed. No app code change. Method: manual review of settings and API output; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.127 (2026-11-30, build r157)
dev.html now shows the last ci_checks.py run (time, base commit SHA, pass/warn/fail counts) read from ci_last_run.json, which ci_checks.py writes. Row 11 of DIRECTIVE_CHECKLIST.md set to PASS (with limit): the file is from the run made before publishing, not a live Actions feed. Method: ran ci_checks.py and compared the card to its output; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.126 (2026-11-30, build r156)
Corrected DIRECTIVE_CHECKLIST.md: 2.125 had wrongly marked rows 2.2, 2.4, 2.7, 3 and 4 as PASS (with limit) by a faulty edit; they are PARTIAL again. Real count: 6 PASS, 11 PARTIAL of 17 rows, 67.6% with PASS=1 and PARTIAL=0.5. No app code change. Method: manual review of each row's evidence; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.125 (2026-11-30, build r155)
Added similar_code_test.js: in 54 same-brand groups where several codes share one number a number-only query shows all of them (54/54 PASS, with a wrong-brand control proving the test can fail). Checklist row 5 set to PASS with a stated limit. Method: headless Chrome UI queries over the app's own fault list; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.124 (2026-11-30, build r154)
Search results are now grouped: confirmed (exact code or exact name) and approximate (text similarity or Arabic words) under a separate heading telling the user to verify name and brand. Added separation_test.js (9/9 PASS; fails on the previous build). search_test.js unchanged (exact 122/122, name-only 69/69, negative 10/10, cross-brand 60/60). Method: headless Chrome UI queries; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.123 (2026-11-30, build r153)
Added xss_test.js (typed, stored and URL payloads, 12/12 PASS, includes a canary proving the test can fail). The N state label is now a clear warning: not yet reviewed against the official manual, treat as preliminary. The 3 N symptom records (GoodWe 2, APsystems 1) are kept by the user's decision at 17:53, nothing deleted. Method: headless Chrome over the live app files; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.122 (2026-11-30, build r152)
Added conflict_report.py and CONFLICT_REPORT.md generated from the database (read-only, nothing deleted): 5 same-code groups, all Axpert Fault and Warning pairs of the same number, 0 unexplained; 362 records without a code listed by brand. ci_checks.py item 4 fails on an unexplained conflict or a stale report. PHOTO_TEST_REPORT.md gained the after-2.121 measurement. Method: script over the database; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.121 (2026-11-30, build r151)
Added PHOTO_TEST_REPORT.md (16 real photos, per-category result, open defects; photos not committed). Number chooser: values with a decimal point also get a 'without the dot' option, and a hint about letter prefixes. The app never auto-picks a number as a fault code. Method: live-site photo run; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1. A worker prompt wording change was tried, measured with no gain, and rolled back.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.120 (2026-11-30, build r150)
ai_consent_test.js and ui_matrix_test.js wait longer for Chrome and print Chrome errors on failure; added ci-browser-ui workflow (runs both tests). No app or data change. Records unchanged 2728.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.119 (2026-11-30, build r149)
Added a notice (Arabic and English, no provider names) before any photo or chat text leaves the device, with accept once, accept and remember, or decline. Decline or no choice sends nothing and manual code search keeps working. The usage ping now only runs after remembered consent. Added ai_consent_test.js (14 checks with the AI service requests intercepted). Fixed brand and title touching in list rows and added a gap check to ui_matrix_test.js. Headless emulation only, no real phone. Records unchanged 2728.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.118 (2026-11-30, build r148)
Replaced the severity dots and online/offline status dots (emoji 🟠🟢🟡 from Unicode 12) with CSS circles so devices on Android 9 or older do not show empty boxes. Checked in headless emulation only, no real phone. Other icons are Unicode 6 to 8 and unchanged. Records unchanged 2728.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.117 (2026-11-30, build r147)
No data change. Visible UI: browse list rows and the how-to-photograph row are now at least 40px high (were 24px) and the bottom tab labels are 12px (were 10.88px). Found by the new ui_matrix_test.js (5 widths x 5 tabs x light/dark = 50 views): before 42 views with small tap targets and 50 with small text; after 0 and 0, no horizontal overflow, no JS errors. Headless Chrome emulation only, not a real phone; no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.116 (2026-11-30, build r146)
No data change. Added sw_update_test.js: serve the 2.112 build, replace files with the current build, check that one reload shows the new build and cache name, the old cache is deleted, records load, then reload offline and check page and DB load from cache (5/5 PASS). Added load_timing.js: DB ready median 256 ms with schema v2 vs 259 ms with v1 (local, headless Chrome, cold cache, 5 runs). cdpv 240/240 re-run. Headless Chrome only, not a real phone; no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.115 (2026-11-30, build r145)
No data change. Added search_test.js (fixed set: exact code, name only, must-return-nothing, cross-brand leak). It found that the full name of SMA Sunny Island 1413 did not show in the top 8 because short phrase aliases scored like codes; fixed by capping those aliases below a full-name match. After: exact 122/122, name only 69/69, negative 10/10, cross-brand 60/60. Controls unchanged. Headless Chrome only, not a real phone; no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.114 (2026-11-30, build r144)
No data change. SQLite schema v2: each record gets a stable uid (hash of brand, code, name), model_confirmed (0 for all, no model is claimed) and review_method (manual_comparison for V). Old columns identical to v1, checked by comparison. model, source_page, cause stay empty because the data holds no per-record value. DB size 1081344 to 1167360 bytes. Controls unchanged. Headless Chrome only, no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.113 (2026-11-30, build r143)
No data change. Added ci_checks.py: JS syntax of all files, JSON, SQLite integrity, SQLite equals source data, duplicate ids and empty-step records, verification classes, service worker file list, report regeneration and cross-file consistency, secret scan, source link reachability (warning only). Browser-based checks (search tests, UI errors) are not in CI yet. No device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.112 (2026-11-30, build r142)
No data change. Added report_gen.py (writes current_status.json and CURRENT_STATUS.md from the real data) and consistency_check.py (fails when files disagree on records, brands, V/A/T/C/B/N, version, build, service worker cache). Six old reports got a HISTORICAL banner; stale record counts removed from HANDOFF and ROADMAP. DIRECTIVE_CHECKLIST.md maps the owner's directive items to PASS/FAIL/PARTIAL. Checked by script only; headless Chrome not needed, no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.111 (2026-11-30, build r141)
No data change. The PDF report no longer embeds the user's inverter screen image, and the printed report no longer carries the device-test line (Amr 18:46 and 19:46). Checked in headless Chrome only, not a real phone; no device test.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.110 (2026-11-30, build r140)
Removed all OCR: the footer sentence that named it, the unused OCR code in app.js, and the files tesseract.min.js, worker.min.js, worker_v8.js and the old unlinked beta/ copy. Image reading is by the AI path only; code search still works offline. Photo flow checked in headless Chrome with a mocked network (file goes to the AI endpoint, no script errors). No fault data removed.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.109 (2026-11-30, build r139)
Visible UI (redesign stage 4): the no-result message is a card with an icon, a title and a hint, and the offline status line is readable in dark theme. Checked with headless Chrome screenshots at 360px, light and dark. Search test unchanged (113 set 107/93). No data change.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.108 (2026-11-30, build r138)
Visible UI (redesign stage 3): the verification status is a compact badge coloured by status, the fix steps are a connected timeline, the action buttons fit one row at 360px, and the card link button is readable in dark theme. Checked with headless Chrome screenshots at 360px, light and dark. Search test unchanged (113 set 107/93). No data change.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.107 (2026-11-30, build r137)
Visible UI: on screens 900px and wider the content column is 880px (was 680px) with larger hero text and stat tiles. At 360px and below the hero, buttons and stat tiles use tighter sizes (320px checked). Checked with headless Chrome screenshots at 1280px and 320px. Search test unchanged (113 set 107/93). No data change.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.106 (2026-11-30, build r136)
Visible UI: the brand strip is now a toggle button (count and selected brand shown, aria-expanded, state remembered, animated, respects reduced motion) that opens a two-column brand grid. The result card header was rebuilt (code chip, right-aligned title, favourite button in the corner, spacing and type tokens). Checked with headless Chrome screenshots at 360px. Search tests unchanged (113 set 107/93, 240 mixed 240/240, typo 84, brand-in-text 100). No data change.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.105 (2026-11-30, build r135)
Visible UI: on screens up to 480px the app title stays on one line and the language, font size and theme buttons sit in their own row (44px touch size kept). Checked with headless Chrome screenshots at 360px, light and dark. No data or search change.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.104 (2026-11-30, build r134)
When no brand is selected and none is recognised, search now accepts one typo in a brand name (huawi, fornius). 70 test queries in headless Chrome (not a real phone): found 64 to 70, top result 62 to 70. Other test sets unchanged. Records unchanged.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.103 (2026-11-30, build r133)
Search now recognises codes typed with an underscore (F_26, ID_003). 47 test queries in headless Chrome (not a real phone): found 30 to 47, top result 28 to 45. Other test sets unchanged. Records unchanged.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.102 (2026-11-30, build r132)
If the last typed word is not a known word and the earlier words match a record name exactly, search now matches records that have a word starting with it (for example 'Leakage current sampl'). Headless Chrome, 47 no-code queries with the last word cut to about 70 percent: found 14 to 29, top-1 11 to 25. Controls unchanged: 113 set 107 / 93, 240 mixed 240 of 240, typo set 84 of 98, filler set 104, reversed-order set 105, brand-in-text set 100. Not tested on a real phone. Records unchanged (V 2690, A 3, T 32, N 3).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.101 (2026-11-30, build r131)
When no brand is picked and the text names one brand (for example 'kostal Fan unit dirty'), search now retries with that brand selected and the brand word removed, so the name match works. Headless Chrome, 113 no-code queries prefixed with the brand name and no brand picked: found 80 to 100, top-1 65 to 81. Controls unchanged: 113 set 107 / 93, 240 mixed 240 of 240, typo set 84 of 98, filler set 104, reversed-order set 105. Not tested on a real phone. Records unchanged (V 2690, A 3, T 32, N 3).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.100 (2026-11-30, build r130)
When nothing else matches, search now finds records whose name contains all the typed words (2 to 8 words) in any order. Headless Chrome, 113 no-code queries with the word order reversed: found 89 to 105, top-1 65 to 80. Controls unchanged: 113 set 107 / 93, 240 mixed 240 of 240, typo set 84 of 98. Filler-word set went 99 to 104 found as a side effect. Not tested on a real phone. Records unchanged (V 2690, A 3, T 32, N 3).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.99 (2026-11-30, build r129)
When a text query finds nothing, search retries without conversational filler words (my, shows, please, help, inverter, and similar) before the other fallbacks. Headless Chrome, 113 queries from the no-code set wrapped as 'my inverter shows ... please help': found 81 to 99, top-1 67 to 82. Controls unchanged: 113 set 107 / 93, 240 mixed 240 of 240, typo set 84 of 98. Not tested on a real phone. Records unchanged (V 2690, A 3, T 32, N 3). Note: the ZCS 3PH HYD30000-60000 ZSR manual was checked and not added, because its table has misaligned description cells.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.98 (2026-11-30, build r128)
Search now corrects typos (1 edit, 2 edits for words of 9+ letters) in words of 5+ letters against the app's own vocabulary (names, aliases, brand words) before matching. Headless Chrome, 98 typo queries made from the 113 no-code set: found 18 to 84, top-1 16 to 71. Controls unchanged: 113 set 107 found / 93 top-1, 240 mixed 240 of 240. Not tested on a real phone. Records unchanged (V 2690, A 3, T 32, N 3).
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.97 (2026-11-30, build r127)
Added Zucchetti ZCS Azzurro 1PH HYD3000-HYD6000-ZP1 (125 records, official manual section 12; V by record-by-record comparison of code, name and fix text against the manual; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1). Left out: ID865 and ID903 (no solution in the manual), reserved entries ID100, ID189, ID401-432, and rows with no readable code. Search unchanged this round apart from the brand keywords.
- Verification column now: V 2690, A 3, T 32, C 0, B 0, N 3 (total 2728). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.96 (2026-11-30, build r126)
Search: name aliases written in camel case (FanFault3, TempFault_Bat) now also match when typed with spaces, underscores or in lower case (fan fault 3, temp fault bat). ZCS set of 10 queries: found 3 to 10 (loose check: text appears in a card). Controls unchanged: 113-query set 107 found 93 top-1, 240 mixed set 240 of 240. Data unchanged.
- Verification column now: V 2565, A 3, T 32, C 0, B 0, N 3 (total 2603). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.95 (2026-11-30, build r125)
Added Zucchetti ZCS Azzurro HYD5000-HYD20000-ZSS (121 records, official manual section 6, V by record-by-record comparison of code, name and fix text against the manual; category is the app's own grouping; no device test; V meaning relayed by the parent at 19:46 after Amr answered 1). Search: with a brand selected, prefixed codes such as id42 and ID 42 now find ID042 (zcs set of 25 queries: found 9 to 23, the remaining 2 are test artefacts; controls unchanged: 113 set 107 found 93 top-1, 240 mixed set 240).
- Verification column now: V 2565, A 3, T 32, C 0, B 0, N 3 (total 2603). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.94 (2026-11-30, build r124)
Search fix. With a brand selected, a one-digit code written inside a sentence (for example code 3 on display, error 1 on screen, E8 shows) returned no result, because only digits at the end of the text were read. A single digit after code, error, fault, alarm, err, e or f is now read as the code. Measured in headless Chrome with the brand selected, 132 queries built from every one-digit code in the database (3 phrasings each): found 44 to 132. Control sets: 113 name-only queries unchanged (107 found, 93 top-1); 240 random mixed-format queries found 237 to 240. The check counts a hit when the record code appears in a result card (loose match). Desktop headless Chrome, no real phone. Data unchanged: V 2444, A 3, T 32, N 3, total 2482. No new brand: Kehua SPI-B official PDF not reachable (the chint.it link returns an HTML page, the Kehua support page lists no PDF); third-party copies are not used.
- Verification column now: V 2444, A 3, T 32, C 0, B 0, N 3 (total 2482). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.93 (2026-11-30, build r123)
UI improvement. The search showed only the first 8 matches and gave no sign that more existed. It now adds one line under the cards when the total is higher: first 8 of N, with a hint to type the full code or pick the brand. Measured in headless Chrome at 360 px width: query Output overload with no brand shows 8 of 13, query Overload shows 8 of 11, single-code and two-card searches show no line (no false notes), no horizontal overflow in any of the 5 checks. Desktop headless Chrome only, no real phone. Data unchanged: V 2444, A 3, T 32, N 3, total 2482. No new brand this round: KSTAR KSG-25-40KT manual has no fault table, E5KS-D22 table appears to repeat the E4KT codes already in the app (not added to avoid duplicates).
- Verification column now: V 2444, A 3, T 32, C 0, B 0, N 3 (total 2482). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.92 (2026-11-30, build r122)
Search ranking fix. When a query matched several records with the same score (for example the text Output overload, which matches the alias Overload of many brands), the longer, more specific alias or name now ranks higher. Measured in headless Chrome, no brand selected, 56 queries for the 31 Alpha ESS codes (31 by code, 25 by name with spaces): found 55 to 56, top-1 50 to 54. Control set of 113 name-only queries (/tmp/nocode.json style): found 107 and top-1 93 before and after, no regression. Desktop headless Chrome only, no real phone. Data unchanged: V 2444, A 3, T 32, N 3, total 2482.
- Verification column now: V 2444, A 3, T 32, C 0, B 0, N 3 (total 2482). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.91 (2026-11-30, build r121)
Added Alpha ESS SMILE-T10 hybrid inverter errors (31 codes, 100000 to 100062) from the official Alpha ESS SMILE-T10 Installation Manual V05.1, section 10.2.1. Method: each code, name and step was compared record by record with the manual text and the rendered table pages; merged table rows were checked on the images. Category is the app's own grouping. No device test was done. V meaning relayed by the parent at 19:46 after Amr answered 1. Battery LED tables (10.2.2, 10.2.3) are not included. Database 2482 records, 62 brands, 0 mismatches. No non-data improvement this round. Solinteg 29 re-check logged (0 defects).
- Verification column now: V 2444, A 3, T 32, C 0, B 0, N 3 (total 2482). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.90 (2026-11-30, build r120)
SAJ Sununo Plus: re-compared all 37 records with manual table 7.1 (code, name, troubleshooting text). All 37 codes present. Names of codes 49, 61 and 62 now use the manual's short names. Method: code-by-code comparison of names by script and of steps by reading; category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2413, A 3, T 32, C 0, B 0, N 3 (total 2451). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.89 (2026-11-30, build r119)
Dev dashboard now also regenerates the test counts (from the table rows in TEST_REPORT.md: 23 checks, 22 pass, 1 fail, plus the number of logged round sections), the last logged database check and the improvements list (latest 15 changelog entries). Checked by rendering dev.html in headless Chrome at 420px width and reading the screenshot. Removed a release-script line that wrote 'UI spot checks passed' into every TEST_REPORT round entry (it was not true for rounds without a UI test).
- Verification column now: V 2413, A 3, T 32, C 0, B 0, N 3 (total 2451). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.88 (2026-11-30, build r118)
Dev dashboard (dev.html) was stale because dev-data.json was only partly updated by the release script: version, build, date, record count (2401), brand count (60), T/C/B counts and the release list were never refreshed. New devgen.py rebuilds all of them from inverterfix.db and CHANGELOG.md on every release; the dashboard heading no longer has a fixed record count. Checked by reading the regenerated file. Anern 37 and SAJ 37 re-checked against official manuals (see REVIEW_DEFECT_LOG.md).
- Verification column now: V 2413, A 3, T 32, C 0, B 0, N 3 (total 2451). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.87 (2026-11-30, build r117)
New brand KSTAR E4KT/E5KT/E6KT hybrid: 50 records (27 error codes F, 23 alarm codes W) from the official KSTAR manual, sections 7.3.1 and 7.3.2 (kstarnewenergy.com). Every name and step compared with the manual text (0 of 50 unmatched); merged table rows checked on the rendered pages. BMS alarms W14-W18 and W21-W24 are not included. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Additions reopened by Amr at 07:54. Counts V 2413, A 3, T 32, N 3, total 2451, 61 brands.
- Verification column now: V 2413, A 3, T 32, C 0, B 0, N 3 (total 2451). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.86 (2026-11-30, build r116)
Re-checked Hypontech HES 22 records side by side with the official HES-3000 to 6000T manual (code, name, fix text): 0 defects. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Search: a name phrase of 10+ characters now matches names containing it (113 sample: found 98 to 107). Counts V 2363, A 3, T 32, N 3, total 2401.
- Verification column now: V 2363, A 3, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.85 (2026-11-30, build r115)
Re-checked Hypontech HPS 21 records side by side with the official HPS-9000~10000 Pro manual (code, name, fix text): 0 defects. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Search: a name phrase now finds records when no other match exists (113 sample: found 81 to 98). Counts V 2363, A 3, T 32, N 3, total 2401.
- Verification column now: V 2363, A 3, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.84 (2026-11-30, build r114)
Re-checked 43 older V records (Sineng 15, Livoltek 28) side by side against the official manual tables (code, name, fix text). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. 1 record fixed: Livoltek EPS Short Fault. Counts V 2363, A 3, T 32, N 3, total 2401.
- Verification column now: V 2363, A 3, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.83 (2026-11-30, build r113)
Growatt SPF (25) records compared one by one with the official Growatt SPF 3500-5000 ES user manual (fault reference table and troubleshooting table): 25 now V, 0 defects. Method: record-by-record text comparison with the official manual; category is the app's own grouping; no device test. V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2363, A 3, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.82 (2026-11-30, build r112)
Huawei SUN2000 alarm records (47) compared one by one with the official Huawei Inverter Alarm Reference pages (support.huawei.com, EDOC1100345192): 47 now V, 28 corrected (one wrong current value fixed, partial text completed, stray page text removed). Method: record-by-record text comparison with the official manual; category is the app's own grouping; no device test. V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2338, A 28, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.81 (2026-11-30, build r111)
Fronius GEN24 (7) and Fronius Symo/Eco (89) records compared one by one with the official Fronius state-code pages (code, name, behaviour and remedy text): 96 now V, 2 fixed (311 non-manual advice labelled, 581 full manual text). Method: record-by-record text comparison with the official manual; category is the app's own grouping; no device test. V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2291, A 75, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.80 (2026-11-30, build r110)
SMA Sunny Island 110 records compared with the official SI-12 Event Messages table (row per event number, name and every sentence both ways). 0 defects. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. No style or search change this round (search measured 117 of 117 found).
- Verification column now: V 2195, A 171, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.79 (2026-11-30, build r109)
SMA Sunny Tripower CORE1-US 49 and Sunny Boy US 59 records compared with the official manual event rows (script match per event number plus hand reading of flagged records). 3 CORE1 records fixed (one missing sentence, two code labels listing codes the manual lacks); search for those unlisted codes now returns nothing (measured). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 2085, A 281, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.78 (2026-11-30, build r108)
SMA 26 records (Sunny Tripower TL-30 Event Messages) compared side by side with the official manual rows. 10 records fixed: removed unlabelled extras and inline labels, added missing manual sentences. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. No style change this round.
- Verification column now: V 1977, A 389, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.77 (2026-11-30, build r107)
FIMER PVS-330-TL 42 records compared with the official alarm manual (name and every sentence searched in the block of the same alarm ID, cause tables read by hand). 23 records fixed: empty Impact labels, stray cause-ID fragments, missing steps of other cause IDs, missing notes. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. No style change this round.
- Verification column now: V 1951, A 415, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.76 (2026-11-30, build r106)
Sungrow 58 records compared one by one (code, name, fix text) with the official SG2-8K G2 Premium Error List V1.3. 7 records fixed (inline technician labels and extras replaced by manual text plus a separate technician line). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Style: stronger button borders under prefers-contrast more (headless Chrome emulation only).
- Verification column now: V 1909, A 457, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.75 (2026-11-30, build r105)
Lux 38 records compared one by one (code, name, fix text) with the official LXP 3-6K manual section 6.1.3. No manual defects. Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Style: stronger input borders under prefers-contrast more (headless Chrome emulation only).
- Verification column now: V 1851, A 515, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.74 (2026-11-30, build r104)
Deye US 28 records compared one by one (code, name, fix text) with the official SUN-8/15K-SG01HP3-US-AM2 manual Chart 7-1. 3 records fixed (F16, F23, F20: unlabelled extras removed, technician line added). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Style: forced-colors button borders (headless Chrome emulation only).
- Verification column now: V 1813, A 553, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.73 (2026-11-30, build r103)
Sunsynk 28 records compared one by one (code, name, fix text) with the official LP Three-Phase IP65 manual v7 error table. 2 records fixed (F07, F10: unlabelled extra removed, technician line added). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Style: tabular-nums on result headings (computed style only).
- Verification column now: V 1785, A 581, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.72 (2026-11-30, build r102)
Release 2.72: EG4 38 records marked V by a record-by-record comparison of code, name and fix text with sections 4.3.1 and 4.4 of the official EG4 12kPV Troubleshooting and Maintenance Guide v1.2.8 (no manual defects; a grammar typo fixed in 23 records). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Added text-wrap pretty (computed value tested in headless Chrome, no real phone).
- Verification column now: V 1757, A 609, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.71 (2026-11-30, build r101)
Release 2.71: Growatt 18 records marked V by a record-by-record comparison of code, name and fix text with the official Growatt Troubleshooting for TL&MTL Ver 1.3 (3 records gained missing manual steps). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Added accent-color (computed value tested in headless Chrome, no visible effect measured).
- Verification column now: V 1719, A 647, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.70 (2026-11-30, build r100)
Release 2.70: Must 43 records marked V by a record-by-record comparison of code, name and fix text with the fault code table, warning table and Trouble Shooting page of the official Must manual (unlabelled extras relabelled as added notes). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Added smooth scrolling when reduced motion is not requested (headless Chrome tested, no real phone).
- Verification column now: V 1701, A 665, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.69 (2026-11-30, build r99)
Release 2.69: Studer 32 records marked V by a record-by-record comparison of code, name and fix text with the Troubleshooting table of the official Xtender manual V1.3.1 (no defects). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Added scroll-padding-bottom (headless Chrome tested, no real phone).
- Verification column now: V 1658, A 708, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.68 (2026-11-30, build r98)
Release 2.68: SOFAR 59 records marked V by a record-by-record comparison of code, name and fix text with Table 7-1 of the official HYD 3K~6K-ES manual (38 records cleaned of unlabelled extras). Category is the app's own grouping. No device test. V meaning relayed by the parent at 19:46 after Amr answered 1. Added format-detection telephone=no (headless Chrome tested, no real phone).
- Verification column now: V 1626, A 740, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.67 (2026-11-30, build r97)
Release 2.67: Sol-Ark 12K 33 records promoted to V by record-by-record comparison of code, name and fix text with the official manual error code table (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). No defects. text-size-adjust 100%.
- Verification column now: V 1567, A 799, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.66 (2026-11-30, build r96)
Release 2.66: Axpert 28 records promoted to V by record-by-record comparison of code, name and fix text with the official manual (fault list p40, warning list p41, Trouble Shooting table p45) (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). 11 fault records gained the manual's remedy rows. touch-action manipulation on controls.
- Verification column now: V 1534, A 832, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.65 (2026-11-30, build r95)
Release 2.65: Growatt XH 23 records promoted to V by record-by-record comparison of code, name and fix text with the official manual sections 11.2 to 11.4 (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). No defects. Skip-to-content link for keyboard users.
- Verification column now: V 1506, A 860, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.64 (2026-11-30, build r94)
Release 2.64: Deye SG04LP3 25 records promoted to V by record-by-record comparison of code, name and fix text with the official manual Chart 7-1 (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). 5 unlabelled extras removed or labelled, 1 missing manual step added. Search key on phone keyboards.
- Verification column now: V 1483, A 883, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.63 (2026-11-30, build r93)
Release 2.63: Schneider Conext SW 30 records promoted to V by record-by-record comparison of code, name and fix text with the official manual 975-0638-01-03 tables 5-3 and 5-4 (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). 7 small non-manual extras removed. Larger touch targets on phones.
- Verification column now: V 1458, A 908, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.62 (2026-11-30, build r92)
Release 2.62: Victron 25 records promoted to V by record-by-record comparison of code, name and fix text with the official VE.Bus Error Codes page (method: side-by-side comparison; category is the app's own grouping; no device test; meaning relayed by the parent at 19:46 after Amr answered 1). Added a visible keyboard focus ring.
- Verification column now: V 1428, A 938, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.61 (2026-11-30, build r91)
r91: GoodWe 17 moved to V. Method: record-by-record comparison of code, name and fix text against the official manual. Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1. Two unlabelled extras removed from steps.
- Verification column now: V 1403, A 963, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.60 (2026-11-30, build r90)
r90: APsystems 4 moved to V. Method: record-by-record comparison of code, name and fix text against the official manual. Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1. Also autocorrect off on the code and search inputs.
- Verification column now: V 1386, A 980, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.59 (2026-11-30, build r89)
r89: Solis 27 moved to V after fixing one wrong record (UN-G-V01/02) and removing unlabelled extras from 9 steps. Method: record-by-record comparison of code, name and fix text against the official manual (rendered table page). Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1382, A 984, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.58 (2026-11-30, build r88)
r88: Afore 28 moved to V. Method: record-by-record comparison of code, name and fix text against the official manual (rendered table pages). Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1355, A 1011, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.57 (2026-11-30, build r87)
r87: EPEVER UP-Hi 30 moved to V. Method: record-by-record comparison of code, name and fix text against the official manual. Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1. Also a prefers-reduced-motion rule in style.css.
- Verification column now: V 1327, A 1039, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.56 (2026-11-30, build r86)
r86: EPEVER IPower 5 and Enphase 5 moved to V (10). Method: record-by-record comparison of code, name and fix text against the official manual. Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1. Enphase flashing red record now includes the IQ 7A voltage exception from the manual.
- Verification column now: V 1297, A 1069, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.55 (2026-11-30, build r85)
r85: CPS 15 and Solplanet 11 moved to V (26). Method: record-by-record comparison of code, name and fix text against the official manual. Category is the app's own grouping. No device test. Meaning relayed by the parent at 19:46 after Amr answered 1. Also meta description and noscript message in index.html.
- Verification column now: V 1287, A 1079, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.54 (2026-11-30, build r84)
- V promotion (record-by-record comparison with the official KACO blueplanet 3.0 to 20.0 NX3 M2 manual, sections 10.5 Error code and the LED table): KACO 15 of 15 (No LED, Melted terminals, E03, E05, E34, E35, E36, E37, E38, E40, E46, E48, E65, E69, W165). All steps were read against the manual; the manual's merged blocks (E03-E05, E34/E48, E36/E38) are shared by the paired records as in the manual. Defects found: none. The manual covers the NX3 M2 family only. Category is the app's own grouping. No device test. Re-check of older V brands this round: Kostal 129 of 129 still match by script. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1261, A 1105, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.53 (2026-11-30, build r83)
- V promotion (record-by-record comparison with the official Hoymiles HMS-300/350/400/450/500-1T single-phase microinverter manual, section 6.1 Troubleshooting List): Hoymiles 21 of 21 (codes 121, 124, 125, 127, 129, 130, 141 to 149, 205, 207, 209, 213, 215, 216). Every code, name and handling step was read against the table; a word-coverage script found 0 words in the records that are absent from the manual page. Defects found: none. Not in the app because new records are frozen: manual code range 301-314 (device failure). The manual covers the HMS-xxx-1T family; other Hoymiles families were not compared. Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1246, A 1120, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.52 (2026-11-30, build r82)
- V promotion (record-by-record comparison with the official REFUsol 20K-3T/25K-3T/33K-3T/50K-4T manual, alarm table, IDs 01 to 69): REFUsol 41 of 41. Every code, name, description and solution was read against the table; merged Solution cells (01-04, 06-07, 10-11, 15-24, 49-55, 65-70) were checked, and the 57-59 merged cell was checked on the rendered page image. Defect found and fixed: records 58 and 59 lacked the first sentence of the shared 57-59 Solution cell. Not in the app, because new records are frozen: manual IDs 25, 26, 27, 70, 71, 74 to 77 and 81 to 97 (logged here for later). Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1225, A 1141, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.51 (2026-11-30, build r81)
- V promotion (record-by-record comparison with the official INVT three-phase grid-connected inverter manual, chapter 7 Fault isolation, Table 7-1 fault codes and Table 7-2 alarm codes): INVT 51 of 51 (47 fault records, 4 alarm records covering fan 01-01 to 01-10, 02-01, 02-02 and string current 03-01 to 03-20). Script check: the 47 fault display codes in Table 7-1 equal the 47 fault codes in the app, both directions; all 32 alarm display codes of Table 7-2 are covered by the 4 alarm records. Names were read against the manual by hand. The manual gives no remedy for any code, only a request to contact the supplier with model, serial number, versions and fault code, which is exactly what each record says. Defects found: none. Note: display code 33-04 is used by the manual for both underfrequency level 2 and overfrequency level 2, kept as one record that says so. Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1184, A 1182, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.50 (2026-11-30, build r80)
- V promotion (record-by-record comparison with the official Delta RPI-M15A/M20A manual, section 7, Tables 7-1 error, 7-2 warning, 7-3 fault): Delta 43 of 43. The manual lists names only, no numeric codes, so the code field is empty. All 43 names match the manual tables; every step was compared with the Action column by a word-coverage script and by hand. Defects found: the closing line 'If it persists, contact Delta service.' was not in the manual and is now labelled 'Added note (not from the manual)'; the NTC1-4 and Temperature Low records now carry the component references from the manual (RTM1, RTB1, RTG1, RTH1). Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1133, A 1233, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.49 (2026-11-30, build r79)
- V promotion (record-by-record comparison with the official StecaGrid 20000/23000 3ph manual, section 7.5 List of Fault Messages): Steca 54 of 54. The manual table is a three-column layout (name, description, action) that the text extraction interleaves, so the check was done by hand for all 54 records (code, name, description and action read against the block of each code); a word-coverage script was used only as a screen and was not relied on. Defects found: none. Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1090, A 1276, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.48 (2026-11-30, build r78)
- SRNE 57 records rewritten to the official HESP 16-20kW manual (7.1 Fault Codes: name, description, affects output; 7.2 Troubleshooting: cause and remedy for 11 codes) and promoted A to V (record-by-record comparison; every manual-labelled line checked word by word against the manual text). The manual has no fix steps for the other 46 codes, so those records now show the manual description plus the manual's general text; the earlier advice is kept only as lines labelled 'Added note (not from the manual)'. Decision to use this approach: parent relay 01:00 (user standing instruction 'do the right thing, do not ask me' for design details). Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 1036, A 1330, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.47 (2026-11-30, build r77)
- Offline improvement (tested): verif.js was missing from the service worker precache list (index loads it through dbload.js before the worker controls the page, so it was not cached either). Added it. Test in headless Chrome over the real site files: cache list before had 11 files without verif.js, after has verif.js; going offline and reloading shows the app with 2398 verification entries loaded and 136 brand options. No real-phone test.
- Review: no V promotion this round. Findings: SRNE manual lists only code, name and a short description, so most of the 57 SRNE steps are not from the manual (logged). Fronius needs the class 3-12 status pages, only class 1 is available locally.
- Verification column now: V 979, A 1387, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.46 (2026-11-30, build r76)
- V promotion (record-by-record comparison with the official ABB UNO-DM manual, chapter 8 Alarm Messages): ABB 79 of 80. Method: script finds the manual block of each code and measures how much of each name and fix step is in that block (all 79 at 85 percent or more, or read by hand); 9 flagged records and a random 10 of the rest were read by hand against the manual. W005 stays A (see REVIEW_DEFECT_LOG.md). Note: 'Switch the inverter off (AC and DC) and back on' adds the words (AC and DC) to the manual's 'switched off and back on'. Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 979, A 1387, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.45 (2026-11-30, build r75)
- Review quality system added (REVIEW_QUALITY_SYSTEM.md, REVIEW_DEFECT_LOG.md): per-record checklist, acceptance criteria, sampling, defect log.
- V promotion by record-by-record comparison with the official manuals (code, name, fix text; each record checked against the row of its own code by script, odd lines by hand): Kostal 129 (event list G1/G2; one defect fixed in 5055: a table footnote mark was glued into a step), SolarEdge 117 (2 records, 2x1A and 2x1C, stay A: the manual gives no name for them), Studer 34 of 66 (the other 32 stay A: manual table breaks across pages, not yet hand-checked). Category is the app's own grouping. No device test. Meaning of V relayed by the parent at 19:46 after Amr answered 1.
- Verification column now: V 900, A 1466, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.44 (2026-11-29, build r74)
- Search fix: when a brand is picked, codes with 5 or 6 digits are now read (SMA event numbers such as 10250, 10114, 10283). Before, only 2 to 4 digit numbers were read, so these codes showed no match. Tested in headless Chrome on the real page: sample of 266 coded records, brand picked plus code typed: top-1 257 to 264, top-3 259 to 266, records not in top 3 from 7 to 0. Details and limits in retrieval_metrics.json (synthetic queries made by the developer, not real inverter screens). No data record changed. Not a device test.

## Release 2.43 (2026-11-29, build r73)
Review-only round: Growatt SPH 3000-6000TL-HU 15 records and Felicity IVEM-II 27 records A to V after a record-by-record comparison against the official manuals (both files supplied through the parent). Growatt SPH: each record name and each of its steps was read next to the Error Message / Description / Suggestion table (manual pages 65-68); all 15 steps match the table (the app adds short clarifications to some names, for example the 60 V and 42 V limits and the lead-acid and lithium notes, which are in the Description column). Felicity: each code, name and remedy was read next to the fault code table (manual 358-010386-01, pages 22-24 images checked in r62, text re-read in this round); remedies for 40-42 and 54-65 are the shared table rows. The app adds the icon or LED indication to some names (from the manual Description column). Category is the app own grouping. V here means checked record by record against the official manual (meaning relayed by the parent at 19:46 after Amr answered 1). It is NOT a device test.
- Verification column now: V 620, A 1746, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.42 (2026-11-29, build r72)
Scope fix, no status change (T stays T): 14 Huawei records (2004, 2005, 2032, 2036, 2038, 2040, 2061, 2077, 2088, 2089, 2104, 2105, 2106, 2107) are listed in the Huawei Smart Power Control System Alarm Reference (EDOC1100315385), not in the SUN2000 inverter alarm reference. Their first step now says so and that they are not confirmed for SUN2000 inverters such as the 12-25K-MB0; the old line that sent the reader to the inverter alarm reference was removed from them. Names matching a PCS document prove the name, not that it applies to the MB0 model, so they are not counted as fully reviewed. 12 SolaX records without codes (SPI Fault, SCI Fault, PVConfigset_Wrong, EEPROM_WR_Fault, Relay Fault, Sample Fault, RCD Fault, Grid Lost Fault, TZ Protect Fault, Grid Volt Fault, Grid Freq Fault, Bus Volt Fault) now carry a first step that gives their exact scope: older SolaX X3 (8-15 kW) series manual, only third-party copies found, not from the official X3-PRO G2 manual. Search ranking was not changed. Not a device test.
- Verification column now: V 578, A 1788, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.41 (2026-11-29, build r71)
Review-only round: Megarevo R12-R16KLNA-P6 41 records A to V after a record-by-record comparison against the official Megarevo manual (Fault diagnosis table, file supplied through the parent). The comparison found that the earlier Megarevo steps mixed manual steps with extra advice that is not in the manual. All 41 records were rewritten: the cause line and the steps now follow the manual table (checked by script that every word of each manual-derived line occurs in the manual text, then read against the table layout), the code names match the manual (the manual spells code 07 as Gird low vol, the app keeps Grid low vol). Advice that is not in the manual is kept only where it is a safety note and is labelled in the step itself as Added safety note (not from the manual): codes 11, 26, 32, 33, 34, 35, 36, 38, 39, 40, 41, 42, 45, 46, 47, 48. The short descriptive part of each name after the dash is the app wording of the manual explanation. Category is the app own grouping. V here means checked record by record against the official manual (meaning relayed by the parent at 19:46 after Amr answered 1). It is NOT a device test.
- Verification column now: V 578, A 1788, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.40 (2026-11-29, build r70)
Review-only round: SolaX X3-PRO G2 38 records A to V (30 fault names plus 8 symptom rows of Table 12-2) after a record-by-record comparison against the official SolaX X3-PRO G2 manual v14 (file supplied through the parent). Method: script check that each name and step line occurs word for word in the manual text, then a manual look at the 7 rows where a line differed (all were only line wrapping in the table; the symptom rows were read next to the manual Table 12-2). Category is the app own grouping, not in the manual. The app-added line Qualified technician only is not manual text. V here means checked record by record against the official manual (meaning relayed by the parent at 19:46 after Amr answered "1" to the question what V should mean). It is NOT a device test and was not tested on a real inverter.
- UI text (owner instruction 19:46, relayed by the parent): removed the "automatic check, not a device test" wording from the A badge label in the app. Notes about testing now stay in the repo docs only. V/A badges themselves are unchanged.
- Verification column now: V 537, A 1829, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.39 (2026-11-29, build r69)
Review-only round: FoxESS H1/AC1 G2 70 records A to V after a real record-by-record comparison against the official FoxESS H1-AC1-G2 manual v1.6 (file supplied through the parent). Method: script check that each record name and each manual step line occurs word for word in the manual text (70 of 70 names, all step lines; the name Bat Relay Short Circuit is wrapped across table lines in the manual), then a manual look at the table layout (description above the name, remedy bullets beside it). No duplicate names. The category label (battery, grid, internal and so on) is the app own grouping, not printed in the manual. The app-added line Qualified technician only is not manual text. V here means checked record by record against the official manual (as defined in the app). It is NOT a device test and was not tested on a real inverter.
- Verification column now: V 499, A 1867, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.38 (2026-11-29, build r68)
Review-only round: Axpert VM III 10 records C to A (Fault 01, 02, 03, 04, 07 and Warning 01, 02, 03, 04, 07) and SolarEdge 2xE C to A, compared with the manuals already used (Voltronic Axpert VM III 4K/6K TWIN manual v1.1, Fault Reference Code and Warning Indicator tables; SolarEdge error codes guide v1.3). The C mark (same code with two texts) came from an old automatic pass; the code and name text in the manual is single and matches. Fixes: Axpert fault 01, 02, 03, 07 steps now carry the remedy from the manual Trouble Shooting table instead of a placeholder line; SolarEdge 2xE name no longer ends with the half sentence If the fault persists. The Axpert warnings have no remedy in the manual tables (description and beep only). Not V.
- Verification column now: V 429, A 1937, T 32, C 0, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.37 (2026-11-29, build r67)
Review-only round: SOFAR HYD-ES 59 records T to A, compared code by code with the official SOFAR HYD 3K~6K-ES User Manual V1.0 (2022-03-25), Table 7-1 Eventlist, downloaded from the official SOFAR download site (the old source was a reseller copy). All 59 codes exist in the manual. Defects fixed: ID73 and ID74 were swapped (the manual has ID73 incorrect input mode and ID74 input current too high, unrecoverable hardware fault); ID07 wrongly said the manual gives no remedy (the manual says check whether the grid voltage fluctuates greatly); ID82 wrongly said no remedy (the manual says make sure the grid frequency is within the acceptable range). Names changed to this edition: ID07, 48, 60, 67, 75, 76, 81, 82, 83, 84, 85, 94. Many records carry app-added lines Qualified technician only, which are not manual text. Not V.
- Verification column now: V 429, A 1926, T 32, C 11, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.36 (2026-11-29, build r66)
Review-only round: Huawei SUN2000 47 of 67 records T to A, compared with the official Huawei support site Inverter Alarm Reference (EDOC1100345192, one page per alarm, page update dates 2026-01). The old source was a third-party copy of Issue 01 (2023-12-13); the source entry now points to the official site. 13 names changed to the official wording (for example 2093 Abnormal DC switch is DC Switch Status Abnormal, 2099 to 2101 Local Access Certificate is App Communication Certificate). 38 records had only a placeholder step; their steps now come from the official page (cause plus suggestions, capped at 8 lines). 20 records stay T: 14 (2004, 2005, 2032, 2036, 2038, 2040, 2061, 2077, 2088, 2089, 2104 to 2107) were only found in a different Huawei document (Smart Power Control System Alarm Reference), and 6 (2003, 2021, 2063, 2067, 2068, 2103) were only found in non-English editions. Not V.
- Verification column now: V 429, A 1867, T 91, C 11, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.35 (2026-11-29, build r65)
Review-only round: Sol-Ark 12K 33 records B to A, compared one by one (code, name, cause and remedy) with the Sol-Ark 12K Indoor Legacy manual (September 21, 2020), Error Codes table pages 36-37, fetched directly from sol-ark.com. All 33 match. This is the legacy 12K model; newer Sol-Ark models may differ. Not V.
- Verification column now: V 429, A 1820, T 138, C 11, B 0, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.34 (2026-11-29, build r64)
Review-only round: Victron VE.Bus 30 and 31 Ghost errors N to A, text match with the official VE.Bus error codes page (heading Error 30 and 31 - Ghost errors, same description and remedy). Not V. Remaining N 3: GoodWe 2 and APsystems 1, kept N because the manuals list no failure state.
- Verification column now: V 429, A 1787, T 138, C 11, B 33, N 3 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.33 (2026-11-29, build r63)
Review-only round: Growatt XH 3 (Warning 204, 207, 404) and INVT XG100-150KTR-PRO 2 (alarm ranges 01-01 to 01-10 fan speed low, 03-01 to 03-20 string current) N to A, text match against the official manuals fetched directly (Growatt XH troubleshooting table, INVT Table 7-2). Not V.
- Verification column now: V 429, A 1785, T 138, C 11, B 33, N 5 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.32 (2026-11-29, build r62)
Review-only round: Felicity IVEM-II 27 records N to A, compared one by one with the official manual 358-010386-01 (IVEM8048-II / IVEM12048-II) warning and fault tables on pages 42-45, read from page images. The manual text and pages came through the parent (not fetched by this agent). Fixes: code 29 had no remedy but the manual says restart, then return to a repair center; code 40 now carries the shared remedy of 40-42; code 43 got the final contact-installer step; names of 50 and 51 now follow the manual wording. Not V.
- Verification column now: V 429, A 1780, T 138, C 11, B 33, N 10 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.31 (2026-11-29, build r61)
Review-only round: Hoymiles 130 Offline and 209 No input (PV-1) N to A, text match against official HMS-300-500-1T manual (fetched directly, troubleshooting alarm table). GoodWe DT/SDT manual fetched; its 2 N records (No display, Wi-Fi module fails to connect) are symptoms with no listed failure state and stay N. Not V.
- Verification column now: V 429, A 1753, T 138, C 11, B 33, N 37 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.30 (2026-11-29, build r60)
Review-only round: 164 records N to A (code and name text match) using full official-manual text archives supplied through the parent (not fetched by this agent; the browser cannot reach those hosts): FoxESS H1/AC1 G2 70 (section 9.1; all 70 names and all manual steps found), SolaX X3-PRO G2 38 (12.2 tables 12-1 and 12-2), Megarevo R12-R16KLNA-P6 41 (section 11 table), Growatt SPH 3000-6000TL-HU 15 (section 8.1, two-column layout checked by hand pairing). One correction: Megarevo code 42 Gfci fault name said residual current device fault, the manual says only that the inverter may be damaged; name fixed. Some steps in these records add general safety advice that is not manual text (for example shock-risk lines); this is checked in the later detail round. Not V.
- Verification column now: V 429, A 1751, T 138, C 11, B 33, N 39 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.29 (2026-11-29, build r59)
Review-only round: Axpert VM III 3 and SolarEdge 3 records N to A (match official manuals). REAL DEFECT FIXED in SolarEdge: codes 2xE and 2xF were merged. The manual has 2xE = AC voltage surge and 2xF = DC overvoltage (system normally eliminates it; turn OFF the inverter switch, check strings, re-commission). A wrong duplicate 2xE record (merged text, id 602, verification C) was REMOVED and logged; 2xF record rewritten from the manual. 2x1A and 2x1C category corrected to internal. MIN_RECORDS lowered 2402 to 2401 only because of this logged removal. Not V.
- Verification column now: V 429, A 1587, T 138, C 11, B 33, N 203 (total 2401). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.28 (2026-11-29, build r58)
Review-only round: 21 records N to A by text match with official manuals: Enphase IQ7A 5 (LED table), Solis 25-50K 4 (Table 9.1), KACO NX3 M2 4 (section 10.5), SMA STP TL-30 4 (event list), SRNE HESP 4 (fault table, codes 45, 52, 56, 57). No corrections. Not V.
- Verification column now: V 429, A 1581, T 138, C 12, B 33, N 209 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.27 (2026-11-29, build r57)
Review-only round: EPEVER IPower 5 LED/buzzer records N to A (match the official IPower manual LED table and troubleshooting chapter 7). No corrections. Not V.
- Verification column now: V 429, A 1560, T 138, C 12, B 33, N 230 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.26 (2026-11-29, build r56)
Review-only round: APsystems DS3 4 LED-state records N to A (match manual sections 6.1.2 and 6.1.3). The 5th record (Startup: no ten green blinks) stays N: the manual only states that ten blinks mean a good startup and lists no failure state. Not V.
- Verification column now: V 429, A 1555, T 138, C 12, B 33, N 235 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.25 (2026-11-29, build r55)
Review-only round: ABB/FIMER UNO-DM 5 records N to A (codes, messages and causes match the official product manual, maintenance chapter alarm table: SET COUNTRY, Missing Grid, W010, W011, E001). No corrections. Not V.
- Verification column now: V 429, A 1551, T 138, C 12, B 33, N 239 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.24 (2026-11-29, build r54)
Review-only round: Solplanet ASW-S-G2 7 records N to A (codes and corrective measures match the official manual, section 11). One correction: codes 61, 62 are listed with a different measure (DRED device) than 41-47, record text fixed. Not V.
- Verification column now: V 429, A 1546, T 138, C 12, B 33, N 244 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.23 (2026-11-29, build r53)
Review-only round: Studer Xtender 8 records N to A (number and name match the official Xtender manual, chapter 15 Troubleshooting table). No corrections. Not V.
- Verification column now: V 429, A 1539, T 138, C 12, B 33, N 251 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.22 (2026-11-29, build r52)
Review-only round: Delta RPI 14 records N to A (names, causes and actions found in the official Delta RPI M15A-M20A manual, Tables 7-1 and 7-2). Delta records have no numeric code, the manual lists messages by name only. No corrections. Not V.
- Verification column now: V 429, A 1531, T 138, C 12, B 33, N 259 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.21 (2026-11-29, build r51)
Review-only round: CPS 15 records N to A (text match of alarm/protection names, definitions and causes with the official CPS 36kW manual, Table 7-2, pp.83-89). No corrections. Not V.
- Verification column now: V 429, A 1517, T 138, C 12, B 33, N 273 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.20 (2026-11-29, build r50)
Review-only round: Afore 16 grouped range records N to A (text match of codes and names to the official manual, pages 39-44). Range A33-A49 corrected to A33-A56 (Pv1-Pv24 AbnormalFault, per manual). Not V.
- Verification column now: V 429, A 1502, T 138, C 12, B 33, N 288 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.19 (2026-11-29, build r49)
Review round (no new records): Deye SUN-5/12K-SG04LP3 25 N records compared with the official manual PDF (read in full): code and name found in the fault table. No corrections needed. The 25 moved N to A (text match, not V).
- Verification column now: V 429, A 1486, T 138, C 12, B 33, N 304 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.18 (2026-11-29, build r48)
Review round (no new records): REFUsol 20K-50K 22 N records compared with the official user manual PDF (read in full): code and identifier checked in the alarm table, descriptions in the app are short paraphrases of the official ones. No corrections needed. The 22 moved N to A (text match, not V).
- Verification column now: V 429, A 1461, T 138, C 12, B 33, N 329 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.17 (2026-11-29, build r47)
Review round (no new records): Schneider Conext SW 30 N records compared with the official Owner's Guide PDF (read in full): code, name, thresholds, escalation rules and remedies checked against the fault table. No corrections needed. The 30 moved N to A (text match plus detail check on sampled rows F1, F2, F44, F47 to F49, F57, F59, F63, F69, F79, F86, F88 to F90, W92, W93; not V).
- Verification column now: V 429, A 1439, T 138, C 12, B 33, N 351 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.16 (2026-11-29, build r46)
Review round (no new records): MUST PV1800 PRO 43 N records compared with the official manual PDF (scanned text, read by OCR, 32 pages). Names of 07, 57, 58 corrected: the fault reference table lists 57 as Inverter control current sensor error and 58 as Inverter output voltage is too low, the troubleshooting table lists them as internal components failed and output abnormal. The 43 moved N to A (text match, not V). Remedy text was compared only for the codes shown in the troubleshooting table.
- Verification column now: V 429, A 1409, T 138, C 12, B 33, N 381 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.15 (2026-11-29, build r45)
Review round (no new records): Steca StecaGrid 21 N records compared with the official manual PDF (read in full). Code 0A0174 was corrupted by a PDF extraction error (name 4,667 characters of unrelated manual text, step 1,901 characters); rewritten to the official 'P15V aux. supply PS: P15V supply voltage at the power section is too low.' / 'Please contact Service.'. All 21 moved N to A (text match, not V).
- Verification column now: V 429, A 1366, T 138, C 12, B 33, N 424 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.14 (2026-11-29, build r44)
Review round (no new records): Fronius 89 N records compared with the official e-Manual 4204101909. 10 names corrected to the official wording, code 457 was described wrongly (official: Grid voltage relay fault) and is fixed including its step, source link corrected (the cited PDF has no code table). The 89 moved N to A (text match, not V). Details beyond code, name and remedy were not compared.
- Verification column now: V 429, A 1345, T 138, C 12, B 33, N 445 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.13 (2026-11-29, build r43)
Verified-share round: 116 N records moved to A by reading full official PDFs (EPEVER UPower-Hi 30, SRNE HESP 53, Steca StecaGrid 33). Code and name found in the official table.
- Verification column now: V 429, A 1256, T 138, C 12, B 33, N 534 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.12 (2026-11-29, build r42)
- r42 data: new series SMA Sunny Boy US (3.0-US to 7.7-US), 59 events with corrective measures (data21.js) from the official SMA manual SBx1SPUS40, Event messages table (manuals.sma.de); the whole table was readable, informational events without corrective measures are not included. Marked A (text from the official page). Brand count reaches 60 (target). Keywords for Sunny Boy US models added; tested through the real page UI (7 queries). Known limits: a query such as 'Sunny Boy 5.0-US 3501' shows both the older SMA record and the new series record; the plain query 'Sunny Boy 3.0 error' finds nothing (no keyword for it).
- Verification column now: V 429, A 1140, T 138, C 12, B 33, N 650 (total 2402). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.11 (2026-11-29, build r41)
- r41 data: new series SMA Sunny Tripower CORE1-US, 49 events with corrective measures (data20.js) from the official SMA manual STPxx-US-41, Event messages table (manuals.sma.de); the whole table was readable, informational events without corrective measures are not included. Marked A (text from the official page). Keywords for CORE1 / STP 50-40 added; tested through the real page UI (6 queries). Known limit: a query like 'SMA Core1 3501' shows both the older SMA record and the CORE1 record.
- Verification column now: V 429, A 1081, T 138, C 12, B 33, N 650 (total 2343). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.10 (2026-11-29, build r40)
- r40 data: new series SMA Sunny Island, 110 event messages with corrective measures (data19.js) from the official SMA Sunny Island manual SI-12, Event Messages table (manuals.sma.de). Only rows with corrective measures that were fully readable are included (the first part of the table; the rest was beyond the reader limit). Marked A (text from the official page). Keywords for Sunny Island added; tested through the real page UI (6 queries): Sunny Island 6612, 7101, 1405 return the right records; SMA 3501 and Fronius GEN24 controls unchanged.
- Verification column now: V 429, A 1032, T 138, C 12, B 33, N 650 (total 2294). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.9 (2026-11-29, build r39)
- r39 data: new series Fronius Primo GEN24 / Symo GEN24, 7 state codes (1001, 1024, 1030, 1036, 1112, 1175, 1196) with reasons and solutions from the official Fronius GEN24 state-code support page (data18.js). Marked A (text copied from the official page). Keywords for GEN24 added; tested through the real page UI (6 queries): GEN24 queries return the GEN24 records, Fronius Symo 102 and 107 still return the SnapINverter records. The page's Solar.web group 994-999 has no description and is not included.
- Verification column now: V 429, A 922, T 138, C 12, B 33, N 650 (total 2184). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.8 (2026-11-29, build r38)
- r38 verification: 19 records moved from N to A: Growatt TL/MTL troubleshooting document (18 of 18: named faults match numbered headings, error codes 100-122 match their sections) and Sungrow SG2-8K G2 Premium error list (code 201, bus voltage too low). Text match, not a device test.
- Verification column now: V 429, A 915, T 138, C 12, B 33, N 650 (total 2177). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.7 (2026-11-29, build r37)
- r37 verification: 144 records moved from N to A: SolarEdge (115 of 118; code and description found in the same row of the official SolarEdge error-code table) and Delta RPI-M15A/M20A (29 of 43; fault name found as a table cell in the official manual). 3 SolarEdge and 14 Delta records did not match and stay N.
- Verification column now: V 429, A 896, T 138, C 12, B 33, N 669 (total 2177). This is a text match against the official page, not a device test. Not tested on a real phone.

## Release 2.6 (2026-11-29, build r36)
- r36 verification: 57 records moved from "not yet checked" (N) to "found in an official file by automatic check" (A): Victron VE.Bus error codes (23 of 25, code and name found on the official Victron page), SMA (21 of 26, code and name found in the official SMA manual page) and KOSTAL (all 12, code and name found in the official event list PDF). 6 records did not match and stay N (Victron 30 and 31, SMA 3601, 3701, 6001-6438, 6501-6511). This is a text match on code and name, not a device test. Not-yet-checked is now 813 (was 870); verified V+A is 1181 of 2177. dev-data.json verification counts were stale (V 142) and are corrected to the database values.
- r36 UI test (headless Chrome, 5 queries): Kostal 5023 shows the 🔎 status, Victron 30 still shows ❔. Not tested on a real phone.

## Release 2.5 (2026-11-29, build r35)
- r35 data: new brand EG4 (12kPV hybrid), 38 named LCD faults and alarms (15 faults, 23 alarms; the guide has no numeric codes) from the official EG4 12kPV Troubleshooting & Maintenance Guide v1.2.8, sections 4.3.1 and 4.4 (data17.js). Rows whose meaning/steps were ambiguous in the extracted text were left out (Model fault, Bus short circuit, Relay fault, Vbus over range, M8/M3 Tx, M8 Rx, Bus sample, Inconsistent).
- r35 accuracy: brand keywords for EG4 / 12kPV. Tested through the real page UI in headless Chrome (9 queries): all 6 EG4 queries return the right EG4 record; FIMER, Tigo, Deye controls unchanged. Not tested on a real phone.

## Release 2.4 (2026-11-29, build r34)
- r34 data: new brand FIMER PVS-330-TL, 42 alarms (IDs 2001-2077) from the official FIMER PVS-330-TL Inverter Alarm Manual (data16.js). Only alarms whose sections were fully readable were added; alarm 2080 and IDs 2081-61440 are not included yet. Steps are the manual suggestions; severity and impact as stated in the manual.
- r34 accuracy: brand keywords for PVS-330 / PVS330 / fimer pvs. Tested through the real page UI in headless Chrome (8 queries): 5 PVS-330 queries return the right record; Tigo, SAJ, Deye controls unchanged. Not tested on a real phone.

## Release 2.3 (2026-11-29, build r33)
- r33 data: new brand SAJ (Sununo Plus 1-6K), 37 error codes from the official SAJ user manual V6.02, Chapter 7 Table 7.1 (manual pages 42-44) (data15.js). Steps come from the matching row of Table 7.2 where it has one; for codes without a row the record says the manual gives no specific steps. The table text was garbled by the PDF extraction for some rows (codes 51-86), so those names follow the readable part of each row. Database rebuilt: 2097 records, 54 brands. Not page-image checked.
- r33 accuracy fix: brand keywords for SAJ plus full-word aliases ("No Grid Error" for "No Grid Err"). Before the alias fix, "SAJ no grid error" returned no match; after: 2 cards (master and slave). 8 queries through the real page UI in headless Chrome, Tigo and Deye controls unchanged. Not tested on a real phone.

## Release 2.2 (2026-11-29, build r32)
- r32 data: new brand Tigo (EI Inverter, US), 25 records from the official Tigo Help Center article "EI Inverter (US) - Fault and Warning Codes" (data14.js): 22 numeric codes (201-207, 302-304, 401-420, 607; codes 404, 405 and 607 are used by both a warning and a fault, so each is one record) and 3 named faults whose code is missing in the article. Database rebuilt: 2060 records, 53 brands. Checked against the extracted article text. The article's attached code spreadsheet was not read.
- r32 accuracy fix: brand keywords for Tigo. Tested through the real page UI in headless Chrome (10 queries): 6 Tigo queries return the Tigo record; Anern, GoodWe, Sigenergy, Deye controls unchanged. Not tested on a real phone.

## Release 2.1 (2026-11-29, build r31)
- r31 data: new brand Anern (IP65 single-phase hybrid inverter), 37 records from the official anern.com user manual: 30 fault codes (01-99, section 5.5) and 7 named warnings (section 5.6) (data13.js). The manual gives only the event name and a one-line description per code, no repair steps, so each record says so instead of inventing steps. Database rebuilt: 2035 records, 52 brands. The 2000-fault milestone is passed; "all verified" is not (about 870 older records are still unchecked). Checked against the extracted table text, not page images.
- r31 accuracy fix: brand keywords for Anern. Tested through the real page UI in headless Chrome (10 queries): 6 Anern queries return the Anern record; GoodWe, Axpert, Sigenergy, Deye controls unchanged. "AN-SCI02 07 overload" shows the warning card first and the fault card second. Not tested on a real phone.

## Release 2.0 (2026-11-29, build r30)
- r30 data: new series "GoodWe hybrid ET / EH / ES / BT (app error codes)", 28 records from the official GoodWe Troubleshooting Guide V1.0 (2023-03-10), section 4.3: 23 numeric codes (00-31 as shown in the app; codes 09/17/29 are one record) plus 5 named faults without a code (data12.js). Not added: codes 05 and 14 (Auto test) because the guide gives no cause or steps ("N/A"), and the system/battery tables in section 5 (no error codes). Database rebuilt: 1998 records, 51 brands. Checked against the extracted table text, not page images.
- r30 accuracy fix: brand keywords for the GoodWe hybrid series (GoodWe ET/EH/ES/BT/SBP, PV Master, SolarGo). Tested through the real page UI in headless Chrome (10 queries): "GoodWe ET 10", "GoodWe ES ground I failure", "GW10K-ET 09" return the new series. Known limit: "GoodWe ET error 13" shows both GoodWe families (an older DNS-series record first), since code 13 exists in both. Not tested on a real phone.

## Release 1.9 (2026-11-29, build r29)
- r29 data: new brand Sigenergy (SigenStor), 45 codes from the official Sigenergy "Alarm list" PDF v04 (2024-11-18): inverter 1001-1027, battery 2001-2008, all-in-one 3001-3015 (not all), gateway 4001/4004 (data11.js). Not added: EV charger 5xxx, codes 3009/3010/4003 (text unclear in the extracted PDF). Database rebuilt: 1970 records, 50 brands. Marked "checked by hand" against the extracted table text, not against page images.
- r29 accuracy fix: brand keywords for Sigenergy/SigenStor/mySigen. Tested through the real page UI in headless Chrome: 6 Sigenergy queries each returned the right record; 4 older-brand control queries unchanged. Not tested on a real phone.

## Release 1.8 (2026-11-29, build r28)
- r28 data: two new brands from official manuals, 43 named faults, no numeric codes in either manual. Livoltek Hyper 3~6kW hybrid: 28 alarms, manual section 9.1, manual pages 61-63 (data9.js). Sineng SP series PV inverter: 15 alarms, Table 6-2, manual pages 40-42 (data10.js; the PV1-PV12 string alarms are one record each). Database rebuilt: 1925 records, 49 brands. All 43 compared against the manual tables and marked "checked by hand".
- r28 accuracy fix: brand auto-detection keywords for Livoltek and Sineng. Before: "SP-120K-BL Insulation resistance abnormal" returned an SRNE record, "Hyper 5kW EPS Short Fault" returned Hypontech code 5, "Livoltek BMS Lost" showed an extra card. After: each returns the correct Sineng/Livoltek record only. 10 queries through the real page UI in headless Chrome, 3 changed from wrong to right, 7 unchanged.

## Release 1.7 (2026-11-29, build r27)
- r27 data: new series "Hypontech HES-3000~6000T (hybrid)": 22 codes (1-18, 21-24) from the official Hypontech HES manual, manual pages 34-38 (new data8.js, database rebuilt: 1882 records, 47 brands). All 22 compared against the manual table, marked "checked by hand". Codes 21-24 differ from the HPS series, so it is a separate series.
- r27 accuracy fix: brand auto-detection keywords for Hypontech HPS, Hypontech HES and Solinteg (app.js BRAND_KW). Before: "Hypontech HES error 23" returned a Studer Xtender record, and "MHT-10K Hard Fault" returned Hypontech code 10. After: both return the right Hypontech/Solinteg record. Tested through the real page UI in headless Chrome (8 queries, 3 changed from wrong to right, 5 unchanged).

## Release 1.6 (2026-11-28, build r26)
- r26: new brand "Solinteg MHT hybrid inverter": 29 named faults (no numeric codes in the manual) from the official Solinteg manual, section 9.1 Error Message, manual pages 70-74 (new data7.js, database rebuilt: 1860 records, 46 brands). All 29 compared against the manual table and marked "checked by hand" in verif.js.

## Release 1.5 (2026-11-28, build r25)
- r25: new brand "Hypontech HPS-9000~10000 Pro": 21 fault codes (1 to 18, 21, 26, 27) from the official Hypontech manual V1.00 (hypon.com), section Full Error Code and Corrective Measures, manual pages 17-20 (new data6.js, database rebuilt: 1831 records, 45 brands). Each record compared against the manual table by hand and marked "checked by hand" in verif.js. Not added: the Hypontech HHT 3-phase hybrid series (manual found in French only on the official site; will be added only after a careful translation check).

## Release 1.4 (2026-11-28, build r24)
- r24: the fault data moved into a real SQLite database (inverterfix.db, 1810 records, 44 sources, tables sources/faults/steps/aliases) read in the browser with sql.js (wasm). Same records and same results: all 1810 records compared field by field (0 mismatches), verification states unchanged (V142 A615 T138 C12 B33 N870). Reproducible build (db_export_js.js, db_build.py, db_verify.py). Works offline after the first load. Fallback to the old data files if the DB fails to load. Size: DB 680 KB (169 KB gzip) plus sql.js 750 KB (359 KB gzip). Not tested on real phones.

## Release 1.3 (2026-11-28, build r23)
- r23: verification-state badge on every fault card (verif.js, new). States: checked by hand against the official manual (142), text found automatically in an official-domain document (615), third-party copy (138), conflict: same code with two texts (12), dead source link (33), not yet checked (870). Built from db_quality_report.json (2026-11-27) matched by brand+code+name, plus a text check of the Deye US/AM2 series against its PDF. The badge says automatic checks are not tests on a device. dev.html shows the counts.

## Release 1.2 (2026-11-28, build r22)
- r22: new brand series "Deye US/AM2 (SG01HP3-US-AM2)": 28 fault codes (F01 to F64) from the official Deye manual, Chart 7-1 (new data5.js). Existing Deye records unchanged: codes differ between Deye series (for example F55). db_check now separates Fault/Warning pairs from real duplicates (6 groups became 1 real group plus 5 pairs). dev.html explains the 237 records without code (named faults, no number in the manual). Deye W-codes: not found in any of 5 official Deye manuals checked, nothing added.

## Release 1.1 (2026-11-28, build r21)
- r21: anonymous usage counter. The app sends a random device ID (made in the browser, stored in localStorage) once per session ("open") and once per diagnosis ("diag"). The Worker keeps counts only (devices, sessions, diagnoses, photo reads, last 14 days) in a free Cloudflare KV store. No IP, name, email or image is stored. Shown live on dev.html. No visible change in the app.

## Release 1.0 (2026-11-28, build r20)
- r7: removed the on-device OCR library; every picked or captured image goes straight to the AI read. Diagnostics line under the image (steps, status, ms), global error capture, 30 s fetch timeout, 25 MB file limit.
- r8-r12: result and brand chooser now show inside the Capture tab (the result element was hidden on that tab, the root cause of "no response"). Server connection test added (hidden again in r17).
- r13-r14: all visible mention of external AI services removed; device brand suggestion from the image (a button, never auto-selected).
- r15: mobile layout fix at 360px (button row wraps, long text wraps); on-demand approximate Arabic translation of steps.
- r16: removed an html/body overflow rule that was the suspected cause of the page not scrolling.
- r17: Capture tab keeps two buttons: open camera, choose image. Removed: system-camera button, manual AI button, connection test button. Reading starts automatically.
- r18-r20: professional text report (cover, reference number, summary, steps with approximate Arabic, safety, source, footer, page numbers, A4). Captured image and caption included when the diagnosis came from an image. Report button, print button and browser print all produce the same report.
- Added db_check.js (database validation), dev.html + dev-data.json (development dashboard), TEST_REPORT.md, RELEASE_NOTES.md, DAILY_DEVELOPMENT_LOG.md, ROADMAP.md.
- No database record was deleted. 1782 records, 43 brands (unchanged).
