// Keep WebVTT available when index.html is opened directly as well as on GitHub Pages.
const filmSubtitles = {
  en: `WEBVTT

00:00:00.725 --> 00:00:04.200
Look at a person,
and you see a face,

00:00:04.255 --> 00:00:07.090
a posture, a body in space.

00:00:07.145 --> 00:00:12.900
Watch them move, and you begin to see
what they intend to do.

00:00:12.955 --> 00:00:14.990
To act alongside them,

00:00:15.045 --> 00:00:19.150
a machine must anticipate
how the world will change.

00:00:19.205 --> 00:00:21.870
Our survey traces that journey,

00:00:21.925 --> 00:00:25.610
from seeing people
to acting in the human world,

00:00:25.665 --> 00:00:28.090
in the age of foundation models.

00:00:28.145 --> 00:00:31.360
Early systems relied on features
designed by hand.

00:00:31.415 --> 00:00:35.000
Deep learning brought networks
trained for individual tasks.

00:00:35.055 --> 00:00:37.010
Today, large-scale pretraining

00:00:37.065 --> 00:00:40.600
lets one model work across
language, images, and video.

00:00:40.655 --> 00:00:43.220
We reviewed 392 papers

00:00:43.275 --> 00:00:47.030
from leading conferences, journals,
and preprint archives.

00:00:47.085 --> 00:00:51.100
Researchers in vision, graphics,
sensing, speech, and robotics

00:00:51.155 --> 00:00:54.250
often use the same words
for different ideas.

00:00:54.305 --> 00:00:58.130
When one model can both
describe movement and generate it,

00:00:58.185 --> 00:01:01.990
where does it belong?
By task? By modality?

00:01:02.045 --> 00:01:03.770
We ask a different question.

00:01:03.825 --> 00:01:07.110
What human context
does the model primarily capture?

00:01:07.165 --> 00:01:12.070
Our framework connects six levels of
human context across three perspectives.

00:01:12.125 --> 00:01:16.630
As observable subjects, we have
visual appearance and spatial geometry.

00:01:16.685 --> 00:01:21.090
As dynamic actors, we move
and interact with our surroundings.

00:01:21.145 --> 00:01:25.650
As situated agents, we anticipate
change and act on it.

00:01:25.705 --> 00:01:28.390
We compared keywords in paper titles.

00:01:28.445 --> 00:01:30.650
At every cutoff we tested,

00:01:30.705 --> 00:01:34.060
the six levels had the lowest overlap.

00:01:34.115 --> 00:01:38.060
A single image reveals body parts,
depth, and orientation.

00:01:38.115 --> 00:01:42.020
Can we recognize the same person
from another angle?

00:01:42.075 --> 00:01:46.100
Or show how a different outfit
would look?

00:01:46.155 --> 00:01:47.810
Geometry goes further.

00:01:47.865 --> 00:01:52.080
We can recover the shape and pose
of a body in three dimensions.

00:01:52.135 --> 00:01:53.920
Once we have an avatar,

00:01:53.975 --> 00:01:58.070
we can render that person
from new viewpoints.

00:01:58.125 --> 00:02:02.080
A written prompt can set a dancer
in motion.

00:02:02.135 --> 00:02:06.120
A model can also explain
what someone is doing,

00:02:06.175 --> 00:02:10.090
or transfer a performer's gestures
to another character.

00:02:10.145 --> 00:02:14.060
Interaction starts with how people
handle everyday objects.

00:02:14.115 --> 00:02:18.070
The room itself shapes
how a person moves.

00:02:18.125 --> 00:02:22.090
And one person's gesture invites
another to respond.

00:02:22.145 --> 00:02:24.350
A world model can generate

00:02:24.405 --> 00:02:28.040
what we might see
as we move through a scene.

00:02:28.095 --> 00:02:31.700
By predicting the consequences
of a movement,

00:02:31.755 --> 00:02:33.990
it can help us plan a grasp.

00:02:34.045 --> 00:02:36.220
To act in the physical world,

00:02:36.275 --> 00:02:40.050
a humanoid must coordinate
its entire body.

00:02:40.105 --> 00:02:41.990
And by watching people work,

00:02:42.045 --> 00:02:46.070
robots can learn to handle
objects themselves.

00:02:46.125 --> 00:02:50.210
Across these six levels,
we trace five families of signals,

00:02:50.265 --> 00:02:54.220
from images and body measurements
to radio waves and speech.

00:02:54.275 --> 00:02:57.370
Four architectural approaches
map inputs directly,

00:02:57.425 --> 00:03:01.260
build sequences, refine samples,
or combine these techniques.

00:03:01.315 --> 00:03:06.080
We compare seven training mechanisms
and five strategies for inference.

00:03:06.135 --> 00:03:11.080
How did the focus of those
236 method papers change?

00:03:11.435 --> 00:03:15.430
Visual appearance fell from
nearly a third of the papers

00:03:15.485 --> 00:03:17.260
to under five percent.

00:03:17.315 --> 00:03:21.990
The share devoted to interaction
nearly quadrupled.

00:03:22.045 --> 00:03:25.570
Together, world simulation
and embodied agency

00:03:25.625 --> 00:03:29.160
grew from one paper in ten
to one in three.

00:03:29.215 --> 00:03:32.710
Add interaction, and they crossed
the halfway mark.

00:03:32.765 --> 00:03:37.740
57 of the 105 papers
through August 2026.

00:03:38.185 --> 00:03:40.330
We also organize 164

00:03:40.395 --> 00:03:44.650
dataset and benchmark papers
into four families,

00:03:44.705 --> 00:03:48.310
and compare five ways
to measure progress.

00:03:48.365 --> 00:03:49.900
Six priorities emerge.

00:03:49.955 --> 00:03:52.390
Build trustworthy data at scale.

00:03:52.445 --> 00:03:54.970
Unify models across contexts.

00:03:55.025 --> 00:03:57.340
Ground representations in physics.

00:03:57.395 --> 00:04:00.020
Develop world models that guide action.

00:04:00.075 --> 00:04:01.920
Test capabilities together.

00:04:01.975 --> 00:04:05.740
And make efficient, modular systems
people can deploy.

00:04:07.665 --> 00:04:12.060
For artificial intelligence
to be useful in our world,

00:04:12.115 --> 00:04:16.650
it needs to understand
how we move, relate, and act.

00:04:19.795 --> 00:04:21.970
Our survey is a living map.

00:04:22.025 --> 00:04:26.430
Read the paper,
explore our interactive project page,

00:04:26.485 --> 00:04:30.820
and join Human-Centric AI Resources
on GitHub

00:04:30.875 --> 00:04:33.430
to help shape what comes next.
`,
  zh: `WEBVTT

00:00:00.725 --> 00:00:04.200
看一个人，你能看到面孔、

00:00:04.255 --> 00:00:07.090
姿态，以及身体在空间中的位置。

00:00:07.145 --> 00:00:12.900
观察一个人的动作，
就能逐渐看出他的意图。

00:00:12.955 --> 00:00:14.990
要与人协同行动，

00:00:15.045 --> 00:00:19.150
机器就得预判环境会如何变化。

00:00:19.205 --> 00:00:21.870
这篇综述梳理了基础模型时代，

00:00:21.925 --> 00:00:25.610
人工智能从看见人到在人类世界中行动的

00:00:25.665 --> 00:00:28.090
这段历程。

00:00:28.145 --> 00:00:31.360
早期系统依靠手工设计的特征。

00:00:31.415 --> 00:00:35.000
深度学习让我们能针对特定任务训练网络。

00:00:35.055 --> 00:00:37.010
如今，借助大规模预训练，

00:00:37.065 --> 00:00:40.600
同一个模型就能处理语言、图像和视频。

00:00:40.655 --> 00:00:43.220
我们回顾了 392 篇论文，

00:00:43.275 --> 00:00:47.030
涵盖顶级会议、期刊和预印本平台。

00:00:47.085 --> 00:00:51.100
视觉、图形学、传感、语音与机器人领域的

00:00:51.155 --> 00:00:54.250
研究者常用同一个词表达不同概念。

00:00:54.305 --> 00:00:58.130
当一个模型既能描述动作，又能生成动作，

00:00:58.185 --> 00:01:01.990
该怎么归类？按任务，还是按模态？

00:01:02.045 --> 00:01:03.770
我们换个角度来问。

00:01:03.825 --> 00:01:07.110
模型主要刻画的是人的哪种情境？

00:01:07.165 --> 00:01:12.070
我们的框架从三个视角
串联起人类情境的六个层次。

00:01:12.125 --> 00:01:16.630
作为可观察的对象，
人有视觉外观，也有空间几何结构。

00:01:16.685 --> 00:01:21.090
作为动态的行动者，
我们会运动，也会与周围环境互动。

00:01:21.145 --> 00:01:25.650
作为身处情境的智能体，
我们能预判变化并据此行动。

00:01:25.705 --> 00:01:28.390
我们比较了论文标题中的关键词。

00:01:28.445 --> 00:01:30.650
在我们测试的每个阈值下，

00:01:30.705 --> 00:01:34.060
这六个层次间的关键词重合度都最低。

00:01:34.115 --> 00:01:38.060
一张图像就能揭示身体部位、
深度和表面朝向。

00:01:38.115 --> 00:01:42.020
换个角度，还能认出同一个人吗？

00:01:42.075 --> 00:01:46.100
能展示换一身衣服的效果吗？

00:01:46.155 --> 00:01:47.810
几何建模更进一步。

00:01:47.865 --> 00:01:52.080
我们能够在三维空间
重建人体形状和姿态。

00:01:52.135 --> 00:01:53.920
有了数字人，

00:01:53.975 --> 00:01:58.070
我们就能从新的视角渲染这个人。

00:01:58.125 --> 00:02:02.080
一句文字提示就能让舞者动起来。

00:02:02.135 --> 00:02:06.120
模型还能解释一个人在做什么，

00:02:06.175 --> 00:02:10.090
也能将表演者的动作迁移到另一个角色上。

00:02:10.145 --> 00:02:14.060
要理解交互，先看人如何使用日常物品。

00:02:14.115 --> 00:02:18.070
房间的布局也会影响人的动作。

00:02:18.125 --> 00:02:22.090
一个人做出手势，另一个人就会回应。

00:02:22.145 --> 00:02:24.350
世界模型能够生成

00:02:24.405 --> 00:02:28.040
我们在场景中移动时可能看到的画面。

00:02:28.095 --> 00:02:31.700
通过预测动作的后果，

00:02:31.755 --> 00:02:33.990
模型可以帮助我们规划抓取动作。

00:02:34.045 --> 00:02:36.220
要在物理世界中行动，

00:02:36.275 --> 00:02:40.050
人形机器人需要协调全身动作。

00:02:40.105 --> 00:02:41.990
通过观察人们如何工作，

00:02:42.045 --> 00:02:46.070
机器人可以学会独立操作物体。

00:02:46.125 --> 00:02:50.210
纵观这六个层次，我们梳理了五类信号，

00:02:50.265 --> 00:02:54.220
从图像和人体测量数据，到无线电波和语音。

00:02:54.275 --> 00:02:57.370
四种架构中，有的直接映射输入，

00:02:57.425 --> 00:03:01.260
有的构建序列或逐步优化样本，
还有的结合了这些方法。

00:03:01.315 --> 00:03:06.080
我们比较了七种训练机制和五种推理策略。

00:03:06.135 --> 00:03:11.080
这 236 篇方法论文的研究重点
发生了怎样的变化？

00:03:11.435 --> 00:03:15.430
聚焦视觉外观的论文占比
从接近三分之一

00:03:15.485 --> 00:03:17.260
降至不足 5%。

00:03:17.315 --> 00:03:21.990
交互建模的占比升至原来的近四倍。

00:03:22.045 --> 00:03:25.570
世界模拟与具身能动性的合计占比，

00:03:25.625 --> 00:03:29.160
从十分之一升至三分之一。

00:03:29.215 --> 00:03:32.710
再加上交互建模，三类合计占比过半。

00:03:32.765 --> 00:03:37.740
2026 年 1 至 8 月的 105 篇论文中，
这三类就占了 57 篇。

00:03:38.185 --> 00:03:40.330
我们还将 164 篇

00:03:40.395 --> 00:03:44.650
数据集与基准论文分为四类，

00:03:44.705 --> 00:03:48.310
并比较了衡量进展的五种方式。

00:03:48.365 --> 00:03:49.900
我们提出六个研究重点。

00:03:49.955 --> 00:03:52.390
大规模构建可信数据。

00:03:52.445 --> 00:03:54.970
构建跨情境的统一模型。

00:03:55.025 --> 00:03:57.340
让表征遵循物理规律。

00:03:57.395 --> 00:04:00.020
开发能指导行动的世界模型。

00:04:00.075 --> 00:04:01.920
综合评估多种能力。

00:04:01.975 --> 00:04:05.740
打造高效、模块化且可实际部署的系统。

00:04:07.665 --> 00:04:12.060
人工智能要在现实世界中发挥作用，

00:04:12.115 --> 00:04:16.650
就得理解人如何运动、交往和行动。

00:04:19.795 --> 00:04:21.970
这篇综述是一幅不断更新的地图。

00:04:22.025 --> 00:04:26.430
欢迎阅读论文，探索交互式项目主页，

00:04:26.485 --> 00:04:30.820
并加入 GitHub 上的
Human-Centric AI Resources，

00:04:30.875 --> 00:04:33.430
一起开拓这个领域的未来。
`
};
