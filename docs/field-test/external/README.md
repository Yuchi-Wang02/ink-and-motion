# What happened when three other skills handled our work

Two outside skills built the same ferry ticket from the original brief. A third critiqued the same two screenshots as Ink & Motion. We reused the findings on a different artwork, the paper street theatre. This page links the agents’ first deliveries, the checks and the follow-up.

| Skill actually run | Visible strength | Revealing test | Open the evidence |
| --- | --- | --- | --- |
| Anthropic frontend-design | A perforated stub carries the instruction to turn the ticket. It stays attached as the ferry and numbers stack on a phone. | Desktop click, phone tap, Enter and Space turn it. A phone swipe cancels, and the desktop out-and-back path registers a click. The page explicitly invites turning. | [Method, pin and measurements](anthropic.md) · [Turn the ticket](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/anthropic-ticket.html) |
| Emil Kowalski’s gestures | Two sheets follow the hand, with separate, labelled controls for a single tap. Returning to the starting point keeps the original hour. | Hold exactly halfway. The outgoing +5 can sit beside the incoming hour and its 2 arrivals and 9 departures. The source values stay correct while the picture offers an incorrect grouping. | [Method, pin and measurements](emil.md) · [Slide the strip](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/emil-ticket.html) |
| Impeccable critique | The reviewer located the unlabelled far stop of the rail and the hour choices printed elsewhere. Ink & Motion identified the same problem in its independent review. | Only the first hour was visible in the supplied screenshots. Runtime checks were needed to establish what a user sees after a pull. The Impeccable workflow needed a fallback; both resulting critiques are available. | [Method, pin, critique and retry](impeccable.md) · [Ink & Motion’s response](ink-and-motion-critique.md) · [Screenshots supplied to both](critique-views.jpg) |

![Half-pulled strip. The +5 on the left remains on screen while the arriving slip already shows 19:00–20:00 and its counts.](emil-mid-drag.webp)

The two implementation runs used fresh Codex sessions with gpt-6.2-astra, medium reasoning, one pinned skill each and the same [plain-English brief](../brief-build.txt). The critique pair used the same [review request](critique-brief.txt) and screenshots. The comparison concerns particular artifacts and mechanisms. The upstream projects serve different purposes, and a single run per implementation cannot estimate their relative success rates.

## Put the finding back into a different drawing

We changed the skill’s production instructions to ask three concrete questions. Where does the gesture say it will take the reader? Which element accepts a tap? With the pointer held halfway, which hour would a reader assign to each visible number? The last question needs the rendered frame. Reading two correct database records cannot answer it. [Revised production guide](../../../ink-and-motion/references/motion-to-production.md)

A fresh session received the revised skill, the actual paper street illustration and a new brief with the two original station records. On desktop and a phone viewport, a forward pull held halfway kept 3–4 pm, 14th +17 and 12th +1 together. During the return pull, 4–5 pm, +26 and −12 stayed together. The original drawing retained its proportions. One limitation remains visible: the implementation moves a second control beneath the artwork, while the illustrated paper ear stays on the page. [Play the transfer](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/transfer-theatre.html) · [Halfway screenshots and acceptance results](transfer.md)

## 中文小结

Anthropic 把翻票提示印在齿孔旁，手机重新排版后仍看得懂。Emil 把拖动的纸和单击的按钮分开，使“拖回来反悔”很自然；停在两张票的中间却会读错数字属于哪一小时。Impeccable 和我们都发现船票导轨的远端没有写目的时段。更新后的 skill 把这些发现写成可操作的检查。我们又用原项目的纸剧场验证：手指按在半程时，两个站及其时段是否仍能完整读出。[迁移实测](transfer.md)
