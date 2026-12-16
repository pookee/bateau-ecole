"use strict";

const Epave = (() => {
  // De l'arrière-plan au premier plan. Repère de 1 000 unités pour un navire.
  // Le tirant indique la fraction de hauteur qui reste sous la ligne d'eau.
  const morceaux = [
    {id:2,x: 412,y:-59,largeur:230,angle: .46,tirant:.27,sortie:.81},
    {id:1,x:-288,y:-29,largeur:310,angle:-.97,tirant:.26,sortie:.75},
    {id:5,x:-501,y: 38,largeur:170,angle: .64,tirant:.23,sortie:.85},
    {id:0,x:  29,y: 47,largeur:352,angle:-.05,tirant:.23,sortie:.72},
    {id:3,x: 353,y:100,largeur:158,angle: .07,tirant:.29,sortie:.76},
    {id:4,x:-242,y:118,largeur:222,angle: .19,tirant:.25,sortie:.80}
  ];
  let sprites;
  function images() {
    return sprites ??= Array.from({length:6},(_,i)=>{
      const image = new Image();
      image.src = "illustrations/epave/"+i+".webp";
      return image;
    });
  }

  function morceau(g,d,im,t,immersion,vague) {
    const {sin,cos} = Math;
    const p = Math.min(1,(immersion-d.sortie)/.15);
    if (p<=0 || !im.naturalWidth) return;
    const sortie = p*p*(3-2*p);
    const phase = d.id*2.39;
    const w=d.largeur, h=w*im.naturalHeight/im.naturalWidth;
    const x=d.x*(.72+.28*sortie)+16*sin(t*.71+phase);
    const y=d.y+vague(x)+5*sin(t*2.1+phase);
    const roulis=(vague(x+w*.38)-vague(x-w*.38))/w;
    const angle=d.angle+roulis*.75+.048*cos(t*1.9+phase)+(1-sortie)*.26*sin(phase+2);
    // Une pièce remonte à la surface, la dépasse un peu puis se stabilise.
    const ligne=h*((.5-d.tirant)*sortie-.72*(1-sortie)) + 11*sin(Math.PI*sortie);
    const dessine = () => {
      g.save();
      g.translate(0,-ligne);
      g.rotate(angle);
      g.drawImage(im,-w/2,-h/2,w,h);
      g.restore();
    };
    g.save();
    g.translate(x,y);
    g.globalAlpha=sortie;
    g.fillStyle="#00174488";
    g.beginPath();g.ellipse(0,3,w*.51,12,0,0,2*Math.PI);g.fill();
    // Reflet court et discontinu, interrompu par les rides de l'eau.
    g.save();
    g.beginPath();
    for(let i=0;i<5;i++) g.rect(-w*.6,2+i*6+sin(t*3+i),w*1.2,5-i*.73);
    g.clip();
    g.globalAlpha=.23*sortie;
    g.scale(1,-.28);
    dessine();
    g.restore();
    // Le clapot masque réellement le bas de chaque pièce.
    const crete = u => 3.2*sin(17*u+t*4+phase)+1.8*cos(39*u-t*5);
    g.save();
    g.beginPath();
    g.moveTo(-w,-h-w);
    for(let i=-40;i<=40;i++) g.lineTo(w*i/40,crete(i/40));
    g.lineTo(w,-h-w);g.closePath();g.clip();
    dessine();
    g.restore();
    // Petites touches d'écume au contact, plus marquées à la remontée.
    g.lineCap="round";
    for(let i=0;i<26;i++){
      const u=(i*.618034%1-.5)*1.1;
      const crue=sin(t*3+i+phase);
      const v=crete(u)+crue*(3+11*(1-sortie))+i%4;
      g.strokeStyle=i%3?"#a5fffad1":"#27ccdfaa";
      g.lineWidth=2.7+1.6*crue;
      g.beginPath();g.moveTo(u*w,v);g.lineTo(u*w+10+7*crue,v-1);g.stroke();
    }
    g.restore();
  }

  function dessiner(g,f,eau,t,vague) {
    const k=f.w/1000, planche=images();
    const houle=x=>(vague(x/1000)-eau)/k;
    g.save();
    g.translate(f.x,eau);
    g.scale(k,k);
    for(const d of morceaux) morceau(g,d,planche[d.id],t,f.immersion,houle);
    g.restore();
  }
  return {images,dessiner};
})();
