"use strict";

// Le même repère sert aux bras, au visage et au ressac. La surface de
// l'eau passe par (0,0), le bateau mesure 1 000 unités de la poupe à la proue.
const Kraken = (() => {
  const tete = new Image();
  tete.src = "illustrations/monstre.webp";
  const {sin,cos,PI} = Math;
  const doux = x => { x=Math.min(1,Math.max(0,x)); return x*x*(3-2*x); };
  function ovale(g,c,x,y,rx,ry=rx) {
    g.fillStyle=c; g.beginPath(); g.ellipse(x,y,rx,ry,0,0,2*PI); g.fill();
  }
  function degrade(g, couleurs) {
    couleurs.forEach((c,i)=>g.addColorStop(i/(couleurs.length-1),c));
    return g;
  }

  // La lèvre, le creux et le reflet humide sont les mêmes sur chaque ventouse.
  const ventouse = document.createElement("canvas");
  ventouse.width=ventouse.height=96;
  {
    const g=ventouse.getContext("2d");
    g.translate(48,48);
    ovale(g,"#2c043f99",0,3,44);
    ovale(g,degrade(g.createLinearGradient(-24,-40,24,40),
      ["#ffe195","#ff9c6d","#ff826f","#ab2156","#e24f77"]),0,0,41);
    ovale(g,degrade(g.createLinearGradient(0,-24,0,22),
      ["#7d1047","#b9204c","#f36551","#ffc779"]),0,0,25);
    ovale(g,"#811541bb",-1,-3,10,9);
    ovale(g,"#fff9de",-11,-31,10,3.8);
    ovale(g,"#fff2c2",5,-32,4);
  }

  // Deux ou trois courbes de Bézier raccordées. Calculer le rayon et placer
  // les ventouses selon la longueur parcourue évite de les tasser dans les plis.
  function colonne(trace,diametre,sens) {
    const points=[];
    let longueur=0;
    for(let i=0;i<trace.length-2;i+=6) {
      const [x0,y0,x1,y1,x2,y2,x3,y3]=trace.slice(i,i+8);
      for(let j=i?1:0;j<=20;j++){
        const t=j/20,u=1-t;
        const x=u*u*u*x0+3*t*u*u*x1+3*t*t*u*x2+t*t*t*x3;
        const y=u*u*u*y0+3*t*u*u*y1+3*t*t*u*y2+t*t*t*y3;
        const a=points.at(-1);
        if(a) longueur+=Math.hypot(x-a.x,y-a.y);
        points.push({x,y,d:longueur});
      }
    }
    for(let i=0;i<points.length;i++){
      const p=points[i], a=points[i-1]||p, b=points[i+1]||p;
      const dx=b.x-a.x,dy=b.y-a.y;
      const r=diametre*.5*Math.pow(1-p.d/longueur,.67)+1.8;
      const k=r*sens/(Math.hypot(dx,dy)||1);
      Object.assign(p,{nx:-dy*k,ny:dx*k,r,pli:.12*sin(10*p.d/longueur)});
    }
    return points;
  }

  // Le dégradé suit la torsion du bras. Les couleurs sont précalculées
  // une seule fois, depuis le bord éclairé jusqu'au dessous des ventouses.
  const reflets=[];
  const teintes=[
    [-1,0x19113b],[-.96,0x4083ec],[-.91,0x6559bd],[-.72,0x211452],[-.5,0x30105c],
    [-.2,0x652288],[.04,0xa83799],[.23,0xe275bf],[.3,0x60205f],[.55,0xd53573],
    [.72,0xeb5886],[.94,0x681353],[1,0x311342]
  ];
  for(let i=1;i<teintes.length;i++) {
    const [a,c]=teintes[i-1],[b,d]=teintes[i], n=Math.ceil((b-a)*23);
    for(let j=0;j<n;j++) {
      const u=j/n;
      const rvb=[16,8,0].map(k=>Math.round((c>>k&255)*(1-u)+(d>>k&255)*u));
      reflets.push([a+(b-a)*u,Math.min(1,a+(b-a)*(j+2)/n),"rgb("+rvb+")"]);
    }
  }
  reflets.push([-.98,-.95,"#5bd5ff"],[.21,.25,"#ffe7f5a1"]);
  function bras(g,trace,diametre,sens) {
    const points=colonne(trace,diametre,sens);
    for(const [a,b,c] of reflets){
      g.fillStyle=c;g.beginPath();
      for(const p of points){
        const k=a+p.pli*(1-a*a);
        g.lineTo(p.x+p.nx*k,p.y+p.ny*k);
      }
      for(let i=points.length-1;i>=0;i--){
        const p=points[i],k=b+p.pli*(1-b*b);
        g.lineTo(p.x+p.nx*k,p.y+p.ny*k);
      }
      g.closePath();g.fill();
    }
    // Garder les ventouses sur les mêmes portions du bras quand il se tend.
    // Leur position est interpolée entre deux points de la courbe.
    const longueur=points.at(-1).d;
    let segment=1;
    for(let i=0;i<19;i++) {
      const d=longueur*(1-(1-i/21)**1.87);
      while(points[segment].d<d) segment++;
      const a=points[segment-1],b=points[segment],t=(d-a.d)/(b.d-a.d);
      const interp=(v,w)=>v+(w-v)*t;
      const nx=interp(a.nx,b.nx),ny=interp(a.ny,b.ny),r=interp(a.r,b.r);
      const k=.66+interp(a.pli,b.pli)*.55;
      g.save();
      g.translate(interp(a.x,b.x)+nx*k,interp(a.y,b.y)+ny*k);
      g.rotate(Math.atan2(ny,nx));
      g.drawImage(ventouse,-r*.34,-r*.49,r*.68,r*.98);
      g.restore();
    }
    for(const [i,p] of points.entries()) {
      if(p.r<6)break;
      // Les taches lumineuses sont attachées à la peau, même pendant le coup.
      const k=-.48+.18*sin(12.74*i);
      const x=p.x+p.nx*k,y=p.y+p.ny*k;
      if(i%6<3) {
        const r=p.r*(i%6===1?.1:.05);
        ovale(g,"#2975f977",x,y,r*1.7);
        ovale(g,"#60fff6",x,y,r);
        ovale(g,"#f1ffff",x-r*.25,y-r*.25,r*.35);
      }
      if(i%4===0) {
        const x=p.x+p.nx*.04, y=p.y+p.ny*.04;
        ovale(g,"#49135582",x,y,p.r*.099,p.r*.075);
        ovale(g,"#ffedfee0",x,y-p.r*.049,p.r*.045,p.r*.023);
      }
    }
  }

  // Choisir le côté le plus dégagé, même au départ et à l'arrivée.
  // Les bras amorcent le coup avant que la coque ne bascule à 620 ms.
  function pose(f,eau,t) {
    const {w,W,ancre,immersion,coque,calme}=f;
    const sens=ancre>=W/2?1:-1;
    const place=1000*Math.max(ancre,W-ancre)/w;
    const large=Math.min(1,(place-432)/900);
    const brasLoin=Math.min(1,1000*Math.min(ancre,W-ancre)/w/1060);
    const montee=calme?1:doux((t-.05)/.49);
    const fin=coque===0?doux((immersion-.47)/.51):0;
    if(!montee || fin===1) return null;
    const souffle=calme?0:sin(t*2.7);
    const recul=calme?0:doux((t-1.6)/1.25);
    const frappe=calme?.7:doux((t-.29)/.32)*(1-doux((t-.71)/.69));
    const taille=large*880;
    const hauteur=.812+.018*souffle-.018*frappe-.148*recul;
    const niveau=taille*(hauteur*montee-1.08*fin-.06*(1-montee));
    // Les grands bras percent la surface avant la tête. Le bras qui fouette
    // la coque arrive en dernier et reste dressé plus longtemps à chaque coup.
    const baisse=calme?0:890*fin+recul*(75+65*coque);
    const fond=baisse+(calme?0:735*(1-doux((t-.05)/.33)));
    const prise=baisse+(calme?0:430*(1-doux((t-.14)/.32)));
    const centre=-Math.min(place-taille*.5-29,546+taille*.45)+20*frappe+10*souffle;
    const repli=Math.max(0,825-(place+centre)/large);
    return {x:ancre,eau,s:w/1000,sens,t,taille,niveau,fond,prise,large,brasLoin,
      centre,repli,frappe,calme,
      vague:montee*(1-fin),coup:f.coup,immersion};
  }
  function repere(g,p) {
    g.save();
    g.translate(p.x,p.eau);
    g.scale(p.s*p.sens,p.s);
  }
  function derriere(g,p) {
    const {t,centre,taille,niveau,brasLoin,large,fond,frappe}=p;
    const a=sin(2.4*t),b=sin(2*t+.9);
    repere(g,p);
    g.save();
    g.translate(0,fond);
    // Un bras enroulé de chaque côté de la baie, à des profondeurs différentes.
    g.save();g.scale(brasLoin,1);
    bras(g,[530,175,565,-120,820+75*a,-230,735+44*a,-480,
      675+42*a,-674,428,-721+45*b,404,-554+30*b,
      391,-472+30*b,499,-441,535,-510],184,-1);
    bras(g,[645,140,935,98,760,-268,914,-321+38*b,
      1040,-366+38*b,1080,-212,986,-215],130,1);
    g.restore();
    g.save();
    // Sur un écran étroit, le dernier bras se replie derrière la nageoire.
    const h=p.repli*.61;
    g.translate(centre+large*p.repli,0);g.scale(large,1);
    bras(g,[-237,194,-547,-40,-531,-118-h,-547+35*b,-366-h,
      -558+35*b,-532-h,-724+40*a,-543-h,-737+40*a,-396-h,
      -741+40*a,-333-h,-662+40*a,-322-h,-642+40*a,-359-h],168,1);
    g.restore();
    g.restore();
    if(tete.naturalWidth) {
      g.translate(centre,-niveau+taille*.64);
      g.rotate(.028*a+.073*frappe);
      g.drawImage(tete,-taille*.5,-taille*.64,taille,taille);
      // L'éclat des yeux monte avec l'effort.
      g.scale(taille,taille);
      g.globalCompositeOperation="lighter";
      g.globalAlpha=.12+.48*frappe;
      for(const [x,y,r] of [[.055,-.145,.109],[.289,-.129,.076]]) {
        const lueur=degrade(g.createRadialGradient(x,y,0,x,y,r),
          ["#ff9700","#ff650073","#ff480000"]);
        ovale(g,lueur,x,y,r);
      }
    }
    g.restore();
  }

  function devant(g,p) {
    const {t,prise,frappe:k,brasLoin,immersion}=p;
    const a=sin(t*2.3),b=sin(t*2.9);
    repere(g,p);
    g.translate(0,prise);
    // La prise suit la coque au début de l'immersion.
    const bas=90*Math.min(1,immersion*2);
    bras(g,[-573,177,-570,-10,-444,16,-333,-144+bas,
      -254,-257+bas+18*a,-110,-218+bas,-154,-117+bas,
      -180,-57+bas,-252,-94+bas,-229,-135+bas],149,1);
    // L'extrémité fouette la proue, puis se retire dans une boucle.
    const dx=490+105*brasLoin;
    const coude=dx-61+40*b-159*k;
    const bout=(dx-121)*(1-k)+210*k;
    bras(g,[dx+145,123,dx-55,-44,dx+128+45*b,-318+203*k,coude,-383+264*k,
      coude-138,-430+291*k,bout-122,-223+120*k,bout,-196+125*k,
      bout+51,-185+126*k,bout+76,-224+141*k,bout+76,-249+134*k],182,-1);
    g.restore();
  }

  // Les gouttelettes suivent une trajectoire balistique. Leur position est
  // fonction du temps, donc stable si l'on suspend ou redimensionne la vue.
  function ecume(g,p,x,rayon,energie) {
    const {t,vague}=p;
    g.save();
    g.translate(x,0);
    g.globalAlpha=vague;
    ovale(g,"#061e5180",0,6,rayon,22);
    const surface=degrade(g.createLinearGradient(0,-43,0,32),
      ["#e6ffff","#40ebe8","#008aa7","#064e7300"]);
    const crete=d=>(1-d*d)*(
      12+6*cos(d*14+t*4)+13*sin(d*8-t*3)**4+5*sin(d*74+t*8)
      +energie*65*(sin(4.4*d)**6+.12));
    g.beginPath();
    for(let i=0;i<=120;i++) g.lineTo(rayon*(i/60-1),-crete(i/60-1));
    g.quadraticCurveTo(0,66,-rayon,0);
    g.fillStyle=surface;g.fill();
    g.lineCap="round";
    for(let i=0;i<172;i++) {
      const d=2*(i*.618034%1)-1;
      const r=1-d*d, cycle=(t*(.68+.043*(i%9))+i*.394)%1;
      const u=d*rayon;
      const y=2-crete(d)+6*sin(i*452+t*6);
      if(i%3){
        const k=1+(1+cos(7*i+t*3))*r*6;
        ovale(g,i%2?"#dbffffb8":"#93efffab",u,y,k*1.65,k*.7);
        ovale(g,"#f7ffffde",u-2,y-k*.31,k*.83,k*.46);
        if(i%5===1) {
          g.strokeStyle="#9cedf6a0"; g.lineWidth=1.6;
          g.beginPath();g.moveTo(u,y);g.quadraticCurveTo(u-10,y+13,u-45,y+16);g.stroke();
        }
      }else{
        const h=(39+energie*152)*(.4+.6*sin(19*i)**2);
        const py=y-h*4*cycle*(1-cycle);
        const px=u+cycle*d*(40+energie*140),b=(1-cycle)*(4+8*energie);
        ovale(g,"#8ff5ffd6",px,py,b*.69,b);
        ovale(g,"#f8ffffed",px+1,py-b*.46,b*.43,b*.51);
      }
    }
    g.restore();
  }

  function remous(g,p) {
    repere(g,p);
    const force=p.calme?0:Math.max(0,1-Math.abs(p.t-.55)/.66);
    ecume(g,p,p.centre,p.taille*.59,force);
    ecume(g,p,480+180*p.brasLoin,250,force*.82);
    if(p.coup && !p.calme) {
      const x=180;
      const halo=degrade(g.createRadialGradient(x,-83,1,x,-83,159),
        ["#fffbe6","#ffd44a9c","#fa832300"]);
      g.globalAlpha=p.coup;
      ovale(g,halo,x,-83,160);
      g.translate(x,-83);
      for(let j=0;j<12;j++){
        g.rotate(PI/6);
        const d=(j%3===0?102:62)*(1.55-.55*p.coup);
        g.fillStyle=j%2?"#fffed4":"#ffbd50";
        g.beginPath();g.moveTo(20,0);g.lineTo(d*.56,-7);g.lineTo(d,0);
        g.lineTo(d*.53,6);g.fill();
      }
    }
    g.restore();
  }
  return {tete,pose,derriere,devant,remous};
})();
