# Improved App Flow — Main user: Imran (building manager)

## The team's sketches (as drawn)
1. Splash: logo + 3 buttons
2. Sign-up form + round "next"
3. Home: avatar, search, **Now** / **Schedule** cards, **Track**
4. Order details: no. of tankers, capacity
5. Map: pin + **Find**
6. Available tankers list → **Book / Cancel**
7. Tanker details: no. of tankers (− n +), **Half | Full**, **Confirm order**
8. Confirmation: tracking no., "Thank you"

## What we changed for a manager (and why)
| Sketch | Problem for Imran | Fix |
|---|---|---|
| One address per order | He runs 3 buildings | Buildings saved once; pick buildings when booking |
| No. of tankers / capacity asked twice | Slow, confusing | Asked once, per building |
| No price shown | He has a monthly budget | Price per tanker + one combined total before confirm |
| Ends at "Thank you" | No proof, residents keep messaging | Confirmation gives one **status link per building** to share on WhatsApp |
| No tracking screen | The failing moment: booked → arrived | **Dashboard** with every tanker's live status |
| Map + list on separate screens | Extra taps | One "Choose supplier" screen; map is small, on top |
| Cancel next to Book | Mis-taps | Cancel lives on each dashboard card |
| No error states | Spec must cover the failing moment | Delayed, supplier cancelled, offline, nothing booked |

## Main flow (6 screens, one happy path)
1. **Sign up / Sign in** (faked in the prototype)
   - **Continue with Google** button (Gmail). Fake: tapping it shows a mock account picker with "Imran Qureshi · imran.q@gmail.com" and logs straight in. No real Google sign-in.
   - Secondary: phone + OTP
   - First time only: add buildings (name, address, tank size)
2. **Home: My buildings**
   - "Good morning, Imran"
   - 3 building cards, e.g.
     - "Block A · Tanker on the way · 12 min"
     - "Block B · Delivered 9:40 am"
     - "Block C · Not booked today"
   - Primary button: **Book tankers**
3. **Book tankers**
   - Tick the buildings (A, C)
   - Per building: no. of tankers (− 1 +), **Half | Full**
   - Time: **Now | Schedule**
   - Total: "2 tankers · Rs 7,000", then **Choose supplier**
4. **Choose supplier**
   - Small map on top
   - Supplier cards: name, rating, **Rs 3,500 / full tanker**, **ETA 40 min**, "Hydrant-filled" badge
   - Tap a card, then **Confirm order**
5. **Booking confirmed**
   - One row per building:
     - booking ID **TK-4821**
     - arrival window "2:00 to 2:30 pm"
     - **Share status link** (opens WhatsApp)
   - "We'll SMS you 10 min before each arrival"
   - **Open dashboard**
6. **Dashboard: Track all** (the failing-moment screen)
   - One card per tanker:
     - building
     - plate **KHI-TK-2291**
     - driver + call
     - status steps: Confirmed ✓ · Filled at hydrant ✓ · On the way · Arrived
     - ETA
   - Late tankers move to the top

## Automation (set once, runs every day)
Lives on a **"Book tankers"** toggle: **One-time | Auto-book daily**.
- **Auto-book daily:** "Every day at 7:00 am, book 1 full tanker for Block A and C." Confirmed automatically; Imran gets one SMS summary.
- **Auto-share to WhatsApp:** each building's group gets status updates on its own: booked → filled at hydrant → on the way → arrived. Residents stop messaging him.
- **Late / cancelled alerts (no auto-rebook):** if a tanker is 30+ min late or the supplier cancels, Imran gets a push notification + SMS straight away ("Block A tanker is 35 min late: hydrant queue" / "Block C booking cancelled by supplier"). The app does **not** rebook on its own; he decides what to do.
- **Budget guard:** never auto-book above Rs 4,000 per tanker. Anything higher asks him first.

On the dashboard, auto-booked tankers show an **"Auto"** tag. Late or cancelled ones move to the top with the alert text.

## Monthly report (in scope)
Reached from a **Reports** tab and from the auto-book SMS summary at month end.
- **Header:** "November 2026 · 3 buildings" + **Download PDF** / **Share with union** (fake: shows a "Shared" toast)
- **Summary tiles:** Total spend **Rs 2,94,000** · Tankers **84** · Gallons **5,04,000** · On-time **91%**
- **Budget bar:** Rs 2,94,000 of Rs 3,00,000 budget (98%)
- **Per building table:** Block A / B / C, with tankers, gallons, spend and late deliveries
- **Suppliers:** each supplier's trips, avg price, on-time %, complaints
- **Complaints & refunds:** 3 complaints, 2 resolved, Rs 1,200 refunded
- **Receipts list:** every delivery (date, building, plate, price), each opens a receipt

States: loading, empty month ("No deliveries yet this month"), budget exceeded (red bar + "Rs 12,000 over budget").

## Complaints & Helpline
**Where to reach it:**
- **Report a problem** link on every dashboard card and receipt
- **Help** icon in the Home header

**Report a problem (per booking, pre-filled with building, booking ID, supplier, plate):**
1. Pick an issue, one tap each:
   - Tanker didn't arrive
   - Arrived late
   - Short fill (less than full)
   - Charged more than agreed
   - Dirty / bad water
   - Driver behaviour
   - Other
2. Optional: a photo (e.g. tank level, receipt) + a short note
3. **Submit** → "Complaint received · Ticket **CMP-1042** · We'll reply within 2 hours"

**Help & complaints screen:**
- **My complaints:** list with status chips: Open, In review, Resolved (refund Rs 1,200 / supplier warned)
- **Call helpline:** 0800-TANKER (free), 8 am–10 pm
- **WhatsApp support:** chat button
- **Emergency:** "No water for a building today?" → priority booking with the nearest available supplier

**How it ties back to automation and trust:**
- Suppliers with repeated complaints are rated down and skipped by **auto-book**
- A resolved "charged more than agreed" complaint shows the refund on the monthly receipt

**States:** submitting, submitted (ticket shown), submit failed offline ("Saved, will send when you're back online"), no complaints yet ("No complaints. Good.")

## Dashboard states (must cover)
- **Loading:** skeleton cards
- **One tanker delayed:** amber card "Block A · 20 min late: hydrant queue · new ETA 2:50 pm" + "Notification sent to you" + **Share update** with residents
- **Supplier cancelled:** red card "Block C · Cancelled by supplier" + "Notification sent to you" + **Book another** (manual, only if he chooses)
- **Offline:** "No internet. Bookings are saved; we'll SMS updates."
- **Empty:** "No tankers on the way" + **Book tankers**

## Resident view (shared link, no app needed)
- Simple web page: "Block A water tanker: On the way · 12 min"
- Status steps + plate number
- This is what stops the 50 WhatsApps

## Out of scope for the demo
- Real Google sign-in (the Gmail button is a fake mock)
- Real PDF export (button shows a toast)
- Supplier app
- Payments flow (show "Cash on delivery" only)
- Haya's household flow (same screens, single address)

## Build order for the demo
Sign up with Google (fake) → Home → Book tankers (with **Auto-book daily** toggle) → Choose supplier → Booking confirmed → **Dashboard (with Delayed → notification state)** → **Monthly report** → Report a problem + Help screen (if time) → Resident link page (if time)
