# KMA Ranch website (pre-launch)

Plain HTML, CSS and JavaScript. No build step, no frameworks.

- Open `index.html` in a browser to preview.
- Weekly updates: edit `js/data.js` (board, products, loop text, bloom calendar).
- Look and feel: the `:root` block at the top of `css/styles.css`.
- Photos: save a file into `images/` with the exact name shown on its placeholder.
- Hosting: GitHub Pages (Settings > Pages > Deploy from a branch > main, / root).
- Domain: kmaranch.com DNS on Cloudflare points at GitHub Pages (4 A records to 185.199.108-111.153, `www` CNAME to `USERNAME.github.io`). No Cloudflare Tunnel needed.
- Full steps, including launch day: Google Doc "KMA Ranch 10 GitHub and Cloudflare Setup Guide".

Pre-launch items to remove on launch day: the `noindex` meta line and the preview bar in every HTML file, and the contents of `robots.txt`. Forms post to `YOUR_FORM_ID` until a Formspree form is created.
