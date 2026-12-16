"use strict";

// Coordonnées en largeurs de bateau. La même houle délimite la coque, les
// reflets, les gerbes à la proue et les débris quand la coque a disparu.
const Sillage=(()=>{
  const {sin,cos,PI}=Math;
  const ecume=new Image();
  ecume.src="illustrations/ecume.webp";
  function niveau(i,t) {
    return .008*sin(i*14+t*2.9)+.004*sin(i*27+t*4.3)+.0018*sin(i*72+t*7.5)+.0009*cos(i*110-t*5);
  }
  function limite(g,x,w,vague) {
    g.beginPath();
    g.moveTo(0,0);
    const droite=g.canvas.clientWidth;
    g.lineTo(0,vague(-.8));
    for(let i=-.8;i<.8;i+=.007)g.lineTo(x+i*w,vague(i));
    g.lineTo(droite,vague(.8));g.lineTo(droite,0);g.closePath();g.clip();
  }
  function dessine(g,f,eau,t,proue=.335,poupe=-.31){
    const {x,w,alpha,immersion=0,coup=0}=f;
    const visible=alpha*(1-Math.min(1,immersion*2.5));
    if(visible<=0 || !w)return;
    const force=.55+.23*sin(t*3.1)+.16*cos(t*5.2)+coup*.6;
    g.save();
    g.translate(x,eau);g.scale(w,w);
    // Ombre de contact sous la quille, plus diffuse du côté de la poupe.
    g.save();g.scale(1,.15);
    const ombre=g.createRadialGradient(0,.01,0,0,.01,.46);
    ombre.addColorStop(0,"#031e49c2");ombre.addColorStop(.63,"#032e5495");ombre.addColorStop(1,"#08364c00");
    g.globalAlpha=visible;g.fillStyle=ombre;g.fillRect(-.46,0,.92,.56);
    g.restore();
    // Remous secondaires. Chaque crête se détache du bateau, file vers
    // l'arrière et se résorbe. Les crêtes se recouvrent sans saut de cycle.
    function crete(i,y,l,h,a) {
      if(!ecume.naturalWidth)return;
      g.globalAlpha=a*visible;
      g.drawImage(ecume,i-l*.91,y-.85*h,l,h);
    }
    for(let j=0;j<9;j++){
      const avant=j<5;
      const p=(j*.61803399+t*(avant?.63:.45))%1;
      const vie=sin(p*PI);
      const i=(avant?proue:poupe)-p*(avant?.57:.44);
      const y=niveau(i,t)*.67+.008+.032*p;
      crete(i,y,.17+.28*p,(.011+.028*(1-p))*(1+.2*sin(t*5+j)),vie*(avant?.69:.58));
    }
    // La vague d'étrave est plus haute que le sillage de la poupe.
    const nez=niveau(proue,t),queue=niveau(poupe,t);
    crete(poupe+.04,queue+.016,.46,.046+.014*sin(t*3),.82);
    crete(proue+.018,nez+.02,.38,.064+.057*force,.97);
    crete(proue-.023,nez+.016,.28,.044+.022*cos(t*3.8),.9);
    // Des gouttes individuelles suivent des trajectoires balistiques.
    for(let j=0;j<125;j++){
      const avant=j%4!==0, graine=(j*.75487766)%1;
      const p=(j*.61803399+t*(1.15+.68*graine))%1;
      const origine=(avant?proue:poupe)+.037*sin(j*91);
      const i=origine+p*((avant?.105:-.12)*cos(j*87)-p*.056);
      const hauteur=(avant?.044+.06*force:.039)*(.33+.81*graine);
      const y=niveau(origine,t)-hauteur*4*p*(1-p)+.014*p;
      const r=.00055+.0023*((j*.48316)%1)**2;
      g.globalAlpha=visible*sin(p*PI)*.91;
      g.fillStyle=j%4?"#faffff":"#abf5ff";
      g.beginPath();g.ellipse(i,y,r,r*(1+.67*Math.abs(2*p-1)),p-.5,0,2*PI);g.fill();
    }
    g.restore();
  }
  return {ecume,niveau,limite,dessine};
})();
