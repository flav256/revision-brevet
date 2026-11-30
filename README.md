# QG 3ᵉ

Le QG de la 3ᵉ (anciennement « révision brevet ») : révisions, examens blancs et devoirs, d'après le site [llm révision](https://llmrevision.com/).
Il reprend son moteur, son style et ses chapitres, et ajoute trois choses :

- **Zones thématiques** : dans chaque matière, les chapitres sont rangés par grand thème du programme
  (par exemple, en maths : nombres et calculs, géométrie, fonctions, algorithmique).
  En SVT, une zone « Rappels de 5ᵉ et 4ᵉ » reprend la reproduction (animaux, végétaux, populations,
  appareils reproducteurs, formation d'un nouvel être humain).
- **Méthodes** : des fiches de savoir-faire par matière (analyser un texte, rédiger, analyser un document,
  écrire un développement construit, faire un croquis, rédiger une démonstration, exploiter un document en sciences…).
- **Révision** : 33 sessions, rangées par matière (dont trois d'entraînement à la proportionnalité, dans `brevet/proportionnalite.js`, et deux de statistiques, dont un exercice type brevet, dans `brevet/statistiques.js`). Chaque session contient l'essentiel, un QCM interactif,
  des exercices et le corrigé (caché jusqu'à ce qu'on l'ouvre), avec des liens vers le cours et la méthode à relire.
- **À relire** (`brevet/relire.js`) : des exemples corrigés courts, chacun avec un petit schéma, à relire avant
  une épreuve (rien à faire : on lit). Les fiches :
  « Maths : exemples corrigés de tous les chapitres », 22 exemples sur une feuille A4 recto verso (chapitres 1 à 4 au recto,
  5 à 8 au verso) ;
  « Proportionnalité : exemples corrigés », 12 exemples sur une page A4 ;
  « Statistiques : exemples corrigés », une page A4 : « le cours sur un exemple » (bloc `definitions` : une série,
  et chaque mot appliqué à cette série), puis 8 exemples avec leur `methode`, leur corrigé et leur piège.
  « Les modes et les temps : exemples corrigés » (français, A4 recto verso) : les 7 modes sur le verbe venir,
  puis 10 phrases analysées (valeurs du présent, imparfait / passé simple, temps composés, futur / conditionnel,
  subjonctif, impératif, gérondif, paroles rapportées, terminaisons, verbes irréguliers). `fig` y est facultatif.
  Elles sont en tête de la matière dans Révision, sur la page Maths et dans Examens (pour « tous les chapitres »).
  Depuis un chapitre, le lien ouvre directement ses exemples. À l'écran : `#/relire/<id>` ; impression : `#/imprimer/relire/<id>`
  (la taille du texte s'ajuste pour que chaque face tienne sur une page).
- **Cartes mentales** (SVT) : un bouton « Carte mentale » sur chaque chapitre ouvre une carte des idées clés.
  Sur grand écran les branches rayonnent autour du chapitre ; sur téléphone et tablette en hauteur, c'est un
  arbre vertical. Deux boutons flottants : « Cacher les mots-clés » (mode révision) et « PDF ». La carte
  est mise à l'échelle pour remplir une page A4 paysage ; mots-clés cachés, on obtient une carte à compléter.
- **Affichage** (bouton « Aa » en haut à droite) : taille du texte (petit, normal, grand, très grand) et
  mode relief (mots-clés et vocabulaire du chapitre en gras, en couleur, surlignés). Réglages gardés sur
  l'appareil. Toutes les tailles de texte du contenu dépendent de la variable CSS `--fs`.
  Le même panneau a un bouton **« Mettre à jour »** : il demande au service worker de chercher la nouvelle
  version (sw.js), attend son installation puis recharge l'application. Utile sur iPhone, où l'application
  installée reste ouverte en mémoire. Le numéro affiché est celui du cache (`CACHE` dans sw.js) : on
  l'augmente à chaque publication.
- **Examens blancs** : trois sujets par matière (français, maths, histoire-géographie-EMC, SVT,
  physique-chimie, technologie) au format des épreuves du brevet 2027, sur les chapitres du 1er trimestre.
  Chaque sujet a sa page de garde, son chronomètre, son impression, et une page de corrigé (réponses,
  explications, méthode de rédaction). En français, la dictée peut être lue par la synthèse vocale du navigateur.
- **Impression / PDF** : chaque chapitre et chaque session s'imprime sur une feuille A4 recto verso
  (rappel de cours au recto, QCM et exercices au verso ; le corrigé reste à l'écran). La taille du texte
  s'ajuste pour que chaque face tienne sur une page.
  Les sujets d'examen blanc s'impriment comme un sujet officiel : une page de couverture, puis
  « Brevet blanc 2027 · matière · sujet N » et « Page 3/7 » en bas de chaque page (marges @page, Chrome et Edge).
  Juste avant l'impression (bouton ou Ctrl+P), `preparerImpressionSujet()` met la copie à la largeur
  de la feuille pour la mesurer : un long document peut se couper, un court reste entier ; chaque ligne
  d'un texte numéroté tient sur une ligne ; l'annexe à rendre tient sur une page (réduite si besoin).

- **Espace** (onglet protégé par mot de passe) : travail à faire, contrôles à venir, emploi du temps de la
  semaine, notes et informations, lus dans Pronote deux fois par jour par un dépôt privé (`espace-3c`).
  Les données arrivent chiffrées (AES-256-GCM) d'un relais Cloudflare et ne se déchiffrent que sur
  l'appareil, avec le mot de passe de l'espace (PBKDF2, 600 000 tours). Rien sur la page publique ne
  nomme l'élève avant déverrouillage. Réglages : notifications on/off par type (résumé du soir, rappel
  la veille d'un contrôle, contrôle annoncé, nouveaux devoirs, cours modifié, notes), reçues sur iPhone
  quand le site est ajouté à l'écran d'accueil (iOS 16.4 ou plus). Code : `espace.js`, `espace.css`,
  réception des notifications dans `sw.js`.

Site en ligne : https://flav256.github.io/revision-brevet/

## Organisation

| Fichier | Contenu |
| --- | --- |
| `data.js` | Les matières, évaluations et chapitres du site d'origine, sans modification |
| `cours/zones.js` | L'ordre des zones thématiques et la zone de chaque chapitre d'origine |
| `cours/*.js` | Les chapitres et fiches méthode ajoutés (`ajout: true`), une matière par fichier |
| `brevet/brevet.js` | La zone révision : sessions, QCM, corrigés et liens vers le cours |
| `brevet/proportionnalite.js` | Trois sessions d'entraînement à la proportionnalité |
| `brevet/statistiques.js` | Deux sessions de statistiques (chapitre 8 de maths, `cours/maths-c.js`) |
| `brevet/relire.js` | Les fiches « À relire » : exemples corrigés et leurs schémas (SVG) |
| `examens/*.js`, `examens/img/` | Les examens blancs (un fichier par matière) et leurs images, du domaine public |
| `examens.css` | Les styles des sujets et des corrigés |
| `cours/cartes-svt.js`, `cartes.css` | Le contenu et le style des cartes mentales (une carte par chapitre, `DATA.cartes`) |
| `app.js`, `style.css` | Le moteur et le style du site d'origine, étendus |
| `brevet.css` | Les styles des pages ajoutées |

Pour ajouter un chapitre, copier un bloc existant dans un fichier de `cours/`, puis vérifier :

```sh
node tools/check.js
```

Le site est statique : pas de compilation. Il est publié tel quel par GitHub Pages depuis la branche `main`.

Format des examens blancs : note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026)
définissant les épreuves du DNB à partir de la session 2027, sujets officiels 2026 et sujets de référence Éduscol.

Contenu ajouté rédigé d'après le programme de 3ᵉ : si le cahier emploie d'autres mots ou d'autres exemples, garder ceux du cahier.
