# CARDIO PPDS MASTER - Study edition

An offline study site for cardiology exam preparation: library topics with figures, tables and decision trees,
practice questions with explanations, flashcards with spaced repetition, a timed mock exam, and a progress page.

- **Works offline.** After the first visit the whole site is stored in your browser and opens without internet.
- **No accounts, no server.** Your answers, flashcard schedule and exam history are stored only in your own browser
  on your own device. Nothing is sent anywhere. Different devices do not sync with each other.
- **Back up your progress.** Open *Settings* in the site, section *Backup and restore*, and choose *Download backup* to get a small JSON file.
  On another device or browser use *Restore from a backup file* to load it again. Clearing your browser data also clears your progress,
  so back up first.
- **My Media (optional).** The *My Media* page lets you add your own images, sounds and video clips and mark them. They are kept
  only in your own browser on your own device, are not part of this repository, and are not in the progress backup (use *Export backup*
  inside My Media for them). Do not add anything that identifies a patient. Keep those backup files (`*.cardiolab`)
  outside this repository; its `.gitignore` excludes them.

## Calculators

The *Calculators* tab holds three groups: cardiovascular scores (CHA₂DS₂-VASc/VA, HAS-BLED, TIMI, HEART, Wells, sPESI, ARC-HBR, Killip),
drug calculations (creatinine clearance, eGFR, infusion converter, heparin, tenecteplase, enoxaparin, DOAC dose check) and
echocardiography (LVOT stroke volume, aortic valve area, LV mass, LVEF, mitral and PISA measurements, RVSP, PVR, Qp/Qs, E/e′, LA volume).
Everything is calculated in your browser; nothing typed is stored or sent. Each calculator shows its formula and the source it follows.
Where sources disagree or could not be confirmed, the tool says so instead of giving a number.

The calculators are source files in `tools/calc/`. After changing them run `node tools/calc/build.mjs` (it writes the hashed files in `assets/`,
patches the route into the site bundle, and updates `sw.js` and `upload-manifest.json`), then `node --test tools/calc/tests/*.test.mjs`.
`tools/calc/browser-test.py` drives the real pages with Playwright against a local server (`python3 -m http.server 8765` from the repository root).

## Practice in the simulator

The home screen has a *Patient simulator* card, beside *ECG animations*. It opens `simulator.html`, which shows the Cardiovascular Simulator (https://mosugi98.github.io/cardiovascular-simulator-app/) inside this site, under a *Back to CARDIO PPDS MASTER* link. It needs the internet. The simulator's scores live in the same browser but are not part of the study progress backup.

**Export note.** The card was added by editing `assets/HomeScreen-*.js` and `sw.js` directly, because the export source was not at hand. Add the same card to the home screen in the app source, or the next export will remove it. `upload-manifest.json` has the new size of that file.

## Echo probe trainer

The home screen has an *Echo probe trainer* card. It opens `echo.html`: move a probe around a 3D heart and find the standard
transthoracic views, with labels on the image. The images are **simulated** from a simplified model of a normal heart, the text is
in English with a button that switches to Indonesian, and the anatomy has **not been reviewed by a doctor**. The page is one file with no libraries; it works offline after
the first visit. The reference frames in `echo-media/` are from CardioNetworks ECHOpedia (CC BY-SA 3.0), credited on the page.

The *Guide* tab shows a reading guide for each view: probe position, structures, how to measure, normal values with severity grades and
common pitfalls. The text is in `echo-guides.js`; every table names its source. A cardiologist has **not** checked it yet.

`echo-cases.html` is a pilot set of four video cases (normal heart, dilated cardiomyopathy, mitral stenosis, pericardial effusion). The
clips in `echo-cases/` are real recordings from CardioNetworks ECHOpedia (CC BY-SA 3.0), converted to MP4 with the recording date
removed; the clinical stories and measurements in `echo-cases.js` are invented for practice. They are **not
reviewed by a doctor**, and the diagnosis labels are the source's.

The same page has a **view quiz** (34 real clips, at least 3 for each of the eight views, score per view; `echo-quiz.js`) and a
**review list** of the cases and clips answered wrongly, kept in the browser and deletable. View names follow the source and have
not been checked by a doctor.

After changing any `echo*` file or folder, or after an export of the app, run `node tools/echo/build.mjs`: it adds the card to
the home screen bundle and updates `sw.js` and `upload-manifest.json`.

## Concept webs for the Core Diseases

The first topic of each Core Disease (heart failure, acute coronary syndrome, chronic coronary syndrome, hypertension, arrhythmias) opens with a one-page *concept web*, and the other explanatory topics get their own web in the same style, with six steps named for that topic (the practice, guideline-source and decision-guide topics have none): the disease in one plain sentence in the centre, and six numbered nodes around it (why it happens, what goes wrong inside, what the patient shows, how we confirm it, how we treat it, what can go wrong next), followed by two questions to answer out loud without looking. It is a figure like the others in `data/figures.json`, so it needs no change to the app code.

The content is in `tools/concept-webs/spec.mjs` for the first topics and in `tools/concept-webs/topics/<disease>.mjs` for the others (plain short phrases, drafted for this site and **not clinically reviewed**). After editing it, or after an export from an older source, run `node tools/concept-webs/build.mjs`. It draws the SVGs, puts them into `data/figures.json`, adds the `[[figure:...]]` line and the figure id to the first topic of each disease, and updates the cache token in `sw.js` and the sizes in `upload-manifest.json`. `node tools/concept-webs/build.mjs --check` changes nothing and exits 1 if the data differs from `spec.mjs`. Test: `node --test tools/concept-webs/tests/webs.test.mjs`.

The app shows a figure at most about 450 px tall, so the webs are drawn wide with short phrases. On a phone the text is small: turn the phone sideways or pinch to zoom.

## Not medical advice

This is an educational study aid for exam preparation. It is not medical advice and it is not for use in patient care.
Guidelines change and summaries leave things out: always verify against the full, current guideline before relying on
anything here.

## Content

The material is a mix of converted cv-roadmap content and original material written for this study site.
The sources of individual items are named inside the site where they apply.

## Using the files in this repository

The site is plain files (`index.html`, `assets/`, `data/`, `sw.js`, `manifest.webmanifest`, icons). There is nothing
to install or build. It is published with GitHub Pages; see `.github/workflows/pages.yml`.

Before switching on Pages, check that the repository root shows the folders `assets` and `data` (upload the folders
themselves, not their contents; GitHub Desktop or git copy them as they are). `UPLOAD-CHECKLIST.txt` gives the number of
files each must hold. After publishing, open the site, **Settings**, **Check this site's files**: it lists any file of
`upload-manifest.json` that is missing or incomplete. If the page instead shows "The study app did not start", the `assets` and
`data` folders did not reach the repository: upload them again as folders. All the files here are produced by
the export of the app, so changes made here by hand are lost the next time the site is exported and uploaded.

## Licence

All rights reserved by the author unless a licence file says otherwise.
