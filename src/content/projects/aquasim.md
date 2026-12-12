---
title: AquaSim
category: Machine learning
summary: Three-dimensional reconstruction of coastal ocean fields with a topography-aware Transformer.
order: 20
featured: true
stack: [Python, PyTorch, NumPy, NetCDF]
links:
  - { label: Source on GitHub, url: "https://github.com/BlackDuomu/AquaSim" }
cover:
  src: /media/aquasim-depth.webp
  alt: Reconstructed Z50 coastal field map and regional box plots
  caption: "AquaSim reconstruction output for Z50: the depth at which cumulative positive apparent oxygen utilization reaches half the column total, integrated down to 1,000 m."
  width: 1200
  height: 496
gallery:
  - src: /media/aquasim-profiles.webp
    alt: Three vertical profile charts with uncertainty bands
    caption: Vertical profiles from the reconstruction analysis with confidence bands.
    width: 1200
    height: 507
workflow:
  - { title: Prepare the fields, details: "Build a unified gridded dataset from the source ocean fields and bathymetry." }
  - { title: Train on 3D patches, details: "Fit a Transformer with physics and topography terms in the training objective." }
  - { title: Evaluate and reconstruct, details: "Measure held-out error and generate regional maps and vertical profiles from the reconstructed fields." }
results:
  context: "Selected fine-tuning run, held-out patch evaluation. Errors are in normalized target space and aggregated over valid supervised values."
  metrics:
    - { label: RMSE, value: "0.1148" }
    - { label: MAE, value: "0.0787" }
    - { label: Evaluated values, value: "3,191,746" }
---

## The project

AquaSim reconstructs three-dimensional environmental fields in China's coastal seas. Its pipeline prepares gridded inputs, fits a model on spatial patches, evaluates the held-out split, and produces regional reconstruction outputs. Bathymetry helps define the wet domain and informs how the model learns near the seafloor.

## My contribution

In a team of three, I led data preparation and model implementation. I combined ocean observations with seafloor elevation data, normalized the variables and extracted 3D patches for training and validation. I used Optuna to tune the weights of the physical constraints and ran ablation experiments to see which terms helped.

## Comparing the models

We compared the model with ridge regression, 3D ConvMixer and mean interpolation. In our experiments, the model reduced RMSE by 39–51%, depending on the baseline. The metrics below describe one held-out evaluation in normalized units.

Our project received Second Prize in the Beijing undergraduate division of the 2026 National College Student Statistical Modeling Competition.
