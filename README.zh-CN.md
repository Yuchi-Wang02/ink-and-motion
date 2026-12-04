# Ink & Motion

给 Claude、Codex 等视觉代理用的美术指导 skill。适合这样一个时刻：图里已经画出了提示词要求的所有东西，你却说不出它究竟想让人看见什么。

**[打开构图研究](https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition)** · [下载安装包](https://github.com/Yuchi-Wang02/ink-and-motion/releases/latest/download/ink-and-motion.zip) · [English](README.md)

<a href="https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition">
<picture>
  <source media="(max-width: 620px)" srcset="docs/media/composition-spread-mobile.jpg">
  <img alt="同一段骑行有两种画法。左图是樱花岸边的骑手；右图中，岸线像一张纸从水面掀起，成了小骑手脚下的路。" src="docs/media/composition-spread.jpg">
</picture>
</a>

两幅画都在讲华盛顿的春天。前一幅里，骑手沿着湖边的路走。后一幅里，**湖岸从水面掀起来，自己成了那条路**。红衣骑手小到只剩一笔，却让人认出那道翘起的粉色究竟是什么。

## 我们最初卡在哪里

第一稿画了右上角的花枝、远处的纪念堂、近处停着的红车。把车遮住，湖景仍然完整。后来让镜头贴到背着包的骑手身后，画面有了速度；再把镜头拉远，绿衣骑手和整辆车都能看清。两次调整各有作用，讲的依旧是“有人在樱花季沿湖骑车”。当时觉得画面有模板味，就是从这里来的。三张原稿可以直接对照。[看初稿、近景和远景](https://yuchi-wang02.github.io/ink-and-motion/plates.html#composition)

转向发生在读 *Nomadic Tribe* 的两张原参考时。一张让我们看到，一个孤立的轮廓就能撑住大片颜色；另一张让很小的人物交代周围形体有多大。我们把这两点用在“骑手经过翘起的湖岸”这个动作上。路下面露出的一线天光说明纸边已经离开水面。到了这一步，局部的大小、远景的落点才值得微调。[原始参考](ink-and-motion/references/source-frames.md) · [当时实际提交给 Gemini 的提示词](ink-and-motion/references/prompt-history.md)

**带自己的图开始**

> 用 Ink & Motion 看这份简报和生成的第一稿。先告诉我它现在讲的是什么，画面里哪两处让你这么判断。为我真正想讲的事提出两个不同的构图。每个构图里，观众会发现什么？如果拿掉一个东西，这个发现还成立吗？选一稿，写成能直接画出来的提示词。

## 同一个思路怎样走进其他作品

| 作品 | 看哪一处 |
| --- | --- |
| [借与还的手势](https://yuchi-wang02.github.io/ink-and-motion/plates.html#dock-gap) | 两辆车都朝着桩。右边车轮与锁桩之间露出的一线纸白，让人读出“已经拉开”。两张静置就够了。 |
| [翻过一小时](https://yuchi-wang02.github.io/ink-and-motion/plates.html#measures) | 同一棵树、同一排车桩，拉一下就能发现 12 街站从净流入变成净流出。画面给读者一个比较的动作。 |
| [空位](https://yuchi-wang02.github.io/ink-and-motion/plates.html#absence) | 先看一排空车桩，再看深色油墨里被挖掉的一辆自行车。第二张让缺席的东西决定了整页的形状。 |
| [湖畔暮色与车篮](https://yuchi-wang02.github.io/ink-and-motion/plates.html#wire) | 桃色远岸碰到篮角，再斜穿网眼。初稿、位置草图和修改稿可以并看，也能看见还有哪一段线没有接上。 |

换题材时，可以用自己的参考图重新学习形体、尺度和叙事。选定构图后，再决定该保留静帧、做套印，还是让读者操作。挂毯、彩纸、线描、字海报和后续图稿都保留在画册里。[从作品选参考](ink-and-motion/references/choose-a-plate.md) · [学习其他风格](ink-and-motion/references/learn-a-style.md) · [构图工作法](ink-and-motion/references/from-ingredients-to-a-scene.md)

## 怎样验证

把改过的 skill 交给新会话，给它一项与单车无关的任务：雨夜闭馆后还书。它提出从还书槽里看书刚离开指尖，也提出从地上的湿脚印倒推人刚来过。两稿让读者发现事情的方式不同。[完整任务、第一张 Gemini 实画与复盘](docs/field-test/composition-transfer.md)

新旧两版先做了同一道夜渡船票题，在两个新 Gemini 会话里各取第一张结果。我们还实际运行了 Anthropic 的 frontend-design、Emil Kowalski 的 gestures 和 Impeccable。一次浏览器测试里，拖到半程时旧票的 **+5** 紧挨新时段。这个发现变成了 skill 的验收项，随后又在原来的共享单车纸剧场上验证。实验记录保留了各版的长处、误读和复测结果。[新旧版实跑](docs/field-test/README.md) · [三个外部 skill 实跑](docs/field-test/external/README.md) · [七个仓库的调研](docs/design-skill-benchmarks.md)

## 安装与署名

在支持自定义技能的 Claude 环境中，可上传开头的 ZIP。Claude Code 或 Codex 可将仓库内层的技能目录复制到个人技能目录；安装后新开会话即可用中文调用。[完整安装命令](README.md#install)

原参考作品 *Nomadic Tribe* 来自 makemepulse。原创技能说明、团队编写的提示词和脚本使用 MIT。案例插画、展示图与第三方参考分别署名。[作品制作记录](https://www.awwwards.com/nomadic-tribe-by-makemepulse-wins-site-of-the-month-february.html) · [许可](LICENSE) · [图像署名](ink-and-motion/ASSET-CREDITS.md)
