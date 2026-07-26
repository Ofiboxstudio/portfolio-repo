# Deploying to Vercel

Static site — no build step, no dependencies, no framework. Vercel just uploads
`public/` and serves it from its CDN.

```
ai-creator-site/
├── public/                 ← everything that goes live
│   ├── index.html
│   ├── toonshage-icon.png
│   └── eb6c7f99dea842f7aa8b587e7611dd14.png
├── vercel.json             ← output dir, clean URLs, cache + security headers
├── .vercelignore           ← keeps internal docs off Vercel
└── .gitignore
```

Everything outside `public/` (the planning markdown, `job-descriptions/`,
`character-design.html`) is excluded by `.vercelignore` and never uploaded.

---

## Option A — Vercel CLI (fastest, no GitHub needed)

```bash
npm i -g vercel                 # one-time
cd /Users/macbookpro/Documents/Projects/portfolio/ai-creator-site

vercel login                    # opens browser
vercel                          # first run: links the project, deploys a preview
vercel --prod                   # publish to the production URL
```

First `vercel` run asks a few questions. Answers:

| Prompt | Answer |
| --- | --- |
| Set up and deploy? | `y` |
| Which scope? | your account |
| Link to existing project? | `n` |
| Project name? | `toonshade` (or anything — becomes `toonshade.vercel.app`) |
| In which directory is your code located? | `./` |
| Want to modify build settings? | `n` — `vercel.json` already sets them |

Every later deploy is just:

```bash
vercel --prod
```

Local preview that mirrors production headers and routing:

```bash
vercel dev                      # http://localhost:3000
```

## Option B — Git + Vercel dashboard (auto-deploy on push)

```bash
cd /Users/macbookpro/Documents/Projects/portfolio/ai-creator-site
git init
git add .
git commit -m "Portfolio site"
gh repo create toonshade-site --private --source=. --push
```

Then at [vercel.com/new](https://vercel.com/new): **Import** the repo →
Framework Preset **Other** → leave Build Command empty, Output Directory
`public` (already in `vercel.json`) → **Deploy**.

After that, every `git push` deploys: `main` → production, other branches →
preview URLs.

---

## Custom domain

Vercel dashboard → project → **Settings → Domains → Add**, enter the domain,
then at your registrar:

| Record | Name | Value |
| --- | --- | --- |
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

Or with the CLI: `vercel domains add yourdomain.com`. HTTPS is provisioned
automatically once DNS resolves — usually minutes.

---

## Updating the site

Edit `public/index.html`, then `vercel --prod` (Option A) or `git push`
(Option B). HTML is served with `must-revalidate`, so changes appear on the
next load; images are cached for 7 days with `stale-while-revalidate`.

If you rename or replace an image, use a new filename to bust that cache.

## Adding the character-design page

It is currently excluded. To publish it at `/character-design`:

```bash
mv character-design.html public/
# then remove the `character-design.html` line from .vercelignore
```

Its `href="index.html"` link keeps working once both files sit in `public/`.

---

## Notes

- **External dependencies at runtime**: Google Fonts, the Lenis smooth-scroll
  script on jsDelivr, YouTube thumbnails (`i.ytimg.com`) and embeds. No
  Content-Security-Policy header is set — adding a strict one would break the
  YouTube embeds unless `frame-src https://www.youtube.com` is allowed.
- **Image weight**: `eb6c7f99…png` is 4.4 MB and `toonshage-icon.png` is
  840 KB (and doubles as the favicon). They will serve fine but are the slowest
  part of first paint. Converting to WebP would cut both by roughly 90%.
- **No social preview tags**: the page has no `og:image` / `og:description`, so
  links shared to Slack, X, or iMessage render as a bare URL.
