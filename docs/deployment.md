# Deployment to GitHub Pages

## One-time setup
1. Install Node.js 20 or newer and Git. Create a free GitHub account.
2. In the project folder run `npm install`, then `npm run build`. Fix any errors first.
3. On GitHub create a new empty repository (no README, no .gitignore).
4. Publish the code:
```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/rajukrdubey/rajukrdubey.github.io.git
git push -u origin main
```
5. On GitHub: **Settings, Pages, Source: GitHub Actions**.
6. Open the **Actions** tab. When "Deploy to GitHub Pages" turns green, your site is live at `https://rajukrdubey.github.io/`.

## Updating later
Edit, then `git add .`, `git commit -m "Describe change"`, `git push`. The site rebuilds in about two minutes.

## If something fails
- **Workflow cannot deploy:** Settings, Actions, General, Workflow permissions: allow read and write, then re-run.
- **Pages option missing:** the repository must be public on a free account.
- **Build fails on content check:** the message names the file and the problem. Fix it and push again.
- **Blank page or missing styles:** the address must include the repository name; use the live URL from the Actions run.
- **Social preview not updating:** LinkedIn caches previews. Re-check the URL in LinkedIn's Post Inspector.

## Custom domain (optional)
Settings, Pages, Custom domain. Then set a `SITE_URL` repository variable to the domain and `VITE_BASE` to `/` in the workflow.
