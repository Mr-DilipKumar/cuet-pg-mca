# CUET-PG and NIMCET MCA study portal

[Open CUET-PG](https://mr-dilipkumar.github.io/cuet-pg-mca/) · [Open NIMCET](https://mr-dilipkumar.github.io/cuet-pg-mca/nimcet/)

Use the exam switcher in the header to change courses. This is an unofficial study app based on two public Future Iqra courses.

- [CUET-PG](https://futureiqra.in/courses/mca-entrance-exam/CUET-PG/) includes 425 questions from 2022–2026, the syllabus, a 65-topic study tracker, timed mock tests, and Book Studio.
- [NIMCET](https://futureiqra.in/courses/mca-entrance-exam/nimcet/) includes 2,400 questions from 2007–2026, English and Hinglish solutions, a 204-topic study tracker, timed mock tests, score planning, 48 flashcards and printable question, formula and shortcut books.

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
