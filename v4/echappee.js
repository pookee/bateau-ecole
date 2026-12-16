/* Le pont utilise la même session, les mêmes boutons data-go et les mêmes
   outils de télécommande que les autres présentations. */
(() => {
  const reduit=matchMedia("(prefers-reduced-motion: reduce)")
  window.iconeActivite = mode=>LucideV4[{
    matin:"sunrise",tempete:"cloud-lightning",revanche:"shield-check",
    tresor:"tree-palm",carte:"map",bateau:"sailboat",pavillons:"flag"
  }[mode]||"compass"]
  const choix="bateau-ecole-mer-v4"
  try{
    const options=JSON.parse(localStorage.getItem(choix))
    if(options)Voyage3D.regleMer(options.h,options.v)
  }catch{}
  window.installePontV4 = (menu,equipage)=>{
    const picto=menu.querySelector(".trajet svg")
    if(picto)picto.outerHTML=LucideV4.sailboat.replace("<svg ", '<svg style="left:'+picto.style.left+'" ')
    const port=document.createElement("button")
    port.dataset.outil="port"
    port.innerHTML=LucideV4.anchor+"Voir l’arrivée au port"
    equipage.querySelector(".escales").prepend(port)
    const regles=document.createElement("div")
    regles.className="v4-mer"
    regles.innerHTML=`<label>Hauteur des vagues<input type="range" min="0" max="100" value="${Math.round(Voyage3D.hauteur*100)}"></label>
      <label>Vitesse de la mer<input type="range" min="0" max="100" value="${Math.round(Voyage3D.vitesse*100)}"></label>`
    regles.oninput=()=>{
      const [h,v]=[...regles.querySelectorAll("input")].map(b=>b.valueAsNumber/100)
      Voyage3D.regleMer(h,v)
      try{localStorage.setItem(choix,JSON.stringify({h,v}))}catch{}
    }
    equipage.append(regles)
  }
  window.accostageV4 = (ville,parent)=>{
    const revoir=parent.id==="v3-pont"
    if(!parent.isConnected||document.getElementById("v4-accostage")||(!revoir&&reduit.matches))return
    return new Promise(fin=>{
      const conteneur=document.createElement("section")
      conteneur.id="v4-accostage"
      conteneur.innerHTML=`<div aria-live="polite"><small>Arrivée au port</small><h2></h2></div>
        <button type="button" class="prim" data-go="passer-port">Passer ${LucideV4["skip-forward"]}</button>`
      conteneur.querySelector("h2").textContent=ville
      const numero=ESCALES.findIndex(e=>e.v===ville)
      const secours=numero>=0?"port-"+String(numero).padStart(2,"0"):
        {"Reykjavik":"noel-islande","Kemi, puis Rovaniemi":"noel-laponie","Pôle Nord":"noel-pole-nord"}[ville]||"port"
      conteneur.style.setProperty("--ville",'url("'+new URL(VersionJeu.image(secours),document.baseURI).href+'")')
      if(revoir)parent.append(conteneur)
      else parent.replaceChildren(conteneur)
      const focus=document.activeElement
      let frame,debut,pret,attente
      const ferme=e=>{if(e.key==="Escape")stop()}
      function stop(){
        cancelAnimationFrame(frame)
        document.removeEventListener("keydown",ferme)
        enAttente.delete(stop)
        conteneur.remove()
        if(revoir&&focus?.isConnected)focus.focus({preventScroll:true})
        fin()
      }
      function image(t){
        if(!conteneur.isConnected)return stop()
        attente??=t
        const avance=reduit.matches?1:Math.min(1,(t-(debut??t))/7200)
        if(Voyage3D.arrivee(conteneur,ville,avance)){
          debut??=t
          pret=true
        }
        if((!pret&&t-attente>1800)||(debut!==undefined&&t-debut>(reduit.matches?1700:7350)))return stop()
        frame=requestAnimationFrame(image)
      }
      enAttente.add(stop)
      document.addEventListener("keydown",ferme)
      const bouton=conteneur.querySelector("button")
      bouton.onclick=e=>{e.stopPropagation();stop()}
      bouton.focus({preventScroll:true})
      frame=requestAnimationFrame(image)
    })
  }
  const themes={base:"anchor",noel:"snowflake",hiver:"mountain-snow",halloween:"ghost",
    printemps:"flower-2",carnaval:"drama",oeufs:"egg",ete:"sun",automne:"leaf"}
  const palette=document.createElement("style")
  document.head.append(palette)
  for(const [nom,id] of Object.entries(themes)){
    palette.sheet.insertRule(`:is([data-theme-option="${nom}"],[data-go="flotte-theme-${nom}"]){--v3-insigne:url("${new URL("v4/icones/"+id+".svg",document.baseURI).href}")}`)
  }
  function telephone(zone){
    for(const i of zone.querySelectorAll(".tel-objet:empty")){
      const mode=i.closest("[data-mode],[data-go]")?.dataset
      i.innerHTML=iconeActivite(mode?.mode||mode?.go)
    }
  }
  new MutationObserver(liste=>{
    for(const modif of liste)for(const n of modif.addedNodes){
      if(n.nodeType!==1)continue
      if(n.matches("dialog.kiko-grand")){
        kikoEnVol(n)
      }
      if(n.closest(".v3-tel"))telephone(n)
    }
  }).observe(document.body,{subtree:true,childList:true})
})()

