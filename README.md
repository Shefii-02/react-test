# Vault Login — React + Redux Toolkit + TypeScript + PWA

A UI-only sign-in page. No backend is wired up — form submission is
simulated (1.1s delay) so the loading, success, and error states have
something real to respond to.

## Stack
- React 18 + TypeScript
- Redux Toolkit (`createSlice`, `createAsyncThunk`) for all form/UI state
- Vite for dev/build
- `vite-plugin-pwa` for installability + offline caching

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL. To try the simulated failure state, sign in
with any email and the password `wrongpass`. Any other 6+ character
password succeeds.

## Installing the PWA on your phone

Chrome only offers the real "Install app" prompt over **HTTPS** (plain
`http://<your-ip>:5173` only gives a plain "Add to Home screen" bookmark,
not a real installed PWA). This project's dev server is already
configured for both HTTPS and your local network:

1. Run `npm run dev` and check the terminal for a line like
   `Network: https://192.168.1.23:5173/`.
2. On your phone (same Wi-Fi), open that `https://` URL in Chrome.
3. Chrome will warn the certificate isn't trusted (it's self-signed, for
   local dev only) — tap **Advanced → Proceed**.
4. Chrome should now show a real install prompt (or the ⋮ menu →
   "Install app" / "Add to Home screen" behaving like a true PWA
   install, with the standalone icon and offline support).

For anything beyond local testing (e.g. sharing a link with someone
on a different network), deploy the built `dist/` folder to any static
host with real HTTPS (Vercel, Netlify, GitHub Pages, etc.) — self-signed
certs are dev-only.

## Build

```bash
npm run build
npm run preview
```

`npm run build` produces a `dist/` folder with the production bundle,
a generated service worker, and the web app manifest — installable as
a PWA from a browser's "Install app" prompt.

## Project structure

```
src/
  features/auth/
    Login.tsx        # the login page UI
    Login.css
    authSlice.ts      # Redux Toolkit slice: fields, validation, submit thunk
  store/
    store.ts
    hooks.ts          # typed useAppDispatch / useAppSelector
  App.tsx
  main.tsx
  index.css           # design tokens (colors, fonts)
public/
  icons/              # PWA icons (192, 512)
  favicon.svg
```

## Notes
- All validation (email format, password length) happens client-side in
  the slice's `validate` helper — swap in your real API call inside
  `submitLogin` in `authSlice.ts` when you're ready to connect a backend.
- Icons in `public/icons` are placeholders — replace with your own brand
  artwork before shipping.
