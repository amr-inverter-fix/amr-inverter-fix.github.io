# Review quality system (record verification)

Started: 2026-11-30 (build r75). Applies to every record that is promoted to V.
V means: the record (code, name and fix text) was compared record by record with the official manufacturer manual that matches it. It is not a device test. Category (k) is the app's own grouping and is not in the manuals.

## Per-record checklist (all must be true for V)
1. Source: the manual is an official manufacturer document for the same product family (not a third-party copy, not another model series).
2. Code: the code exists in the manual table for that family, exactly (letters, case, leading zeros).
3. Name: the name is the manual's description, word for word (line breaks, hyphenation and table footnote marks aside). A name the manual does not give (code listed with no description) stays A.
4. Fix steps: every step is either (a) in the manual row for that code, (b) in the manual's general text for that event type (checked against the type table by hand), or (c) a labelled added note ("Added safety note (not from the manual)"). Any other step: rewrite from the manual or stay A.
5. Nothing is joined from another row or another model. Footnote digits and table artifacts are removed from the text.
6. Duplicates: same code and name appearing twice are logged.

## Acceptance criteria
- Automatic check per brand (script compares each record with the manual row for its own code). Result must be 0 unmatched steps for the records that go to V.
- Records the script cannot match are not promoted. They are read by hand against the manual, or they stay A.
- Any step line the script cannot match but that is accepted by hand is listed in the changelog with the reason.

## Sampling and re-verification
- After each round: 10 random records (or 5% if more) from the new V set are re-read by hand against the manual text (second pass).
- Every few rounds: 20 random records from earlier V brands are re-checked the same way. A defect found in a sample means the whole brand goes back to A until re-checked.

## Defect log
Every defect found is written to REVIEW_DEFECT_LOG.md with date, brand, code, what was wrong and the fix.
