# pphn — Documentary Photography Portfolio

Personal portfolio of **Pyae Phyo Htet Naing (pphn)**, a documentary photographer from Myanmar.
Seven projects, one journey — light, shadow, story, human.

🌐 **Live site:** https://pphn.github.io/

Built with plain **HTML, CSS and vanilla JavaScript**. No frameworks, no build step.

---

## Pages

| Page | What it is |
|---|---|
| `index.html` | Main portfolio: hero, about, project timeline, gallery, shop showcase, enquiry form |
| `journey.html` | A short scrolling story that introduces the work before the portfolio |
| `projects.html` | All-projects overview and archive |
| `project/<slug>.html` | Individual project detail page (seven in total) |

## Features

- Bilingual: English / မြန်မာ toggle, remembered across pages
- Scroll-reveal animations and a draggable project timeline
- Photo gallery with filters, lightbox, swipe, like and share
- Enquiry form that opens a ready-to-send email draft
- Fully responsive, with lazy-loaded images

## Folder structure

```
pphn.github.io/
├── index.html
├── journey.html
├── projects.html
├── project/
│   └── <slug>.html            (7 pages)
├── css/
│   └── project.css            (shared by the project pages)
├── js/
│   ├── projects-data.js       (content for the 7 projects)
│   └── project-page.js        (builds each project page)
├── photos/
│   ├── *.jpg                  (gallery, shop and portrait images)
│   └── projects/<slug>/       (cover.jpg, 1.jpg, 2.jpg …)
└── readme.md
```

## Run locally

No installation needed. Double-click `index.html`.

If you prefer a local server:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## How to update content

| I want to… | Edit |
|---|---|
| Change a project's text, links or captions | `js/projects-data.js` |
| Add or replace a gallery photo | the `PHOTOS` array in `index.html`, plus the file in `photos/` |
| Add photos to a project | Upload `cover.jpg` and numbered files (`1.jpg`, `2.jpg`, `3.jpg` …) to `photos/projects/<slug>/` |
| Change Burmese text | the `data-mm="..."` attributes in the HTML |
| Update the contact email | `EMAIL` near the top of the script in `index.html` |

> **Note:** `index.html`, `journey.html` and `projects.html` still keep their own short copies of the project summaries. If you change a project's name, year or summary, update it in all four places. Merging them into one data file is on the to-do list.

## Photo guidelines

- Format: JPG (WebP later)
- Size: about 2000–2400 px on the long edge, under ~500 KB each where possible
- File names: lowercase, with hyphens, no spaces (`golden-door.jpg`)
- File names are **case-sensitive on GitHub Pages**: `Golden-Door.jpg` is not `golden-door.jpg`
- Project detail pages automatically list `1.jpg`, `2.jpg`, `3.jpg` and so on from the matching `photos/projects/<slug>/` folder using GitHub's API. Upload the next number to `main` to add a photo; no code or photo-count edits are needed. `cover.jpg` is used as the project page's hero image and is not included in the numbered sequence.
- `.gitkeep` is an empty placeholder file that keeps an otherwise empty folder in GitHub. Git does not store empty folders. Leave it in place or remove it after uploading photos; it is not displayed as a photo.
- The route names are intentional: `projects.html` is the overview; `project/<slug>.html` is one project's details. Existing links use the singular `project/` path so previously shared URLs keep working.
- Gallery categories are manually curated in the `tags` list for each photo in `index.html`. Assign exactly one treatment tag (`bnw` or `color`) and any relevant theme tags (`street`, `light`); the filter buttons use these tags. Sorting can retain the featured order or sort names A–Z / Z–A.

## Roadmap

Use this list to separate safe site improvements from work that needs the photographer's materials, decisions, access or approval. Do not publish announcements, change contact details, or replace original photo files without confirming first.

### Safe to maintain without new materials

- [x] Lazy-load below-the-fold images across the portfolio, project overview, project details and journey. Keep the first-screen hero image eager for a fast page load; lightbox images are requested only when a visitor opens a photo.
- [ ] Continue reviewing for broken links, navigation overlap, mobile layout issues, and other reproducible feedback.
- [ ] Remove only demonstrably obsolete code and comments during related edits; keep useful setup notes, unfinished-link reminders and copyright notices.

### Needs materials or a decision

- [ ] **Launch announcement:** prepare an announcement to publish alongside the Journey page. Confirm the launch date, final wording and channels before publishing.
- [ ] **Marketing (optional):** decide whether promotion is needed, then agree on audience, channels, effort and any budget before preparing a campaign.
- [ ] **Free wallpaper pack:** choose the theme and source images; prepare mobile and desktop crops at agreed resolutions; remove embedded metadata from distribution copies; add clear usage/copyright notes and decide how to package and distribute the free download.
- [ ] **Credits and appreciation:** provide the people, organizations, tools or other contributors to credit, their preferred names/links, and wording approval.
- [ ] **DIP dashboard archive:** provide the dashboard or demo URL and any course material/screenshots that may be shared. Confirm permissions and choose a small, lightweight archive link or embed rather than moving a large dashboard into this static site by default.
- [ ] **Contact email:** confirm an email address that is accessible and tested, then update the site's `EMAIL` and `mailto:` details. Do not change the published contact address until the replacement is confirmed.
- [ ] **External project links:** provide exact YouTube, Facebook and Instagram links for project editions/albums/posts that currently point to general profile pages.
- [ ] **Photo protection and privacy:** public GitHub Pages images can be downloaded; a copyright notice cannot technically prevent copying. Decide which optimized, metadata-stripped derivatives may be public and keep full-resolution originals outside the public repository. Check existing Git history before replacing files, because previously committed originals can remain accessible in older commits. Watermarks or further restrictions need an aesthetic and licensing decision.
- [ ] **Creative-work presentation:** review project order, captions, image selections, archive links and mobile/desktop presentation with the photographer before making editorial changes.
- [ ] **Source-code safety:** static HTML, CSS and JavaScript are publicly downloadable with a GitHub Pages site. Keep credentials and private data out of the repository; removing comments alone cannot hide or protect public source code.

### Existing technical backlog

- [ ] Use one shared project-data source across the overview, journey and project pages.
- [ ] Shared like counts (currently saved per browser only).
- [ ] About page (short and long versions).
- [ ] Mini-projects archive page.
- [ ] Evaluate WebP and responsive image sizes after preparing approved public derivatives.
- [ ] Proofread the Burmese text.

## Deploy (GitHub Pages)

1. The repository must be named exactly `pphn.github.io`
2. Settings → Pages → Deploy from branch → `main` → `/ (root)`
3. Push changes:

```bash
git add .
git commit -m "Describe what changed"
git push
```

The site updates within a few minutes.

## Notes

- There is no online checkout. Requests for prints, wallpapers and custom work come through the enquiry form by email.
- The Wix site and Linktree are retired. This site is the main home for the work.

## Copyright

All photographs, writing and artwork © 2026 Pyae Phyo Htet Naing. All rights reserved.
Please do not copy, reuse or train AI models on this work without written permission.
