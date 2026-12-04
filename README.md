# Akansh Rawat — Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript.

Live site: <https://wakkawakka3.github.io/akansh-portfolio/>

## Project structure

- `index.html`, `about.html`, and `404.html` contain the site pages.
- `assets/css/style.css` holds the shared portfolio styles.
- `assets/css/profile-desktop.css` styles the `@akansh` desktop.
- `assets/js/script.js` handles site interactions.
- `assets/js/profile-desktop.js` builds the desktop, apps, and terminal.
- `assets/images/` contains the mascot, project, and photo assets.

## `@akansh` desktop

The bottom-right mascot opens a public file desktop with Photos, Artworks, `me.md`, and a local command terminal. The terminal supports `help`, `ls`/`dir`, `open <folder>`, `whoami`, `education`, `role`, `jobs`/`experience`, `projects`, `echo <text>`, and `clear`/`cls`. Commands run locally in the browser.

The site is hosted as static files on GitHub Pages, so anything added to Photos or Artworks is public. Add image files under `assets/images/` and update the corresponding entries in `assets/js/profile-desktop.js`.
