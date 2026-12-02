# Utkarsh Shukla — Portfolio

Personal portfolio site (Senior AI Engineer). Static, single page, no build step.
Served by GitHub Pages at https://utkarshs.com (see `CNAME`).

## Files

- `index.html` — the whole site: styles, content and script in one file
- `404.html` — shown by GitHub Pages for unknown paths
- `favicon.svg`, `apple-touch-icon.png` — browser and home-screen icons
- `og.png` — the 1200×630 image shown when the link is shared (LinkedIn, Slack, iMessage, X)
- `resume-mailer/Code.gs` — the Google Apps Script that emails the résumé (setup steps are at the top of the file)
- `assets/portrait.jpg` — hero portrait
- `Logos/` — employer logos on the Work page
- `Books/covers/` — bookshelf covers (520px wide JPEGs)

## Editing

The home page is the introduction only (headline, two short paragraphs, two buttons, portrait). Keep it that way: new work, projects and announcements go on the Work page.

All copy lives in the constants near the top of the `<script>` in `index.html`:
`COMPANIES`, `SIDE_PROJECTS`, `ACHIEVEMENTS`, `SKILLS`, `POSTS`, `BOOKS`.
The block inside `<div id="app">` is a plain-HTML summary for search engines, link previews and
visitors without JavaScript. If you change your title, employer or headline numbers, change them there too.

Pages are hash routes, so every page and essay has its own link:
`/#/work`, `/#/work/tricentis`, `/#/writing/who-is-flying-the-plane`, `/#/books`, `/#/resume`, and so on.

The résumé is not in this repository. Every "Get my résumé" link goes to `/#/resume`, where a visitor
enters their email and `resume-mailer/Code.gs` (a Google Apps Script web app) sends them the PDF from your
Gmail and logs the request in a Google Sheet. Put the web-app URL in `RESUME_ENDPOINT` in `index.html`;
while it's empty, the form opens the visitor's email app with a request addressed to you.
To update the résumé, upload a new version of `Utkarsh_Shukla_Resume.pdf` in Google Drive (Manage versions).

