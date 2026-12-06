# Rising Knowledge Edutech Solutions – website

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
It builds to plain static files, so it can be hosted almost anywhere (Netlify, Vercel, Cloudflare Pages, any shared hosting).

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # production files in dist/
```

## Deployment

The site is hosted on **GitHub Pages** and deploys automatically.
Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to
**https://odulapalli1414.github.io/RK-Edutech/**, or the custom domain once one is set in the repo's Settings → Pages.
The workflow detects the address automatically, so no code change is needed when the domain is added.
Always write internal links with `url("/path")` from `src/lib/url.ts` so they work in both places.
Watch progress in the repository's **Actions** tab; a deploy takes about a minute.

## Everyday changes

| I want to… | Do this |
| --- | --- |
| **Add gallery photos** | Drop `.jpg` / `.png` / `.webp` files into `src/assets/gallery/`. They appear automatically, resized and optimised. The file name becomes the caption (`olympiad-winners-2025.jpg` → "Olympiad winners 2025"). |
| Remove the old hosted photos | Delete entries from `src/data/gallery.ts` once the originals are in `src/assets/gallery/`. |
| Add or edit a programme | Edit `src/data/programmes.ts`. Each programme is one block (with its `stage`: pre-primary, classes 1–5 or 6–9); copy one to add another. |
| **Add or edit testimonials** | Edit `src/data/testimonials.ts`. The five entries marked `sample: true` are placeholders: replace them with real ones. `featured: true` also shows one on the home page. |
| Change phone numbers, offices, email, motto, lists | Edit `src/data/site.ts`. |
| **Change where form emails go** | Edit `enquiryEmail` in `src/data/site.ts`. Every form (enquiry, quick enquiry, testimonials) is emailed there through FormSubmit. The first time a form is sent to a new address, FormSubmit emails an **Activate Form** link to it: click it once. |
| Use another form service | Paste its endpoint URL into `formEndpoint` in `src/data/site.ts`. |
| **Telegram enquiry bot** | Code and step-by-step setup are in `telegram-bot/README.md`. When the bot is live, put its username in `telegramBot` in `src/data/site.ts` to show the "Chat with Sunny" buttons. |
| Change brand colours or fonts | Edit the `@theme` block in `src/styles/global.css`. |

## Where things live

```
src/
  data/          ← all the text and lists (edit these most)
  assets/        ← logo, badges, gallery photos
  components/    ← one file per page section
  pages/         ← each file is a page; index.astro is the home page
  styles/        ← colours, fonts and shared styles
```

## Adding features later

- **New page** (e.g. `/about`, `/programmes/abacus`): add a file in `src/pages/` and reuse `layouts/Base.astro`, `Header` and `Footer`.
- **Blog / news / events**: use Astro content collections (Markdown files in `src/content/`).
- **Interactive widgets** (quizzes, abacus practice, booking): add React, Vue or Svelte with `npx astro add react` and use components only where needed.
- **Server features** (saving enquiries to a database, admin login): add an adapter, e.g. `npx astro add netlify`, and create API routes in `src/pages/api/`.
- **Editing without code**: connect a headless CMS such as Decap CMS, TinaCMS or Sanity to the files in `src/data/`.
