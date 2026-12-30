---
title: "De combien de photos une IA a-t-elle besoin ?"
tagline: ViT-Base/16 implémenté de zéro en PyTorch pour tester une affirmation, et une leçon claire sur l’intérêt des modèles pré-entraînés.
kind: research
status: completed
year: 2026
tags: [Research]
featured: false
order: 8
cover: ../../../assets/projects/vit-curves.png
coverAlt: Courbes d’apprentissage. Le modèle entraîné de zéro reste au niveau du hasard, tandis que le modèle pré-entraîné converge en deux époques.
plain:
  what: "Nous avons reconstruit un célèbre modèle de reconnaissance d’images à partir de son article scientifique, puis nous lui avons donné environ 225 photos pour apprendre."
  why: "La plupart des entreprises ont des centaines d’images, pas des millions. Faut-il entraîner sa propre IA, ou partir d’une IA qui sait déjà voir ?"
  built: "Le même modèle, entraîné deux fois à distinguer pizza, steak et sushi : une fois à partir de rien, une fois à partir d’une version qui avait déjà appris sur une immense collection de photos."
  proof: "À partir de rien, il devinait presque toujours : juste une fois sur trois. À partir de la version entraînée, il avait raison environ neuf fois sur dix."
problem: >-
  L’article ViT affirme que les Transformers ont besoin de très grands jeux de données faute des a priori intégrés aux
  réseaux convolutifs. La plupart des équipes ont des centaines d’images, pas des millions. L’affirmation tient-elle
  à petite échelle, et que faut-il en conclure ?
solution: >-
  Chaque composant de ViT-Base/16 implémenté à partir des équations de l’article (85,8 M de paramètres, identique à
  la référence), puis une comparaison contrôlée : entraînement de zéro contre modèle pré-entraîné dont seule la tête
  de classification est réentraînée, sur ~225 images.
results:
  - value: '~33 %'
    label: de zéro, niveau du hasard pendant 9 époques sur 10
  - value: '91,8 %'
    label: de précision en test avec un modèle pré-entraîné figé
  - value: '2 307'
    label: paramètres entraînés (0,003 % du réseau) pour y arriver
stack: [Python, PyTorch, torchvision, torchinfo, Jupyter]
links:
  github: https://github.com/Med00amine/Replicate_ViT_Paper
---

**De l’article au code, ligne par ligne.** Embedding des patchs par convolution 16×16, attention multi-têtes avec
LayerNorm en amont, bloc MLP, douze couches d’encodeur et tête sur le jeton de classe, chacun relié aux quatre
équations de l’article. Le résumé `torchinfo` correspond exactement à ViT-B/16 : 85 800 963 paramètres, 197 jetons ×
768 dimensions.

**Ce que montre l’expérience.** Avec ~225 images d’entraînement, le modèle entraîné de zéro reste au niveau du
hasard. La même architecture pré-entraînée sur ImageNet, figée, avec une simple tête de 2 307 paramètres, atteint
91,8 % en test en deux époques.

**Rédigé honnêtement.** Le rapport liste ses limites : recette d’optimisation simplifiée, une seule graine, un jeu de
test de 75 images (chaque image vaut ~1,3 point), pas d’augmentation. Les 52 % de la dernière époque du modèle de
zéro sont présentés comme du bruit, pas comme une convergence.

**À retenir pour une entreprise.** Avec peu de données, partez d’un bon modèle pré-entraîné et adaptez-le. C’est
plus rapide, moins cher et bien plus précis : c’est l’option que nous recommandons avant tout entraînement sur mesure.
