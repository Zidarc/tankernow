# TankerNow prototype

Mobile web prototype (390 px) built with Vite, React, TypeScript, Tailwind v4 and lucide-react icons.

## Run

```powershell
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/ (deployed on Vercel)
```

## Files

| File | What it holds |
|---|---|
| `src/App.tsx` | Screens and navigation |
| `src/ui.tsx` | Shared components (cards, buttons, status steps) |
| `src/data.ts` | Fake buildings, suppliers and tankers |
| `src/index.css` | Design tokens from `../DESIGN.md`, set in Tailwind `@theme` |

All data is fake. There are no real payments, logins, GPS or supplier connections.
