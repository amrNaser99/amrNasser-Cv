# Amr Nasser — Mobile Developer Portfolio

A responsive Flutter engineering portfolio built with plain HTML, CSS, and JavaScript. No framework or build step is required.

## Open locally

The homepage is the root `index.html` file.

Double-click `index.html` to preview the site. When opened as a local file, Chrome opens the CV in its PDF viewer, where you can save a copy. To test the direct download, serve the folder locally:

```bash
python -m http.server 3000
```

Then open `http://localhost:3000`.

## Project structure

- `index.html` — featured case studies, project archive, experience, skills, and contact
- `styles.css` — burgundy and charcoal visual system and responsive layout
- `script.js` — mobile navigation and project archive filters
- `assets/amr-nasser-portrait.webp` and `assets/amr-nasser-portrait-small.webp` — responsive hero portrait
- `assets/app-logos/` — real product logos sourced from the original Flutter projects
- `assets/Amr-Nasser-El-Sayed-CV.pdf` — downloadable résumé

## Deploy

Upload the folder to GitHub. Because it is a static site, it can be hosted directly on GitHub Pages, Cloudflare Pages, Netlify, Vercel, or any regular web server.
