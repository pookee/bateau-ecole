// Petits pictogrammes conçus pour les commandes, avec un tracé épais au tableau.
function icone(nom) {
  const traces = {
    carte:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17',
    carnet:'M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
    tel:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M11 18.5h2 M10 5h4',
    son:'M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6 M19 5q6 7 0 14',
    muet:'M3 9h4l5-5v16l-5-5H3z M16 10l5 5m-5 0 5-5',
    reglages:'M10 2h4l.7 2.4 2 .8 2.1-1.1 2.8 3.2-1.2 2 .7 1.8 1.4.4v2.6l-2 .7-.7 1.8 1 2.1-3 2.5-2-1.1-1.6.6-.5 1.6H10l-.6-2-1.8-.8-2.1 1-2.8-2.9 1.1-2.2-.8-1.9-1.5-.6V10l2-.7.8-1.8-1.1-2L6.3 3l2.2 1.2 1-.5z M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0',
    drapeau:'M4 22V3q4-2 8 0t9 0v11q-5 2-9 0t-8 0',
    droite:'M4 12h16 M13 5l7 7-7 7', gauche:'M20 12H4 M11 5l-7 7 7 7',suite:'M9 5l7 7-7 7',
    fermer:'M5 5l14 14m0-14L5 19', oui:'M3 12l6 6L21 5',
    maison:'M2 11l10-9 10 9 M5 9v12h5v-6h4v6h5V9',
    bateau:'M12 2v11H3l6-8 M15 6l5 7h-5 M2 16h20l-4 5H6z',
    ancre:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M12 8v14m-5-11h10 M2 14q2 7 10 8 8-1 10-8 M2 17v-3h3m14 0h3v3',
    actif:'M8 5l11 7-11 7z', pause:'M8 5v14m8-14v14',
    ecran:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    plus:'M10 6v8m-4-4h8m3 7 5 5 M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
    cle:'M11 8a5 5 0 1 1 5 5h-2l-8 8H2v-4l9-9 M16 7h.5',
    classe:'M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M1 21v-2q0-5 7-5t7 5v2 M16 4q6 3 0 7m2 4q5 1 5 6',
    retour:'M4 10a9 9 0 1 1 1 7 M4 4v6h6',
    temps:'M21 13a9 9 0 1 0-18 0 9 9 0 1 0 18 0 M12 8v6l3 2 M10 1h4',
    coeur:'M12 21C9 18 1 13 1 7.5 1 1 9 0 12 6c3-6 11-5 11 1.5C23 13 15 18 12 21Z'
  };
  return `<svg aria-hidden="true" class="i i-${nom}" viewBox="0 0 24 24" fill="${['coeur','actif'].includes(nom)?'currentColor':'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${traces[nom]}"/></svg>`;
}
