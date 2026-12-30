# CUET-PG and NIMCET MCA study portal

[Open CUET-PG](https://mr-dilipkumar.github.io/cuet-pg-mca/) · [Open NIMCET](https://mr-dilipkumar.github.io/cuet-pg-mca/nimcet/)

Use the exam switcher in the header to change courses. This is an unofficial study app based on two public Future Iqra courses.

- [CUET-PG](https://futureiqra.in/courses/mca-entrance-exam/CUET-PG/) includes 500 questions across 6 papers from 2022–2026 (the 5 Future Iqra papers plus **29th March 2026 Shift 1**), the syllabus, a 65-topic study tracker, timed mock tests, and Book Studio.
- [NIMCET](https://futureiqra.in/courses/mca-entrance-exam/nimcet/) includes 2,400 questions from 2007–2026, English and Hinglish solutions, a 204-topic study tracker, timed mock tests, score planning, 48 flashcards and printable question, formula and shortcut books.

## CUET-PG 30-day plan

The [30-Day Plan](https://mr-dilipkumar.github.io/cuet-pg-mca/plan.html) covers all 106 local syllabus items across the subjects in the [NTA SCQP09 syllabus](https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2025/12/202512202087109989.pdf). Each of the 225 questions from 2024–26 contributes once to its primary topic group in `data/plan.js`. The observed counts of 105 computer science, 70 maths and 50 reasoning questions guide the allocation of 11, 8 and 5 study days. The percentages are historical and can change.

Lessons use the 2024 and 2025 papers plus selected questions from the two earlier papers. Days 7 and 14 test previous lessons, Days 21 and 28 revisit complete papers, and Day 29 uses the reserved 2026 paper. Day 30 prioritises errors and skipped questions from that mock. The daily completion list uses `cuet:plan-days`, separate from the topic checklist. Select **All 30 days** for the overview or **Print / PDF** for the weekly schedule.

## CUET-PG revision notes

[Notes](https://mr-dilipkumar.github.io/cuet-pg-mca/notes.html) has an English revision note for every syllabus topic, grouped into the 24 study lessons. Open a topic from the syllabus or use **Read notes** from a study day. Each note includes a key rule, a question with a worked solution, and an exam tip. The lesson links to the same practice set as the study day.

[Computer Science](https://mr-dilipkumar.github.io/cuet-pg-mca/notes.html?filter=cs) opens in **Detailed notes** mode. All 53 topics include a step-by-step example and an original practice question with feedback. Try changing the inputs in [Logic gates](https://mr-dilipkumar.github.io/cuet-pg-mca/notes.html?topic=49) or comparing scheduling policies in [CPU scheduling](https://mr-dilipkumar.github.io/cuet-pg-mca/notes.html?topic=65). **Quick revision** returns to the shorter notes. The browser remembers this setting in `cuet:cs-detail`.

Use the star to bookmark a topic or **Write a note** for your own reminders. Bookmarks and personal text use the local browser keys `cuet:note-bookmarks` and `cuet:note-text`. Clearing the site's browser storage removes them. Print a lesson, the filtered topics, all of Computer Science or all 106 topics with worked answers. **Include detailed Computer Science notes** controls the depth of the printout. Personal text is excluded.

## NIMCET practice

NIMCET mixed mocks select 50 maths, 40 reasoning, 20 computer and 10 English questions. They prioritise questions unseen in previous mocks. Maths has 70 minutes, reasoning has 30 minutes and the final two subjects share 20 minutes. Historical papers retain their original subject counts. Scores use the current weight for each original section, so historical totals can vary. The score planner assumes all other questions are skipped and does not predict admissions.

The revised syllabus covers 2,279 NIMCET questions. Another 121 are labelled Legacy. Questions may test a topic from a different subject than the original exam section. Topic links include all matching questions. The completed-topic review uses your own study checklist.

GitHub Pages serves the static files from the root of the `main` branch. No server process or build step is needed on GitHub.

## Run locally

Run `npm start` with Node.js 20 or later and open [the study portal](http://127.0.0.1:5173/). The server only listens on the local machine. No package installation or build step is required. You can also open `index.html` directly. Use the same browser and address to keep your progress.

Run `npm test` to check the question bank, scoring rules, checklist IDs, and page assets.

## Data and accounts

- Practice answers, bookmarks, tracker progress, active tests, and exam history are saved separately using the browser storage prefixes `cuet:` and `nimcet:`. Clearing site data removes them. A running exam uses elapsed time, including time spent away from the page.
- The sign-in and invite-only links open Future Iqra. The local app has no account server, shared leaderboard or cloud sync. Links to the entrance hub, Telegram group and NTA bulletin also leave the app.
- Book Studio generates print layouts in the browser. Select A4 and Save as PDF in the print dialog. Cover photos remain local to the current page.
- The marking scheme and solutions reflect the source archive. They have not been independently validated as an official answer key.

## Files and attribution

The HTML pages load shared browser scripts and CSS from `scripts/` and `styles/`. CUET-PG pages use `data/`. NIMCET pages, collections and diagrams are under `nimcet/`.

Course branding, educational material and diagrams come from the linked public Future Iqra courses and their practice pages. Rights belong to the respective owners. Verify permissions before redistributing these materials. Inter and Outfit are included with their Open Font Licenses in `assets/fonts/`. KaTeX 0.16.22 and its license are included in `assets/katex/` for local math rendering. html2canvas 1.4.1 and its MIT license in `assets/` support PNG downloads.
