/* Le pont réorganise les commandes créées par accueil(). On garde leurs
   gestionnaires, les choix pédagogiques et les boutons de reprise du moteur. */
(() => {
  const page = document.getElementById("layer")
  const outils = {
    carte:'<path d="m3 5 6-2 6 3 6-3v16l-6 2-6-3-6 3ZM9 3v15M15 6v15"/>',
    carnet:'<path d="M12 7c-2-3-6-3-10-3v15c4 0 8 0 10 3 2-3 6-3 10-3V4c-4 0-8 0-10 3Zm0 0v15"/>',
    tel:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    reglages:'<path d="m10 3 1-1h2l1 1 .6 2 2 .9 2.2-.5 1.8 2.7-1.6 2.2v3.4l1.6 2.2-1.8 2.7-2.2-.5-2 .9-.6 2-1 1h-2l-1-1-.6-2-2-.9-2.2.5-1.8-2.7L5 13.7v-3.4L3.4 8.1l1.8-2.7 2.2.5 2-.9Z"/><circle cx="12" cy="12" r="3.3"/>',
    suivant:'<path d="m8 5 7 7-7 7"/>',
    cap:'<path d="M4 22V4m0 1c6-7 10 5 16-1v11C14 21 10 9 4 15" fill="currentColor"/>',
    fleche:'<path d="M3 12h17M13 5l7 7-7 7"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    fermer:'<path d="m6 6 12 12M6 18 18 6"/>'
  }
  const moderne = VersionJeu.v4
  const outilsV4 = {carte:"map",carnet:"book-open",tel:"smartphone",reglages:"settings",suivant:"chevron-right",cap:"flag",fleche:"arrow-right",menu:"menu",fermer:"x"}
  const ic = nom => moderne ? LucideV4[outilsV4[nom]] : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+outils[nom]+'</svg>'
  const coeur = plein => moderne ? LucideV4.heart.replace('fill="none"',plein?'fill="#e77e6a"':'fill="none"') : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="'+(plein?'#ff5444':'#14375d')+'" stroke="#fffcf2" stroke-width="1.5" d="M12 22C9 19 1 13 1 7a6 6 0 0 1 11-2 6 6 0 0 1 11 2c0 6-8 12-11 15Z"/></svg>'

  function trajet() {
    const noel = NoelVoyage.actif(), pos = noel ? NoelVoyage.position() : position(S.milles)
    const port = noel ? pos.auPort : escaleAuPort()
    const {dep,dest,prog} = Mer.st
    const numero = port && !noel ? port : Math.min(pos.i+1, ETAPES.length)
    const total = Math.round(noel ? pos.destination.millesDepuisPrecedente || 1 : ETAPES[numero-1])
    const fait = Math.round(prog*total)
    const points = S.kraken?.coque ?? 3
    const titre = pos.fin && !noel ? "De retour à" : port || pos.fin ? "Bienvenue à" : "Cap sur"
    const etape = noel ? "Voyage de Noël" : "Escale "+numero+"/"+ETAPES.length
    const depart = pos.fin && !noel ? "Tour du monde terminé" : esc(dep)+" "+ic("fleche")+" "+etape
    return `<div class="destination">
      <div class="etape">${ic("cap")}${depart}</div>
      <h1>${titre} <strong>${esc(dest)}&nbsp;!</strong></h1>
      <div class="distance">
        <div class="ligne">
          <span><b>${fait}</b> / ${total} milles</span>
          ${S.reglages.kraken ? `<span class="vies" aria-label="Coque, ${points} sur 3" role="img">${[1,2,3].map(n=>coeur(n<=points)).join("")}</span>` : ""}
        </div>
        <div class="trajet" role="progressbar" aria-valuenow="${fait}" aria-valuemin="0" aria-valuemax="${total}" aria-label="Milles parcourus">
          <span style="width:${prog*100}%"></span>
          <svg aria-hidden="true" viewBox="0 0 40 40" style="left:${Math.min(98,Math.max(2,prog*100))}%"><path fill="#fff5c3" d="M1 24h38l-8 9H10zM18 3L4 22h14zm4 4v15h11zm-4-5h3v22h-3z"/><path fill="#ffca41" d="M21 2l8 3-8 3z"/></svg>
        </div>
      </div>
    </div>`
  }

  function activites(liste) {
    liste.className = "activites"
    liste.setAttribute("aria-label", "Choisir une activité")
    for (const b of liste.children) {
      const mode = b.dataset.go
      const titre = b.querySelector("span")?.textContent || b.textContent
      const s = Preparation.modes[mode] && Preparation.get(mode)
      const n = s?.questions?.length
      let info = n ? n+" question"+(n===1?"":"s") : "Préparation automatique"
      if (mode==="tempete" && n) info += " chrono"
      if (mode==="tresor") info = "3 clés à trouver"
      if (mode==="carte") info = "Le tour du monde"
      if (mode==="revanche") info = "Face au Kraken"
      const court = mode==="matin" ? "Rituel du matin" :
        mode==="tempete" && !NoelVoyage.actif() ? "Tempête du vendredi" :
        mode==="tresor" && !NoelVoyage.actif() ? "L’île au trésor" : titre
      const dessin = mode==="tresor" ? "tresor" : ["tempete","revanche"].includes(mode) ? "orage" : ""
      b.className = b.classList.contains("prim") ? "prim" : ""
      b.title = b.textContent.trim()
      b.innerHTML = `<span class="objet ${dessin}" aria-hidden="true">${moderne?iconeActivite(mode):""}</span>
        <span><span class="jeu">${esc(court)}</span> <span class="detail">${esc(info)}</span></span>${ic("suivant")}`
    }
    return liste
  }
  const bouton = (nom,label,texte=true) => `<button data-outil="${nom}" aria-label="${label}" title="${label}">${ic(nom)}${texte?"<span>"+label+"</span>":""}</button>`
  function pont() {
    const menu = page.querySelector(".menu-voyage")
    if (!menu || menu.id === "v3-pont") return
    const liste = activites(menu.querySelector(".home-cta"))
    const extras = [...menu.querySelectorAll('[data-go="reprendre"],[data-go="escale-semaine"],[data-go="carte-postale"],[data-go="bapteme"]')]
    const bateau = page.querySelector(".vue-bateau")
    const kiko = menu.querySelector(".vue-kiko")
    const calendrier = menu.querySelector('[data-go="noel"]')
    const coffre = menu.querySelector(".coffre-compact")
    const astuce = menu.querySelector(".note")
    menu.id = "v3-pont"
    menu.innerHTML = `<div class="voile" aria-hidden="true"></div>
      <header class="barre">
        <button class="marque" aria-expanded="false" aria-controls="v3-equipage" title="Menu de l’équipage">
          ${moderne?LucideV4["ship-wheel"]:'<img src="v3/barre.svg" alt="">'}Le Bateau-école ${ic("menu")}
        </button>
        <nav aria-label="Outils du voyage">
          ${bouton("carte","Carte")}${bouton("carnet","Carnet")}${bouton("tel","Relier le téléphone",false)}${bouton("reglages","Réglages",false)}
        </nav>
      </header>
      ${trajet()}
      <div class="suite"></div>
      <div class="fond-menu" hidden></div>
      <aside id="v3-equipage" data-commandes hidden aria-label="Équipage">
        <header><span>${esc(S.nomChoisi?S.nom:"L’équipage")}</span><button aria-label="Fermer">${ic("fermer")}</button></header>
        <p>${esc(document.getElementById("b-grade").innerText || document.getElementById("b-grade").textContent)}</p>
        <div class="jumelles"></div>
        <div class="escales">
          <button data-outil="activites">Toutes les activités</button>
          <button data-outil="pavillons">Pavillons</button>
          <button data-outil="journal">Journal de bord</button>
          <button data-outil="demo">Mode démo</button>
          <button data-outil="theme">Thématique</button>
          <button data-outil="animation"></button>
          <button data-outil="version">Passer à la V${moderne?3:4}</button>
          <button data-outil="v1">Revenir à la V1</button>
        </div>
      </aside>`
    const q = selecteur=>menu.querySelector(selecteur)
    const equipage = q("aside"), marque = q(".marque"), fond = q(".fond-menu")
    equipage.before(liste)
    if (coffre) q(".escales").before(coffre)
    if (astuce) equipage.append(astuce)
    if (calendrier) {
      calendrier.className=""
      if (NoelVoyage.actif()) q(".suite").append(calendrier)
      else q(".escales").prepend(calendrier)
    }
    for (const b of extras) {
      b.className = ""
      if (b.dataset.go==="bapteme") b.textContent="Baptiser le bateau"
      q(".suite").prepend(b)
    }
    if (kiko) {
      kiko.className=""
      kiko.innerHTML=moderne?LucideV4.bird+"Voir Kiko":`<img data-theme-image="perroquet-salut" src="${Themes.image("perroquet-salut")}" alt="">Voir Kiko`
      q(".jumelles").append(kiko)
    }
    if (bateau) {
      bateau.className=""
      bateau.innerHTML=(moderne?LucideV4.telescope:iconeLucide("telescope"))+"Voir le bateau"
      q(".jumelles").prepend(bateau)
    }
    const pause=q('[data-outil="animation"]')
    const etatPause=()=>{ pause.textContent=window.Voyage3D?.anime ? "Figer la mer" : "Animer la mer" }
    etatPause()
    if (moderne) installePontV4(menu, equipage)
    function ouvre(on) {
      equipage.hidden = fond.hidden = !on
      marque.setAttribute("aria-expanded",String(on))
      if (on) {
        pause.hidden = !window.Voyage3D?.disponible
        equipage.querySelector("button").focus()
      } else marque.focus({preventScroll:true})
    }
    marque.onclick = ()=>ouvre(true)
    fond.onclick = q("aside header button").onclick = ()=>ouvre(false)
    equipage.onkeydown = e=>{
      if (e.key==="Escape") {e.preventDefault();ouvre(false)}
      if (e.key==="Tab") {
        const boutons=[...equipage.querySelectorAll("button:not([hidden]),input")]
        if(e.shiftKey && e.target===boutons[0]) { e.preventDefault();boutons.at(-1).focus() }
        else if(!e.shiftKey && e.target===boutons.at(-1)) { e.preventDefault();boutons[0].focus() }
      }
    }
    equipage.addEventListener("click", e=>{
      if(e.target.closest("button")) ouvre(false)
    },true)
    const actions = {
      activites:()=>Accueil.ecran(),
      pavillons:()=>Accueil.ouvreActivite("pavillons"),
      theme:()=>Themes.ouvre(),
      animation:()=>{ window.Voyage3D?.pause();etatPause() },
      version:()=>VersionJeu.choisir(moderne?3:4),
      port:()=>accostageV4(Mer.st.dest,menu),
      v1:()=>VersionJeu.choisir(1)
    }
    for (const b of menu.querySelectorAll("[data-outil]")) {
      const nom = b.dataset.outil
      b.onclick = actions[nom] || (()=>document.getElementById("b-"+nom).click())
    }
    window.Voyage3D?.tourne(menu)
    connexion()
    adapte()
  }
  function connexion() {
    const bouton=page.querySelector('[data-outil="tel"]')
    if(!bouton) return
    const relie=document.getElementById("b-tel").classList.contains("on")
    bouton.title=relie?"Téléphone relié":"Relier le téléphone"
    bouton.setAttribute("aria-label",bouton.title)
    bouton.classList.toggle("relie", relie)
  }
  // Les noms des villes vont de courtes escales à des noms composés.
  function adapte() {
    const titre=page.querySelector("#v3-pont h1")
    if(!titre) return
    const grand=page.clientWidth>660
    const texte=grand?titre.firstElementChild:titre
    for(const n of [titre,titre.firstElementChild])n.style.removeProperty("font-size")
    const largeur=titre.parentNode.clientWidth*(grand?1:.94)
    if(texte.scrollWidth>largeur) texte.style.fontSize=parseFloat(getComputedStyle(texte).fontSize)*largeur/texte.scrollWidth+"px"
  }
  new MutationObserver(pont).observe(page,{childList:true})
  new MutationObserver(connexion).observe(document.getElementById("b-tel"),{attributes:true,attributeFilter:["class"]})
  window.addEventListener("resize",adapte)
  document.fonts.ready.then(adapte)
  pont()
})()
