# Saiman Silwal (202537200)

A redesigned public coursework archive for Web Programming. The site indexes **21 weekly collections**, including the original exercises through Week 11.1 and new Week 11.2–14.2 project folders. It also presents the Group 4 project proposal, Lighthouse audit work, and the custom 404 page.

## Open the website

[Open the GitHub Pages website](https://saimansilwal7-oss.github.io/saiman-silwal-202537200/)

## Browse assignments

Use **Find an assignment** to search indexed filenames, or select a weekly collection in the folder browser. Choose a file to preview it. HTML files render in an isolated sandbox with scripts enabled; Markdown is formatted; images display directly; and source files appear as readable text. Previews are limited to 2 MB, with an **Open raw** link for larger files.

The Week 11.1–14.2 assignment cards open interactive previews inside the main portfolio page, so the professor can access every later-week demo from one student URL. Each card also links to the matching source submission folder in the public [WEB-PROGRAMMING repository](https://github.com/saimansilwal7-oss/WEB-PROGRAMMING). Week 12.2 and Week 13.1 include extended practice pages; Week 14.2 includes a local Node.js server that must be run with Node.js and cannot execute on GitHub Pages.

## Design and accessibility

The portfolio uses a responsive editorial-style redesign, clear contrast, visible keyboard focus, reduced-motion support, and mobile-friendly assignment cards. The root `404.html` remains installed for missing GitHub Pages routes.

## Technical notes

The archive uses a static index of public GitHub folder links and requires no sign-in or GitHub token. GitHub's public API and raw-file hosting have unauthenticated rate limits. Non-HTML source files are preview-only and are not executed.

## Live weekly assignment pages

The following later-week demos are deployed inside this GitHub Pages site and can be opened from the embedded viewer on the main page:

- [Week 11.1 — React Project Gallery](./Week%2011.1/preview.html)
- [Week 11.2 — Conditional UI & Catalog](./live/WEEK%2011.2/index.html)
- [Week 12.1 — State, Lists & Shared Counters](./live/WEEK%2012.1/index.html) (source folder: [Week 12](https://github.com/saimansilwal7-oss/WEB-PROGRAMMING/tree/main/Week%2012))
- [Week 12.2 — Effects & Remote Data](./live/WEEK%2012.2/index.html)
- [Week 13.1 — Forms & Validation](./live/WEEK%2013.1/index.html)
- [Week 13.2 — Client-side Routing & Course Catalog](./live/WEEK%2013.2/index.html)
- [Week 14.1 — Fetch API & GitHub Explorer](./live/WEEK%2014.1/index.html)
- [Week 14.2 — Node.js & Grade Calculator](./live/WEEK%2014.2/index.html)

Week 14.2's browser demo covers the grade calculator and route concepts; the actual Node.js HTTP server still needs to be run locally with Node.js. No Week 15 folder or task source was present in the coursework repository, so no Week 15 submission has been added.

## Source

[Website source repository](https://github.com/saimansilwal7-oss/saiman-silwal-202537200) · deployed from the `main` branch root through GitHub Pages.
