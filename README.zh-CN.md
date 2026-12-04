# Ink & Motion 绘画与动效指导

把你选中的底稿交给 Claude 或 Codex，让它指出哪一处抢走了视线、怎样验证局部修改，或把纸上的动作做成真的能用手操作的作品。

**[翻开互动画册](https://yuchi-wang02.github.io/ink-and-motion/plates.html)** · [下载安装包](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [新旧版实测](docs/field-test/README.md) · [English](README.md)

[![深色油墨里留着一辆纸白的自行车。左下角，红衣人站在很小的一排车桩旁。](docs/media/bicycle-in-ink.jpg)](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence)

最初画“空位”时，画的是一排空车桩。再画一次，一辆车成为墨色里恰好缺掉的形状。翻到末章可以并看两稿。前三章里，车篮的一根线接向远岸，轮毂在套印中保持不动，同一条街上的两站随时段改变。[水线](https://yuchi-wang02.github.io/ink-and-motion/plates.html#waterline) · [印痕](https://yuchi-wang02.github.io/ink-and-motion/plates.html#marks) · [量度](https://yuchi-wang02.github.io/ink-and-motion/plates.html#measures) · [空位](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence)

## 从手里的问题进去

| 你想做什么 | 先玩哪一个 | 可以这样提问 |
| --- | --- | --- |
| 只改一幅画里最抢眼的东西 | [拖开花朵前后的对照线](https://yuchi-wang02.github.io/ink-and-motion/#flower) | “指出竞争视线的边缘，选一处修改，告诉我怎样检查已选的骑手有没有被改动。” |
| 让已有的画动得有理由 | [逐格看三次车轮套印](https://yuchi-wang02.github.io/ink-and-motion/#wheel) | “轮毂固定，哪层墨先走？什么条件下应保留静帧？” |
| 把叙事交给读者操作 | [拉纸耳，翻过一小时](https://yuchi-wang02.github.io/ink-and-motion/#hour) | “直接做两个真实状态，再试轻触、完整拖动和拉回原位松手。” |

## 我们怎样实测这个版本

同一张原图、同一个夜渡题目。旧版和新版分别写提示词，在两个全新的 Gemini 对话里各生成一次，保留第一次结果。

![夜渡船票的两个实测版本，左为旧版，右为新版候选。](docs/field-test/ferry-pair.jpg)

匿名评图时，评审从右图票尖与手掌之间的暗色空隙读出了“还在等票”的动作。左图的窗口更小，纸弯得更可信。另一次用真实浏览器手势测试两份票根网页，发现二者都误判了折返松手。实测页保留了原始提示、出图、能玩的网页以及后续验证。[看实测与不足](docs/field-test/README.md)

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
| 除了小花，还能拿哪张图做下一轮的参考？ | [以图选构图](ink-and-motion/references/choose-a-plate.md) · [揭印、车篮和引导图，附三条真实提示词](ink-and-motion/references/print-room.md) |
| 以后学摄影、排版或另一套画风，怎么重新开始？ | [学习另一种风格](ink-and-motion/references/learn-a-style.md) |

Claude 的自定义技能设置可以上传上面的 ZIP；Claude Code 和 Codex 可以把仓库内层的 `ink-and-motion` 文件夹复制到各自的个人技能目录。然后新开一个会话，直接用中文交代本轮只需构思、改稿还是生成图像。[完整安装命令](README.md#install)

初始参考作品 *Nomadic Tribe* 来自 makemepulse。项目在它的尺度关系、细墨线和手势编排上做了独立研究，后续插画由团队指导 Gemini 生成。[作品制作记录与署名](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html)

## 外部 skill 实跑

Anthropic 的 frontend-design 和 Emil Kowalski 的 gestures 各自做了同一道船票交互题。Impeccable 和 Ink & Motion 独立评审了同一组手机、桌面截图。Emil 的船票拖到一半时，旧数值会紧挨新时段。这让我们给自己的纸剧场加了一项检查：手指按住时，读者能否把每个数字配回正确的一小时？[外部实跑与迁移实验](docs/field-test/external/README.md) · [试新的纸剧场](https://yuchi-wang02.github.io/ink-and-motion/field-test/external/transfer-theatre.html)

## 调研怎样用进 skill

我们逐份看了七个 GitHub 仓库的具体说明、实现与展示，并将视觉感知和叙事研究写成实际观察与验收问题。仓库 Star 为调研当天整个仓库的读数。[高星项目调研](docs/design-skill-benchmarks.md) · [视觉感知与叙事](ink-and-motion/references/perception-and-narrative.md) · [动效落地](ink-and-motion/references/motion-to-production.md) · [局部改稿测量](ink-and-motion/references/check-a-local-edit.md)

## 许可和图像署名

原创技能说明、团队编写的提示词和脚本使用 [MIT 许可](LICENSE)。案例插画、展示动图与第三方原参考的署名及使用范围单列于[图像说明](ink-and-motion/ASSET-CREDITS.md)。
