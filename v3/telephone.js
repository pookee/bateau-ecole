/* Télécommande V3. Les commandes de l'application restent les seules à lire
   ou modifier la classe, à ouvrir la caméra et à dialoguer avec le tableau. */
(() => {
  "use strict";
  if (!window.VersionJeu?.active || !window.Accueil) return;

  const app = document.getElementById("app");
  const ecrans = ["aa-bienvenue", "aa-app", "aa-classe", "scr-tel", "pv-tel"];
  const ic = Accueil.IC;
  const dessin = d => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const agenda = VersionJeu.v4 ? LucideV4["calendar-check"].replace("<svg ",'<svg class="ic" ') : dessin("M4 5h16v16H4ZM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5");
  const curseurs = VersionJeu.v4 ? LucideV4["sliders-horizontal"].replace("<svg ",'<svg class="ic" ') : dessin("M3 7h3M10 7h11M3 17h11M18 17h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0");
  const onglets = [["Accueil", ic.maison], ["Préparer", agenda], ["Classe", ic.eleves], ["Réglages", curseurs]];
  let onglet = 0;

  function element(tag, classe, html) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (html) n.innerHTML = html; // marquage fixe, textes de la classe via textContent
    return n;
  }

  // Ces deux zones sont remplacées par le moteur à chaque synchronisation.
  function liaison(lien) {
    const b = lien.querySelector("#aa-relier");
    if (b) b.innerHTML = ic.ecran + "Relier l’écran de la classe" + ic.suite;
  }

  function preparations(seances) {
    const modes = element("div", "aa-liste tel-modes");
    for (const mode of Object.keys(Preparation.modes)) {
      const b = element("button", "", `<i class="tel-objet ${mode}" aria-hidden="true"></i><span><b></b><small></small></span>${ic.suite}`);
      b.dataset.mode = mode;
      b.onclick = () => Preparation.ouvre({mode});
      modes.append(b);
    }
    const actualise = () => {
      for (const b of modes.children) {
        const mode = b.dataset.mode, seance = Preparation.get(mode);
        b.querySelector("b").textContent = Preparation.modes[mode];
        b.querySelector("small").textContent = seance
          ? `${seance.questions.length} question${seance.questions.length > 1 ? "s" : ""} · ${seance.automatique ? "Automatique" : "Ton choix"}`
          : "Choisir les questions";
      }
    };
    actualise();
    new MutationObserver(actualise).observe(seances.querySelector("#aa-preparation-detail"), {childList:true});
    return modes;
  }

  function accueil(s) {
    const tete = s.querySelector(".aa-tete");
    if (!tete || s.querySelector(".tel-volets")) return;
    const volet = element("div", "tel-volets");
    const nav = element("nav", "tel-nav");
    nav.setAttribute("aria-label", "Télécommande");
    const pages = onglets.map(([titre, icone], i) => {
      const page = element("section", "tel-volet");
      page.id = "tel-volet-" + i;
      page.setAttribute("aria-label", titre);
      if (i) page.innerHTML = `<h2 class="tel-titre">${["", "Préparer une séance", "Ma classe", "Réglages"][i]}</h2>`;
      volet.append(page);
      const b = element("button", "", icone + titre);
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
        pages[n].inert = i !== n;
        if (i === n) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
      });
    }
    volet.onscroll = () => {
      if (!volet.clientWidth || !volet.isConnected) return;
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
    const activites = element("div", "tel-activites");
    activites.append(...corps.querySelectorAll(".aa-act"));
    if (VersionJeu.v4) {
      for(const b of activites.querySelectorAll("[data-act]")){
        const im=b.querySelector("img")
        if(im)im.outerHTML=iconeActivite(b.dataset.act)
      }
    } else activites.querySelector('[data-act="pavillons"] img').src = "v3/illustrations/pavillons.svg";

    const mer = element("div", "tel-mer");
    mer.setAttribute("aria-hidden", "true");
    tete.prepend(mer);
    tete.querySelector(".aa-salut").textContent = "Le Bateau-école";
    const nom = tete.querySelector(".aa-classe");
    nom.classList.toggle("tel-nom-long", nom.textContent.length > 12);
    const sousTitre = tete.querySelector(".aa-sous");
    const [effectif, date] = sousTitre.textContent.split(" · ");
    sousTitre.replaceChildren(effectif, document.createElement("br"), date);
    jeu.append(tete, corps);
    corps.replaceChildren(...corps.querySelectorAll(".aa-bandeau"), lien, activites, coffre);
    lien.setAttribute("role", "status");
    liaison(lien);
    new MutationObserver(() => liaison(lien)).observe(lien, {childList:true});

    prep.append(preparations(seances), seances);
    const appel = eleves.querySelector('[data-v="appel"]');
    eleves.prepend(appel);
    classe.append(eleves);
    const raccourcis = element("div", "tel-rapide",
      `<button>${ic.appel}Faire l’appel</button><button>${agenda}Questions</button>`);
    raccourcis.firstElementChild.onclick = () => appel.click();
    raccourcis.lastElementChild.onclick = () => seances.querySelector("#aa-preparer").click();
    corps.append(raccourcis);

    const connecter = element("button", "", ic.ecran + "<span>Écran de la classe<small>Relier un ordinateur</small></span>" + ic.suite);
    connecter.onclick = () => Accueil.relier();
    reglages.prepend(connecter);
    reglages.append(eleves.querySelector('[data-v="sauve"]'));
    const version = element("button", "", ic.retour + "<span>Revenir à la V1<small>Retrouver l’affichage d’origine</small></span>" + ic.suite);
    version.id = "tel-version-1";
    version.onclick = () => window.VersionJeu.choisir(1);
    const autre = VersionJeu.v4 ? 3 : 4;
    const choix = element("button", "", ic.retour + "<span>Passer à la V"+autre+"</span>" + ic.suite);
    choix.id = "tel-version-"+autre;
    choix.onclick = () => VersionJeu.choisir(autre);
    reglages.append(choix, version);
    options.append(reglages, pied);
    s.append(volet, nav);
    choisir(onglet);
    volet.scrollLeft = onglet * volet.clientWidth;
    // Le fond illustré reste en place si WebGL est indisponible.
    window.Voyage3D?.monte(mer, {vue:"telephone"});
  }

  // Le tableau transmet un libellé texte unique, qui peut comporter un
  // sous-titre. Ne pas toucher à data-go ni aux boutons de commande spéciaux.
  function commandes(zone) {
    for (const b of zone.querySelectorAll("[data-go=matin],[data-go=tempete],[data-go=tresor]")) {
      const libelle = b.textContent;
      const objet = element("i", "tel-objet " + b.dataset.go);
      objet.setAttribute("aria-hidden", "true");
      const texte = element("span");
      const i = libelle.search(/(?:Préparation auto|\d+ questions?\b|3 clés à trouver)/i);
      texte.textContent = i > 0 ? libelle.slice(0,i).trim() : libelle;
      if (i > 0) {
        const detail = element("small");
        // La liaison limite le libellé à 48 caractères. Restaurer les deux
        // formules connues si le dernier mot s'interrompt au milieu.
        let resume = libelle.slice(i);
        if (libelle.length === 48) {
          if (resume.startsWith("Préparation auto")) resume = "Préparation automatique";
          else resume = resume.replace(/(questions prêtes)\s+a\w*$/, "$1 · auto")
            .replace(/(questions prêtes)\s*·.*$/, "$1 · ton choix");
        }
        detail.textContent = resume;
        texte.append(detail);
      }
      b.replaceChildren(objet, texte);
    }
  }

  function lecture(tele) {
    const lien = document.getElementById("t-lien");
    lien.setAttribute("role", "button");
    lien.tabIndex = 0;
    lien.onkeydown = e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lien.click(); }
    };
    commandes(tele);
    new MutationObserver(() => commandes(tele)).observe(tele, {childList:true});
    const revele = document.getElementById("t-rev");
    let ouvert = !revele.disabled;
    new MutationObserver(() => {
      if (ouvert === !revele.disabled) return;
      ouvert = !revele.disabled;
      // Retrouver la question après avoir corrigé la dernière carte.
      if (Accueil.courant() === "scr-tel") window.scrollTo(0, 0);
    }).observe(revele, {attributes:true, attributeFilter:["disabled"]});
  }

  function dialogue(panneau) {
    const titre = panneau.querySelector(".panneau-entete h2");
    if (titre) {
      titre.id ||= "tel-dialogue-titre";
      panneau.setAttribute("role", "dialog");
      panneau.setAttribute("aria-labelledby", titre.id);
    }
    const tabs = panneau.querySelector("#r-tabs");
    if (tabs) {
      const choix = element("select", "tel-rubriques");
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
    const outils = element("div", "tel-prep");
    for (const [label, cible] of [["Séance", ".prep-champs"], ["Filtres", "#prep-filtres"], ["Questions", ".prep-liste"]]) {
      const b = element("button");
      b.textContent = label;
      b.onclick = () => z.querySelector(cible)?.scrollIntoView({block:"start"});
      outils.append(b);
    }
    panneau.querySelector(".panneau-entete").append(outils);
  }

  // Les sections sont créées à la volée. Se limiter aux changements d'écran,
  // sans observer les pixels de la caméra ni le détail de chaque correction.
  const changements = new MutationObserver(actualiser);
  const panneaux = new MutationObserver(liste => {
    for (const m of liste) for (const d of m.addedNodes) if (d.matches?.(".panneau")) dialogue(d);
  });
  function actualiser() {
    // Le tableau a lui aussi une pastille nommée « pv-tel ».
    const id = Accueil.courant();
    const tel = ecrans.includes(id) && !Accueil.estEcran();
    document.body.classList.toggle("v3-tel", tel);
    if (!tel) {
      panneaux.disconnect();
      return;
    }
    panneaux.observe(document.body, {childList:true});
    const s = document.getElementById(id);
    changements.observe(s, {childList:true, attributes:true, attributeFilter:["hidden"]});
    if (id === "aa-app") accueil(s);
    if (id === "scr-tel") {
      const tele = document.getElementById("t-tele");
      if (tele && !tele.dataset.illustre) {
        tele.dataset.illustre = "1";
        lecture(tele);
      }
    }
    if (id === "aa-classe" && onglet) {
      const nom = s.querySelector(".aa-barre .aa-retour")?.lastChild;
      if (nom?.nodeValue === "Accueil") nom.nodeValue = onglets[onglet][0];
    }
  }
  changements.observe(app, {childList:true});
  changements.observe(document.getElementById("scr-tel"), {attributes:true, attributeFilter:["hidden"]});
  actualiser();
})();
