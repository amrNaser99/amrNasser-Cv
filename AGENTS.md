# Portfolio contributor guide

This repository contains the public portfolio of Amr Nasser El-Sayed, a Flutter engineer based in Cairo. These instructions apply across the repository.

## Project structure

- `index.html` contains the portfolio copy, case studies, project archive, experience, skills, and contact links.
- `styles.css` contains the burgundy and charcoal palette, typography, and responsive layouts.
- `script.js` handles mobile navigation and archive filters.
- `assets/` contains the public CV, responsive portrait, favicon, and product logos.

## Making changes

- Keep the site usable as plain HTML, CSS, and JavaScript. Use relative paths for local assets so the site also works when hosted under a subdirectory.
- Keep the site's copy in clear English. Ground roles, dates, contributions, and outcomes in the CV and existing project material. Verify any new claims before adding them.
- Use the supplied portrait in the hero and preserve its proportions. For updates to the portrait asset, keep the responsive sources consistent.
- Keep the muted burgundy, charcoal, warm ivory, and bronze palette for design updates. Preserve keyboard focus, readable contrast, and reduced-motion support.
- Keep the current section anchors, mobile menu behavior, and project archive discoverable when editing the page structure.

## Verification

- Run `git diff --check` and run `node --check script.js` when changing JavaScript.
- For layout or interaction changes, preview on desktop and mobile. Check the portrait, navigation, archive filters, and links affected by the change.
- Test direct CV downloads through a local HTTP server. Chrome can open the PDF viewer when the site is opened as a local file.
