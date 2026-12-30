---
title: "Early warning: customers about to leave"
tagline: A churn-prediction model shipped as a tested, containerised API on AWS, with a risk level and a next action for each customer.
kind: personal
status: completed
year: 2026
tags: [MLOps]
featured: false
order: 4
cover: ../../../assets/projects/churn-cover.png
coverAlt: "A customer profile sent to POST /predict and the API response: Churn, probability 0.81, high risk, with a recommended retention action."
plain:
  what: "Tells you which customers are likely to leave soon, and suggests what to do about it."
  why: "Predictions like this often stay on one expert’s computer. The people who talk to customers never see them."
  built: "A small online service. Send it a customer’s details and it answers with a risk level (low, medium or high) and a next step, such as offering a discount."
  proof: "Automatic tests run at every change, so a broken version shows up before it goes live. We have not published its accuracy yet."
problem: >-
  Most churn models stay in a notebook: a data scientist gets a good score, but nobody in sales or support can use
  it, and nobody knows whether it still works after the next change.
solution: >-
  The full path from data to a live endpoint: a scikit-learn pipeline (cleaning, encoding, Random Forest) exposed
  through a validated FastAPI service, packaged with Docker, tested in GitHub Actions on every push, and deployed on
  an AWS EC2 instance.
results:
  - value: '3'
    label: "endpoints: prediction, health check, home"
  - value: 'Every push'
    label: tests run automatically in CI
  - value: '1 command'
    label: to run locally or on a server (Docker Compose)
stack: [Python, scikit-learn, FastAPI, Pydantic, Docker, Pytest, GitHub Actions, AWS EC2]
architecture:
  - steps:
      - label: GitHub
        note: tests on every push
      - label: AWS EC2 (Ubuntu)
      - label: Docker container
      - label: FastAPI + Uvicorn
        note: /predict · /health
links:
  github: https://github.com/Med00amine/customer-churn-api
gallery:
  - src: ../../../assets/projects/churn-prediction.png
    alt: "Real response in Swagger UI for the example customer."
    caption: "The same prediction from the live API, in its interactive documentation."
  - src: ../../../assets/projects/churn-swagger.png
    alt: Interactive Swagger documentation of the churn API.
    caption: Interactive API documentation, generated from the validated request schema.
---

<!-- TODO(amine): add the model's test metrics (accuracy, precision, recall, F1, ROC-AUC) from your notebook, the README lists the metrics but not the numbers. -->

**An answer a business can act on.** The API does not just return 0 or 1. For each customer it returns the churn
probability, a risk level (High above 0.7, Medium above 0.4) and a recommended action, such as offering a retention
discount.

**Validated at the door.** Every request is checked by a Pydantic schema, so a missing field or a wrong type returns
a clear error instead of a silent bad prediction.

**One artefact, from training to serving.** Preprocessing and the model are saved together as a single scikit-learn
pipeline, so the API applies exactly the transformations used in training. Retraining is one command; the model path
is configurable through the environment.

**Deployed the boring, reliable way.** From GitHub to EC2, in one Docker image that runs FastAPI, with a `/health`
endpoint for monitoring and tests that run on every push and pull request.