;(() => {
  const polaires=["renard-polaire","renne","ours-polaire"]
  async function observe(id,libelle){
    if(document.getElementById("v4-faune"))return
    const d=document.createElement("dialog")
    d.id="v4-faune"
    d.setAttribute("aria-labelledby","nom-animal")
    d.innerHTML=`<div class="habitat"><img alt=""></div>
      <footer><h2 id="nom-animal"></h2>
      <button data-nature-zoom data-go="faune-zoom" hidden aria-label="Agrandir" aria-pressed="false">${LucideV4["zoom-in"]}</button>
      <button data-nature-pause data-go="faune-pause" hidden></button>
      <button data-nature-ferme data-go="faune-fermer">${LucideV4.x} Fermer</button></footer>`
    d.querySelector("h2").textContent=libelle
    d.querySelector("img").src=VersionJeu.image(id>=28?["carte-noel-islande","carte-noel-laponie","carte-noel-pole-nord"][id-28]:"escale"+String(id).padStart(2,"0"))
    d.querySelector("[data-nature-ferme]").onclick=()=>d.close()
    const stop=()=>d.close()
    d.addEventListener("close",()=>{d.remove();enAttente.delete(stop)},{once:true})
    enAttente.add(stop)
    document.body.append(d)
    d.showModal()
    try{
      await new Promise(resolve=>requestAnimationFrame(resolve))
      if(d.open)window.observeNature(d,id)
    }catch(e){console.warn("Observation de la carte fixe de l’animal",e)}
  }
  function ajoute(img){
    const cible=img.closest(".postale-carte,.vignette.grande,.noel-voyage-animal-decouvert,.noel-voyage-album figure,.noel-voyage-faune")
    if(!cible||cible.querySelector("[data-animal]"))return
    const match=/\/(?:escale(\d\d)|noel-animal-([a-z-]+))\.webp/.exec(img.src)
    if(!match)return
    const id=match[1]?Number(match[1]):28+polaires.indexOf(match[2])
    if(!match[1]&&id<28)return
    const titre=(id>=28?img.alt:ESCALES[id].anN).split(",")[0]
    const b=document.createElement("button")
    b.type="button"
    b.dataset.animal=id
    if(!cible.matches("figure"))b.dataset.go="observer-"+id
    b.className="btn mer"
    b.innerHTML=LucideV4.binoculars+" Observer"
    b.setAttribute("aria-label","Observer "+titre)
    b.onclick=e=>{e.preventDefault();e.stopPropagation();observe(id,titre)}
    const ligne=cible.querySelector(".centre")
    if(ligne)ligne.prepend(b)
    else cible.append(b)
  }
  const cible=".postale-carte .photo,.vignette.grande img,img.noel-voyage-animal"
  new MutationObserver(liste=>{
    for(const modif of liste)for(const n of modif.addedNodes){
      if(n.nodeType!==1)continue
      if(n.matches(cible))ajoute(n)
      n.querySelectorAll(cible).forEach(ajoute)
    }
  }).observe(document.body,{subtree:true,childList:true})
  document.querySelectorAll(cible).forEach(ajoute)
})()
