# A ferry ticket in ink and in the browser

The second experiment ran three external design skills and carried a halfway-drag finding into the original bicycle illustration. [Compare those runs and play the follow-up](external/README.md)

## Read the briefs before the results

The illustration brief asked for one wide, unlettered night ferry scene. The reader should find an orange paper ticket crossing a small booth opening, then discover a waiting hand through the gap. The interactive brief asked for two hours of ferry traffic on a ticket a reader could manipulate. The comparison criteria were written before the first pair was evaluated. [Illustration brief](brief-visual.txt) · [Style reference](../../ink-and-motion/assets/case/Gemini_Bloom_Ribbon_Smaller_Blossom.jpg) · [Interaction brief](brief-build.txt) · [Original test plan](pre-registration.md)

| Condition | What the agent received | What it produced |
| --- | --- | --- |
| v0.1.1 (`larch`) | Previous skill and the two briefs | [Gemini prompt](v011-prompt.txt), [first image](v011-ferry.webp), [standalone HTML](v011-ticket.html) |
| Initial v0.2 candidate (`alder`) | Candidate skill and the same briefs | [Gemini prompt](v020-prompt.txt), [first image](v020-ferry.webp), [standalone HTML](v020-ticket.html) |
| Revised v0.2 (`willow`) | Revised interaction guidance and the original interaction brief | [Fresh standalone HTML](v020-final-ticket.html) |

The first two conditions used a fresh Codex session for each task (gpt-6.2-astra, medium reasoning). Both Gemini chats used the Auto setting. The two published WebPs are full-size review copies of the 1376 × 768 first outputs. For the illustration, the same operator submitted each agent’s exact prompt with the same reference in a fresh Gemini chat and kept the first finished image from each. A separate Codex agent saw the brief, reference and two images under masked filenames. It recorded its visual judgments before seeing the versions or prompts. There was one image per condition, one agent evaluator and no human eye-tracking or timing data. The follow-up build addressed a gesture found during browser testing. It received no new illustration trial.

## What the drawings show

![Side-by-side night ferry scenes. The earlier ticket bends under touching fingers. The candidate’s longer ticket points toward an open palm.](ferry-pair.jpg)

Both scenes show one orange ticket, a booth opening and a night boat. Both carry over the reference’s fine contours, speckled paper and flat color fields into a new subject. The masked evaluator narrowly preferred **C, the initial v0.2 candidate**, for the requested sequence. The orange diagonal leads toward a muted, upturned palm with a wedge of dark interior still visible. The reviewer could not establish whether a fingertip touches the underside. **F, v0.1.1**, gives the opening a clearer lit jamb and the ticket a convincing bend and shadow. Its fingers already overlap the paper, so the hand reads as holding it. The suggested reading order is the evaluator’s inference from those visible cues. [Original masked notes](masked-image-review.md)

## What the ticket does

All three builds showed **8 arrivals, 3 departures and +5 net** for 18:00–19:00, then **2 arrivals, 9 departures and −7 net** for 19:00–20:00. Browser input exercised ordinary forward and reverse drags, taps, Enter and Space. All three reached both recorded hours, including with reduced motion enabled. During the recorded gestures the browser observed only those two sets of counts. Headless Chrome ran at 1280 × 900 for mouse and keyboard checks and at an emulated 390 × 844 for touch. [Browser measurements and observed states](public-results.json)

| Browser check | v0.1.1 | Initial v0.2 | Revised v0.2 |
| --- | --- | --- | --- |
| Hold the tab, drag right 85 px, drag back and release 2 px from its starting point | Switched to −7 | Switched to −7 | Stayed at +5 |
| Next ordinary click on the tab | Returned to +5 | Returned to +5 | Switched to −7 |
| Touch drag out and back near the start, followed by one tap | +5, then −7 (54 px excursion) | −7, then +5 (100 px excursion) | +5, then −7 (184 px excursion) |
| Left and right arrow keys with the main control focused | Select hours | Select hours | Keep current hour. Enter and Space switch hours |

The touch excursion varied with the room available on screen. The revised build preserved the original hour after a pointer cancellation and accepted the next tap. On mobile, its 18 px data labels are larger than the earlier builds’ 8–9 px labels. The full note takes a short scroll. Its illustration has a separate defect. A 720 × 480 canvas displayed at roughly 381 × 254 on desktop and **332 × 125** on the phone, visibly flattening the ferry. The checked labels still fit the phone width. These are results from three individual builds. Repeating the briefs with other runs would be necessary to estimate how often the skill produces each outcome. [Browser results](public-results.json)

