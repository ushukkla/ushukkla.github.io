# utkarshs.com

Utkarsh Shukla's portfolio. Plain HTML, one stylesheet, one small script. No build step and no framework.
GitHub Pages serves the `main` branch at https://utkarshs.com (see `CNAME`).

## Preview it locally

    python3 -m http.server 8000

Open http://localhost:8000. Opening `index.html` as a file won't work, because links start from `/`.

## Pages

| Address | File |
| --- | --- |
| `/` | `index.html` |
| `/work/` | `work/index.html`: case studies, history, projects, skills |
| `/work/evalpolicy/` | the evalpolicy case study, plus the data behind it |
| `/work/agent-migration/` | Tricentis: rebuilding the qTest chat agent, with the approval simulation |
| `/work/repeatable-verdicts/` | Tricentis: evaluating the defect readiness skill |
| `/work/month-end-anomalies/` | Walmart: month-end anomaly detection |
| `/work/fraud-scoring/` | Visa: Deep Authorization |
| `/writing/` and `/writing/<essay>/` | essays |
| `/about/`, `/about/books/`, `/about/interests/` | the person |
| `404.html` | unknown addresses |

Shared files: `assets/site.css`, `assets/site.js`, `assets/fonts/` (Geist, SIL Open Font License), `assets/portrait.jpg`.

Every page has the same header and footer written into it. If you change a link in one, change it in all of them:

    grep -rl 'aria-label="Footer"' --include=*.html .

Every page reads without JavaScript. The script adds the copy button, the approval simulation, screen-reader
announcements and analytics events.

## Old links

The previous site used addresses like `/#/work/visa` and `/#/writing/who-is-flying-the-plane`. A short script at the
top of `index.html` sends each one to its new page. Keep it: those links are in résumés and old messages.

## The evalpolicy example

The comparison on the home page and the case study shows two reports from
https://github.com/ushukkla/evalpolicy at commit `b7142aa6dadf`, on its synthetic demo data (seed 2026).

- `work/evalpolicy/report-published.json`: the published policy. Release blocked.
- `work/evalpolicy/report-overall-only.json`: a temporary copy of the policy with only the `slice_by: language` line removed. Pass.
- `work/evalpolicy/strictness.py`: the simulation behind the table in "What strictness costs".

The numbers are written into the HTML so they show without JavaScript. If evalpolicy's demo changes, run the steps under
"Run it yourself" on the case study page, replace the reports, and update both pages.

## Résumé

Replace `Utkarsh_Shukla_Resume.pdf` and keep the file name. Leave your phone number out of the web copy, and check that
the titles, dates and numbers still match `/work/`.

`resume-mailer/Code.gs` is not connected to anything on the site.

## Other files

`og.png` and `work/evalpolicy/og.png` are the 1200×630 share images. `sitemap.xml` lists every page: add new ones there.
`Books/covers/` holds the bookshelf covers. `Logos/` and `Blogs/` are not used by the site at the moment.
