# Editing guide

You can change most content by editing the data files below. The extracted project source is maintained at the repository root; GitHub Actions builds and deploys it after a commit to `main`.

## Where things live
| What | File |
|---|---|
| Name, headline, about text, timeline, contact | `src/data/profile.js` |
| Resume webpage and PDF content | `src/data/resume.json`; regenerate the PDF with `python3 scripts/make_resume.py` and commit both files |
| Skills and levels | `src/data/skills.js` |
| Research articles | `src/data/publications.js` |
| Policy and political case studies | `src/data/projects.js` |
| Policy briefs | `src/data/briefs.js` |
| Dashboard data | `src/data/datasets.js` |
| Menu items | `src/data/nav.js` |
| Colours and fonts | `tailwind.config.js` |

## Common tasks
**Add LinkedIn or GitHub.** In `profile.js`, replace the `your-` values under `contact`. They appear on the Contact page once real.

**Change a skill level.** In `skills.js`, set `level` to 1 (Learning), 2 (Developing), 3 (Working) or 4 (Advanced). Be honest: levels are public.

**Add a certification.** In `resume.json`, add a line to `certifications`. Only add real ones. Then rebuild the PDF.

**Add a research article.** Copy an entry in `publications.js`, give it a new unique `id`, and fill every field. Use a `category` from `categories.js`. Keep `status: 'Sample'` until the work is real. To offer a PDF, put the file in `public/documents/` and set `pdfUrl: '/documents/your-file.pdf'`.

**Add a verified dataset.** Add it to `verifiedDatasets` in `datasets.js` (not the synthetic list). Set `dataStatus: 'Verified'`, give the original `source.url`, the unit, the reference year in the column labels, and a methodology note. Run `npm run validate`.

**Mark work as finished.** Change `status` to `Completed` or `Published` only when it is real and checked.

## Evidence and professional positioning
- Use “research samples”, “practice projects” or “academic simulation” for work that is not completed research or client work.
- Keep professional employment separate from independent study.
- A source homepage is not a citation for a statistic; link to the exact original report/table.
- Do not describe synthetic values as actual findings, even in chart titles or exported files.

## Before every publish
1. `npm run validate` (also runs on build).
2. `npm run build` and fix any errors.
3. `npm run preview` and click through every page on desktop and phone width.
4. Commit and push to `main`. The site redeploys automatically.

## Rules to keep
Never invent a qualification, employer, client, award, publication or statistic. See `docs/methodology.md`.
