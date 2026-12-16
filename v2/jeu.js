// Tour du monde d’essai. Aucun accès aux données ni aux réglages de la classe.
const Voyage = (() => {
  "use strict";

  function question(matiere, notion, texte, choix, bonne, explication) {
    return Object.freeze({ matiere, notion, texte, choix: Object.freeze(choix), bonne, explication });
  }

  const questions = Object.freeze({
    // Même série que la démo du rituel, avec les propositions réordonnées.
    rituel: Object.freeze([
      question("Français", "Types de phrases", "Quel est le type de cette phrase ?\n« Range ta chambre. »",
        ["déclarative", "interrogative", "impérative"], "C",
        "« Range » donne un ordre. Une phrase impérative peut se terminer par un simple point."),
      question("Français", "Déterminants", "Quelle série contient seulement des articles définis ?",
        ["un, une, des", "le, la, les", "mon, ton, son"], "B",
        "On dit « le mât », « la voile » et « les cordes ». Devant une voyelle, on dit aussi « l’ancre »."),
      question("Mathématiques", "Fractions", "Quelle fraction est supérieure à 1 ?",
        ["2/3", "1/3", "1/2", "5/3"], "D",
        "Trois tiers forment une unité. Avec cinq tiers, on a une unité et encore deux tiers."),
      question("Mathématiques", "Angles", "Un angle plus petit qu’un angle droit est…",
        ["aigu", "obtus", "droit", "plat"], "A",
        "Compare les deux angles avec une équerre. Un angle aigu est moins ouvert que l’angle droit."),
      question("Mathématiques", "Durées", "2 h correspondent à…",
        ["200 min", "120 min", "62 min"], "B",
        "Une heure dure 60 minutes. Pour deux heures, on calcule 2 × 60 = 120 minutes.")
    ]),
    tempete: Object.freeze([
      question("Français", "Présent", "Complète au présent.\n« Les marins … la voile. »",
        ["relève", "relèvent", "relèves", "relevez"], "B",
        "On peut remplacer « les marins » par « ils ». Au présent, on écrit « ils relèvent »."),
      question("Mathématiques", "Multiplication", "À bord, il y a 7 sacs de 8 gilets. Combien de gilets en tout ?",
        ["56", "15", "48", "64"], "A",
        "On a sept groupes de huit gilets. On calcule 7 × 8 = 56."),
      question("Français", "Sujet du verbe", "Quel est le sujet du verbe « courent » ?\n« Sur le pont, deux marins courent. »",
        ["Sur le pont", "le pont", "courent", "deux marins"], "D",
        "Qui est-ce qui court ? Ce sont les deux marins qui courent."),
      question("Mathématiques", "Durées", "La pluie commence à 9 h 45 et dure 30 minutes. À quelle heure cesse-t-elle ?",
        ["9 h 15", "10 h 45", "10 h 15", "10 h 30"], "C",
        "Après 15 minutes, il est 10 h. Il reste 15 minutes de pluie, jusqu’à 10 h 15."),
      question("Français", "Imparfait", "Complète à l’imparfait.\n« Le vent … fort. »",
        ["soufflera", "souffle", "a soufflé", "soufflait"], "D",
        "« Le vent » peut se remplacer par « il ». À l’imparfait, la terminaison est « -ait »."),
      question("Mathématiques", "Calcul mental", "On attache bout à bout 3 cordes de 120 m. Quelle longueur obtient-on ?",
        ["360 m", "123 m", "240 m", "320 m"], "A",
        "Trois fois 100 m font 300 m. Trois fois 20 m font 60 m. En tout, cela fait 360 m.")
    ]),
    ile: Object.freeze([
      question("Français", "Adjectifs", "Quel est l’adjectif ?\n« La grotte sombre abrite un secret. »",
        ["sombre", "grotte", "abrite", "secret"], "A",
        "Comment est la grotte ? Elle est sombre. Cet adjectif précise le nom « grotte »."),
      question("Mathématiques", "Longueurs", "La grotte est à 250 m du camp. Quelle distance fait l’aller-retour ?",
        ["125 m", "250 m", "350 m", "500 m"], "D",
        "On parcourt 250 m à l’aller, puis 250 m au retour. Cela fait 500 m."),
      question("Français", "Accords", "Comment écrire la fin de la phrase ?\n« Les deux coffres sont … »",
        ["fermé", "fermées", "fermés", "fermée"], "C",
        "« Coffres » est au masculin pluriel. On écrit donc « fermés » avec un s."),
      question("Mathématiques", "Fractions", "On explore 3 des 4 parties égales de l’île. Quelle fraction de l’île a-t-on explorée ?",
        ["1/4", "3/4", "4/3", "1/3"], "B",
        "Chaque partie représente un quart de l’île. Trois de ces parties font trois quarts."),
      question("Français", "Ordre alphabétique", "Quel mot vient en premier dans le dictionnaire ?",
        ["trésor", "temple", "tortue", "tapis"], "D",
        "Tous les mots commencent par t. Pour la deuxième lettre, a vient avant e, o et r."),
      question("Mathématiques", "Partage", "On partage 48 pièces d’or en 6 tas égaux. Combien de pièces par tas ?",
        ["6", "7", "8", "9"], "C",
        "On cherche combien de fois 6 donne 48. Comme 6 × 8 = 48, chaque tas contient 8 pièces.")
    ])
  });

  function traversee(etape) {
    const { ports } = Atlas;
    if (!Number.isInteger(etape) || etape < 0 || etape >= ports.length - 1) throw new RangeError("Étape inconnue");
    return { etape, depart: ports[etape].nom, destination: ports[etape + 1].nom, distance: 400 };
  }

  // Les deux écrans reconstruisent les mêmes questions et les mêmes choix
  // à partir du mode et de l’étape, sans tirage aléatoire ni échange de texte.
  const francais = Object.values(questions).flat().filter(q => q.matiere === "Français");
  function geographie(etape, mode) {
    const { ports } = Atlas;
    const index = mode === "ile" ? etape : etape + 1;
    const port = ports[index];
    const autres = ports.slice(index + 1).concat(ports.slice(0, index));
    const choix = [port];
    for (const candidat of autres) {
      if (!choix.some(p => p.pays === candidat.pays)) choix.push(candidat);
      if (choix.length === 4) break;
    }
    const inverse = mode === "tempete";
    return question("Géographie", "Pays et escales",
      inverse ? "Quelle escale correspond à ce pays ?\n" + port.pays : "À quel pays appartient cette escale ?\n" + port.nom,
      choix.map(p => inverse ? p.nom : p.pays), "A",
      "Retrouve cette escale sur la carte du voyage.\n" + port.nom + " · " + port.pays + ".");
  }

  function defis(etape, mode) {
    if (mode === null) return [];
    if (!Object.hasOwn(questions, mode)) throw new RangeError("Mode inconnu");
    if (etape === 2) return questions[mode];

    const { distance } = traversee(etape);
    const n = 3 * etape + Object.keys(questions).indexOf(mode);
    const sacs = 3 + n % 6, pieces = 4 + Math.floor(n / 6) % 6, total = sacs * pieces;
    const parcourus = 55 + n * 3, reste = distance - parcourus;
    const calcul = question("Mathématiques", "Distances",
      `On a parcouru ${parcourus} milles sur ${distance}. Combien de milles reste-t-il ?`,
      [reste, reste + 10, reste - 10, reste + 1].map(String), "A",
      `On retire les milles déjà parcourus. ${distance} − ${parcourus} = ${reste} milles.`);
    const partage = mode === "ile"
      ? question("Mathématiques", "Partage",
        `On répartit ${total} pièces d’or dans ${sacs} sacs à parts égales. Combien de pièces par sac ?`,
        [pieces, pieces + 1, pieces - 1, pieces + 2].map(String), "A",
        `Il y a ${pieces} pièces par sac, car ${sacs} × ${pieces} = ${total}.`)
      : question("Mathématiques", "Multiplication",
        `À bord, on charge ${sacs} caisses de ${pieces} gourdes. Combien de gourdes en tout ?`,
        [total, total + sacs, total - sacs, total + 1].map(String), "A",
        `Chaque caisse contient ${pieces} gourdes. Il y en a donc ${sacs} × ${pieces} = ${total}.`);
    const serie = [geographie(etape, mode), partage, francais[n % francais.length],
      francais[(n + 3) % francais.length], calcul];
    if (mode !== "rituel") {
      const heure = 7 + n % 11, minutes = 10 + 5 * (n % 4);
      serie.push(question("Mathématiques", "Durées",
        `Le bateau part à ${heure} h 40. Le trajet dure ${20 + minutes} minutes. À quelle heure arrive-t-il ?`,
        [minutes, minutes + 10, minutes + 20, minutes - 5].map(m => `${heure + 1} h ${String(m).padStart(2, "0")}`), "A",
        `Après 20 minutes, il est ${heure + 1} h. Il reste ${minutes} minutes de trajet.`));
    }
    return Object.freeze(serie.map((q, i) => {
      const rang = (n + [1, 3, 0, 2, 3, 1][i]) % q.choix.length;
      const choix = [...q.choix];
      const [bonne] = choix.splice("ABCD".indexOf(q.bonne), 1);
      choix.splice(rang, 0, bonne);
      return question(q.matiere, q.notion, q.texte, choix, "ABCD"[rang], q.explication);
    }));
  }

  function creer() {
    return {
      phase: "accueil", mode: null, ...traversee(2), milles: 240, coque: 3, seuil: 70,
      questions: [], index: 0, reponses: [], cles: 0, historique: []
    };
  }

  function prochaine(etat) {
    // Marseille figure deux fois dans l’atlas, comme départ et comme arrivée.
    const etape = (etat.etape + 1) % (Atlas.ports.length - 1);
    return {
      ...etat, ...traversee(etape), phase: "accueil", mode: null, milles: 0, coque: 3,
      questions: [], index: 0, reponses: [], cles: 0
    };
  }

  function demarrer(etat, mode) {
    if (!Object.hasOwn(questions, mode)) throw new RangeError("Mode inconnu");
    if (derniereCorrection(etat)) etat = terminer(etat);
    if (etat.milles === etat.distance) etat = prochaine(etat);
    return {
      ...etat, phase: "question", mode, questions: defis(etat.etape, mode), index: 0, reponses: [], cles: 0,
      coque: etat.coque === 0 ? 3 : etat.coque
    };
  }

  function repondre(etat, valeur) {
    if (etat.phase !== "question") return etat;
    const q = etat.questions[etat.index];
    const estimation = Number.isFinite(valeur) && valeur >= 0 && valeur <= 100;
    const lettres = "ABCD".slice(0, q.choix.length);
    if (!estimation && !(typeof valeur === "string" && valeur.length === 1 && lettres.includes(valeur))) return etat;
    const choix = estimation ? null : valeur;
    const pourcentage = estimation ? valeur : choix === q.bonne ? 100 : 0;
    const succes = pourcentage >= etat.seuil;
    const ile = etat.mode === "ile";
    const coque = succes || ile ? etat.coque : etat.coque - 1;
    const gain = succes ? Math.min(etat.mode === "rituel" ? 32 : 25, etat.distance - etat.milles) : 0;
    const reponses = [...etat.reponses, { choix, pourcentage, succes, gain }];
    return {
      ...etat, phase: "correction", reponses, coque,
      milles: coque === 0 ? 0 : etat.milles + gain,
      cles: ile ? Math.floor(reponses.length / 2) : 0
    };
  }

  function terminer(etat) {
    const naufrage = etat.coque === 0;
    // Le vent du vendredi conduit au port les équipages encore à flot.
    const bonus = !naufrage && etat.mode !== "rituel" ? etat.distance - etat.milles : 0;
    const milles = etat.milles + bonus;
    const bilan = {
      etape: etat.etape, mode: etat.mode, succes: etat.reponses.filter(r => r.succes).length,
      total: etat.reponses.length, cles: etat.cles, naufrage, escale: milles === etat.distance,
      gain: naufrage ? 0 : etat.reponses.reduce((total, r) => total + r.gain, bonus), bonus
    };
    return {
      ...etat, phase: naufrage ? "naufrage" : "bilan", milles,
      historique: [...etat.historique, bilan]
    };
  }

  function derniereCorrection(etat) {
    return etat.phase === "correction" && (etat.coque === 0 || etat.reponses.length === etat.questions.length);
  }

  function accueil(etat) {
    // Quitter dès la dernière correction doit conserver le résultat de la séance.
    if (derniereCorrection(etat)) etat = terminer(etat);
    return { ...etat, phase: "accueil", coque: etat.coque === 0 || etat.milles === etat.distance ? 3 : etat.coque };
  }

  function continuer(etat) {
    if (etat.phase === "correction") {
      if (derniereCorrection(etat)) return terminer(etat);
      return { ...etat, phase: "question", index: etat.index + 1 };
    }
    if (etat.phase === "escale") return prochaine(etat);
    if ((etat.phase === "bilan" || etat.phase === "accueil") && etat.milles === etat.distance)
      return { ...etat, phase: "escale", coque: 3 };
    if (["bilan", "naufrage"].includes(etat.phase)) return accueil(etat);
    return etat;
  }

  function rejouer(etat) {
    return demarrer(etat, etat.mode || "rituel");
  }

  return Object.freeze({ creer, demarrer, repondre, continuer, accueil, rejouer, questions, traversee, defis });
})();

if (typeof window !== "undefined") window.Voyage = Voyage;
if (typeof module !== "undefined") module.exports = Voyage;
