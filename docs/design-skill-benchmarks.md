# What seven public repositories teach us about a design skill

Research snapshot taken **December 4, 2026**. Six repositories distribute agent skills; Scrollama is a narrative-interface library included as a working implementation analogue. For each project we read the default-branch README and the versioned implementation linked below. The counts were returned by GitHub’s repository API during the same research pass. Each count covers the whole repository, including other skills, releases and its pre-existing audience. The comparisons support design decisions; star growth would require its own measurement.

After this source review we executed Anthropic frontend-design, Emil Kowalski’s gestures and Impeccable critique in isolated sessions, retained the artifacts and replayed the controls. [What the actual runs taught us](field-test/external/README.md)

## Repository snapshots

| Repository | Stars at observation | Scope read | Source |
| --- | ---: | --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | 204,152 | Start with the subject | [README at 6e83444](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/README.md) · [repository metadata](https://api.github.com/repos/anthropics/skills) |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 158,396 | Turn a vague critique into a tractable task | [README at b37ebc7](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/b37ebc7a00bbc9052216b908d6e6c12e869bc9c2/README.md) · [repository metadata](https://api.github.com/repos/nextlevelbuilder/ui-ux-pro-max-skill) |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 121,706 | Separate refinement from a new direction | [README at 63469aa](https://github.com/pbakaus/impeccable/blob/63469aab280ac4e0829ef97f85f7a224c85569ca/README.md) · [repository metadata](https://api.github.com/repos/pbakaus/impeccable) |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 62,573 | Give movement a job and a stopping point | [README at f2a50de](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/README.md) · [repository metadata](https://api.github.com/repos/emilkowalski/skills) |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 8,723 | Expose the implementation consequence | [README at 10b5cd0](https://github.com/remotion-dev/skills/blob/10b5cd071dbddba63e0cf14f651a0dea529eae53/README.md) · [repository metadata](https://api.github.com/repos/remotion-dev/skills) |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 35,432 | Preserve identity when a view changes | [README at 5a37a63](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/README.md) · [repository metadata](https://api.github.com/repos/vercel-labs/agent-skills) |
| [russellsamora/scrollama](https://github.com/russellsamora/scrollama) | 6,018 | Keep a stable scene as chapters advance | [README at afab8ab](https://github.com/russellsamora/scrollama/blob/afab8ab2509a7e0112bee4bd7c131eafc50ffc3a/README.md) · [repository metadata](https://api.github.com/repos/russellsamora/scrollama) |

## Decisions worth adapting

### Start with the subject

The frontend-design skill makes the intended audience, subject matter and primary job determine the first screen. It then asks the agent to review the built result against the brief. [Skill file](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/frontend-design/SKILL.md).

**How the project demonstrates it.** The collection documents how to try a skill in three different clients and supplies a minimal skill example. A visitor can choose a path that matches their setup. [README](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/README.md)

**Application to Ink & Motion.** For an illustrated story, choose the object that can carry the reader’s question. Give Claude web users a direct ZIP and local users an install path. A style approved by its owner can use a familiar color combination deliberately.

### Turn a vague critique into a tractable task

The skill orders design concerns by priority, searches one observable outcome at a time, and can preserve project-wide decisions with local page overrides. Its repository includes both a search tool and the data it queries. [Skill file](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/b37ebc7a00bbc9052216b908d6e6c12e869bc9c2/.claude/skills/ui-ux-pro-max/SKILL.md).

**How the project demonstrates it.** The README shows a completed design-system recommendation for a named spa. A visitor can see the pattern, type, colors and implementation considerations a request would return. [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/b37ebc7a00bbc9052216b908d6e6c12e869bc9c2/README.md)

**Application to Ink & Motion.** For “the flower wins,” return the competing mark, one editing instruction, the features to preserve and one check a second reader can perform. A short self-contained skill can demonstrate this without shipping a style catalog.

### Separate refinement from a new direction

The skill distinguishes a local refinement from a new visual world and sends the request to the relevant playbook. Its reading, operational and immersive modes give different weight to expression and speed. [Skill file](https://github.com/pbakaus/impeccable/blob/63469aab280ac4e0829ef97f85f7a224c85569ca/.claude/skills/impeccable/SKILL.md).

**How the project demonstrates it.** The top of the README puts two outputs of the same guesthouse brief beside one another, identifies the model and explains what the reader should inspect. A longer project case follows. [README](https://github.com/pbakaus/impeccable/blob/63469aab280ac4e0829ef97f85f7a224c85569ca/README.md)

**Application to Ink & Motion.** Put the early flower edit, the marked guide and the selected frame at comparable sizes. Label what changed. Our samples come from one real revision sequence, which supports a case study rather than a controlled performance claim.

### Give movement a job and a stopping point

The choreography skill assigns roles to the moving and stationary elements, examines overlap and order, and checks what happens when a person interrupts the transition. The collection also separates finding opportunities for motion from removing motion. [Skill file](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/choreograph/SKILL.md) · [Gesture skill](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/gestures/SKILL.md).

**How the project demonstrates it.** Its README links individual skills to pages with a use case, example and prompts to try. A list of task verbs helps a designer arrive with a problem instead of needing to know the vocabulary of animation. [README](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/README.md)

**Application to Ink & Motion.** For a pull-tab, keep the street and chart zero fixed, give the reader control of the tab, and define release, reversal and keyboard states. A still comparison is a valid response when motion would hide the difference.

### Expose the implementation consequence

The best-practices material distinguishes two similar-looking operations. Overlapping adjacent scenes shortens the total sequence; a visual overlay at the cut keeps its length. It includes frame counts in a workable example. [Skill file](https://github.com/remotion-dev/skills/blob/10b5cd071dbddba63e0cf14f651a0dea529eae53/skills/remotion-best-practices/SKILL.md) · [Frame-count example](https://github.com/remotion-dev/skills/blob/10b5cd071dbddba63e0cf14f651a0dea529eae53/skills/remotion-best-practices/remotion-markup/transitions.md).

**How the project demonstrates it.** The README lists focused entry points and short example requests for composing, previewing and rendering a video. Readers can find the step they are actually on. [README](https://github.com/remotion-dev/skills/blob/10b5cd071dbddba63e0cf14f651a0dea529eae53/README.md)

**Application to Ink & Motion.** An art-direction handoff can state which layer overlaps, which stays in position, and which exact frame or value should remain when the movement settles. The same handoff can go to different rendering tools.

### Preserve identity when a view changes

The React transition skill distinguishes a persistent shared element, newly available data, reordered items and page navigation. Those relationships lead to different implementations. [Skill file](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-view-transitions/SKILL.md).

**How the project demonstrates it.** The repository gives each skill a use-when list. The transition entry identifies familiar tasks such as navigating from a list to a detail view and explicitly lists accessibility. [README](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/README.md)

**Application to Ink & Motion.** Write down what the two states share before choosing an effect. A reader who reduces motion or uses a keyboard should reach the same final data. Retain a plain HTML route when React is outside the project.

### Keep a stable scene as chapters advance

In the sticky-side demo, the figure remains in place as a new text step changes the active paragraph and figure number. The source shows the mapping from a step index to a single state update. [Runnable demo source](https://github.com/russellsamora/scrollama/blob/afab8ab2509a7e0112bee4bd7c131eafc50ffc3a/docs/sticky-side/index.html).

**How the project demonstrates it.** Its README offers separate live examples for discrete steps, continuous progress, side-by-side and mobile layouts. The live examples also link to each other. [README](https://github.com/russellsamora/scrollama/blob/afab8ab2509a7e0112bee4bd7c131eafc50ffc3a/README.md)

**Application to Ink & Motion.** Let readers inspect an initial and a final state directly. In the cycling study, label the changed hour and keep both stations fixed. Direct state selection also gives people a working alternative to tracing a gesture.

## What to measure on our README

The visitor should be able to recognize the change, choose a relevant task and reproduce the first useful step. Give an unfamiliar tester the repository and one of their own images. Watch where they click, whether they can start the skill and whether its first suggestion identifies a change they can point to. Record the point where they stall and the edit they eventually make. A second designer can repeat the test with a different subject to check whether the method transfers.

At release time, save the current star count, unique visitor and clone counts visible in Insights, and the download count of the specific ZIP asset. Check again over comparable windows. Release downloads can repeat; GitHub traffic can be sampled over its recent 14-day window. Interpret these as signals alongside reports of actual edits. A new README, a new skill release and outside publicity can all affect the same period. [GitHub traffic documentation](https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository) · [GitHub release asset fields](https://docs.github.com/en/rest/releases/assets#get-a-release-asset)

中文小结：同题、同对象的前后图最容易让访客判断变化。首页再给出一条可直接尝试的任务，并说明怎样观察是否成功。借鉴外部项目时，保留它们解决的问题、证据和取舍，实际样图来自自己的改稿。
