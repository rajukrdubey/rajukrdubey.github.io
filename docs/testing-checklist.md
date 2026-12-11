# Testing checklist

Run these after `npm install`. Tick each box.

## Build
- [ ] `npm run build` finishes with no errors (this includes the content check and type-check)
- [ ] `npm run preview` serves the site

## Pages (desktop and phone width)
- [ ] Home, About, Research, Projects, Political Consulting, Dashboards, Briefs, Skills, Resume, Contact all open from the menu
- [ ] Open one article, one project, one political case study and one brief
- [ ] A made-up address (for example `/nothing`) shows the 404 page
- [ ] Refreshing on `/research` and on an article keeps you on that page

## Features
- [ ] Research search and category filters work, and Reset filters works
- [ ] Each dashboard: filter changes the chart, table matches, Download CSV opens in Excel with `data_status` column
- [ ] The SAMPLE DATA banner shows on every dashboard
- [ ] Save as PDF works on an article and on a brief (header and footer are hidden)
- [ ] Download Resume on the home page gives the PDF; the Resume page matches it
- [ ] Email link opens a mail draft; LinkedIn and GitHub are hidden while placeholders

## Accessibility
- [ ] Tab key reaches every link and button, with a visible gold outline
- [ ] "Skip to main content" appears on first Tab
- [ ] Mobile menu opens, and Escape closes it
- [ ] Zoom to 200% without horizontal scrolling of the page (tables scroll inside their own box)

## After deployment
- [ ] Live URL loads, and links work with the repository name in the address
- [ ] `/sitemap.xml` and `/robots.txt` show your real address, not `your-username`
- [ ] Paste the live URL into LinkedIn's Post Inspector or a LinkedIn post draft and confirm the preview image and title
- [ ] Click every source link in `docs/data-sources.md` and fix dead ones
