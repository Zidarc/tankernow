# Team A board synthesis: Water Tanker Booking

Source: FigJam "Design Thinking in the Age of AI", Team A section. Read on 2026-11-28.
Votes = avatar stamps on a sticky (thumbs-up/star stickers are not counted as votes).

## Topic (from THEME.md)
A household in an area with no reliable pipe supply hits an empty tank. They can't tell what a tanker will cost or when it will arrive, so they call three suppliers and wait the whole day.

## Board status
- Expert Talk Notes: empty
- HMW: filled (5 people: Umair, Ali, Syed, Neelam, Anam, Atka)
- Affinity Mapping: done + voted (9 themes)
- Can We: done + voted
- Problem Statement: being typed live (draft: "Customer who want to order tankers and supplier who want to deliver without a hassle, wh[en] the supplier and them both are uncertain about final dealings")
- Phase 2 (Proto Persona): empty template

## Top-voted HMWs (Affinity Mapping)
| Votes | HMW | Theme |
|---|---|---|
| **5** | How might we get details of the tanker and supplier that is coming towards the house and is active? | Contact |
| **5** | How might we implement a status page on an online portal to know the status of water supply and when their turn will come? | Accessibility |
| 4 | How might we make sure the customer knows when their tanker booking is confirmed? | Customer Uncertainty |
| 4 | How might we ensure that the tanker assigned will make the trip? | Customer Uncertainty |
| 4 | How might we let the supplier know it's their turn to fill their tanker? | Suppliers Uncertainty |
| 3 | How might we let people know the current prices? | Cost |
| 3 | How might we allow the most optimum supplier and customer to form a connection? | Optimization |
| 3 | How might the supplier coordinate with the hydrant so the tanker gets filled? | Optimization |

Theme with the most votes overall: **Customer Uncertainty** (status, confirmation, arrival).

## Top-voted Can We's (assumptions → features)
| Votes | Can We | Theme | Use as |
|---|---|---|---|
| **7** | Remind them through SMS/email a day before the tanker arrives | Uncertainty | Must-have |
| 5 | Add a status for each operation (booked → filled → on the way → delivered) | Uncertainty | Must-have |
| 5 | Add a confirmation badge once the tanker receives water at the hydrant | Contact | Must-have |
| 5 | Make a portal or device available to the supplier | Accessibility | Supplier side (out of scope for demo) |
| 4 | Show live location of the tanker so customers know when it will arrive | Accessibility | Must-have |
| 4 | Add a profile, location, rate so customers choose by preference | Optimization | Nice-to-have |
| 4 | Provide active details of each other (customer ↔ supplier) | Optimization | Must-have (driver name, number, tanker plate) |
| 3 | Show actual expected cost in the portal when the tanker is ordered | Cost | Must-have (price shown upfront) |
| 3 | Give a token number so they can track the tanker | Uncertainty | Nice-to-have |
| 3 | Limit how much a user can cancel before penalty / low rating | Cancellation | Non-goal |
| 3 | Notification on the supplier's phone when it's their turn | Suppliers Uncertainty | Non-goal |

## Selected to move forward
1. **Opportunity (top-voted HMW):** How might we let a household see who is bringing their tanker, its status, and when it will arrive, so they stop calling suppliers?
2. **Must-haves:** booking confirmation the moment it's placed, step-by-step status (confirmed → filling at hydrant → on the way → arrived), live ETA/location, driver + tanker details, price shown before booking, reminder SMS.
3. **Non-goals:** supplier-side app, hydrant queue management, cancellation penalties.
4. **Error state (must not break):** supplier doesn't confirm / tanker gets delayed. Customer still sees a clear status and what to do next.

## Six-line brief (organiser format)
| | |
|---|---|
| Who it is for | A household in an area with no reliable pipe water |
| What breaks, and when | Their tank runs empty, they book a tanker, and can't tell if it's confirmed, what it'll cost or when it'll arrive, so they call suppliers again and again |
| The opportunity | How might we let them see their tanker's status and arrival so they stop calling? (top-voted HMW, 5 votes) |
| What has to be true | We can confirm the booking and show status + ETA the moment it's placed (Can We: SMS reminder 7, status per step 5, hydrant badge 5) |
| What we will not do | Build the supplier/hydrant side or cancellation penalties |
| What must not break | A delayed or unconfirmed tanker: status must say so, with a next step |

## Problem statement

### Booked, But Is It Coming?

When the tank runs dry, a family in a Karachi neighbourhood with no reliable pipe water books a tanker by phone. Then nothing: no confirmation, no fixed price, no arrival time. Their tanker might still be queued at the hydrant, or sent to someone who paid more. So they call the supplier again, then two others, and someone stays home all day, waiting, with no water to cook, clean or bathe.

**One line (formula):** A family with no pipe water, **once they've booked a tanker**, cannot **tell if it's really coming, at what price, or when**, so they **call three suppliers and lose the whole day waiting at home**.
