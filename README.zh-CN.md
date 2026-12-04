# Ink & Motion

一个美术指导 skill，带你从视觉参考出发，构思插画和小型交互。

[走进展厅](https://yuchi-wang02.github.io/ink-and-motion/) · [用自己的图试一次](#用自己的图试一次) · [English](README.md)

<a href="https://yuchi-wang02.github.io/ink-and-motion/">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/readme/opening-mobile.webp">
  <img src="docs/media/readme/opening.webp" alt="近处是剪短的黑发，隔着珊瑚红墙，镜子的下沿刚刚露出一双眼睛。另一幅小画里，一只米白的小狗蜷在赭色楼梯投下的靛蓝阴影中。">
</picture>
</a>

[《镜沿》](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#mirror)与[《阶下》](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps)

## 把视点拉远

「动物质感太写实了。」第一稿把黑狗背上那片亮光画得很细。到《阶下》，楼梯截去了大半，只剩三层台阶和铺开的一片靛蓝。眼睛先认出阴影的形状，才可能找到里面睡着的狗。

<a href="https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps"><img width="465" src="docs/media/readme/change-of-scale.webp" alt="并排的原稿与入选稿。一只是铺满画面的黑色灵缇，另一只只用几笔米白，蜷在台阶底下。"></a>

**“Crop the steps severely.”** 这是实际发给 Gemini 的一句提示，改的是楼梯在画框里留下多少。同一次反馈还有另一幅回应，镜头贴近沙发，让一只长耳朵垂过边沿。[并看几幅改稿与当时的完整提示词](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#steps)

<a name="安装"></a>

## 用自己的图试一次

带一张草稿，再选一张喜欢的参考。这个 skill 能陪你推敲构图、选择改稿方向和决定哪里值得动。需要生成图像时，可以使用自己选的工具。

手里只有一张喜欢的参考图，也可以从[学习一种新风格](ink-and-motion/references/learn-a-style.md)开始，选出一个画面关系，把它用到自己的题材上。

<details>
<summary>Claude</summary>

下载 [skill 压缩包](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip)。打开 **Customize → Skills**，选择 **+ → Create skill → Upload a skill**。上传 ZIP 后，在列表里启用 **ink-and-motion**。[Claude 官方说明](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

</details>

<details>
<summary>Claude Code</summary>

下载 [skill 压缩包](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip)并保存在 Downloads 文件夹。初次在 macOS 或 Linux 本机安装时运行以下两行。

```sh
mkdir -p ~/.claude/skills
unzip -q ~/Downloads/ink-and-motion.zip -d ~/.claude/skills
```

新开 Claude Code 会话，输入 `/ink-and-motion` 选择这个 skill。[Claude Code 技能目录](https://code.claude.com/docs/en/skills)

</details>

<details>
<summary>Codex</summary>

下载 [skill 压缩包](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip)并保存在 Downloads 文件夹。初次在 macOS 或 Linux 本机安装时运行以下两行。

```sh
mkdir -p ~/.agents/skills
unzip -q ~/Downloads/ink-and-motion.zip -d ~/.agents/skills
```

新开 Codex 会话，输入 `$ink-and-motion`，从列表里选中它。[Codex 技能目录](https://developers.openai.com/codex/skills/)

</details>

附上这两张图，可以从这句开始。

> 用 ink-and-motion 看我的草稿和参考图。你在两张图里第一眼各看到什么？给我两个小构图，分别改变视点或尺度。把它们摆在一起时，我该看哪里来决定留哪一个？

[分享一次试用](https://github.com/Yuchi-Wang02/ink-and-motion/issues/new?title=%E8%AF%95%E7%94%A8%E6%89%8B%E8%AE%B0%20%E2%80%94%20&body=%E6%88%91%E8%AF%95%E4%BA%86%E4%BB%80%E4%B9%88%0A%0A%0A%E5%93%AA%E4%B8%AA%E5%86%B3%E5%AE%9A%E6%94%B9%E5%8F%98%E4%BA%86%E7%94%BB%E9%9D%A2%0A%0A) · 你试了什么，哪个决定改变了画面？如果愿意，也可以附上你有权分享的图。

## 走进工作室

- **[翻开创作手记](https://yuchi-wang02.github.io/ink-and-motion/notebook.html#mirror)。** 看《夜车》怎样成为镜子初稿的参考，以及为什么后来在镜沿补上窄窄的一截额头。
- **[学习另一种风格](ink-and-motion/references/learn-a-style.md)。** 换成自己的参考，找出画面里最大的形，以及第二眼才认出来的小东西。给一幅全新的画试一试这样的尺度关系。
- **[看实测](docs/field-test/README.md)。** 两个外部 skill 各做过一版可以拉动的渡票，第三个看截图给讲评。记录里还保留了每个条件生成一幅图的插画对照。[外部 skill 的实际试用](docs/field-test/external/README.md) · [换一个题材，雨夜还书](docs/field-test/composition-transfer.md)

项目自写的技能说明、提示词和脚本采用 [MIT 许可](LICENSE)。案例插画和第三方原始参考的使用范围分别列在[图像署名与使用说明](ink-and-motion/ASSET-CREDITS.md)和 [Nomadic Tribe 两幅原始参考](ink-and-motion/references/source-frames.md)中。
