# TankerNow

**Auto-book water tankers for every building, track each one live, and keep residents informed, with no phone calls.**

Team A's submission for **Road to DevFest Karachi 2026: Buildathon 02 (Designers)**, run by GDG Kolachi with Dairah (by VentureDive) on 28 November 2026.

> **Live demo:** [tankernow.vercel.app](https://tankernow.vercel.app) (open on a phone, or at 390 px wide)
>
> **Start here:** everything a judge needs is in [`submission/`](submission/).

![Manager booking flow](submission/screens/manager-flow-final.jpg)

## Team

| Name | Role |
|---|---|
| Umair | Team lead |
| Ali | Team member |
| Anam | Team member |
| Neelam | Team member |
| Atka | Team member |
| Sheharyar | Team member |

## The problem

Imran manages 3 buildings (120 flats) in Karachi, in an area with no reliable piped water. He books 6–8 water tankers a day by phone. He can't tell which tanker goes to which building, or whether it will come at all. When one is late, he gets 50+ "where is the water?" WhatsApps.

> "If one building runs dry, I get 50 WhatsApps and a call from the union president. I need to know before they do."

**The failing moment we fixed:** the gap between "booked" and "arrived".

## Our solution

1. **Set once.** Turn on auto-book for every building. Tankers are booked every morning at 7:00 am.
2. **Track live.** Every tanker on one dashboard: Confirmed → Filled at hydrant → On the way → Arrived. Residents get a WhatsApp status link automatically.
3. **Know first.** If a tanker is late or cancelled, Imran is told straight away, plus a 30-minute heads-up before arrival.
4. **Prove it.** A monthly report shows spend against budget, gallons per building and receipts, ready to share with the residents' union.

## Screens

| Home | Book tankers | Choose supplier | Confirmed | Status link sent |
|---|---|---|---|---|
| ![Home](submission/screens/1-home.png) | ![Book](submission/screens/2-book.png) | ![Supplier](submission/screens/3-supplier.png) | ![Confirmed](submission/screens/4-confirmed.png) | ![Link sent](submission/screens/5-link-sent.png) |

## Usability result

We walked through the prototype as Imran and checked every pain point, goal and need from his persona. **All 15 are covered** (10 on the first pass, 5 fixed after testing). Full results: [`submission/usability-test.md`](submission/usability-test.md).

## Repository layout

```text
README.md            You are here
DESIGN.md            Design system: colours, type, spacing, components, accessibility rules
submission/          The deliverables (start here)
prototype/           The working app (Vite + React + TypeScript + Tailwind v4)
sprint/              Working notes from each Design Sprint stage, and the AI build prompts
docs/                Event brief and the original theme notes
```

## Run the prototype

Needs Node.js 20 or newer.

```powershell
cd prototype
npm install
npm run dev        # opens at http://localhost:5173
```

Best viewed at 390 px wide (phone size). On desktop the app sits in a centred phone frame.

All data in the prototype is fake: no real payments, logins, GPS or supplier connections.

## How we worked

A one-day Google Design Sprint, compressed into **Understand → Define → Spec → Build → Test**, with a mentor gate after each stage. We used FigJam for the board, AI tools to turn the board into specs and code, and Vercel for the live link.
