---
layout: default
title: 首页
permalink: /
description: 石晨昊的研究主页，关注具身智能、人形机器人模型与机器人数据。
---

<style>
  body:has(.research-home) > .container[role="main"],
  body:has(.research-home) .navbar .container {
    max-width: 1120px;
  }

  .research-home {
    --home-text: var(--global-text-color, #162127);
    --home-muted: var(--global-text-color-light, #59666b);
    --home-accent: var(--global-theme-color, #17657a);
    --home-rule: color-mix(in srgb, var(--home-text) 16%, transparent);
    --home-surface: color-mix(in srgb, var(--home-accent) 7%, var(--global-bg-color, #fff));
    font-family: "Avenir Next", "PingFang SC", "Segoe UI", system-ui, sans-serif;
  }

  .research-home a:focus-visible,
  .research-home summary:focus-visible,
  .research-home video:focus-visible {
    outline: 2px solid var(--home-accent);
    outline-offset: 4px;
  }

  .research-hero {
    padding: clamp(1.5rem, 4vw, 3.5rem);
    background: var(--home-surface);
    border: 1px solid var(--home-rule);
    border-radius: 1.25rem;
  }

  .research-hero h1 {
    margin: 0;
    font-size: clamp(2.6rem, 5.5vw, 5rem);
    font-weight: 650;
    letter-spacing: -0.055em;
    line-height: 1.02;
  }

  .research-hero .research-name-zh {
    display: block;
    margin-top: 0.4rem;
    color: var(--home-muted);
    font-size: clamp(1.1rem, 2.1vw, 1.65rem);
    font-weight: 500;
    letter-spacing: 0;
  }

  .research-intro {
    max-width: 44rem;
    margin-top: 1.05rem;
    font-size: 1.06rem;
    line-height: 1.8;
  }

  .research-intro p {
    margin: 0;
  }

  .research-intro p + p {
    margin-top: 0.55rem;
  }

  .research-scholar {
    margin: 0.95rem 0 0;
    font-size: 0.92rem;
    font-weight: 650;
  }

  .research-bio {
    max-width: 44rem;
    margin-top: 0.8rem;
    font-size: 0.92rem;
  }

  .research-bio summary {
    width: fit-content;
    color: var(--home-muted);
    cursor: pointer;
  }

  .research-bio p {
    margin: 0.45rem 0 0;
    line-height: 1.6;
  }

  .research-experience,
  .research-selected {
    margin-top: clamp(2.3rem, 5vw, 4rem);
    scroll-margin-top: 5rem;
  }

  .research-section-header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.5rem 1rem;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid var(--home-rule);
  }

  .research-section-header h2 {
    margin: 0;
    font-size: clamp(1.65rem, 3.3vw, 2.5rem);
    font-weight: 650;
    letter-spacing: -0.045em;
  }

  .research-section-header h2 span {
    margin-left: 0.45rem;
    color: var(--home-muted);
    font-size: 0.55em;
    font-weight: 500;
    letter-spacing: 0;
  }

  .research-section-header a {
    font-size: 0.94rem;
    font-weight: 650;
  }

  .research-experience-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .research-experience-list li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 0.3rem 1.5rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--home-rule);
  }

  .research-experience-list h3 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 650;
  }

  .research-experience-list p {
    margin: 0.25rem 0 0;
    line-height: 1.55;
  }

  .research-experience-date {
    color: var(--home-muted);
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
  }

  .research-selected .publications,
  .research-selected .bibliography {
    margin: 0;
    padding: 0;
  }

  .research-selected .bibliography > li {
    margin: 0;
    padding: 1.15rem 0;
    border-bottom: 1px solid var(--home-rule);
  }

  .research-selected .bibliography > li > .row {
    display: grid;
    grid-template-columns: minmax(9rem, 13.5rem) minmax(0, 1fr);
    align-items: center;
    gap: 1.4rem;
    margin: 0;
  }

  .research-selected .bibliography > li > .row > div {
    min-width: 0;
    width: auto;
    max-width: none;
    padding: 0;
  }

  .research-selected .bibliography .abbr {
    margin: 0;
  }

  .research-selected .bibliography .abbr abbr {
    width: fit-content !important;
    margin: 0 0 0.4rem;
    font-size: 0.78rem;
    font-weight: 650;
  }

  .research-selected .bibliography .abbr figure {
    width: 100%;
    margin: 0;
  }

  .research-selected .bibliography .preview {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border: 1px solid var(--home-rule);
    border-radius: 0.6rem;
    box-shadow: none;
  }

  .research-selected .bibliography .title {
    font-size: 1.12rem;
    font-weight: 650;
    line-height: 1.4;
  }

  .research-selected .bibliography .author,
  .research-selected .bibliography .periodical {
    margin-top: 0.22rem;
    line-height: 1.45;
  }

  @media (max-width: 690px) {
    .research-experience-list li {
      grid-template-columns: minmax(0, 1fr);
    }

    .research-selected .bibliography > li > .row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.6rem;
    }

    .research-selected .bibliography .abbr {
      max-width: 21rem;
    }
  }
</style>

<div class="research-home">
  <section class="research-hero" aria-labelledby="research-name">
    <h1 id="research-name"><span lang="en">Chenhao Shi</span><span class="research-name-zh">石晨昊</span></h1>
    <div class="research-intro">
      <p>我目前在 <strong lang="en">Current Robotics</strong> 从事具身智能研究，主要关注人形机器人模型和机器人数据。</p>
      <p>我于 2026 年获<strong>华东师范大学计算机技术硕士学位</strong>。硕士期间，我在<strong>机器智能与视觉（<span lang="en">Machine Intelligence and Vision, MIV</span>）实验室</strong>研究具身智能与多模态学习，师从张桂戌教授和方发明教授。</p>
    </div>
    <p class="research-scholar"><a lang="en" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a></p>
    <details class="research-bio" lang="en">
      <summary>English Bio</summary>
      <p>I work on embodied AI at Current Robotics, focusing on humanoid robot models and robot data.</p>
      <p>I received my master’s degree in Computer Technology from East China Normal University in 2026. At the Machine Intelligence and Vision (MIV) Lab, I studied embodied AI and multimodal learning under the supervision of Professors Guixu Zhang and Faming Fang.</p>
    </details>
  </section>

  <section class="research-experience" aria-labelledby="research-work">
    <header class="research-section-header">
      <h2 id="research-work">工作经历 <span lang="en">Experience</span></h2>
    </header>
    <ul class="research-experience-list" role="list">
      <li>
        <div>
          <h3 lang="en">Current Robotics</h3>
          <p>具身智能研究，聚焦人形机器人模型与机器人数据</p>
        </div>
        <span class="research-experience-date">目前</span>
      </li>
      <li>
        <div>
          <h3>美的 AI 研究院</h3>
          <p>具身智能算法研究，探索不同来源的机器人数据如何影响机器人操作学习</p>
        </div>
        <span class="research-experience-date"><time datetime="2025-04">2025.04</time>–<time datetime="2026-01">2026.01</time></span>
      </li>
    </ul>
  </section>

  <section id="selected-publications" class="research-selected" aria-labelledby="research-papers">
    <header class="research-section-header">
      <h2 id="research-papers" lang="en">Selected Publications</h2>
      <a href="{{ '/publications/' | relative_url }}">全部论文</a>
    </header>
    {% include selected_papers.liquid %}
  </section>
</div>
