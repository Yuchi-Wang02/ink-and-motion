# Emil Kowalski’s Gestures skill on the ferry brief

The first build puts two printed tickets on a horizontal strip. Dragging the strip left uncovers the next hour. A separate arrow button provides the tap alternative. Both hours settle into the same positions for comparison. [Open the build](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/emil-ticket.html) · [Standalone HTML](emil-ticket.html)

## How the test ran

One fresh, ephemeral Codex session ran `gpt-6.2-astra` at medium reasoning effort. It received the original ferry brief verbatim and Emil Kowalski’s `gestures` as its only supplied skill. The skill file came from official commit `f2a50de0df80919bea4a498af1c7d2b38bce5ebf`, with its Git blob hash verified. The upstream skill carries the MIT license, copyright 2026 Emil Kowalski. We preserved the first completed HTML byte for byte. [Brief](../brief-build.txt) · [Pinned skill](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/gestures/SKILL.md) · [License](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/LICENSE)

We ran the page in Chromium at 1280 × 900 and in touch emulation at 390 × 844. We sent browser mouse, touch and keyboard events, sampled the selected record and strip displacement, and inspected both settled states and the midpoint of a drag. The phone and reduced-motion checks used browser emulation. Results describe this individual build. [Recorded observations and HTML checksum](emil-results.json)

| Test | Observed result |
| --- | --- |
| Normal mouse pull and touch swipe, both directions | 18:00–19:00 showed 8 arrivals, 3 departures and +5. Advancing showed 19:00–20:00 with 2, 9 and −7. Returning restored the first hour. |
| Move right 85 px, return to +2 px and release | Stayed at +5. The mirrored leftward test also stayed at +5. Both reversals worked with mouse and touch. |
| Next click after the reversal | A click on the ticket itself stayed at +5. Clicking the dedicated **Next hour** arrow selected −7. A cancelled touch also preserved +5 and the next arrow tap advanced. |
| Keyboard | The ticket group took visible Tab focus. Left/Right and Home/End selected the two hours. Enter on **Next hour** and Space on **Previous hour** activated those buttons. Enter and Space on the group kept the current hour. |
| Reduced motion | An 85 px left drag translated the strip exactly 85 px. Releasing after a 500 px pull moved it directly to its 882 px endpoint, with −7 selected. |

## What to borrow and what to test

**Give the sign a fixed place.** The orange, perforated stub makes the net easy to find after either ticket settles. The compact ferry silhouette retains its shape on the phone, and the arrow buttons measure 45 × 44 px. The phone’s data labels are only 9 px. The boat occupies a small part of a tall blank area where those labels could use more space. [Desktop view](emil-desktop.webp) · [Phone view](emil-mobile.webp)

**Pause a drag halfway and read the numbers together.** At 441 px of an 882 px drag, the outgoing stub shows **+5** immediately beside the incoming **19:00–20:00**, **2 arrivals** and **9 departures**. The old hour and the new net are outside the opening. The two source records are accurate, yet that visible grouping can suggest the wrong total. An hour printed on each stub would keep the visible net attached to its source during the slide. [Mid-drag screenshot](emil-mid-drag.webp)

**Test direct movement and settling separately.** The strip followed the pointer under reduced motion and settled immediately on release. Dedicated directional controls gave the next tap a clear target after a drag was reversed. A physical ticket can adopt either technique independently. [Input traces](emil-results.json)
