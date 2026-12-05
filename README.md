# Junbo Niu Academic Homepage

Static personal homepage for Junbo Niu, served by GitHub Pages at
<https://simonkingcat.github.io/>.

## Pages

| File | What it shows |
| --- | --- |
| `index.html` | About: biography, research directions, selected papers |
| `projects.html` | Research projects, with links to paper code repositories |
| `publications.html` | Full list of selected publications, by year |
| `beyond.html` | Beyond the lab: Bilibili live streaming and side projects |
| `site.css` | Shared layout for every page (left sidebar + reading column) |

## How to update

- New paper: add an entry in `publications.html`, and in `index.html` if it should be featured.
- New research code repository: add a card in `projects.html` that links to it.
- New hobby or streaming project: add a card in `beyond.html`.

Every page shares the same top navigation; when you add a page, add its link
to the `topbar-links` block of every page.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/index.html`.

## Skins

Visitors can switch the look of the whole site with the 🎨 menu in the top
sidebar; the choice is remembered in the browser. Skins live in
`skins.css` (colours and fonts per skin) and `skins.js` (the menu). A link can
open a specific skin with `?skin=dark` (also `classic`, `clean`, `journal`,
`forest`). Classic is the default.
