---
title: "Alerte : ces clients risquent de partir"
tagline: Un modèle de churn livré sous forme d’API testée et conteneurisée sur AWS, avec un niveau de risque et une action recommandée pour chaque client.
kind: personal
status: completed
year: 2026
tags: [MLOps]
featured: false
order: 4
cover: ../../../assets/projects/churn-cover.png
coverAlt: "Un profil client envoyé à POST /predict et la réponse de l’API : churn, probabilité 0,81, risque élevé, avec une action de fidélisation recommandée."
plain:
  what: "Vous dit quels clients risquent de partir bientôt, et propose quoi faire."
  why: "Ces prévisions restent souvent sur l’ordinateur d’un seul expert. Ceux qui parlent aux clients ne les voient jamais."
  built: "Un petit service en ligne. Envoyez-lui la fiche d’un client : il répond avec un niveau de risque (faible, moyen ou élevé) et une action, comme proposer une remise."
  proof: "Des tests automatiques tournent à chaque modification : une version cassée se voit avant la mise en ligne. Nous n’avons pas encore publié sa précision."
problem: >-
  La plupart des modèles de churn restent dans un notebook : le data scientist obtient un bon score, mais personne
  aux ventes ou au support ne peut s’en servir, et personne ne sait s’il fonctionne encore après la prochaine
  modification.
solution: >-
  Le parcours complet, des données à un endpoint en ligne : un pipeline scikit-learn (nettoyage, encodage, Random
  Forest) exposé par un service FastAPI validé, empaqueté avec Docker, testé dans GitHub Actions à chaque push et
  déployé sur une instance AWS EC2.
results:
  - value: '3'
    label: "endpoints : prédiction, santé, accueil"
  - value: 'Chaque push'
    label: les tests tournent automatiquement en CI
  - value: '1 commande'
    label: pour lancer en local ou sur un serveur (Docker Compose)
stack: [Python, scikit-learn, FastAPI, Pydantic, Docker, Pytest, GitHub Actions, AWS EC2]
architecture:
  - steps:
      - label: GitHub
        note: tests à chaque push
      - label: AWS EC2 (Ubuntu)
      - label: Conteneur Docker
      - label: FastAPI + Uvicorn
        note: /predict · /health
links:
  github: https://github.com/Med00amine/customer-churn-api
gallery:
  - src: ../../../assets/projects/churn-prediction.png
    alt: "Réponse réelle dans Swagger UI pour le client d’exemple."
    caption: "La même prédiction renvoyée par l’API en ligne, dans sa documentation interactive."
  - src: ../../../assets/projects/churn-swagger.png
    alt: Documentation Swagger interactive de l’API de churn.
    caption: Documentation interactive générée à partir du schéma de requête validé.
---

**Une réponse exploitable.** L’API ne renvoie pas seulement 0 ou 1. Pour chaque client, elle donne la probabilité
de départ, un niveau de risque (élevé au-dessus de 0,7, moyen au-dessus de 0,4) et une action recommandée, comme une
remise de fidélisation.

**Validé à l’entrée.** Chaque requête est vérifiée par un schéma Pydantic : un champ manquant ou un mauvais type
renvoie une erreur claire au lieu d’une mauvaise prédiction silencieuse.

**Un seul artefact, de l’entraînement à la production.** Le prétraitement et le modèle sont sauvegardés ensemble
dans un pipeline scikit-learn : l’API applique exactement les transformations de l’entraînement. Le réentraînement
tient en une commande ; le chemin du modèle se configure par variable d’environnement.

**Déployé de façon simple et fiable.** De GitHub à EC2, dans une seule image Docker qui exécute FastAPI, avec un
endpoint `/health` pour la supervision et des tests à chaque push et pull request.
