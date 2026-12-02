# Utkarsh Shukla — Portfolio

Personal portfolio site (Senior AI Engineer). Static, single page, no build step.
Served by GitHub Pages at https://utkarshs.com (see `CNAME`).

## Files

- `index.html` — the whole site: styles, content and script in one file
- `404.html` — shown by GitHub Pages for unknown paths
- `favicon.svg`, `apple-touch-icon.png` — browser and home-screen icons
- `og.png` — the 1200×630 image shown when the link is shared (LinkedIn, Slack, iMessage, X)
- `Utkarsh_Shukla_Resume.pdf` — the résumé linked from the nav, Work and Contact pages
- `assets/portrait.jpg` — hero portrait
- `Logos/` — employer logos on the Work page
- `Books/covers/` — bookshelf covers (520px wide JPEGs)
- `photos/photo-01.jpg … photo-10.jpg` — the Photos page

## Editing

All copy lives in the constants near the top of the `<script>` in `index.html`:
`COMPANIES`, `SIDE_PROJECTS`, `ACHIEVEMENTS`, `SKILLS`, `POSTS`, `BOOKS`, `PHOTOS`.
The block inside `<div id="app">` is a plain-HTML summary for search engines, link previews and
visitors without JavaScript. If you change your title, employer or headline numbers, change them there too.

Pages are hash routes, so every page and essay has its own link:
`/#/work`, `/#/work/tricentis`, `/#/writing/who-is-flying-the-plane`, `/#/books`, and so on.

The résumé is `Utkarsh_Shukla_Resume.pdf`. To update it, replace that file and keep the name, so every "Résumé" link on the site keeps working.

Before adding photos, strip their metadata. Phone photos carry GPS coordinates.
