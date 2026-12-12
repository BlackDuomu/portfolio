---
title: BenCao
category: Machine learning
summary: Preparing a text corpus and evaluating a language model for traditional Chinese medicine.
order: 35
stack: [Python, LLM evaluation, Data preparation]
links:
  - { label: Read the preprint on arXiv, url: "https://arxiv.org/abs/2510.17415" }
---

## From documents to a text corpus

As a research assistant, I converted articles, reference texts and spreadsheets into plain text. I removed duplicate and blank pages, screened out unrelated material and kept the sources organized by category.

## How I evaluated responses

I wrote Python scripts to submit questions in batches and compare the answers with reference responses. When an answer was wrong, I checked whether the model had missed relevant information, misunderstood the question or returned an unexpected format. Grouping these cases helped the team decide what to investigate next.

## Preprint

I co-authored *BenCao: An Instruction-Tuned Large Language Model for Traditional Chinese Medicine* (arXiv, 2025).
