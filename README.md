# CUET-PG MCA study portal

[Open the study portal](https://mr-dilipkumar.github.io/cuet-pg-mca/)

This is an unofficial study copy of the public [Future Iqra CUET-PG course](https://futureiqra.in/courses/mca-entrance-exam/CUET-PG/). It includes the 2022–2026 archive, syllabus, a 65-topic study tracker, timed mock tests, and Book Studio.

GitHub Pages serves the static files from the root of the `main` branch. No server process or build step is needed on GitHub.

## Run locally

Run `npm start` with Node.js 20 or later and open [the study portal](http://127.0.0.1:5173/). The server only listens on the local machine. No package installation or build step is required. You can also open `index.html` directly. Use the same browser and address to keep your progress.

Run `npm test` to check the question bank, scoring rules, checklist IDs, and page assets.

## Data and accounts

- Practice answers, bookmarks, tracker progress, active tests, and exam history are stored in browser local storage. Clearing site data removes them. A running exam uses elapsed time, including time spent away from the page.
- The sign-in and invite-only links open Future Iqra. The local app has no account server, cloud sync, or analytics. Links to the wider entrance hub, other exams and the NTA bulletin also leave the app.
- Book Studio generates print layouts in the browser. Select A4 and Save as PDF in the print dialog. Cover photos remain local to the current page.
- The marking scheme and solutions reflect the source archive. They have not been independently validated as an official answer key.

## Files and attribution

The HTML pages load shared browser scripts and CSS from `scripts/` and `styles/`. The normalized syllabus, checklist, and paper records are in `data/`.

Course branding, educational material and diagrams come from the linked public Future Iqra course and its practice pages. Verify rights to use those materials before publishing or distributing this version. Inter and Outfit are included with their Open Font Licenses in `assets/fonts/`. KaTeX 0.16.22 and its license are included in `assets/katex/` for local math rendering.
