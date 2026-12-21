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
| `projects.html` | Overview of the seven main projects, plus the archive |
| `project/<slug>.html` | One page per main project (seven in total) |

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
└── README.md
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
| Change a project's text, links, captions or photo count | `js/projects-data.js` |
| Add or replace a gallery photo | the `PHOTOS` array in `index.html`, plus the file in `photos/` |
| Add photos to a project | `photos/projects/<slug>/` (name them `1.jpg`, `2.jpg` … and set `cover.jpg`) |
| Change Burmese text | the `data-mm="..."` attributes in the HTML |
| Update the contact email | `EMAIL` near the top of the script in `index.html` |

> **Note:** `index.html`, `journey.html` and `projects.html` still keep their own short copies of the project summaries. If you change a project's name, year or summary, update it in all four places. Merging them into one data file is on the to-do list.

## Photo guidelines

- Format: JPG (WebP later)
- Size: about 2000–2400 px on the long edge, under ~500 KB each where possible
- File names: lowercase, with hyphens, no spaces (`golden-door.jpg`)
- File names are **case-sensitive on GitHub Pages**: `Golden-Door.jpg` is not `golden-door.jpg`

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

## To-do

- [ ] One shared data file for all pages
- [ ] Shared like counts (currently saved per browser only)
- [ ] About page (short and long versions)
- [ ] Mini-projects archive page
- [ ] Convert images to WebP and add responsive sizes
- [ ] Proofread the Burmese text

## Notes

- There is no online checkout. Requests for prints, wallpapers and custom work come through the enquiry form by email.
- The Wix site and Linktree are retired. This site is the main home for the work.

## Copyright

All photographs, writing and artwork © 2026 Pyae Phyo Htet Naing. All rights reserved.
Please do not copy, reuse or train AI models on this work without written permission.
