"use strict";

const modes = {
  rituel: { titre: "Rituel du matin", detail: "5 questions" },
  tempete: { titre: "Tempête du vendredi", detail: "6 questions chrono" },
  ile: { titre: "L’île au trésor", detail: "3 clés à trouver" }
};
const lieux = ["La grotte", "La plage", "Le phare"];
const illu = (mode) => `<span aria-hidden="true" class="objet ${mode}"></span>`;
const bouton = (act, label, dessin, texte = "", valeur = "") =>
  `<button class="bouton ${texte ? "long" : ""}" data-act="${act}" data-val="${valeur}" title="${label}" aria-label="${label}">${icone(dessin)}${texte ? `<span>${texte}</span>` : ""}</button>`;
const suite = (label, action = "suite", valeur = "") =>
  `<button class="primaire" data-act="${action}" data-val="${valeur}">${label} ${icone("droite")}</button>`;
const coeurs = n => `<span class="coeurs" role="img" aria-label="Coque, ${n} points sur 3">${[1,2,3].map(i=>`<span class="${i>n?"vide":""}">${icone("coeur")}</span>`).join("")}</span>`;
const cles = n => `<span class="cles" role="img" aria-label="${n} clés sur 3">${[1,2,3].map(i=>`<span class="${i>n?"vide":""}">${icone("cle")}</span>`).join("")}</span>`;
const compteurs = (s, options) => `<div class="compteurs"><span>${icone("bateau")} ${s.milles} milles</span>${s.mode==="ile"?cles(options.trouvees):coeurs(s.coque)}</div>`;

function entete(s, options, vue) {
  const accueil = s.phase === "accueil";
  const annexe = ["carte","carnet"].includes(vue);
  const onglet = (nom, dessin, titre, long) =>
    `<button class="onglet" data-act="${nom}" aria-label="${long}" title="${long}" ${vue===nom?'aria-current="page"':""}>
      ${icone(dessin)}<span>${titre}</span></button>`;
  return `<header>
    ${annexe ? bouton("retour",accueil?"Retour à l’accueil":"Reprendre la séance","gauche",accueil?"Retour":"Reprendre") :
      accueil ? `<button class="marque" data-act="aide" title="Démo · Comment jouer ?"><img src="barre.svg" alt="">Le Bateau-école</button>` :
      `${bouton("retour","Retour à l’accueil","maison")}<div class="activite">${illu(s.mode)}${modes[s.mode].titre}</div>`}
    <nav aria-label="Navigation">
      ${accueil || annexe ? "" : compteurs(s,options)}
      <div class="onglets">
        <button class="onglet jeu" ${annexe?'data-act="jeu"':'aria-current="page" disabled'}>${icone("bateau")}<span>${!accueil && annexe?"Reprendre":"Jeu"}</span></button>
        ${onglet("carte","carte","Carte","Carte du voyage")}
        ${onglet("carnet","carnet","Carnet","Carnet de bord")}
        ${onglet("reglages","reglages","Réglages","Réglages")}
      </div>
      ${options.tel ? '<span class="relie" title="Télécommande reliée">'+icone("tel")+'<span>Relié</span></span>' :
        bouton("lier",options.connecte?"Téléphone relié":"Relier un téléphone","tel",options.connecte?"Relié":"Relier")}
      ${accueil || annexe?"":bouton("son", options.son?"Couper le son":"Activer le son",options.son?"son":"muet")}
    </nav>
  </header>`;
}

function accueil(s) {
  const arrive = s.milles===s.distance;
  return `<main class="accueil">
    <section class="cap">
      <div class="etiquette">${icone("drapeau")} ${s.depart} ${icone("droite")} Escale ${s.etape+1}/28</div>
      <h1 tabindex="-1" class="${s.destination.length>9?"longue":""}">${arrive?"Escale":"Cap sur"}<br><strong>${s.destination} !</strong></h1>
      <button class="trajet" data-act="carte" title="${s.depart} → ${s.destination} · Afficher la carte">
        <span class="distance"><b>${s.milles} <small>/ ${s.distance} milles</small></b>${coeurs(s.coque)}</span>
        <span class="piste" style="--part:${s.milles/s.distance*100}%"><i style="width:var(--part)"></i>${icone("bateau")}</span>
      </button>
      ${arrive?suite("Découvrir l’escale"):""}
    </section>
    <div class="modes" role="group" aria-label="Choisir une activité">
      ${Object.entries(modes).map(([m,info])=>`<button data-act="partir" data-val="${m}" class="mode ${m}">
        ${illu(m)}<span class="intitule"><b>${info.titre}</b><small>${info.detail}</small></span>${icone("suite")}</button>`).join("")}
    </div>
  </main>`;
}

