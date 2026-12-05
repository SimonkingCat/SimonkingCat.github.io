# Junbo Niu Academic Homepage

Static personal homepage for Junbo Niu, served by GitHub Pages at
<https://simonkingcat.github.io/>.

## Pages

| File | What it shows |
| --- | --- |
| `index.html` | About: biography, news, selected papers, research directions |
| `projects.html` | Research & code: projects, with links to paper code repositories |
| `publications.html` | All journal papers, grouped by topic |
| `beyond.html` | Beyond the lab: Bilibili live streaming and side projects |
| `site.css` | Shared layout for every page (left sidebar + reading column) |
| `zh/` | Chinese versions of the four pages (same file names) |
| `404.html` | Shown for missing pages |
| `robots.txt`, `sitemap.xml` | Help search engines find the pages |

## How to update

- New paper: copy a `<div class="pub">` entry in `publications.html` into the right topic, and add it to `index.html` under Selected publications if it should be featured. Mark your role with `<span class="tag tag-c">Corresponding author</span>` or `<span class="tag tag-f">First author</span>`.
- New research code repository: copy a `<div class="proj">` entry in `projects.html`.
- New hobby or streaming project: copy a `<div class="proj">` entry in `beyond.html`.

Every page shares the same left sidebar; when you add a page, add its link to
the `<nav class="nav">` block of every page and to `sitemap.xml`.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/index.html`.

## Skins

Visitors can switch the look of the whole site with the 🎨 menu in the left
sidebar; the choice is remembered in the browser. Skins live in
`skins.css` (colours and fonts per skin) and `skins.js` (the menu). A link can
open a specific skin with `?skin=dark` (also `classic`, `clean`, `journal`,
`forest`). Classic is the default.

## Languages

Every page has an English version (root) and a Chinese version in `zh/`. The
🌐 button in the sidebar switches between them and the choice is remembered
in the browser; `?lang=en` or `?lang=zh` in a link forces one. When you edit a
page, update both versions. Paper titles stay in English on both.
