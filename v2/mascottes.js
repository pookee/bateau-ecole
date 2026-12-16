"use strict";

const Mascottes = (() => {
  // Le port de départ et le retour à Marseille ont chacun leur illustration.
  // Les trois invités de Noël restent hors de l'itinéraire des 28 traversées.
  const lieux = [...Atlas.ports,
    {nom:"Islande",animal:"le renard polaire"},
    {nom:"Laponie",animal:"le renne"},
    {nom:"Pôle Nord",animal:"l’ours polaire"}
  ];
  const noms = {9:"Le moaï",14:"Le chat porte-bonheur",28:"Le trophée de l’équipage"};
  function titre(i) {
    const nom=lieux[i].animal.split(",")[0];
    return noms[i] || (nom[0].toUpperCase()+nom.slice(1)).replaceAll("'","’");
  }
  const image = i => `illustrations/mascottes/${String(i).padStart(2,"0")}.webp`;

  // Chaque carte postale réutilise le panorama qui se dessine à l'horizon.
  // Le portrait reste indépendant, entier et net quel que soit le format.
  function panorama(i) {
    const port=i<29 && Ports.vue(lieux[i].nom);
    if(!port) return "";
    const [x,y,w,h]=port.zone;
    return `<span class="silhouette" aria-hidden="true" style="aspect-ratio:${w}/${h}">
      <img alt="" style="width:${125400/w}%;left:${-100*x/w}%;top:${-100*y/h}%" src="${port.image.src}">
    </span>`;
  }
  function souvenir(i) {
    return `<span class="souvenir${i>28?" hiver":""}">${panorama(i)}
      <img class="portrait" src="${image(i)}" alt="${titre(i)}"></span>`;
  }
  function vignette(i) {
    return `<button class="carte-portrait" data-mascotte="${i}" aria-label="Agrandir · ${titre(i)}">
      ${souvenir(i)}${icone("plus")}</button>`;
  }
  function collection() {
    const url=new URL(location.href);
    url.searchParams.delete("demo");
    function rangee(debut,fin) {
      return lieux.slice(debut,fin).map((lieu,j)=>{
        const i=debut+j;
        return `<button data-mascotte="${i}" class="specimen">
          <span class="miniature"><img class="portrait" alt="" src="${image(i)}"></span>
          <span class="legende"><b>${titre(i)}</b><span>${lieu.nom}</span></span></button>`;
      }).join("");
    }
    const retour=url.searchParams.get("depuis")==="jeu" ? "jeu/index.html?role=tbi" : url.href;
    return `<header class="album-haut"><a class="bouton long" href="${retour}">${icone("maison")} Accueil</a>
      <div class="marque"><img src="barre.svg" alt="">Le Bateau-école</div></header>
      <main class="album"><h1>Les mascottes <em>du voyage</em></h1>
        <div class="planche">${rangee(0,29)}</div>
        <h2>Les escales de Noël</h2>
        <div class="planche hiver">${rangee(29,32)}</div>
      </main>`;
  }
  function detail(i,galerie) {
    const lieu=lieux[i];
    const desc=i===0?"Départ":i===28?"Retour au port":i>28?"Escale de Noël":"Escale "+i;
    return `${souvenir(i)}<div class="legende-portrait">
      ${galerie?bouton("portrait","Mascotte précédente","gauche","",(i+lieux.length-1)%lieux.length):""}
      <div aria-live="polite"><small>${desc}</small>
      <p>${lieu.nom}${lieu.pays && lieu.nom!==lieu.pays?" · "+lieu.pays:""}</p></div>
      ${galerie?bouton("portrait","Mascotte suivante","droite","",(i+1)%lieux.length):""}</div>`;
  }
  return {titre,souvenir,vignette,collection,detail};
})();
