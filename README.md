# Iron Log — PWA frontend

A mobile-first web app for the PPL training log + nutrition tracker, built
to run as an installed "app" on iPhone via Safari (no App Store needed).

## Design

Dark, high-contrast "gym log" look — condensed industrial display type
(Oswald) for headers, tabular monospace (IBM Plex Mono) for every number
so weights/reps line up like entries in a lifting notebook, and a chalk
tally next to each exercise that fills in amber as you log sets.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Without a backend configured, every
screen runs on demo data seeded from your actual routine — fully
browsable on its own.

## Connect to the FastAPI backend

Create `.env`:

```
VITE_API_BASE_URL=https://your-api-domain.com
```

(For local backend testing: `http://localhost:8000` — but note an iPhone
on your home screen can't reach `localhost` on your computer; use your
machine's LAN IP, e.g. `http://192.168.1.23:8000`, and make sure the
FastAPI server's CORS allows your frontend's origin.)

## Deploy the website

Any static host works since this is a Vite build — pick one:

```bash
npm run build   # outputs to dist/
```

- **Vercel / Netlify**: connect the repo, build command `npm run build`,
  output directory `dist` — free tier is plenty for this.
- **Cloudflare Pages**: same idea, also free.

Once deployed, you'll have a real `https://` URL — required for the
"Add to Home Screen" / installed-app behavior to work properly.

## Install on iPhone

1. Open the deployed URL in **Safari** (must be Safari, not Chrome — iOS
   only allows installing from Safari).
2. Tap the **Share** icon (square with an arrow) in the bottom toolbar.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

It now opens full-screen from your home screen like a native app — no
Safari address bar, correct status bar color, works with the icons in
`public/icons/`.

## What's real vs. placeholder

- All three screens (Log, Cardio, Fuel) are fully functional and wired
  to call the FastAPI backend's real endpoints from before.
- **Icons** in `public/icons/` are simple placeholders — swap in real
  192×192 and 512×512 PNGs before shipping.
- **Session creation** is wired up: opening a day calls
  `POST /users/{id}/logs/workout` to start a real session, and every set
  you log goes against that session's ID (`src/lib/api.ts` →
  `createWorkoutLog`). Day-to-`workout_day_id` mapping is in
  `DAY_ID_MAP` — it assumes the IDs from `seed_data.sql` (Legs=1, Pull=2,
  Push=3). If you re-seed with different IDs, or add more plans, update
  that map or switch it to reading `/plans/active` instead.
- **Offline**: `public/sw.js` caches the app shell only, so it opens with
  no signal — but logging data still needs a connection. A full offline
  queue (save locally, sync when back online) would be the next step if
  you're logging at a gym with bad reception.
