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
  function courbe(p,t){const u=1-t;return {x:u*u*u*p[0].x+3*u*u*t*p[1].x+3*u*t*t*p[2].x+t*t*t*p[3].x,y:u*u*u*p[0].y+3*u*u*t*p[1].y+3*u*t*t*p[2].y+t*t*t*p[3].y};}
  function bras(g,p,largeur,c,alpha=1){
    const points=[];for(let i=0;i<=28;i++){const t=i/28,a=courbe(p,t),avant=courbe(p,Math.max(0,t-.015)),apres=courbe(p,Math.min(1,t+.015)),dx=apres.x-avant.x,dy=apres.y-avant.y,d=Math.hypot(dx,dy)||1;points.push({...a,nx:-dy/d,ny:dx/d,r:largeur*(.055+.945*Math.pow(1-t,.7))*.5,t});}
    g.save();g.globalAlpha=alpha;const grad=g.createLinearGradient(p[0].x-largeur,p[0].y,p[3].x+largeur,p[3].y);grad.addColorStop(0,c.ombre);grad.addColorStop(.35,c.peau);grad.addColorStop(.72,c.lumiere);grad.addColorStop(1,c.peau);g.fillStyle=grad;g.strokeStyle=c.ombre;g.lineWidth=2;
    g.beginPath();points.forEach((p,i)=>{const x=p.x+p.nx*p.r,y=p.y+p.ny*p.r;i?g.lineTo(x,y):g.moveTo(x,y)});points.slice().reverse().forEach(p=>g.lineTo(p.x-p.nx*p.r,p.y-p.ny*p.r));g.closePath();g.fill();g.stroke();
    g.strokeStyle=c.lumiere;g.globalAlpha=alpha*.65;g.lineWidth=Math.max(1,largeur*.09);g.beginPath();points.slice(2,25).forEach((p,i)=>{const x=p.x-p.nx*p.r*.64,y=p.y-p.ny*p.r*.64;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.globalAlpha=alpha;
    for(let i=4;i<26;i+=3){const p=points[i],r=Math.max(1.2,p.r*.47);g.save();g.translate(p.x+p.nx*p.r*.48,p.y+p.ny*p.r*.48);g.rotate(Math.atan2(p.ny,p.nx));g.fillStyle=c.ventouse;g.beginPath();g.ellipse(0,0,r*.7,r,0,0,Math.PI*2);g.fill();g.fillStyle=c.creux;g.beginPath();g.ellipse(0,0,r*.34,r*.55,0,0,Math.PI*2);g.fill();g.restore();}
    g.restore();
  }
  function dessineDos(g,f){
    if(!f||f.presence<.01)return;
    const {w,x,mer,palette:c}=f,a=f.presence,s=w/300,t=f.calme?0:f.now/1000;
    const niveau=mer+40*s, monte=(1-a)*w*.48;
    // Quatre bras distincts passent derrière le gréement et sortent de la même baie.
    for(const cote of [-1,1])for(let j=0;j<2;j++){
      const r=x+cote*w*(.48+j*.2), bal=f.calme?0:Math.sin(t*1.35+j+cote)*w*.025;
      bras(g,[{x:r,y:niveau+35*s},{x:r+cote*w*.26,y:mer-w*(.6-j*.12)+monte},{x:x+cote*w*(.18+j*.1),y:mer-w*(.9-j*.19)+monte+bal},{x:x+cote*w*(.32+j*.18),y:mer-w*(.46-j*.14)+monte+bal}],w*(.15-j*.025),c,a*(j?.82:1));
    }
    // Le Kraken reste en grande partie sous l'eau ; ses yeux émergent entre les bras.
    const hx=Math.min(f.W-w*.15,x+w*.7),hy=mer+w*.13+monte;
    g.save();g.globalAlpha=a;const grad=g.createRadialGradient(hx-w*.03,hy-w*.1,2,hx,hy,w*.29);grad.addColorStop(0,c.lumiere);grad.addColorStop(.6,c.peau);grad.addColorStop(1,c.ombre);g.fillStyle=grad;g.strokeStyle=c.ombre;g.lineWidth=2;g.beginPath();g.ellipse(hx,hy,w*.235,w*.32,-.12,Math.PI,Math.PI*2);g.fill();g.stroke();
    for(const dx of [-.09,.065]){const ex=hx+w*dx,ey=hy-w*.1;g.fillStyle="#FFE0A0";g.beginPath();g.ellipse(ex,ey,w*.052,w*.061,-.1,0,Math.PI*2);g.fill();g.fillStyle="#261C3D";g.beginPath();g.ellipse(ex-w*.014,ey+w*.014,w*.016,w*.037,0,0,Math.PI*2);g.fill();g.fillStyle="#FFF9DA";g.beginPath();g.arc(ex-w*.024,ey-w*.003,w*.009,0,Math.PI*2);g.fill();}
    g.restore();
  }
  function dessineDevant(g,f){
    if(!f||f.presence<.01)return;
    const {x,w,mer,palette:c}=f,s=w/300,a=f.presence,monte=(1-a)*w*.5;
    // Un bras encercle la coque ; l'autre fouette le flanc au moment du contact.
    bras(g,[{x:x-w*.72,y:mer+65*s},{x:x-w*.64,y:mer-w*.24+monte},{x:x+w*.05,y:mer-w*.37+monte},{x:x-w*.1,y:mer-w*.12+monte}],w*.14,c,a);
    const frappe=f.coup*w*.28;
    bras(g,[{x:x+w*.84,y:mer+62*s},{x:x+w*.61,y:mer-w*.44+monte},{x:x+w*.34,y:mer-w*.59+monte+frappe},{x:x+w*.13,y:mer-w*.17+monte+frappe*.2}],w*.19,c,a);
    if(f.coup>.1&&!f.calme){g.save();g.translate(f.x+w*.18,f.y-f.h*.17);g.globalAlpha=f.coup*.8;g.strokeStyle="#FFE8AE";g.lineWidth=3*s;for(let i=0;i<7;i++){const a=i*Math.PI*2/7;g.beginPath();g.moveTo(Math.cos(a)*13*s,Math.sin(a)*13*s);g.lineTo(Math.cos(a)*31*s,Math.sin(a)*31*s);g.stroke();}g.restore();}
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
  // Des éléments fixes de la même épave, à différentes profondeurs. Aucun tirage
  // aléatoire par image : une reprise conserve la disposition des morceaux.
  const EPAVE = [
    {type:"planche",x:-112,y:18,l:49,h:9,r:-.28,p:1.7},
    {type:"bordage",x:89,y:17,l:58,h:12,r:.31,p:3.1},
    {type:"coque",x:-16,y:29,l:82,h:23,r:-.12,p:.4},
    {type:"planche",x:139,y:37,l:25,h:7,r:-.51,p:4.5},
    {type:"mat",x:-83,y:45,l:65,h:10,r:.18,p:2.5},
    {type:"planche",x:66,y:49,l:43,h:9,r:-.24,p:5.2},
    {type:"eclat",x:-145,y:49,l:20,h:6,r:.43,p:3.8}
  ];
  function contourDebris(g,d){
    const a=d.l*.5,b=d.h*.5;
    g.beginPath();
    if(d.type==="coque"){
      g.moveTo(-a+5,-b+2);g.quadraticCurveTo(-a*.2,-b-6,a-8,-b+1);
      g.lineTo(a-2,-b-2);g.lineTo(a-5,0);g.lineTo(a+1,3);g.lineTo(a-10,b-1);
      g.quadraticCurveTo(-a*.05,b+5,-a+4,b-1);g.lineTo(-a+8,2);g.lineTo(-a-2,-1);g.lineTo(-a+6,-3);
    }else{
      g.moveTo(-a+5,-b);g.lineTo(a-7,-b-1);g.lineTo(a-2,-b+1);g.lineTo(a-7,-b+3);
      g.lineTo(a+1,0);g.lineTo(a-6,2);g.lineTo(a-3,b);g.lineTo(-a+3,b+1);
      g.lineTo(-a+7,b-2);g.lineTo(-a-1,1);g.lineTo(-a+6,-1);g.lineTo(-a+1,-b+2);
    }
    g.closePath();
  }
  function dessineDebris(g,f){
    if(f.immersion<=.75)return;
    const s=f.w/300,visible=doux((f.immersion-.75)*4),nuit=f.theme?.id==="halloween"||f.theme?.id==="noel";
    const boisClair=nuit?"#D1A369":"#E5B67A",bois=nuit?"#A16F43":"#BA8048",chant=nuit?"#4A332C":"#69432C";
    const peinture=f.theme?.id==="halloween"?"#30313F":(f.theme?.palette?.corail||"#B95138");
    for(const d of EPAVE){
      const t=f.calme?0:f.now/1000,houle=f.calme?0:Math.sin(t*1.3+d.p);
      const dx=f.calme?0:Math.sin(t*.55+d.p)*2.2;
      const x=f.x+(d.x+dx)*s,y=f.mer+(d.y+houle*1.5)*s,r=d.r+(f.calme?0:Math.sin(t*1.1+d.p)*.038);
      g.save();g.globalAlpha=visible;
      // Une ombre immergée et un reflet court empêchent les morceaux de sembler
      // posés sur l'écran. Pas de shadowBlur ou de filtre coûteux sur téléphone.
      g.fillStyle="rgba(2,22,37,.26)";g.beginPath();g.ellipse(x+2*s,y+5*s,d.l*s*.55,3.6*s,r*.25,0,Math.PI*2);g.fill();
      g.strokeStyle=nuit?"rgba(209,163,105,.18)":"rgba(229,182,122,.21)";g.lineWidth=2*s;g.beginPath();g.moveTo(x-d.l*s*.24,y+9*s);g.quadraticCurveTo(x,y+11*s,x+d.l*s*.29,y+9*s);g.stroke();
      g.translate(x,y);g.rotate(r);g.scale(s,s);
      // Le chant épais reste visible sous la face claire, jusque dans les éclats.
      g.save();g.translate(0,3);contourDebris(g,d);g.fillStyle=chant;g.fill();g.restore();
      contourDebris(g,d);const face=g.createLinearGradient(0,-d.h,2,d.h);face.addColorStop(0,boisClair);face.addColorStop(.56,bois);face.addColorStop(1,"#8B572F");g.fillStyle=face;g.fill();g.strokeStyle=chant;g.lineWidth=1.15;g.stroke();
      g.save();contourDebris(g,d);g.clip();
      if(d.type==="coque"||d.type==="bordage"){
        // Un morceau de coque conserve la peinture, le liston crème et le hublot.
        g.fillStyle=peinture;g.beginPath();g.moveTo(-d.l/2,-d.h*.23);g.quadraticCurveTo(0,-d.h*.45,d.l/2,-d.h*.16);g.lineTo(d.l/2,d.h);g.lineTo(-d.l/2,d.h);g.closePath();g.fill();
        g.strokeStyle="#F1D7A4";g.lineWidth=d.type==="coque"?2.5:1.8;g.beginPath();g.moveTo(-d.l*.5,-d.h*.27);g.quadraticCurveTo(0,-d.h*.5,d.l*.5,-d.h*.21);g.stroke();
        g.strokeStyle="rgba(20,20,30,.46)";g.lineWidth=.9;g.beginPath();g.moveTo(-d.l*.48,d.h*.32);g.quadraticCurveTo(0,d.h*.51,d.l*.5,d.h*.26);g.stroke();
      }else{
        g.strokeStyle="rgba(85,48,22,.45)";g.lineWidth=.7;
        for(const v of [-.23,.11,.32]){g.beginPath();g.moveTo(-d.l*.46,d.h*v);g.bezierCurveTo(-d.l*.16,d.h*(v-.12),d.l*.1,d.h*(v+.15),d.l*.46,d.h*(v-.02));g.stroke();}
        if(d.type!=="eclat"){g.beginPath();g.ellipse(-d.l*.12,.6,3.5,1.25,-.05,0,Math.PI*2);g.stroke();g.beginPath();g.ellipse(-d.l*.12,.6,1.6,.45,0,0,Math.PI*2);g.stroke();}
      }
      g.restore();
      // Le bois découvert aux cassures et quelques fibres restent plus clairs.
      g.strokeStyle=boisClair;g.lineWidth=.9;g.beginPath();g.moveTo(-d.l*.5+5,-d.h*.45);g.lineTo(-d.l*.5+9,-.5);g.moveTo(d.l*.5-7,-d.h*.4);g.lineTo(d.l*.5-10,1);g.stroke();
      if(d.type==="coque"){
        g.save();g.translate(8,2);g.scale(1,.84);g.fillStyle="#D9A34C";g.strokeStyle="#745020";g.lineWidth=1;g.beginPath();g.arc(0,0,8,0,Math.PI*2);g.fill();g.stroke();
        g.fillStyle=f.palette.eau;g.beginPath();g.arc(0,0,5.7,0,Math.PI*2);g.fill();g.strokeStyle="#E9FCFA";g.lineWidth=1.2;g.beginPath();g.arc(0,0,4.5,Math.PI*1.06,Math.PI*1.62);g.stroke();
        g.fillStyle="#70502F";for(const a of [0,Math.PI*.5,Math.PI,Math.PI*1.5]){g.beginPath();g.arc(Math.cos(a)*6.8,Math.sin(a)*6.8,.75,0,Math.PI*2);g.fill();}g.restore();
      }else if(d.type==="mat"){
        // Trois tours de cordage identifient un bout du mât brisé.
        for(const offset of [-3,0,3]){g.strokeStyle="#4E3925";g.lineWidth=3;g.beginPath();g.moveTo(offset-1,-d.h*.43);g.quadraticCurveTo(offset+2,0,offset+1,d.h*.47);g.stroke();g.strokeStyle="#DEC798";g.lineWidth=1.6;g.stroke();}
      }else if(d.l>28){
        for(const nx of [-d.l*.28,d.l*.27]){g.fillStyle="#443F38";g.beginPath();g.ellipse(nx,-d.h*.08,1.5,1.05,0,0,Math.PI*2);g.fill();g.fillStyle="#B8B5A5";g.beginPath();g.arc(nx-.35,-d.h*.08-.3,.5,0,Math.PI*2);g.fill();}
      }
      // Un liseré humide et deux petites traînées d'écume au contact de l'eau.
      g.strokeStyle="rgba(255,242,206,.52)";g.lineWidth=.75;g.beginPath();g.moveTo(-d.l*.38,-d.h*.48);g.quadraticCurveTo(0,-d.h*.64,d.l*.32,-d.h*.5);g.stroke();
      g.strokeStyle=f.palette.ecume;g.globalAlpha=visible*.58;g.lineWidth=1.2;g.lineCap="round";g.beginPath();g.moveTo(-d.l*.46,d.h*.5+4);g.quadraticCurveTo(-d.l*.27,d.h*.65+6,-d.l*.05,d.h*.53+4);g.moveTo(d.l*.23,d.h*.5+4);g.lineTo(d.l*.43,d.h*.47+3);g.stroke();
      g.restore();
    }
  }
  function dessineSurface(g,f){
    if(!f)return;const c=f.palette,s=f.w/300;
    // Anneaux d'écume ancrés à la mer et fragments flottants après le naufrage.
    if(f.presence>.05||f.immersion){g.save();g.globalAlpha=.45;g.strokeStyle=c.ecume;g.lineWidth=2*s;for(let i=0;i<3;i++){const q=f.calme?.45:((f.now/1800+i/3)%1);g.globalAlpha=(1-q)*.42;g.beginPath();g.ellipse(f.x+(i-1)*f.w*.45,f.mer+28*s,f.w*(.12+q*.24),s*(4+q*8),0,0,Math.PI*2);g.stroke();}g.restore();}
    dessineDebris(g,f);
    for(const p of particules){const a=1-p.age/p.vie;g.save();g.translate(p.x,p.y);g.rotate(p.rotation);g.globalAlpha=a;
      if(p.type==="bois"){g.fillStyle="#E5B56D";g.strokeStyle="#714626";g.lineWidth=s;g.beginPath();g.moveTo(-p.taille*1.8,-p.taille*.4);g.lineTo(p.taille*1.6,-p.taille*.2);g.lineTo(p.taille,.55*p.taille);g.lineTo(-p.taille*1.5,.35*p.taille);g.closePath();g.fill();g.stroke();}
      else if(p.type==="fumee"){g.globalAlpha=a*.28;g.fillStyle="#DAE2EB";g.beginPath();g.arc(0,0,p.taille*(1+p.age*.7),0,Math.PI*2);g.fill();}
      else {g.fillStyle=c.ecume;g.beginPath();g.ellipse(0,0,p.taille*.5,p.taille,0,0,Math.PI*2);g.fill();}g.restore();}
  }
  function inspect(){const a=passage||effet;return {...etat,phase:passage?.type||etat.phase,phaseDurable:etat.phase,reducedMotion:reduit.matches,particules:particules.length,animation:a?{type:a.type,elapsed:Math.max(0,temps()-a.debut),duration:a.duree}:null,bateau:dernierCadre?{x:dernierCadre.x,y:dernierCadre.y,w:dernierCadre.w,h:dernierCadre.h,rotation:dernierCadre.rotation,alpha:dernierCadre.alpha,immersion:dernierCadre.immersion}:null,brasVisibles:!!dernierCadre&&dernierCadre.presence>.05};}
  return {active,sync,impact,transition,reset,inspect,frame,dessineDos,dessineDevant,dessineSurface,texture};
})();
window.KrakenMer=KrakenMer;
