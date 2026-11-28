# Persona Test: TankerNow vs Imran Qureshi

Method: walked through the live prototype (390px) as Imran, checking every pain point, goal and need from `sprint/00b-personas.md` against what the app actually shows.
Quote to beat: *"If one building runs dry, I get 50 WhatsApps and a call from the union president. I need to know before they do."*

## Pain points
| Pain point | Where the app answers it | Result |
|---|---|---|
| Orders 6–8 tankers a day by phone | **Auto-book daily** at 7:00 am for all buildings (Book tankers) | ✅ Pass |
| Can't tell which tanker goes to which building | Every tanker card shows building letter + colour (A blue, B mint, C pink), plate and driver | ✅ Pass |
| Residents and union blame him for every delay | Late card + **Share update**; auto-share to WhatsApp groups is visible and **On** | ✅ Pass (fixed) |
| Tankers arrive short of 6,000 gal, can't check | "Filled at hydrant" step, arrived card shows **"6,000 gal delivered · full load confirmed"**, **Report a problem → Short fill** | ✅ Pass (fixed) |
| Spend hard to justify without receipts | Monthly report: receipts list, per-building spend, Share with union | ✅ Pass |

## Goals
| Goal | Evidence | Result |
|---|---|---|
| Never let a building's tank go empty | Tank level per building + **"Block A tank is low: 22%, about 3 hours left"** warning on Home | ✅ Pass (fixed) |
| Track every tanker without calling | Dashboard: live route, status steps, ETA, late/cancel notifications | ✅ Pass |
| Keep residents informed without answering each one | Share status link → preview of what residents see (English + Urdu) | ✅ Pass (fixed) |
| Stay within monthly budget | Max price per tanker (blocks if too low), budget bar 98% | ✅ Pass |
| Prove to the union what was ordered, delivered, paid | Report: tankers, **gallons per building**, spend, complaints, receipts | ✅ Pass (fixed) |

## Needs / wants
| Need | Result |
|---|---|
| One dashboard, all buildings | ✅ Dashboard + filter per building |
| Book several tankers at once, per building | ✅ Book tankers (tick buildings, − n +, Half/Full) |
| Status link for each building's WhatsApp group | ✅ Share status link per building |
| Delay/cancel alert so he can act fast | ✅ Notification + amber/red cards; **Book another** (manual, never auto) |
| Monthly report: trips, gallons, cost per building | ✅ All three now in the per-building table |

## Fixed during this test
1. **Low-tank early warning** on Home (his quote: "know before they do").
2. **Auto-share to WhatsApp** shown as a visible "On" setting, not just a sentence.
3. **Full-load proof** on arrived tankers.
4. **Gallons column** added to the per-building report.
5. **Resident view preview** (English + Urdu) when sharing a status link.

## Still open (not blocking the demo)
- Language: app UI is English only. Imran reads both; Urdu appears only in the resident message.
- "Full load confirmed by meter photo" is a promise the real service would need to back.
- Real usability test with a stranger still to run at 16:05 (success target: book 2 buildings + find the late tanker in under 60 s).
