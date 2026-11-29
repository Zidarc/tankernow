# Master Plan: TankerNow (Team A, Buildathon 02)

## The pitch in one line
Building managers in Karachi auto-book water tankers for all their buildings, track every tanker live, and keep residents informed: no phone calls.

## Where everything lives
| What | File | Gate |
|---|---|---|
| Board synthesis + votes | `sprint/00-board-synthesis.md` | 1 |
| Personas | `submission/personas.md` (main: **Imran**) | 2 |
| Journey map | `sprint/00c-map.md` + FigJam MAP v3 | 2 |
| Concept story | `submission/concept-story.md` | 2 |
| Improved flow (from team sketches) | `sprint/00e-improved-flow.md` | 2 |
| **Design spec (8 questions per screen)** | `submission/design-spec.md` | **3** |
| **Design system** | `DESIGN.md` | 3 |
| **Build prompt (paste into AI tool)** | `sprint/04-build-prompt.md` | Build |
| **Short Antigravity prompt (points to the files)** | `sprint/05-antigravity-prompt.md` | Build |
| Prototype | `prototype/` (Vite + React + Tailwind) | Build |

## Decisions locked
- **Main user:** Imran, manager of 3 buildings. Haya (household) is secondary, not in the demo.
- **Platform:** mobile app (390px web prototype).
- **Automation:**
  - Auto-book daily
  - Auto-share status to each building's WhatsApp group
  - Budget guard
- **Late / cancelled:** **notify only, never auto-rebook.**
- **In scope:** fake Google sign-up, monthly report, complaints/helpline (if time).
- **Out:** real payments, real OAuth, supplier app, live GPS, real PDF.

## Build plan (14:35 → 15:55, ~80 min)
| Order | Screen | Must-have states | Owner | Time |
|---|---|---|---|---|
| 1 | Tokens from DESIGN.md + shell (AppBar, BottomTabs) | n/a | | 10 min |
| 2 | **Dashboard** (failing moment) | loading, empty, **late + notification**, cancelled, offline, works | | 20 min |
| 3 | My buildings (Home) | works, loading | | 10 min |
| 4 | Book tankers + auto-book toggle | disabled, works | | 10 min |
| 5 | Choose supplier → Booking confirmed | works, empty | | 10 min |
| 6 | Monthly report | works, over budget | | 10 min |
| 7 | Fake Google sign-up | works | | 5 min |
| 8 | Help & complaints (if time) | submitted | | 5 min |

Fake data (in code only): 3 buildings (Block A/B/C, Gulistan-e-Jauhar), 4 suppliers, 6 tankers today (one late, one cancelled), November report numbers.

**If behind, cut in this order:** Help → Sign-up → Report polish → animations. **Never cut the Dashboard late state or the demo.**

## Checks before saying "done"
- Open in Chrome at 390px and 1280px
- AA contrast, 44px taps, focus ring visible
- Commit and push to the team repo after each screen (never force-push)

## Next gates
- **16:05 Usability test:** run `/test-script` (task: "Book tankers for Block A and C, then find which one is late").
- **16:25 Demo:** run `/demo-pitch`.
  - Story arc: Imran's morning chaos → auto-book → dashboard shows Block A late → notification → share update → monthly report proof.
