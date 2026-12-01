# Release procedure (owner directive 2026-11-30, section 8)

Written in 2.150 so the release steps are in the repo and not only in the agent's work folder. Every step below is a command or file in this repo.

Prerequisites: python3, node 22, Google Chrome (headless), the repo checked out on the branch `dev` at the latest `main`.

1. Edit data or code. After ANY data edit rebuild the database from the repo root:
   `node db_export_js.js /tmp/snap.json && python3 db_build.py /tmp/snap.json inverterfix.db && python3 db_verify.py /tmp/snap.json inverterfix.db`
   Expected last line: `mismatches: 0`.
2. Bump the version once per release: `python3 bump_version.py N` where N is the new build number (footer shows rN-1 before). It raises the service worker cache number in sw.js and sets the footer label in app.js together. It refuses to run twice.
3. Real update test, old build against new build. Put the previous published build in a folder (for example `git archive origin/main | tar -x -C /tmp/old`) and run:
   `node sw_update_test.js /tmp/old .`
   Expected: 5 PASS lines, `SW TEST failing: 0`, exit code 0. The test exits 1 if any assertion fails or on an error. It is run by hand for each release, it is not a CI job.
4. Write the release notes into CHANGELOG.md, DAILY_DEVELOPMENT_LOG.md, TEST_REPORT.md, REVIEW_DEFECT_LOG.md and DIRECTIVE_CHECKLIST.md (statuses with evidence).
5. Regenerate the reports: `python3 generate_reports.py --with-retrieval` (measures the 727 synthetic code queries in Chrome when the app, search code or database changed), then `python3 generate_reports.py --check`.
6. Run the local checks: `python3 ci_checks.py` (it must end with CI OK) and `python3 consistency_check.py` (CONSISTENCY OK).
7. Push the files to branch `dev` and open a pull request into `main`. The ruleset "main requires CI" requires the checks ci, browser, ui and extra to pass before the merge button is enabled.
8. After the merge, GitHub Pages publishes from `main`. Check the live site: footer build label, `sw.js` cache name, `current_status.json` version and counts.

Limits: the update test is not part of CI. The service worker is network-first, so a user gets the new files on the next online load; offline use covers code search only (AI image reading and chat need internet). Release steps were run through the GitHub web editor, not a local git push; nothing here needs a secret.
