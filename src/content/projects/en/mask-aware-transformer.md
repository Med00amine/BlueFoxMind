---
# TODO(amine): add the conference full name, proceedings/DOI link (links.paper) and final publication date.
title: "Spotting fake honey when the evidence is hidden"
tagline: Published research. A model that stays reliable when an adversary deliberately hides the data that would expose fraud.
kind: research
status: completed
year: 2026
tags: [Research]
featured: false
order: 5
cover: ../../../assets/projects/paper-title.png
coverAlt: "First page of the paper: title, authors from the Faculty of Sciences of Tunis, and the abstract."
plain:
  what: "Published research: a way to spot honey mixed with sugar syrup, even when the cheat hides the evidence."
  why: "Light can show that honey is not pure. But a cheat can remove exactly the part of the measurement that gives it away, and most methods then fill the gap with an average."
  built: "A model that does not fill the gap. It treats the missing part as a clue."
  proof: "With 70% of the measurement gone, it scored 0.88 out of 1. The best other method scored 0.79."
problem: >-
  Spectroscopy can detect adulterated food quickly and without destroying the sample, but real spectra are often
  incomplete. Worse, a fraudster can deliberately suppress the exact wavelengths that would reveal the fraud. The
  standard fix, imputing the missing values, erases that pattern of absence, which is itself evidence.
solution: >-
  The Learnable Mask Transformer: instead of filling the gaps, each missing wavelength is replaced by a trainable
  mask token, and a CLS token aggregates both the measured spectrum and the structure of what is missing, so the
  absence of data becomes a signal.
results:
  - value: '0.925'
    label: average F1 under adversarial missingness (MNAR), best of 13 configurations
  - value: '0.880 vs 0.785'
    label: F1 at 70 % missing data, vs the strongest baseline
  - value: '0.704 vs 0.564'
    label: F1 when 90 % of the spectrum is missing
  - value: '8,675'
    label: honey samples, 127 wavelengths, 3 missingness mechanisms
stack: [Python, PyTorch, Transformers, scikit-learn, Optuna, PLS-DA, MICE / KNN imputation]
architecture:
  - title: "Standard pipeline: the missingness pattern is destroyed"
    steps:
      - label: Incomplete spectrum
      - label: Imputation
        note: mean, KNN or MICE
      - label: Completed spectrum
        note: pattern erased
      - label: Classifier
  - title: "Learnable Mask Transformer: the pattern becomes a feature"
    steps:
      - label: Incomplete spectrum
      - label: Conv1D projection + learnable [MASK] token
      - label: Transformer encoder with CLS token
        note: spectrum + missingness structure
      - label: Pure / adulterated
links:
  github: https://github.com/Med00amine/Robust-classification-missing-data-study
gallery:
  - src: ../../../assets/projects/paper-results-curves.png
    alt: "F1-score against missing-data rate under MNAR, MAR and MCAR: the LMT curve stays highest as data disappears."
    caption: "Fig. 3 of the paper. The LMT (blue) keeps its score as more of the spectrum goes missing; imputation-based models fall away."
  - src: ../../../assets/projects/paper-architecture.png
    alt: "Architecture diagram: missing values become [MASK] tokens, a CLS token is prepended, a Transformer encoder feeds the classification head."
    caption: "Fig. 2 of the paper. Missing positions become a shared, trainable [MASK] token instead of an imputed value."
---

*A Mask-Aware Transformer for Spectral Food Adulteration Detection under Missing Not At Random Conditions*.
I. Hssouna, **M. A. Bouzoffara**, L. Ben Othman. Faculty of Sciences of Tunis, University of Tunis El Manar
(LIPAH research lab). AIDIST 2026. <!-- TODO(amine): confirm venue name and add the link. -->

**Why it matters beyond food.** Any production model eventually meets incomplete inputs: a failed sensor, a missing
form field, a scan with a cropped page. When data is missing *for a reason*, filling the gap with an average hides
the very thing you needed to see. This work shows how to let the model learn from what is absent.

**A realistic attack.** To test it honestly we simulated an adversary: a Partial Least Squares model identifies the
wavelengths that best reveal adulteration, and the most adulterated samples lose those wavelengths first. We compared
the model with four baselines (KNN, Random Forest, 1D-CNN, Transformer encoder), each paired with three imputation
methods, across missing rates from 10 % to 90 % and three missingness mechanisms.

**Result.** The Learnable Mask Transformer has the best average F1 under all three mechanisms (0.925 MNAR, 0.870 MAR,
0.970 MCAR). Its advantage grows exactly where it matters: under the adversarial scenario at high missing rates.

**Related work on GitHub.** The companion study measures how standard classifiers and imputation strategies degrade
when a model trained on clean data meets corrupted inputs in production.

<!-- TODO(amine): your GitHub profile mentions federated learning under incomplete data. If you have a paper, preprint or repo on it, add it as its own research entry. -->
