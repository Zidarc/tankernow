# Antigravity prompt (paste as-is)

```text
Build the "TankerNow" mobile app prototype in the existing `prototype/` folder (Vite + React + TypeScript + Tailwind v4 + lucide-react, already set up).

READ ONLY THESE, in this order:
1. `sprint/04-build-prompt.md`: what to build (screens, copy, fake data, states)
2. `sprint/03-spec.md`: the 8-question spec per screen (states, wording, what NOT to do)
3. `DESIGN.md`: colours, fonts, spacing, components, accessibility rules
4. `prototype/src/index.css`: design tokens already set from DESIGN.md (use these Tailwind classes, no raw hex in components)

IGNORE everything else, including: `sprint/00-*`, `sprint/00b-*`, `sprint/00c-*`, `sprint/00d-*`, `sprint/00e-*`, `EVENT.md`, `RESOURCES.md`, `THEME.md`, `CLAUDE.md`, `README.md`, images, `node_modules/`, `dist/`.

RULES
- Mobile-first, 390px wide; on desktop centre a 390px phone frame.
- All data is fake and lives in one file `src/data.ts`. No backend, no real Google login, no payments, no GPS.
- Late or cancelled tanker = notification only. NEVER auto-rebook.
- Build order (finish each before the next):
  1. Dashboard (all states: loading, empty, late, cancelled, offline, arrived)
  2. Home
  3. Book tankers
  4. Choose supplier
  5. Booking confirmed
  6. Monthly report
  7. Fake Google sign-in
  8. Help & complaints
- Use simple in-app state for navigation (no router needed), with a bottom tab bar: Home · Dashboard · Reports · Help.
- Add a small dev-only toggle on the Dashboard to switch states (normal / loading / empty / offline) so they can be demoed.
- Run `npm run dev` from `prototype/` and check it works at 390px before finishing. Don't change files outside `prototype/`.
```
