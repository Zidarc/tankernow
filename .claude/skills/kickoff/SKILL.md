---
name: kickoff
description: Turn THEME.md (problem + rough ideas) into all three Design Sprint gate documents, a DESIGN.md and a ready-to-paste build prompt. Use when the user types /kickoff or says the theme is in.
---

# Kickoff: theme → gates 1–3 + build prompt

Read `THEME.md`, `EVENT.md` and `CLAUDE.md`. If THEME.md is empty, ask the user to paste the theme in chat and use that.
If `$ARGUMENTS` is given, treat it as extra notes (e.g. "only gate 1", "redo gate 2 with idea B").

Work fast. Write all files first, then reply in chat with at most 8 lines: the chosen idea, one-line why, the files, and the next step.
If a quick fact or stat would make Evidence stronger, do at most 2 web searches; mark anything unverified as "(assumption)".

## 1. `sprint/01-understand.md` (Gate 1)

- **Problem in one sentence** (who, what goes wrong, when)
- **Evidence**: 3–5 points: stats, quotes, observed behaviour. Label each as source / assumption.
- **Users**: 1 primary persona, 3 lines max (situation, goal, frustration)
- **How Might We notes**: 8–10, grouped into 3 themes, star the top 3
- **Long-term goal**: one optimistic sentence ("In 2 years, …")
- **Can we…? (sprint questions)**: 3–4 risks phrased as questions
- **Idea triage**: score each of the user's ideas (plus up to 2 of yours) 1–5 on: fits the problem, demo-able in ~80 min of build, "agentic AI" angle (fits the DevFest theme), wow factor. Table. Recommend one.

## 2. `sprint/02-define.md` (Gate 2)

- **Map**: the user's journey as 5–10 numbered steps, as a Mermaid `flowchart LR` plus a plain list
- **Target**: the one failing moment, and why (link to evidence)
- **Crazy 8s**: 8 distinct concept sketches in words, 1–2 lines each, each a different approach (not 8 variants of one)
- **Dot-vote shortlist**: top 3 with what's strong in each, and the recommended pick (can merge parts)
- **Storyboard**: 5–6 frames of the chosen concept, one line each

## 3. `sprint/03-spec.md` (Gate 3)

- **Screens**: 3–5 max, each with purpose, key elements, primary action
- **States**: for the target screen: empty, loading, success, error, edge case. One line each with real copy
- **Non-goals**: 4–6 things we are deliberately NOT building
- **Success criteria**: 3 measurable things a usability tester should be able to do (e.g. "finds X in under 30s without help")
- **Where the AI/agent acts**: what it does for the user, what the user still decides, how errors or wrong answers are shown (trust + safety, ties to "Secure")

## 4. `DESIGN.md` (project root)

One direction, chosen to suit the users. Keep it under 60 lines:

- Personality in 3 words, and the one reference app to borrow from (use Mobbin search if available, 1–2 queries max)
- Tokens: colour (bg, surface, text, muted, primary, on-primary, border, success, warning, danger, with hex and AA-checked pairs), type scale (font from Google Fonts, 5 sizes), spacing (4px base), radius, shadow
- Components list (button, input, card, list item, nav, chip, toast; only what the screens need)
- Then write the same tokens into `prototype/src/index.css` as a Tailwind v4 `@theme` block, if `prototype/` exists.

## 5. `sprint/04-build-prompt.md`

The opening demo warns about vague prompts, so make this one specific. Two versions:

- **A. For Stitch / AI Studio Build / Firebase Studio**: one self-contained prompt, ~300–500 words: product, user, platform + viewport, each screen with exact elements and copy, the states, the design tokens (hex, font, radius), what NOT to include, fake data to use. Ends with "Build only these screens."
- **B. Follow-up prompts**: 4–6 short fix-up prompts likely to be needed (e.g. "make the error state visible on screen 2", "use exactly these colours").

## After writing

Reply briefly. Suggest: "Show 01-understand.md at Gate 1. Edit anything wrong, then tell me and I'll update the later files to match."
When the user later changes a decision, update every affected file so they stay consistent.
