# Sarab — Interior Design Studio

A multi-page website for an interior design studio in the UAE.
Next.js (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Pages

`/` · `/about` · `/services` · `/projects` (filterable, `?category=villas`) ·
`/projects/[slug]` · `/contact` · `/privacy` · `/terms`

## Where to edit

| What | File |
| --- | --- |
| Brand name, email, phone, address, socials, process | `src/content/studio.ts` |
| Services | `src/content/services.ts` |
| Projects and categories | `src/content/projects.ts` |
| Home page | `src/app/page.tsx` |
| Team roles | `src/app/about/page.tsx` |
| Colours, type, button styles | `src/app/globals.css` |
| Photography | `assets-src/` then `npm run images` |

Two optional asset scripts: `scripts/cutout-hero.py` rebuilds the transparent hero armchair
(Python with `opencv-python` and `numpy`), and `scripts/make-film.sh` renders the
walkthrough video (needs `ffmpeg`).

## Before launch

- [ ] Confirm the working name **Sarab** is free to use (trademark and trade licence).
      The name is driven by `studio.name`.
- [ ] Replace the placeholder email, phone, address, hours and social links.
- [ ] Set `ENQUIRY_WEBHOOK_URL` (see `.env.example`) so enquiries are delivered. Without it the
      form tells the visitor nothing was sent and offers email or copy instead.
- [ ] Add rate limiting in front of `/api/enquiry` (it has a honeypot only).
- [ ] Have the privacy policy and terms reviewed; both are drafts.
- [ ] Replace the AI-generated visuals and walkthrough film with real work when available.
      Projects are labelled as design concepts.
- [ ] Add real team names, client quotes, years of experience and awards only when you have them.
      The statistics currently show counts taken from the site's own content.

## Imagery

AI-generated scenes (about 1280×720 or 912×1136) plus detail crops. On very large displays,
originals 2560px wide or more would look noticeably sharper.
