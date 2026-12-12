---
title: MySport
category: Machine learning
summary: A tennis swing analysis system combining video pose landmarks and wrist-worn motion data.
order: 10
featured: true
stack: [PyTorch, Kotlin, Spring Boot, FastAPI, ArkTS]
links:
  - { label: Wearable app on GitHub, url: "https://github.com/BlackDuomu/MySport" }
  - { label: Research code on GitHub, url: "https://github.com/BlackDuomu/Posture-Recognition" }
cover:
  src: /media/mysport-interface.webp
  alt: MySport Android training home and completed analysis report screens
  caption: Android prototype screens showing the training entry point and a completed analysis report.
  width: 1200
  height: 720
architecture:
  - title: Multimodal research pipeline
    stages:
      - { title: "Phone video + wrist IMU", details: "Phone video supplies pose landmarks. An ArkTS watch app records motion data." }
      - { title: "Aligned clips", details: "Match and segment pose and IMU sequences into paired swing windows." }
      - { title: "Multimodal Transformer", details: "Fuse pose and IMU encodings and predict stroke family, action, and quality." }
  - title: Deployed video inference prototype
    stages:
      - { title: "Android client", details: "Capture or import video, submit analysis, and display the completed report." }
      - { title: "Spring Boot service", details: "Store media and analysis jobs, then dispatch video to the model service." }
      - { title: "FastAPI + PyTorch", details: "Run inference with a loaded model checkpoint and return structured predictions." }
results:
  context: "Prototype report, tennis swing classification. Strict joint accuracy requires the stroke family, action subtype, and quality label to all be correct. The subject-held-out split trained on one participant and evaluated on the other."
  metrics:
    - { label: Random split, value: "69.4%" }
    - { label: Subject-held-out split, value: "40.6%" }
---

## The project

MySport started with a practical question: can a smartphone and a wrist sensor provide structured feedback on tennis swings? The research pipeline pairs video pose landmarks with wrist IMU sequences. The later Android prototype covers video capture, analysis submission, progress, and report review. Its packaged inference path runs on video through a Spring Boot and FastAPI service pair.

## My contribution

I led a five-person team and organized data collection with more than 50 volunteers. I developed the HarmonyOS watch app, aligned the wrist signals with video clips and helped design the dual-stream Transformer. I also worked on the Android client and connected the Spring Boot backend to the FastAPI inference service.

The project won First Prize in the Innovation Track of BJUT’s 2025 Huawei ICT Competition campus selection.

## Testing on a new player

The random split gave us 69.4% joint accuracy. In a separate test, we trained on one player and evaluated on another. Accuracy dropped to 40.6%. That result changed how I read the first score. It told me little about what a new player could expect from the app.
