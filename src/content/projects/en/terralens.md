---
title: TerraLens
tagline: Land-cover maps from satellite imagery, with explanations and calibrated confidence, validated on real scenes, not just a benchmark.
kind: personal
status: completed
year: 2026
tags: [MLOps, Research]
featured: true
order: 3
cover: ../../../assets/projects/terralens-map.png
coverAlt: TerraLens mapping Friedrichshafen and Lake Constance from a real Sentinel-2 scene into ten land-cover classes.
plain:
  what: "Turns satellite pictures into maps of forests, fields, homes and water, and says how sure it is."
  why: "The pictures are free, but someone has to turn them into numbers. And a map that looks confident can still be wrong."
  built: "Give it a satellite picture. You get a coloured map, the area of each kind of land, and a layer that shows where the AI is not sure."
  proof: "It named 3,986 of 4,050 test pictures correctly, none of which it had seen before. We also tried it on two real places, in Germany and Italy, because a good test score is not enough."
problem: >-
  Planners, insurers and NGOs need to know where forests, farmland, towns and water are, and how that changes. The
  satellite data is free, but turning it into numbers people trust is slow, and "black-box" models that look perfect
  on a benchmark often fail on real scenes.
solution: >-
  A deployable land-cover service: a model chosen by external validation against ESA WorldCover on real scenes,
  Grad-CAM explanations, calibrated probabilities with an "uncertain area" share, and one Docker image with a web
  app, REST API and CLI.
results:
  - value: '98.4 %'
    label: test accuracy on 4,050 held-out tiles (macro F1 0.983)
  - value: '0.4 s'
    label: to map a 157 km² scene on a GPU (~11 s on a desktop CPU)
  - value: '0.086 to 0.005'
    label: calibration error after temperature scaling
  - value: '97 %'
    label: accuracy on heavily compressed JPEG uploads, vs 72 % before
stack: [Python, PyTorch, Grad-CAM, FastAPI, Docker, GitHub Actions, Sentinel-2, ESA WorldCover]
architecture:
  - steps:
      - label: Sentinel-2 scene or tile
      - label: Tiling at 640 m
        note: optional overlap for smoother maps
      - label: ResNet18 classifier
        note: JPEG-robust, temperature-calibrated
      - label: Map + statistics
        note: km² per class, confidence layer, Grad-CAM
links:
  github: https://github.com/Med00amine/TerraLens
gallery:
  - src: ../../../assets/projects/terralens-classify.png
    alt: Tile classification with calibrated probabilities and a Grad-CAM heatmap showing which pixels drove the decision.
    caption: Each prediction comes with calibrated probabilities and a heatmap of the evidence.
---

**The benchmark winner is not the real-world winner.** We fine-tuned six backbones with the same recipe and then ran
each one on two real Sentinel-2 scenes (Lake Constance, Germany and Mantua, Italy), comparing the maps with ESA
WorldCover. The benchmark spread was 0.8 points; the real-world spread was 17. ResNet50 topped the benchmark but
transferred worse than ResNet18, and one model agreed on 98.9 % of one scene but only 46.6 % of the other, so a
single validation site would have picked the wrong model.

**Built for the inputs people actually send.** Users upload JPEG exports and screenshots. Re-compressing test tiles
exposed a large weakness (72 % accuracy at JPEG quality 50), so training now re-encodes tiles at random quality. The
deployed model keeps 97 % on the same inputs.

**Confidence you can rely on.** Temperature scaling brings the expected calibration error from 0.086 to 0.005, so
"90 % sure" means 90 %. The map reports the share of area the model is unsure about instead of hiding it.

**Ready to run.** One `docker run` gives a web app (light and dark), a documented REST API and a CLI. The project has
100+ tests, CI on two Python versions, and a Docker build-and-smoke test.

**The selection rule, written down:** among models that keep ≥ 98.3 % benchmark accuracy and ≥ 95 % on compressed
input, pick the one with the best real-world agreement. That is the kind of decision record we hand over to clients.

**Honest limits.** On those two real scenes, the deployed model agrees with ESA WorldCover on 83.0 % of the tiles where
one land type clearly dominates, and on 57.7 % of all tiles, mixed ones included. Its most confident mistakes are
published in the repository, such as a river crossed by a bridge that it called a highway.
