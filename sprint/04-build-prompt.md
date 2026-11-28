# Build Prompt: paste into Stitch / AI Studio / Firebase Studio

Copy everything inside the box below.

---

```text
Build a clickable mobile app prototype called "TankerNow" (390px wide, mobile-first; on desktop centre the 390px phone frame). Use fake data only. No real login, payments, GPS or PDF.

WHO IT'S FOR
Imran Qureshi, 41, property manager of 3 apartment buildings (Block A, Block B, Block C) in Gulistan-e-Jauhar, Karachi. Today he books 6–8 water tankers a day by phone, can't tell which tanker is going to which building or if it will come, and gets 50+ "where is the water?" WhatsApps from residents when one is late.

THE ONE JOB
Get every building its water without a phone call, and show proof it's coming.

CONCEPT
When Imran sets up a daily auto-booking for his three buildings, the app books each building's tankers every morning, confirms them straight away and posts live status updates to each building's WhatsApp group automatically. If a tanker runs late or is cancelled, he gets a notification straight away (the app NEVER rebooks on its own). He sees every tanker on one dashboard.

VISUAL STYLE
- Bright, friendly, water-themed.
- Colours:
  - background #E8F4FD (light sky)
  - cards #FFFFFF
  - text #0F1B3D (navy), secondary text #5B6B85
  - primary #0B63E5 (blue), hover #0954C4, soft #E3EFFE
  - aqua #19B6C9, mint #34D399
  - success #127A4A, warning #8A5A00 on #FFF4DC, danger #B42318 on #FDECEA
- Brand gradient linear-gradient(135deg, #0B63E5, #19B6C9, #34D399), used ONLY as the curved header shape on Sign in and Home.
- Cards: white, 20px radius, soft blue shadow (0 8px 24px rgba(11,99,229,.08)), no blur. Pill-shaped primary buttons, 48px high.
- Fonts: Poppins for titles, Inter for body. Icons: simple line icons (no emoji).
- Bottom tab bar (white, rounded top): Home · Dashboard · Reports · Help.
- Accessibility: AA contrast, 44px tap targets, visible focus ring, every input labelled, status never colour-only (icon + word).

COPY RULES
- Plain English, numbers first ("12 min away").
- Buttons say "Book tankers", "Confirm order", "Share status link", "Report a problem". Never "Submit".
- Status words always: Confirmed → Filled at hydrant → On the way → Arrived; problems: Late, Cancelled.

SCREENS (one happy path, all clickable)

1. Sign in (fake)
   - Gradient header with logo "TankerNow" and the line "Water for all your buildings, on time."
   - "Continue with Google" button → mock account picker showing "Imran Qureshi · imran.q@gmail.com" → goes to Home.
   - Secondary link: "Use phone number instead".

2. Home: My buildings
   - Gradient header: "Good morning, Imran".
   - Banner: "Auto-book on · 7:00 am daily".
   - 3 building cards:
     - Block A · Tanker on the way · 12 min
     - Block B · Delivered 9:40 am
     - Block C · Not booked today
   - Primary button "Book tankers".

3. Book tankers
   - Tick buildings (Block A, Block C).
   - Per building: number of tankers stepper (− 1 +) and Half | Full toggle.
   - Now | Schedule toggle.
   - One-time | Auto-book daily toggle (when on: time 7:00 am, "Never pay more than Rs 4,000 per tanker").
   - Total "2 tankers · Rs 7,000" → button "Choose supplier".
   - Button disabled with hint "Pick at least one building" if none ticked.

4. Choose supplier
   - Small static map on top.
   - 4 supplier cards, each with:
     - name
     - ★ rating
     - "Rs 3,500 · Full 6,000 gal"
     - "ETA 40 min"
     - green badge "Filled at hydrant"
   - Tap to select → "Confirm order".

5. Booking confirmed
   - Green success banner "Booking confirmed".
   - One row per building with booking ID (TK-4821, TK-4822), arrival window "2:00–2:30 pm" and a "Share status link" button (shows toast "Link copied").
   - Note "We'll SMS you 10 min before each arrival."
   - Button "Open dashboard".

6. Dashboard (MOST IMPORTANT SCREEN)
   - One card per tanker today (6 tankers). Each card shows:
     - building
     - plate (e.g. KHI-TK-2291)
     - driver name + call icon
     - "Auto" tag if auto-booked
     - 4-step status tracker (Confirmed → Filled at hydrant → On the way → Arrived)
     - ETA
   - Late and cancelled cards pinned on top:
     - LATE (amber card): "Block A · 35 min late: hydrant queue · New ETA 2:50 pm · Notification sent to you" + "Share update with residents".
     - CANCELLED (red card): "Block C · Cancelled by supplier · Notification sent to you" + "Book another" (manual only).
   - Show a push-notification style banner sliding in at the top: "Block A tanker is 35 min late".
   - Each card has "Report a problem".

7. Monthly report
   - "November 2026 · 3 buildings".
   - Tiles: Total spend Rs 2,94,000 · Tankers 84 · Gallons 5,04,000 · On-time 91%.
   - Budget bar "Rs 2,94,000 of Rs 3,00,000 (98%)".
   - Per-building table (tankers, gallons, spend, late).
   - Suppliers list (trips, avg price, on-time %, complaints).
   - "Complaints: 3 · Resolved 2 · Refunded Rs 1,200".
   - Receipts list.
   - Buttons "Download PDF" and "Share with union" (both just show a toast).

8. Help & complaints
   - "Report a problem" form pre-filled with building + booking ID + plate.
   - One-tap issue chips: Didn't arrive, Late, Short fill, Charged more than agreed, Dirty water, Driver behaviour, Other.
   - Optional photo + note.
   - Button "Send complaint" → "Ticket CMP-1042 · We'll reply within 2 hours".
   - Help screen:
     - My complaints (Open / In review / Resolved)
     - "Call helpline 0800-TANKER"
     - "WhatsApp support"
     - "Emergency: no water today?"

STATES TO INCLUDE (at least on Dashboard)
- Loading: skeleton cards.
- Empty: "No tankers on the way" + "Book tankers".
- Error/late: the amber and red cards above.
- Offline: "No internet. Showing last update 2:14 pm."
- Success: "Arrived ✓ 9:42 am".

DON'T
- No purple, no glassmorphism blur, no emoji icons, no lorem ipsum, no auto-rebooking, no real payments.
```
