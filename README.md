# Ink & Motion

An Agent Skill for art-directing image models. Give it a reference frame and a draft. It helps you decide what the viewer should notice, write the next image prompt, and judge whether the edit worked.

[中文说明](README.zh-CN.md) · [Download the skill](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [Read the actual Gemini prompts](ink-and-motion/references/prompt-history.md)

![A tiny cyclist follows a curled pink shoreline above lavender water. Ink & Motion.](docs/media/cover.jpg)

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

Start a new session and ask to use `ink-and-motion`. For any other Agent Skills-compatible client, point it at the directory containing [SKILL.md](ink-and-motion/SKILL.md). The skill uses Markdown and local images. Its optional Python helper only restores the two publisher-hosted references. [Agent Skills specification](https://agentskills.io/specification)

## License and credits

The original skill text, project-authored prompts and scripts use the [MIT License](LICENSE). Separate credits and terms apply to the case images, showcase graphics and the publisher’s reference frames. [Visual credits](ink-and-motion/ASSET-CREDITS.md)
