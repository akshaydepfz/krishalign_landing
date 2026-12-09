# Site images (public hosting)

Stitch exports use **private Google AIDA URLs**. They only load for browsers signed into the Stitch owner’s Google account. For production and for other users, images must live under `public/images/`.

## One-time setup (on your Mac, Stitch Google account)

### Step 1 — Save Google session for Playwright

```bash
cd /Users/akshay/Desktop/krishalign_landing
npm run images:auth
```

A Chrome window opens. Sign in with the **same Google account you use for Stitch**, open Stitch if needed, then **close** the Playwright Inspector window. This writes `.cache/stitch-auth.json` (gitignored).

### Step 2 — Download into `public/images/` and update `src/lib/images.ts`

```bash
STITCH_MIRROR_STORAGE=.cache/stitch-auth.json npm run images:mirror
```

You should see `ok → /images/...` for each key. Re-run anytime; existing files are skipped.

### Alternative — use your everyday Chrome

1. Quit all Chrome windows.
2. Start Chrome with remote debugging:

```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
```

3. In another terminal:

```bash
STITCH_MIRROR_CDP=http://127.0.0.1:9222 npm run images:mirror
```

## After mirroring

- Commit `public/images/*` and the updated `src/lib/images.ts`.
- Images are served from your domain (`/images/...`) and work for everyone.
- `RemoteImage` already supports local paths; no Google login required.

## Troubleshooting

| Symptom | Fix |
|--------|-----|
| `FAIL (200 text/html)` | Not signed in — repeat Step 1 or use the CDP flow |
| `Failed to fetch` | Re-run without `STITCH_MIRROR_HEADLESS=1`; complete login when prompted |
| Some keys still on `googleusercontent.com` | Re-run `npm run images:mirror` |