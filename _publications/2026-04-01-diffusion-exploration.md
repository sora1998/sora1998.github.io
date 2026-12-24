---
title: "Locally Confident, Globally Stuck: The Quality-Exploration Dilemma in Diffusion Language Models"
collection: publications
category: conferences
permalink: /publication/2026-diffusion-exploration
date: 2026-04-01
venue: "COLM 2026"
venue_source: "https://colm.eventhosts.cc/Conferences/2026/AcceptedPapers"
paperurl: "https://openreview.net/forum?id=yRzYJwEOYk"
short_title: "Locally Confident, Globally Stuck"
summary: "Explaining the quality–exploration trade-off in diffusion language models and improving it with a lookahead-corrected Metropolis–Hastings sampler."
topic: "Reasoning & Reliability"
selected: true
authors:
  - Liancheng Fang
  - Aiwei Liu
  - Henry Peng Zou
  - Yankai Chen
  - Enze Ma
  - Leyi Pan
  - Chunyu Miao
  - Wei-Chieh Huang
  - Xue Liu
  - Philip S. Yu
figure:
  image: "2026-diffusion-exploration-fig1.png"
  width: 1801
  height: 598
  number: 1
  source: "https://arxiv.org/pdf/2604.00375v1#page=1"
  alt: "Pass@k curves rise at different rates. Confidence remasking starts above random remasking but levels off earlier."
  caption: "Confidence remasking does well on the first try. Random remasking overtakes it as the model gets more attempts."
---

### Overview

Low-confidence remasking can improve individual answers from diffusion language models while narrowing the range of reasoning paths they explore. This work explains that trade-off and develops an Independent Metropolis–Hastings sampler to balance generation quality with diversity. Experiments evaluate mathematical reasoning and code generation across MATH500, AIME24/25, HumanEval, and MBPP.

{% include paper-figure.html %}

### Resources

- [arXiv](https://arxiv.org/abs/2604.00375)
- [COLM 2026 paper · OpenReview](https://openreview.net/forum?id=yRzYJwEOYk)
