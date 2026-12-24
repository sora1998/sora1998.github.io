---
title: "Sycophancy Suppression Can Impair Rational Updating: Anti-Sycophancy Should Preserve the Ability to Update"
collection: publications
category: conferences
permalink: /publication/2026-sycophancy
date: 2026-08-27
venue: "Findings of EMNLP 2026"
paperurl: "https://aclanthology.org/2026.findings-emnlp.1208/"
codeurl: "https://github.com/dependentsign/sycophancy-rational-updating"
short_title: "Sycophancy & Rational Updating"
summary: "Anti-sycophancy interventions can also suppress evidence-based corrections; behavioral and mechanistic analyses expose this trade-off."
topic: "Reasoning & Reliability"
selected: true
authors:
  - Huanhuan Ma
  - Henry Peng Zou
  - Chengze Li
  - Enze Ma
  - Yunyue Su
  - Philip S. Yu
figure:
  image: "2026-sycophancy-fig1.png"
  width: 1036
  height: 783
  number: 1
  source: "https://aclanthology.org/2026.findings-emnlp.1208.pdf#page=1"
  alt: "In one exchange a model abandons a correct answer after a challenge. In another it corrects a wrong answer after seeing evidence."
  caption: "Both replies change. Only the second user gives the model evidence that warrants a correction."
---

### Overview

This work separates answer changes caused by unsupported user pressure from corrections justified by new evidence. A two-turn evaluation shows that reducing the former can also impair the latter across training-time and inference-time interventions. Mechanistic analyses identify overlapping internal components, motivating interventions that preserve evidence-based updating while reducing sycophancy.

{% include paper-figure.html %}

Published in **Findings of EMNLP 2026**, pages 25499–25515.

### Resources

- [Published paper · ACL Anthology](https://aclanthology.org/2026.findings-emnlp.1208/)
- [arXiv](https://arxiv.org/abs/2608.26511)
- [Code and data](https://github.com/dependentsign/sycophancy-rational-updating)
