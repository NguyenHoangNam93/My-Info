# Nam Nguyen Hoang — Static CV

A standalone English-language portfolio / résumé built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` directly in your browser.
No server, npm, build pipeline, dependencies, API keys or ChatGPT subscription are required.

## Contact information
The page includes the professional email and LinkedIn profile supplied by the CV owner. To change them later, edit the links in `index.html`.

## Publish via GitHub Pages
1. Create or use a repository for this public CV (for instance, `web-cv`).
2. Place the contents of this folder at the root of the repository.
3. In repository Settings → Pages, choose deployment from the main branch and root folder. Review GitHub's published URL after it finishes.
4. Future changes can be committed to the same branch.

A public repository will expose the source files and content. Never include confidential code, API keys, or private contact details.

## Publish via another static host
Upload this folder's contents to the static hosting provider. The entry document is `index.html`, with no build step. Keep relative paths intact.

## Files
- `index.html`: CV text, structure and sections.
- `styles.css`: Responsive screen and print styling.
- `app.js`: Save résumé (browser print dialog) and copy profile summary.
