---
title: "How many photos does an AI need to learn?"
tagline: ViT-Base/16 implemented from scratch in PyTorch to test one claim, and a clear lesson on when to use pretrained models.
kind: research
status: completed
year: 2026
tags: [Research]
featured: false
order: 8
cover: ../../../assets/projects/vit-curves.png
coverAlt: Training curves. The from-scratch model stays near chance while the pretrained model converges within two epochs.
plain:
  what: "We rebuilt a famous image-recognition model from its scientific paper, then gave it about 225 photos to learn from."
  why: "Most companies have hundreds of pictures, not millions. Should they train their own AI, or start from one that can already see?"
  built: "The same model, trained twice to tell pizza, steak and sushi apart: once from nothing, and once from a version that had already learned from a huge photo collection."
  proof: "From nothing, it mostly guessed: right one time in three. Starting from the trained version, it was right about nine times in ten."
problem: >-
  The ViT paper claims Transformers need very large datasets because they lack the built-in assumptions of
  convolutional networks. Most teams have hundreds of images, not millions. So does that claim hold at small scale,
  and what should you do about it?
solution: >-
  Every component of ViT-Base/16 implemented from the paper's equations (85.8M parameters, matching the reference
  exactly), then a controlled comparison: training from scratch vs. a pretrained backbone with only the
  classification head retrained, on ~225 images.
results:
  - value: '~33 %'
    label: from scratch, chance level for 9 of 10 epochs
  - value: '91.8 %'
    label: test accuracy with a frozen pretrained backbone
  - value: '2,307'
    label: trainable parameters (0.003 % of the network) to get there
stack: [Python, PyTorch, torchvision, torchinfo, Jupyter]
links:
  github: https://github.com/Med00amine/Replicate_ViT_Paper
---

**From paper to code, line by line.** Patch embedding as a 16×16 strided convolution, pre-LayerNorm multi-head
self-attention, the MLP block, twelve stacked encoder layers and the class-token head, each mapped to the paper's
four equations. The `torchinfo` summary matches ViT-B/16 exactly: 85,800,963 parameters, 197 tokens × 768
dimensions.

**What the experiment shows.** With ~225 training images, the from-scratch model stays at chance. The same
architecture pretrained on ImageNet, with a frozen backbone and only a 2,307-parameter head trained, reaches 91.8 %
test accuracy within two epochs.

**Written up honestly.** The report lists its limits: a simplified optimiser recipe, a single seed, a 75-image test
set (each image is worth ~1.3 points), no augmentation. The 52 % at the last epoch of the from-scratch run is called
out as noise, not convergence.

**The business takeaway.** With a small dataset, start from a strong pretrained model and adapt it. It is faster,
cheaper and far more accurate, and it is the default we recommend to clients before any custom training.
