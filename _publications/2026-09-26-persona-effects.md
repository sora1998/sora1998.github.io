---
title: "How Far Do Persona Effects Generalize in Language Models?"
collection: publications
category: preprints
permalink: /publication/2026-persona-effects
date: 2026-09-26
venue: "arXiv 2026 · Preprint"
paperurl: "https://arxiv.org/abs/2609.32758"
# The code URL listed on arXiv returned HTTP 404 when checked on 2026-10-23.
short_title: "Persona Effects"
summary: "Persona effects can predict new responses yet transfer poorly across models and prompts; apparent transfer gains can come from target calibration."
topic: "Large Language Models"
selected: false
authors:
  - Yufan Zhou
  - Yuxuan Liu
  - Enze Ma
  - Lyumanshan Ye
  - Zhongqi Yue
  - Robin De Croon
  - Yucheng Jin
  - Katrien Verbert
  - Zhao Wang
figure:
  image: "2026-persona-effects-fig1.png"
  width: 1801
  height: 624
  number: 1
  source: "https://arxiv.org/pdf/2609.32758v1#page=2"
  alt: "A persona description feeds two models. Separate comparisons test new questions, prompt formats, and agreement with people’s survey answers."
  caption: "A persona may change a model’s answers consistently and still fail to predict how people answer the same questions."
---

### Overview

This study examines whether patterns learned from persona prompts predict responses to new questions and remain useful when the model or prompt changes. Across 57 attributes, three behavioral domains, and seven pairs of language models, predictable persona effects do not necessarily transfer reliably. The analysis separates transfer from gains due to calibration on the target setting.

{% include paper-figure.html %}

### Resources

- [arXiv](https://arxiv.org/abs/2609.32758)
