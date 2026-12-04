# Ink & Motion 绘画与动效指导

给 Claude 或 Codex 一张参考图和一张选中的底稿，让它说清下一笔该改哪里，写出图像模型能执行的提示词，再陪你看成图是否真的把注意力带到了想看的地方。

[下载可安装的 skill](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [English](README.md) · [真实提示词与修订顺序](ink-and-motion/references/prompt-history.md)

![岸线从湖面抬起，成了小骑车人可以骑过的纸带。](docs/media/cover.jpg)

## “花太大了”是怎样改到对味的

我们想让眼睛先沿岸线走，再发现小骑车人。第一次要求把花头的宽和高缩到原来的 75%。第二次同时上传底图与带青色边界线的草图，并告诉 Gemini，第一张负责整幅画，第二张只管这一朵花的大小和位置。这样一来，花的右边缘有了可见的目标，已选中的岸线弧度和远处圆顶也有依据可以保住。

![同一幅画的四步对照，依次为底图、按比例缩花的第一稿、标出边界的指引图和选定稿。](docs/media/blossom-edit.gif)

## 安装后试这两句话

> **沿这个画风继续。** 画面换成开演前的地下剧场。给我两个能画出来的构图，说明第一眼和第二眼各看到什么，再为其中一个写 Gemini 提示词。先停在构思。

> **另学一种风格。** 我会附两张新参考。先说三个你能在图上指给我的事实，再用同一个剧场试两种不同的构图。把新风格单独记录。

| 想知道什么 | 打开哪一份 |
| --- | --- |
| 最初喂给 Gemini 哪两张图，它们各教会了什么？ | [两张原始参考图的出处、图像链接与取回方式](ink-and-motion/references/source-frames.md) |
| 为什么第一批稿像春游明信片，什么时候画面有了自己的想法？ | [十条真实封面与修订提示词](ink-and-motion/references/prompt-history.md) |
| 哪张值得动，哪张静置反而有力？ | [五幅动效研究和给 Gemini 的复盘问题](ink-and-motion/references/motion-studies.md) |
| 怎样让手势、纸拉耳和留白真的参与讲故事？ | [第二册五个方向、六幅纸剧场研究](ink-and-motion/references/paper-studies.md) |
| 以后学摄影、排版或另一套画风，怎么重新开始？ | [学习另一种风格](ink-and-motion/references/learn-a-style.md) |

Claude 的自定义技能设置可以上传上面的 ZIP；Claude Code 和 Codex 可以把仓库内层的 `ink-and-motion` 文件夹复制到各自的个人技能目录。然后新开一个会话，直接用中文交代本轮只需构思、改稿还是生成图像。[完整安装命令](README.md#install)

初始参考作品 *Nomadic Tribe* 来自 makemepulse。项目在它的尺度关系、细墨线和手势编排上做了独立研究，后续插画由团队指导 Gemini 生成。[作品制作记录与署名](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html)

## 许可和图像署名

原创技能说明、团队编写的提示词和脚本使用 [MIT 许可](LICENSE)。案例插画、展示动图与第三方原参考的署名及使用范围单列于[图像说明](ink-and-motion/ASSET-CREDITS.md)。
