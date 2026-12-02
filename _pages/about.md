---
layout: default
title: 首页
permalink: /
description: 石晨昊的研究主页，关注具身智能、机器人数据与视觉。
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
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3.75rem);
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

  .research-affiliation {
    margin: 1.05rem 0 0.65rem;
    color: var(--home-accent);
    font-size: 0.94rem;
    font-weight: 650;
  }

  .research-intro {
    margin: 0;
    font-size: 1.06rem;
    line-height: 1.8;
  }

  .research-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem 1.1rem;
    margin: 0.95rem 0 0;
    font-size: 0.92rem;
    font-weight: 650;
  }

  .research-bio {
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

  .research-hero figure {
    margin: 0;
  }

  .research-hero figure a {
    display: block;
    border-radius: 0.8rem;
  }

  .research-hero img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 0.8rem;
  }

  .research-hero figcaption {
    margin-top: 0.6rem;
    color: var(--home-muted);
    font-size: 0.875rem;
  }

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

  .research-section-header a {
    font-size: 0.94rem;
    font-weight: 650;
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
    .research-hero {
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
    <div>
      <h1 id="research-name"><span lang="en">Chenhao Shi</span><span class="research-name-zh">石晨昊</span></h1>
      <p class="research-affiliation" lang="en">Current Robotics · East China Normal University</p>
      <p class="research-intro">我研究<strong>具身智能与机器人数据</strong>，关注如何用不同来源的训练数据，让机器人学会操作并把能力迁移到新环境。</p>
      <div class="research-links">
        <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a>
        <a href="#selected-publications">精选论文</a>
        <a href="{{ '/projects/' | relative_url }}">研究项目</a>
      </div>
      <details class="research-bio">
        <summary lang="en">English bio</summary>
        <p lang="en">I work on embodied AI and robot data, studying how different sources of training data support robot manipulation and generalization.</p>
      </details>
    </div>
    <figure>
      <a href="{{ '/projects/robot-manipulation-data/#demo-video' | relative_url }}" aria-label="观看完整的 CVPR 2026 机器人操作演示">
        <img src="{{ '/assets/img/publication_preview/robot-manipulation-cover.webp' | relative_url }}" width="960" height="540" alt="双臂机器人在桌面上同时抓取两个瓶子">
      </a>
      <figcaption>CVPR 2026 Findings · 双臂机器人操作演示</figcaption>
    </figure>
  </section>

  <section id="selected-publications" class="research-selected" aria-labelledby="research-papers">
    <header class="research-section-header">
      <h2 id="research-papers" lang="en">Selected Publications</h2>
      <a href="{{ '/publications/' | relative_url }}">全部论文</a>
    </header>
    {% include selected_papers.liquid %}
  </section>
</div>
