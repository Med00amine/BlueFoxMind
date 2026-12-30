---
# TODO(amine): nom complet de la conférence, lien DOI / actes (links.paper) et date de publication.
title: "Repérer le faux miel quand la preuve est cachée"
tagline: Recherche publiée. Un modèle qui reste fiable quand un fraudeur masque volontairement les données qui le trahiraient.
kind: research
status: completed
year: 2026
tags: [Research]
featured: false
order: 5
cover: ../../../assets/projects/paper-title.png
coverAlt: "Première page de l’article : titre, auteurs de la Faculté des Sciences de Tunis et résumé."
plain:
  what: "Recherche publiée : repérer un miel coupé au sirop de sucre, même quand le fraudeur cache la preuve."
  why: "La lumière peut montrer qu’un miel n’est pas pur. Mais un fraudeur peut effacer justement la partie de la mesure qui le trahit, et la plupart des méthodes comblent alors le trou avec une moyenne."
  built: "Un modèle qui ne comble pas le trou. Il traite la partie manquante comme un indice."
  proof: "Avec 70 % de la mesure effacée, il obtient 0,88 sur 1. La meilleure autre méthode obtient 0,79."
problem: >-
  La spectroscopie détecte rapidement les aliments frelatés sans détruire l’échantillon, mais les spectres réels
  sont souvent incomplets. Pire : un fraudeur peut supprimer précisément les longueurs d’onde qui révéleraient la
  fraude. La solution habituelle, imputer les valeurs manquantes, efface cette structure d’absence, qui est en
  elle-même une preuve.
solution: >-
  Le Learnable Mask Transformer : au lieu de combler les trous, chaque longueur d’onde manquante est remplacée par un
  jeton de masque entraînable, et un jeton CLS agrège à la fois le spectre mesuré et la structure de ce qui manque :
  l’absence de données devient un signal.
results:
  - value: '0,925'
    label: F1 moyen en situation adverse (MNAR), meilleur des 13 modèles comparés
  - value: '0,880 vs 0,785'
    label: F1 avec 70 % de données manquantes, face au meilleur concurrent
  - value: '0,704 vs 0,564'
    label: F1 quand 90 % du spectre manque
  - value: '8 675'
    label: échantillons de miel, 127 longueurs d’onde, 3 mécanismes d’absence
stack: [Python, PyTorch, Transformers, scikit-learn, Optuna, PLS-DA, imputation MICE / KNN]
architecture:
  - title: "Chaîne classique : la structure d’absence est détruite"
    steps:
      - label: Spectre incomplet
      - label: Imputation
        note: moyenne, KNN ou MICE
      - label: Spectre complété
        note: structure effacée
      - label: Classifieur
  - title: "Learnable Mask Transformer : l’absence devient une variable"
    steps:
      - label: Spectre incomplet
      - label: Projection Conv1D + jeton [MASK] entraînable
      - label: Encodeur Transformer avec jeton CLS
        note: spectre + structure d’absence
      - label: Pur / frelaté
links:
  github: https://github.com/Med00amine/Robust-classification-missing-data-study
gallery:
  - src: ../../../assets/projects/paper-results-curves.png
    alt: "F1 en fonction du taux de données manquantes en MNAR, MAR et MCAR : la courbe du LMT reste la plus haute."
    caption: "Figure 3 de l’article. Le LMT (bleu) garde son score quand une part croissante du spectre manque ; les modèles avec imputation décrochent."
  - src: ../../../assets/projects/paper-architecture.png
    alt: "Schéma d’architecture : les valeurs manquantes deviennent des jetons [MASK], un jeton CLS est ajouté, puis un encodeur Transformer alimente la tête de classification."
    caption: "Figure 2 de l’article. Les positions manquantes deviennent un jeton [MASK] partagé et entraînable, au lieu d’une valeur imputée."
---

*A Mask-Aware Transformer for Spectral Food Adulteration Detection under Missing Not At Random Conditions*.
I. Hssouna, **M. A. Bouzoffara**, L. Ben Othman. Faculté des Sciences de Tunis, Université de Tunis El Manar
(laboratoire LIPAH). AIDIST 2026. <!-- TODO(amine): confirmer le nom de la conférence et ajouter le lien. -->

**Pourquoi c’est utile au-delà de l’alimentaire.** Tout modèle en production finit par recevoir des entrées
incomplètes : un capteur en panne, un champ de formulaire vide, un scan rogné. Quand une donnée manque *pour une
raison*, la remplacer par une moyenne cache précisément ce qu’il fallait voir. Ce travail montre comment laisser le
modèle apprendre de ce qui est absent.

**Une attaque réaliste.** Pour un test honnête, nous avons simulé un adversaire : un modèle PLS-DA identifie les
longueurs d’onde les plus révélatrices, et les échantillons les plus frelatés les perdent en premier. Le modèle a
été comparé à quatre références (KNN, Random Forest, CNN 1D, encodeur Transformer), chacune associée à trois
méthodes d’imputation, pour des taux d’absence de 10 % à 90 % et trois mécanismes.

**Résultat.** Le Learnable Mask Transformer obtient le meilleur F1 moyen dans les trois mécanismes (0,925 MNAR,
0,870 MAR, 0,970 MCAR). Son avantage grandit exactement là où il compte : en situation adverse, avec beaucoup de
données manquantes.

**Travaux associés sur GitHub.** L’étude compagnon mesure comment des classifieurs et des stratégies d’imputation
classiques se dégradent quand un modèle entraîné sur des données propres reçoit des entrées corrompues en production.
