# DESIGN.md: TankerNow (source of truth for UI)

## Product in one line
A mobile app for building managers in Karachi to auto-book water tankers for several buildings, track every tanker live, and keep residents informed without phone calls.

## Platform
- Mobile-first, 390px wide (prototype is a mobile web app). Desktop just centers the 390px frame.
- One component library: Tailwind v4 + lucide-react icons. No emoji as icons.

## Voice and language
- **Plain English, short sentences, numbers first.** Example: "12 min away", not "Your tanker will arrive in approximately 12 minutes."
- **Calm, factual, never cute.** The user is stressed: water is a basic need.
- **SMS and resident link:** English + Urdu line (e.g. "Tanker on the way · ٹینکر راستے میں ہے").
- **Labels that matter:**
  - Primary actions: "Book tankers", "Confirm order", "Share status link", "Report a problem"
  - Never "Submit", never "OK"
- **Status words** (always the same, always this order):
  1. **Confirmed**
  2. **Filled at hydrant**
  3. **On the way**
  4. **Arrived**
  - Problems are "**Late**" and "**Cancelled**".

## Color tokens (set in `prototype/src/index.css` `@theme`)
Palette taken from the team's chosen reference (bright blue → aqua → mint green, light sky background, white rounded cards). Blue and green feel like water and "go".

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#E8F4FD` | App background (light sky) |
| `--color-surface` | `#FFFFFF` | Cards, sheets, bottom bar |
| `--color-text` | `#0F1B3D` | Body text, titles (navy, AA) |
| `--color-muted` | `#5B6B85` | Secondary text (AA on white) |
| `--color-border` | `#D6E6F5` | Card borders, dividers |
| `--color-primary` | `#0B63E5` | Primary buttons, links, active tab, current step |
| `--color-primary-hover` | `#0954C4` | Pressed/hover |
| `--color-on-primary` | `#FFFFFF` | Text on primary (5:1) |
| `--color-primary-soft` | `#E3EFFE` | Selected chips, info banners, icon tiles |
| `--color-aqua` | `#19B6C9` | Gradient middle, decorative only |
| `--color-mint` | `#34D399` | Gradient end, badges background, decorative |
| `--color-success` | `#127A4A` | Arrived, "Filled at hydrant" tick, green text links (AA) |
| `--color-success-soft` | `#E3F8EE` | Success banner bg |
| `--color-warning` | `#8A5A00` | Late text/icon |
| `--color-warning-soft` | `#FFF4DC` | Late card bg |
| `--color-danger` | `#B42318` | Cancelled, errors |
| `--color-danger-soft` | `#FDECEA` | Cancelled card bg |

**Brand gradient** (`--gradient-brand: linear-gradient(135deg, #0B63E5 0%, #19B6C9 55%, #34D399 100%)`):
- Use it **only** for the top header shape on Home and Sign-in, and the welcome logo area.
- Never put small text on the green end. White titles sit on the blue part.
- Cards stay flat white with a soft blue shadow. No frosted-glass blur.

## Type scale (Inter)
| Token | Size / line | Weight | Use |
|---|---|---|---|
| `text-title` | 22 / 28 | 700 | Screen titles |
| `text-heading` | 17 / 24 | 600 | Card titles, section heads |
| `text-body` | 15 / 22 | 400 | Body |
| `text-label` | 13 / 18 | 500 | Chips, meta, table headers |
| `text-number` | 28 / 32 | 700, tabular | Big numbers (ETA, totals) |

## Spacing, radius, shadow
- Spacing steps: 4, 8, 12, 16, 24, 32. Screen side padding 16. Gap between cards 12.
- Radius (soft, rounded like the reference): `--radius-card: 20px`, `--radius-control: 14px`, `--radius-pill: 999px`. Primary buttons are pill-shaped.
- Shadow: `--shadow-card: 0 2px 6px rgb(11 99 229 / .06), 0 8px 24px rgb(11 99 229 / .08)` (soft blue).
- Font: Poppins-style rounded geometric. Use **Poppins** (Google Fonts) for titles, Inter for body.

## Components (reuse, don't reinvent)
- **AppBar:** title, optional back, right icon (Help).
- **BottomTabs:** Home · Dashboard · Reports · Help (4 tabs, 56px high).
- **Button:**
  - Variants: primary / secondary / ghost / danger
  - 48px high, full width on mobile
  - States: hover, focus ring, disabled, loading (spinner + "Booking…")
- **BuildingCard:** name, address, today's status chip, tank size.
- **Stepper:** − n + with 44px tap targets.
- **SegmentedControl:** Half | Full, Now | Schedule, One-time | Auto-book daily.
- **SupplierCard:** name, rating, price, ETA, "Filled at hydrant" badge, selected state.
- **StatusSteps:** 4 steps, done (tick, success), current (primary dot), upcoming (border).
- **TankerCard (dashboard):**
  - Shows: building, plate, driver + call, StatusSteps, ETA, "Auto" tag
  - Variants: normal / late (warning-soft) / cancelled (danger-soft)
- **Banner:** info / success / warning / danger, icon + one line + optional action.
- **Toast:** bottom, 3s, e.g. "Status link copied".
- **Skeleton:** grey blocks matching the card shape.
- **EmptyState:** icon, one line, one action.

## Accessibility
- WCAG AA contrast for all text, 44px minimum tap targets.
- Visible focus ring: 2px primary, 2px offset.
- Every input has a visible label.
- Status is never color-only: always icon + word ("Late", "Cancelled").

## Avoid (the "AI look")
- Purple gradients (our only gradient is the blue → mint brand shape above)
- Hero over three cards
- Frosted-glass blur on content cards
- Emoji icons
- Filler copy
