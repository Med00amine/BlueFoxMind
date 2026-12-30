---
title: "Talking presenter videos, on your own computer"
tagline: Turns a short presenter clip and a voice track into a lip-synced video, on your own GPU, with objective quality checks.
kind: personal
status: completed
year: 2026
tags: [Speech]
featured: false
order: 7
cover: ../../../assets/projects/avatar-cover.png
coverAlt: "Illustration: the founder as the presenter, with the mouth region the pipeline redraws, next to the quality report: lip-sync confidence 6.24, audio-video offset 1 frame, about $0.06 per video minute on a cloud RTX 4090."
plain:
  what: "Takes a short film of a presenter and a new voice recording, and makes the lips match, on your own computer."
  why: "Online services charge by the minute, and your presenter’s face and voice leave your company. Nobody tells you how good the result really is."
  built: "Only the mouth is redrawn; the rest of the film stays as it was. It runs on an ordinary graphics card, and only with the presenter’s written consent."
  proof: "Every video comes with a report. On our test video, sound and lips were within one frame of each other."
problem: >-
  Talking-avatar SaaS tools charge per minute, send your presenter's face and voice to a third party, and give no
  objective measure of quality: you judge lip-sync by eye.
solution: >-
  A Dockerised pipeline built on permissively licensed models: MuseTalk 1.5 for lip-sync, RealBasicVSR applied only
  to the lower face, and automatic quality reports (sync confidence, audio-video offset, identity preservation,
  flicker). It runs on an 8 GB consumer GPU or as a RunPod Serverless worker.
results:
  - value: '8 GB'
    label: GPU is enough (tested on an RTX 4060)
  - value: '2 videos'
    label: per run, with and without face sharpening, for side-by-side review
  - value: '4 metrics'
    label: LSE-C, LSE-D, AV offset, PSNR outside the mouth + flicker ratio
stack: [Python, PyTorch, MuseTalk 1.5, RealBasicVSR, MMagic, SyncNet, ffmpeg, Docker, RunPod Serverless]
architecture:
  - steps:
      - label: Presenter clip + speech track
        note: with the presenter's written consent
      - label: MuseTalk 1.5 lip-sync
        note: fp16
      - label: Face-region super-resolution
        note: lower face only, pasted back
      - label: Quality report
        note: SyncNet scores, PSNR, flicker, cost per second
links:
  github: https://github.com/Med00amine/talking-avatar-pipeline
---

<!-- TODO(amine): add a short demo video (links.video) and the measured SyncNet / real-time-factor numbers from a run. -->

**Measured, not eyeballed.** Each run writes a summary with wall-clock time, real-time factor, estimated GPU cost
per video-second and SyncNet scores, plus a stability report: PSNR outside the mouth region (the rest of the frame
must stay the original footage) and a lower-face flicker ratio. The proposed acceptance criteria are written down:
audio-video offset within one frame, sync confidence ≥ 6, PSNR outside the mouth ≥ 40 dB.

**Licensing checked component by component.** MuseTalk is MIT, RealBasicVSR and MMagic are Apache-2.0. One face-
parsing model trained on a non-commercial dataset is flagged as proof-of-concept only, with its replacement planned
before production. No weights or source media are stored in the repository.

**Built to resume and to scale.** The image is built in three tagged stages so an interrupted build resumes where it
stopped, and the same image runs as a serverless chunk worker that reads and writes through signed URLs.
