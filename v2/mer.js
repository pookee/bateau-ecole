"use strict";

function route(s) {
  return `<div class="route"><span>${s.depart}</span>
    <span class="piste" style="--part:${s.milles*100/s.distance}%"><i style="width:var(--part)"></i>${icone("bateau")}</span>
    <span>${s.destination}</span></div>`;
}
function scene(s) {
  const orage = s.mode!=="ile" && s.phase==="correction" && !s.reponses.at(-1).succes;
  return `<section class="traversee ${orage?"orage":""}">
    <canvas id="mer" role="img" aria-label="${orage?"Attaque du Kraken. ":""}De ${s.depart} vers ${s.destination}. ${s.milles} milles sur ${s.distance}."></canvas>
    ${route(s)}
  </section>`;
}

// La correction et les milles du vendredi se jouent dans la même baie.
// La partie donne la position à atteindre. Le dessin ne modifie aucun résultat.
const Navigation = (() => {
  const navire = new Image();
  navire.src="illustrations/navire.webp";
  const pret = image => image?.complete && image.naturalWidth;
  let cadre, debut, precedent, chocJoue, memorise, observateur;
  function arreter() {
    cancelAnimationFrame(cadre);
    observateur?.disconnect();
    document.onvisibilitychange=null;
    document.querySelector("#decor canvas")?.remove();
    memorise=null;
    KrakenMer.active(false);
  }

  // Après Lisbonne, chaque cap retrouve sa propre côte. La voile et la
  // coque endommagées sont visibles aussi à l'accueil entre deux séances.
  function accueil(s,mouvement) {
    if(s.etape===2 && s.coque===3)return;
    const canvas=document.createElement("canvas");
    const decor=document.querySelector("#decor");
    decor.append(canvas);
    const g=canvas.getContext("2d");
    const port=Ports.vue(s.destination);
    function dessin(now) {
      if(!canvas.isConnected)return;
      const W=canvas.clientWidth,H=canvas.clientHeight;
      if(!W || !H)return;
      const dpr=Math.min(devicePixelRatio,2);
      if(canvas.width!==Math.round(W*dpr) || canvas.height!==Math.round(H*dpr)){
        canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
      }
      g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
      const mobile=W/H<1.38;
      const w=Math.min(W*(mobile?.87:.5),H*.8);
      const x=W*(mobile?.54:.68);
      const eau=H*.65,t=mouvement?now/1000:0;
      cote(g,s.destination,W*.97,H*.59,Math.min(W*.32,H*.42));
      dessineBateau(g,{x,y:eau+w*(.08+.012*Math.sin(2*t)),w,h:w*.75,rotation:.018*Math.sin(t*1.6),coque:s.coque,alpha:1,presence:0,immersion:0},eau,t,!mouvement);
      if(mouvement && !document.hidden)cadre=requestAnimationFrame(boucle);
    }
    function boucle(now) {
      if(now-precedent<42){cadre=requestAnimationFrame(boucle);return;}
      precedent=now;dessin(now);
    }
    function afficher(){if(canvas.isConnected){cancelAnimationFrame(cadre);dessin(performance.now());}}
    observateur=new ResizeObserver(afficher);observateur.observe(canvas);
    for (const im of [port?.image,navire,Sillage.ecume]) if(im && !pret(im)) im.addEventListener("load",afficher,{once:true});
    document.onvisibilitychange=()=>{if(!document.hidden) afficher();};
    afficher();
  }

  function cote(g,ville,x,y,w) {
    const port=Ports.vue(ville);
    if (!port || !pret(port.image)) return;
    const [sx,sy,sw,sh]=port.zone, h=w*sh/sw;
    g.drawImage(port.image,sx,sy,sw,sh,x-w/2,y-h,w,h);
  }

  function dessineBateau(g,f,eau,t,calme) {
    const {x,y,w,h,rotation,alpha}=f;
    const vague=i=>eau+w*Sillage.niveau(i,t);
    g.save();
    Sillage.limite(g,x,w,vague);
    const pieuvre = f.attaque && Kraken.pose(f,eau,t);
    if (pieuvre) Kraken.derriere(g,pieuvre);
    if (pret(navire)) {
      g.save();
      g.globalAlpha=alpha;
      g.translate(x,y);
      g.rotate(rotation);
      g.drawImage(KrakenMer.texture(navire,f.coque),-w/2,-h,w,h);
      g.restore();
    }
    if (pieuvre) Kraken.devant(g,pieuvre);
    g.restore();
    Sillage.dessine(g,f,eau,t);
    if (pieuvre) Kraken.remous(g,pieuvre);
    if(f.palette) {
      g.save();
      // Quand le Kraken vient de la droite, le coup et les éclats de bois
      // passent à bâbord ensemble. Le bateau conserve son cap.
      if(f.attaque && f.ancre<f.W/2) { g.translate(2*f.ancre,0);g.scale(-1,1); }
      KrakenMer.dessineSurface(g,f);
      g.restore();
    }
    if(f.immersion) Epave.dessiner(g,f,eau,t,vague);
  }

  function afficher(s,avant,mouvement,changement,sonImpact,retour) {
    cancelAnimationFrame(cadre);
    observateur?.disconnect();
    const canvas=document.querySelector("#mer");
    if (!canvas) {
      arreter();
      if(document.body.dataset.page==="accueil") accueil(s,mouvement);
      return;
    }
    document.querySelector("#decor canvas")?.remove();
    const g=canvas.getContext("2d"), piste=canvas.parentElement.querySelector(".piste");
    const cible=document.querySelector(".compteurs>span:first-child");
    const attaque=canvas.parentElement.classList.contains("orage");
    const reduit=!mouvement;
    const cle=[s.etape,s.phase,s.index,s.coque,s.milles].join("-");
    if(changement || memorise!==cle) {
      memorise=cle;
      debut=performance.now()-(retour?6000:0);
      chocJoue=retour;
      KrakenMer.reset();
      KrakenMer.active(true);
      KrakenMer.sync({coque:s.coque,phase:"navigation"});
      if(attaque && !reduit && !retour) {
        KrakenMer.impact({id:cle,coque:s.coque,ok:false});
        if(!s.coque) KrakenMer.transition("naufrage",cle);
      }
    }
    const a=Ports.vue(s.depart),b=Ports.vue(s.destination);
    let largeur=0,hauteur=0,dpr=1;
    const taille=()=>{
      largeur=canvas.clientWidth;hauteur=canvas.clientHeight;
      dpr=Math.min(2,window.devicePixelRatio || 1);
      canvas.width=largeur*dpr;canvas.height=hauteur*dpr;
    };
    taille();
    let dernierNombre=-1;
    function frame(maintenant) {
      if(!canvas.isConnected) return;
      const ecoule=maintenant-debut;
      const t=reduit?0:ecoule/1000;
      const W=largeur,H=hauteur;
      if(W<1||H<1) return;
      g.setTransform(dpr,0,0,dpr,0,0);
      g.clearRect(0,0,W,H);
      // Le dernier impact coule le navire sur place. On ne repartira qu'au bilan.
      const fin=s.coque?s.milles:avant;
      const k=reduit?1:Math.max(0,Math.min(1,(ecoule-160)/(s.phase==="bilan"?2350:1620)));
      const milles=avant+(fin-avant)*k*k*(3-2*k);
      const progression=milles/s.distance;
      const nombre=!s.coque && (reduit || ecoule>4350)?0:Math.round(milles);
      if(nombre!==dernierNombre) {
        if(cible?.lastChild) cible.lastChild.textContent=" "+nombre+" milles";
        piste.style.setProperty("--part",100*nombre/s.distance+"%");
        dernierNombre=nombre;
      }
      const w=Math.min(W*.45,H*.77),h=w*.75;
      const eau=H*.75, mer=eau-w*.073, bord=Math.max(w*.69,W*.16);
      const x=bord+(W-2*bord)*progression;
      const y=eau+w*(.079+.014*Math.sin(t*2.7));
      const largeurPort=Math.min(W*.24,H*.66);
      cote(g,s.depart,largeurPort*.34,H*.615,largeurPort);
      cote(g,s.destination,W-largeurPort*.34,H*.615,largeurPort);
      let f=KrakenMer.frame({now:maintenant,x,y,w,h,mer,W,H,attaque,ancre:x});
      if(!f) return;
      if(reduit)f={...f,x,y:s.coque?eau+w*.075:eau+h,rotation:0,alpha:s.coque?1:0,calme:true,now:0,immersion:s.coque?0:1};
      if(attaque && !reduit && !chocJoue && ecoule>570) {
        chocJoue=true;
        if(ecoule<1300 && !document.hidden) sonImpact();
      }
      if(attaque && !reduit) {
        g.save();
        g.strokeStyle="#dcfaff68";g.lineWidth=1.35;
        g.beginPath();
        for(let i=1;i<=95;i++){
          const dx=W*((i*.3743+10-t*.17%1)%1),dy=H*((i*.7462+t*(1+i%3*.16))%1);
          g.moveTo(dx,dy);g.lineTo(dx-6,dy+13);
        }
        g.stroke();g.restore();
      }
      dessineBateau(g,f,eau,t,reduit);
      if(!reduit && !document.hidden)cadre=requestAnimationFrame(boucle);
    }
    function boucle(now) {
      if(now-precedent<30) { cadre=requestAnimationFrame(boucle); return; }
      precedent=now;frame(now);
    }
    function repeindre() {
      if(!canvas.isConnected)return;
      cancelAnimationFrame(cadre);taille();frame(performance.now());
    }
    observateur=new ResizeObserver(repeindre);
    observateur.observe(canvas);
    const images = [a?.image,b?.image,navire,Sillage.ecume,attaque && Kraken.tete];
    if(!s.coque) images.push(...Epave.images());
    for (const img of images) if(img && !pret(img)) img.addEventListener("load",repeindre,{once:true});
    document.onvisibilitychange=()=>{ if(!document.hidden)repeindre(); };
    frame(performance.now());
  }
  return {afficher,arreter};
})();
