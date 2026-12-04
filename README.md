# Ink & Motion

An art direction skill for turning visual references into illustrations and small interactions.

[Open the gallery](https://yuchi-wang02.github.io/ink-and-motion/) · [Try the skill](#try-the-skill) · [中文](README.zh-CN.md)

<a href="https://yuchi-wang02.github.io/ink-and-motion/">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/readme/opening-mobile.webp">
  <img src="docs/media/readme/opening.webp" alt="A dark bob fills the foreground. Across a coral wall, a pair of eyes just clears the mirror’s edge. In the smaller drawing, a cream dog sleeps in the indigo shadow beneath three ochre steps.">
</picture>
</a>

*[The mirror’s edge](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#mirror)* and *[Under the steps](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps)*

## A change of scale

“The animal’s coat looks too realistic.” In the first drawing the light catches the black dog’s back. In the next, the stairs take up most of the frame. You may see the shape of the shade before you find the dog asleep inside it.

<a href="https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps"><img width="465" src="docs/media/readme/change-of-scale.webp" alt="First drawing and selected revision. A black greyhound nearly fills the first picture. In the second, a few cream marks make a sleeping dog beneath the cropped stairs."></a>

**“Crop the steps severely.”** One line from the prompt sent to Gemini. Another drawing answers the same feedback by coming close enough to see an ear hang over a sofa. [Compare the drawings and read the original prompts](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps).

<a name="install"></a>

## Try the skill

Bring one draft and one reference image you like. The skill helps you direct the composition, choose a revision and decide what should move. You can use it with the image tool of your choice.

Starting from a reference alone? [Study a new style](ink-and-motion/references/learn-a-style.md) and carry one visual relationship into a subject of your own.

<details>
<summary>Claude</summary>

Download the [skill ZIP](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip). In **Customize → Skills**, choose **+ → Create skill → Upload a skill**. Upload the ZIP and turn on **ink-and-motion** when it appears in the list. [Claude’s guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

</details>

<details>
<summary>Claude Code</summary>

Download the [skill ZIP](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip). For a first local install on macOS or Linux, run these commands with the ZIP in your Downloads folder.

```sh
mkdir -p ~/.claude/skills
unzip -q ~/Downloads/ink-and-motion.zip -d ~/.claude/skills
```

Start a new Claude Code session and select `/ink-and-motion`. [Claude Code skill locations](https://code.claude.com/docs/en/skills)

</details>

<details>
<summary>Codex</summary>

Download the [skill ZIP](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip). For a first local install on macOS or Linux, run these commands with the ZIP in your Downloads folder.

```sh
mkdir -p ~/.agents/skills
unzip -q ~/Downloads/ink-and-motion.zip -d ~/.agents/skills
```

Start a new Codex session and select `$ink-and-motion` in the skill picker. [Codex skill locations](https://developers.openai.com/codex/skills/)

</details>

Attach your two images and try this request.

> Use ink-and-motion on my draft and reference. What do you notice first in each? Give me two thumbnail compositions that change the viewpoint or scale. Tell me what to look for when I compare them.

[Share a trial](https://github.com/Yuchi-Wang02/ink-and-motion/issues/new?title=Trial%20%E2%80%94%20&body=What%20I%20tried%0A%0A%0AThe%20decision%20that%20changed%20the%20drawing%0A%0A) · What did you try, and what changed in the drawing? Images are optional if they’re yours to share.

## Inside the studio

- **[Read the working notes](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#mirror).** See the night bus drawing that went into the first mirror prompt and the small change that gave the reflected eyes a face.
- **[Learn another style](ink-and-motion/references/learn-a-style.md).** Pick a reference of your own. What is the biggest shape? Which detail took a second look? Carry that relationship into a new subject.
- **[See the tests](docs/field-test/README.md).** Two outside skills built the same paper ticket. A third critiqued screenshots. The records include the actual runs and a separate illustration trial with one image per condition. [External skill runs](docs/field-test/external/README.md) · [A new subject after closing](docs/field-test/composition-transfer.md)

Project-authored skill text, prompts and scripts are available under the [MIT license](LICENSE). Case illustrations and original reference frames have their own credits and usage terms. [Visual credits](ink-and-motion/ASSET-CREDITS.md) · [Nomadic Tribe source frames](ink-and-motion/references/source-frames.md)
