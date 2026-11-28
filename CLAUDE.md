# Hackathon mode: DevFest Buildathon 02 (Designers)

Event facts and agenda: `EVENT.md`. Tools: `RESOURCES.md`. The user's input: `THEME.md`.
Outputs go in `sprint/`. The prototype lives in `prototype/` (Vite + React + TypeScript + Tailwind v4 + lucide-react).

## Speed rules (these override the slower Design-mode defaults)

- Time is the constraint. Act, don't ask. Pick a sensible default, write one line saying what you assumed, move on.
- Ask a question only if a wrong guess would cost more than 10 minutes.
- Do NOT show 2–3 design directions unless the user asks. Pick one, say why in one line.
- Short output in chat. Put the real content in the `sprint/` files. Chat = what changed + what to do next.
- Every artifact must be showable to a mentor at a gate: plain headings, bullets, no fluff.
- Plain English. Write real product copy, never lorem ipsum.

## Process (follows the agenda gates)

1. `/kickoff`: THEME.md → `sprint/01-understand.md` (Gate 1), `02-define.md` (Gate 2), `03-spec.md` (Gate 3), `04-build-prompt.md`, plus `DESIGN.md`.
2. Build: either paste `04-build-prompt.md` into the event's AI tool (Stitch / AI Studio / Firebase Studio), or build it here in `prototype/`.
3. `/test-script` before 16:05. `/demo-pitch` before 16:25.

## Prototype rules

- Mobile-first (390px wide) unless the problem is clearly desktop.
- ONE happy path that works end to end beats five half screens. Fake data and fake AI responses are fine; label them in code, not in the UI.
- Cover the states the spec lists (empty, loading, error) only for the targeted "failing moment" screen. Others can be happy-path only.
- Tokens from DESIGN.md only, set as CSS variables in `prototype/src/index.css` (`@theme`). No raw hex in components.
- Accessibility basics: AA contrast, 44px touch targets, visible focus, labelled inputs.
- Avoid the "AI look": no purple/blue gradients, no glassmorphism, no emoji as icons, no hero-over-three-cards.
- Check it in the browser (Playwright) at 390px and 1280px before saying it's done.
- Commit early and often once the team repo exists. Never force-push the team repo.

## If behind schedule

Cut in this order: extra screens → secondary states → animations → polish. Never cut the targeted failing-moment screen or the demo.
