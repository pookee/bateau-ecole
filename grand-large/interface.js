/* Aménagements du tableau uniquement, une fois le rôle de cette fenêtre connu. */
(() => {
  const depart = new MutationObserver(installe);
  depart.observe(document.body, { childList: true, subtree: true, attributeFilter: ["hidden"] });
  installe();

  function installe() {
    if (!window.Accueil?.courant()) return;
    depart.disconnect();
    if (!Accueil.estEcran()) return;
    document.body.classList.add("v2-projection");

    const telephone = document.getElementById("b-tel");
    if (telephone && telephone.tagName !== "BUTTON") {
      telephone.setAttribute("role", "button");
      telephone.tabIndex = 0;
      telephone.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) telephone.click();
      });
    }

    /* Le moteur remplace le contenu du calque au changement de question. */
    const calque = document.getElementById("layer");
    function indiqueAvance() {
      const numero = calque.querySelector(".q-num");
      const tour = numero?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (tour && +tour[2]) numero.style.setProperty("--avance-quiz", (100 * tour[1] / tour[2]) + "%");
    }
    new MutationObserver(indiqueAvance).observe(calque, { childList: true });
    indiqueAvance();

    /* Les réglages conservent leurs onglets quand on change de rubrique. */
    function installePanneau(panneau) {
      const titre = panneau.querySelector(".panneau-entete h2");
      if (titre) {
        panneau.setAttribute("role", "dialog");
        panneau.setAttribute("aria-label", titre.textContent.trim());
      }
      const onglets = panneau.querySelector("#r-tabs");
      if (!onglets) return;
      function indiqueRubrique() {
        for (const bouton of onglets.querySelectorAll("[data-tab]")) {
          bouton.setAttribute("aria-pressed", String(bouton.classList.contains("act")));
        }
      }
      indiqueRubrique();
      onglets.addEventListener("click", event => {
        if (!event.target.closest("[data-tab]")) return;
        indiqueRubrique();
        panneau.scrollTop = 0;
      });
    }

    new MutationObserver(changements => {
      for (const changement of changements) for (const panneau of changement.addedNodes) {
        if (panneau.classList?.contains("panneau")) installePanneau(panneau);
      }
    }).observe(document.body, { childList: true });

    /* Donner accès au bouton Fermer sans parcourir le questionnaire au clavier. */
    document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.key !== "Escape" || event.isComposing || event.repeat) return;
      if (event.target.closest?.("input,textarea,select") || document.querySelector("dialog[open],.aut-voile")) return;
      document.querySelector(".panneau .fermer[data-x]")?.click();
    });
  }
})();

;
/* Télécommande du jeu complet. Les commandes et leurs écouteurs restent ceux
   de l'appli. Les quatre volets sont également accessibles par balayage. */
