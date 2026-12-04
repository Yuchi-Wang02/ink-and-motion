# A turnable ferry ticket from Anthropic’s frontend-design

The perforated stub says “Turn ticket.” The ferry, the signed count and the control share one green sheet. On a phone the ferry moves above the ledger and the stub stays attached to its right edge. [Play the first delivered page](anthropic-ticket.html) · [Open it on GitHub Pages](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/anthropic-ticket.html)

![The first desktop hour on a perforated green ferry ticket.](anthropic-desktop.webp)

## What went into this run

We fetched the complete official skill at Git commit `6e83444ffacecd38b93d1be8381967de84a427f6`. Its directory contains the skill instructions and an Apache 2.0 license. A fresh ephemeral Codex run, GPT-6.2-Astra with medium reasoning, received that directory and the [same ferry interaction brief](../brief-build.txt). The launch instructions named the local skill, limited work to the isolated directory and asked for one functional file. The command log records a successful `cat ./skill/SKILL.md`. The agent drafted the page and performed its own code checks. We preserved the first completed delivery byte for byte, SHA-256 `265f47da86799b48f3b2991f110184016f26df4b71cd15da4f46c69e11592b72`. This is a Codex-generated specimen from one run using Anthropic’s guidance. [Pinned skill](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/frontend-design/SKILL.md) · [Upstream license](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/frontend-design/LICENSE.txt)

## What happened in the browser

We opened the delivered HTML offline in Chromium 158 at 1280 × 900 and a touch-emulated 390 × 844. The first face correctly showed 18:00–19:00, 8 arrivals, 3 departures and +5. Turning it showed 19:00–20:00, 2 arrivals, 9 departures and −7. The text below the ticket explicitly tells the reader when the sign flipped.

| Input from the first hour | Observed result |
| --- | --- |
| Click the perforated stub twice, or tap it twice on the phone | −7, then +5. The full ticket is one native button. |
| Tab, then right arrow, left arrow, Enter, Space | Focus appeared as a 3 px blue outline around the ticket. The arrows kept +5. Enter selected −7 and Space restored +5. |
| Mouse down, move 85 px right, return to 2 px right of the origin and release | The browser dispatched a native click. The ticket changed to −7. The next click restored +5. An ordinary rightward and then leftward drag ending on the ticket also toggled once each. |
| Touch swipe 85 px right or left | Each swipe triggered pointer cancellation and stayed at +5. An out-and-back swipe also stayed at +5. The next tap selected −7. |
| Click with reduced motion enabled | Both hours remained accessible. The browser reported zero ticket animations on activation, compared with one in the default mode. |

The phone’s 15 px arrival and departure labels and 36 px total fit within the page. The ferry’s SVG scaled equally in both directions. One small defect emerged during the flip. The right corner briefly reached x = 397.5 on the 390 px screen. Chrome kept a 397 px document width after settling, even though all final visible elements fit. [Phone screenshot](anthropic-phone.webp) · [Measured states and geometry](anthropic-measurements.json)

## What we would borrow

**Print the action on the part that moves.** The perforation explains where to turn the ticket. The outward-facing instruction stays legible after the layout stacks on a phone. A reference-led piece can use the same test during review. Cover everything outside the object and check whether its action and readings are still discoverable.

**Decide whether the object turns or slides.** This output teaches a turn and delivers it by click, tap and keyboard. It gives a different answer to a horizontal swipe depending on the input device. For a paper tab that explicitly invites pulling, test the reversal independently of the ordinary click and give the fold a stable return point. One build documents this specific tradeoff.
