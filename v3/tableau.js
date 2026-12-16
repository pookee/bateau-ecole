/* Le moteur partagé continue de construire les écrans et de traiter les choix.
   Le tableau ajoute uniquement les repères visuels et l'accès au clavier. */
(() => {
  if (!window.VersionJeu?.active) return;
  const depart = new MutationObserver(installe);
  depart.observe(document.body, { childList: true, subtree: true, attributeFilter: ["hidden"] });
  installe();

  function installe() {
    if (!window.Accueil?.courant()) return;
    depart.disconnect();
    if (!Accueil.estEcran()) return;
    document.body.classList.add("v3-projection");

    const telephone = document.getElementById("b-tel");
    if (telephone) clavier(telephone);
    const calque = document.getElementById("layer");
    function indiqueAvance() {
      const numero = calque.querySelector(".q-enonce .q-num");
      const tour = numero?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (tour && +tour[2]) numero.style.setProperty("--avance-quiz", (100 * tour[1] / tour[2]) + "%");
    }
    new MutationObserver(indiqueAvance).observe(calque, { childList: true });
    indiqueAvance();

    function habille(element) {
      if (element.matches(".panneau")) panneau(element);
      const pavillons = element.querySelector("#pv-ecran .pastille");
      if (pavillons) clavier(pavillons);
    }
    for (const element of document.body.children) habille(element);
    const ajouts = new MutationObserver(changements => {
      for (const changement of changements) for (const element of changement.addedNodes) {
        if (element.nodeType === 1) habille(element);
      }
    });
    ajouts.observe(document.body, { childList: true });
    ajouts.observe(document.getElementById("app"), { childList: true });
  }

  function clavier(element) {
    if (element.matches("button,[role=button]")) return;
    element.setAttribute("role", "button");
    element.tabIndex = 0;
    element.addEventListener("keydown", event => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) element.click();
    });
  }

  function panneau(element) {
    const titre = element.querySelector(".panneau-entete h2");
    if (titre) {
      element.setAttribute("role", "dialog");
      element.setAttribute("aria-label", titre.textContent.trim());
    }
    const onglets = element.querySelector("#r-tabs");
    if (!onglets) return;
    const pictos = {
      eleves: "M3 20v-1a6 6 0 0 1 12 0v1 M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M16 4a3 3 0 0 1 0 6 M17 14q4 1 4 6",
      questions: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M9 9a3 3 0 1 1 5 2l-2 2v1 M12 17v.2",
      preparation: "M7 3v4M17 3v4M3 10h18M4 5h16q1 0 1 1v14H3V6q0-1 1-1 M8 15l3 2 4-4",
      rituel: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M16 8l-2 6-6 2 2-6Z",
      bilan: "M3 3v18h18M8 16v-5M13 16V5M18 16V9",
      sons: "M8 17V5l12-2v12 M8 17a3 3 0 1 0 0 .1 M20 15a3 3 0 1 0 0 .1 M8 9l12-2",
      theme: "M12 2A10 10 0 0 0 12 22c4 0 0-6 4-6h2c6-1 3-14-6-14 M7 12v.6M9 7v.6M14 7v.6M17 11v.6",
      noel: "M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.3 7l17.4 10M4 11l4-1-1-4M20 13l-4 1 1 4M3.3 17 20.7 7M7 18l1-4-4-1M17 6l-1 4 4 1",
      sauve: "M12 3v12M7 10l5 5 5-5 M3 15v5h18v-5",
      tel: "M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1 M11 18h2"
    };
    for (const bouton of onglets.querySelectorAll("[data-tab]")) {
      const dessin = pictos[bouton.dataset.tab];
      if (VersionJeu.v4) {
        const noms={eleves:"users-round",questions:"circle-question-mark",preparation:"calendar-check",rituel:"compass",bilan:"chart-no-axes-combined",sons:"volume-2",theme:"palette",noel:"snowflake",sauve:"download",tel:"smartphone"};
        bouton.insertAdjacentHTML("afterbegin", LucideV4[noms[bouton.dataset.tab]||"settings"]);
      } else if (dessin) bouton.insertAdjacentHTML("afterbegin", `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${dessin}"/></svg>`);
    }
    function selection() {
      for (const bouton of onglets.querySelectorAll("[data-tab]")) {
        bouton.setAttribute("aria-pressed", String(bouton.classList.contains("act")));
      }
    }
    selection();
    onglets.addEventListener("click", event => {
      if (!event.target.closest("[data-tab]")) return;
      selection();
      element.scrollTop = 0;
    });
  }
})();
