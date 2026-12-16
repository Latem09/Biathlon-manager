# Biathlon Manager V5.3 — Mise à jour sonore

## Installation GitHub Pages
Décompresser l'archive et téléverser **tous les fichiers** à la racine du dépôt existant, en remplaçant les fichiers portant le même nom. Aucun dossier à créer. Committer les changements puis attendre le redéploiement GitHub Pages. Rafraîchir la page si elle affiche encore l'ancienne version.

La V5.3 utilise les mêmes données, moteur et clés IndexedDB que la V5.2.1 ; aucune nouvelle carrière n'est nécessaire. Exporter sa sauvegarde avant une mise à jour est recommandé. Ne pas effacer les données du navigateur.

## Audio
- Menu : musique originale en boucle. Course : musique originale en boucle. Le son démarre après un premier geste de l'utilisateur.
- Dernier tir : la musique de course continue sans redémarrage, à 20 % du volume choisi. Les bruitages de tir commencent au même événement d'animation que la révélation de la cible. Chaque tir utilise l'un des quatre échantillons, avec une légère variation de hauteur/volume ; les tirs simultanés peuvent se chevaucher.
- Sprint final : musique et ambiance de supporters mixées, puis retour au menu.
- Les tests duels/sprint dans Paramètres > Codes de triche et tests utilisent les mêmes événements audio que les courses, sans enregistrer une course ni modifier la carrière.
- Paramètres > Son : musique et effets activables indépendamment, volumes 0–100 %, réglages enregistrés localement. Le son se met en pause lorsque la page est masquée.
- Simulation instantanée : pas d'animation ni de son de duel, comme auparavant.

## Sources audio
Musiques originales générées pour le projet. Quatre extraits de tirs : « 22 multiple shots » — Tito Lahaye, Freesound (CC0), https://freesound.org/people/Tito%20Lahaye/sounds/200460/ .
Ambiance de sprint : vidéo 32743.mp4 fournie par le joueur (droits de diffusion à vérifier avant publication publique), premières deux secondes retirées ; cloches de vache Sadiquecat (851621, 801793), vuvuzelas Audioflow (157745) et nomerodin1 (557277), trompette moxobna (36163), tous sur Freesound sous CC0. Les sons ont été édités et mixés.

## Héritage V5.2.1
Les fonctionnalités, données de 157 athlètes, profils, variation intersaison et sauvegardes de la V5.2.1 sont conservées. Les dates sources des âges n'ont pas été revérifiées dans cette version. Les JO ne sont pas implémentés. Les anciens historiques incomplets ne peuvent être reconstitués.

## Contrôles
`node test.cjs` : simulation sur trois saisons, âges et variations intersaison.
`node test_audio.cjs` : module Web Audio avec API simulée, transitions réelles des états de course et de test, simultanéité des tirs, réglages et suspension. La lecture réellement audible sur téléphone reste à valider après installation.
