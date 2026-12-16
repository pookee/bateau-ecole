// Galerie autonome. Les noms et les silhouettes suivent Navires et Coffre.
// Elle n'ouvre ni la sauvegarde, ni une liaison avec le jeu de la classe.
(() => {
  "use strict";
  const $ = sel => document.querySelector(sel);
  const dossier = "./jeu/img/";
  const themes = {
    tous: "Tous les thèmes", base: "Classique", automne: "Automne", halloween: "Halloween",
    noel: "Noël", hiver: "Hiver", carnaval: "Carnaval", printemps: "Printemps",
    oeufs: "Chasse aux œufs", ete: "Été"
  };
  const navires = [
    ["moussaillons", "Le Petit Cap", "Moussaillons", "Voilier de nos premiers voyages"],
    ["matelots", "L’Étoile du large", "Matelots", "Brigantin aux voiles généreuses"],
    ["navigateurs", "Le Céleste", "Navigateurs", "Trois-mâts des constellations"],
    ["explorateurs", "L’Alizé", "Explorateurs", "Jonque des horizons lointains"],
    ["capitaines", "Le Souverain", "Capitaines", "Grand galion de l’équipage"],
    ["legendes", "L’Aurore", "Légendes des mers", "Nef légendaire aux ailes de lumière"]
  ];
  function flotte(theme) {
    const premier = { base: "bateau.webp", noel: "theme-noel-bateau-equipage.png",
      halloween: "halloween-bateau.png" }[theme] || "theme-" + theme + "-bateau.webp";
    return navires.map(([id, nom, grade, detail], i) => ({
      id, nom, grade, detail, theme, fichier: i ? `navire-${id}-${theme}.webp` : premier
    }));
  }

  const accessoires = [];
  function ajoute(id, nom, grade, theme, detail) {
    accessoires.push({ id, nom, grade, theme, detail, fichier: "recompense-" + id + ".png" });
  }
  ajoute("pavillon", "Le pavillon doré", "Pavillon", "base", "Tout en haut du mât, il indique le sens du vent.");
  for (const [id, nom, theme] of [
    ["dauphin", "Le dauphin", "base"], ["proue-hippocampe", "L’hippocampe", "base"],
    ["proue-dragon", "Le dragon", "halloween"], ["proue-phoque", "Le phoque", "hiver"]
  ]) ajoute(id, nom, "Figure de proue", theme, "À l’avant du navire, juste au-dessus des vagues.");
  for (const [id, nom, theme] of [
    ["constellation", "La constellation", "base"], ["voile-automne", "La feuille cuivrée", "automne"],
    ["voile-noel", "Le sapin", "noel"], ["voile-ete", "Le soleil", "ete"]
  ]) ajoute(id, nom, "Voile", theme, "Un motif à hisser sur la grande voile.");
  ajoute("lanternes", "Les lanternes", "Guirlande", "base", "Elles éclairent le pont à la tombée de la nuit.");
  const saisons = [
    ["automne", "Les feuilles", "La broche feuille"], ["halloween", "Les citrouilles", "La broche citrouille"],
    ["noel", "Les boules de Noël", "Le grelot de Noël"], ["hiver", "Les flocons", "La broche flocon"],
    ["carnaval", "Les fanions", "La broche de plumes"], ["printemps", "Les fleurs", "La broche fleur"],
    ["oeufs", "Les œufs colorés", "La broche œuf pastel"], ["ete", "Les coquillages", "Le médaillon soleil"]
  ];
  for (const [theme, nom] of saisons)
    ajoute("bateau-" + theme, nom, "Guirlande", theme, "Une guirlande à suspendre sur le bateau.");
  for (const [theme, , nom] of saisons)
    ajoute("kiko-" + theme, nom, "Accessoire de Kiko", theme, "À accrocher à la sangle de Kiko.");

  const url = new URL(location.href);
  let vue = url.searchParams.get("vue") === "accessoires" ? "accessoires" : "navires";
  const selection = {
    navires: { theme: "base", id: "legendes" },
    accessoires: { theme: "tous", id: "pavillon" }
  };
  const initial = url.searchParams.get("theme");
  if (Object.hasOwn(themes, initial) && (initial !== "tous" || vue === "accessoires"))
    selection[vue].theme = initial;
  if (url.searchParams.has("objet")) selection[vue].id = url.searchParams.get("objet");

  const ruban = $("#ruban"), zoom = $("dialog"), select = $("#theme");
  const insigne = t => dossier + ({ tous: "coffre-ouvert.png", base: "boussole.png" }[t] || `recompense-kiko-${t}.png`);
  let liste, numero;

  // L'écume suit la coque à l'intérieur du cadre, y compris en portrait.
  const image = $("#image"), ecume = $("#ecume");
  function sillage() {
    if (!image.naturalHeight) return;
    const ratio = image.naturalWidth / image.naturalHeight;
    const largeur = Math.min(image.clientWidth, image.clientHeight * ratio);
    ecume.style.width = largeur * 1.3 + "px";
    ecume.style.bottom = (image.clientHeight - largeur / ratio) / 2 - largeur * .039 + "px";
  }
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  const dessin = ecume.getContext("2d");
  let frame;
  function anime(t) {
    cancelAnimationFrame(frame);
    if (!ecume.clientWidth || document.hidden) return;
    dessin.clearRect(0,0,1040,164);
    Sillage.dessine(dessin,{x:520,w:800,alpha:1},116,calme.matches ? 0 : t/1000,.34,-.32);
    if(!calme.matches)frame=requestAnimationFrame(anime);
  }
  const reprend = () => anime(performance.now());
  calme.addEventListener("change",reprend);
  document.addEventListener("visibilitychange",reprend);
  Sillage.ecume.addEventListener("load",reprend);
  new ResizeObserver(reprend).observe(ecume);
  image.onload = sillage;
  new ResizeObserver(sillage).observe(image);

  function centrer() {
    const actif = ruban.children[numero];
    if (actif) ruban.scrollLeft = actif.offsetLeft - (ruban.clientWidth - actif.offsetWidth) / 2;
  }
  function montrer(i) {
    numero = (i + liste.length) % liste.length;
    const piece = liste[numero];
    selection[vue].id = piece.id;
    const titre = vue === "navires" ? piece.grade : piece.grade + " · " + themes[piece.theme];
    $("#grade").textContent = titre;
    $("#nom").textContent = piece.nom;
    $("#detail").textContent = piece.detail;
    $("#apercu").setAttribute("aria-label", "Agrandir · " + piece.nom);
    image.src = dossier + piece.fichier;
    document.body.dataset.saison = piece.theme;
    $("#contexte").textContent = themes[piece.theme] + " · " + (numero + 1) + " / " + liste.length;
    $("#titre-zoom").textContent = piece.nom;
    $(".plein img").src = dossier + piece.fichier;
    Array.from(ruban.children).forEach((b, n) => b.setAttribute("aria-pressed", n === numero));
    centrer();
    // L'adresse de la fiche peut se partager, sans identifiant de classe.
    url.searchParams.set("vue", vue);
    url.searchParams.set("theme", selection[vue].theme);
    url.searchParams.set("objet", piece.id);
    try { history.replaceState(null, "", url); } catch { /* certains lecteurs de fichiers locaux */ }
  }

  function filtrer(theme) {
    const choix = selection[vue];
    choix.theme = theme;
    select.value = theme;
    $("#insigne").src = insigne(theme);
    for (const b of $("#pastilles").children) b.setAttribute("aria-pressed", b.dataset.theme === theme);
    liste = vue === "navires" ? flotte(theme) : accessoires.filter(a => theme === "tous" || a.theme === theme);
    ruban.replaceChildren(...liste.map((piece, i) => {
      const b = document.createElement("button");
      b.innerHTML = `<img src="${dossier + piece.fichier}" draggable="false" alt="">
        <span>${piece.nom}</span>`;
      b.onclick = () => montrer(i);
      return b;
    }));
    ruban.style.setProperty("--total", liste.length);
    montrer(Math.max(0, liste.findIndex(a => a.id === choix.id)));
  }

  function ouvrir(cible) {
    vue = cible;
    document.body.dataset.vue = vue;
    document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-pressed", b.dataset.vue === vue));
    select.replaceChildren();
    $("#pastilles").replaceChildren();
    for (const [id, nom] of Object.entries(themes)) {
      if (vue === "navires" && id === "tous") continue;
      select.add(new Option(nom, id));
      const b = document.createElement("button");
      b.setAttribute("aria-label", nom);
      b.dataset.theme = id;
      b.title = nom;
      b.innerHTML = `<img alt="" src="${insigne(id)}">`;
      b.onclick = () => filtrer(id);
      $("#pastilles").append(b);
    }
    filtrer(selection[vue].theme);
  }

  select.onchange = () => filtrer(select.value);
  document.querySelectorAll("nav button").forEach(b => b.onclick = () => ouvrir(b.dataset.vue));
  document.querySelectorAll("[data-pas]").forEach(b => b.onclick = () => montrer(numero + Number(b.dataset.pas)));
  $("#apercu").onclick = () => zoom.showModal();
  $(".fermer").onclick = () => zoom.close();
  zoom.onclick = e => { if (e.target === zoom) zoom.close(); };
  document.addEventListener("keydown", e => {
    if (e.target === select || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    montrer(numero + (e.key === "ArrowRight" ? 1 : -1));
    if (ruban.contains(e.target)) ruban.children[numero].focus({ preventScroll: true });
  });
  for (const vueImage of [$("#apercu"), $(".plein")]) {
    let debut;
    vueImage.addEventListener("touchstart", e => { debut = e.touches.length === 1 ? e.touches[0] : null; });
    vueImage.addEventListener("touchend", e => {
      if (!debut || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - debut.clientX;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - debut.clientY)) {
        e.preventDefault();
        montrer(numero + (dx > 0 ? -1 : 1));
      }
    });
  }
  new ResizeObserver(centrer).observe(ruban);
  ouvrir(vue);
})();
