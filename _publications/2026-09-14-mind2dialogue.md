---
title: "Mind2Dialogue: Training Human-Aware Language Models through Shared-State User Simulation"
collection: publications
category: conferences
permalink: /publication/2026-mind2dialogue
date: 2026-09-14
publication_year: "2027"
venue: "ICLR 2027 · Accepted"
venue_source: "https://wannabeyourfriend.github.io/mind2dialogue/"
paperurl: "https://arxiv.org/abs/2609.15972"
codeurl: "https://github.com/wannabeyourfriend/mind2dialogue"
projecturl: "https://wannabeyourfriend.github.io/mind2dialogue/"
short_title: "Mind2Dialogue"
summary: "A user simulator shares its evolving mental state with a teacher model. The student learns from the teacher’s replies using only the user’s persona and dialogue history."
topic: "AI Agents"
selected: true
authors:
  - Zixuan Wang
  - Yufan Zhou
  - Jinzhou Tang
  - Xinle Yu
  - Chengjun Wu
  - Lyumanshan Ye
  - Zhaoxiang Feng
  - Letian Peng
  - Adyasha Patra
  - Fan Bai
  - Enze Ma
  - Zhengding Hu
  - Jianyang Gu
  - Zhao Wang
  - Yufei Ding
  - Jingbo Shang
  - Tianmin Shu
  - Zhiting Hu
  - Zhen Wang
figure:
  image: "2026-mind2dialogue-fig2.png"
  width: 1801
  height: 928
  number: 2
  source: "https://arxiv.org/pdf/2609.15972v3#page=4"
  alt: "A user simulator and an Oracle assistant share an evolving user state. The training pipeline creates separate views for the teacher and student."
  caption: "The teacher can see the user’s changing state. The student learns from the resulting conversation without seeing that state."
---

### Overview

**Mind2Dialogue** generates training conversations using a user simulator and an Oracle assistant that share an evolving simulated mental state. Models learn from the Oracle's responses while receiving only the user's persona and conversation history, without access to the simulated state. Evaluation covers personalization and reasoning about beliefs and actions.

{% include paper-figure.html %}

Accepted to **[ICLR 2027](https://wannabeyourfriend.github.io/mind2dialogue/)**. The paper was also accepted to the **BiAlign and [UserSim](https://usersim-workshop.github.io/) workshops at NeurIPS 2026** (non-archival).

### Resources

- [arXiv](https://arxiv.org/abs/2609.15972)
- [Code](https://github.com/wannabeyourfriend/mind2dialogue)
- [Project page](https://wannabeyourfriend.github.io/mind2dialogue/)
- [Dataset](https://huggingface.co/datasets/wannabeyourfriend-hf/mind2dialogue)
- [UserSim workshop paper](https://openreview.net/forum?id=6IlBv57syN)
