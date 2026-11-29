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