(() => {
  "use strict";
  const app = document.getElementById("app");
  const ecrans = ["aa-bienvenue", "aa-app", "aa-classe", "scr-tel", "pv-tel"];
  const ic = Accueil.IC;
  const dessin = d => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const agenda = dessin("M4 5h16v16H4ZM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5");
  const reglages = dessin("M3 7h3M10 7h11M3 17h11M18 17h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0");
  const onglets = [["Accueil", ic.maison], ["Préparer", agenda], ["Classe", ic.eleves], ["Réglages", reglages]];
  let onglet = 0;

  function actualiseLien(zone) {
    const b = zone.querySelector("#aa-relier");
    if (b) b.innerHTML = ic.ecran + "Relier l’écran" + ic.suite;
    zone.setAttribute("role", "status");
  }

  function accueil(s) {
    const tete = s.querySelector(".aa-tete");
    if (!tete || s.querySelector(".tel-volets")) return;
    const volet = document.createElement("div");
    volet.className = "tel-volets";
    const nav = document.createElement("nav");
    nav.className = "tel-nav";
    nav.setAttribute("aria-label", "Télécommande");
    const pages = onglets.map(([titre, icone], i) => {
      const page = document.createElement("section");
      page.className = "tel-volet";
      page.id = "tel-volet-" + i;
      page.setAttribute("aria-label", titre);
      if (i) page.innerHTML = `<h2 class="tel-titre">${["", "Préparer une séance", "Ma classe", "Réglages"][i]}</h2>`;
      volet.append(page);
      const b = document.createElement("button");
      b.innerHTML = icone + titre;
      b.setAttribute("aria-controls", page.id);
      b.onclick = () => {
        if (onglet === i) page.scrollTop = 0;
        volet.scrollLeft = volet.clientWidth * i;
        choisir(i);
      };
      nav.append(b);
      return page;
    });
    function choisir(i) {
      onglet = i;
      [...nav.children].forEach((b, n) => {
        if (i === n) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
      });
    }
    volet.onscroll = () => {
      if (!volet.clientWidth) return;
      const i = Math.round(volet.scrollLeft / volet.clientWidth);
      if (i !== onglet && pages[i]) choisir(i);
    };

    const [jeu, prep, classe, options] = pages;
    const corps = s.querySelector(".aa-corps");
    const seances = corps.querySelector("#aa-preparer").closest(".aa-liste");
    const reglages = corps.querySelector('[data-v="theme"]').closest(".aa-liste");
    const eleves = corps.querySelector('[data-v="eleves"]').closest(".aa-liste");
    const pied = corps.querySelector(".aa-pied");
    const lien = corps.querySelector("#aa-ecran-etat");
    const coffre = corps.querySelector("#aa-coffre");
    const activites = document.createElement("div");
    activites.className = "tel-activites";
    activites.append(...corps.querySelectorAll(".aa-act"));
    activites.querySelector('[data-act="pavillons"] img').src = "grand-large/img/recompense-pavillon.png";
    tete.querySelector(".aa-salut").textContent = "Le Bateau-école";
    const sousTitre = tete.querySelector(".aa-sous");
    const [effectif, date] = sousTitre.textContent.split(" · ");
    sousTitre.replaceChildren(effectif, document.createElement("br"), date);
    jeu.append(tete, corps);
    corps.replaceChildren(...corps.querySelectorAll(".aa-bandeau"), lien, activites, coffre);
    const lire = corps.querySelector("#aa-lire");
    lire.textContent = "Scanner les cartes";
    lire.addEventListener("click", () => {
      if (Accueil.courant() === "scr-tel") CameraDirect.lance();
    });
    actualiseLien(lien);
    new MutationObserver(() => actualiseLien(lien)).observe(lien, {childList:true});

    const modes = document.createElement("div");
    modes.className = "aa-liste tel-modes";
    const resumes = [];
    for (const mode of Object.keys(Preparation.modes)) {
      const b = document.createElement("button");
      b.innerHTML = `<i class="tel-objet ${mode}" aria-hidden="true"></i><span>${Preparation.modes[mode]}<small></small></span>${ic.suite}`;
      const actualise = () => {
        const seance = Preparation.get(mode);
        b.querySelector("small").textContent = seance
          ? `${seance.questions.length} question${seance.questions.length > 1 ? "s" : ""} · ${seance.automatique ? "Automatique" : "Ton choix"}`
          : "Choisir les questions";
      };
      actualise();
      resumes.push(actualise);
      b.onclick = () => Preparation.ouvre({mode});
      modes.append(b);
    }
    new MutationObserver(() => resumes.forEach(f => f())).observe(seances.querySelector("#aa-preparation-detail"), {childList:true});
    prep.append(modes, seances);
    const appel = eleves.querySelector('[data-v="appel"]');
    eleves.prepend(appel);
    classe.append(eleves);
    const raccourcis = document.createElement("div");
    raccourcis.className = "tel-rapide";
    raccourcis.innerHTML = `<button>${ic.appel}Faire l’appel</button><button>${agenda}Questions</button>`;
    raccourcis.firstElementChild.onclick = () => appel.click();
    raccourcis.lastElementChild.onclick = () => seances.querySelector("#aa-preparer").click();
    corps.append(raccourcis);

    const connecter = document.createElement("button");
    connecter.innerHTML = ic.ecran + "<span>Écran de la classe<small>Relier un ordinateur</small></span>" + ic.suite;
    connecter.onclick = () => Accueil.relier();
    reglages.prepend(connecter);
    reglages.append(eleves.querySelector('[data-v="sauve"]'));
    options.append(reglages, pied);
    s.append(volet, nav);
    choisir(onglet);
    volet.scrollLeft = onglet * volet.clientWidth;
  }

  // Les légendes du tableau mêlent titre et nombre de questions. Garder la
  // commande intacte et rendre seulement le titre sur les petits écrans.
  function commandes(zone) {
    for (const b of zone.querySelectorAll("[data-go=matin],[data-go=tempete],[data-go=tresor]")) {
      b.textContent = b.textContent.replace(/(?:Préparation auto|\d+ questions prêtes).*/i, "").trim();
      const objet = document.createElement("i");
      objet.className = "tel-objet " + b.dataset.go;
      objet.setAttribute("aria-hidden", "true");
      b.prepend(objet);
    }
  }

  function lecture(tele) {
    commandes(tele);
    new MutationObserver(() => commandes(tele)).observe(tele, {childList:true});
    const revele = document.getElementById("t-rev");
    let ouvert = !revele.disabled;
    new MutationObserver(() => {
      if (ouvert === !revele.disabled) return;
      ouvert = !revele.disabled;
      // Revoir la question et la caméra même après avoir corrigé la dernière carte.
      if (Accueil.courant() === "scr-tel") window.scrollTo(0, 0);
    }).observe(revele, {attributes:true, attributeFilter:["disabled"]});
  }

  // Les panneaux sont ajoutés au body, à côté du jeu. Raccourcis vers la liste
  // des questions et le formulaire sans recréer les données en cours d'édition.
  function dialogue(panneau) {
    const titre = panneau.querySelector(".panneau-entete h2");
    if (titre) {
      panneau.setAttribute("role", "dialog");
      panneau.setAttribute("aria-label", titre.textContent);
    }
    // Un sélecteur natif garde les dix rubriques accessibles sur un écran étroit.
    const tabs = panneau.querySelector("#r-tabs");
    if (tabs) {
      const choix = document.createElement("select");
      choix.className = "tel-rubriques";
      choix.setAttribute("aria-label", "Rubrique des réglages");
      for (const b of tabs.children) {
        const k = b.dataset.tab;
        choix.add(new Option(k === "tel" ? "Écran de la classe" : b.textContent, k, false, b.classList.contains("act")));
      }
      choix.onchange = () => {
        if (choix.value === "tel") {
          panneau.querySelector("[data-x]").click();
          Accueil.relier();
        } else tabs.children[choix.selectedIndex].click();
      };
      tabs.hidden = true;
      tabs.after(choix);
    }
    const z = panneau.querySelector("#prep-corps");
    if (!z) return;
    const outils = document.createElement("div");
    outils.className = "tel-prep";
    for (const [titre, cible] of [["Séance", ".prep-champs"], ["Filtres", "#prep-filtres"], ["Questions", ".prep-liste"]]) {
      const b = document.createElement("button");
      b.textContent = titre;
      b.onclick = () => z.querySelector(cible)?.scrollIntoView({block:"start"});
      outils.append(b);
    }
    panneau.querySelector(".panneau-entete").append(outils);
  }

  // L'accueil est reconstruit par l'application au retour d'une activité et
  // après synchronisation de la classe. N'observer que les changements de page.
  const changements = new MutationObserver(actualiser);
  const panneaux = new MutationObserver(liste => {
    for (const m of liste) for (const d of m.addedNodes) if (d.matches?.(".panneau")) dialogue(d);
  });
  function actualiser() {
    const tel = ecrans.some(id => document.getElementById(id)?.hidden === false);
    document.body.classList.toggle("v2-tel", tel);
    if (!tel) {
      panneaux.disconnect();
      return;
    }
    panneaux.observe(document.body, {childList:true});
    const tele = document.getElementById("t-tele");
    if (tele && !tele.dataset.illustre) {
      tele.dataset.illustre = "1";
      lecture(tele);
    }
    const classe = document.getElementById("aa-classe");
    if (classe && !classe.hidden) {
      changements.observe(classe, {childList:true});
      const nom = classe.querySelector(".aa-barre .aa-retour")?.lastChild;
      if (onglet && nom?.nodeValue === "Accueil") nom.nodeValue = onglets[onglet][0];
    }
    const s = document.getElementById("aa-app");
    if (s) {
      changements.observe(s, {childList:true, attributes:true, attributeFilter:["hidden"]});
      if (!s.hidden) accueil(s);
    }
  }
  changements.observe(app, {childList:true});
  changements.observe(document.getElementById("scr-tel"), {attributes:true, attributeFilter:["hidden"]});
  actualiser();
})();