function apercuKraken(s) {
  const options = {apercu:true};
  return `<header class="apercu">
    <a class="bouton long">${icone("maison")} Accueil</a>
    <div class="activite">${illu(s.mode)}${modes[s.mode].titre}</div>
    ${compteurs(s,options)}
  </header>${question(s,options)}`;
}

function question(s, options) {
  const q = s.questions[s.index], corrige = s.phase==="correction", r = corrige && s.reponses.at(-1);
  const ile = s.mode==="ile", trouve = ile && s.index%2===1;
  const derniere = s.index===s.questions.length-1 || s.coque===0;
  let info = "";
  if (corrige) {
    const verdict = !r.succes ? ile ? "On apprend !" : s.coque?"Le Kraken frappe !":"Naufrage !" : "Bravo, équipage !";
    const effet = r.gain ? `+${r.gain} milles` : !r.succes && !ile ? "−1 point de coque" : "";
    info = `<section class="explication ${!r.succes?"erreur":""}">
      ${r.succes||ile?'<img alt="" src="illustrations/kiko.webp">':""}
      <div><h2>${verdict} <span>${r.choix===null? r.pourcentage+" % · ":""}${effet}</span></h2>
      <p>${q.explication}</p></div></section>`;
  }
  return `${corrige?scene(s):""}<main class="quiz ${corrige?"corrige":""}">
    <div class="niveau">
      <span>${ile?"Manche "+(1+Math.floor(s.index/2))+" · ":""}Question ${s.index+1} sur ${s.questions.length}</span>
      <div class="pas" aria-hidden="true">${s.questions.map((_,i)=>`<i class="${s.reponses[i]?s.reponses[i].succes?"bon":"faux":i===s.index?"ici":""}"></i>`).join("")}</div>
      ${!corrige && s.mode==="tempete" && options.duree ? `<button id="chrono" data-act="chrono" aria-label="${options.pause?"Reprendre":"Suspendre"} le chronomètre">${icone(options.pause?"actif":"pause")} <span></span></button>` : `<span>${q.matiere}</span>`}
    </div>
    <section class="consigne">
      <h1 tabindex="-1">${q.texte.split("\n").map((ligne,i)=>i?`<br><em>${ligne}</em>`:ligne).join("")}</h1>
    </section>
    <div class="choix n${q.choix.length}">
      ${q.choix.map((c,i)=>{
        const lettre = "ABCD"[i];
        const resultat = corrige ? (lettre===q.bonne?"correct":lettre===r.choix?"incorrect":"autre") : "";
        return `<button data-act="repondre" data-val="${lettre}" class="reponse ${resultat}" ${corrige?"disabled":""}>
          <span>${lettre}</span>${c}${resultat==="correct"?icone("oui")+'<span class="cache">Bonne réponse</span>':resultat==="incorrect"?icone("fermer")+'<span class="cache">Réponse incorrecte</span>':""}</button>`;
      }).join("")}
    </div>
    <div class="commandes">${options.apercu ? info + '<button class="primaire" disabled>Chargement…</button>' :
      corrige ? info + suite(trouve?"Explorer l’île":derniere?"Voir le bilan":"Question suivante") :
     `<button class="secondaire" data-act="estimer">${icone("classe")} Estimer la réussite de la classe</button>`}</div>
    ${corrige?"":route(s)}
  </main>`;
}

function ile(v) {
  const n = v.lieux.length, acquis = v.vue === "cle";
  return `<main class="exploration"><div class="niveau">${cles(n)}<h1 tabindex="-1">${acquis ? `${lieux[v.lieux.at(-1)]} · Clé ${n} trouvée !` : "Où allons-nous chercher la clé ?"}</h1></div>
    <div class="paysage">
      ${lieux.map((lieu,i)=>`<button data-act="fouiller" data-val="${i}" ${acquis || v.lieux.includes(i)?"disabled":""}>
        <b>${v.lieux.includes(i)?icone("cle"):"ABC"[i]}</b><span>${lieu}</span></button>`).join("")}
    </div>
    ${acquis?suite(n===3?"Ouvrir le coffre":"Manche suivante"):""}
  </main>`;
}

function podium(s) {
  const equipes = Equipages.classement(s);
  if (!equipes.length) return "";
  return `<section class="podium" aria-label="Classement des équipages">
    <h2>Classement des équipages <small>Simulation</small></h2>
    ${equipes.map(e=>`<div class="${e.id}"><img src="jeu/img/${e.id}.png" alt="">
      <strong>${e.rang===1?"1ers":"2es"} · ${e.nom}</strong>
      <span>${e.reussis}/${e.joueurs} marins</span>
      <b>${e.points.toLocaleString("fr-FR")} pts</b></div>`).join("")}
    <p>Chaque marin qui réussit au moins une question compte. Les points départagent les équipes à égalité.</p>
  </section>`;
}

