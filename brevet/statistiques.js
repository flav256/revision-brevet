/* =========================================================
   Statistiques (chapitre 8) : deux sessions de révision,
   rangées après « Scratch et algorithmique » (sam-maths-scratch).
   - moyenne, médiane, étendue : l'essentiel, un QCM, 3 exercices ;
   - un exercice type brevet : diagramme, tableur, affirmation.
   Niveau du programme de 3ᵉ (pas de quartiles).
   ========================================================= */
(() => {
  /* diagramme en bâtons : [[valeur, effectif], …] */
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
  const LIVRES = [[0, 2], [1, 4], [2, 6], [3, 5], [4, 4], [5, 3], [6, 1]];
  const DIAG_LIVRES = batons(LIVRES, 'Nombre de livres lus',
    "Diagramme en bâtons : 2 élèves ont lu 0 livre, 4 en ont lu 1, 6 en ont lu 2, 5 en ont lu 3, 4 en ont lu 4, 3 en ont lu 5 et 1 en a lu 6.");
  const td = l => l.map(x => `<td>${x}</td>`).join('');
  const TABLEUR = `<table class="tab tableur">
<tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th></tr>
<tr><th>1</th><td class="g">Nombre de livres</td>${td(LIVRES.map(d => d[0]))}<td class="g">Total</td></tr>
<tr><th>2</th><td class="g">Effectif</td>${td(LIVRES.map(d => d[1]))}<td>25</td></tr>
<tr><th>3</th><td class="g">Livres × effectif</td>${td(LIVRES.map(d => d[0] * d[1]))}<td>68</td></tr>
<tr><th>4</th><td class="g">Moyenne</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</table>`;

  const sessions = [
    {
      id: 'maths-stats',
      matiere: 'maths',
      titre: 'Statistiques : moyenne, médiane, étendue',
      cours: ['ma-ch8'],
      methodes: ['ma-m2'],
      blocs: [
        { type: 'html', titre: "L'essentiel", sous: 'lire, puis cacher',
          html: `<ul>
<li><b>Effectif</b> : nombre de fois qu'une valeur apparaît. <b>Effectif total</b> N : nombre de données. <b>Fréquence</b> = effectif ÷ N (× 100 pour l'avoir en %).</li>
<li><b>Moyenne</b> = somme des valeurs ÷ N. Avec un tableau : (valeur × effectif + valeur × effectif + …) ÷ N. Avec des coefficients, on divise par la <b>somme des coefficients</b>.</li>
<li><b>Médiane</b> : on <b>range</b> les valeurs. N impair → la valeur de rang (N + 1) ÷ 2 ; N pair → la moyenne des valeurs de rangs N ÷ 2 et N ÷ 2 + 1.</li>
<li>Elle partage la série en deux : <b>au moins la moitié</b> des valeurs sont inférieures ou égales à la médiane, au moins la moitié supérieures ou égales.</li>
<li><b>Étendue</b> = plus grande valeur − plus petite valeur. Une valeur extrême change beaucoup la moyenne, peu la médiane.</li>
<li>Diagramme circulaire : <b>angle = fréquence × 360°</b>. Tableur : =MOYENNE(B2:B20), =MEDIANE(B2:B20), =MAX(B2:B20)-MIN(B2:B20).</li>
</ul>` },
        { type: 'qcm', titre: 'QCM', sous: 'sans le cours, une seule bonne réponse',
          questions: [
            { q: 'Effectif total de la série 5 ; 8 ; 8 ; 10 ; 12 ; 12 ; 12 :', choix: ['7', '12', '67', '3'], bonne: 0 },
            { q: 'Moyenne de 6 ; 9 ; 10 ; 15 :', choix: ['9,5', '10', '40', '9'], bonne: 1 },
            { q: 'Médiane de 6 ; 9 ; 10 ; 15 :', choix: ['10', '9', '9,5', '10,5'], bonne: 2 },
            { q: 'Étendue de 6 ; 9 ; 10 ; 15 :', choix: ['9', '15', '21', '6'], bonne: 0 },
            { q: 'Une valeur apparaît 6 fois dans une série de 24 valeurs. Sa fréquence est :', choix: ['6 %', '0,4', '4', '25 %'], bonne: 3 },
            { q: 'Notes : 8 (coefficient 1) et 14 (coefficient 3). La moyenne est :', choix: ['11', '12,5', '13', '22'], bonne: 1 },
            { q: 'Une série de 15 valeurs est rangée. La médiane est :', choix: ['la 7e valeur', 'la moyenne des 7e et 8e valeurs', 'la 8e valeur', 'la 15e valeur'], bonne: 2 },
            { q: 'Dans un tableur, =SOMME(B2:B6)/5 calcule :', choix: ['la médiane de B2 à B6', 'la moyenne de B2 à B6', "l'étendue de B2 à B6", "l'effectif total"], bonne: 1 },
            { q: '9 élèves sur 36 viennent à vélo. Dans un diagramme circulaire, leur angle est :', choix: ['9°', '36°', '90°', '45°'], bonne: 2 },
            { q: 'Le temps médian d\'une course est 8 min. Donc :', choix: ['tous les élèves ont couru en 8 min', 'au moins la moitié des élèves ont mis 8 min ou moins', 'le temps moyen est 8 min', 'personne n\'a mis plus de 8 min'], bonne: 1 }
          ] },
        { type: 'html', titre: 'Exercices', sous: 'au brouillon ou sur une copie, calculatrice autorisée',
          html: `<div class="ex"><h4>Exercice 1 — Le 50 mètres</h4>
<p>Temps, en secondes, de 9 élèves au 50 m : 8,9 ; 7,6 ; 9,4 ; 8,1 ; 10,2 ; 7,9 ; 8,6 ; 9,0 ; 8,3.</p>
<ol>
<li>Ranger les temps dans l'ordre croissant, puis déterminer la médiane.</li>
<li>Calculer le temps moyen, arrondi au dixième.</li>
<li>Calculer l'étendue de la série.</li>
<li>Un dixième élève court en 8,0 s. Quelle est la nouvelle médiane ?</li>
</ol></div>
<div class="ex"><h4>Exercice 2 — La moyenne de Léa</h4>
<p>Les notes de Léa ce trimestre :</p>
<table class="tab"><tr><th>Note</th><td>13</td><td>9</td><td>16</td></tr><tr><th>Coefficient</th><td>1</td><td>2</td><td>1</td></tr></table>
<ol>
<li>Calculer la moyenne de Léa.</li>
<li>Il reste un devoir de coefficient 2. Quelle note doit-elle obtenir pour avoir exactement 12 de moyenne ?</li>
<li>Peut-elle encore obtenir 15 de moyenne ? Justifier.</li>
</ol></div>
<div class="ex"><h4>Exercice 3 — Frères et sœurs</h4>
<p>On a demandé aux 20 élèves d'une classe combien ils ont de frères et sœurs.</p>
<table class="tab"><tr><th>Frères et sœurs</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>Effectif</th><td>3</td><td>8</td><td>5</td><td>3</td><td>1</td></tr></table>
<ol>
<li>Quelle est la fréquence des élèves qui ont 2 frères et sœurs ? Donner le résultat en pourcentage.</li>
<li>Calculer le nombre moyen de frères et sœurs.</li>
<li>Déterminer la médiane de la série.</li>
<li>Dans un diagramme circulaire, quel angle faut-il pour les élèves qui ont 1 frère ou sœur ?</li>
</ol></div>` }
      ],
      corrige: `<p><b>Ex. 1</b></p>
<p>1) 7,6 ; 7,9 ; 8,1 ; 8,3 ; <b>8,6</b> ; 8,9 ; 9,0 ; 9,4 ; 10,2. L'effectif total est 9, impair : 9 = 4 + 1 + 4. La médiane est la 5ᵉ valeur : <b>8,6 s</b>.</p>
<p>2) Somme : 78. Moyenne : 78 ÷ 9 ≈ <b>8,7 s</b>.</p>
<p>3) Étendue : 10,2 − 7,6 = <b>2,6 s</b>.</p>
<p>4) 10 valeurs : 7,6 ; 7,9 ; 8,0 ; 8,1 ; <b>8,3</b> ; <b>8,6</b> ; 8,9 ; 9,0 ; 9,4 ; 10,2. N est pair : moyenne des 5ᵉ et 6ᵉ valeurs, (8,3 + 8,6) ÷ 2 = <b>8,45 s</b>.</p>
<p><b>Ex. 2</b></p>
<p>1) (13 × 1 + 9 × 2 + 16 × 1) ÷ (1 + 2 + 1) = 47 ÷ 4 = <b>11,75</b>.</p>
<p>2) Avec le dernier devoir, la somme des coefficients est 6. Pour 12 de moyenne, il faut 12 × 6 = 72 points. Il manque 72 − 47 = 25 points, comptés 2 fois : la note doit être 25 ÷ 2 = <b>12,5</b>.</p>
<p>3) Pour 15 de moyenne, il faut 15 × 6 = 90 points : il manque 90 − 47 = 43, soit une note de 43 ÷ 2 = 21,5. C'est plus que 20 : <b>c'est impossible</b>.</p>
<p><b>Ex. 3</b></p>
<p>1) 5 ÷ 20 = 0,25, soit <b>25 %</b>.</p>
<p>2) (0 × 3 + 1 × 8 + 2 × 5 + 3 × 3 + 4 × 1) ÷ 20 = 31 ÷ 20 = <b>1,55</b> frère ou sœur en moyenne.</p>
<p>3) N = 20, pair : médiane = moyenne des 10ᵉ et 11ᵉ valeurs. Effectifs cumulés : 3 ; 11 ; 16 ; 19 ; 20. Les valeurs de rang 4 à 11 valent 1 : la médiane est <b>1</b>.</p>
<p>4) 8 ÷ 20 × 360 = <b>144°</b>.</p>
<div class="exemple-redige">Le piège : pour la médiane d'un tableau, on ne prend pas la valeur « du milieu du tableau » (ici 2), mais la valeur du milieu de la série rangée : il faut compter avec les effectifs.</div>`
    },

    {
      id: 'maths-stats-brevet',
      matiere: 'maths',
      titre: 'Statistiques : exercice type brevet',
      cours: ['ma-ch8'],
      methodes: ['ma-m2'],
      blocs: [
        { type: 'html', titre: "L'essentiel", sous: 'rédiger les questions de statistiques',
          html: `<ul>
<li>Toujours <b>vérifier l'effectif total</b> (la somme des effectifs) avant de calculer.</li>
<li><b>Moyenne</b> : poser le calcul (valeur × effectif + …) ÷ effectif total, puis donner l'arrondi demandé avec le signe ≈.</li>
<li><b>Médiane</b> : N impair → rang (N + 1) ÷ 2 ; N pair → moyenne des rangs N ÷ 2 et N ÷ 2 + 1. On s'aide des <b>effectifs cumulés</b>.</li>
<li><b>Interpréter</b> la médiane par une phrase : « Au moins la moitié des élèves ont lu 3 livres ou moins. »</li>
<li><b>Tableur</b> : une formule commence par = : =SOMME(B2:H2), =B1*B2, =I3/I2.</li>
<li><b>Affirmation</b> : conclure par « vraie » ou « fausse », avec un argument chiffré (la médiane pour « la moitié », la moyenne pour « en moyenne »).</li>
</ul>` },
        { type: 'qcm', titre: 'QCM', sous: 'pour s\'échauffer',
          questions: [
            { q: 'Les effectifs sont dans les cellules B2 à H2. Pour l\'effectif total, on saisit en I2 :', choix: ['SOMME(B2:H2)', '=B2+H2', '=SOMME(B2:H2)', '=MOYENNE(B2:H2)'], bonne: 2 },
            { q: 'La taille médiane d\'une classe est 1,62 m. Donc :', choix: ['la taille moyenne est 1,62 m', 'au moins la moitié des élèves mesurent 1,62 m ou plus', 'aucun élève ne mesure 1,62 m', 'tous les élèves mesurent entre 1,60 m et 1,64 m'], bonne: 1 },
            { q: 'On ajoute une valeur très grande à une série de 30 valeurs. La moyenne :', choix: ['augmente', 'diminue', 'ne change pas', 'devient égale à la médiane'], bonne: 0 },
            { q: '25 élèves sont rangés selon leur note. La médiane est la note de l\'élève de rang :', choix: ['12', '12,5', '13', '25'], bonne: 2 },
            { q: 'La note médiane d\'une classe est 9. « Plus de la moitié des élèves ont plus de 10. » Cette affirmation est :', choix: ['vraie', 'fausse', 'impossible à vérifier', 'vraie si la moyenne dépasse 10'], bonne: 1 }
          ] },
        { type: 'html', titre: 'Exercices', sous: 'environ 25 minutes, calculatrice autorisée',
          html: `<div class="ex"><h4>Exercice type brevet — Les livres de l'été</h4>
<p>Au retour des vacances, le professeur documentaliste a demandé aux élèves de 3ᵉ B combien de livres ils avaient lus pendant l'été. Les réponses sont représentées par ce diagramme.</p>
${DIAG_LIVRES}
<p>Il a ensuite saisi les résultats dans un tableur :</p>
${TABLEUR}
<ol>
<li>Combien d'élèves de 3ᵉ B ont répondu ?</li>
<li>Quel pourcentage des élèves ont lu au moins 4 livres ?</li>
<li>a) Quelle formule a été saisie dans la cellule I2 ?<br>b) Quelle formule a été saisie dans la cellule B3, puis étirée jusqu'à H3 ?<br>c) Quelle formule faut-il saisir dans la cellule I4 pour obtenir le nombre moyen de livres lus ? Quel nombre s'affiche ?</li>
<li>Déterminer la médiane de cette série, puis interpréter ce résultat par une phrase.</li>
<li>En 3ᵉ A, le nombre médian de livres lus est 2. Le documentaliste affirme : « En 3ᵉ A, plus de la moitié des élèves ont lu au moins 3 livres. » A-t-il raison ? Justifier.</li>
<li>Un nouvel élève arrive en 3ᵉ B : il a lu 15 livres cet été. Le nombre moyen de livres lus change-t-il ? Et la médiane ? Justifier.</li>
</ol></div>` }
      ],
      corrige: `<p>1) 2 + 4 + 6 + 5 + 4 + 3 + 1 = <b>25 élèves</b>.</p>
<p>2) Au moins 4 livres : 4 + 3 + 1 = 8 élèves. 8 ÷ 25 = 0,32, soit <b>32 %</b>.</p>
<p>3) a) <b>=SOMME(B2:H2)</b>. b) <b>=B1*B2</b>. c) <b>=I3/I2</b> ; elle affiche 68 ÷ 25 = <b>2,72</b> : en moyenne, un élève a lu 2,72 livres.</p>
<p>4) N = 25, impair : 25 = 12 + 1 + 12, la médiane est la 13ᵉ valeur. Effectifs cumulés : 2 ; 6 ; 12 ; 17 ; 21 ; 24 ; 25. Les valeurs de rang 13 à 17 valent 3 : la médiane est <b>3 livres</b>.</p>
<div class="exemple-redige">Interprétation : au moins la moitié des élèves de 3ᵉ B ont lu 3 livres ou moins, et au moins la moitié en ont lu 3 ou plus.</div>
<p>5) La médiane de 3ᵉ A est 2 : au moins la moitié des élèves ont lu 2 livres ou moins. Il en reste donc au plus la moitié qui ont lu 3 livres ou plus. <b>L'affirmation est fausse.</b></p>
<p>6) Moyenne : (68 + 15) ÷ 26 = 83 ÷ 26 ≈ <b>3,2</b>. Elle augmente (elle était de 2,72).<br>Médiane : N = 26, pair : moyenne des 13ᵉ et 14ᵉ valeurs. Le nouvel élève se range en dernier ; les valeurs de rang 13 à 17 valent toujours 3 : <b>la médiane reste 3</b>.<br>Une valeur extrême modifie la moyenne, mais pas la médiane.</p>`
    }
  ];

  const S = DATA.brevet.sessions;
  const i = S.findIndex(s => s.id === 'sam-maths-scratch');
  S.splice(i < 0 ? S.length : i + 1, 0, ...sessions);
})();
