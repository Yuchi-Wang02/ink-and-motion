<a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#opening">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/catalogue/at-the-waterline-mobile.jpg">
  <img alt="Ink & Motion. A vermilion bicycle wheel meets the water. Its ripples travel toward a tiny monument on the far shore. Open the exhibition." src="docs/media/catalogue/at-the-waterline.jpg">
</picture>
</a>

**[Enter the gallery ↗](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041)** · [Use the skill](#install) · [中文](README.zh-CN.md)

*At the waterline.* The rim touches the water. Its hub is clipped by the top edge of the page. The dome of the Jefferson Memorial is a few pen strokes wide on the opposite bank.

<a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#dock-gestures">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/catalogue/three-gestures-mobile.jpg">
  <img alt="Two hands at the docks, three impressions of a wheel, and a tiny cyclist in an expanse of lilac tree shadow. Open the docking diptych." src="docs/media/catalogue/three-gestures.jpg">
</picture>
</a>

At one lock, the rust-colored bicycle meets the dark post. At the other, a strip of bare paper lets the blue bicycle go. Farther down the street the rider is barely larger than a leaf. [Bring the locks closer](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#dock-gestures) · [Peel back the shadow](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#shadow-passage) · [Pull two inks into register](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#two-ink-wheel). [Watch the short film](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#motion-film)

<a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#crossing">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/catalogue/shore-to-thread-mobile.jpg">
  <img alt="A little cyclist rides the lip of a pink paper shore. In the facing woven impression a larger, dark rider crosses one band of peach thread." src="docs/media/catalogue/shore-to-thread.jpg">
</picture>
</a>

*The lifted shore / Woven crossing.* A pink edge lifts out of the lake and takes the rider with it. In the next print that edge runs through the cloth. The rider changes scale. The line carries on. [See the paper and woven works](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#paper-shore)

<p align="right"><a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#last-print"><img width="74%" alt="A tiny red figure waits at the foot of an ink field. A whole bicycle has been cut out of the dark plate. Open the last print." src="docs/media/plates/cutout.webp"></a></p>

*Empty dock.* At the end of the ride the bicycle is the color of the paper. [Evening light](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#twilight) · [The last print](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#last-print)

## Inside the studio

Ink & Motion is an illustrated ride around Washington’s Tidal Basin and an art-direction skill for Claude, Codex and other visual agents. The studio keeps the drawings, the actual Gemini prompts and the working paper theatre together.

Give it a brief, a drawing or a set of finished works. For a new collection, try this:

> These prints belong together. Choose an opening work and show me which shape the eye can follow into the next one. Let me see the uncaptioned sequence before we write the wall text.

[Visit the studio](https://yuchi-wang02.github.io/ink-and-motion/plates.html?edition=041#composition) · [Read the original prompts](ink-and-motion/references/prompt-history.md) · [Study another style](ink-and-motion/references/learn-a-style.md)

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

## Field notes

The exhibition draws on an interactive tale, an illustrator’s working sketchbook and the physical folds of an artist’s book. [Sources and observations](docs/exhibition-research.md) · [Opening studies and browser tests](docs/exhibition-test.md)

The earlier studies remain available in the studio. [Seven design repositories](docs/design-skill-benchmarks.md) · [Three external skills put to work](docs/field-test/external/README.md) · [Matched image and interaction tests](docs/field-test/README.md) · [A new subject after closing](docs/field-test/composition-transfer.md)

[Original references](ink-and-motion/references/source-frames.md) · [Visual credits](ink-and-motion/ASSET-CREDITS.md) · [MIT license](LICENSE)