function bilan(s) {
  const h = s.historique.at(-1);
  const echec = h.naufrage, arrive = h.escale, tresor = s.mode==="ile";
  const titre = echec?"Naufrage !":tresor?"Le trésor est à nous !":arrive?"Terre en vue !":"Belle traversée !";
  const revoir = s.questions.filter((q,i)=>s.reponses[i] && !s.reponses[i].succes).map(q=>q.notion);
  return `${h.bonus?scene(s):""}<main class="bilan panneau">
    ${tresor?illu("ile"):`<img src="illustrations/${echec?"kraken.webp?v=2":"kiko.webp"}" alt="">`}
    <div class="resultats">
      <small>Bilan de l’équipage</small><h1 tabindex="-1">${titre}</h1>
      <p>${echec?`Retour au port de ${s.depart} pour réparer la coque.`:arrive?`Nous avons rejoint ${s.destination} !`:`Il reste ${s.distance-s.milles} milles avant ${s.destination}.`}</p>
      <div class="stats"><b>${h.succes} / ${h.total} <small>réussites</small></b><b>+${h.gain} <small>milles</small></b>
        <b>${tresor?cles(h.cles):coeurs(s.coque)}<small>${tresor?"clés":"coque"}</small></b></div>
      ${h.bonus?`<p>Le vent du vendredi nous a offert ${h.bonus} milles.</p>`:""}
      ${revoir.length ? `<p><b>À revoir</b> · ${revoir.join(", ")}</p>` : ""}
      ${podium(s)}
      <div class="actions">${arrive?suite("Découvrir "+s.destination):suite("Rejouer","rejouer")}<button class="lien" data-act="accueil">Accueil</button></div>
    </div></main>`;
}

function fiche(i) {
  const port = Atlas.ports[i];
  return `<div class="fiche">${Mascottes.vignette(i)}
    <div><small>${i?"Escale "+i:"Départ"} · ${port.pays}</small>
    <h2>${port.nom}</h2><p>${port.description}</p></div></div>`;
}
function escale(s) {
  const i = s.etape+1, p = Atlas.ports[i];
  return `<main class="escale panneau"><small>${p.pays} · Escale ${i}</small>
    <h1 tabindex="-1">${p.bonjour} ${i===28?"Tour du monde terminé !":"Escale · "+p.nom}</h1>
    ${fiche(i)}
    <div class="decouvertes"><p><b>On parle</b> ${p.langues.toLowerCase()}</p><p><b>À goûter</b> ${p.plat}</p><p><b>À observer</b> ${p.animal}</p></div>
    ${suite("Ajouter au carnet")}</main>`;
}
function carte(s, v) {
  return `<main class="atlas panneau">
    <div class="ligne"><h1 tabindex="-1">Carte du voyage</h1>
      <button data-act="zoom" class="lien">${icone(v.zoom?"carte":"plus")} ${v.zoom?"Voir le monde":"Zoom sur l’escale"}</button></div>
    <div class="monde">${Atlas.carte(s.etape,s.milles/s.distance,v.port,v.zoom)}</div>
    <div class="lire">${bouton("port","Port précédent","gauche","",(v.port+28)%29)}
      ${fiche(v.port)}
      ${bouton("port","Port suivant","droite","",(v.port+1)%29)}</div>
  </main>`;
}
function carnet(s, v) {
  return `<main class="carnet panneau">
    <h1 tabindex="-1">Carnet de bord</h1>
    <h2>Nos escales</h2><div class="timbres">
      ${Atlas.ports.slice(0,v.tampon+1).map((p,i)=>`<button data-act="port" data-val="${i}">${Mascottes.souvenir(i)}<b>${p.nom}</b></button>`).join("")}
    </div>
    <h2>Nos séances</h2>
    ${s.historique.length? s.historique.slice().reverse().map(h=>`<div class="historique">${illu(h.mode)}
      <b>${modes[h.mode].titre}</b><span>${h.succes} / ${h.total}</span><b>${h.naufrage?"Naufrage":"+"+h.gain+" milles"}</b></div>`).join("") :
      "<p>Terminez une activité pour retrouver votre premier bilan ici.</p>"}
    <p class="note">Ce carnet de démonstration se vide en rechargeant la page.</p>
  </main>`;
}
