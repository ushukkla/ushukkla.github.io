# Utkarsh Shukla — Portfolio

Personal portfolio site (Senior AI Engineer). Static, single page, no build step.
Served by GitHub Pages at https://utkarshs.com (see `CNAME`).

## Files

- `index.html` — the whole site: styles, content and script in one file
- `404.html` — shown by GitHub Pages for unknown paths
- `favicon.svg`, `apple-touch-icon.png` — browser and home-screen icons
- `og.png` — the 1200×630 image shown when the link is shared (LinkedIn, Slack, iMessage, X)
- `Utkarsh_Shukla_Resume.pdf` — web copy of the résumé (phone number removed), opened by the nav's "Résumé (PDF)"
- `resume-mailer/Code.gs` — the Google Apps Script that emails the résumé (setup steps are at the top of the file)
- `assets/portrait.jpg` — hero portrait
- `Logos/` — employer logos on the Work page
- `Books/covers/` — bookshelf covers (520px wide JPEGs)

## Editing

The home page is one long scroll: hero with the agent run (Approve / Hold), headline numbers, five case studies
that open in place, about + portrait, founder work, essays, and a bit of the shelf. A "30 sec / 5 min" switch in the
nav hides the long-form parts (`.full-only`) for skimmers. Contact links live in the footer of every page.

All copy lives in the constants near the top of the `<script>` in `index.html`:
`COMPANIES`, `SIDE_PROJECTS`, `ACHIEVEMENTS`, `SKILLS`, `POSTS`, `BOOKS`, and for the home page `CASES`
and `TRACE` (the illustrative agent run).
`FEATURED_BUILD` is the open-source card at the top of the Work page; it renders nothing while it is `null`.
The block inside `<div id="app">` is a plain-HTML summary for search engines, link previews and
visitors without JavaScript. If you change your title, employer or headline numbers, change them there too.

Pages are hash routes, so every page and essay has its own link:
`/#/work`, `/#/work/tricentis`, `/#/writing/who-is-flying-the-plane`, `/#/books`, `/#/resume`, and so on.

The résumé is `Utkarsh_Shukla_Resume.pdf` in the repo root. The nav's "Résumé (PDF)" opens it directly,
and `/#/resume` puts the same download first, with an email form below it as a second option. The form posts to
`resume-mailer/Code.gs` (a Google Apps Script web app) once its URL is in `RESUME_ENDPOINT` in `index.html`;
while that's empty, the form opens the visitor's email app with a request addressed to you.
To update the résumé, replace the PDF and keep the file name. If the email form is live, also upload the new
version of `Utkarsh_Shukla_Resume.pdf` in Google Drive (Manage versions) so emailed copies match.