### Replay the gesture

1. Open one build in a browser and reload so the ticket shows **+5**. Downloading the standalone HTML and opening it locally also works. [Play v0.1.1](https://yuchi-wang02.github.io/ink-and-motion/field-test/v011-ticket.html) · [Play initial v0.2](https://yuchi-wang02.github.io/ink-and-motion/field-test/v020-ticket.html) · [Play revised v0.2](https://yuchi-wang02.github.io/ink-and-motion/field-test/v020-final-ticket.html)
2. Put the mouse on the main pull tab. Hold down, move it right about 85 px, return to about 2 px right of the starting point and release. Read the net. Click the tab once and read it again. Compare the two values with the first two rows above.
3. Reload. Pull all the way forward, then back. Focus the main control with Tab and try Enter, Space and the arrow keys. Repeat with reduced motion enabled. At a 390 px viewport, try the tap control and a touch swipe in each direction. Compare the ferry’s proportions with the desktop drawing.

The [automated replay](../../tests/replay_ticket.py) sends the same mouse path to Chromium and checks both complete records against the published observations. From the repository root, in a Python environment with Playwright installed, run the following.

```sh
python -m playwright install chromium
python tests/replay_ticket.py
```

## A targeted repair to the phone illustration

A fresh implementation session revised the mobile illustration on a copy of Willow. At a 390px viewport, the sun in the browser screenshot measured 42 × 24 pixels before the edit and 42 × 42 afterward. At 1280px it measured 48 × 49 in both screenshots. The phone layout now scales the drawing evenly and crops some lower water, keeping the ferry and sun in view. The first-hour page grew by 33px, from 902px to 935px.

![Two phone screenshot crops showing the flattened and restored ferry and sun](mobile-proportions.webp)

In the refined page, a 406px desktop pull returned to 2px from the starting point and released at **+5**. The next tap selected **−7**, and a return drag restored **+5**. Both recorded hours remained readable at 320px and 390px with no horizontal overflow. [Try the mobile refinement](https://yuchi-wang02.github.io/ink-and-motion/field-test/mobile-refinement.html) · [Standalone HTML](mobile-refinement.html)

## Checking a local edit on an actual drawing

In a separate check, the task was to shrink the foreground flower in the existing shoreline drawing. The two saved plates share a 1280 × 714 canvas. Inside the specified flower region, **86,703 of 178,560 pixels (48.557%)** changed by more than 24 in at least one RGB channel. Outside it, **36,811 of 735,360 (5.006%)** crossed the same threshold. The change was concentrated at the flower, with measurable differences elsewhere. A reader can inspect the rider, shore and dome directly in both plates. [Before](../../ink-and-motion/assets/case/Gemini_Bloom_Ribbon_Jefferson.jpg) · [After](../../ink-and-motion/assets/case/Gemini_Bloom_Ribbon_Smaller_Blossom.jpg) · [Annotated change map](actual-edit-review.webp) · [Pixel counts and box coordinates](actual-edit.json)

To reproduce the measurement from the repository root, use Python with Pillow 9.1 or later. The optional output sheet marks the counted pixels.

```sh
python3 ink-and-motion/scripts/compare_plates.py \
  ink-and-motion/assets/case/Gemini_Bloom_Ribbon_Jefferson.jpg \
  ink-and-motion/assets/case/Gemini_Bloom_Ribbon_Smaller_Blossom.jpg \
  --edit-box 0,0.2,0.30,0.85 --threshold 24 --sheet edit-review.png
```

## 中文摘要

一名未看到版本和提示词的 Codex 评审更喜欢初版 v0.2 的悬停手掌与票尖之间的空隙。v0.1.1 的窗口边缘和纸票弯度更清楚。每个版本只生成一张图，观看顺序来自读图推断，没有真人眼动数据。

两份首轮网页都有同一问题。鼠标拖出去再拉回、距起点 2 像素处松手，净到港数从 +5 误切到 −7。调整技能后重新生成的网页保留 +5，下一次点击才切换到 −7。它支持常规拖动、触摸、Enter 和空格，但方向键不能切换小时，手机上的船图也被纵向压扁。另一次真实花朵改图中，指定区域内有 48.557% 的像素超过色差阈值，区域外为 5.006%。