;
/* La carte garde la projection, les routes et la position calculées par NoelVoyageUI. */
(() => {
  let numero = 0;
  function illustre(carte) {
    const svg = carte.querySelector(".noel-voyage-atlas>svg");
    if (!svg || svg.dataset.polaire) return;
    const id = "atlas-polaire-" + ++numero;
    svg.dataset.polaire = id;
    svg.setAttribute("viewBox", "28 -14 236 151");
    const terres = svg.querySelector(".noel-voyage-terres");
    // Les parallèles et les méridiens sont alignés sur le fond de carte du jeu.
    svg.insertAdjacentHTML("afterbegin", `<defs>
      <linearGradient id="${id}-terre" x1="0" x2="0" y1="0" y2="1">
        <stop stop-color="#f0fffc"/><stop offset=".18" stop-color="#78d8c6"/>
        <stop offset=".49" stop-color="#3ea88e"/><stop offset="1" stop-color="#116371"/>
      </linearGradient>
      <pattern id="${id}-grille" width="15" height="15" x="170" y="85" patternUnits="userSpaceOnUse">
        <path d="M15 0H0V15" stroke="#90e5f7" fill="none" stroke-width=".34" opacity=".44"/>
      </pattern>
    </defs><rect x="-120" y="-15" width="540" height="154" fill="url(#${id}-grille)"/>`);
    terres.style.fill = "url(#"+id+"-terre)";
    svg.querySelector(".noel-voyage-equateur").setAttribute("d","M-120 85H420");
    svg.querySelectorAll(".noel-voyage-repere circle").forEach(c=>c.setAttribute("r","4.7"));
    const navire = svg.querySelector(".noel-voyage-navire");
    // Décaler la voile vers le large pour garder visible le numéro du port à quai.
    const [x, y] = navire.getAttribute("transform").match(/-?[.\d]+/g).map(Number);
    const pose = y>95 ? "translate(12,2)" : y<12 ? "translate(-12,0)"
               : x>169 ? "translate(-12,-7)" : y<35 ? "translate(-11,6)" : "translate(-9,-7)";
    navire.innerHTML = `<circle class="battement" r="6.8"/><g transform="${pose}">
      <image x="-8.5" y="-9" width="17" height="18" href="grand-large/img/noel-bateau.webp"/>
    </g>`;
    const panneau = carte.closest(".panneau");
    if (panneau) {
      panneau.setAttribute("role","dialog");
      panneau.setAttribute("aria-label",carte.querySelector("h2").textContent);
    }
  }

  // La carte peut vivre dans une fenêtre ou dans l’escale en cours. Observer
  // uniquement leurs changements de contenu, y compris les mises à jour du cap.
  const layer = document.getElementById("layer");
  if (layer) new MutationObserver(() => {
    const carte=layer.querySelector(".noel-voyage-carte");
    if (carte) illustre(carte);
  }).observe(layer,{childList:true});
  new MutationObserver(changements=>{
    for(const ajout of changements) for(const noeud of ajout.addedNodes) {
      if(!noeud.classList?.contains("panneau"))continue;
      const zone=noeud.querySelector("[data-noel-voyage-carte]");
      if(!zone)continue;
      const rend=()=>{const carte=zone.querySelector(".noel-voyage-carte");if(carte)illustre(carte)};
      new MutationObserver(rend).observe(zone,{childList:true});
      rend();
    }
  }).observe(document.body,{childList:true});
})();

;
/* Le pont du tableau uniquement. Les boutons natifs restent les cibles de la
   télécommande, du calendrier, des réglages et des dialogues de collection. */
