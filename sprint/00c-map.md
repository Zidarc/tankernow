# MAP: Water Tanker Booking journey

Follows the FigJam MAP steps 1–6. Each line fits one sticky.
Can We's and HMWs at each touchpoint come from the team's voted stickies.

## 1. Actors
- Saima: homemaker waiting at home (primary)
- Hamza: office worker booking from work
- Abdul Ghafoor: elderly, low-tech, son books for him
- Imran: property manager, 3 buildings, 120 flats

## 2. Primary goal per actor
- Saima: Get a full tank today without waiting all day at home.
- Hamza: Book from the office and make sure someone is home when it arrives.
- Abdul Ghafoor: Know exactly when to be at the gate and which tanker is his.
- Imran: Keep all 3 buildings' tanks full every day, within budget.

## 3. How they discover the product
- Saima: A neighbour shares the link in the mohalla WhatsApp group.
- Hamza: Searches "water tanker Karachi" on Google / Play Store.
- Abdul Ghafoor: His son abroad sets it up and books for him.
- Imran: Another building manager recommends it.

## 4. First interaction
- Saima: Opens the link, enters phone number, gets an OTP. No password.
- Hamza: Downloads the app, signs up with phone number, saves home address.
- Abdul Ghafoor: Receives an Urdu SMS: "Your tanker is booked by Ahmed."
- Imran: Signs up, adds 3 buildings with tank size and address.

## 5. Key steps (happy path, shared by all)
1. Tank is running low
2. Opens app, address already saved
3. Sees fixed price and estimated arrival before booking
4. Books in one tap
5. Gets instant "Booking confirmed" with booking ID
6. Status: Filling at hydrant (confirmed filled)
7. Status: On the way, with driver name, number, plate and live location
8. SMS reminder: "Tanker 10 minutes away"
9. Tanker arrives, customer confirms delivery
10. Pays the agreed price, gets a receipt

## Differences by actor
- Hamza: books at step 4 from the office, forwards the status link to his wife at step 7
- Abdul Ghafoor: never opens the app; gets Urdu SMS at steps 5, 7, 8
- Imran: books 3 tankers at once at step 4, posts the status link in each building's group, sees all on one dashboard, monthly report after step 10

## 6. Can We's / HMWs at touchpoints
| Step | Touchpoint | Can We / HMW (votes) |
|---|---|---|
| 3 | Price and ETA before booking | Can we show the actual expected cost when the tanker is ordered? (3) |
| 5 | Booking confirmed | HMW make sure the customer knows when their booking is confirmed? (4) |
| 6 | Filling at hydrant | Can we add a confirmation badge once the tanker receives water at the hydrant? (5) |
| 5–9 | Each status change | Can we add a status for each operation? (5) |
| 7 | On the way | Can we make live location available so customers know when it will arrive? (4) |
| 7 | Driver details | HMW get details of the tanker and supplier coming towards the house? (5) |
| 8 | Reminder | Can we remind them through SMS/email before the tanker arrives? (7) |
| 7 | Delay (error state) | HMW ensure the tanker assigned will make the trip? (4) |

## Failing moment to design for
Between step 5 (confirmed) and step 9 (arrived). This is where people call 3 suppliers today. The prototype must nail the status screen, including the "tanker delayed" state.
