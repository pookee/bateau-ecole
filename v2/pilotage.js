"use strict";

(() => {
  const jeu = document.querySelector("#jeu"), dialogue = document.querySelector("#dialogue");
  const tel = Lien.telephone;
  const initiale = () => ({ vue:"", port:3, zoom:false, lieux:[], tampon:2, fin:0, pause:0, duree:30, avant:240 });
  let s = Voyage.creer(), v = initiale(), connecte = false, pret = !tel;
  let son = !tel, audio, invitation, dernierFocus, avisTimer;
  const options = () => ({ son, tel, connecte, duree:v.duree, pause:v.pause, trouvees:v.lieux.length });
  const chronoActif = () => s.phase === "question" && s.mode === "tempete" && v.duree;
  const reste = () => v.pause || Math.max(0,v.fin-Date.now());
  const pause = () => { if (chronoActif()) v.pause = reste() || 1; };
  const reprendre = () => { if (v.pause) v.fin = Date.now()+v.pause; v.pause=0; };
  function nouvelleQuestion() {
    v.pause = 0;
    v.fin = chronoActif() ? Date.now()+1000*v.duree : 0;
  }
  function demarrer(mode) {
    if (s.milles===s.distance) v.tampon=Math.max(v.tampon,s.etape+1);
    s = Voyage.demarrer(s,mode);
    v.vue = "";
    v.lieux = [];
    nouvelleQuestion();
  }
  function musique(notes) {
    if (!son || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state==="suspended") audio.resume();
      notes.forEach((f,i)=>{
        const t = audio.currentTime+.105*i, osc = audio.createOscillator(), gain = audio.createGain();
        osc.type="sine";
        osc.frequency.value=f;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(.07,t+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.32);
        osc.connect(gain).connect(audio.destination);
        osc.start(t);
        osc.stop(t+.34);
      });
    } catch { /* Le son reste facultatif. */ }
  }
  function signal(message) {
    const avis = document.querySelector("#avis");
    clearTimeout(avisTimer);
    avis.textContent = message;
    avisTimer = setTimeout(()=>avis.textContent="",3200);
  }
  function celebrer() {
    if (!animations() || !jeu.animate) return;
    const pluie = document.createElement("div");
    pluie.className="confettis";
    pluie.setAttribute("aria-hidden","true");
    jeu.append(pluie);
    for (let i=0;i<54;i++) {
      const grain = document.createElement("i");
      const cote = i%2 ? 1 : -1;
      const x = cote*(.14+Math.random()*.56)*innerWidth;
      const vitesse = (.58+Math.random()*.95)*innerHeight;
      grain.style.left = cote===1 ? "0" : "100%";
      grain.style.background = ["#ffda4e","#ff6857","#38ecd4","#fff9cc"][i%4];
      pluie.append(grain);
      grain.animate(Array.from({length:25},(_,j)=>{
        const t=j/24;
        const y=innerHeight*1.53*t*t-vitesse*t;
        return {transform:`translate(${x*t}px,${y}px) rotate(${cote*720*t}deg) rotateY(${1080*t}deg)`,opacity:Math.min(1,4*(1-t))};
      }),{duration:1250+Math.random()*490,delay:Math.random()*120,fill:"both"});
    }
    setTimeout(()=>pluie.remove(),2000);
  }
  function actualiserChrono() {
    const cible = document.querySelector("#chrono span");
    if (!cible) return;
    const temps = Math.ceil(reste()/1000);
    cible.textContent = temps+" s";
    cible.parentElement.classList.toggle("urgent",temps<=5);
    if (!tel && temps===0) agir("repondre","0");
  }
  function partager() {
    if (tel) return;
    // Le téléphone dispose du même jeu de questions. On n'envoie que la progression.
    const {questions, historique, ...partie} = s;
    Lien.diffuser({partie:{...partie,historique:historique.slice(-30)}, v});
  }
  function afficher(garderFocus=false) {
    if (!pret || (tel && !connecte)) {
      Navigation.arreter();
      jeu.innerHTML = `<main class="attente panneau"><img src="barre.svg" alt=""><h1>Télécommande</h1>
        <p>En attente de l’écran de classe…</p><p>Garde le jeu ouvert sur l’ordinateur. Si la page a été rechargée, scanne le nouveau QR code.</p>
        <a class="lien" href="./">Jouer sur cet écran</a></main>`;
      jeu.querySelector("a").href=location.href.split("#")[0];
      return;
    }
    const vue = v.vue || s.phase;
    const changement = vue!==document.body.dataset.page;
    const pages = {accueil,question,correction:question,bilan,naufrage:bilan,escale,
      exploration:()=>ile(v),cle:()=>ile(v),carte:()=>carte(s,v),carnet:()=>carnet(s,v)};
    const depuisAnnexe = ["carte","carnet"].includes(document.body.dataset.page);
    const ancien = document.activeElement?.dataset;
    const menu = entete(s,options(),vue);
    document.body.dataset.page = vue;
    document.body.dataset.mode = s.mode || "";
    document.body.dataset.etape = s.etape;
    document.body.classList.toggle("connecte",connecte);
    jeu.innerHTML = menu + pages[vue](s,options());
    Navigation.afficher(s,v.avant,animations(),changement,()=>musique([168,110,82]),depuisAnnexe);
    const actif = garderFocus && ancien && [...jeu.querySelectorAll("button,[data-port]")].find(b=>
      ancien.port ? b.dataset.port===ancien.port : b.dataset.act===ancien.act && b.dataset.val===ancien.val);
    if (!dialogue.open) (actif||jeu.querySelector("h1"))?.focus({preventScroll:true});
    if (!garderFocus) window.scrollTo(0,0);
    if (changement && !depuisAnnexe && (vue==="bilan" || vue==="cle" || vue==="escale")) celebrer();
    actualiserChrono();
    partager();
  }

  // Reconstruire tous les libellés depuis les ressources locales.
  function recevoir(msg) {
    if (!tel) return;
    const p = msg?.partie, etat = msg?.v;
    if (!p || !etat || !["accueil","question","correction","bilan","naufrage","escale"].includes(p.phase)
        || !["","exploration","cle","carte","carnet"].includes(etat.vue)
        || ![undefined,"","exploration","cle"].includes(etat.origine)
        || !(p.mode===null || Object.hasOwn(modes,p.mode))
        || ![p.index,p.coque,p.cles,p.milles,etat.port,etat.pause,etat.fin,etat.duree,etat.tampon,etat.avant].every(Number.isFinite)
        || !Number.isInteger(p.etape) || p.etape<0 || p.etape>27
        || !Atlas.ports[etat.port] || !etat.lieux.every(i=>Number.isInteger(i) && lieux[i])
        || !p.reponses.every(r=>[r.gain,r.pourcentage].every(Number.isFinite))
        || !p.historique.every(h=>Object.hasOwn(modes,h.mode) && [h.succes,h.total,h.cles,h.gain,h.bonus].every(Number.isFinite))) return;
    s = {...p,...Voyage.traversee(p.etape),questions:Voyage.defis(p.etape,p.mode)};
    v = etat;
    pret = true;
    if (dialogue.open) fermer();
    afficher();
  }
  function connexion(lie) {
    connecte = lie;
    if (!lie && tel) pret = false;
    if (lie && !tel && dialogue.dataset.type==="lier") {
      fermer();
      signal("Télécommande reliée");
    }
    if (!tel || !lie) afficher(true);
  }
  function commander(action,valeur) {
    if (dialogue.open || tel) return;
    const commande = [...jeu.querySelectorAll("[data-act]:enabled,[data-port]")].some(b=>
      (b.dataset.act===action && (b.dataset.val||"")===valeur) ||
      (action==="port" && b.dataset.port===valeur));
    const estimation = action==="repondre" && ["25","50","75","100"].includes(valeur) && s.phase==="question";
    if (commande || estimation || (action==="accueil" && ["question","correction"].includes(s.phase))) agir(action,valeur);
  }
  async function relier() {
    try {
      invitation = await Lien.ouvrir({recevoir,commander,connexion});
      if (tel || !invitation) return;
      partager();
      const local = location.protocol==="file:" || location.search.includes("relais=local");
      const exp = local?"Ouvre la télécommande dans un deuxième onglet de ce navigateur.":"Scanne ce QR code avec l’appareil photo du téléphone, puis ouvre le lien. Garde cet écran ouvert.";
      fenetre("lier",connecte?"Téléphone relié":"Relier un téléphone",
        `<p>${exp}</p>${local?"":'<div class="qr">'+invitation.svg+'</div>'}
        <a class="lien" id="pilote" target="_blank" rel="noopener noreferrer">Essayer dans un autre onglet</a>
        <button data-act="delier" class="secondaire">Fermer la liaison</button>`);
      document.querySelector("#pilote").href=invitation.url;
      if (location.protocol==="file:") document.querySelector("#pilote").rel="opener";
    } catch {
      const texte="La liaison a échoué. Vérifie le lien ou réessaie depuis l’écran de classe.";
      if (tel) jeu.querySelector("p").textContent=texte;
      else signal(texte);
    }
  }

  function fenetre(type,titre,contenu) {
    if (!dialogue.open) dernierFocus = document.activeElement;
    if (!tel && chronoActif() && !v.pause) {
      pause(); dialogue.dataset.reprise="oui"; partager();
    }
    dialogue.dataset.type=type;
    dialogue.innerHTML=`<div class="ligne"><h2 id="titre">${titre}</h2>${bouton("fermer","Fermer","fermer")}</div>${contenu}`;
    if (!dialogue.open) dialogue.showModal();
  }
  function fermer() {
    dialogue.close();
    if (dialogue.dataset.reprise) {
      delete dialogue.dataset.reprise;
      reprendre();
      partager();
    }
    delete dialogue.dataset.type;
    dernierFocus?.focus({preventScroll:true});
  }
  function reglages() {
    fenetre("reglages","Réglages",`<p>${tel?"Les réglages du jeu se font sur l’écran de classe.":"Ces réglages s’appliquent à la démo en cours."}</p>
      <button class="choix-option" data-act="audio">Son <b>${son?"Activé":"Coupé"}</b></button>
      <button class="choix-option" data-act="mouvement">Animations <b>${animations()?"Activées":"Réduites"}</b></button>
      ${document.fullscreenEnabled?`<button class="choix-option" data-act="grand">${document.fullscreenElement?"Quitter le plein écran":"Plein écran"} ${icone("ecran")}</button>`:""}
      ${!tel && s.phase==="accueil"?`<fieldset><legend>Temps par question en tempête</legend><div class="temps">
        ${[15,30,60,0].map(t=>`<button data-act="duree" data-val="${t}" aria-pressed="${t===v.duree}">${t?t+" s":"Libre"}</button>`).join("")}</div></fieldset>
        <button data-act="reset" class="secondaire">${icone("retour")} Réinitialiser la démo</button>`:""}
       <button class="lien" data-act="aide">Comment jouer ?</button>
       <a class="lien" href="jeu/index.html?role=${tel?"tel":"tbi"}">Ouvrir le jeu complet V2</a>`);
  }
  const animations = () => !document.body.classList.contains("immobile");
  document.body.classList.toggle("immobile",matchMedia("(prefers-reduced-motion: reduce)").matches);
  function local(action) {
    switch (action) {
      case "fermer": fermer(); break;
      case "reglages": reglages(); break;
      case "grand":
        (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
          .then(reglages).catch(()=>{ fermer();signal("Plein écran indisponible."); });
        break;
      case "son": son=!son; musique([523,659]); afficher(true); break;
      case "audio": son=!son; musique([523,659]); afficher(true); reglages(); break;
      case "mouvement": document.body.classList.toggle("immobile"); afficher(true); reglages(); break;
      case "reset": fenetre("reset","Repartir à zéro ?",`<p>Le carnet et les réglages de cette démo seront effacés. Les données de la classe restent intactes.</p>${suite("Réinitialiser","confirmer") }`); break;
      case "lier": relier(); break;
      case "delier": fermer(); Lien.fermer(); invitation=null; signal("Liaison fermée"); break;
      case "estimer":
        fenetre("estimer","Réussite de la classe",`<p>Quelle proportion de l’équipage a trouvé la bonne réponse ? L’objectif est de 70 %.</p>
          <div class="estimations">${["Un quart","La moitié","Trois quarts","Tout le monde"].map((t,i)=>`<button data-act="repondre" data-val="${(i+1)*25}"><b>${(i+1)*25} %</b>${t}</button>`).join("")}</div>`); break;
      case "aide":
        fenetre("aide","À toi la barre !",`<div class="guide"><img src="illustrations/kiko.webp" alt="Kiko, le perroquet du bateau">
          <p>Choisis une activité et touche la réponse de l’équipage. Tu peux aussi estimer la réussite de la classe. À partir de <b>70 %</b>, le bateau avance.</p></div>
          <p>Au rituel et pendant la tempête, chaque erreur coûte un cœur. À zéro, le Kraken nous ramène à Tanger. Sur l’île, cherche une clé toutes les deux questions.</p>
          <p>Au clavier, utilise les lettres A à D pour répondre et Entrée pour continuer.</p>
          <p class="note">Démo sans données de classe. Recharge la page pour recommencer.</p>${suite("Compris","fermer")}`); break;
      case "retour":
        if (!["carte","carnet"].includes(v.vue) && ["question","correction"].includes(s.phase)) {
          fenetre("quitter","Quitter la séance ?",`<p>Les milles et l’état de la coque seront conservés. Une séance interrompue avant sa dernière réponse n’apparaîtra pas dans le carnet.</p>
            ${suite("Poursuivre la séance","fermer")}<button class="lien" data-act="accueil">Quitter la séance</button>`); break;
        }
        return false;
      default: return false;
    }
    return true;
  }

  function agir(action,valeur="") {
    let notes=[440];
    const annexe = ["carte","carnet"].includes(v.vue);
    if (!annexe && ["port","carte","carnet"].includes(action)) {
      v.origine=v.vue;
      v.repriseAuto=!!chronoActif() && !v.pause;
      if(v.repriseAuto)pause();
    }
    switch (action) {
      case "confirmer":
        s=Voyage.creer(); v=initiale(); son=true;
        document.body.classList.toggle("immobile",matchMedia("(prefers-reduced-motion: reduce)").matches);
        break;
      case "duree": v.duree=+valeur; reglages(); partager(); return;
      case "jeu":
      case "retour":
        if (annexe) {
          v.vue=v.origine || "";
          if (v.repriseAuto) reprendre();
          delete v.origine;
          delete v.repriseAuto;
          break;
        }
        v.vue=""; s=Voyage.accueil(s); nouvelleQuestion(); break;
      case "accueil": v.vue=""; s=Voyage.accueil(s); nouvelleQuestion(); break;
      case "partir": demarrer(valeur); notes=[392,523,659]; break;
      case "rejouer": demarrer(s.mode); break;
      case "chrono": v.pause?reprendre():pause(); break;
      case "repondre":
        if (s.phase!=="question") return;
        v.avant=s.milles;
        s = Voyage.repondre(s,/^\d+$/.test(valeur)?+valeur:valeur);
        if (s.phase!=="correction") return;
        notes=s.reponses.at(-1).succes?[523,659,784]:[330,247];
        v.pause=0;
        break;
      case "suite":
        if (s.mode==="ile" && s.phase==="correction" && s.cles>v.lieux.length) v.vue="exploration";
        else {
          if (s.phase==="escale") {
            v.tampon=Math.max(s.etape+1,v.tampon);
            v.vue="carnet";
          } else v.vue="";
          v.avant=s.milles;
          s=Voyage.continuer(s);
          nouvelleQuestion();
          if (s.phase==="escale" || s.phase==="bilan") notes=[523,659,784,1047];
        }
        break;
      case "fouiller":
        if (v.vue!=="exploration" || v.lieux.includes(+valeur)) return;
        v.lieux.push(+valeur); v.vue="cle"; notes=[784,988,1174]; break;
      case "port": v.port=+valeur; v.vue="carte"; break;
      case "zoom": v.zoom=!v.zoom; break;
      case "carte": v.vue="carte"; v.port=s.etape+1; v.zoom=false; break;
      case "carnet": v.vue="carnet"; break;
      default: return;
    }
    musique(notes);
    afficher(["chrono","port","zoom"].includes(action));
  }
  function commanderIci(action,valeur="") {
    if(action==="portrait") {
      const i=Number(valeur);
      fenetre("portrait",Mascottes.titre(i),Mascottes.detail(i,galerie));
      return;
    }
    if (local(action)) return;
    if (dialogue.open) fermer();
    if (tel) {
      if (!Lien.envoyer(action,valeur)) signal("En attente de l’écran…");
    } else agir(action,valeur);
  }

  // La démonstration a sa propre correction. Aucun résultat, son ou ordre de
  // télécommande n'est produit, même si on relance plusieurs fois la scène.
  async function montrerKraken() {
    const rituel = Voyage.demarrer(s,"rituel");
    const attaque = Voyage.repondre(rituel,rituel.questions[0].bonne==="A"?"B":"A");
    document.body.dataset.page = attaque.phase;
    document.body.dataset.mode = attaque.mode;
    jeu.innerHTML = apercuKraken(attaque);
    const accueil = jeu.querySelector(".apercu a"), revoir = jeu.querySelector(".primaire");
    const url = new URL(location.href);
    url.searchParams.delete("demo");
    accueil.href = url.searchParams.get("depuis")==="jeu" ? "jeu/index.html?role=tbi" : url.href;
    document.addEventListener("keydown",ev=>{
      if (ev.key==="Escape") accueil.click();
      if (ev.key==="Enter" && !ev.repeat && ev.target===document.body) revoir.click();
    });
    try {
      await Promise.all(["monstre","navire","tempete"].map(nom=>{
        const image = new Image();
        image.src = "illustrations/"+nom+".webp";
        return image.decode();
      }));
    } catch {
      revoir.textContent = "Réessayer";
      revoir.disabled = false;
      revoir.onclick = ()=>location.reload();
      signal("Impossible de charger l’attaque du Kraken.");
      return;
    }
    function jouer() {
      revoir.innerHTML = animations() ? icone("retour")+" Revoir l’attaque" : icone("actif")+" Voir l’attaque";
      Navigation.afficher(attaque,rituel.milles,animations(),true,()=>{});
    }
    revoir.disabled = false;
    revoir.onclick = ()=>{
      window.scrollTo(0,0);
      document.body.classList.remove("immobile");
      jouer();
    };
    jouer();
  }
  if (!tel && new URLSearchParams(location.search).get("demo")==="kraken") {
    montrerKraken();
    return;
  }

  const galerie=!tel && new URLSearchParams(location.search).get("demo")==="mascottes";
  document.addEventListener("click",ev=>{
    const carte=ev.target.closest("[data-mascotte]");
    if(carte) return commanderIci("portrait",carte.dataset.mascotte);
    const b = ev.target.closest("[data-act],[data-port]");
    if (b && !b.disabled) commanderIci(b.hasAttribute("data-port")?"port":b.dataset.act,b.dataset.port??b.dataset.val??"");
    if (ev.target===dialogue) {
      const r=dialogue.getBoundingClientRect();
      if(ev.clientX<r.left || ev.clientX>r.right || ev.clientY<r.top || ev.clientY>r.bottom) fermer();
    }
  });
  dialogue.addEventListener("cancel",e=>{ e.preventDefault(); fermer(); });
  document.addEventListener("keydown",e=>{
    if(galerie && dialogue.open && ["ArrowLeft","ArrowRight"].includes(e.key)) {
      e.preventDefault();
      dialogue.querySelectorAll('[data-act="portrait"]')[e.key==="ArrowLeft"?0:1].click();
      return;
    }
    if (dialogue.open || e.altKey || e.ctrlKey || e.metaKey || e.repeat || !pret) return;
    if(galerie) return;
    const lettre = e.key.toUpperCase();
    if (e.key==="Escape") jeu.querySelector('[data-act="retour"]')?.click();
    else if (v.vue==="carte" && ["ArrowRight","ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      jeu.querySelectorAll('.lire > button')[e.key==="ArrowLeft"?0:1].click();
    }
    else if (e.key==="Enter" && !e.target.closest("button,a,[data-port]")) jeu.querySelector('[data-act="suite"]')?.click();
    else if (/^[A-D]$/.test(lettre)) jeu.querySelector(`[data-act="repondre"][data-val="${lettre}"],[data-act="fouiller"][data-val="${"ABCD".indexOf(lettre)}"]`)?.click();
  });
  if(galerie) {
    document.body.dataset.page="mascottes";
    jeu.innerHTML=Mascottes.collection();
    return;
  }
  if(!tel && new URLSearchParams(location.search).get("demo")==="classement") {
    demarrer("rituel");
    for (const q of s.questions) s=Voyage.continuer(Voyage.repondre(s,q.bonne));
  }
  setInterval(actualiserChrono,200);
  afficher();
  if (tel) relier();
})();
