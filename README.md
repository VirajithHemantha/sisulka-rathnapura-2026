# Sisulka 2029 A/L digital invitation

Mobile-first invitation site for Sisulka Institute of Higher Education – Rathnapura (React + Vite).

## Personal links

Add the student's name to the address:

    https://your-domain/?name=කවිඳු

`?n=` also works. Without a name, the greeting line is left out.

## Changing content

| What | Where |
| --- | --- |
| Posters | Full size in `static/posters/`, a copy about 800px wide with the same name in `static/posters/thumb/` |
| Which poster each subject shows | `src/data/streams.ts` (put the 2029 Commerce course poster there when available) |
| Results gallery | `src/data/results.ts` |
| Background music | Replace `static/audio/sisulka-theme.m4a` (original instrumental made for this site) |
| Bus routes, times, numbers | `src/data/transport.ts` |
| Event date, phones, WhatsApp, map, Facebook, Instagram and Google links | `src/data/site.ts` (calendar file: `static/sisulka-2029.ics`) |

Only `static/` is published. The full-size original artwork is kept outside this repository.

## How it is built

- `src/components/Opening.tsx` is the first (envelope) page; its styles are at the top of `src/index.css`.
- Everything after the envelope is styled in `src/inner.css` and animated in `src/motion.ts` (GSAP).
- `static/scene/` holds the illustrated objects (2029, books, bus, DNA and so on).
- Visitors who turn on "reduce motion" get the same content without the movement.

## Run

    npm install
    npm run dev
    npm run build

WhatsApp link previews need the site's full address at build time. Vercel provides it automatically;
on another host, build with `SITE_URL=https://your-domain`.
