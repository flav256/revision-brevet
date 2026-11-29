/* Maths — chapitre 8 : statistiques (effectif, fréquence, moyenne, médiane, étendue).
   Niveau du programme de 3ᵉ : pas de quartiles (vus en seconde). */
(() => {
  /* petit diagramme en bâtons : [[valeur, effectif], …] */
  const batons = (donnees, nomX, label) => {
    const n = donnees.length, M = Math.max(...donnees.map(d => d[1]));
    const x0 = 44, x1 = 300, y0 = 150, h = 120, pas = (x1 - x0 - 16) / n, u = h / M;
    let g = '', b = '', t = '';
    for (let e = 1; e <= M; e++) {
      g += `<line x1="${x0}" y1="${y0 - e * u}" x2="${x1}" y2="${y0 - e * u}"/>`;
      if (M <= 6 || e % 2 === 0) t += `<text x="${x0 - 7}" y="${y0 - e * u + 4}" text-anchor="end">${e}</text>`;
    }
    donnees.forEach(([v, e], k) => {
      const cx = x0 + 16 + pas * (k + 0.5);
      b += `<rect x="${cx - 11}" y="${y0 - e * u}" width="22" height="${e * u}" rx="1.5"/>`;
      t += `<text x="${cx}" y="${y0 + 17}" text-anchor="middle">${v}</text>`;
    });
    return `<svg class="fig-ex" viewBox="0 0 320 190" role="img" aria-label="${label}" style="max-width:340px">
      <g stroke="#C5CDD9" stroke-width=".8">${g}</g>
      <g fill="#0A84FF" fill-opacity=".85">${b}</g>
      <g stroke="currentColor" stroke-width="1.3"><line x1="${x0}" y1="${y0}" x2="${x1 + 6}" y2="${y0}"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="18"/></g>
      <g font-size="13">${t}<text x="${x1 + 6}" y="${y0 + 36}" text-anchor="end">${nomX}</text><text x="${x0 - 7}" y="12" text-anchor="start">Effectif</text></g>
    </svg>`;
  };
  const DIAG_FRERES = batons([[0, 4], [1, 9], [2, 5], [3, 2]], 'Nombre de frères et sœurs',
    "Diagramme en bâtons : 4 élèves n'ont aucun frère ou sœur, 9 en ont 1, 5 en ont 2, 2 en ont 3.");

  DATA.chapitres.push({
    id: 'ma-ch8',
    matiere: 'maths',
    ajout: true,
    zone: 'Statistiques',
    numero: 'Chapitre 8',
    titre: "Statistiques : effectifs, moyenne, médiane",
    periode: "Effectif, fréquence, moyenne, médiane, étendue, diagrammes et tableur",
    theme: "Organiser et représenter des données ; calculer et interpréter une moyenne, une médiane et une étendue ; comparer deux séries",

    essentiel: [
      "L'<b>effectif</b> d'une valeur est le nombre de fois où elle apparaît ; l'<b>effectif total</b> N est le nombre de données. La <b>fréquence</b> d'une valeur = effectif ÷ effectif total (en décimal ou en %).",
      "<b>Moyenne</b> = somme de toutes les valeurs ÷ effectif total. Avec un tableau d'effectifs : (valeur × effectif + valeur × effectif + …) ÷ effectif total : c'est une moyenne <b>pondérée</b>.",
      "<b>Médiane</b> : on <b>range</b> d'abord les valeurs dans l'ordre croissant. Elle partage la série en deux groupes de même effectif : au moins la moitié des valeurs sont inférieures ou égales à la médiane, au moins la moitié supérieures ou égales.",
      "N <b>impair</b> : la médiane est la valeur de rang (N + 1) ÷ 2. N <b>pair</b> : c'est la moyenne des valeurs de rangs N ÷ 2 et N ÷ 2 + 1.",
      "<b>Étendue</b> = plus grande valeur − plus petite valeur : elle mesure la dispersion. La moyenne est sensible aux valeurs extrêmes, la médiane ne l'est pas."
    ],

    sections: [
      {
        titre: "Le vocabulaire : population, caractère, effectif, fréquence",
        points: [
          "On étudie une <b>population</b>, par exemple les élèves d'une classe. Chaque élève est un <b>individu</b>. Ce que l'on observe chez chacun est le <b>caractère</b> étudié.",
          "Un caractère est <b>quantitatif</b> s'il se mesure par un nombre (taille, note, nombre de frères et sœurs) et <b>qualitatif</b> sinon (sport préféré, couleur des yeux, moyen de transport).",
          "L'<b>effectif</b> d'une valeur est le nombre de fois où elle apparaît. L'<b>effectif total</b> N est le nombre de données : c'est la somme de tous les effectifs.",
          "La <b>fréquence</b> d'une valeur = effectif de la valeur ÷ effectif total. Elle s'écrit en fraction, en décimal ou en pourcentage. Exemple : 8 élèves sur 25 font du football : 8 ÷ 25 = 0,32, soit <b>32 %</b>.",
          "La somme de toutes les fréquences vaut <b>1</b>, soit 100 % : c'est une bonne vérification.",
          "Les <b>effectifs cumulés croissants</b> donnent le nombre de valeurs inférieures ou égales à chaque valeur. Ils servent à trouver la médiane dans un tableau."
        ]
      },
      {
        titre: "Lire et représenter des données",
        points: [
          "Un <b>tableau d'effectifs</b> range les valeurs et leurs effectifs. On vérifie toujours le total.",
          "Le <b>diagramme en bâtons</b> : un bâton par valeur, de hauteur proportionnelle à l'effectif. On lit la valeur sur l'axe horizontal et l'effectif sur l'axe vertical. Ici, 9 élèves ont un frère ou une sœur, et N = 4 + 9 + 5 + 2 = 20." + DIAG_FRERES,
          "Le <b>diagramme circulaire</b> : chaque secteur a un angle proportionnel à l'effectif. <b>Angle = fréquence × 360°</b>. Exemple : 8 élèves sur 25 → 8 ÷ 25 × 360 = <b>115,2°</b>.",
          "L'<b>histogramme</b> représente des données regroupées en classes, par exemple des tailles de 150 à 160 cm, de 160 à 170 cm… : on y lit l'effectif de chaque classe.",
          "Avant de répondre, on lit le <b>titre</b>, les <b>axes</b>, les <b>unités</b> et la <b>légende</b> du graphique."
        ]
      },
      {
        titre: "La moyenne",
        points: [
          "La <b>moyenne</b> est la somme de toutes les valeurs divisée par l'effectif total. Exemple : 12 ; 15 ; 9 ; 14 → (12 + 15 + 9 + 14) ÷ 4 = 50 ÷ 4 = <b>12,5</b>.",
          "Avec un <b>tableau d'effectifs</b>, on multiplie chaque valeur par son effectif, on additionne, puis on divise par l'effectif total : c'est une <b>moyenne pondérée</b>. Notes : 10 (3 élèves), 12 (5 élèves), 15 (2 élèves) → (10 × 3 + 12 × 5 + 15 × 2) ÷ 10 = 120 ÷ 10 = <b>12</b>.",
          "Avec des <b>coefficients</b>, même calcul : 14 (coefficient 2) et 8 (coefficient 1) → (14 × 2 + 8 × 1) ÷ 3 = 36 ÷ 3 = <b>12</b>. On divise par la <b>somme des coefficients</b>, pas par le nombre de notes.",
          "Retrouver une valeur manquante : pour 13 de moyenne sur 4 notes, il faut un total de 4 × 13 = 52. Avec 12, 11 et 13 (total 36), la 4ᵉ note doit être 52 − 36 = <b>16</b>.",
          "La moyenne est toujours comprise entre la plus petite et la plus grande valeur, mais ce n'est pas forcément une valeur de la série. Elle est <b>sensible aux valeurs extrêmes</b>."
        ]
      },
      {
        titre: "La médiane",
        points: [
          "La <b>médiane</b> partage la série <b>rangée dans l'ordre croissant</b> en deux groupes de même effectif : au moins la moitié des valeurs sont inférieures ou égales à la médiane, et au moins la moitié sont supérieures ou égales.",
          "Étape 1 : <b>ranger</b> les valeurs dans l'ordre croissant, en gardant les valeurs répétées. Étape 2 : compter l'effectif total N.",
          "<b>N impair</b> : la médiane est la valeur du milieu, de rang (N + 1) ÷ 2. Exemple : 3 ; 5 ; 5 ; 8 ; 9 ; 12 ; 15 (N = 7) → rang 4 → médiane <b>8</b>.",
          "<b>N pair</b> : la médiane est la moyenne des deux valeurs du milieu, de rangs N ÷ 2 et N ÷ 2 + 1. Exemple : 2 ; 4 ; 9 ; 11 ; 12 ; 20 (N = 6) → rangs 3 et 4 → (9 + 11) ÷ 2 = <b>10</b>. La médiane n'est pas forcément une valeur de la série.",
          "Dans un <b>tableau d'effectifs</b>, on utilise les effectifs cumulés. Exemple du diagramme ci-dessus (N = 20) : la médiane est entre la 10ᵉ et la 11ᵉ valeur. Effectifs cumulés : 4 ; 13 ; 18 ; 20. Les valeurs de rang 5 à 13 valent 1, donc la médiane est <b>1</b>."
        ],
        exemple: "<b>Énoncé</b> : les notes de 9 élèves sont 12 ; 7 ; 15 ; 10 ; 18 ; 9 ; 12 ; 14 ; 11. Déterminer la médiane et l'interpréter.<br><b>Rédaction</b> : On range les notes : 7 ; 9 ; 10 ; 11 ; <b>12</b> ; 12 ; 14 ; 15 ; 18.<br>L'effectif total est 9, impair : 9 = 4 + 1 + 4. La médiane est la 5ᵉ note.<br><b>La médiane est 12</b> : au moins la moitié des élèves ont 12 ou moins, et au moins la moitié ont 12 ou plus."
      },
      {
        titre: "L'étendue, et comparer deux séries",
        points: [
          "L'<b>étendue</b> = plus grande valeur − plus petite valeur. Exemple : 12 ; 7 ; 19 ; 4 ; 15 → 19 − 4 = <b>15</b>. Plus elle est grande, plus les valeurs sont <b>dispersées</b>.",
          "La moyenne et la médiane sont des indicateurs de <b>position</b> (le « centre » de la série) ; l'étendue est un indicateur de <b>dispersion</b>.",
          "Moyenne ou médiane ? Cinq salaires : 1 500 ; 1 600 ; 1 700 ; 1 800 ; 9 000 €. Moyenne = 15 600 ÷ 5 = <b>3 120 €</b> ; médiane = <b>1 700 €</b>. Le salaire de 9 000 € tire la moyenne vers le haut : ici, la médiane représente mieux la série.",
          "Comparer deux séries : deux classes ont la même moyenne, 12, mais la classe A a une étendue de 4 et la classe B de 15. Les notes de A sont plus <b>regroupées</b>, celles de B plus dispersées.",
          "Pour comparer, on cite les nombres : « La médiane de A (13) est supérieure à celle de B (11), donc… »."
        ]
      },
      {
        titre: "Les statistiques avec un tableur",
        points: [
          "Une formule commence toujours par <b>=</b>. B2:B21 désigne toutes les cellules de B2 à B21.",
          "<b>=SOMME(B2:B21)</b> additionne ; <b>=MOYENNE(B2:B21)</b> calcule la moyenne ; <b>=MEDIANE(B2:B21)</b> la médiane ; <b>=MAX(B2:B21)-MIN(B2:B21)</b> l'étendue.",
          "Moyenne pondérée : valeurs en ligne 1 et effectifs en ligne 2 (colonnes B à H). On écrit <b>=B1*B2</b> en B3 et on l'étire jusqu'à H3, puis <b>=SOMME(B3:H3)/SOMME(B2:H2)</b>.",
          "Quand on étire une formule vers la droite, les lettres changent (B devient C, puis D…). Pour garder une cellule fixe, comme l'effectif total en I2, on écrit <b>$I$2</b> : <b>=B2/$I$2</b> donne la fréquence de chaque valeur.",
          "Au brevet, la question type est : « Quelle formule a-t-on saisie dans la cellule I2 ? ». On écrit la formule complète, avec le signe =."
        ]
      },
      {
        titre: "Au brevet : les questions types",
        points: [
          "<b>Lire</b> un graphique ou un tableau : un effectif, une fréquence, un pourcentage. Vérifier l'effectif total.",
          "<b>Calculer</b> une moyenne (souvent pondérée), une médiane, une étendue : poser le calcul, donner le résultat avec l'arrondi demandé.",
          "<b>Interpréter la médiane</b> par une phrase : « Au moins la moitié des élèves ont lu 3 livres ou moins. »",
          "<b>Valider ou réfuter une affirmation</b> : « plus de la moitié des élèves… » se vérifie avec la médiane, « en moyenne… » avec la moyenne. On conclut : « L'affirmation est vraie (ou fausse) », avec le calcul.",
          "<b>Ajouter une valeur</b> : on recalcule la moyenne (nouvelle somme ÷ nouvel effectif). Une valeur extrême change beaucoup la moyenne, mais peu ou pas la médiane."
        ]
      }
    ],

    mots: [
      ["Population", "Ensemble étudié, par exemple les élèves d'une classe."],
      ["Individu", "Chaque élément de la population."],
      ["Caractère", "Ce que l'on observe chez chaque individu : quantitatif (un nombre) ou qualitatif (une catégorie)."],
      ["Effectif", "Nombre de fois qu'une valeur apparaît dans la série."],
      ["Effectif total", "Nombre total de données : la somme de tous les effectifs."],
      ["Fréquence", "Effectif d'une valeur divisé par l'effectif total, en décimal ou en pourcentage."],
      ["Effectifs cumulés croissants", "Nombre de valeurs inférieures ou égales à une valeur donnée."],
      ["Moyenne", "Somme des valeurs divisée par l'effectif total."],
      ["Moyenne pondérée", "Moyenne où chaque valeur compte autant de fois que son effectif ou son coefficient."],
      ["Médiane", "Valeur qui partage la série rangée en deux groupes de même effectif."],
      ["Étendue", "Différence entre la plus grande et la plus petite valeur de la série."],
      ["Diagramme en bâtons", "Graphique avec un bâton par valeur, de hauteur proportionnelle à l'effectif."],
      ["Diagramme circulaire", "Disque partagé en secteurs dont les angles sont proportionnels aux effectifs : angle = fréquence × 360°."],
      ["Valeur extrême", "Valeur très éloignée des autres, qui modifie beaucoup la moyenne mais peu la médiane."]
    ],

    quiz: [
      { q: "Dans la série 4 ; 7 ; 7 ; 9 ; 13, quel est l'effectif de la valeur 7 ?",
        choix: ["7", "2", "5", "1"],
        bonne: 1,
        why: "La valeur 7 apparaît 2 fois : son effectif est 2. L'effectif total, lui, est 5." },

      { q: "Dans une classe de 25 élèves, 10 font du sport en club. Quelle est la fréquence de ces élèves ?",
        choix: ["10 %", "2,5", "0,25", "0,4"],
        bonne: 3,
        why: "Fréquence = effectif ÷ effectif total = 10 ÷ 25 = 0,4, soit 40 %." },

      { q: "Quelle est la moyenne de 8 ; 11 ; 14 ; 15 ?",
        choix: ["12", "11,5", "13", "48"],
        bonne: 0,
        why: "(8 + 11 + 14 + 15) ÷ 4 = 48 ÷ 4 = 12." },

      { q: "Quelle est la médiane de 3 ; 5 ; 8 ; 10 ; 21 ?",
        choix: ["8", "9,4", "10", "5"],
        bonne: 0,
        why: "5 valeurs rangées : la médiane est la 3e, 8. (9,4 est la moyenne.)" },

      { q: "Quelle est la médiane de 2 ; 4 ; 9 ; 11 ; 12 ; 20 ?",
        choix: ["9", "11", "10", "9,7"],
        bonne: 2,
        why: "6 valeurs : moyenne des 3e et 4e valeurs, (9 + 11) ÷ 2 = 10." },

      { q: "Quelle est l'étendue de la série 12 ; 7 ; 19 ; 4 ; 15 ?",
        choix: ["15", "19", "11", "4"],
        bonne: 0,
        why: "Étendue = plus grande valeur − plus petite valeur = 19 − 4 = 15." },

      { q: "Avant de chercher la médiane d'une série, il faut d'abord :",
        choix: ["calculer la moyenne", "ranger les valeurs dans l'ordre croissant", "calculer l'étendue", "supprimer les valeurs extrêmes"],
        bonne: 1,
        why: "La médiane est la valeur du milieu de la série rangée : sans ranger, on se trompe." },

      { q: "Une série a 31 valeurs rangées dans l'ordre croissant. La médiane est la valeur de rang :",
        choix: ["15", "15,5", "16", "31"],
        bonne: 2,
        why: "31 est impair : rang (31 + 1) ÷ 2 = 16. Il reste 15 valeurs avant et 15 après." },

      { q: "Une série a 40 valeurs rangées dans l'ordre croissant. La médiane est :",
        choix: ["la 20e valeur", "la 21e valeur", "la moyenne des 19e et 20e valeurs", "la moyenne des 20e et 21e valeurs"],
        bonne: 3,
        why: "40 est pair : on prend la moyenne des valeurs de rangs 40 ÷ 2 = 20 et 21." },

      { q: "Notes : 10 (3 élèves), 12 (5 élèves), 15 (2 élèves). Quelle est la moyenne ?",
        choix: ["12,3", "12", "11,5", "37"],
        bonne: 1,
        why: "(10 × 3 + 12 × 5 + 15 × 2) ÷ 10 = 120 ÷ 10 = 12. Il faut tenir compte des effectifs." },

      { q: "Un élève a 14 (coefficient 2) et 8 (coefficient 1). Quelle est sa moyenne ?",
        choix: ["11", "10", "13", "12"],
        bonne: 3,
        why: "(14 × 2 + 8 × 1) ÷ 3 = 36 ÷ 3 = 12, et non (14 + 8) ÷ 2 = 11." },

      { q: "Salaires : 1 500 ; 1 600 ; 1 700 ; 1 800 ; 9 000 €. Quel indicateur représente le mieux un salaire habituel ?",
        choix: ["la moyenne", "la médiane", "l'étendue", "l'effectif total"],
        bonne: 1,
        why: "La moyenne (3 120 €) est tirée vers le haut par 9 000 € ; la médiane (1 700 €) n'est pas influencée par cette valeur extrême." },

      { q: "Dans un diagramme circulaire, une catégorie a une fréquence de 25 %. Quel est l'angle de son secteur ?",
        choix: ["25°", "90°", "45°", "100°"],
        bonne: 1,
        why: "Angle = fréquence × 360° = 0,25 × 360 = 90°." },

      { q: "12 élèves sur 30 viennent en bus. Dans un diagramme circulaire, l'angle de cette catégorie est :",
        choix: ["120°", "12°", "144°", "40°"],
        bonne: 2,
        why: "12 ÷ 30 = 0,4 et 0,4 × 360 = 144°." },

      { q: "La moyenne de 4 notes est 11. Quelle est la somme de ces 4 notes ?",
        choix: ["44", "15", "11", "2,75"],
        bonne: 0,
        why: "Moyenne = somme ÷ 4, donc somme = 4 × 11 = 44." },

      { q: "Trois notes ont pour moyenne 12. Quelle 4e note faut-il pour obtenir 13 de moyenne ?",
        choix: ["14", "13", "16", "15"],
        bonne: 2,
        why: "Il faut un total de 4 × 13 = 52. Les trois notes font 3 × 12 = 36 : il manque 52 − 36 = 16." },

      { q: "Dans un tableur, les notes sont dans les cellules B2 à B21. Quelle formule donne leur moyenne ?",
        choix: ["=SOMME(B2:B21)", "=B2+B21/2", "MOYENNE(B2;B21)", "=MOYENNE(B2:B21)"],
        bonne: 3,
        why: "Une formule commence par = et B2:B21 désigne toutes les cellules de B2 à B21." },

      { q: "Que calcule la formule =MAX(B2:B21)-MIN(B2:B21) ?",
        choix: ["la moyenne", "la médiane", "l'étendue", "l'effectif total"],
        bonne: 2,
        why: "Plus grande valeur moins plus petite valeur : c'est l'étendue." },

      { q: "La médiane d'une série de notes est 11. Que peut-on affirmer ?",
        choix: ["La moyenne est 11.", "Au moins la moitié des notes sont inférieures ou égales à 11.", "Aucune note ne vaut 11.", "Toutes les notes sont entre 10 et 12."],
        bonne: 1,
        why: "La médiane partage la série en deux : au moins la moitié des notes sont ≤ 11, au moins la moitié ≥ 11." },

      { q: "Deux classes ont la même moyenne, 12. La classe A a une étendue de 4, la classe B de 15. Que peut-on dire ?",
        choix: ["Les notes de A sont plus regroupées.", "La classe B a de meilleures notes.", "La classe A a de meilleures notes.", "Les deux classes ont les mêmes notes."],
        bonne: 0,
        why: "Même moyenne, mais une étendue plus petite : les notes de A sont moins dispersées." },

      { q: "Quel caractère est qualitatif ?",
        choix: ["la taille en cm", "le nombre de frères et sœurs", "le sport préféré", "la note au brevet blanc"],
        bonne: 2,
        why: "Le sport préféré n'est pas un nombre : c'est un caractère qualitatif." },

      { q: "4 élèves ont 0 frère ou sœur, 9 en ont 1, 5 en ont 2 et 2 en ont 3. Quelle est la médiane ?",
        choix: ["1", "1,5", "2", "0"],
        bonne: 0,
        why: "N = 20 : médiane entre la 10e et la 11e valeur. Effectifs cumulés : 4 ; 13 ; … Les valeurs de rang 5 à 13 valent 1." },

      { q: "Avec les mêmes données (0 : 4 élèves ; 1 : 9 ; 2 : 5 ; 3 : 2), quelle est la moyenne ?",
        choix: ["1,5", "5", "6,25", "1,25"],
        bonne: 3,
        why: "(0 × 4 + 1 × 9 + 2 × 5 + 3 × 2) ÷ 20 = 25 ÷ 20 = 1,25." },

      { q: "On ajoute à une série une valeur beaucoup plus grande que les autres. Que se passe-t-il ?",
        choix: ["La moyenne augmente beaucoup, la médiane change peu.", "La médiane augmente beaucoup, la moyenne change peu.", "Ni la moyenne ni la médiane ne changent.", "L'étendue diminue."],
        bonne: 0,
        why: "La moyenne est sensible aux valeurs extrêmes ; la médiane bouge au plus d'un rang." },

      { q: "La fréquence d'une valeur est 0,15. En pourcentage, cela fait :",
        choix: ["1,5 %", "0,15 %", "85 %", "15 %"],
        bonne: 3,
        why: "0,15 = 15/100 = 15 %." },

      { q: "La somme des fréquences de toutes les valeurs d'une série est égale à :",
        choix: ["0", "100", "1, soit 100 %", "l'effectif total"],
        bonne: 2,
        why: "Chaque fréquence est une part du total : toutes ensemble, elles font 1, soit 100 %." }
    ]
  });
})();
