---
title: TerraLens
tagline: Des cartes d’occupation du sol à partir d’images satellite, avec explications et confiance calibrée, validées sur de vraies scènes, pas seulement sur un benchmark.
kind: personal
status: completed
year: 2026
tags: [MLOps, Research]
featured: true
order: 3
cover: ../../../assets/projects/terralens-map.png
coverAlt: TerraLens cartographie Friedrichshafen et le lac de Constance à partir d’une vraie scène Sentinel-2, en dix classes d’occupation du sol.
plain:
  what: "Transforme des images satellite en cartes des forêts, des champs, des habitations et de l’eau, et dit à quel point il en est sûr."
  why: "Les images sont gratuites, mais il faut les transformer en chiffres. Et une carte qui a l’air sûre d’elle peut se tromper."
  built: "Donnez-lui une image satellite. Vous obtenez une carte en couleurs, la surface de chaque type de terrain et une couche qui montre où l’IA hésite."
  proof: "Il a reconnu 3 986 images de test sur 4 050, sans en avoir jamais vu aucune. Nous l’avons aussi essayé sur deux lieux réels, en Allemagne et en Italie, car un bon score de test ne suffit pas."
problem: >-
  Urbanistes, assureurs et ONG ont besoin de savoir où se trouvent forêts, terres agricoles, villes et eau, et
  comment cela évolue. Les données satellite sont gratuites, mais les transformer en chiffres fiables est lent, et les
  modèles « boîte noire » parfaits sur un benchmark échouent souvent sur des scènes réelles.
solution: >-
  Un service d’occupation du sol prêt à déployer : un modèle choisi par validation externe contre ESA WorldCover
  sur de vraies scènes, des explications Grad-CAM, des probabilités calibrées avec la part de surface incertaine, et
  une image Docker unique avec application web, API REST et CLI.
results:
  - value: '98,4 %'
    label: de précision sur 4 050 tuiles de test (F1 macro 0,983)
  - value: '0,4 s'
    label: pour cartographier une scène de 157 km² sur GPU (~11 s sur un CPU de bureau)
  - value: '0,086 à 0,005'
    label: d’erreur de calibration après temperature scaling
  - value: '97 %'
    label: de précision sur des images JPEG très compressées, contre 72 % avant
stack: [Python, PyTorch, Grad-CAM, FastAPI, Docker, GitHub Actions, Sentinel-2, ESA WorldCover]
architecture:
  - steps:
      - label: Scène ou tuile Sentinel-2
      - label: Découpage à 640 m
        note: recouvrement optionnel pour lisser la carte
      - label: Classifieur ResNet18
        note: robuste au JPEG, calibré
      - label: Carte + statistiques
        note: km² par classe, couche de confiance, Grad-CAM
links:
  github: https://github.com/Med00amine/TerraLens
gallery:
  - src: ../../../assets/projects/terralens-classify.png
    alt: Classification d’une tuile avec probabilités calibrées et carte Grad-CAM des pixels qui ont orienté la décision.
    caption: Chaque prédiction s’accompagne de probabilités calibrées et d’une carte des indices utilisés.
---

**Le meilleur au benchmark n’est pas le meilleur sur le terrain.** Nous avons entraîné six architectures avec la même
recette, puis nous les avons fait tourner sur deux vraies scènes Sentinel-2 (lac de Constance en Allemagne, Mantoue en
Italie), en comparant les cartes avec ESA WorldCover. L’écart au benchmark était de 0,8 point ; sur le terrain, de
17. ResNet50 dominait le benchmark mais se transférait moins bien que ResNet18, et un modèle concordait à 98,9 % sur
une scène mais à 46,6 % seulement sur l’autre : un seul site de validation aurait désigné le mauvais modèle.

**Conçu pour les images réellement envoyées.** Les utilisateurs envoient des exports JPEG et des captures d’écran.
Recompresser les tuiles de test a révélé une faiblesse importante (72 % de précision en JPEG qualité 50) ;
l’entraînement réencode donc désormais les tuiles à qualité aléatoire. Le modèle déployé garde 97 % sur ces mêmes
images.

**Une confiance fiable.** Le temperature scaling ramène l’erreur de calibration attendue de 0,086 à 0,005 : « sûr à
90 % » signifie 90 %. La carte indique la part de surface où le modèle hésite, au lieu de la masquer.

**Prêt à l’emploi.** Un seul `docker run` donne une application web (clair et sombre), une API REST documentée et une
CLI. Plus de 100 tests, une CI sur deux versions de Python, et un test de build Docker.

**La règle de sélection, écrite noir sur blanc :** parmi les modèles qui gardent ≥ 98,3 % au benchmark et ≥ 95 %
sur images compressées, retenir celui qui concorde le mieux avec le terrain. C’est le type de note de décision que nous
remettons à nos clients.

**Limites assumées.** Sur ces deux scènes réelles, le modèle déployé concorde avec ESA WorldCover sur 83,0 % des tuiles
où un type de terrain domine nettement, et sur 57,7 % de toutes les tuiles, zones mixtes comprises. Ses erreurs les plus
sûres d’elles sont publiées dans le dépôt, comme une rivière traversée par un pont qu’il a prise pour une autoroute.
