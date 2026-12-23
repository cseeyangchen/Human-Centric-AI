# Film credits

## Human-Centric Intelligence in the Era of Foundation Models: A Survey

*Transactions on Machine Learning Research*, December 2026

[Paper and reviews](https://openreview.net/forum?id=JtXXgOONCX) · [arXiv 2608.18184](https://arxiv.org/abs/2608.18184) · [Project website](https://cseeyangchen.github.io/Human-Centric-AI/homepage/) · [Human-Centric AI Resources](https://github.com/cseeyangchen/Human-Centric-AI)

Yang Chen<sup>1,†</sup> · Tianqi Wang<sup>1</sup> · Xiaorui Jiang<sup>1</sup> · Yilei Man<sup>1</sup> · Yihua Shao<sup>1</sup> · Mengyuan Liu<sup>2</sup> · Zhi Chen<sup>3</sup> · Xiaofeng Cao<sup>4</sup> · Qibin Zhao<sup>5</sup> · Chi Harold Liu<sup>6</sup> · Albert Y. Zomaya<sup>7</sup> · Nicu Sebe<sup>8</sup> · Jingren Zhou<sup>9</sup> · Dacheng Tao<sup>10</sup> · Song Guo<sup>11</sup> · Jingcai Guo<sup>1,†,‡</sup>

† Project Lead   ·   ‡ Corresponding Author

1. The Hong Kong Polytechnic University
2. Peking University
3. University of Southern Queensland
4. Tongji University
5. RIKEN Center for Advanced Intelligence Project
6. Beijing Institute of Technology
7. The University of Sydney
8. University of Trento
9. Alibaba Group
10. Nanyang Technological University
11. Hong Kong University of Science and Technology

## Survey and data

The film follows the camera-ready TMLR survey. The [survey overview](https://cseeyangchen.github.io/Human-Centric-AI/homepage/#overview) presents annual counts, shares, and title vocabulary. The underlying sources are the supplied October 30 literature snapshot, planning JSON, paper figures, figure deck and LaTeX section headings.

- **00:28–01:02** · Sections 1 and 2.1 and Figure 2c–d. Of 392 unique papers, 236 contribute methods and 164 contribute datasets or benchmarks. Eight have both roles. The silhouette retains the 1,039 title terms and the original layout from the authors’ word cloud.
- **00:54 and 01:25** · Figure 2a compares the mean pairwise overlap of the top 10, 15, 20 and 25 title words in each category. The six context levels have the least overlap at each of these cutoffs. This comparison concerns the vocabulary of the surveyed titles.
- **01:02–01:34** · Section 2.2 and Figure 3 define the three perspectives and six levels. Sections 4–6 supply the fifteen subcategory names below.
- **02:46–03:06** · Section 3 and Figures 5–6 describe five families of input signals, four architectural approaches, seven training mechanisms and five inference strategies.
- **03:06–03:38** · Figure 2b assigns each method paper to its primary level. The ribbons connect annual compositions. Annual totals are 19 in 2024, 112 in 2025 and 105 in January–August 2026. The combined share of Interaction Modeling, World Simulation and Embodied Agency rises from 3/19 to 44/112 to 57/105. The percentages use unrounded counts. The 50% threshold refers to these surveyed methods.
- **03:38–04:07** · Section 7 gives the four resource families and five metric families. The six titles that follow reproduce the headings of Sections 8.1–8.6.

## Project artwork and motion design

The survey team supplied the character holding the AI tablet in `human_ai_logo.png`. The [project homepage](https://cseeyangchen.github.io/Human-Centric-AI/homepage/) supplies the artwork for the cover, opening, taxonomy and final character sequence. The film reframes the illustrations on ivory paper, animates their scale and position, and adds the level names and progress indicator.

[Observable Subjects](https://cseeyangchen.github.io/Human-Centric-AI/assets/hero-context-stage-1.webp) · [Dynamic Actors](https://cseeyangchen.github.io/Human-Centric-AI/assets/hero-context-stage-2.webp) · [Situated Agents](https://cseeyangchen.github.io/Human-Centric-AI/assets/hero-context-stage-3.webp) · [Full Context Spectrum](https://cseeyangchen.github.io/Human-Centric-AI/assets/hero-context-stage-4-v2.webp)

Level icons from the project site include [Visual Appearance](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/visual-appearance.png) · [Spatial Geometry](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/spatial-geometry.png) · [Kinematic Dynamics](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/kinematic-dynamics.png) · [Interaction Modeling](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/interaction-modeling.png) · [World Simulation](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/world-simulation.png) · [Embodied Agency](https://cseeyangchen.github.io/Human-Centric-AI/assets/level-icons/embodied-agency.png).

## Research demonstrations

The clips and figures below are published examples from the cited authors. They illustrate what each subcategory studies. No independent benchmark or model execution was performed for this film. Original research examples include real footage, renderings, simulated environments and outputs produced by the cited models. All excerpts are silent under the film’s narration and music. Film timecodes identify the start and end of each example.

### 4.1 · Visual Appearance

**01:34–01:38 · Generalist Human Perception**  
Sapiens2 · Khirodkar et al. (2026)  
Survey Fig. 7, visual_appearance.pdf and figures.pptx slide 8, images 109–110. Original method [Sapiens2](https://github.com/facebookresearch/sapiens2), ICLR 2026.

The four source panels show a portrait, body-part parsing, depth and surface normals. The portrait and parsing overlay are color graded. Depth uses a terracotta scale and normals use a plaster shading treatment. The figure shows results from Khirodkar, Wen, Martinez, Dong, Su and Saito.

**01:38–01:42 · Discriminative Identity Understanding**  
ChatReID · Niu et al. (2025)  
[ChatReID, ICCV 2025, Fig. 2(c)](https://openaccess.thecvf.com/content/ICCV2025/papers/Niu_ChatReID_Open-ended_Interactive_Person_Retrieval_via_Hierarchical_Progressive_Tuning_for_ICCV_2025_paper.pdf), also reproduced in survey Fig. 7 and figures.pptx slide 8, image 108.

The six published, low-resolution pedestrian crops retain the original order. The reveal highlights the fifth gallery image, the standard person re-identification match reported by the authors.

**01:42–01:46 · Controllable Human Generation**  
Voost · Lee & Kwak (2025)  
[Voost](https://nxnai.github.io/Voost/), SIGGRAPH Asia 2025. Official [virtual try-on sample 1](https://nxnai.github.io/Voost/static/images/samples/vton/sample1.jpg).

The input person, garment and generated try-on result are separate crops of the same published demonstration. The output is a model prediction.

### 4.2 · Spatial Geometry

**01:46–01:52 · Structured Geometry Modeling**  
PEAR · Wu et al. (2026a)  
[PEAR](https://wujh2001.github.io/PEAR/), SIGGRAPH 2026. Official [gymnastics demonstration](https://wujh2001.github.io/PEAR/static/videos/cam13.mp4).

A centered excerpt from 2.5 to 8.5 seconds preserves the authors’ recovered body mesh over the gymnastics floor.

**01:52–01:58 · Renderable Avatar Modeling**  
HumanNOVA · Hu et al. (2026)  
[HumanNOVA](https://HumanNOVA.github.io/), CVPR 2026. Official qualitative results [10 input](https://HumanNOVA.github.io/media/results/10.png), [10 render](https://HumanNOVA.github.io/media/results/10.mp4), [12 input](https://HumanNOVA.github.io/media/results/12.png) and [12 render](https://HumanNOVA.github.io/media/results/12.mp4).

Two single images appear beside their corresponding 3D avatar turntables. Each 2.4-second turntable plays over three seconds, with a brief dissolve between the pairs.

### 5.1 · Kinematic Dynamics

**01:58–02:02 · Scalable Motion Modeling**  
Kimodo · Rempe et al. (2026)  
[Kimodo](https://research.nvidia.com/labs/sil/projects/kimodo/), 2026. Official [SOMA text-to-motion ballet example](https://research.nvidia.com/labs/sil/projects/kimodo/assets/videos/soma_text_dance1.mp4).

The first four seconds follow the model’s turning dancer. The neutral perspective grid is keyed to white. The on-screen caption condenses the project’s movement prompt.

**02:02–02:06 · Human Action Understanding**  
MotionLLM · Chen et al. (2025c)  
[MotionLLM](https://lhchen.top/MotionLLM/), TPAMI 2025. Official [Direction video](https://lhchen.top/MotionLLM/assets/img/video/direction.mp4) and companion question and answer.

The walking sequence plays at twice its recorded speed. The condensed question and answer preserve the project’s identification of a circular path.

**02:06–02:10 · Human Video Animation**  
Wan-Animate · Cheng et al. (2025)  
[Wan-Animate](https://humanaigc.github.io/wan-animate/), 2025. Official [Dynamic Motion and Camera, example resfull6](https://humanaigc.github.io/wan-animate/content/aa/act/resfull6.mp4).

The driving dance and stylized meadow animation share the same timing, with a 3.6-second excerpt from 0.09 seconds played over four seconds. The original performance inset now appears at left, with the adjacent grass extended into its former corner. The studio lettering belongs to the original performance backdrop. For a moment, the top edge of the original inset crops the performer’s hair.

### 5.2 · Interaction Modeling

**02:10–02:14 · Human-Object Interaction**  
HOI-PAGE · Li & Dai (2025)  
[Project page](https://craigleili.github.io/projects/hoipage/) · [Original video](https://craigleili.github.io/vid/2026-hoipage-ours_spmo.mp4)

Survey Table 3, Li & Dai (2025), arXiv:2506.07209, later published at ICML 2026. The authors’ single-person, multi-object results show cycling with an umbrella and playing a harp. The film pairs two cropped examples, tracks the bicycle and slows the excerpt to 0.728×.

**02:14–02:18 · Human-Scene Interaction**  
FunHSI · Liu et al. (2026c)  
[Project page](https://jliu4ai.github.io/projects/funhsi/) · [Original video](https://jliu4ai.github.io/projects/funhsi/assets/video/blender_scenefun3d_008.mp4)

Survey Table 3, Liu et al. (2026c). The original SceneFun3D turntable shows a person adjusting a radiator. The film uses a four-second excerpt across the loop seam, with the empty scan background matted to white.

**02:18–02:22 · Social Interaction**  
MoLaM · Park et al. (2025a)  
[Project page](https://vim-motion-language.github.io/) · [Source motion](https://vim-motion-language.github.io/assets/samples/react/5/temp_crop.mp4) · [Generated response](https://vim-motion-language.github.io/assets/samples/react/5/res_crop.mp4)

Survey Table 3, Park et al. (2025a), ICCV. The film pairs the project’s source motion with its corresponding generated response to a bow. Both views run at 0.779× with new labels. The website lists CC BY-SA 4.0 at [Creative Commons](https://creativecommons.org/licenses/by-sa/4.0/). The paired and retimed MoLaM excerpt is shared under that same license.

### 6.1 · World Simulation

**02:22–02:28 · Human-Centered World Generation**  
Generated Reality · Xie et al. (2026)  
[Project page](https://codeysun.github.io/generated-reality/) · [Original video](https://codeysun.github.io/generated-reality/static/videos/cat.mp4)

Survey Table 4, Xie et al. (2026). This first-person cat interaction is a generated research result from the authors’ interactive world simulation project. The film crops the source and plays it at 0.895×.

**02:28–02:34 · Actionable World Planning**  
DexWM · Goswami et al. (2026)  
[Project page](https://raktimgg.github.io/dexwm/) · [Original video](https://raktimgg.github.io/dexwm/assets/real_examples/coffee_6.mp4)

Survey Table 4, Goswami et al. (2026). Goal-directed manipulation in a real robot experiment. The film recomposes and labels the original goal image, head camera and external camera A in sync, beginning 1.38 seconds into the source.

### 6.2 · Embodied Agency

**02:34–02:40 · Generalist Humanoid Control**  
Humanoid-GPT · Qi et al. (2026b)  
[Project page](https://qizekun.github.io/Humanoid-GPT/) · [Original video](https://qizekun.github.io/Humanoid-GPT/videos/demo/wbst.mp4)

Survey Table 4, Qi et al. (2026b), CVPR. The official Webster flip demo shows whole-body control after skill-specific fine-tuning. The film crops the sides and converts HLG to SDR, starting 1.94 seconds into the clip.

**02:40–02:46 · Human-to-Agent Skill Transfer**  
EgoScale · Zheng et al. (2026)  
[Project page](https://research.nvidia.com/labs/gear/egoscale/) · [Original video](https://research.nvidia.com/labs/gear/egoscale/videos/shirt_8x.mp4)

Survey Table 4, Zheng et al. (2026). This autonomous shirt-rolling policy illustrates dexterous manipulation after pretraining on human videos. The film crops the source from 0.47 seconds and labels the project’s original 8× playback speed.

## Production and sound

The authors supplied the direction, academic materials, brand and revision brief. OpenAI Codex prepared the narration script, Simplified Chinese translation, motion graphics, edit, music mix and player. The visual design uses procedural linen, custom Canvas graphics, Baskerville and Helvetica Neue. The package contains no font files.

OpenAI Sound produced the single male AI narrator, the original chamber score and the paper sounds. The film combines recordings continued from the same male voice with retained lines from that recording, including the closing invitation. The authors did not perform the narration. Felt piano, cello and upper strings accompany the voice. The mix uses dialogue leveling and gentle music ducking. FFmpeg encoded the video and stereo audio. Both versions measure −16.2 LUFS integrated.

## Source permissions

The source links document provenance and edits. Rights to the underlying research footage, images and artwork remain with their respective creators. Permission for public redistribution of every third-party excerpt has not been independently confirmed. Review individual source terms before public release.
