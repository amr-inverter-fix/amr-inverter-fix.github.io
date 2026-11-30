# Review defect log

| Date | Build | Brand | Code | Defect | Fix |
|---|---|---|---|---|---|
| 2026-11-29 | r71 | Megarevo | 41 records | Steps held advice not in the manual | Rewritten to the manual table; safety advice kept only as labelled added note |
| 2026-11-29 | r74 | SMA | 5-digit codes | Search read only 2-4 digits, so 5-digit event codes showed no match | Search now reads up to 6 digits |
| 2026-11-30 | r75 | Kostal | 5055 | Footnote mark "1" glued into a step ("installation1 Check") | Removed; text now matches manual wording |
| 2026-11-30 | r75 | SolarEdge | 2x1A, 2x1C | Name "Internal error" is not in the manual (manual gives code and "Contact SolarEdge support" only) | Left at A, not promoted |
| 2026-11-30 | r76 | ABB | W005 | Name says "below the minimum limit", manual says the voltage "exceeds the minimum limit" (manual wording) and the record leaves out the manual step on a much lower voltage at the supply point | Left at A, to be reviewed |
| 2026-11-30 | r77 | Offline | verif.js | Not in the service worker precache list; right after the first visit it was not cached, so the verification badges were not guaranteed offline | Added to the precache list (tested, see changelog) |
| 2026-11-30 | r77 | SRNE | 57 records | Manual (HESP 16-20kW, 7.1 Fault Codes) gives only code, name and "affects output" yes/no and a one-line description. The record steps are mostly advice that is not in the manual | Not promoted. Needs a rewrite to the manual text with labelled added notes, awaiting decision |
| 2026-11-30 | r78 | SRNE | 57 records | (fix of the r77 finding) Steps were mostly advice not in the manual | Rewritten: name and description from 7.1 Fault Codes, cause and remedy from 7.2 Troubleshooting where the manual has them (codes 01, 03, 04, 06, 13, 14, 19, 20, 21, 26, 28), the manual's general closing text, and the old advice kept only as "Added note (not from the manual)". All 57 to V. Code 03: manual text says "circuit-breaker is off", likely a manual typo; labelled note added |
| 2026-11-30 | r80 | Delta | 43 records | Closing line "If it persists, contact Delta service." not in the manual; NTC1-4 and Temperature Low lacked the manual component references (RTM1, RTB1, RTG1, RTH1) | Line relabelled "Added note (not from the manual)"; references added |
| 2026-11-30 | r82 | REFUsol | 2 records (58, 59) | In the manual one Solution cell (checked on the rendered page) covers IDs 57, 58 and 59, including "Ensure that the mounting position and method both comply with the necessary requirements."; records 58 and 59 had only the second sentence | Added the missing sentence to 58 and 59 |
| 2026-11-30 | r86 | Enphase | 1 record (Status LED flashing red) | Voltage range 207 to 253 VAC was given without the manual IQ 7A exception (219 to 264 VAC) | Exception added from the manual troubleshooting table; other 4 Enphase records unchanged |