(() => {
  const page = document.querySelector("#layer");
  const barre = document.querySelector("#scr-tbi > .bar");
  if (!page || !barre) return;
  // Silhouettes des trois activités. Le libellé du bouton porte le nom accessible.
  function dessinActivite(mode) {
    // Les dégradés restent locaux à chaque occurrence, même en cas de double affichage.
    const id = "activite-" + (dessinActivite.numero = (dessinActivite.numero || 0) + 1);
    const defs = [];
    function teinte(haut, bas) {
      const nom = id + "-" + defs.length;
      defs.push(`<linearGradient id="${nom}" x1="0" x2="0.22" y1="0" y2="1">
        <stop stop-color="${haut}"/><stop offset="1" stop-color="${bas}"/>
      </linearGradient>`);
      return `url(#${nom})`;
    }

    let dessin;
    switch (mode) {
      case "rituel": {
        const laiton = teinte("#ffdf63", "#ef8918");
        const cadran = teinte("#104980", "#178fc0");
        dessin = `
        <g transform="rotate(-16 48 53)">
          <circle cx="48" cy="12" r="8" fill="none" stroke="#9c4a19" stroke-width="8"/>
          <circle cx="48" cy="12" r="8" fill="none" stroke="${laiton}" stroke-width="4"/>
          <circle cx="48" cy="54" r="37" fill="#bc5b18" stroke="#833c1a" stroke-width="3"/>
          <circle cx="48" cy="51" r="37" fill="${laiton}" stroke="#953f13" stroke-width="2.5"/>
          <path d="M15 49a33 33 0 0 1 43-29" stroke="#fff9bd" stroke-width="3" fill="none"/>
          <circle cx="48" cy="51" r="29" fill="${cadran}" stroke="#763c1d" stroke-width="3"/>
          <path stroke="#fff4b1" stroke-width="3" d="M48 26v6m0 38v6M23 51h6m38 0h6M30 33l2 2m32 32 2 2M30 69l2-2m32-32 2-2"/>
        </g>
        <g transform="rotate(34 48 51)">
          <path d="M48 23 58 51 48 79 38 51Z" fill="#102d5a" stroke="#102d5a" stroke-width="3"/>
          <path d="M48 23 58 51H38Z" fill="#ff5651"/>
          <path d="M48 23 58 51H48Z" fill="#c72132"/>
          <path d="M38 51H58L48 79Z" fill="#fffdf0"/>
          <path d="M48 51H58L48 79Z" fill="#a2d8ec"/>
          <circle cx="48" cy="51" r="5.6" fill="${laiton}" stroke="#74361e" stroke-width="2"/>
        </g>`;
        break;
      }
      case "tempete": {
        const nuage = teinte("#a088f5", "#49339c");
        const eclair = teinte("#fff889", "#ffba1b");
        dessin = `
        <path d="M23 62a18 18 0 0 1-1-36 25 25 0 0 1 48 4 16 16 0 0 1 3 32Z"
          fill="${nuage}" stroke="#2d246a" stroke-width="3.5"/>
        <path d="M8 47q7 12 20 6 8-4 13-1t17-1q8-2 14 2 11 4 16-6-2 13-16 13H24Q11 60 8 47" fill="#362887"/>
        <path d="M12 41q2-9 13-9 6 0 10 3M30 23q12-19 28-5M71 36q6-1 10 5"
          stroke="#d3c3ff" stroke-width="3.5" fill="none"/>
        <path d="M44 35H67L53 54H67L32 90 44 64H29Z" fill="#f58913" stroke="#2d216a" stroke-width="6"/>
        <path d="M44 34H67L53 53H67L32 89 44 63H29Z" fill="${eclair}" stroke="#ef8613" stroke-width="2.5"/>
        <path d="M44 38H59L46 42 35 58Z" fill="#fffde1"/>
        <path d="M39 79 51 59H61Z" fill="#ff8f10"/>`;
        break;
      }
      case "ile": {
        const or = teinte("#ffe774", "#ffae19");
        const bois = teinte("#d06a29", "#963919");
        dessin = `
        <g transform="rotate(-6 48 48)" stroke="#743817" stroke-width="3">
          <path d="M22 48 8 21Q8 11 21 11H69Q83 11 86 26L89 48Z" fill="${bois}"/>
          <path d="M18 45 8 21H74L86 46Z" fill="#542244"/>
          <path d="M20 46 8 21H74L86 46H79L70 27H18L27 46Z" fill="${or}" stroke-width="2"/>
          <path d="M17 20q0-5 5-8h8q-5 3-5 8M58 20q0-6-4-8h8q4 2 4 8" fill="#ffc143" stroke="none"/>
          <path d="M8 56 24 43H88L74 57Z" fill="#ffb02c"/>
          <path d="M13 55 25 42 36 45Q45 33 54 40L68 38Q75 40 77 51L66 59H16Z"
            fill="#ffae15" stroke="#dd6a11" stroke-width="2"/>
          <g fill="#ffdf45" stroke="#de7010" stroke-width="2">
            <circle cx="30" cy="48" r="8"/><circle cx="60" cy="46" r="8"/>
            <circle cx="46" cy="42" r="11"/>
          </g>
          <path d="M46 33Q47 41 55 42 47 43 46 51 45 43 37 42 45 41 46 33" fill="#fffde0" stroke="none"/>
          <path d="M25 47q1-4 5-4M56 46q1-4 5-4"
            fill="none" stroke="#fffac0"/>
          <path d="M9 55H74L88 43 86 72 73 84H13Z" fill="${bois}"/>
          <path d="M73 56 88 43 86 72 73 84Z" fill="#773523"/>
          <path d="M16 70H72" stroke="#87351b" stroke-width="2"/>
          <path d="M16 59H23V81H16ZM60 59H67V81H60Z" fill="${or}" stroke-width="2"/>
          <path d="M9 55H74L88 43V50L74 62H9ZM12 79H73L86 68V74L73 85H12Z" fill="${or}" stroke-width="2.5"/>
          <path d="M34 58H49V68Q49 73 42 74 34 74 34 68Z" fill="#ffd74c" stroke-width="2.5"/>
          <circle cx="41.5" cy="65" r="2.8" fill="#5c2a23" stroke="none"/>
          <path d="M41.5 66v3" stroke="#5c2a23" stroke-width="2.5"/>
        </g>`;
        break;
      }
      default: return "";
    }
    return `<svg class="dessin-mode" aria-hidden="true" viewBox="0 0 96 96" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>${defs.join("")}</defs>${dessin}</svg>`;
  }
  const roue = `
<svg aria-hidden="true" class="gl-roue" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="gl-laiton" x2="0.35" y2="1">
      <stop stop-color="#fff5a4"/><stop offset="0.5" stop-color="#ffce40"/><stop offset="1" stop-color="#ff9628"/>
    </linearGradient>
    <g id="gl-bras" stroke="#984b12" stroke-width="1.25" fill="url(#gl-laiton)">
      <path d="M29 5a3 3 0 0 1 6 0l-1 6v21h-4V11z"/>
      <rect x="28" y="9" width="8" height="3" rx="1.5"/>
    </g>
  </defs>
  <use href="#gl-bras"/><use href="#gl-bras" transform="rotate(45 32 32)"/><use href="#gl-bras" transform="rotate(90 32 32)"/>
  <use href="#gl-bras" transform="rotate(135 32 32)"/><use href="#gl-bras" transform="rotate(180 32 32)"/>
  <use href="#gl-bras" transform="rotate(225 32 32)"/><use href="#gl-bras" transform="rotate(270 32 32)"/><use href="#gl-bras" transform="rotate(315 32 32)"/>
  <circle cx="32" cy="32" r="21.5" fill="none" stroke="#9e4e10" stroke-width="7"/>
  <circle cx="32" cy="31" r="21.5" fill="none" stroke="url(#gl-laiton)" stroke-width="5.5"/>
  <circle cx="32" cy="32" r="10" stroke="#9e4e10" fill="url(#gl-laiton)"/>
  <circle cx="32" cy="32" r="5.5" fill="#08749c" stroke="#fffaac" stroke-width="1.5"/>
</svg>
  `;

  const balises = {
    menu:'M4 5h16M4 12h16M4 19h16',
    reglage:'M10 3l.8-1h2.5L15 5l2 1 2.5-.5 2 3.5-2 2v2l2 2-2 3.5L17 18l-2 1-1.6 3h-3L9 19l-2-1-2.5.5-2-3.5 2-2v-2l-2-2 2-3.5L7 6l2-1ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0',
    carnet:'M12 7c-2-3-7-3-10-3v15c3 0 8 0 10 3 2-3 7-3 10-3V4c-3 0-8 0-10 3Zm0 0v15',
    carte:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17M15 5v17',
    journal:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M19 2l3 3-11 11-4 1 1-4Z',
    fermer:'M5 5l14 14M19 5 5 19',
    avant:'M9 5l7 7-7 7',
    etape:'M4 22V4m0 1c6-7 10 5 16-1v11C14 21 10 9 4 15'
  };
  const ic = nom => `<svg class="gl-icone" viewBox="0 0 24 24" fill="${nom==="etape"?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${balises[nom]}"/></svg>`;
  const coeur = plein => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${plein?"#ff505c":"#123968"}" stroke="#fff9df" stroke-width="1.45" d="M12 22C9 19 1 13 1 7a6 6 0 0 1 11-2 6 6 0 0 1 11 2c0 6-8 12-11 15Z"/></svg>`;
  const calendrier = `<svg class="dessin-mode" aria-hidden="true" viewBox="0 0 96 96">
    <g transform="rotate(5 48 48)" stroke-width="3.5" stroke-linejoin="round">
      <rect x="11" y="17" width="74" height="68" rx="11" fill="#ffcc47" stroke="#843919"/>
      <rect x="11" y="14" width="74" height="63" rx="9" fill="#fff1ce" stroke="#843919"/>
      <path d="M11 35V23Q11 14 20 14H76Q85 14 85 23V35Z" fill="#f8493f" stroke="#972017"/>
      <path d="M30 7V22M65 7V22" stroke="#734820" stroke-width="10" stroke-linecap="round"/>
      <path d="M30 7V22M65 7V22" stroke="#ffca55" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 40l6 10 12 2-9 8 2 12-11-6-11 6 2-12-9-8 12-2Z" fill="#ffcd27" stroke="#d56d13"/>
    </g></svg>`;

  const marque = document.createElement("button");
  marque.type = "button";
  marque.id = "gl-marque";
  marque.setAttribute("aria-expanded","false");
  marque.setAttribute("aria-controls","gl-equipage");
  marque.title = "Menu de l’équipage et coffre de la classe";
  marque.innerHTML = roue + "<span>Le Bateau-école</span>" + ic("menu");
  barre.prepend(marque);
  for (const [id,nom] of [["carte","carte"],["carnet","carnet"],["journal","journal"],["reglages","reglage"]]) {
    const b = barre.querySelector("#b-"+id);
    b.title = b.textContent;
    b.insertAdjacentHTML("afterbegin",ic(nom));
  }
  const telephone = barre.querySelector("#b-tel");
  function statut() {
    telephone.title = telephone.classList.contains("on") ? "Téléphone relié" : "Relier le téléphone";
  }
  new MutationObserver(statut).observe(telephone,{attributes:true,attributeFilter:["class"]});
  statut();

  function cap(hiver) {
    const p = hiver ? NoelVoyage.position() : position(S.milles);
    const port = hiver ? p.auPort : escaleAuPort();
    const numero = port && !hiver ? port : Math.min(p.i + 1,ETAPES.length);
    const distance = hiver ? p.destination.millesDepuisPrecedente : ETAPES[numero-1];
    const total = Math.round(distance||1), progres = Math.min(1,Math.max(0,Mer.st.prog));
    const fait = Math.round(progres*total), vies = S.kraken?.coque ?? 3;
    const sousTitre = hiver ? "Le voyage de Noël" : p.fin ? "Tour du monde terminé" : `Escale ${numero} sur ${ETAPES.length}`;
    const pole = hiver && Mer.st.dest==="Pôle Nord";
    const direction = port || p.fin
      ? pole ? "Bienvenue au" : "Bienvenue " + aLieu(Mer.st.dest).slice(0,-Mer.st.dest.length).trim()
      : pole ? "Cap sur le" : "Cap sur";
    const destination = pole ? "pôle Nord" : Mer.st.dest;
    return `<section class="gl-cap">
      <div class="gl-etape">${ic("etape")}${sousTitre}</div>
      <h1>${esc(direction)} <strong>${esc(destination)}&nbsp;!</strong></h1>
      <div class="gl-trajet">
        <div class="gl-ligne"><span>${fait} / ${total} milles</span>
        ${S.reglages.kraken ? `<span class="gl-coeurs" role="img" aria-label="Coque, ${vies} sur 3">${[1,2,3].map(n=>coeur(n<=vies)).join("")}</span>` : ""}</div>
        <div class="gl-jauge" role="progressbar" aria-label="Milles parcourus" aria-valuenow="${fait}" aria-valuemin="0" aria-valuemax="${total}">
          <i style="width:${progres*100}%"></i>
          <svg aria-hidden="true" viewBox="0 0 40 40" style="left:${Math.max(2,Math.min(98,progres*100))}%"><path fill="#fff5c3" d="M1 24h38l-8 9H10zM18 3L4 22h14zm4 4v15h11zm-4-5h3v22h-3z"/><path fill="#ffca41" d="M21 2l8 3-8 3z"/></svg>
        </div>
      </div>
    </section>`;
  }

  function activites(liste,avent) {
    if (avent) liste.append(avent);
    for(const b of liste.children){
      const mode = b.dataset.go, texte = b.querySelector("span")?.textContent || b.textContent;
      const titre = mode==="matin" ? "Rituel du matin" : texte;
      const legende = b.querySelector("small")?.textContent || "";
      const dessin = mode==="noel" ? calendrier : dessinActivite(({matin:"rituel",tempete:"tempete",tresor:"ile",revanche:"tempete",carte:"rituel"})[mode]);
      const court = legende.replace(/ prêtes automatiquement$/,"").replace(/ prêtes · ton choix$/," · ton choix");
      const sousTitre = mode==="noel" ? "Découvrir les cases" : mode==="revanche" ? "Face au Kraken" : mode==="carte" ? "Le tour du monde" :
        mode==="tresor" ? (NoelVoyage.actif() ? "3 objets à trouver" : "3 clés à trouver") :
        mode==="tempete" && /^\d+ questions$/.test(court) ? court+" chrono" : court;
      b.classList.add("btn","big");
      b.title = titre + (legende ? " · "+legende : "");
      b.setAttribute("aria-label",titre + " · " + sousTitre);
      b.innerHTML = `${dessin}<span class="gl-texte">${esc(titre)} <small data-court="${esc(sousTitre)}">${esc(legende)}</small></span>${ic("avant")}`;
    }
  }

  // Montrer le dernier podium par équipages sans afficher les réponses ou les noms.
  function palmares() {
    const seance = window.Historique?.tout().find(s=>{
      const r = s.fini && s.a==="bateau" && s.reussites;
      return r && !r.collectif && !r.competition?.individuel && r.competition?.equipes?.length && r.scores;
    });
    if(!seance)return "";
    const {competition,scores} = seance.reussites;
    const equipes = competition.equipes.filter(e=>Array.isArray(e.membres) && Competition.ROLES.some(r=>r.id===e.id));
    if(!equipes.length)return "";
    const resultat = Competition.avecMobilisation(equipes,{plan:{groupes:equipes}},scores);
    const date = new Date(seance.d).toLocaleDateString("fr-FR",{day:"numeric",month:"long"});
    return `<section class="gl-podium"><h3>Équipages du ${esc(date)}</h3>${resultat.map(e=>`<p>${e.rang}${e.rang===1?"er":"e"} · ${esc(Competition.role(e.id).nom)}</p>`).join("")}</section>`;
  }

  function ajuste(){
    const mot = page.querySelector("#gl-pont h1 strong");
    if (!mot) return;
    mot.style.removeProperty("font-size");
    const place = mot.parentNode.clientWidth;
    if (place>0 && mot.scrollWidth>place) {
      mot.style.fontSize = parseFloat(getComputedStyle(mot).fontSize)*place/mot.scrollWidth+"px";
    }
  }
  function organise() {
    const pont = page.querySelector(".menu-voyage");
    if (!pont) { marque.setAttribute("aria-expanded","false");return; }
    if (pont.id==="gl-pont") return;
    marque.setAttribute("aria-expanded","false");
    const hiver = NoelVoyage.actif();
    const boutons = pont.querySelector(".home-cta"), coffre = pont.querySelector(".coffre-compact");
    const kiko = pont.querySelector(".vue-kiko"), note = pont.querySelector(".note");
    const suite = [...pont.querySelectorAll('[data-go="reprendre"],[data-go="escale-semaine"],[data-go="carte-postale"],[data-go="bapteme"]')];
    const calendrier = pont.querySelector('[data-go="noel"]');
    const ajouteAvent = hiver && boutons.children.length<3;
    const maison=barre.querySelector(".aa-maison");
    if(maison)maison.title="Toutes les activités";
    pont.id = "gl-pont";
    pont.classList.toggle("gl-hiver",hiver);
    pont.innerHTML = cap(hiver) + `
    <div class="gl-suite"></div>
    <div class="gl-fond" hidden></div>
    <aside id="gl-equipage" data-commandes hidden aria-label="Menu de l’équipage">
      <header><div><h2>${esc(S.nomChoisi ? S.nom : "L’équipage")}</h2><p>${esc(document.querySelector("#b-grade b")?.textContent || "")}</p></div><button aria-label="Fermer">${ic("fermer")}</button></header>
      <div class="gl-trio"><button class="gl-navire">${iconeLucide("telescope")}Voir le bateau</button></div>
      <div class="gl-liens">
        <button data-gl="activites">Toutes les activités</button>
        <button data-gl="pavillons">Pavillons</button>
        <button data-gl="theme">Thématique</button>
        <button data-gl="journal">Journal de bord</button>
        <button data-gl="preparation">Préparer la séance</button>
        <button data-gl="classique">Version classique</button>
      </div>
    </aside>`;
    const menu = pont.querySelector("aside"), suiteZone = pont.querySelector(".gl-suite");
    const fond = pont.querySelector(".gl-fond"), liens = pont.querySelector(".gl-liens");
    activites(boutons,ajouteAvent ? calendrier : null);
    suiteZone.after(boutons);
    for (const b of suite) {
      if(b.dataset.go==="bapteme"){
        b.textContent="Baptiser le bateau";
        if(suite.length>1){liens.prepend(b);continue;}
      }
      suiteZone.prepend(b);
    }
    if(!ajouteAvent && calendrier)liens.prepend(calendrier);
    if(kiko) {
      kiko.append("Voir Kiko");
      pont.querySelector(".gl-trio").append(kiko);
    }
    if(coffre)liens.before(coffre);
    if(note)menu.append(note);
    const podium=document.createElement("div");
    liens.before(podium);
    const ferme=menu.querySelector("header button");
    function ouvre(on) {
      menu.hidden=fond.hidden=!on;
      marque.setAttribute("aria-expanded",String(on));
      if(on) {
        podium.innerHTML=palmares();
        menu.scrollTop=0;
        ferme.focus({preventScroll:true});
      } else marque.focus({preventScroll:true});
    }
    marque.onclick=()=>ouvre(menu.hidden);
    fond.onclick=ferme.onclick=()=>ouvre(false);
    menu.onkeydown=e=>{
      if(e.key==="Escape"){e.preventDefault();ouvre(false)}
      if(e.key!=="Tab")return;
      const b=menu.querySelectorAll("button:not([hidden])");
      if(e.shiftKey && e.target===b[0]){e.preventDefault();b[b.length-1].focus()}
      else if(!e.shiftKey && e.target===b[b.length-1]){e.preventDefault();b[0].focus()}
    };
    menu.addEventListener("click",e=>{if(e.target.closest("button"))ouvre(false)},true);
    pont.querySelector(".gl-navire").onclick=()=>page.querySelector(".vue-bateau")?.click();
    const actions={
      activites:()=>Accueil.ecran(),
      pavillons:()=>Accueil.ouvreActivite("pavillons"),
      theme:()=>Themes.ouvre(),
      journal:()=>document.querySelector("#b-journal").click(),
      preparation:()=>Preparation.ouvre({mode:"matin"}),
      classique:()=>VersionJeu.choisir(1)
    };
    for(const b of liens.querySelectorAll("[data-gl]"))b.onclick=actions[b.dataset.gl];
    ajuste();
  }
  new MutationObserver(organise).observe(page,{childList:true});
  if (typeof ResizeObserver!=="undefined") new ResizeObserver(()=>requestAnimationFrame(ajuste)).observe(page);
  document.fonts?.ready.then(ajuste);
  organise();
})();

