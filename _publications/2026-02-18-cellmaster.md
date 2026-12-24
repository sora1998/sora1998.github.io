---
title: "CellMaster: Collaborative Cell Type Annotation in Single-Cell Analysis"
collection: publications
category: preprints
permalink: /publication/2026-cellmaster
date: 2026-02-12
venue: "arXiv 2026 · Preprint"
paperurl: "https://arxiv.org/abs/2602.13346"
codeurl: "https://github.com/AnonymousGym/CellMaster"
short_title: "CellMaster"
summary: "Zero-shot cell annotation through iterative biological hypothesis testing, with expert feedback to refine marker selection and cell identities."
topic: "AI for Science"
selected: false
authors:
  - Zhen Wang
  - Yiming Gao
  - Jieyuan Liu
  - Enze Ma
  - Jefferson Chen
  - Mark Antkowiak
  - Mengzhou Hu
  - JungHo Kong
  - Dexter Pratt
  - Zhiting Hu
  - Wei Wang
  - Trey Ideker
  - Eric P. Xing
figure:
  image: "2026-cellmaster-fig2.png"
  width: 1801
  height: 1393
  number: 2
  source: "https://arxiv.org/pdf/2602.13346v1#page=14"
  alt: "The CellMaster interface shows a gene expression plot, a cell cluster map, a chat panel, and a closer view of a selected cluster."
  caption: "A researcher can zoom in on a cluster, inspect the evidence for its label, and ask CellMaster to revise it."
---

### Overview

**CellMaster** uses an LLM's biological knowledge to annotate single-cell RNA-seq data without task-specific pretraining or a fixed marker database. It produces explanations that experts can inspect and refine, supporting collaboration on rare, ambiguous, and novel cell populations.

{% include paper-figure.html %}

Across nine datasets covering eight tissues, the paper reports a 7.1% accuracy improvement over the strongest baselines in automatic mode. Human feedback increases the reported advantage to 18.6%, with a 22.1% gain for subtype annotation.

### Resources

- [arXiv](https://arxiv.org/abs/2602.13346)
- [Code](https://github.com/AnonymousGym/CellMaster)
- [Web application](https://github.com/AnonymousGym/CellMaster-UI)
