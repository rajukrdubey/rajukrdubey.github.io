# Policy & Governance Portfolio

Personal research portfolio built with React, Vite, TypeScript and Tailwind CSS.

## Run locally
```bash
npm install
npm run dev        # development server
npm run build      # type-check and production build into dist/
npm run preview    # serve the built site
```
Needs Node.js 20 or newer.

## Edit your content
- Profile, timeline, contact: `src/data/profile.js`
- Resume text: `src/data/resume.json`, then rebuild the PDF with `python3 scripts/make_resume.py` (needs `pip install reportlab`)
- Skills: `src/data/skills.js` · Research: `src/data/publications.js` · Projects: `src/data/projects.js`
- Briefs: `src/data/briefs.js` · Dashboard datasets: `src/data/datasets.js`

Never add a statistic unless it comes from an original official source. Keep demonstration data labelled.

## Deploy to GitHub Pages
1. Create an empty repository on GitHub named exactly `rajukrdubey.github.io`. Do not add a README there.
2. In this folder run:
```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/rajukrdubey/rajukrdubey.github.io.git
git push -u origin main
```
3. On GitHub open **Settings, Pages**, and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about two minutes).
5. Your site is at `https://rajukrdubey.github.io/`.

The workflow works out your address and base path automatically, so nothing needs editing in the code.
Commit `package-lock.json` (created by `npm install`) so builds are repeatable.

Every later `git push` to `main` redeploys the site.

## Status
Phases 1–10 complete. See `docs/` for methodology, data sources, editing guide, deployment and the testing checklist.
