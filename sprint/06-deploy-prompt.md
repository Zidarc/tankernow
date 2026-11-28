# Deploy with Antigravity (after Claude builds the app)

## Steps (from the organiser slide)
1. Install Antigravity, sign in with Google.
2. Plugins tab: install **Android CLI** and **Firebase**.
3. Open this repo's root folder in Antigravity.
4. Paste the prompt below.
5. Open the link it returns. That's what the other team tests.
6. To change something later: "Change X, rebuild and redeploy to the same link."

## Prompt to paste into Antigravity
```text
The app is already built. Do NOT rewrite or redesign it.
It is a web app (Vite + React + TypeScript + Tailwind) in `prototype/`.

1. In `prototype/`, run `npm install` then `npm run build`. Output goes to `prototype/dist`.
2. Using the Firebase plugin, set up Firebase Hosting with:
   - public directory: `prototype/dist`
   - single-page app: yes (rewrite all URLs to /index.html)
   - no GitHub auto-deploy
3. Deploy to Firebase Hosting and give me the live URL.
4. Open the URL at 390px wide and confirm the Dashboard loads.
Only touch `firebase.json`, `.firebaserc` and `prototype/dist`. Don't edit any source files.
```
