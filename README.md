# Ink & Motion

An art-direction skill for Claude, Codex and other visual agents. Use it when a drawing contains everything in the brief and you still cannot say what the picture is trying to show.

**[Open the composition study](https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition)** · [Install the skill](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [中文](README.zh-CN.md)

<a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/composition-spread-mobile.jpg">
  <img alt="Two drawings of the same ride. A cyclist follows a Washington waterfront path in the first. In the second, the shore lifts off the water as a paper road carrying a tiny rider." src="docs/media/composition-spread.jpg">
</picture>
</a>

In the first picture the cyclist follows a path beside the water. In the second, the shoreline lifts off the lake and **becomes the road**. The tiny rider on the raised edge tells you how to read that impossible shape.

## How we got there

Our first prompt specified the blossoms, the Washington landmark, a shared bicycle, the paper and the engraving. The result could illustrate a spring travel guide. Cover the parked bicycle and the landscape still feels complete. In a later draft we put the viewer just behind a rider with a backpack. Then we pulled the camera back until the entire bicycle was easy to see. Those choices changed the sense of speed and distance. Both frames still told the story of a scenic ride. [See the three actual early pictures](https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition)

Two reference frames from makemepulse’s *Nomadic Tribe* gave us a different starting point. A solitary shape could hold a broad field of color. A very small figure could give a much larger form its scale. We put those observations to work in one sentence about the lifted shore and its rider. A sliver of daylight beneath the pink edge makes the lift legible. Only once that scene worked did we adjust individual details. [Original references](ink-and-motion/references/source-frames.md) · [Prompts in their actual order](ink-and-motion/references/prompt-history.md)

**Try it on your own draft**

> Use Ink & Motion. Here is my brief and the image it produced. What story does it currently tell? Point to the visible evidence. Give me two different compositions for the story I want. For each, what would the reader discover, and what single removal would make that discovery disappear? Write the next image prompt for the stronger choice.

## When the idea changes the picture

| In the work | The decision you can inspect |
| --- | --- |
| [Borrowing and returning](https://yuchi-wang02.github.io/ink-and-motion/plates.html#dock-gap) | Two wheels face their docks. A narrow strip of paper between one wheel and its dock makes the action readable. View both figures at rest. |
| [An hour at the same stations](https://yuchi-wang02.github.io/ink-and-motion/plates.html#measures) | Pull the hour forward. The street remains recognizable while one station changes sign. Hold halfway and check which hour owns each number. |
| [A missing bicycle](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence) | A row of empty docks becomes a bicycle-shaped opening in dark ink. The missing object gives the page its outline. |
| [The evening wire](https://yuchi-wang02.github.io/ink-and-motion/plates.html#wire) | Follow a strip of evening light to the basket. Compare the first drawing, the junction marked on the guide and the line Gemini drew through the mesh. |

For another subject or art form, attach your own references and ask what makes their scenes work. The skill can carry a chosen direction into stills, motion and working controls, or start a separate style study. [Choose among the plates](ink-and-motion/references/choose-a-plate.md) · [Learn a new style](ink-and-motion/references/learn-a-style.md) · [Art-direction workflow](ink-and-motion/references/from-ingredients-to-a-scene.md)

## What we actually tested

A fresh session used the revised composition workflow on an after-hours library return. It proposed two points of view: a book hanging between a fingertip and a chute, and the wet footprints of someone who already left. [See the brief, first Gemini image and observed defect](docs/field-test/composition-transfer.md)

We ran the old and revised skills on a night-ferry brief, sent their prompts to fresh Gemini chats and kept both first images. We also ran Anthropic frontend-design, Emil Kowalski’s gestures and Impeccable on working pages or screenshots. A halfway drag exposed an outgoing **+5** beside an incoming hour. That observation became a browser check in the skill. The reports preserve the outputs, failures and follow-up on the original bicycle artwork. [Matched field test](docs/field-test/README.md) · [Three external skill runs](docs/field-test/external/README.md) · [Seven-repository research notes](docs/design-skill-benchmarks.md)

## Install

**Claude.** Upload the [skill ZIP](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) through the Skills settings in a Claude environment that supports custom skills. [Claude's guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

**Claude Code or Codex.** Clone the repository and copy its inner skill directory into your personal skills directory. Run the commands for the client you use. The destination should be new.

```sh
git clone --depth 1 https://github.com/Yuchi-Wang02/ink-and-motion.git
# Claude Code
mkdir -p ~/.claude/skills && cp -R ink-and-motion/ink-and-motion ~/.claude/skills/
# Codex
mkdir -p ~/.codex/skills && cp -R ink-and-motion/ink-and-motion ~/.codex/skills/
```

Start a new session and ask to use `ink-and-motion`. For any other Agent Skills-compatible client, point it at the directory containing [SKILL.md](ink-and-motion/SKILL.md). The installed skill uses Markdown and local images. Optional Python helpers restore the two publisher-hosted references and compare registered revisions. The comparison helper uses Pillow; ordinary prompting has no runtime dependency. [Agent Skills specification](https://agentskills.io/specification)

## Sources and license

The built-in ink-and-paper study began with *Nomadic Tribe* by makemepulse. Original skill text, project-authored prompts and scripts use MIT. The case illustrations, visual proofs and publisher reference frames carry their own credits and terms. [Original making-of](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html) · [MIT license](LICENSE) · [Visual credits](ink-and-motion/ASSET-CREDITS.md)
