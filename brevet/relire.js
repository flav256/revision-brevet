/* =========================================================
   Fiches « À relire » : des exemples corrigés, courts, avec un
   petit schéma chacun. À relire juste avant un contrôle.
   Chaque fiche s'imprime sur UNE page A4 (#/imprimer/relire/id) ;
   à l'écran : #/relire/id.
   Un exemple = { titre, enonce, fig (SVG), sol (lignes HTML), piege }.
   ========================================================= */
(() => {
  DATA.relire = DATA.relire || [];

  /* ---------- petits outils de dessin (viewBox de 120 de large) ---------- */
  const r1 = n => Math.round(n * 10) / 10;
  /* pointe de flèche ouverte en (x, y), dans la direction a (radians) */
  const tete = (x, y, a, k = 4.4) => {
    const p = t => `${r1(x - k * Math.cos(a + t))} ${r1(y - k * Math.sin(a + t))}`;
    return `<path d="M${p(0.5)} L${x} ${y} L${p(-0.5)}" fill="none"/>`;
  };
  const fleche = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` + tete(x2, y2, Math.atan2(y2 - y1, x2 - x1));
  /* courbe de Bézier (x1,y1) → (x2,y2), pointe à l'arrivée */
  const courbe = (x1, y1, c1x, c1y, c2x, c2y, x2, y2, tirets) =>
    `<path d="M${x1} ${y1} C${c1x} ${c1y} ${c2x} ${c2y} ${x2} ${y2}" fill="none"${tirets ? ' stroke-dasharray="3 2.4"' : ''}/>`
    + tete(x2, y2, Math.atan2(y2 - c2y, x2 - c2x));
  const svg = (h, label, corps) =>
    `<svg viewBox="0 0 120 ${h}" role="img" aria-label="${label}" stroke-linecap="round" stroke-linejoin="round">${corps}</svg>`;
  const boite = (x, y, w, h, texte, cls = '') =>
    `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><text x="${x + w / 2}" y="${y + h / 2 + 3.6}" text-anchor="middle" stroke="none">${texte}</text>`;

  /* ---------- les schémas ---------- */
  const figTableau = svg(50, "Tableau : 2 kg, 7 euros ; 5 kg, 17,5 euros ; 8 kg, 28 euros. Une flèche « fois 3,5 » va de la ligne du haut à celle du bas.", `
    <rect class="al" x="2" y="4" width="20" height="38" rx="2"/>
    <g fill="none" stroke="currentColor" stroke-width=".9">
      <rect x="2" y="4" width="92" height="38" rx="2"/><line x1="2" y1="23" x2="94" y2="23"/>
      <line x1="22" y1="4" x2="22" y2="42"/><line x1="46" y1="4" x2="46" y2="42"/><line x1="70" y1="4" x2="70" y2="42"/></g>
    <g font-size="10" text-anchor="middle">
      <text x="12" y="17">kg</text><text x="34" y="17">2</text><text x="58" y="17">5</text><text x="82" y="17">8</text>
      <text x="12" y="36">€</text><text x="34" y="36">7</text><text x="58" y="36">17,5</text><text x="82" y="36">28</text></g>
    <g class="ac" stroke-width="1.4">${courbe(97, 12, 110, 15, 110, 31, 98, 34)}</g>
    <text class="at" x="119" y="49" font-size="10" font-weight="700" text-anchor="end">× 3,5</text>`);

  const figCroix = svg(60, "Tableau : 100 km donne 6 L, 350 km donne x litres. Les produits en croix relient 6 et 350, puis 100 et x.", `
    <g fill="none" stroke="currentColor" stroke-width=".9">
      <rect x="22" y="2" width="80" height="40" rx="2"/><line x1="22" y1="22" x2="102" y2="22"/><line x1="62" y1="2" x2="62" y2="42"/></g>
    <g font-size="10" text-anchor="middle">
      <text x="11" y="15.5">km</text><text x="11" y="35.5">L</text>
      <text x="42" y="15.5">100</text><text x="82" y="15.5">350</text>
      <text x="42" y="35.5" class="at" font-weight="700">6</text><text x="82" y="35.5" font-weight="700">x</text></g>
    <line class="ac" x1="50" y1="30" x2="73" y2="14" stroke-width="1.5"/>
    <line x1="51" y1="14" x2="74" y2="30" stroke="currentColor" stroke-width="1" stroke-dasharray="2.5 2"/>
    <text x="62" y="56" font-size="10" text-anchor="middle">x = <tspan class="at" font-weight="700">6 × 350</tspan> ÷ 100</text>`);

  const fx = f => r1(14 + 9 * f), fy = e => r1(58 - 2 * e);
  const figGraphe = svg(68, "Graphique : la droite A part de l'origine et monte de 2 euros par film ; la droite B part de 8 euros et monte de 1 euro par film.", `
    <g stroke="#C5CDD9" stroke-width=".6">${[2, 4, 6, 8, 10].map(f => `<line x1="${fx(f)}" y1="${fy(0)}" x2="${fx(f)}" y2="${fy(24)}"/>`).join('')}${[8, 16, 24].map(e => `<line x1="${fx(0)}" y1="${fy(e)}" x2="${fx(10.6)}" y2="${fy(e)}"/>`).join('')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(fx(0), fy(0), fx(11.4), fy(0))}${fleche(fx(0), fy(0), fx(0), fy(26.5))}</g>
    <g font-size="8.5" text-anchor="end"><text x="${fx(0) - 2.5}" y="${fy(0) + 3}">0</text><text x="${fx(0) - 2.5}" y="${fy(8) + 3}">8</text><text x="${fx(0) - 2.5}" y="${fy(16) + 3}">16</text>
      <text x="119" y="67">films</text><text x="${fx(0) - 2.5}" y="7">€</text></g>
    <line class="ac" x1="${fx(0)}" y1="${fy(0)}" x2="${fx(10.4)}" y2="${fy(20.8)}" stroke-width="2"/>
    <line class="ao" x1="${fx(0)}" y1="${fy(8)}" x2="${fx(10.4)}" y2="${fy(18.4)}" stroke-width="2" stroke-dasharray="4 2.6"/>
    <circle class="af" cx="${fx(0)}" cy="${fy(0)}" r="2.6"/>
    <text class="at" x="${fx(10.3)}" y="${fy(20.8) - 3.5}" font-size="11" font-weight="700" text-anchor="middle">A</text>
    <text class="aot" x="${fx(10.7)}" y="${fy(18.4) + 10}" font-size="11" font-weight="700" text-anchor="middle">B</text>`);

  let cases = '';
  for (let k = 0; k < 30; k++) cases += `<rect class="${k < 27 ? 'af' : 'vide'}" x="${r1(6 + (k % 10) * 11)}" y="${r1(2 + Math.floor(k / 10) * 11)}" width="9" height="9" rx="1.6"/>`;
  const figPourcent = svg(50, "30 cases, 27 sont coloriées : 27 sur 30, soit 90 %.", `${cases}
    <text x="60" y="47" font-size="10" text-anchor="middle"><tspan class="at" font-weight="700">27</tspan> sur 30 = 0,9 = <tspan font-weight="700">90 %</tspan></text>`);

  const figSolde = svg(44, "120 euros, flèche « fois 0,7 » (moins 30 %), 84 euros.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10.5">${boite(2, 6, 34, 20, '120 €')}${boite(84, 6, 34, 20, '84 €', 'al')}</g>
    <g class="ac" stroke-width="1.5">${fleche(40, 16, 79, 16)}</g>
    <text class="at" x="59.5" y="11" font-size="10" font-weight="700" text-anchor="middle">× 0,7</text>
    <text x="59.5" y="28" font-size="9" text-anchor="middle">− 30 %</text>
    <text x="60" y="41" font-size="9" text-anchor="middle">1 − 0,30 = 0,7</text>`);

  const figDepart = svg(58, "Un prix inconnu, flèche « fois 1,2 » vers 72 euros ; flèche retour « divisé par 1,2 » de 72 euros vers le prix inconnu.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10.5">${boite(2, 6, 34, 20, '?', 'al')}${boite(84, 6, 34, 20, '72 €')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(40, 16, 79, 16)}</g>
    <text x="59.5" y="11.5" font-size="9.5" text-anchor="middle">× 1,2</text>
    <g class="ac" stroke-width="1.5">${courbe(101, 29, 97, 46, 23, 46, 19, 30)}</g>
    <text class="at" x="60" y="56" font-size="10" font-weight="700" text-anchor="middle">÷ 1,2</text>`);

  const figTaux = svg(50, "500 euros, la valeur de départ, flèche « plus 40 euros » vers 540 euros. 40 divisé par 500 égale 8 %.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10.5">${boite(2, 4, 34, 20, '500 €', 'al ac')}${boite(84, 4, 34, 20, '540 €')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(40, 14, 79, 14)}</g>
    <text x="59.5" y="10" font-size="9.5" text-anchor="middle">+ 40 €</text>
    <text class="at" x="19" y="33" font-size="8.5" font-weight="700" text-anchor="middle">départ</text>
    <text x="60" y="46.5" font-size="10" text-anchor="middle">40 ÷ <tspan class="at" font-weight="700">500</tspan> = 0,08 = 8 %</text>`);

  const figSuccessives = svg(52, "100, fois 1,1, donne 110 ; fois 0,9, donne 99. Au total : fois 0,99, soit moins 1 %.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10.5">${boite(2, 4, 28, 18, '100')}${boite(46, 4, 28, 18, '110')}${boite(90, 4, 28, 18, '99', 'al')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(32, 13, 43.5, 13)}${fleche(76, 13, 87.5, 13)}</g>
    <g font-size="9" text-anchor="middle"><text x="38" y="33">× 1,1</text><text x="82" y="33">× 0,9</text></g>
    <text class="at" x="60" y="48" font-size="10" font-weight="700" text-anchor="middle">× 0,99 → − 1 %</text>`);

  const figVitesse = svg(60, "Triangle : d en haut, v et t en bas. d = v × t ; v = d ÷ t ; t = d ÷ v.", `
    <path d="M60 3 L14 57 L106 57 Z" class="al" stroke="currentColor" stroke-width="1"/>
    <line x1="37" y1="30" x2="83" y2="30" stroke="currentColor" stroke-width="1"/>
    <text class="at" x="60" y="25" font-size="14" font-weight="700" text-anchor="middle">d</text>
    <g font-size="13" text-anchor="middle"><text x="45" y="50" font-weight="700">v</text><text x="60" y="49.5">×</text><text x="75" y="50" font-weight="700">t</text></g>`);

  const figEchelle = svg(56, "Sur la carte, 4,5 cm entre deux villages ; fois 50 000 ; en vrai, 2,25 km.", `
    <g class="ac" stroke-width="1.2"><line x1="12" y1="16" x2="108" y2="16" stroke-dasharray="3 2.2"/></g>
    <circle class="af" cx="10" cy="16" r="3.2"/><circle class="af" cx="110" cy="16" r="3.2"/>
    <text x="60" y="10" font-size="9.5" text-anchor="middle">4,5 cm sur la carte</text>
    <g stroke="currentColor" stroke-width="1">${fleche(60, 21, 60, 36)}</g>
    <text class="at" x="65" y="31.5" font-size="9.5" font-weight="700">× 50 000</text>
    <text x="60" y="51" font-size="10" text-anchor="middle"><tspan font-weight="700">2,25 km</tspan> en vrai</text>`);

  let parts = '';
  for (let k = 0; k < 5; k++) parts += `<rect class="${k < 2 ? 'al ac' : 'aol ao'}" x="${4 + k * 22.4}" y="4" width="20" height="18" rx="2" stroke-width="1"/><text x="${14 + k * 22.4}" y="16.5" font-size="9" text-anchor="middle">9 €</text>`;
  const figRatio = svg(42, "Cinq parts de 9 euros : 2 parts pour Léa, soit 18 euros, et 3 parts pour Tom, soit 27 euros.", `${parts}
    <g font-size="9.5" text-anchor="middle"><text class="at" x="25.4" y="36" font-weight="700">Léa 18 €</text><text class="aot" x="81.4" y="36" font-weight="700">Tom 27 €</text></g>`);

  let grille = '';
  for (let k = 1; k < 3; k++) grille += `<line x1="${44 + 14 * k}" y1="4" x2="${44 + 14 * k}" y2="46"/><line x1="44" y1="${4 + 14 * k}" x2="86" y2="${4 + 14 * k}"/>`;
  const figAgrandir = svg(58, "Petit carré de 2 cm ; flèche « fois 3 » ; grand carré de 6 cm qui contient 9 petits carrés : l'aire est multipliée par 9.", `
    <rect class="al" x="6" y="32" width="14" height="14" stroke="currentColor" stroke-width="1"/>
    <rect class="al" x="44" y="4" width="42" height="42" stroke="currentColor" stroke-width="1"/>
    <g stroke="currentColor" stroke-width=".6" stroke-dasharray="2 1.6">${grille}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(24, 39, 40, 39)}</g>
    <text x="32" y="34.5" font-size="9" text-anchor="middle">× 3</text>
    <g font-size="9" text-anchor="middle"><text x="13" y="56">2 cm</text><text x="65" y="56">6 cm</text></g>
    <text x="104" y="22" font-size="9" text-anchor="middle">aire</text>
    <text class="at" x="104" y="35" font-size="12" font-weight="700" text-anchor="middle">× 9</text>`);

  /* ---------- la fiche ---------- */
  DATA.relire.push({
    id: 'relire-prop',
    matiere: 'maths',
    cours: ['ma-ch6'],
    titre: 'Proportionnalité : exemples corrigés',
    sous: 'À relire avant le contrôle',
    conseil: "Sur la copie : <b>calcul posé, résultat, unité, phrase réponse</b>. Avant un produit en croix, dire pourquoi c'est proportionnel.",
    exemples: [
      { titre: 'Reconnaître la proportionnalité',
        enonce: 'Le prix des pommes est-il proportionnel à leur masse ?',
        fig: figTableau,
        sol: ['7 ÷ 2 = 3,5 ; 17,5 ÷ 5 = 3,5 ; 28 ÷ 8 = 3,5.',
              'Les quotients sont égaux : <b>le prix est proportionnel à la masse</b> (3,50 € le kilo).'],
        piege: 'vérifier <b>toutes</b> les colonnes, pas une seule.' },
      { titre: 'Quatrième proportionnelle',
        enonce: 'Une voiture consomme 6 L pour 100 km. Combien pour 350 km ?',
        fig: figCroix,
        sol: ['La consommation est proportionnelle à la distance.',
              'x = 6 × 350 ÷ 100 = 21. <b>Elle consomme 21 L.</b>'],
        piege: 'produit en croix seulement si c\'est proportionnel.' },
      { titre: 'Lire un graphique',
        enonce: 'Tarif A : 2 € par film. Tarif B : 8 € d\'abonnement, puis 1 € par film. Lequel est proportionnel ?',
        fig: figGraphe,
        sol: ['A est une droite qui passe par l\'<b>origine</b>, donc <b>A est proportionnel</b> au nombre de films.',
              'B ne passe pas par l\'origine (8 € pour 0 film) : <b>B n\'est pas proportionnel</b>.'],
        piege: 'une droite ne suffit pas : elle doit passer par l\'origine.' },
      { titre: 'Appliquer, calculer un pourcentage',
        enonce: 'a) 15 % de 60 € ?<br>b) 27 élèves sur 30 ont la moyenne : quel pourcentage ?',
        fig: figPourcent,
        sol: ['a) 60 × 15 ÷ 100 = <b>9 €</b> (10 % = 6 € et 5 % = 3 €).',
              'b) 27 ÷ 30 = 0,9, soit <b>90 %</b> des élèves.'],
        piege: 'une proportion, c\'est la partie ÷ le <b>total</b>.' },
      { titre: 'Réduction : le coefficient',
        enonce: 'Un blouson à 120 € est soldé à −30 %. Quel est son nouveau prix ?',
        fig: figSolde,
        sol: ['Baisser de 30 %, c\'est multiplier par 1 − 0,30 = 0,7.',
              '120 × 0,7 = 84. <b>Le blouson coûte 84 €.</b>'],
        piege: 'une hausse de 5 %, c\'est × 1,05 (pas × 0,05).' },
      { titre: 'Retrouver le prix de départ',
        enonce: 'Après une hausse de 20 %, un jeu coûte 72 €. Combien coûtait-il avant ?',
        fig: figDepart,
        sol: ['Prix de départ × 1,2 = 72, donc prix de départ = 72 ÷ 1,2 = 60.',
              '<b>Il coûtait 60 €.</b> Vérification : 60 × 1,2 = 72.'],
        piege: 'retirer 20 % de 72 € (57,60 €) est <b>faux</b>.' },
      { titre: "Taux d'évolution",
        enonce: 'Un loyer passe de 500 € à 540 €. De quel pourcentage a-t-il augmenté ?',
        fig: figTaux,
        sol: ['(540 − 500) ÷ 500 = 40 ÷ 500 = 0,08.',
              '<b>Le loyer a augmenté de 8 %.</b>'],
        piege: 'diviser par la valeur de <b>départ</b> (500), pas par 540.' },
      { titre: 'Deux évolutions de suite',
        enonce: 'Un prix augmente de 10 %, puis baisse de 10 %. Revient-il au prix de départ ?',
        fig: figSuccessives,
        sol: ['Les coefficients se multiplient : 1,1 × 0,9 = 0,99 = 1 − 0,01.',
              '<b>Non : au total, le prix baisse de 1 %.</b>'],
        piege: '+10 % puis −10 %, ce n\'est pas 0 %.' },
      { titre: 'Vitesse, distance, durée',
        enonce: 'Une voiture roule 2 h 15 min à 72 km/h. Quelle distance parcourt-elle ? Sa vitesse en m/s ?',
        fig: figVitesse,
        sol: ['2 h 15 min = 2,25 h (15 min = 0,25 h).',
              'd = v × t = 72 × 2,25 = 162. <b>Elle parcourt 162 km.</b>',
              '72 ÷ 3,6 = 20 : <b>72 km/h = 20 m/s</b>.'],
        piege: '2 h 15 min ≠ 2,15 h.' },
      { titre: "L'échelle d'une carte",
        enonce: 'Sur une carte au 1/50 000, deux villages sont à 4,5 cm. Distance réelle ?',
        fig: figEchelle,
        sol: ['4,5 × 50 000 = 225 000 cm = 2 250 m.',
              '<b>Les villages sont à 2,25 km l\'un de l\'autre.</b>'],
        piege: '1 km = 100 000 cm : convertir à la fin.' },
      { titre: 'Partager selon un ratio',
        enonce: 'Léa et Tom se partagent 45 € dans le ratio 2 : 3. Combien chacun reçoit-il ?',
        fig: figRatio,
        sol: ['2 + 3 = 5 parts, et 1 part = 45 ÷ 5 = 9 €.',
              '<b>Léa reçoit 2 × 9 = 18 €, Tom 3 × 9 = 27 €.</b>'],
        piege: 'diviser par le nombre <b>total</b> de parts (5).' },
      { titre: 'Agrandir une figure',
        enonce: 'On agrandit un carré de 2 cm de côté avec le coefficient 3. Que deviennent son périmètre et son aire ?',
        fig: figAgrandir,
        sol: ['Longueurs × 3 : périmètre 8 cm → <b>24 cm</b>.',
              'Aire × 3² = 9 : 4 cm² → <b>36 cm²</b>. (Volume : × 3³ = 27.)'],
        piege: 'l\'aire est multipliée par 9, pas par 3.' }
    ]
  });

  /* =========================================================
     MATHS, TOUS LES CHAPITRES : une feuille A4 recto verso.
     Recto : chapitres 1 à 4. Verso : chapitres 5 à 7.
     Chaque exemple porte son chapitre (cours).
     ========================================================= */
  const arc = (x1, y1, x2, y2, h) => {   // petit saut en arc, pointe à l'arrivée
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - h;
    return courbe(x1, y1, x1 + (mx - x1) * 0.4, my, x2 - (x2 - mx) * 0.4, my, x2, y2);
  };

  /* ch. 1 */
  const figFractions = svg(50, "Une barre coupée en 3 parts dont 2 coloriées, au-dessus d'une barre de même longueur coupée en 6 parts dont 4 coloriées : 2/3 = 4/6.", `
    ${[0, 1, 2].map(k => `<rect class="${k < 2 ? 'am' : ''}" x="${28 + 30 * k}" y="3" width="30" height="13" fill="none" stroke="currentColor" stroke-width=".9"/>`).join('')}
    ${[0, 1, 2, 3, 4, 5].map(k => `<rect class="${k < 4 ? 'am' : ''}" x="${28 + 15 * k}" y="21" width="15" height="13" fill="none" stroke="currentColor" stroke-width=".9"/>`).join('')}
    <g font-size="10.5" font-weight="700" text-anchor="middle"><text x="12" y="13.5">2/3</text><text x="12" y="31.5">4/6</text></g>
    <text class="at" x="60" y="47" font-size="9.5" font-weight="700" text-anchor="middle">2/3 = 4/6</text>`);

  const figInverse = svg(40, "Diviser par 4/15, c'est multiplier par son inverse, 15/4.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10.5">${boite(2, 4, 42, 20, '÷ 4/15')}${boite(76, 4, 42, 20, '× 15/4', 'al')}</g>
    <g class="ac" stroke-width="1.5">${fleche(48, 14, 72, 14)}</g>
    <text x="60" y="37" font-size="9" text-anchor="middle">on multiplie par l'<tspan class="at" font-weight="700">inverse</tspan></text>`);

  const chiffres = ['0', '0', '0', '0', '5', '2'];
  const figVirgule = svg(54, "0,00052 : la virgule saute 4 rangs vers la droite pour se placer après le 5 ; on obtient 5,2 × 10 puissance moins 4.", `
    <g font-size="14" text-anchor="middle">${chiffres.map((c, k) => `<text x="${12 + 12 * k}" y="30"${k === 4 ? ' class="at" font-weight="700"' : ''}>${c}</text>`).join('')}</g>
    <text class="gris" x="16.5" y="31" font-size="14">,</text>
    <text class="at" x="64.5" y="31" font-size="16" font-weight="700">,</text>
    <g class="ac" stroke-width="1.1">${[0, 1, 2, 3].map(k => arc(18 + 12 * k, 15, 30 + 12 * k, 15, 6)).join('')}</g>
    <text class="at" x="96" y="14" font-size="9" font-weight="700" text-anchor="middle">4 rangs</text>
    <text x="60" y="49" font-size="10.5" text-anchor="middle">= <tspan font-weight="700">5,2 × 10⁻⁴</tspan></text>`);

  /* exposant en petit, au-dessus de la ligne (dy cumulés : on redescend juste après) */
  const ex = (b, e) => `${b}<tspan dy="-4" font-size="8">${e}</tspan><tspan dy="4">​</tspan>`;
  const exA = (b, e) => `${b}<tspan class="at" dy="-4" font-size="8.5" font-weight="700">${e}</tspan><tspan dy="4">​</tspan>`;
  const figPuissances = svg(48, "Les règles : aⁿ × aᵖ = aⁿ⁺ᵖ (on ajoute les exposants) ; aⁿ ÷ aᵖ = aⁿ⁻ᵖ (on les soustrait) ; (aⁿ)ᵖ = aⁿˣᵖ (on les multiplie).", `
    <g font-size="11.5" text-anchor="middle">
      <text x="60" y="13">${ex('a', 'n')} × ${ex('a', 'p')} = ${exA('a', 'n + p')}</text>
      <text x="60" y="29">${ex('a', 'n')} ÷ ${ex('a', 'p')} = ${exA('a', 'n − p')}</text>
      <text x="60" y="45">(${ex('a', 'n')})${ex('', 'p')} = ${exA('a', 'n × p')}</text></g>`);

  /* ch. 2 : A à gauche, B et C à droite, (MN) // (BC) */
  const thales = (lab, question) => svg(64, question
    ? "Triangle ABC, M sur [AB], N sur [AC]. AM = 4, AB = 10, AN = 6, AC = 15. Les droites (MN) et (BC) sont-elles parallèles ?"
    : "Triangle ABC, M sur [AB], N sur [AC], (MN) parallèle à (BC). AM = 3, AN = 2, MN = 2,4.", `
    <g stroke="currentColor" stroke-width="1" fill="none"><path d="M10 32 L106 6 M10 32 L106 58"/></g>
    <g class="${question ? 'ao' : 'ac'}" stroke-width="1.8"${question ? ' stroke-dasharray="3.5 2.5"' : ''}><line x1="48.4" y1="21.6" x2="48.4" y2="42.4"/><line x1="106" y1="6" x2="106" y2="58"/></g>
    <g font-size="9.5" font-weight="700" text-anchor="middle"><text x="5" y="35">A</text><text x="47" y="16.5">M</text><text x="47" y="52">N</text><text x="113" y="9">B</text><text x="113" y="61">C</text></g>
    <g font-size="9" text-anchor="middle">${lab}</g>
    ${question ? '<text class="aot" x="79" y="36" font-size="12" font-weight="700" text-anchor="middle">// ?</text>' : '<text class="at" x="79" y="35" font-size="9" font-weight="700" text-anchor="middle">//</text>'}`);
  const figThales = thales('<text x="27" y="22">3</text><text x="27" y="47">2</text><text x="58" y="35">2,4</text>');
  const figReciproque = thales('<text x="27" y="22">4</text><text x="27" y="47">6</text><text x="82" y="9">AB = 10</text><text x="82" y="61">AC = 15</text>', true);

  /* ch. 3 */
  const figMachine = svg(44, "4 entre dans la fonction f (fois 3, moins 5) et il en sort 7 : 4 est un antécédent de 7, 7 est l'image de 4.", `
    <text x="9" y="20" font-size="13" font-weight="700" text-anchor="middle">4</text>
    <g stroke="currentColor" stroke-width="1">${fleche(17, 16, 36, 16)}${fleche(84, 16, 103, 16)}</g>
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10">${boite(39, 5, 42, 22, '× 3 − 5', 'al')}</g>
    <text class="at" x="111" y="20" font-size="13" font-weight="700" text-anchor="middle">7</text>
    <g font-size="8.5" text-anchor="middle"><text x="13" y="40">antécédent</text><text x="60" y="40">fonction f</text><text class="at" x="107" y="40" font-weight="700">image</text></g>`);

  const gx = x => r1(14 + 21 * x), gy = y => r1(62 - 9.5 * y);
  let courbeF = '';
  for (let k = 0; k <= 42; k++) { const x = k / 10; courbeF += `${k ? 'L' : 'M'}${gx(x)} ${gy((x - 2) ** 2 + 1)} `; }
  const figCourbe = svg(70, "Courbe de f : f(0) = 5, f(1) = 2, f(2) = 1, f(3) = 2, f(4) = 5. Lecture de l'image de 4 et des antécédents de 2.", `
    <g stroke="#C5CDD9" stroke-width=".6">${[1, 2, 3, 4].map(x => `<line x1="${gx(x)}" y1="${gy(0)}" x2="${gx(x)}" y2="${gy(5.8)}"/>`).join('')}${[1, 2, 3, 4, 5].map(y => `<line x1="${gx(0)}" y1="${gy(y)}" x2="${gx(4.6)}" y2="${gy(y)}"/>`).join('')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(gx(0), gy(0), gx(4.9), gy(0))}${fleche(gx(0), gy(0), gx(0), gy(6.3))}</g>
    <g font-size="8" text-anchor="middle">${[1, 2, 3, 4].map(x => `<text x="${gx(x)}" y="${gy(0) + 8}">${x}</text>`).join('')}</g>
    <g font-size="8" text-anchor="end">${[1, 2, 3, 4, 5].map(y => `<text x="${gx(0) - 2.5}" y="${gy(y) + 3}">${y}</text>`).join('')}</g>
    <path class="ac" d="${courbeF}" fill="none" stroke-width="1.8"/>
    <g class="ao" stroke-width="1.2" stroke-dasharray="2.5 2" fill="none"><path d="M${gx(0)} ${gy(2)} H${gx(3)} M${gx(1)} ${gy(2)} V${gy(0)} M${gx(3)} ${gy(2)} V${gy(0)}"/></g>
    <g stroke="currentColor" stroke-width="1.1" stroke-dasharray="2.5 2" fill="none"><path d="M${gx(4)} ${gy(0)} V${gy(5)} H${gx(0)}"/></g>
    <circle class="af" cx="${gx(4)}" cy="${gy(5)}" r="2.2"/><circle class="aof" cx="${gx(1)}" cy="${gy(2)}" r="2.2"/><circle class="aof" cx="${gx(3)}" cy="${gy(2)}" r="2.2"/>
    <text class="at" x="${gx(4.5)}" y="${gy(5.9)}" font-size="9" font-weight="700" text-anchor="middle">f</text>`);

  /* ch. 4 */
  const angleDroit = (x, y, dx, dy) => `<path d="M${x + dx} ${y} V${y + dy} H${x}" fill="none" stroke="currentColor" stroke-width=".9"/>`;
  const figPythagore = svg(64, "Triangle ABC rectangle en A : AB = 6 cm, AC = 8 cm ; l'hypoténuse [BC] est le côté opposé à l'angle droit.", `
    <path class="al" d="M24 54 L24 9 L84 54 Z" stroke="currentColor" stroke-width="1"/>
    <line class="ac" x1="24" y1="9" x2="84" y2="54" stroke-width="2.2"/>
    ${angleDroit(24, 54, 6, -6)}
    <g font-size="9.5" font-weight="700" text-anchor="middle"><text x="18" y="61">A</text><text x="18" y="11">B</text><text x="90" y="61">C</text></g>
    <g font-size="9.5" text-anchor="middle"><text x="16" y="35">6</text><text x="54" y="63">8</text></g>
    <text class="at" x="58" y="27" font-size="9" font-weight="700">BC ?</text>
    <text class="at" x="104" y="40" font-size="8.5" text-anchor="middle">hypo-</text><text class="at" x="104" y="49" font-size="8.5" text-anchor="middle">ténuse</text>`);

  const figRectangle = svg(64, "Triangle EFG avec EF = 5, EG = 12 et FG = 13 : l'angle en E est-il droit ?", `
    <path class="al" d="M26 54 L26 26 L94 54 Z" stroke="currentColor" stroke-width="1"/>
    <path class="ao" d="M26 48 H32 V54" fill="none" stroke-width="1.2" stroke-dasharray="1.6 1.4"/>
    <g font-size="9.5" font-weight="700" text-anchor="middle"><text x="20" y="61">E</text><text x="20" y="27">F</text><text x="100" y="61">G</text></g>
    <g font-size="9.5" text-anchor="middle"><text x="19" y="43">5</text><text x="60" y="63">12</text><text class="at" x="64" y="36" font-weight="700">13</text></g>
    <text class="aot" x="40" y="48" font-size="12" font-weight="700" text-anchor="middle">?</text>`);

  const figTrigo = svg(62, "Triangle ABC rectangle en A, angle B = 35°, hypoténuse BC = 10 cm ; on cherche le côté AC, opposé à l'angle B.", `
    <path class="al" d="M12 54 L92 54 L92 12 Z" stroke="currentColor" stroke-width="1"/>
    <line class="ac" x1="12" y1="54" x2="92" y2="12" stroke-width="2.2"/>
    <line class="ao" x1="92" y1="54" x2="92" y2="12" stroke-width="2.2"/>
    ${angleDroit(92, 54, -6, -6)}
    <path d="M30 54 A18 18 0 0 0 27.9 45.6" fill="none" stroke="currentColor" stroke-width="1"/>
    <g font-size="9.5" font-weight="700" text-anchor="middle"><text x="7" y="58">B</text><text x="97" y="61">A</text><text x="97" y="12">C</text></g>
    <text x="33" y="51" font-size="8.5">35°</text>
    <text class="at" x="46" y="28" font-size="9" font-weight="700" text-anchor="middle">10</text>
    <text class="aot" x="97" y="37" font-size="9" font-weight="700">?</text>`);

  const formule = (x, nom, haut, bas, cls) => `
    <rect class="${cls}" x="${x}" y="1" width="50" height="44" rx="3" fill="none" stroke="currentColor" stroke-width=".9"/>
    <text class="at" x="${x + 25}" y="14" font-size="11.5" font-weight="700" text-anchor="middle">${nom} =</text>
    <text x="${x + 25}" y="27" font-size="8.2" text-anchor="middle">${haut}</text>
    <line x1="${x + 3.5}" y1="30.5" x2="${x + 46.5}" y2="30.5" stroke="currentColor" stroke-width=".9"/>
    <text x="${x + 25}" y="40.5" font-size="8.2" text-anchor="middle">${bas}</text>`;
  const figTrigo3 = `<svg viewBox="0 0 156 46" role="img" aria-label="cos = côté adjacent sur hypoténuse ; sin = côté opposé sur hypoténuse ; tan = côté opposé sur côté adjacent." stroke-linecap="round" stroke-linejoin="round">${
    formule(1, 'cos', 'adjacent', 'hypoténuse', 'al ac') + formule(53, 'sin', 'opposé', 'hypoténuse', '') + formule(105, 'tan', 'opposé', 'adjacent', '')}</svg>`;

  /* ch. 5 */
  const figDistrib = svg(56, "Tableau de la double distributivité : 2x fois x = 2x² ; 2x fois −4 = −8x ; 3 fois x = 3x ; 3 fois −4 = −12.", `
    <rect class="al" x="22" y="12" width="96" height="42" rx="2"/>
    <g fill="none" stroke="currentColor" stroke-width=".9"><rect x="22" y="12" width="96" height="42" rx="2"/><line x1="70" y1="12" x2="70" y2="54"/><line x1="22" y1="33" x2="118" y2="33"/></g>
    <g font-size="10" font-weight="700" text-anchor="middle"><text x="46" y="9">x</text><text x="94" y="9">−4</text><text x="11" y="26">2x</text><text x="11" y="47">3</text></g>
    <g font-size="10.5" text-anchor="middle"><text class="at" x="46" y="26.5" font-weight="700">2x²</text><text x="94" y="26.5">−8x</text><text x="46" y="47.5">3x</text><text x="94" y="47.5">−12</text></g>`);

  const figFactoriser = svg(50, "Développer transforme le produit 3(2x + 5) en la somme 6x + 15 ; factoriser fait le chemin inverse.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10">${boite(2, 4, 46, 20, '3(2x + 5)')}${boite(72, 4, 46, 20, '6x + 15')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(51, 10, 69, 10)}</g><g class="ac" stroke-width="1.4">${fleche(69, 18, 51, 18)}</g>
    <g font-size="8.5" text-anchor="middle"><text x="25" y="34">produit</text><text x="95" y="34">somme</text></g>
    <text x="60" y="47" font-size="9" text-anchor="middle">développer → · <tspan class="at" font-weight="700">← factoriser</tspan></text>`);

  /* les trois identités remarquables, alignées sur le signe = */
  const ligneId = (y, g, d) => `<text x="67" y="${y}" text-anchor="end">${g}</text><text x="73" y="${y}" text-anchor="middle">=</text><text x="79" y="${y}">${d}</text>`;
  const ab2 = '<tspan class="at" font-weight="700">2ab</tspan>';
  const figIdentites = `<svg viewBox="0 0 156 50" role="img" aria-label="Les trois identités remarquables : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b²." stroke-linecap="round" stroke-linejoin="round">
    <rect class="al ac" x="1" y="1" width="154" height="48" rx="3" stroke-width=".9"/>
    <g font-size="9.3">
      ${ligneId(16, ex('(a + b)', '2'), `${ex('a', '2')} + ${ab2} + ${ex('b', '2')}`)}
      ${ligneId(31, ex('(a − b)', '2'), `${ex('a', '2')} − ${ab2} + ${ex('b', '2')}`)}
      ${ligneId(46, '(a + b)(a − b)', `${ex('a', '2')} − ${ex('b', '2')}`)}</g></svg>`;

  /* un quotient est nul si son numérateur est nul (et son dénominateur ne l'est pas) */
  const figQuotient = svg(40, "N sur D égale 0 : donc N = 0, avec D différent de 0.", `
    <g font-size="10.5" font-weight="700" text-anchor="middle"><text x="12" y="15">N</text><text x="12" y="31">D</text></g>
    <line x1="4" y1="20" x2="20" y2="20" stroke="currentColor" stroke-width="1.1"/>
    <text x="32" y="24" font-size="10.5" text-anchor="middle">= 0</text>
    <g stroke="currentColor" stroke-width="1">${fleche(44, 20, 60, 20)}</g>
    <text class="at" x="64" y="15" font-size="10" font-weight="700">N = 0</text>
    <text class="aot" x="64" y="31" font-size="10" font-weight="700">et D ≠ 0</text>`);

  const figBalance = svg(50, "Une balance en équilibre : 5x − 3 d'un côté, 2x + 9 de l'autre. On fait la même opération des deux côtés.", `
    <path class="al" d="M60 15 L51 31 H69 Z" stroke="currentColor" stroke-width=".9"/>
    <g stroke="currentColor" stroke-width="1.2"><line x1="16" y1="15" x2="104" y2="15"/><line x1="22" y1="15" x2="22" y2="21"/><line x1="98" y1="15" x2="98" y2="21"/></g>
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="10">${boite(2, 21, 40, 16, '5x − 3', 'al')}${boite(78, 21, 40, 16, '2x + 9', 'al')}</g>
    <text x="60" y="48" font-size="8.5" text-anchor="middle">même opération des deux côtés</text>`);

  const figProduitNul = svg(50, "A fois B égale 0 : donc A = 0 ou B = 0, soit x − 2 = 0 ou 3x + 6 = 0.", `
    <g fill="none" stroke="currentColor" stroke-width=".9" font-size="9">${boite(35, 2, 50, 16, 'A × B = 0', 'al ac')}${boite(1, 32, 49, 16, 'x − 2 = 0')}${boite(70, 32, 49, 16, '3x + 6 = 0')}</g>
    <g stroke="currentColor" stroke-width="1">${fleche(48, 19, 32, 30)}${fleche(72, 19, 88, 30)}</g>
    <text class="at" x="60" y="43.5" font-size="9.5" font-weight="700" text-anchor="middle">ou</text>`);

  const figPerimetre = svg(48, "Un rectangle de longueur x + 3 et de largeur x, de périmètre 30 cm.", `
    <rect class="al" x="22" y="10" width="76" height="30" rx="1.5" stroke="currentColor" stroke-width="1"/>
    <g font-size="9.5" text-anchor="middle"><text x="60" y="7">x + 3</text><text x="13" y="28">x</text></g>
    <text class="at" x="60" y="29" font-size="10" font-weight="700" text-anchor="middle">P = 30 cm</text>`);

  /* ch. 7 : blocs Scratch simplifiés, et le suivi de la variable */
  const bloc = (y, cls, texte, chapeau) => `<path class="${cls}" d="${chapeau
    ? `M4 ${y + 13} V${y + 5} Q4 ${y} 16 ${y} H46 Q58 ${y} 62 ${y + 5} H90 Q92 ${y + 5} 92 ${y + 7} V${y + 13} Z`
    : `M4 ${y} H92 V${y + 12.5} H4 Z`}"/><text class="sc-t" x="8" y="${y + (chapeau ? 10.5 : 9)}" font-size="8.8" font-weight="700">${texte}</text>`;
  const figScratch = svg(68, "Script Scratch : quand le drapeau est cliqué ; mettre n à 4 ; mettre n à n fois 3 ; ajouter 5 à n ; dire n. La variable n vaut 4, puis 12, puis 17.", `
    ${bloc(2, 'sc-ev', 'quand ⚑ cliqué', true)}${bloc(15, 'sc-var', 'mettre n à 4')}${bloc(27.5, 'sc-var', 'mettre n à n × 3')}${bloc(40, 'sc-var', 'ajouter 5 à n')}${bloc(52.5, 'sc-look', 'dire n')}
    <g stroke="#fff" stroke-width=".7"><line x1="4" y1="27.5" x2="92" y2="27.5"/><line x1="4" y1="40" x2="92" y2="40"/><line x1="4" y1="52.5" x2="92" y2="52.5"/></g>
    <text x="106" y="10" font-size="8" font-style="italic" text-anchor="middle">n vaut</text>
    <g font-size="10" font-weight="700" text-anchor="middle"><text x="106" y="24.5">4</text><text x="106" y="37">12</text><text class="at" x="106" y="49.5">17</text><text class="at" x="106" y="62" font-size="8.5">« 17 »</text></g>`);

  const figPolygone = svg(60, "Triangle équilatéral tracé par le lutin : à chaque sommet, il tourne de l'angle extérieur, 120°, et non de l'angle intérieur, 60°.", `
    <path class="al" d="M12 54 L72 54 L42 2 Z" stroke="currentColor" stroke-width="1.4"/>
    <line x1="72" y1="54" x2="106" y2="54" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2.2"/>
    <g stroke="currentColor" stroke-width="1.2">${tete(46, 54, 0)}</g>
    <path class="ac" d="M88 54 A16 16 0 0 0 64 40.1" fill="none" stroke-width="1.6"/>
    <g class="ac" stroke-width="1.4">${tete(64, 40.1, Math.atan2(40.1 - 47, 64 - 80))}</g>
    <text class="at" x="98" y="42" font-size="10" font-weight="700" text-anchor="middle">120°</text>
    <text x="62" y="51" font-size="7.5" text-anchor="middle">60°</text>
    <circle class="af" cx="12" cy="54" r="2.4"/>`);

  const nw = t => `<span class="nw">${t}</span>`;
  const fr = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  /* ch. 8 : la série rangée, la valeur du milieu */
  const NOTES = [8, 9, 11, 12, 12, 15, 17];
  const figMediane = svg(50, "Les 7 notes rangées : 8, 9, 11, 12, 12, 15, 17. La 4e note, 12, est au milieu : 3 notes avant, 3 notes après.", `
    ${NOTES.map((v, k) => `<rect class="${k === 3 ? 'am ac' : 'al'}" x="${r1(2 + k * 16.6)}" y="4" width="15" height="17" rx="2" stroke="currentColor" stroke-width=".8"/><text x="${r1(9.5 + k * 16.6)}" y="16.5" font-size="9.5" text-anchor="middle"${k === 3 ? ' font-weight="700"' : ''}>${v}</text>`).join('')}
    <g fill="none" stroke="currentColor" stroke-width=".8"><path d="M2 24 V27 H50.2 V24"/><path d="M68.4 24 V27 H116.6 V24"/></g>
    <g font-size="8.5" text-anchor="middle"><text x="26" y="36">3 notes</text><text x="92.5" y="36">3 notes</text></g>
    <g class="ac" stroke-width="1.1">${fleche(59.3, 23, 59.3, 36)}</g>
    <text class="at" x="59.3" y="47" font-size="9" font-weight="700" text-anchor="middle">médiane</text>`);

  const P = DATA.relire.find(r => r.id === 'relire-prop').exemples;
  const reprise = k => ({ ...P[k], cours: 'ma-ch6' });

  DATA.relire.unshift({
    id: 'relire-maths',
    matiere: 'maths',
    cours: ['ma-ch1', 'ma-ch2', 'ma-ch3', 'ma-ch4', 'ma-ch5', 'ma-ch6', 'ma-ch7', 'ma-ch8'],
    titre: 'Maths : exemples corrigés de tous les chapitres',
    sous: "À relire avant l'épreuve",
    faces: [
      { titre: 'Recto · Chapitres 1 à 4',
        conseil: "Sur la copie : <b>calcul posé, résultat, unité, phrase réponse</b>. En géométrie : on sait que… <b>or</b> (le théorème, par son nom)… <b>donc</b>…",
        exemples: [
          { cours: 'ma-ch1', titre: 'Calculer avec des fractions',
            enonce: 'Calculer A = 2/3 + 5/6, B = 4/9 × 3/8 et C = 2/5 ÷ 4/15.',
            fig: figFractions,
            sol: ['A = 4/6 + 5/6 = 9/6 = <b>3/2</b> (même dénominateur).',
                  'B = (4 × 3)/(9 × 8) = 12/72 = <b>1/6</b>.',
                  'C = 2/5 × 15/4 = 30/20 = <b>3/2</b> (× l\'inverse).'],
            piege: 'on n\'additionne jamais les dénominateurs.' },
          { cours: 'ma-ch1', titre: 'Écriture scientifique',
            enonce: 'Écrire 0,000 52 et 34 000 000 en écriture scientifique.',
            fig: figVirgule,
            sol: ['0,000 52 = <b>5,2 × 10⁻⁴</b> : la virgule avance de 4 rangs.',
                  '34 000 000 = <b>3,4 × 10⁷</b> : elle recule de 7 rangs.'],
            piege: 'un seul chiffre non nul avant la virgule.' },
          { cours: 'ma-ch1', titre: 'Plusieurs puissances dans une fraction',
            enonce: 'Calculer A = ' + fr('4 × 10⁵ × 3 × 10⁻²', '6 × 10⁻⁴') + ' et ' + nw('B = (2³)² × 2⁻⁴ ÷ 8') + '.',
            fig: figPuissances,
            sol: ['A = (4 × 3)/6 × 10⁵⁻²⁺⁴ = <b>2 × 10⁷</b> (on regroupe nombres et puissances de 10).',
                  'B = 2⁶ × 2⁻⁴ ÷ 2³ = 2⁶⁻⁴⁻³ = <b>2⁻¹ = 1/2</b>, car (2³)² = 2⁶ et 8 = 2³.'],
            piege: 'diviser par 10⁻⁴ : l\'exposant augmente de 4.' },
          { cours: 'ma-ch2', titre: 'Thalès : calculer une longueur',
            enonce: '(MN) // (BC) ; AM = 3, AB = 7,5, AN = 2 et MN = 2,4 (en cm). Calculer AC et BC.',
            fig: figThales,
            sol: ['(MN) // (BC) ; d\'après le théorème de Thalès : AM/AB = AN/AC = MN/BC.',
                  '3/7,5 = 2/AC = 2,4/BC, donc AC = 2 × 7,5 ÷ 3 = <b>5 cm</b> et BC = 2,4 × 7,5 ÷ 3 = <b>6 cm</b>.'],
            piege: 'il faut <b>savoir</b> que les droites sont parallèles.' },
          { cours: 'ma-ch2', titre: 'Réciproque : des droites parallèles ?',
            enonce: 'Points alignés dans le même ordre ; AM = 4, AB = 10, AN = 6, AC = 15. (MN) // (BC) ?',
            fig: figReciproque,
            sol: ['AM/AB = 4/10 = 0,4 et AN/AC = 6/15 = 0,4 : les rapports sont égaux.',
                  'D\'après la réciproque du théorème de Thalès, <b>(MN) // (BC)</b>.'],
            piege: 'rapports différents : <b>pas</b> parallèles.' },
          { cours: 'ma-ch3', titre: 'Image et antécédent par le calcul',
            enonce: 'f(x) = 3x − 5. Calculer l\'image de 4, puis l\'antécédent de 1.',
            fig: figMachine,
            sol: ['f(4) = 3 × 4 − 5 = 7 : <b>l\'image de 4 est 7</b>.',
                  '3x − 5 = 1, donc 3x = 6 et x = 2 : <b>l\'antécédent de 1 est 2</b>.'],
            piege: 'image : on part de x ; antécédent : on cherche x.' },
          { cours: 'ma-ch3', titre: 'Lire un graphique',
            enonce: 'Sur la courbe de f, lire l\'image de 4 et les antécédents de 2.',
            fig: figCourbe,
            sol: ['Image de 4 : on part de 4 en abscisse, <b>f(4) = 5</b>.',
                  'Antécédents de 2 : on part de 2 en ordonnée, on trouve <b>1 et 3</b>.'],
            piege: 'x se lit en bas (abscisses), f(x) à gauche (ordonnées).' },
          { cours: 'ma-ch4', titre: 'Pythagore : calculer une longueur',
            enonce: 'ABC est rectangle en A, AB = 6 cm et AC = 8 cm. Calculer BC.',
            fig: figPythagore,
            sol: ['ABC est rectangle en A ; d\'après le théorème de Pythagore : BC² = AB² + AC² = 36 + 64 = 100.',
                  'BC = √100 = 10. <b>BC mesure 10 cm.</b>'],
            piege: 'côté de l\'angle droit : on soustrait (AC² = BC² − AB²).' },
          { cours: 'ma-ch4', titre: 'Le triangle est-il rectangle ?',
            enonce: 'EFG : EF = 5 cm, EG = 12 cm, FG = 13 cm. Est-il rectangle ?',
            fig: figRectangle,
            sol: ['[FG] est le plus long côté : FG² = 169 et EF² + EG² = 25 + 144 = 169.',
                  'Égalité : d\'après la réciproque du théorème de Pythagore, <b>EFG est rectangle en E</b>.'],
            piege: 'résultats différents : <b>pas</b> rectangle.' },
          { cours: 'ma-ch4', titre: 'Trigonométrie : une longueur',
            enonce: 'ABC rectangle en A, angle B = 35°, BC = 10 cm. Calculer AC au dixième.',
            fig: figTrigo,
            sol: ['Pour l\'angle B : [AC] est opposé, [BC] est l\'hypoténuse, donc sin B = AC/BC.',
                  'AC = 10 × sin 35° ≈ <b>5,7 cm</b>.'],
            piege: 'calculatrice en mode <b>degrés</b>.' },
          { cours: 'ma-ch4', titre: 'Trigonométrie : un angle',
            enonce: 'EFG rectangle en E, EF = 5 cm, FG = 8 cm. Calculer l\'angle EFG au degré.',
            fig: figTrigo3, large: true,
            sol: ['Pour l\'angle F : [EF] est adjacent, [FG] est l\'hypoténuse, donc cos F = EF/FG = 5/8.',
                  'F = arccos(5/8) ≈ <b>51°</b> (calculatrice en degrés).'],
            piege: 'choisir la formule qui utilise les deux longueurs connues (tan : opposé et adjacent).' }
        ] },
      { titre: 'Verso · Chapitres 5 à 8',
        exemples: [
          { cours: 'ma-ch5', titre: 'Développer et réduire',
            enonce: 'Développer et réduire (2x + 3)(x − 4).',
            fig: figDistrib,
            sol: ['(2x + 3)(x − 4) = 2x × x + 2x × (−4) + 3 × x + 3 × (−4)',
                  '= 2x² − 8x + 3x − 12 = <b>2x² − 5x − 12</b>.'],
            piege: 'les signes : 3 × (−4) = −12.' },
          { cours: 'ma-ch5', titre: 'Les identités remarquables',
            enonce: 'Développer (x + 5)² et (3x − 2)². Factoriser ' + nw('4x² − 9') + '.',
            fig: figIdentites, large: true,
            sol: ['(x + 5)² = x² + 2 × x × 5 + 5² = <b>x² + 10x + 25</b>.',
                  '(3x − 2)² = (3x)² − 2 × 3x × 2 + 2² = <b>9x² − 12x + 4</b>.',
                  '4x² − 9 = (2x)² − 3² = <b>(2x − 3)(2x + 3)</b>.'],
            piege: '(x + 5)² n\'est pas x² + 25 : il manque le double produit 2ab.' },
          { cours: 'ma-ch5', titre: 'Factoriser',
            enonce: 'Factoriser 6x + 15, puis (x + 1)(2x + 3) + (x + 1)(x − 5).',
            fig: figFactoriser,
            sol: ['6x + 15 = 3 × 2x + 3 × 5 = <b>3(2x + 5)</b>.',
                  'Le facteur commun est la parenthèse (x + 1) : (x + 1)[(2x + 3) + (x − 5)] = <b>(x + 1)(3x − 2)</b>.'],
            piege: 'vérifier en redéveloppant.' },
          { cours: 'ma-ch5', titre: 'Résoudre une équation',
            enonce: 'Résoudre 5x − 3 = 2x + 9.',
            fig: figBalance,
            sol: ['5x − 2x = 9 + 3, donc 3x = 12, donc x = 12 ÷ 3 = 4.',
                  'Vérification : 5 × 4 − 3 = 17 et 2 × 4 + 9 = 17. <b>La solution est 4.</b>'],
            piege: 'un terme qui change de membre change de signe.' },
          { cours: 'ma-ch5', titre: 'Équation produit nul',
            enonce: 'Résoudre (x − 2)(3x + 6) = 0.',
            fig: figProduitNul,
            sol: ['Un produit est nul si l\'un de ses facteurs est nul : x − 2 = 0 ou 3x + 6 = 0.',
                  'x = 2 ou x = −6 ÷ 3 = −2. <b>Deux solutions : 2 et −2.</b>'],
            piege: 'ne pas développer : on garde le produit.' },
          { cours: 'ma-ch5', titre: 'Une équation avec x au dénominateur',
            enonce: 'Résoudre ' + fr('x + 3', '2x + 3') + ' = ' + fr('x + 3', '5') + '.',
            fig: figQuotient,
            sol: ['Valeur interdite : 2x + 3 ≠ 0, donc x ≠ −1,5.',
                  'On met tout à gauche : ' + nw(fr('x + 3', '2x + 3') + ' − ' + fr('x + 3', '5') + ' = 0') + '.',
                  'Même dénominateur : ' + nw(fr('5(x + 3) − (x + 3)(2x + 3)', '5(2x + 3)') + ' = 0') + ', donc le numérateur est nul.',
                  'On factorise par (x + 3) : (x + 3)[5 − (2x + 3)] = (x + 3)(2 − 2x) = 0.',
                  'Produit nul : x + 3 = 0 ou 2 − 2x = 0. <b>Solutions : −3 et 1</b> (aucune n\'est interdite).'],
            piege: 'ne pas « simplifier » par (x + 3) : on perdrait la solution −3.' },
          reprise(4),
          reprise(8),
          { cours: 'ma-ch7', titre: 'Scratch : un programme de calcul',
            enonce: 'Que dit le lutin ? Quel nombre de départ lui ferait dire 50 ?',
            fig: figScratch,
            sol: ['On suit la variable : 4 → 4 × 3 = 12 → 12 + 5 = 17. <b>Le lutin dit 17.</b>',
                  'En partant de x : 3x + 5 = 50, donc 3x = 45 et <b>x = 15</b>.'],
            piege: 'les blocs s\'exécutent de haut en bas, un par un.' },
          { cours: 'ma-ch7', titre: 'Scratch : tracer un polygone',
            enonce: 'Quel script trace un triangle équilatéral de côté 100 ?',
            fig: figPolygone,
            sol: ['Répéter 3 fois : avancer de 100, puis tourner de 120 degrés.',
                  'Le lutin tourne de l\'angle <b>extérieur</b> : 360 ÷ 3 = <b>120°</b>.'],
            piege: 'tourner de 60° est faux. Pour n côtés : 360 ÷ n degrés.' },
          { cours: 'ma-ch8', titre: 'Moyenne, médiane, étendue',
            enonce: 'Notes de 7 élèves : 12 ; 8 ; 15 ; 9 ; 17 ; 12 ; 11. Calculer la moyenne, la médiane et l\'étendue.',
            fig: figMediane,
            sol: ['Moyenne : (12 + 8 + 15 + 9 + 17 + 12 + 11) ÷ 7 = 84 ÷ 7 = <b>12</b>.',
                  'Rangées : 8 ; 9 ; 11 ; 12 ; 12 ; 15 ; 17. N = 7 : la médiane est la 4ᵉ note, <b>12</b>.',
                  'Étendue : 17 − 8 = <b>9</b>.'],
            piege: 'ranger avant de chercher la médiane ; si N est pair, moyenne des deux valeurs du milieu.' }

        ] }
    ]
  });

  /* =========================================================
     STATISTIQUES (ch. 8) : une page A4. D'abord le cours sur un
     exemple (chaque mot appliqué à la même série), puis des
     exemples déjà corrigés : la méthode, le corrigé, le piège.
     ========================================================= */
  const BUTS = [0, 1, 1, 2, 2, 3, 3, 3, 4, 5];
  const figDefs = svg(56, "Les 10 valeurs rangées : 0, 1, 1, 2, 2, 3, 3, 3, 4, 5. La valeur 3 apparaît 3 fois. Le trait du milieu sépare 5 valeurs à gauche et 5 à droite : médiane = (2 + 3) ÷ 2 = 2,5. Plus petite valeur 0, plus grande 5.", `
    ${BUTS.map((v, k) => `<rect class="${k >= 5 && k <= 7 ? 'aol ao' : 'al'}" x="${r1(2.6 + k * 11.6)}" y="12" width="10.4" height="15" rx="2" stroke="currentColor" stroke-width=".7"/><text x="${r1(7.8 + k * 11.6)}" y="22.6" font-size="9" text-anchor="middle"${k === 4 || k === 5 ? ' font-weight="700"' : ''}>${v}</text>`).join('')}
    <g font-size="7.5" text-anchor="middle"><text x="7.8" y="8">min</text><text x="112.2" y="8">max</text><text class="aot" x="77.4" y="8" font-weight="700">3 fois</text></g>
    <line class="ac" x1="60" y1="9" x2="60" y2="30" stroke-width="1.3" stroke-dasharray="2.4 1.8"/>
    <g fill="none" stroke="currentColor" stroke-width=".8"><path d="M2.6 30 V33 H58.6 V30"/><path d="M61.4 30 V33 H117.4 V30"/></g>
    <g font-size="7.5" text-anchor="middle"><text x="30.6" y="41">5 valeurs</text><text x="89.4" y="41">5 valeurs</text></g>
    <g class="ac" stroke-width="1.1">${fleche(60, 34, 60, 44)}</g>
    <text class="at" x="60" y="53" font-size="8" font-weight="700" text-anchor="middle">médiane = (2 + 3) ÷ 2 = 2,5</text>`);

  const a115 = 115.2 * Math.PI / 180;
  const figFreq = svg(44, "Un disque : le secteur « vélo » fait 115,2 degrés. 8 divisé par 25 égale 0,32, soit 32 % ; fois 360 donne 115,2 degrés.", `
    <circle class="al" cx="22" cy="22" r="19" stroke="currentColor" stroke-width=".8"/>
    <path class="af" d="M22 22 L22 3 A19 19 0 0 1 ${r1(22 + 19 * Math.sin(a115))} ${r1(22 - 19 * Math.cos(a115))} Z"/>
    <text x="47" y="13" font-size="9">8 ÷ 25 = 0,32</text>
    <text class="at" x="47" y="25.5" font-size="10" font-weight="700">= 32 %</text>
    <text x="47" y="38" font-size="8.5">× 360 → <tspan class="at" font-weight="700">115,2°</tspan></text>`);

  const svgL = (h, label, corps) =>
    `<svg viewBox="0 0 156 ${h}" role="img" aria-label="${label}" stroke-linecap="round" stroke-linejoin="round">${corps}</svg>`;
  const figTabEff = svgL(42, "Tableau : notes 10, 12 et 15 ; effectifs 3, 5 et 2, au total 10 ; produits note fois effectif 30, 60 et 30, au total 120.", `
    <rect class="al" x="130" y="2" width="24" height="37.5"/>
    <g fill="none" stroke="currentColor" stroke-width=".8"><rect x="2" y="2" width="152" height="37.5" rx="1.5"/>
      <line x1="2" y1="14.5" x2="154" y2="14.5"/><line x1="2" y1="27" x2="154" y2="27"/>
      ${[40, 70, 100, 130].map(x => `<line x1="${x}" y1="2" x2="${x}" y2="39.5"/>`).join('')}</g>
    <g font-size="8.5"><text x="4.5" y="11.5">note</text><text x="4.5" y="24">effectif</text><text x="4.5" y="36.5">produit</text></g>
    <g font-size="10" text-anchor="middle">${[[10, 3, 30], [12, 5, 60], [15, 2, 30]].map(([n, e, x], k) =>
      `<text x="${55 + 30 * k}" y="12">${n}</text><text x="${55 + 30 * k}" y="24.5">${e}</text><text x="${55 + 30 * k}" y="37">${x}</text>`).join('')}
      <text class="gris" x="142" y="11.5" font-size="8">total</text>
      <text class="at" x="142" y="24.5" font-weight="700">10</text><text class="at" x="142" y="37" font-weight="700">120</text></g>`);

  const COEF = [[14, 'am'], [14, 'am'], [8, 'al'], [11, 'aol ao'], [11, 'aol ao'], [11, 'aol ao']];
  const figCoef = svg(44, "Six cases : 14 et 14 (coefficient 2), 8 (coefficient 1), 11, 11 et 11 (coefficient 3). 69 divisé par 6 égale 11,5.", `
    ${COEF.map(([v, c], k) => `<rect class="${c}" x="${3 + 19 * k}" y="4" width="17" height="16" rx="2" stroke="currentColor" stroke-width=".7"/><text x="${11.5 + 19 * k}" y="15.5" font-size="9" text-anchor="middle">${v}</text>`).join('')}
    <g font-size="8.5" text-anchor="middle"><text x="21" y="30">coef 2</text><text x="49.5" y="30">coef 1</text><text x="87.5" y="30">coef 3</text></g>
    <text class="at" x="60" y="41" font-size="9.5" font-weight="700" text-anchor="middle">69 ÷ 6 = 11,5</text>`);

  const figManque = svg(46, "Une barre de 52 points : 12, 11 et 13, soit 36 points déjà obtenus, et une case vide de 16 points.", `
    <g stroke="currentColor" stroke-width=".7"><rect class="al" x="4" y="15" width="25.8" height="14"/><rect class="al" x="29.8" y="15" width="23.7" height="14"/><rect class="al" x="53.5" y="15" width="28" height="14"/>
      <rect class="aol" x="81.5" y="15" width="34.5" height="14" stroke-dasharray="2.2 1.6"/></g>
    <g font-size="9" text-anchor="middle"><text x="16.9" y="25.3">12</text><text x="41.7" y="25.3">11</text><text x="67.5" y="25.3">13</text><text class="aot" x="98.8" y="25.5" font-weight="700">?</text></g>
    <g fill="none" stroke="currentColor" stroke-width=".8"><path d="M4 12 V9 H116 V12"/><path d="M4 32 V35 H81.5 V32"/></g>
    <g font-size="8.5" text-anchor="middle"><text x="60" y="6.5">il faut 4 × 13 = 52 points</text><text x="42.8" y="44">déjà 36</text></g>
    <text class="aot" x="118" y="44" font-size="8.5" font-weight="700" text-anchor="end">52 − 36 = 16</text>`);

  const TRAJETS = [5, 5, 8, 12, 15, 20, 30];
  const figMed7 = svg(50, "Les 7 temps rangés : 5, 5, 8, 12, 15, 20, 30. La 4e valeur, 12, est au milieu : 3 valeurs avant, 3 après.", `
    ${TRAJETS.map((v, k) => `<rect class="${k === 3 ? 'am ac' : 'al'}" x="${r1(2 + k * 16.6)}" y="4" width="15" height="17" rx="2" stroke="currentColor" stroke-width=".8"/><text x="${r1(9.5 + k * 16.6)}" y="16.5" font-size="9.5" text-anchor="middle"${k === 3 ? ' font-weight="700"' : ''}>${v}</text>`).join('')}
    <g fill="none" stroke="currentColor" stroke-width=".8"><path d="M2 24 V27 H50.2 V24"/><path d="M68.4 24 V27 H116.6 V24"/></g>
    <g font-size="8.5" text-anchor="middle"><text x="26" y="36">3 valeurs</text><text x="92.5" y="36">3 valeurs</text></g>
    <g class="ac" stroke-width="1.1">${fleche(59.3, 23, 59.3, 36)}</g>
    <text class="at" x="59.3" y="47" font-size="9" font-weight="700" text-anchor="middle">médiane</text>`);

  /* les 20 élèves rangés : 4 « 0 », 9 « 1 », 5 « 2 », 2 « 3 » ; rangs 10 et 11 en couleur */
  const groupe = k => k < 4 ? 0 : k < 13 ? 1 : k < 18 ? 2 : 3;
  let rangs = '';
  for (let k = 0; k < 20; k++) rangs += `<rect class="${k === 9 || k === 10 ? 'af' : groupe(k) % 2 ? 'am' : 'al'}" x="${r1(3 + 7.5 * k)}" y="13" width="6.8" height="14" rx="1.2" stroke="currentColor" stroke-width=".45"/>`;
  const bord = n => r1(3 + 7.5 * n - 0.35);
  const figCumul = svgL(52, "Les 20 élèves rangés : 4 ont 0 frère ou sœur, 9 en ont 1, 5 en ont 2, 2 en ont 3. Effectifs cumulés 4, 13, 18, 20. Les rangs 10 et 11 sont dans le groupe « 1 » : médiane 1.", `${rangs}
    <g font-size="9.5" font-weight="700" text-anchor="middle"><text x="17.7" y="10">0</text><text x="66.4" y="10">1</text><text x="118.9" y="10">2</text><text x="145.2" y="10">3</text></g>
    <g stroke="currentColor" stroke-width=".8">${[4, 13, 18, 20].map(n => `<line x1="${bord(n)}" y1="28" x2="${bord(n)}" y2="31"/>`).join('')}</g>
    <g font-size="8.5" text-anchor="middle"><text x="${bord(4)}" y="38.5">4</text><text x="${bord(13)}" y="38.5">13</text><text x="${bord(18)}" y="38.5">18</text><text x="155" y="38.5" text-anchor="end">20</text></g>
    <g class="ac" stroke-width="1.1">${fleche(77.7, 29, 77.7, 40)}</g>
    <text class="at" x="78" y="50" font-size="9" font-weight="700" text-anchor="middle">rangs 10 et 11 : médiane 1</text>`);

  const SAL = [1500, 1600, 1700, 1800, 9000], hs = v => r1(v * 42 / 9000);
  const figExtreme = svgL(57, "Cinq bâtons : quatre petits salaires, de 1 500 à 1 800 euros, et un grand de 9 000 euros. La ligne de la médiane, 1 700 euros, passe au niveau des petits bâtons ; celle de la moyenne, 3 120 euros, est tirée vers le haut.", `
    ${SAL.map((v, k) => `<rect class="${k === 4 ? 'aol ao' : 'am'}" x="${78 + 15 * k}" y="${r1(54 - hs(v))}" width="11" height="${hs(v)}" stroke="currentColor" stroke-width=".6"/>`).join('')}
    <line x1="75" y1="54" x2="154" y2="54" stroke="currentColor" stroke-width=".9"/>
    <line class="ao" x1="75" y1="${r1(54 - hs(3120))}" x2="154" y2="${r1(54 - hs(3120))}" stroke-width="1.3" stroke-dasharray="3 2"/>
    <line class="ac" x1="75" y1="${r1(54 - hs(1700))}" x2="154" y2="${r1(54 - hs(1700))}" stroke-width="1.3"/>
    <g font-size="9" font-weight="700" text-anchor="end"><text class="aot" x="72" y="${r1(56 - hs(3120))}">moyenne 3 120 €</text><text class="at" x="72" y="${r1(59.5 - hs(1700))}">médiane 1 700 €</text></g>
    <text x="155" y="9" font-size="8.5" text-anchor="end">9 000 €</text>`);

  const COLS = [[29, 'A'], [56.5, 'B'], [73.5, 'C'], [90.5, 'D'], [107.5, 'E'], [135, 'F']];
  const LIGNES = [['nombre', [0, 1, 2, 3], ''], ['effectif', [4, 9, 5, 2], '20'], ['produit', [0, 9, 10, 6], '']];
  const figTableur = svgL(49, "Un tableur : ligne 1, les nombres 0, 1, 2, 3 de B1 à E1 ; ligne 2, les effectifs 4, 9, 5, 2, et 20 en F2 ; ligne 3, les produits 0, 9, 10, 6. Les cellules F2 et B3 sont entourées.", `
    <g fill="none" stroke="currentColor" stroke-width=".7"><rect x="2" y="2" width="152" height="45" rx="1.5"/>
      ${[11, 23, 35].map(y => `<line x1="2" y1="${y}" x2="154" y2="${y}"/>`).join('')}
      ${[10, 48, 65, 82, 99, 116].map(x => `<line x1="${x}" y1="2" x2="${x}" y2="47"/>`).join('')}</g>
    <g class="gris" font-size="8" text-anchor="middle">${COLS.map(([x, l]) => `<text x="${x}" y="9">${l}</text>`).join('')}${[1, 2, 3].map(i => `<text x="6" y="${8.5 + 12 * i}">${i}</text>`).join('')}</g>
    <rect class="ac" x="116" y="23" width="38" height="12" fill="none" stroke-width="1.6"/>
    <rect class="ac" x="48" y="35" width="17" height="12" fill="none" stroke-width="1.6" stroke-dasharray="2.4 1.8"/>
    <g font-size="9.5" text-anchor="middle">${LIGNES.map(([nom, vals, f], i) => `<text x="12.5" y="${20.5 + 12 * i}" font-size="8.5" text-anchor="start">${nom}</text>${vals.map((v, k) => `<text x="${56.5 + 17 * k}" y="${20.7 + 12 * i}">${v}</text>`).join('')}${f ? `<text class="at" x="135" y="${20.7 + 12 * i}" font-weight="700">${f}</text>` : ''}`).join('')}</g>`);

  DATA.relire.push({
    id: 'relire-stats',
    matiere: 'maths',
    cours: ['ma-ch8'],
    titre: 'Statistiques : exemples corrigés',
    sous: 'À relire avant le contrôle',
    definitions: {
      titre: 'Le cours sur un exemple',
      enonce: 'Buts marqués par une équipe lors de 10 matchs : 2 ; 0 ; 3 ; 1 ; 3 ; 5 ; 2 ; 3 ; 1 ; 4.',
      fig: figDefs,
      lignes: [
        ['Effectif', "nombre de fois où une valeur apparaît", "« 3 buts » : 3 fois, <b>effectif 3</b>"],
        ['Effectif total', "nombre de données (N)", "<b>N = 10</b> matchs"],
        ['Fréquence', "effectif ÷ effectif total (décimal ou %)", "3 ÷ 10 = <b>0,3 = 30 %</b> des matchs"],
        ['Moyenne', "somme des valeurs ÷ effectif total", "24 ÷ 10 = <b>2,4 buts</b> par match"],
        ['Médiane', "on range ; valeur du milieu (N pair : moyenne des deux du milieu)", "5ᵉ et 6ᵉ valeurs : (2 + 3) ÷ 2 = <b>2,5</b>"],
        ['Étendue', "plus grande valeur − plus petite", "5 − 0 = <b>5 buts</b>"]
      ]
    },
    exemples: [
      { titre: 'Fréquence et diagramme circulaire',
        enonce: 'Sur 25 élèves, 8 viennent à vélo. Fréquence ? Angle du secteur « vélo » ?',
        fig: figFreq,
        methode: 'fréquence = effectif ÷ effectif total ; angle = fréquence × 360°.',
        sol: ['8 ÷ 25 = 0,32 : <b>32 % des élèves</b> viennent à vélo.',
              'Angle : 0,32 × 360 = <b>115,2°</b>.'],
        piege: "diviser par l'effectif <b>total</b> (25) ; le disque fait 360°, pas 100." },
      { titre: "Moyenne d'un tableau d'effectifs",
        enonce: 'Notes : 10 (3 élèves), 12 (5 élèves), 15 (2 élèves). Moyenne de la classe ?',
        fig: figTabEff, large: true,
        methode: 'chaque valeur × son effectif, on additionne, puis ÷ effectif total.',
        sol: ['N = 3 + 5 + 2 = 10 élèves.',
              '(10 × 3 + 12 × 5 + 15 × 2) ÷ 10 = 120 ÷ 10 = <b>12</b>.'],
        piege: 'diviser par 10 élèves, pas par 3 notes.' },
      { titre: 'Les formules du tableur',
        enonce: "Quelle formule en F2 pour l'effectif total ? En B3 pour nombre × effectif ?",
        fig: figTableur, large: true,
        methode: 'une formule commence par = ; B2:E2 : de B2 à E2 ; * pour ×, / pour ÷.',
        sol: ['F2 : <b>=SOMME(B2:E2)</b> (donne 20).', 'B3 : <b>=B1*B2</b>, puis on l\'étire jusqu\'à E3.'],
        piege: 'écrire les cellules (=B1*B2), pas les nombres (=0*4) : sinon on ne peut pas étirer.' },
      { titre: 'Moyenne avec des coefficients',
        enonce: 'Léa a 14 (coefficient 2), 8 (coefficient 1) et 11 (coefficient 3). Sa moyenne ?',
        fig: figCoef,
        methode: 'une note de coefficient 2 compte deux fois ; on divise par la somme des coefficients.',
        sol: ['(14 × 2 + 8 × 1 + 11 × 3) ÷ (2 + 1 + 3) = 69 ÷ 6 = <b>11,5</b>.'],
        piege: 'diviser par 6 (les coefficients), pas par 3 (les notes).' },
      { titre: 'Retrouver une note manquante',
        enonce: 'Tom a 12, 11 et 13. Quelle 4ᵉ note lui faut-il pour avoir 13 de moyenne ?',
        fig: figManque,
        methode: 'total nécessaire = moyenne voulue × nombre de notes.',
        sol: ['Il faut 4 × 13 = 52 points ; il en a 12 + 11 + 13 = 36.',
              '52 − 36 = 16 : <b>il lui faut 16</b>.'],
        piege: '13 au dernier contrôle ne suffit pas : (36 + 13) ÷ 4 = 12,25.' },
      { titre: "Médiane d'une liste, et la phrase",
        enonce: 'Trajets de 7 élèves (en min) : 12 ; 5 ; 20 ; 8 ; 15 ; 5 ; 30. Médiane ?',
        fig: figMed7,
        methode: 'ranger ; N impair : la valeur du milieu, de rang (N + 1) ÷ 2.',
        sol: ['Rangés : 5 ; 5 ; 8 ; <b>12</b> ; 15 ; 20 ; 30. Rang (7 + 1) ÷ 2 = 4 : <b>médiane 12 min</b>.',
              'Au moins la moitié des élèves mettent 12 min ou moins.'],
        piege: "ranger d'abord : la 4ᵉ valeur de la liste donnée (8) n'est pas la médiane." },
      { titre: 'Médiane dans un tableau',
        enonce: 'Frères et sœurs de 20 élèves : 0 (4 élèves), 1 (9), 2 (5), 3 (2). Médiane ?',
        fig: figCumul, large: true,
        methode: 'N pair : moyenne des valeurs de rangs N ÷ 2 et N ÷ 2 + 1 ; les effectifs cumulés les situent.',
        sol: ['N = 20 : rangs 10 et 11. Cumulés : 4 ; 13 ; 18 ; 20, donc les rangs 5 à 13 valent 1 : <b>médiane 1</b>.'],
        piege: 'la médiane est une valeur (1), pas un effectif (9).' },
      { titre: 'Moyenne ou médiane ?',
        enonce: 'Salaires : 1 500 ; 1 600 ; 1 700 ; 1 800 ; 9 000 €. Moyenne ou médiane ?',
        fig: figExtreme, large: true,
        methode: 'une valeur extrême tire la moyenne, pas la médiane.',
        sol: ['Moyenne : 15 600 ÷ 5 = <b>3 120 €</b>. Médiane (3ᵉ valeur) : <b>1 700 €</b>.',
              '4 sur 5 gagnent moins que la moyenne : <b>la médiane représente mieux</b> la série.'],
        piege: 'le salaire de 9 000 € tire la moyenne vers le haut.' }
    ]
  });

  /* =========================================================
     FRANÇAIS : les modes et les temps, leurs valeurs.
     Le cours sur un exemple (un verbe à chaque mode), puis des
     phrases déjà analysées : la méthode, le corrigé, le piège.
     ========================================================= */
  const figPlans = svg(38, "Une longue bande, l'imparfait : le décor, la durée, l'habitude. Au-dessus, trois flèches courtes : les actions au passé simple, qui font avancer le récit.", `
    <text class="at" x="60" y="8" font-size="8.5" font-weight="700" text-anchor="middle">passé simple : les actions</text>
    <g class="ac" stroke-width="1.4">${fleche(30, 11.5, 30, 20.5)}${fleche(60, 11.5, 60, 20.5)}${fleche(90, 11.5, 90, 20.5)}</g>
    <rect class="aol ao" x="3" y="23" width="114" height="12" rx="2" stroke-width=".8"/>
    <text class="aot" x="60" y="31.6" font-size="8" font-weight="700" text-anchor="middle">imparfait : le décor, la durée</text>`);

  const figAvant = svg(38, "Une flèche du temps : « avait fini » (plus-que-parfait) est placé avant « est arrivée » (passé composé).", `
    <g stroke="currentColor" stroke-width="1">${fleche(3, 20, 117, 20)}</g>
    <circle class="aof" cx="26" cy="20" r="3"/><circle class="af" cx="90" cy="20" r="3"/>
    <g font-size="8.5" font-weight="700" text-anchor="middle"><text class="aot" x="26" y="11">avait fini</text><text class="at" x="90" y="11">est arrivée</text></g>
    <g font-size="7.5"><text x="2" y="33">plus-que-parfait</text><text x="90" y="33" text-anchor="middle">passé composé</text></g>`);

  DATA.relire.push({
    id: 'relire-fr-temps',
    matiere: 'francais',
    cours: [],
    titre: 'Les modes et les temps : exemples corrigés',
    sous: "À relire avant l'évaluation",
    faces: [
      { titre: 'Recto · Les modes, le présent, le passé, le futur',
        conseil: "Pour chaque verbe, la réponse complète : <b>le temps + le mode + la valeur</b>. Exemple : « il pleuvait » : imparfait de l'indicatif, valeur de description.",
        definitions: {
          titre: 'Les modes sur un exemple',
          enonce: 'Le même verbe, <b>venir</b>, à chaque mode. Les modes <b>personnels</b> se conjuguent (je, tu, il…) ; les modes <b>impersonnels</b> non.',
          lignes: [
            ['Indicatif', "le réel, le certain ; c'est lui qui a le plus de temps", "Il <b>vient</b> demain."],
            ['Subjonctif', "l'envisagé : volonté, obligation, souhait, crainte, doute ; souvent après « que »", "Il faut qu'il <b>vienne</b>."],
            ['Conditionnel', "l'hypothèse, l'imaginaire ; la politesse (souvent rangé parmi les temps de l'indicatif)", "S'il pouvait, il <b>viendrait</b>."],
            ['Impératif', "ordre, conseil, interdiction ; pas de sujet (tu, nous, vous)", "<b>Viens</b> ! <b>Ne venez pas</b>."],
            ['Infinitif', "le nom du verbe, non conjugué", "Il veut <b>venir</b>."],
            ['Participe', "présent en -ant ; passé : adjectif, ou dans un temps composé", "<b>venant</b> ; il est <b>venu</b>"],
            ['Gérondif', "en + participe présent : quand ? comment ?", "<b>En venant</b>, il m'a vu."]
          ]
        },
        exemples: [
          { titre: 'Les valeurs du présent',
            enonce: "« Je t'écris de Munich. » · « L'eau bout à 100 °C. » · « Chaque matin, il prend le bus. » · « En 1933, Hitler arrive au pouvoir. »",
            methode: 'se demander : maintenant ? toujours ? souvent ? ou dans un récit du passé ?',
            sol: ["écris : présent d'<b>énonciation</b> (au moment où l'on écrit).",
                  'bout : présent de <b>vérité générale</b> (toujours vrai).',
                  "prend : présent d'<b>habitude</b> (action répétée).",
                  'arrive : présent de <b>narration</b> (fait passé raconté au présent, plus vivant).'],
            piege: 'le présent ne veut pas toujours dire « maintenant » : « je pars dans cinq minutes » parle du futur.' },
          { titre: 'Imparfait ou passé simple ?',
            enonce: "« La nuit tombait et le vent soufflait. Soudain, quelqu'un frappa à la porte. »",
            fig: figPlans,
            methode: "le décor ou l'action ?",
            sol: ['tombait, soufflait : imparfait, <b>arrière-plan</b> (description, durée).',
                  "frappa : passé simple, <b>premier plan</b> (action brève qui fait avancer le récit).",
                  "L'imparfait dit aussi l'<b>habitude</b> : « Tous les soirs, il lisait. »"],
            piege: '« je frappai » ou « je frappais » ? Avec nous : nous frappâmes (passé simple), nous frappions (imparfait).' },
          { titre: 'Les temps composés',
            enonce: '« Quand elle est arrivée, il avait déjà fini sa lettre. »',
            fig: figAvant,
            methode: "auxiliaire (avoir ou être) + participe passé : le temps de l'<b>auxiliaire</b> donne le nom du temps.",
            sol: ['est arrivée : auxiliaire au présent → <b>passé composé</b> (action achevée).',
                  "avait fini : auxiliaire à l'imparfait → <b>plus-que-parfait</b>, action <b>antérieure</b> à une autre.",
                  'De même : eut fini (passé antérieur), aura fini (futur antérieur), aurait fini (conditionnel passé).'],
            piege: '« il est venu » est un passé composé, pas un présent : « est » n\'est que l\'auxiliaire.' },
          { titre: 'Futur ou conditionnel ?',
            enonce: "« Je viendrai demain. » · « S'il faisait beau, je viendrais. » · « Il a promis qu'il viendrait. » · « Je voudrais un renseignement. »",
            methode: 'remplacer je par nous : nous viendrons (futur), nous viendrions (conditionnel).',
            sol: ['viendrai : <b>futur</b>, action à venir.',
                  'viendrais : conditionnel, <b>hypothèse</b> (si + imparfait → conditionnel).',
                  'viendrait : <b>futur dans le passé</b>. voudrais : <b>politesse</b>.',
                  'Dans un journal, « le ministre serait malade » : information <b>non confirmée</b>.'],
            piege: 'jamais de conditionnel juste après si : « si j\'aurais » est faux, on dit « si j\'avais ».' }
        ] },
      { titre: 'Verso · Subjonctif, impératif, paroles rapportées, terminaisons',
        exemples: [
          { titre: 'Le subjonctif',
            enonce: "« Il faut que tu sois prêt. » · « Je veux qu'il parte. » · « Bien qu'il pleuve, nous sortons. »",
            methode: "chercher ce qui l'appelle : il faut que, vouloir que, avoir peur que, bien que, pour que, avant que…",
            sol: ['sois, parte, pleuve : <b>subjonctif présent</b> : une action <b>envisagée</b>, pas un fait certain.',
                  'Test : mettre le verbe faire : il faut que tu <b>fasses</b> → subjonctif.'],
            piege: '« que » n\'appelle pas toujours le subjonctif : « je sais qu\'il vient » (fait certain : indicatif).' },
          { titre: "L'impératif",
            enonce: '« Écoute-moi. » · « Ne fumez pas ici. » · « Partons ! »',
            methode: 'pas de sujet, et seulement trois personnes : tu, nous, vous.',
            sol: ['Écoute : <b>ordre</b>. Ne fumez pas : <b>interdiction</b>. Partons : <b>invitation, conseil</b>.'],
            piege: 'verbes en -er : pas de s avec tu : « écoute », « mange », « va » (mais « vas-y »).' },
          { titre: 'Infinitif, participe, gérondif',
            enonce: '« En lisant ses lettres, Max comprend que son ami a changé. »',
            methode: 'ces modes ne se conjuguent pas : pas de personne, pas de sujet à eux.',
            sol: ["lisant : <b>gérondif</b> (en + participe présent) : quand ? pendant qu'il lit.",
                  "comprend : présent de l'indicatif ; a changé : passé composé de l'indicatif."],
            piege: 'le gérondif a le même sujet que le verbe principal : c\'est Max qui lit.' },
          { titre: 'Paroles rapportées : les temps changent',
            enonce: 'Il a dit : « Je pars demain et je reviendrai. » Au discours indirect ?',
            methode: 'verbe de parole au passé : on décale les temps, les pronoms et les indications de temps.',
            sol: ["Il a dit <b>qu'il partait le lendemain et qu'il reviendrait</b>.",
                  'présent → imparfait ; futur → conditionnel ; passé composé → plus-que-parfait ; je → il ; demain → le lendemain.'],
            piege: 'au discours indirect : plus de guillemets, mais « que » devant chaque verbe rapporté.' },
          { titre: 'Reconnaître le temps à la terminaison',
            enonce: "« il chantait » · « il chanta » · « il chantera » · « il chanterait » · « qu'il chante »",
            methode: "regarder la fin du verbe ; le futur et le conditionnel gardent l'infinitif (chanter-).",
            sol: ['chantait : <b>imparfait</b> (-ais, -ais, -ait, -ions, -iez, -aient).',
                  'chanta : <b>passé simple</b> (-ai, -as, -a, -âmes, -âtes, -èrent ; ou -is, -it / -us, -ut).',
                  'chantera : <b>futur</b> (-rai, -ras, -ra, -rons, -rez, -ront).',
                  "chanterait : <b>conditionnel</b> = radical du futur + terminaisons de l'imparfait.",
                  "qu'il chante : <b>subjonctif présent</b> (-e, -es, -e, -ions, -iez, -ent)."],
            piege: "« il chante » et « qu'il chante » se ressemblent : avec faire, il fait (indicatif), qu'il fasse (subjonctif)." },
          { titre: 'Les verbes qui piègent',
            enonce: 'Être, avoir, aller, faire, venir, prendre : au subjonctif présent et au passé simple ?',
            methode: 'les apprendre par cœur, à la 3ᵉ personne du singulier.',
            sol: ["Subjonctif : qu'il <b>soit</b>, qu'il <b>ait</b>, qu'il <b>aille</b>, qu'il <b>fasse</b>, qu'il <b>vienne</b>, qu'il <b>prenne</b>.",
                  'Passé simple : il <b>fut</b>, il <b>eut</b>, il <b>alla</b>, il <b>fit</b>, il <b>vint</b>, il <b>prit</b>.'],
            piege: 'pas de « il venit » ni de « il prena » : il vint, il prit. Et « qu\'il aille », pas « qu\'il alle ».' }
        ] }
    ]
  });

  /* espaces insécables : pas de retour à la ligne entre un nombre et son unité,
     ni avant « : », ni au milieu de « 50 000 », ni juste après un signe d'opération */
  const insecable = t => t
    .replace(/ ([−+×÷=→]) (?=[\d(a-zA-Z√<−])/g, ' $1\u00a0')
    .replace(/(\d) (?=\d)/g, '$1 ')
    .replace(/(\d) (?=[^\d\s=×÷+−:;<(→,.])/g, '$1 ')
    .replace(/(^|[\s(;,])([A-Za-z]{1,3}) (?==)/g, '$1$2\u00a0')   // « EF = 5 cm » d'un seul tenant
    .replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ')
    /* pas de retour à la ligne dans une petite parenthèse, ni entre « )( » */
    .replace(/\(([^()<>]{1,14})\)/g, (m, c) => '(' + c.replace(/ /g, '\u00a0') + ')')
    .replace(/\)\(/g, ')\u2060(')
    /* une terminaison (« -aient ») ne se coupe pas après son tiret */
    .replace(/(^|[\s(])-(?=[a-zàâçéèêëîïôûù])/g, '$1-\u2060');
  for (const f of DATA.relire) for (const face of f.faces || [f]) {
    if (face.conseil) face.conseil = insecable(face.conseil);
    const d = face.definitions;
    if (d) { d.enonce = insecable(d.enonce); d.lignes = d.lignes.map(l => l.map(insecable)); }
    for (const e of face.exemples) {
      e.enonce = insecable(e.enonce);
      if (e.methode) e.methode = insecable(e.methode);
      e.sol = e.sol.map(insecable);
      e.piege = insecable(e.piege);
    }
  }
})();
