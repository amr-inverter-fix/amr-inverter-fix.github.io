# Photo test report (2.120, live site, 16 real photos)

Method: each photo was loaded into the live app (index.html, consent accepted once) and the screen result was recorded. The photos are NOT in this repository (kept local by the owner's rule). Ground truth is the tester's own reading of each screen. The owner has not confirmed true codes for the "no clear fault" photos, so those rows are not scored as right or wrong. This is a test of the image-reading path on photos, not a device test and not a statement about any inverter.

Date: 2026-11-30. Worker AI reads used: 20 (first run) plus a re-run of 6 after a worker prompt experiment.

## Result by category

| Category | Photos | Result |
|---|---|---|
| A. Colour screens and message screens | p01 W03, p02 W04, p03 "Vac Failure", p04 F13+F56, p14 "PV Isolation Low" | 5/5 read as seen. W03, W04, "Vac Failure", "PV Isolation Low" are not in the database (3 match by number only to KSTAR, flagged NEEDS_VERIFICATION). |
| B. Seven-segment panels with FAULT lit | p07 52, p08 19, p09 22, p12 02, p16 08 | 5/5 read as seen in the first run. Brand matched by number only, all NEEDS_VERIFICATION. Re-run: p07 returned "FAULT not clearly lit" once (no automatic code), so the read is not fully stable. |
| C. Seven-segment panels, FAULT not clearly lit or no fault | p05, p06, p10, p11, p13, p15 | 0 automatic codes, 0 wrong codes. The chooser lists the numbers. p11 returned code 02 on one run and the chooser on another. |

Wrong automatic code: 0 of 16 in the first run.

## Known defects (open)

| Photo | Seen on screen (tester) | App chooser shows | Cause |
|---|---|---|---|
| p06 | 2018 | 201.8 | AI read adds a decimal point |
| p10 | 2592 | 259.2 | same |
| p15 | 533 | 53.3 (and 2639) | same |
| p13 | S11 | 511 | letter read as digit |

These come from the worker's AI read, not from the app database. A worker prompt wording change (no decimals unless lit, keep letter prefixes) was deployed and measured: no defect fixed, p07 lost its automatic code. It was rolled back to the earlier version the same day. Status: OPEN, not fixed.

## Worker logging check (code review)
The worker source has no console logging. Its only storage is a key-value counter store: a random device id with first-seen date and aggregate counts. No image, chat text, IP or code is stored. The dashboard log viewer was not opened, so only the code review is verified.

## Not verified
Real phone camera tests, true codes for photos p03, p05, p06, p10, p11, p13, p15, brand of each photo.

## After 2.121 (chooser change), same photos, live site
The chooser now also offers a value without the decimal point. p06 offers 2018, p10 offers 2592, p15 offers 533: the true value is selectable on 3 of 3. p13 (S11) is still read as 511 by the AI and stays OPEN (the hint tells the user to type a lettered code by hand). The AI read itself did not change.
