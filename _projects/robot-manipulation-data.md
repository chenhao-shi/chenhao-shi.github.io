---
layout: research
lang: zh-CN
title_en: Training data for robot manipulation
preview: robot-manipulation-cover.webp
title: 机器人操作中的训练数据
description: 比较遥操作、仿真和人类视频在机器人操作学习中的作用。
importance: 1
---

一条真实遥操作示范，能用多少仿真轨迹替代？我们在三项机器人操作任务上用超过一万条轨迹训练 Diffusion Policy 和 π₀。就新场景中的泛化收益而言，约 8 条仿真轨迹相当于 1 条遥操作示范。加入人类视频对泛化的影响则因任务而异。

**论文** · *Teleoperation, Simulation, or Human Video? Data Utilization Law for Robot Manipulation*，CVPR 2026 Findings。石晨昊为第一作者。

[下载论文（CVF PDF）](https://openaccess.thecvf.com/content/CVPR2026F/papers/Shi_Teleoperation_Simulation_or_Human_Video_Data_Utilization_Law_for_Robot_CVPRF_2026_paper.pdf)

## 演示视频 {#demo-video}

<video class="img-fluid rounded" width="1920" height="1080" controls playsinline preload="metadata" aria-label="CVPR 2026 机器人操作研究演示视频">
  <source src="{{ '/assets/video/cvpr-2026-demo.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/video/cvpr-2026-demo.mp4' | relative_url }}">打开 MP4 视频</a>
</video>
