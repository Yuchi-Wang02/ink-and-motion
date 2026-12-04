# Holding the paper tab halfway

A fresh build used the revised Ink & Motion skill to turn the selected bike-dispatch drawing into a two-hour comparison. The brief explicitly asked readers to know the destination before pulling and to identify the hour for every visible number while holding the tab. This is one demonstration under those instructions. Estimating the effect of the skill revision would require a matched baseline on the same brief. [Read the brief](transfer-brief.txt) · [Play the theatre](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/transfer-theatre.html) · [HTML source](transfer-theatre.html)

## What was visible at 50% travel

Before the first press, both ends of the track showed their hours. The instruction under the drawing said to pull right for 4–5 pm. Once that hour was selected, the instruction, arrow and accessible name pointed back to 3–4 pm.

| Gesture held halfway | Hour above both station rows | 14th Street | 12th Street |
| --- | --- | ---: | ---: |
| Forward from 3–4 pm | 3–4 pm | +17 | +1 |
| Back from 4–5 pm | 4–5 pm | +26 | −12 |

We held each direction at 50% with native browser input in headless Chrome. At 1280 × 900 the hour and rows stayed beside the drawing. At an emulated 390 × 844 they stayed together below it. All station names, signs and figures remained in view. The handle moved between the labeled hours while the panel held its original complete record until release. [Desktop, halfway forward](transfer-mid-desktop.webp) · [Phone, halfway back](transfer-mid-phone.webp)

## Interaction and artwork checks

- **Release and reversal.** A forward or backward pull past halfway selected the proper complete record. Moving 85 px right, returning to 2 px from the start and releasing kept 3–4 pm on both mouse and touch. The next tap selected 4–5 pm. A tap on the first-hour button restored 3–4 pm. A cancelled touch preserved the first hour.
- **Keyboard and reduced motion.** Tab visibly focused the paper. Right and Left selected their respective hours, and Enter and Space toggled them. With reduced motion enabled, the handle still tracked the pointer. Its settling transition measured zero seconds. Release and the following tap changed the full record in each direction.
- **Artwork.** The HTML embeds the supplied 1280 × 714 image byte for byte. It rendered at approximately 769 × 429 on desktop and 349 × 195 on the phone, preserving its proportions. The rider, trees, docks and illustrated paper tab stayed visible. Only the added rust-colored handle at the bottom moved. The drawn paper tab at the right remained still, so the gesture changed the data while the stage itself stayed static.

To replay the check, hold the rust-colored handle halfway between the printed times. Read the panel before releasing. Complete the pull, then hold halfway on the return trip and read the panel again.
