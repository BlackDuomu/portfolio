---
title: War and Peace
category: Game development
summary: A solo C++ and Qt grand-strategy board game about territory, resources, and tactical decisions.
order: 30
featured: true
stack: [C++, Qt Widgets, CMake]
links:
  - { label: Source on GitHub, url: "https://github.com/BlackDuomu/War-and-Peace" }
cover:
  src: /media/war-and-peace-qt.webp
  alt: Hexagonal terrain and blue and red province borders in the Qt version of War and Peace
  caption: Map rendered by the Qt build, showing procedurally generated terrain and opposing territory borders.
  width: 1200
  height: 652
gallery:
  - src: /media/war-and-peace-map.webp
    alt: Early prototype board with blue and red territory outlines and a status bar
    caption: The earlier course prototype used color-coded province outlines to make territory ownership visible.
    width: 1200
    height: 707
workflow:
  - { title: Map and provinces, details: "Terrain generation and province state define the playable map." }
  - { title: Economy and movement, details: "Territory and resources shape where troops can move and expand." }
  - { title: Computer opponent, details: "A rules-based scoring system ranks actions for the opposing side." }
---

## The project

War and Peace is a desktop grand-strategy board game inspired by the Civilization series. Players occupy provinces, manage resources, and move armies on a generated map. The Qt version uses libnoise’s Perlin noise to shape the terrain. The computer opponent evaluates threats and selects actions based on the game state.

## My contribution

I developed the game independently in C++. I built the province and troop models, the rules and opponent logic, and the Qt Widgets interface. The two screenshots show how the board evolved from the early course prototype to the Qt version.
