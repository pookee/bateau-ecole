/* La carte garde la projection, les routes et la position calculées par NoelVoyageUI. */
(() => {
  if (!window.VersionJeu?.v4) return;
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
      <image x="-8.5" y="-9" width="17" height="18" href="${Navires.apercu(Navires.niveau(),"noel")}"/>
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
