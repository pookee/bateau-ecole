// Podium de démonstration. Les vingt joueurs sont fictifs et ne quittent pas ce calcul.
const Equipages = (() => {
  "use strict";
  const equipes = [
    { id: "vigies", nom: "Les Vigies" },
    { id: "cartographes", nom: "Les Cartographes" }
  ];
  const joueurs = 10;

  // Même tirage sur le tableau et le téléphone, y compris au retour du carnet.
  function tirage(graine) {
    return limite => {
      graine = (Math.imul(1664525, graine) + 1013904223) >>> 0;
      return Math.floor(graine * limite / 2 ** 32);
    };
  }

  function classement({ etape, mode, coque, reponses }) {
    if (coque === 0 || !reponses.length) return [];
    const tirer = tirage(3 * etape + ["rituel", "tempete", "ile"].indexOf(mode));
    const ordre = Array.from({ length: joueurs * equipes.length }, (_, i) => i);
    const scores = Array(ordre.length).fill(0);
    for (const { choix, succes, pourcentage } of reponses) {
      // Une estimation donne le total. Une lettre représente une tendance de la classe.
      const total = choix === null ? Math.round(pourcentage * ordre.length / 100)
        : succes ? 15 + tirer(5) : 5 + tirer(9);
      // Tirage sans remise : une seule réponse par joueur et par question.
      for (let i = 0; i < total; i++) {
        const j = i + tirer(ordre.length - i);
        [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
        scores[ordre[i]]++;
      }
    }

    // Comme dans Competition.avecMobilisation, les points départagent les équipes
    // à mobilisation égale. Ici tous les joueurs répondent à chaque question.
    const podium = equipes.map((equipe, i) => {
      const groupe = scores.slice(i * joueurs, (i + 1) * joueurs);
      const reussis = groupe.filter(n => n > 0).length;
      const total = groupe.reduce((a, b) => a + b, 0);
      const points = Math.round(1000 * total / (joueurs * reponses.length)) / 10;
      return { ...equipe, rang: 1, joueurs, reussis, points, part: 100 * reussis / joueurs };
    });
    const comparer = (a, b) => b.part - a.part || b.points - a.points;
    podium.sort(comparer);
    if (comparer(...podium) !== 0) podium[1].rang = 2;
    return podium;
  }

  return Object.freeze({ classement });
})();

if (typeof window !== "undefined") window.Equipages = Equipages;
if (typeof module !== "undefined") module.exports = Equipages;
