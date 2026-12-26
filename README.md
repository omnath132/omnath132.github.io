# Simon Kaplinsky’s portfolio

A static, responsive portfolio with an About page, résumé, project index and
individual project pages. The costume project also links to a standalone
interactive control demo.

## Files

- `index.html` — About and selected projects
- `resume.html` — résumé summary and PDF download
- `projects.html` — project index
- `flamingo.html`, `payload.html`, `costume.html` — project details
- `costume-control.html` — interactive costume demo
- `css/styles.css` — shared styling and themes
- `js/main.js` — theme persistence, image viewer and legacy project links
- `assets/` — images, videos and PDFs

## Preview

Open `index.html` directly, or run a local server from this folder.

```powershell
python -m http.server 8000
```

Visit http://localhost:8000. No build step is required.

## Publish

Deploy the repository root with GitHub Pages using **Settings → Pages →
Deploy from a branch**, then select the branch and `/ (root)`.
