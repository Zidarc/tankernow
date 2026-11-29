# Design Spec: TankerNow (Gate 3)
Format from the organisers: **eight questions, one page, one per screen.** Page 0 answers them for the whole product; each screen page answers them for that screen.

---

## Page 0: The product

| # | Question | Answer |
|---|---|---|
| 01 Proto Persona | **Who, and what breaks?** | **Imran**, property manager of 3 buildings (120 flats). He books 6–8 tankers a day by phone, can't tell which tanker goes where or if it will come, and gets 50+ "where is the water?" WhatsApps when one is late. |
| 02 HMW | **The one job** | Get every building its water **without a phone call**, and show proof it's coming. |
| 03 MAP | **The screens, experience** | Sign up → My buildings → Book tankers (auto-book) → Choose supplier → Booking confirmed → Dashboard → Monthly report. Help/complaints from any screen. |
| 04 Can We | **The four moments** | **Loading:** skeleton cards, never blank. **Empty:** "No tankers on the way" + Book tankers. **Fails:** "Block A · 35 min late: hydrant queue" + notification sent. **Works:** "Arrived ✓ · 9:42 am". |
| 05 Concept Sketch | **Anything different** | No. Follows DESIGN.md. Only exception: the late/cancelled card uses warning/danger soft backgrounds to stand out. |
| 06 Can We | **What it will not do** | No auto-rebooking (notify only), no real payments (cash on delivery shown), no real Google login, no supplier/driver app, no real PDF. |
| 07 Decide it now | **What a stranger must be able to do** | Book tankers for 2 buildings and find out which one is late, start to finish, with no help. |
| 08 Decide it now | **What it says** | Plain English, numbers first; SMS + resident link add an Urdu line. Buttons say **Book tankers**, **Confirm order**, **Share status link**. Never "Submit". |

---

## Screen 1: Sign up (fake Google)
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | Imran is busy; long forms lose him before he sees value. |
| 02 | One job | Get him in with one tap. |
| 03 | Experience | **Continue with Google** → mock account picker ("Imran Qureshi · imran.q@gmail.com") → first time: add buildings (3 pre-filled) → My buildings. Secondary: phone + OTP. |
| 04 | Four moments | Loading: button spinner "Signing in…". Empty: n/a. Fails: "Couldn't sign in. Try again." Works: lands on My buildings. |
| 05 | Different | No. |
| 06 | Won't do | No real Google OAuth, no password. |
| 07 | Stranger can | Sign in with one tap. |
| 08 | Says | "Water for all your buildings, on time." · "Continue with Google" |

## Screen 2: My buildings (Home)
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | He can't see all buildings' water status in one place. |
| 02 | One job | Show each building's status today. |
| 03 | Experience | Greeting → 3 BuildingCards with status chips → **Book tankers** button. Active "Auto-book on · 7:00 am daily" banner. Tap a card → Dashboard filtered to that building. |
| 04 | Four moments | Loading: 3 skeleton cards. Empty: "Add your first building". Fails: "Couldn't load buildings. Retry". Works: "Block A · On the way · 12 min". |
| 05 | Different | No. |
| 06 | Won't do | No resident management. |
| 07 | Stranger can | Tell which building is waiting for water. |
| 08 | Says | "Good morning, Imran" · chips: On the way / Delivered 9:40 am / Not booked today |

## Screen 3: Book tankers (+ auto-book)
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | Booking per building by phone is slow and repeated every day. |
| 02 | One job | Book tankers for several buildings at once, once or daily. |
| 03 | Experience | Tick buildings → per building Stepper (− 1 +) + Half/Full → Now/Schedule → **One-time / Auto-book daily** (time 7:00 am, price limit Rs 4,000) → total → **Choose supplier**. |
| 04 | Four moments | Loading: n/a. Empty: no building ticked → button disabled + "Pick at least one building". Fails: price limit too low → "No supplier under Rs 4,000 today". Works: "2 tankers · Rs 7,000". |
| 05 | Different | No. |
| 06 | Won't do | No custom gallon sizes (Half 3,000 / Full 6,000 only). |
| 07 | Stranger can | Set auto-book for 2 buildings. |
| 08 | Says | "Book tankers" · "Auto-book daily" · "Never pay more than Rs 4,000 per tanker" |

