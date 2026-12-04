# Kim Gabriel portfolio

Static portfolio site for Kim Gabriel (Gabriel Kim Narvasa), a Shopify and WordPress developer.
Live site: https://portfolio.kimpose.com

## How it works
- Plain HTML, CSS and a little JavaScript. There is no build step.
- Hosted on Cloudflare Pages. Pushing to `main` deploys the site automatically.

## Files
| File | What it is |
|---|---|
| `index.html` | Home page |
| `work.html` | All work (served at `/work`) |
| `404.html` | Not-found page |
| `site.js` | Shared script: email links (address built in JS, never in the HTML), copy button, service tabs, work filters |
| `base.css` | Base layout and component styles shared by every page (no inline `<style>` blocks) |
| `site.css` | Shared business style (dark, amber, Geist); loaded after each page's inline styles |
| `fonts/` | Self-hosted Geist fonts (OFL) |
| `img/` | Project screenshots, photo and share image |
| `_headers` | Cloudflare security headers (including the Content-Security-Policy) and cache rules |
| `_routes.json` | Runs the middleware only for pages, not images, fonts, CSS or JS |
| `functions/_middleware.js` | Redirects the old kimgabriel.pages.dev address to portfolio.kimpose.com |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI-search files |

## Editing
Project cards on the home and work pages are plain HTML, so edit them directly.
Update the FAQ text in the page and in its JSON-LD block together so they match.
Keep scripts in `site.js`: the Content-Security-Policy blocks inline scripts and `on...=` attributes.
Never write the email address (contact@kimpose.com) in the HTML; `site.js` fills it into `data-mail` links and `data-email` spots.

## Preview locally
Run `python -m http.server 8000` in this folder, then open http://localhost:8000
