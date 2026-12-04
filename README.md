# Ink & Motion

An art-direction skill for Claude, Codex and other Agent Skills clients. Show it a drawing you want to keep. Ask it to fix the reading order, test a local edit, or build a physical interaction that holds up under a real finger.

**[Enter the illustrated reading room](https://yuchi-wang02.github.io/ink-and-motion/plates.html)** · [Install the skill](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [Open the field test](docs/field-test/README.md) · [中文](README.zh-CN.md)

[![A paper-white bicycle is held inside a field of blue-black ink. A red figure waits by the tiny docks below.](docs/media/bicycle-in-ink.jpg)](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence)

A dock can be drawn as a row of empty posts or as a bicycle-shaped hole in the ink. Open the last spread and compare the two. In the earlier chapters, a basket wire meets the distant shore, a wheel registers across three impressions and two stations change across one hour. [Waterline](https://yuchi-wang02.github.io/ink-and-motion/plates.html#waterline) · [Marks](https://yuchi-wang02.github.io/ink-and-motion/plates.html#marks) · [Measures](https://yuchi-wang02.github.io/ink-and-motion/plates.html#measures) · [Absence](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence)

## Try a decision in the artwork

| Open the live study | What to do | Ask the skill |
| --- | --- | --- |
| [Edit a plate](https://yuchi-wang02.github.io/ink-and-motion/#flower) | Move the curtain across the flower; switch on the marked guide. Track what happens to the shoreline and rider. | “Which edge competes with my subject? Protect one relationship and change one thing.” |
| [Choreograph the ink](https://yuchi-wang02.github.io/ink-and-motion/#wheel) | Step through the three impressions. The axle should hold its position as the colored ink registers. | “Which pixels can move, what stays still, and where does this animation stop?” |
| [Ship the interaction](https://yuchi-wang02.github.io/ink-and-motion/#hour) | Pull the tab through an hour. The street stays put while one stop changes direction. Try it with a keyboard, too. | “Build both states. Test a tap, a full pull, and a pull released back at its starting point.” |

## What actually changed in v0.2

We gave the previous skill and the candidate the same night-ferry brief. Independent Codex sessions wrote the prompts; fresh Gemini chats received the same reference image. These are their first results, in order.

![Two first-pass night ferry illustrations produced from the same reference, with the orange ticket and the waiting hand.](docs/field-test/ferry-pair.jpg)

A masked reviewer found the separation between the ticket and waiting palm easier to read in the candidate. The earlier image gave the stronger booth opening and a more convincing bend in the paper. In a separate working-ticket task, real browser input found a drag reversal both initial builds mishandled. The report includes the actual prompts, first images, playable builds and follow-up run. [Inspect the evidence](docs/field-test/README.md)

## One flower took two revisions

The intended reading was shoreline, then rider, then flower. The first attempt asked Gemini to shrink the flower head to **75% of its current width and height**. On the next pass we supplied two images. The finished drawing governed the art. A rough thumbnail with a teal mark governed only the flower's size and position.

![Four recorded stages of a single edit: the drawing, the numerical request, a rough size guide, and the selected revision.](docs/media/blossom-edit.gif)

[See the original instruction and both results](ink-and-motion/references/prompt-history.md) · [Inspect the marked guide](ink-and-motion/assets/case/gemini_bloom_scale_guide.jpg)

## Try it in one minute

Attach a drawing you have already selected. Ask your agent:

> Use ink-and-motion. The foreground object wins my attention before the person does. Tell me what makes that happen in this image. Write one edit prompt that changes the reading order while preserving the features I chose. Stop at the prompt.

For a new direction, attach two different references and ask:

> Learn these as a separate style. Give me three observations I could point to in the images, then propose two compositions for a scene in a backstage dressing room. Tell me what I would see first in each.

The instructions work with image-capable agents. Image generation uses the generator or browser session you choose. The reference study, prompt writing and comparisons can also be done without running a model API.

## What the case shows

| Open this | Study this decision |
| --- | --- |
| [The two source frames](ink-and-motion/references/source-frames.md) | A blue flower in a green field and tiny figures beside crystals. Includes links to the publisher's original JPEGs and a way to verify the exact inputs. |
| [Ten cover and revision prompts](ink-and-motion/references/prompt-history.md) | Follow the first rider, the lifted shoreline, the distant dome, two flower edits and the closing plate. |
| [Five motion studies](ink-and-motion/references/motion-studies.md) | The rim crossed several ripples. The team kept a small contact ripple. The aligned wheel impressions supported a much more precise motion. |
| [Six paper-theatre studies](ink-and-motion/references/paper-studies.md) | A folded page holds the street fixed while time changes. A bicycle-shaped opening makes an absence visible. |
| [Choose a plate](ink-and-motion/references/choose-a-plate.md) · [Three new Gemini plates and their prompts](ink-and-motion/references/print-room.md) | Start with a hand, a shoreline, a printed wheel or a later material study. Follow the actual wire-to-shore guide and compare the revised point of contact. |
| [Learn another style](ink-and-motion/references/learn-a-style.md) | Calibrate on new evidence, make one controlled change, and test the result on another subject. |

The built-in visual study is an independent interpretation of *Nomadic Tribe* by makemepulse. It pairs 21 recorded image prompts with the decisions made after looking at the results. The original prompts retain historical model names and wording. [Making-of and artist credits](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html)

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

## We ran other design skills on the same work

Anthropic’s frontend-design and Emil Kowalski’s gestures each built a ticket from our ferry brief. Impeccable and Ink & Motion critiqued the same desktop and phone screenshots. Halfway through Emil’s drag, a correct **+5** from the outgoing sheet could be read alongside the incoming hour. That frame changed the acceptance test in this skill. The new paper-theatre run uses the original bicycle illustration and keeps both station values with their hour while the reader holds the tab. [External runs and follow-up](docs/field-test/external/README.md) · [Try the theatre](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/transfer-theatre.html)

## What informed the update

We inspected seven repositories at pinned commits, including Impeccable, UI UX Pro Max, Emil Kowalski’s skills, Remotion and Scrollama. The implementation notes translate perception and narrative research into concrete choices about reading order, grouping and state changes. [Repository study and observed star counts](docs/design-skill-benchmarks.md) · [Perception and narrative](ink-and-motion/references/perception-and-narrative.md) · [Motion handoff](ink-and-motion/references/motion-to-production.md) · [Compare a local edit](ink-and-motion/references/check-a-local-edit.md)

## License and credits

The original skill text, project-authored prompts and scripts use the [MIT License](LICENSE). Separate credits and terms apply to the case images, showcase graphics and the publisher’s reference frames. [Visual credits](ink-and-motion/ASSET-CREDITS.md)