;
// L'écran de choix des activités utilise le même navire que le tableau.
// Le QR conserve l’URL native, l’ouverture et le rôle de la plateforme.
(()=>{
 let raf=0,canvas;
 function dessine(now){
   if(!canvas?.isConnected || canvas.parentElement.hidden)return;
   raf=requestAnimationFrame(dessine);
   if(!window.GrandLarge || !window.IMG && typeof IMG==='undefined')return;
   const W=canvas.clientWidth,H=canvas.clientHeight;
   if(!W||!H)return;
   const dpr=Math.min(devicePixelRatio,2);
   if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){
     canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
   }
   const g=canvas.getContext('2d');
   g.setTransform(dpr,0,0,dpr,0,0);
   const noel=!!window.Noel?.actif?.();
   const dest=window.NoelVoyage?.actif()?NoelVoyage.position()?.destination?.ville:'';
   const port=(ville,x,y,w)=>{
     const p=Ports.vue(ville);
     if(!p?.image?.naturalWidth)return 0;
     const [a,b,l,h]=p.zone;
     g.drawImage(p.image,a,b,l,h,x-w/2,y-w*h/l,w,w*h/l);
     return w*h/l;
   };
   GrandLarge.traversee({cv:canvas,g,W,H,st:{dest,progAff:0,orageAff:0,eclair:0},combat:false,
      now,theme:Themes.get(),noel,port,cadre:true,images:IMG});
 }
 function installe(){
   const page=document.querySelector('#aa-ecran:not([hidden])');
   if(!page){cancelAnimationFrame(raf);raf=0;return;}
   if(canvas?.isConnected&&raf)return;
   canvas=document.createElement('canvas');
   canvas.setAttribute('aria-hidden','true');
   page.prepend(canvas);
   cancelAnimationFrame(raf);
   raf=requestAnimationFrame(dessine);
 }
 new MutationObserver(installe).observe(document.querySelector('#app'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 installe();
})();

;
// Une seule banque et une seule sélection, partagées entre le tableau et l'iPhone.
window.AtelierQuestions = function(z) {
  const etapes = new Map();
  function session(s) {
    if (!etapes.has(s.mode)) etapes.set(s.mode,{pins:new Set(),avant:null});
    return etapes.get(s.mode);
  }
  const chercher = sel => z.querySelector(sel);
  const action = nom => chercher('[data-prep="'+nom+'"]');
  const icone = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const epingle = icone("M14 3l7 7-2 2-1-1-5 5v3l-1 1-8-8 1-1h3l5-5-1-1zM8 16l-5 5");
  const melange = icone("M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-2 4-3M15 8c1-1 2-2 4-2h2m-3-3 3 3-3 3");
  const precedent = icone("M3 10h11a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6");
  const coche = icone("M4 13l5 5L20 6");

  function avantTirage(s,nombre) {
    const m=session(s);
    m.avant={questions:s.questions.slice(),objectif:s.objectif,nombre,pins:new Set(m.pins)};
    return s.questions.filter(q=>m.pins.has(q.id));
  }
  function annule(s) {
    const m=session(s), a=m.avant;
    if(!a)return s.questions.length;
    s.questions=a.questions;s.objectif=a.objectif;
    m.pins=a.pins;m.avant=null;
    return a.nombre;
  }
  function compte(s,n,nombre) {
    const fixes=session(s).pins.size;
    const bouton=action('tirer');
    bouton.disabled=!n || fixes===nombre;
    const info=chercher('.gl-protegees');
    info.textContent=fixes===nombre ? "Détache une question pour la changer." :
      fixes ? fixes+" sur "+nombre+" à conserver" : "Épingle les questions à garder au prochain tirage.";
    chercher('.gl-total').textContent=s.questions.length+(s.questions.length>1?' questions':' question');
  }
  function position(){
    return ['.gl-regles','.gl-selection'].map(sel=>chercher(sel)?.scrollTop||0);
  }
  function voirTirage(){
    const selection=chercher('.gl-selection');
    selection.scrollTop=0;
    if(matchMedia('(max-width:900px)').matches)selection.scrollIntoView({block:'start'});
  }
  function affiche(s,etat,nombre,defilement) {
    const m=session(s),liste=chercher('.prep-liste');
    m.pins=new Set(s.questions.filter(q=>m.pins.has(q.id)).map(q=>q.id));
    const titre=z.closest('.preparation').querySelector('.panneau-entete h2');
    titre.textContent="Préparer la séance";
    const champs=chercher('.prep-champs'), avis=chercher('#prep-vendredi'), filtres=chercher('#prep-filtres');
    const ciblage=[];
    for(let n=avis.nextElementSibling;n && n.tagName!=='H3';n=n.nextElementSibling)ciblage.push(n);
    const chapitres=action('chapitres'),compteur=chercher('#prep-disponibles');
    const effacer=action('filtres-effacer'),tirer=action('tirer'),sauver=action('sauver'),auto=action('effacer');
    const message=chercher('#prep-message'),vide=liste.nextElementSibling;
    const panneau=document.createElement('div');
    panneau.className='gl-atelier';
    panneau.innerHTML=`<section class="gl-regles" aria-label="Réglages de la séance">
      <div class="gl-section"><h3>Ma séance</h3></div>
      <div class="gl-section gl-affine"><h3>Filtres</h3></div>
    </section>
    <section class="gl-selection" aria-label="Questions de la séance">
      <div class="gl-section"><h3 class="gl-total" aria-live="polite"></h3>
        <button type="button" class="gl-undo" data-prep="annuler-tirage" ${m.avant?'':'hidden'}>${precedent}Annuler le tirage</button></div>
      <p class="gl-protegees" role="status"></p>
    </section>
    <footer class="gl-valider"></footer>`;
    const reglages=panneau.querySelector('.gl-regles'),selection=panneau.querySelector('.gl-selection');
    const statut=document.createElement('span');
    statut.className='gl-origine';
    const choix=s.questions.map(q=>q.id).join('|');
    if(m.initial===undefined)m.initial=choix;
    const autoInitial=s.automatique&&m.initial===choix;
    statut.textContent=autoInitial?'Automatique':'Personnalisée';
    reglages.querySelector('.gl-section').append(statut);
    reglages.querySelector('.gl-affine').before(champs,avis,...ciblage);
    effacer.textContent='Réinitialiser';
    reglages.querySelector('.gl-affine').append(effacer);
    chapitres.textContent='Gérer les chapitres';
    reglages.append(filtres,compteur,chapitres);
    const recap=document.createElement('span');
    recap.className='gl-statut';
    recap.textContent=autoInitial?"Cette sélection est déjà prête.":"Enregistre pour garder tes choix.";
    if(auto){auto.textContent="Revenir au mode automatique";recap.replaceChildren(auto);}
    tirer.innerHTML=melange+'Nouveau tirage';
    sauver.innerHTML=coche+'Enregistrer';
    selection.append(liste);
    if(!s.questions.length)selection.append(vide);
    panneau.querySelector('footer').append(message,recap,tirer,sauver);
    z.replaceChildren(panneau);
    chercher('#prep-nb').inputMode='numeric';
    chercher('#prep-texte').placeholder='Question ou réponse';
    for(const [i,li] of [...liste.children].entries()){
      const q=s.questions[i];
      const label=li.querySelector('.note');
      const notion=etat.notions.find(n=>n.id===q.n);
      const matiere=MATIERES[notion?.m]?.nom;
      if(matiere)label.textContent=matiere+' · '+label.textContent;
      const pin=document.createElement('button');
      pin.type='button';pin.className='gl-epingle';pin.innerHTML=epingle;
      const actualise=()=>{
        const active=m.pins.has(q.id);
        pin.setAttribute('aria-pressed',String(active));
        pin.title=active?'Ne plus garder cette question':'Garder cette question au prochain tirage';
        pin.setAttribute('aria-label',(active?'Détacher':'Épingler')+' la question '+(i+1));
      };
      pin.onclick=()=>{
        if(m.pins.has(q.id))m.pins.delete(q.id);else m.pins.add(q.id);
        actualise();compte(s,parseInt(compteur.textContent,10),nombre);
      };
      actualise();li.append(pin);
      const reponse=li.querySelector('b + span');
      reponse.className='gl-bonne';
      reponse.insertAdjacentHTML('afterbegin',coche);
    }
    reglages.scrollTop=defilement[0];
    selection.scrollTop=defilement[1];
  }
  return {affiche,avantTirage,annule,compte,position,voirTirage};
};

;
// Le moteur fournit déjà les rangs après départage, y compris à la reprise.
// On ne touche ni aux scores, ni aux podiums individuels, ni au téléphone.
(() => {
  const layer = document.querySelector("#scr-tbi #layer");
  if (!layer) return;
  const honore = () => {
    const bilan = layer.querySelector(":scope > .be-bilan.avec-podium:not(.gl-victoire)");
    const premier = bilan?.querySelector(".be-palmares .be-place-1");
    if (!premier?.querySelector(".eq-pavillon")) return;
    const equipes = premier.querySelectorAll(".be-exaequo > div");
    const legende = bilan.querySelector(".be-podium-legende");
    legende.textContent = equipes.length > 1 ? "Premiers ex æquo !" : "Équipage gagnant";
    premier.prepend(legende);
    bilan.classList.add("gl-victoire");
  };
  new MutationObserver(honore).observe(layer, {childList:true});
  honore();
})();
