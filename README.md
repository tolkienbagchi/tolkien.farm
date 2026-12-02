# tolkien.farm

Static site for Tolkien Farm. Plain HTML + CSS, no build step.

## Files

- `index.html`: homepage
- `products.html`, `stay.html`, `contact.html`, `employment.html`: subpages
- `style.css`: shared styles

Placeholders are in `[square brackets]`.

## Preview locally

Open `index.html` in a browser, or run:

    python3 -m http.server 8000

and visit http://localhost:8000.

## Deploy (Cloudflare Pages)

1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: *(leave empty)*. Build output directory: `/`.
4. After the first deploy: Custom domains → add `tolkien.farm` (and `www.tolkien.farm` if wanted).
