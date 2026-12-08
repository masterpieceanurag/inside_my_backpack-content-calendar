# @fitsandrips Content Planogram
*Twinkle | Fits | Cafés | Getaways · version 1 · 7 Dec 2026*

The planogram is the fixed weekly grid. Every week, the planner fills each slot with a specific post,
using that week's breakout trends. The grid itself only changes when results show a slot isn't working
(review monthly).

## Weekly grid

| Slot | Day | Time (IST) | Format | Pillar | Series | Purpose |
|---|---|---|---|---|---|---|
| **R1** | Mon | 7:30 pm | Reel 8–15s | ☕ Café + outfit | **Fit Check @ <Café>** | Flagship. Local reach, café Collab post |
| **C1** | Tue | 1:00 pm | Carousel 6–8 slides | 👗 Styling | **1 Piece, 3 Ways** / outfit formula | Saves; shows off the stylist expertise |
| **R2** | Wed | 8:00 pm | Reel 7–15s | 🔥 **TREND SLOT** | This week's breakout format | Catches the weekly trend; any pillar |
| **R3** | Thu | 7:30 pm | Reel 8–15s | 👗 Styling / finds | **Bangalore Finds under ₹999** / fit-check transition | Shares and affiliate potential |
| **C2** | Fri | 6:00 pm | Carousel 6–8 slides | ☕ Cafés / 🏞️ Getaways (alternate) | **Café Map: <Area>** / **Weekend from BLR: <Place>** | Saves before the weekend |
| **R4** | Sat | 12:00 pm | Reel 10–20s | 🏞️ Getaways / ☕ New openings (alternate) | **What I Wore in <Place>** / **New in <Area>** | Aspirational reach; travel and hospitality brands |
| **S** | Daily | 9 am & 9 pm | Stories 3–6 frames | All | Polls, "which fit?", café Q&A, behind the scenes | Engagement, DMs, community |
| **Sun** | Sun | — | No feed post | — | Shoot day + weekly planning | Rest the feed; batch-shoot |

**Weekly total:** 4 reels + 2 carousels + daily stories.

## Pillar balance (per month)
| Pillar | Slots per month | Share of feed |
|---|---|---|
| ☕ Café + outfit | R1 ×4, C2 ×2, R4 ×2 | ~35% |
| 👗 Styling / finds | C1 ×4, R3 ×4 | ~35% |
| 🏞️ Getaways | C2 ×2, R4 ×2 | ~15% |
| 🔥 Trend (any pillar) | R2 ×4 | ~15% |
| 🎉 Festive / events | Swaps into R2 or R4 in festival weeks | as needed |

## Swap rules
- **Trend slot (R2)** always takes the strongest breakout of the last 7 days: 2+ outliers from different creators that fit her niche.
- **Festival or long-weekend week:** R4 becomes the festive look or a long-weekend getaway.
- **Café launch invite or paid collab:** it takes R1 (café) or R3 (fashion brand) and is marked paid.
- A slot that misses the median for **3 weeks running** gets a new series at the monthly review.

## Weekly production pipeline

| When | Step | Owner |
|---|---|---|
| Sun morning | Review last week + scan 7-day breakout trends + fill the grid | `fitsandrips-content-planner` |
| Sun | Hooks, scripts, on-screen text, captions, hashtags | `fitsandrips-scriptwriter` |
| Sun | Shot lists, beat maps, call sheets for up to 2 outings | `fitsandrips-shot-director` |
| Sun evening | **QC Gate 1** (pre-shoot): scripts + shots | `fitsandrips-qc-checker` |
| Sun / Wed evening | Shoot (batch 2–3 outfits per outing) | Twinkle + partner |
| Within 24 h of shoot | Edit drafts from the footage | `fitsandrips-reel-studio` |
| Before each post | **QC Gate 2** (pre-post): final file + caption pack | `fitsandrips-qc-checker` |
| Post time | Final approval, add trending sound, post | **You** (always a person) |
| Following Sun | Results feed the next week's plan | `fitsandrips-content-planner` + `fitsandrips-growth-analyst` (monthly deep dive) |

## Files each week
```
docs/fitsandrips/weekly/2026-W51/
├── plan.md / plan.csv      ← planner
├── scripts/R1-…md          ← scriptwriter
├── shots/R1-…md            ← shot director
├── shoot/<date>-call-sheet.md
docs/fitsandrips/qc/2026-W51-gate1-R1.md …  ← QC checker
docs/fitsandrips/drafts/…        ← reel studio
```
