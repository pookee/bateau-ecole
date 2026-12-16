/* Le Kraken vit dans la mer du vrai bateau. Aucun résultat scolaire n'est écrit ici.
   Une seule horloge : la boucle de dessin de Mer ; aucun timer ni animation parallèle. */
const KrakenMer = (() => {
  const LIMITE = 96;
  const DUREES = {impact:2800,naufrage:4500};
  const phases = new Set(["navigation","naufrage"]);
  const reduit = typeof matchMedia === "function" ? {get matches(){return document.body.classList.contains("immobile");}} : {matches:false};
  const temps = () => performance.now();
  const borne = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
  const doux = t => {t=borne(t);return t*t*(3-2*t);};
  let etat, effet, passage, particules, vus, transitionsVues, dernierCadre, dernierTemps, fumeeDepuis, textures = new WeakMap();
  function reset(){
    window.AmbianceSonore?.arreteKraken();
    etat={actif:false,coque:3,phase:"navigation",dernierImpact:null,impacts:0,transitions:0};
    effet=null;passage=null;particules=[];vus=new Set();transitionsVues=new Set();dernierCadre=null;dernierTemps=null;fumeeDepuis=0;
  }
  reset();
  const pageVisible=()=>typeof document==="undefined" || !document.hidden;
  function coupeSonsEnAttente(){
    if(effet)effet.sonCoupe=true;
    if(passage)passage.son=true;
  }
  if(typeof document!=="undefined")document.addEventListener("visibilitychange",()=>{if(!pageVisible())coupeSonsEnAttente();});
  window.addEventListener?.("pagehide",coupeSonsEnAttente);
  function active(on){
    if(on===undefined)return etat.actif;
    etat.actif=!!on;
    if(!etat.actif){window.AmbianceSonore?.arreteKraken();effet=null;passage=null;particules=[];dernierTemps=null;dernierCadre=null;}
    return etat.actif;
  }
  function sync(k={}){
    const n=Number(k.coque);if(Number.isFinite(n))etat.coque=Math.round(borne(n,0,3));
    if(phases.has(k.phase))etat.phase=k.phase;
    if(etat.coque===0)etat.phase="naufrage";
    return {coque:etat.coque,phase:etat.phase};
  }
  function garde(set,id){if(typeof id!=="string" || !id || set.has(id))return false;set.add(id);if(set.size>256)set.delete(set.values().next().value);return true;}
  function impact(o={}){
    if(!garde(vus,o.id))return false;
    sync(o);
    // Une réussite ordinaire fait avancer le bateau, sans provoquer d'attaque.
    if(o.ok)return true;
    if(etat.actif&&pageVisible())window.AmbianceSonore?.attaque(etat.coque);
    etat.dernierImpact=o.id;etat.impacts++;
    effet={type:"impact",id:o.id,debut:temps(),duree:DUREES.impact,emis:false,sonCoupe:!pageVisible()};
    if(reduit.matches){if(etat.actif&&!effet.sonCoupe&&typeof Son!=="undefined")Son.chocKraken?.();effet=null;}
    return true;
  }
  function transition(phase,id){
    if(phase!=="naufrage"||!garde(transitionsVues,id))return false;
    etat.transitions++;etat.phase="naufrage";etat.coque=0;
    // L'ultime coup finit de toucher la coque avant le début de l'immersion.
    const delai=effet?Math.max(0,effet.debut+850-temps()):0;
    passage={type:phase,id,debut:temps()+delai,duree:DUREES[phase],emis:false,son:!pageVisible()};
    if(reduit.matches){if(etat.actif&&!passage.son)window.AmbianceSonore?.naufrage();passage=null;effet=null;particules=[];}
    return true;
  }
  function palette(theme){
    const nuit=theme?.id==="halloween"||theme?.id==="noel";
    return {peau:nuit?"#9361BC":"#7460A4",ombre:nuit?"#34204F":"#392E66",lumiere:nuit?"#CA8FDD":"#BFA1D8",ventouse:"#F9CFB9",creux:"#AD657F",ecume:nuit?"#B8E7F5":"#E4FBFF",eau:theme?.scene?.seaFront||"#155D7C"};
  }
  function ajoute(p){if(particules.length<LIMITE)particules.push(p);}
  function explosion(f,genre="choc"){
    if(reduit.matches)return;
    const s=f.w/300, x=f.x+f.w*.18,y=f.y-f.h*.18;
    const bois=genre==="choc",n=bois?42:24;
    for(let i=0;i<n;i++){
      const type=bois&&i<14?"bois":bois&&i<23?"fumee":"eau";
      const a=-Math.PI*(.12+Math.random()*.82),v=(50+Math.random()*120)*s;
      ajoute({type,naissance:f.now,x:type==="eau"?f.x+(Math.random()-.5)*f.w:x,y:type==="eau"?f.mer+6:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,vie:type==="fumee"?1.8+Math.random():1+Math.random()*1.2,taille:(type==="fumee"?13+Math.random()*10:3+Math.random()*5)*s,rotation:Math.random()*Math.PI,vr:(Math.random()-.5)*5});
    }
  }
  function frame(o){
    if(!etat.actif)return null;
    const now=o.now??temps(),dt=dernierTemps===null?0:borne((now-dernierTemps)/1000,0,.05);dernierTemps=now;
    const calme=reduit.matches;
    if(calme){effet=null;passage=null;particules=[];}
    const e=effet?borne((now-effet.debut)/effet.duree):1;
    const p=passage?borne((now-passage.debut)/passage.duree):1;
    if(passage&&!passage.son&&p>0){passage.son=true;if(p<1&&etat.actif&&pageVisible())window.AmbianceSonore?.naufrage();}
    const coup=effet?.type==="impact"?Math.max(0,1-Math.abs((now-effet.debut-620)/440)):0;
    let presence=etat.coque===3?0:etat.coque===2?.22:etat.coque===1?.7:1;
    if(effet?.type==="impact")presence=Math.max(presence,Math.sin(Math.PI*borne(e*1.4))*.98);
    const immersion=etat.phase==="naufrage"?(passage?.type==="naufrage"?doux(p):1):0;
    const vivant=calme?0:Math.sin(now/1200)*.025;
    const rotation=immersion*.48+(etat.coque<=1?-.085:etat.coque===2?-.025:0)+vivant+(calme?0:Math.sin(now/47)*coup*.105);
    const f={...o,now,calme,palette:palette(o.theme),presence:borne(presence),coup,rotation,
      x:o.x+(calme?0:Math.sin(now/31)*coup*o.w*.027),y:(calme?o.mer+38*o.w/290-8:o.y)+immersion*(o.h+o.w*.15)+(etat.coque===0&&!immersion?o.w*.038:0),
      alpha:1-doux((immersion-.65)/.35),immersion,coque:etat.coque,phase:passage?.type||etat.phase,effet:effet?.type||null};
    // Le roulis d'un coup ne coupe pas la coque au bord du canvas.
    // Seul le naufrage autorise le bateau à passer sous cette limite.
    if(!immersion)f.y=Math.min(f.y,o.H-4-Math.abs(Math.sin(rotation))*o.w*.5);
    if(effet&&!effet.emis&&now-effet.debut>=580&&e<1){explosion(f,"choc");if(!effet.sonCoupe&&pageVisible()&&typeof Son!=="undefined")Son.chocKraken?.();effet.emis=true;}
    if(passage&&!passage.emis&&p>.18&&p<.7){explosion({...f,y:o.y},"eau");passage.emis=true;}
    if(!calme&&etat.coque<=1&&immersion<.2&&now-fumeeDepuis>650){
      fumeeDepuis=now;const s=f.w/300;
      ajoute({type:"fumee",naissance:now,x:f.x-f.w*.13,y:f.y-f.h*.18,vx:8*s,vy:-18*s,age:0,vie:2.2,taille:9*s,rotation:0,vr:0});
    }
    particules=particules.filter(q=>{q.age=(now-q.naissance)/1000;if(q.age>=q.vie)return false;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.type==="fumee"?-15:120)*dt;q.vx*=Math.max(0,1-dt*.22);q.rotation+=q.vr*dt;return true;});
    if(effet&&e>=1)effet=null;
    if(passage&&p>=1)passage=null;
    dernierCadre=f;return f;
  }
  function texture(im,coque=etat.coque){
    if(coque>=3||!im?.complete||!im.naturalWidth)return im;
    let cache=textures.get(im);if(!cache){cache=new Map();textures.set(im,cache);}if(cache.has(coque))return cache.get(coque);
    const cv=document.createElement("canvas"),k=Math.min(1,1024/im.naturalWidth);cv.width=Math.round(im.naturalWidth*k);cv.height=Math.round(im.naturalHeight*k);const g=cv.getContext("2d");g.drawImage(im,0,0,cv.width,cv.height);g.scale(cv.width,cv.height);
    function trou(cx,cy,taille){const p=[[0,-1],[.17,-.26],[.55,-.45],[.34,.04],[.72,.3],[.21,.35],[.13,1],[-.12,.5],[-.51,.71],[-.28,.1],[-.6,-.3],[-.17,-.15]];g.save();g.translate(cx,cy);g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*taille,y*taille):g.moveTo(x*taille,y*taille));g.closePath();g.globalCompositeOperation="destination-out";g.fill();g.globalCompositeOperation="source-over";g.strokeStyle="rgba(55,28,22,.7)";g.lineWidth=.003;g.stroke();g.restore();}
    trou(.37,.48,.035);if(coque<=1){trou(.66,.5,.052);trou(.42,.61,.021);}if(coque===0)trou(.68,.85,.032);
    // Fentes lumineuses puis cœur sombre : du bois cassé, sans remplacer la coque.
    const fissures=coque===2?[[.36,.8,.025]]:[[.36,.8,.04],[.74,.78,.04],[.52,.86,.025]];
    fissures.forEach(([x,y,r])=>{const points=[[x,y],[x-r*.45,y+r*.45],[x+r*.45,y+r],[x-r*.1,y+r*1.8],[x+r*.35,y+r*2.6]];g.beginPath();points.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.strokeStyle="#D3A471";g.lineWidth=.009;g.stroke();g.strokeStyle="#241912";g.lineWidth=.004;g.stroke();});cache.set(coque,cv);return cv;
  }
  function dessineSurface(g,f){
    if(!f)return;const c=f.palette,s=f.w/300;
    // Anneaux d'écume ancrés à la mer et fragments flottants après le naufrage.
    if(f.presence>.05||f.immersion){g.save();g.globalAlpha=.45;g.strokeStyle=c.ecume;g.lineWidth=2*s;for(let i=0;i<3;i++){const q=f.calme?.45:((f.now/1800+i/3)%1);g.globalAlpha=(1-q)*.42;g.beginPath();g.ellipse(f.x+(i-1)*f.w*.45,f.mer+28*s,f.w*(.12+q*.24),s*(4+q*8),0,0,Math.PI*2);g.stroke();}g.restore();}

    for(const p of particules){const a=1-p.age/p.vie;g.save();g.translate(p.x,p.y);g.rotate(p.rotation);g.globalAlpha=a;
      if(p.type==="bois"){g.fillStyle="#E5B56D";g.strokeStyle="#714626";g.lineWidth=s;g.beginPath();g.moveTo(-p.taille*1.8,-p.taille*.4);g.lineTo(p.taille*1.6,-p.taille*.2);g.lineTo(p.taille,.55*p.taille);g.lineTo(-p.taille*1.5,.35*p.taille);g.closePath();g.fill();g.stroke();}
      else if(p.type==="fumee"){g.globalAlpha=a*.28;g.fillStyle="#DAE2EB";g.beginPath();g.arc(0,0,p.taille*(1+p.age*.7),0,Math.PI*2);g.fill();}
      else {g.fillStyle=c.ecume;g.beginPath();g.ellipse(0,0,p.taille*.5,p.taille,0,0,Math.PI*2);g.fill();}g.restore();}
  }
  function inspect(){const a=passage||effet;return {...etat,phase:passage?.type||etat.phase,phaseDurable:etat.phase,reducedMotion:reduit.matches,particules:particules.length,animation:a?{type:a.type,elapsed:Math.max(0,temps()-a.debut),duration:a.duree}:null,bateau:dernierCadre?{x:dernierCadre.x,y:dernierCadre.y,w:dernierCadre.w,h:dernierCadre.h,rotation:dernierCadre.rotation,alpha:dernierCadre.alpha,immersion:dernierCadre.immersion}:null,brasVisibles:!!dernierCadre&&dernierCadre.presence>.05};}
  return {active,sync,impact,transition,reset,inspect,frame,dessineSurface,texture};
})();
window.KrakenMer=KrakenMer;
