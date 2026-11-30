# Privacy review (2.137, 2026-11-30). Code read of app.js, sw.js, index.html. Not a legal review.

Method: grep and read of every network call, storage key and device API in the shipped files; ai_consent_test.js (14/14) checks the consent gate in headless Chrome with the worker requests intercepted.

| Data | Leaves the device? | When | Evidence |
| --- | --- | --- | --- |
| Fault database, search, history, favourites, language, theme, local usage log (invlog: brand, code, text flag, time; last 500) | No. Stored in localStorage on the device only. "Clear" buttons exist for the log and history. | never | app.js saveHist, renderAn |
| Photo of the inverter screen | Yes, to the AI image service through the project worker (/read), as a base64 image plus mime type | only after the consent dialog: accept once (5 min) or accept and remember; decline sends nothing | app.js aiVisionRead, aiConsentAsk; ai_consent_test.js |
| Chat text | Yes, to the AI service through the worker (/chat): system text plus messages | same consent gate | app.js aiChatCall |
| Usage ping | Yes, to the worker (/ping): a random 32-hex device ID created on the device and an event name (open, diag) | only after "accept and remember" (inv_ai_ok=1); not after "accept once" (test item 10: 0 requests) | app.js ping, devId; ai_consent_test.js items 10 and 12 |
| Camera | Used locally for the photo only; getUserMedia asks the browser permission | on user action | app.js |
| Location, contacts, microphone, cookies, third-party scripts, analytics | Not used (no calls found in the shipped files) | | grep |
| Other hosts | wa.me share links (user taps) and the worker host; one SMA manual link as a reference link | user action | grep |

Finding (2.137): the consent dialog said only that the photo or chat text is sent. The usage ping (random ID + event) after "accept and remember" was not mentioned. Fixed in 2.137: the dialog now states it in Arabic and English. The ID is random and made on the device. The existing "forget my choice" button now also deletes the stored ID (2.137; before, only the choice was cleared and the ping stopped).

Open items: (1) worker side retention and logging of images, text and IDs has not been verified by me (worker gate: no changes to logging without the owner); (2) hostile-file input test done in 2.138 (hostile_file_test.js 36/36, one defect fixed: undecodable files were uploaded to the AI worker when consent was given); (3) no real phone test.