## Screen 4: Choose supplier
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | He doesn't know the real price or who is reliable. |
| 02 | One job | Pick a supplier with a fixed price and ETA. |
| 03 | Experience | Small map (static image) → SupplierCards sorted by ETA → tap to select → **Confirm order**. |
| 04 | Four moments | Loading: skeleton cards "Finding tankers near Block A…". Empty: "No tankers nearby right now" + "Notify me when one is free". Fails: "Couldn't load suppliers. Retry". Works: card selected, Confirm enabled. |
| 05 | Different | No. |
| 06 | Won't do | No price bargaining, no live map. |
| 07 | Stranger can | Choose the cheapest on-time supplier. |
| 08 | Says | "Rs 3,500 · Full 6,000 gal · 40 min · ★ 4.6 · Filled at hydrant" |

## Screen 5: Booking confirmed
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | Today a booking is just a phone promise; residents keep asking. |
| 02 | One job | Prove the booking is real and give residents a link. |
| 03 | Experience | Success banner → one row per building: booking ID, arrival window, **Share status link** (WhatsApp) → "We'll SMS you 30 min before each arrival" → **Open dashboard**. |
| 04 | Four moments | Loading: "Confirming with supplier…" (button spinner). Empty: n/a. Fails: "Supplier didn't confirm. Choose another" + back to Choose supplier. Works: "Booking confirmed · TK-4821". |
| 05 | Different | No. |
| 06 | Won't do | No receipt download here (it's in Reports). |
| 07 | Stranger can | Share Block A's status link. |
| 08 | Says | "Booking confirmed" · "Share status link" · toast "Link copied" |

## Screen 6: Dashboard (the failing-moment screen)
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | Between booked and arrived he is blind and gets blamed. |
| 02 | One job | Show every tanker's live status; flag the late one. |
| 03 | Experience | TankerCards (late/cancelled pinned on top) → StatusSteps + ETA + driver call + "Auto" tag → **Share update** / **Report a problem**. Notification arrives when one is late. |
| 04 | Four moments | Loading: skeleton cards. Empty: "No tankers on the way" + Book tankers. **Fails (key):** amber card "Block A · 35 min late: hydrant queue · new ETA 2:50 pm · Notification sent to you" + Share update; red card "Block C · Cancelled by supplier" + **Book another** (manual). Offline: "No internet. Showing last update 2:14 pm." Works: "Arrived ✓ 9:42 am". |
| 05 | Different | Yes: late/cancelled cards use soft warning/danger backgrounds. |
| 06 | Won't do | **Never rebooks automatically**; no live GPS (simulated ETA). |
| 07 | Stranger can | Find which building's tanker is late and tell its residents. |
| 08 | Says | Status words: Confirmed · Filled at hydrant · On the way · Arrived · Late · Cancelled |

## Screen 7: Monthly report
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | He can't prove to the union what was delivered and paid. |
| 02 | One job | One page of proof for the month. |
| 03 | Experience | Month header → tiles (spend, tankers, gallons, on-time %) → budget bar → per-building table → suppliers → complaints & refunds → receipts → **Download PDF** / **Share with union** (fake toast). |
| 04 | Four moments | Loading: skeleton tiles. Empty: "No deliveries yet this month". Fails: "Couldn't load report. Retry". Over budget: red bar "Rs 12,000 over budget". Works: "Rs 2,94,000 of Rs 3,00,000". |
| 05 | Different | No. |
| 06 | Won't do | No real PDF, no custom date ranges. |
| 07 | Stranger can | Find how much Block B cost this month. |
| 08 | Says | "November 2026 · 3 buildings" · "Share with union" |

## Screen 8: Help & complaints (if time)
| # | Question | Answer |
|---|---|---|
| 01 | Who, what breaks | Short fills and overcharging have no record. |
| 02 | One job | Log a problem against a booking in 3 taps. |
| 03 | Experience | Report a problem (pre-filled booking) → pick issue → optional photo/note → ticket. Help screen: My complaints, Call helpline, WhatsApp support, Emergency booking. |
| 04 | Four moments | Loading: "Sending…". Empty: "No complaints. Good." Fails offline: "Saved, will send when you're back online". Works: "Ticket CMP-1042 · reply within 2 hours". |
| 05 | Different | No. |
| 06 | Won't do | No live chat inside the app. |
| 07 | Stranger can | Report a short fill for Block B. |
| 08 | Says | "Report a problem" · "Short fill" · "Charged more than agreed" |

---

## Success criteria (how we'll know)
- In testing, a stranger books 2 buildings and identifies the late tanker in **under 60 seconds** without help.
- 4 of 5 testers can say what "Filled at hydrant" means.
- Nobody looks for a "call supplier" button to check status.


## things to note
- Language must be simple and easy to understand
- No Jargons
