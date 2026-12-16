(()=>{function Hc(i,t,e,n){i.fillStyle="#0674be",i.fillRect(0,0,t,e);for(let s=0;s<e/57+1;s++)for(let r=0;r<t/256+3;r++){let o=r*256-(n*(70+s%5*11)+s*99)%256-130,a=57*s+9*Math.sin(s+r*3+n*1.1);if(i.save(),i.translate(o,a),i.fillStyle=s%3===0?"#0858a7":"#008cce",i.beginPath(),i.moveTo(-42,10),i.quadraticCurveTo(23,-22,96,7),i.quadraticCurveTo(162,27,246,1),i.quadraticCurveTo(208,42,128,26),i.quadraticCurveTo(70,7,-42,10),i.fill(),i.fillStyle="#1fc9e1",i.beginPath(),i.moveTo(20,3),i.quadraticCurveTo(44,-16,122,14),i.quadraticCurveTo(79,6,20,3),i.fill(),(r+2*s)%3===1){i.fillStyle="#d9fff6",i.beginPath(),i.moveTo(72,34),i.bezierCurveTo(161,28,173,55,222,25),i.quadraticCurveTo(205,54,151,46),i.lineTo(174,49),i.fill();let c=2+5*Math.sin(s+r+n*2)**6;i.beginPath();for(let l=0;l<8;l++){let h=l%2?c*.3:c;i.lineTo(78+Math.cos(l*Math.PI/4)*h,24+Math.sin(l*Math.PI/4)*h*1.5)}i.fill()}i.restore()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var eu=0,Gc=1,nu=2;var Ql=1,xc=2,Cn=3,Zn=0,Ie=1,le=2,qn=0,Wi=1,Wc=2,Xc=3,qc=4,iu=5,li=100,su=101,ru=102,ou=103,au=104,cu=200,lu=201,hu=202,uu=203,Qo=204,$o=205,fu=206,du=207,pu=208,mu=209,gu=210,xu=211,_u=212,vu=213,yu=214,Jo=0,Ko=1,jo=2,Zi=3,ta=4,ea=5,na=6,ia=7,_c=0,Mu=1,Su=2,Yn=0,bu=1,wu=2,Eu=3,Tu=4,Au=5,Cu=6,Ru=7;var $l=300,Qi=301,$i=302,sa=303,ra=304,eo=306,pi=1e3,fi=1001,oa=1002,Be=1003,Pu=1004;var Hs=1005;var sn=1006,po=1007;var di=1008;var In=1009,Jl=1010,Kl=1011,bs=1012,vc=1013,mi=1014,gn=1015,Ds=1016,yc=1017,Mc=1018,Ji=1020,jl=35902,th=1021,eh=1022,rn=1023,nh=1024,ih=1025,Xi=1026,Ki=1027,Sc=1028,bc=1029,sh=1030,wc=1031;var Ec=1033,pr=33776,mr=33777,gr=33778,xr=33779,aa=35840,ca=35841,la=35842,ha=35843,ua=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,xa=37811,_a=37812,va=37813,ya=37814,Ma=37815,Sa=37816,ba=37817,wa=37818,Ea=37819,Ta=37820,Aa=37821,_r=36492,Ca=36494,Ra=36495,rh=36283,Pa=36284,Ia=36285,La=36286;var yr=2300,Da=2301,mo=2302,Yc=2400,Zc=2401,Qc=2402;var Iu=3200,Lu=3201;var oh=0,Du=1,Xn="",Pe="srgb",$n="srgb-linear",Tc="display-p3",no="display-p3-linear",Mr="linear",ie="srgb",Sr="rec709",br="p3";var Ai=7680;var $c=519,Uu=512,Nu=513,Fu=514,ah=515,Ou=516,Bu=517,zu=518,ku=519,Jc=35044;var Kc="300 es",Pn=2e3,wr=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var go=Math.PI/180,Ua=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Vu(i,t){return(i%t+t)%t}function xo(i,t,e){return(1-e)*i+e*t}function us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],u=s[6],M=s[1],x=s[4],y=s[7],P=s[2],A=s[5],C=s[8];return r[0]=o*_+a*M+c*P,r[3]=o*p+a*x+c*A,r[6]=o*u+a*y+c*C,r[1]=l*_+h*M+d*P,r[4]=l*p+h*x+d*A,r[7]=l*u+h*y+d*C,r[2]=f*_+m*M+g*P,r[5]=f*p+m*x+g*A,r[8]=f*u+m*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_o.makeScale(t,e)),this}rotate(t){return this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_o=new Vt;function ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=Er("canvas");return i.style.display="block",i}var jc={};function vr(i){i in jc||(jc[i]=!0,console.warn(i))}function Gu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var tl=new Vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),el=new Vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fs={[$n]:{transfer:Mr,primaries:Sr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Pe]:{transfer:ie,primaries:Sr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[no]:{transfer:Mr,primaries:br,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(el),fromReference:i=>i.applyMatrix3(tl)},[Tc]:{transfer:ie,primaries:br,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(el),fromReference:i=>i.applyMatrix3(tl).convertLinearToSRGB()}},qu=new Set([$n,no]),Kt={enabled:!0,_workingColorSpace:$n,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!qu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=fs[t].toReference,s=fs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return fs[i].primaries},getTransfer:function(i){return i===Xn?Mr:fs[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(fs[t].luminanceCoefficients)}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ci,Na=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Er("canvas")),Ci.width=t.width,Ci.height=t.height;let n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yu=0,Tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yo(s[o].image)):r.push(yo(s[o]))}else r=yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zu=0,ze=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=sn,o=di,a=rn,c=In,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=rs(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=$l;ze.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],g=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(m+1)/2,P=(u+1)/2,A=(h+f)/4,C=(d+_)/4,N=(g+p)/4;return x>y&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=C/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=N/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=N/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Tr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==m||h!==g){let p=1-a,u=c*f+l*m+h*g+d*_,M=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let P=Math.sqrt(x),A=Math.atan2(P,u*M);p=Math.sin(p*A)/P,a=Math.sin(a*A)/P}let y=a*M;if(c=c*p+f*y,l=l*p+m*y,h=h*p+g*y,d=d*p+_*y,p===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*m-l*f,t[e+1]=c*g+h*f+l*d-a*m,t[e+2]=l*g+h*m+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d+f*m*g;break;case"YZX":this._x=f*h*d+l*m*g,this._y=l*m*d+f*h*g,this._z=l*h*g-f*m*d,this._w=l*h*d-f*m*g;break;case"XZY":this._x=f*h*d-l*m*g,this._y=l*m*d-f*h*g,this._z=l*h*g+f*m*d,this._w=l*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mo.copy(this).projectOnVector(t),this.sub(Mo)}reflect(t){return this.sub(Mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new j,nl=new xn,Dn=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Ws.subVectors(this.max,ds),Ri.subVectors(t.a,ds),Pi.subVectors(t.b,ds),Ii.subVectors(t.c,ds),zn.subVectors(Pi,Ri),kn.subVectors(Ii,Pi),ni.subVectors(Ri,Ii);let e=[0,-zn.z,zn.y,0,-kn.z,kn.y,0,-ni.z,ni.y,zn.z,0,-zn.x,kn.z,0,-kn.x,ni.z,0,-ni.x,-zn.y,zn.x,0,-kn.y,kn.x,0,-ni.y,ni.x,0];return!So(e,Ri,Pi,Ii,Ws)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Ri,Pi,Ii,Ws))?!1:(Xs.crossVectors(zn,kn),e=[Xs.x,Xs.y,Xs.z],So(e,Ri,Pi,Ii,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Sn=[new j,new j,new j,new j,new j,new j,new j,new j],tn=new j,Gs=new Dn,Ri=new j,Pi=new j,Ii=new j,zn=new j,kn=new j,ni=new j,ds=new j,Ws=new j,Xs=new j,ii=new j;function So(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);let a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Qu=new Dn,ps=new j,bo=new j,gi=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(bo)),this.expandByPoint(ps.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new j,wo=new j,qs=new j,Vn=new j,Eo=new j,Ys=new j,To=new j,Ba=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wo.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(wo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qs),a=Vn.dot(this.direction),c=-Vn.dot(qs),l=Vn.lengthSq(),h=Math.abs(1-o*o),d,f,m,g;if(h>0)if(d=o*c-a,f=o*a-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wo).addScaledVector(qs,f),m}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){Eo.subVectors(e,t),Ys.subVectors(n,t),To.crossVectors(Eo,Ys);let o=this.direction.dot(To),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);let c=a*this.direction.dot(Ys.crossVectors(Vn,Ys));if(c<0)return null;let l=a*this.direction.dot(Eo.cross(Vn));if(l<0||c+l>o)return null;let h=-a*Vn.dot(To);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,m,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,m,g,_,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f+_*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,g=l*h,_=l*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=o*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,Ju)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Hn.crossVectors(n,Ge),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Hn.crossVectors(n,Ge)),Hn.normalize(),Zs.crossVectors(Ge,Hn),s[0]=Hn.x,s[4]=Zs.x,s[8]=Ge.x,s[1]=Hn.y,s[5]=Zs.y,s[9]=Ge.y,s[2]=Hn.z,s[6]=Zs.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],M=n[3],x=n[7],y=n[11],P=n[15],A=s[0],C=s[4],N=s[8],Q=s[12],v=s[1],b=s[5],F=s[9],k=s[13],q=s[2],st=s[6],V=s[10],K=s[14],z=s[3],at=s[7],ct=s[11],ut=s[15];return r[0]=o*A+a*v+c*q+l*z,r[4]=o*C+a*b+c*st+l*at,r[8]=o*N+a*F+c*V+l*ct,r[12]=o*Q+a*k+c*K+l*ut,r[1]=h*A+d*v+f*q+m*z,r[5]=h*C+d*b+f*st+m*at,r[9]=h*N+d*F+f*V+m*ct,r[13]=h*Q+d*k+f*K+m*ut,r[2]=g*A+_*v+p*q+u*z,r[6]=g*C+_*b+p*st+u*at,r[10]=g*N+_*F+p*V+u*ct,r[14]=g*Q+_*k+p*K+u*ut,r[3]=M*A+x*v+y*q+P*z,r[7]=M*C+x*b+y*st+P*at,r[11]=M*N+x*F+y*V+P*ct,r[15]=M*Q+x*k+y*K+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],u=t[15];return g*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*m-n*c*m)+_*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],u=t[15],M=d*p*l-_*f*l+_*c*m-a*p*m-d*c*u+a*f*u,x=g*f*l-h*p*l-g*c*m+o*p*m+h*c*u-o*f*u,y=h*_*l-g*d*l+g*a*m-o*_*m-h*a*u+o*d*u,P=g*d*c-h*_*c-g*a*f+o*_*f+h*a*p-o*d*p,A=e*M+n*x+s*y+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=M*C,t[1]=(_*f*r-d*p*r-_*s*m+n*p*m+d*s*u-n*f*u)*C,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*u+n*c*u)*C,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*m-n*c*m)*C,t[4]=x*C,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*u+e*f*u)*C,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*u-e*c*u)*C,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*C,t[8]=y*C,t[9]=(g*d*r-h*_*r-g*n*m+e*_*m+h*n*u-e*d*u)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*m-e*a*m)*C,t[12]=P*C,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*p+e*d*p)*C,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*C,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,m=r*h,g=r*d,_=o*h,p=o*d,u=a*d,M=c*l,x=c*h,y=c*d,P=n.x,A=n.y,C=n.z;return s[0]=(1-(_+u))*P,s[1]=(m+y)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(m-y)*A,s[5]=(1-(f+u))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(g+x)*C,s[9]=(p-M)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);let l=1/r,h=1/o,d=1/a;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(a===Pn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,m=(n+s)*h,g,_;if(a===Pn)g=(o+r)*d,_=-2*d;else if(a===wr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new j,en=new se,$u=new j(0,0,0),Ju=new j(1,1,1),Hn=new j,Zs=new j,Ge=new j,il=new se,sl=new xn,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ku=0,rl=new j,Di=new xn,wn=new se,Qs=new j,ms=new j,ju=new j,tf=new xn,ol=new j(1,0,0),al=new j(0,1,0),cl=new j(0,0,1),ll={type:"added"},ef={type:"removed"},Ui={type:"childadded",child:null},Ao={type:"childremoved",child:null},Ae=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new _n,n=new xn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Vt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(cl,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ms,Qs,this.up):wn.lookAt(Qs,ms,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(wn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ll),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ef),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ll),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new j(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new j,En=new j,Co=new j,Tn=new j,Ni=new j,Fi=new j,hl=new j,Ro=new j,Po=new j,Io=new j,Lo=new he,Do=new he,Uo=new he,hi=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),En.subVectors(n,e),Co.subVectors(t,e);let o=nn.dot(nn),a=nn.dot(En),c=nn.dot(Co),l=En.dot(En),h=En.dot(Co),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lo.setScalar(0),Do.setScalar(0),Uo.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),Uo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Do,r.y),o.addScaledVector(Uo,r.z),o}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),En.subVectors(t,e),nn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),nn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),Ro.subVectors(t,n);let c=Ni.dot(Ro),l=Fi.dot(Ro);if(c<=0&&l<=0)return e.copy(n);Po.subVectors(t,s);let h=Ni.dot(Po),d=Fi.dot(Po);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ni,o);Io.subVectors(t,r);let m=Ni.dot(Io),g=Fi.dot(Io);if(g>=0&&m<=g)return e.copy(r);let _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fi,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return hl.subVectors(r,s),a=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(hl,a);let u=1/(p+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=Vu(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=No(o,r,t+1/3),this.g=No(o,r,t),this.b=No(o,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Kt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Ee(Re.r*255,0,255))*65536+Math.round(Ee(Re.g*255,0,255))*256+Math.round(Ee(Re.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Pe){Kt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL($s);let n=xo(Gn.h,$s.h,e),s=xo(Gn.s,$s.s,e),r=xo(Gn.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Wt;Wt.NAMES=lh;var nf=0,xi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Wi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=$o,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qe=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new j,Js=new _t,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var Rr=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},sf=0,Je=new se,Fo=new Ae,Oi=new j,We=new Dn,gs=new Dn,ye=new j,ee=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?Pr:Rr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(We.min,gs.min),We.expandByPoint(ye),ye.addVectors(We.max,gs.max),We.expandByPoint(ye)):(We.expandByPoint(gs.min),We.expandByPoint(gs.max))}We.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ye.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(t,l),ye.add(Oi)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new j,c[N]=new j;let l=new j,h=new j,d=new j,f=new _t,m=new _t,g=new _t,_=new j,p=new j;function u(N,Q,v){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,Q),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,Q),g.fromBufferAttribute(r,v),h.sub(l),d.sub(l),m.sub(f),g.sub(f);let b=1/(m.x*g.y-g.x*m.y);isFinite(b)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(b),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(b),a[N].add(_),a[Q].add(_),a[v].add(_),c[N].add(p),c[Q].add(p),c[v].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,Q=M.length;N<Q;++N){let v=M[N],b=v.start,F=v.count;for(let k=b,q=b+F;k<q;k+=3)u(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let x=new j,y=new j,P=new j,A=new j;function C(N){P.fromBufferAttribute(s,N),A.copy(P);let Q=a[N];x.copy(Q),x.sub(P.multiplyScalar(P.dot(Q))).normalize(),y.crossVectors(A,Q);let b=y.dot(c[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,b)}for(let N=0,Q=M.length;N<Q;++N){let v=M[N],b=v.start,F=v.count;for(let k=b,q=b+F;k<q;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,h=new j,d=new j;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*h;for(let u=0;u<h;u++)f[g++]=l[m++]}return new Te(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ul=new se,si=new Ba,Ks=new gi,fl=new j,js=new j,tr=new j,er=new j,Oo=new j,nr=new j,dl=new j,ir=new j,Qt=class extends Ae{constructor(t=new ee,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Oo.fromBufferAttribute(d,t),o?nr.addScaledVector(Oo,h):nr.addScaledVector(Oo.sub(e),h))}e.add(nr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Ks.containsPoint(si.origin)===!1&&(si.intersectSphere(Ks,fl)===null||si.origin.distanceToSquared(fl)>(t.far-t.near)**2))&&(ul.copy(r).invert(),si.copy(t.ray).applyMatrix4(ul),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=o[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,P=x;y<P;y+=3){let A=a.getX(y),C=a.getX(y+1),N=a.getX(y+2);s=sr(this,u,t,n,l,h,d,A,C,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let M=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);s=sr(this,o,t,n,l,h,d,M,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=o[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=M,P=x;y<P;y+=3){let A=y,C=y+1,N=y+2;s=sr(this,u,t,n,l,h,d,A,C,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let M=p,x=p+1,y=p+2;s=sr(this,o,t,n,l,h,d,M,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rf(i,t,e,n,s,r,o,a){let c;if(t.side===Ie?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zn,a),c===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ir);return l<e.near||l>e.far?null:{distance:l,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,js),i.getVertexPosition(c,tr),i.getVertexPosition(l,er);let h=rf(i,t,e,n,js,tr,er,dl);if(h){let d=new j;hi.getBarycoord(dl,js,tr,er,d),s&&(h.uv=hi.getInterpolatedAttribute(s,a,c,l,d,new _t)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,c,l,d,new _t)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,c,l,d,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new j,materialIndex:0};hi.getNormal(js,tr,er,f.normal),h.face=f,h.barycoord=d}return h}var Ue=class i extends ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function g(_,p,u,M,x,y,P,A,C,N,Q){let v=y/C,b=P/N,F=y/2,k=P/2,q=A/2,st=C+1,V=N+1,K=0,z=0,at=new j;for(let ct=0;ct<V;ct++){let ut=ct*b-k;for(let yt=0;yt<st;yt++){let St=yt*v-F;at[_]=St*M,at[p]=ut*x,at[u]=q,l.push(at.x,at.y,at.z),at[_]=0,at[p]=0,at[u]=A>0?1:-1,h.push(at.x,at.y,at.z),d.push(yt/C),d.push(1-ct/N),K+=1}}for(let ct=0;ct<N;ct++)for(let ut=0;ut<C;ut++){let yt=f+ut+st*ct,St=f+ut+st*(ct+1),B=f+(ut+1)+st*(ct+1),O=f+(ut+1)+st*ct;c.push(yt,St,O),c.push(St,B,O),z+=6}a.addGroup(m,z,Q),m+=z,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var af={clone:ji,merge:Le},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ir=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wn=new j,pl=new _t,ml=new _t,De=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,zi=1,za=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new De(Bi,zi,t,e);r.layers=this.layers,this.add(r);let o=new De(Bi,zi,t,e);o.layers=this.layers,this.add(o);let a=new De(Bi,zi,t,e);a.layers=this.layers,this.add(a);let c=new De(Bi,zi,t,e);c.layers=this.layers,this.add(c);let l=new De(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lr=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ue(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:qn});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===di&&(e.minFilter=sn),new za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=new j,hf=new j,uf=new Vt,Rn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||uf.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new gi,rr=new j,ws=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],M=s[13],x=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,p-m,y-u).normalize(),n[1].setComponents(c+r,f+l,p+m,y+u).normalize(),n[2].setComponents(c+o,f+h,p+g,y+M).normalize(),n[3].setComponents(c-o,f-h,p-g,y-M).normalize(),n[4].setComponents(c-a,f-d,p-_,y-x).normalize(),e===Pn)n[5].setComponents(c+a,f+d,p+_,y+x).normalize();else if(e===wr)n[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ff(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<d.length;m++){let g=d[f],_=d[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let _=d[m];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var an=class i extends ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){let M=u*f-o;for(let x=0;x<l;x++){let y=x*d-r;g.push(y,-M,0),_.push(0,0,1),p.push(x/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<a;M++){let x=M+l*u,y=M+l*(u+1),P=M+1+l*(u+1),A=M+1+l*u;m.push(x,y,A),m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Af=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ff=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ip=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Np=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Op=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:df,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:_f,aomap_fragment:vf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Ef,iridescence_fragment:Tf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:If,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Nf,common:Ff,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:rd,envmap_vertex:Qf,fog_vertex:$f,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:od,lights_toon_pars_fragment:ad,lights_phong_fragment:cd,lights_phong_pars_fragment:ld,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:_d,map_fragment:vd,map_pars_fragment:yd,map_particle_fragment:Md,map_particle_pars_fragment:Sd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:wd,morphinstance_vertex:Ed,morphcolor_vertex:Td,morphnormal_vertex:Ad,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Pd,normal_fragment_maps:Id,normal_pars_fragment:Ld,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Vd,premultiplied_alpha_fragment:Hd,project_vertex:Gd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:Zd,shadowmap_pars_vertex:Qd,shadowmap_vertex:$d,shadowmask_pars_fragment:Jd,skinbase_vertex:Kd,skinning_pars_vertex:jd,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:op,transmission_pars_fragment:ap,uv_pars_fragment:cp,uv_pars_vertex:lp,uv_vertex:hp,worldpos_vertex:up,background_vert:fp,background_frag:dp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:xp,depth_vert:_p,depth_frag:vp,distanceRGBA_vert:yp,distanceRGBA_frag:Mp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:wp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Cp,meshlambert_frag:Rp,meshmatcap_vert:Pp,meshmatcap_frag:Ip,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Vp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Xp},At={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},mn={basic:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Le([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Le([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Le([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Le([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Le([At.points,At.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Le([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Le([At.common,At.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Le([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Le([At.sprite,At.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Le([At.common,At.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Le([At.lights,At.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};mn.physical={uniforms:Le([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var or={r:0,b:0,g:0},oi=new _n,qp=new se;function Yp(i,t,e,n,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1,y=g(M);y===null?u(a,c):y&&y.isColor&&(u(y,1),x=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===eo)?(h===void 0&&(h=new Qt(new Ue(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ji(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(x.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(oi)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ie,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qt(new an(2,2),new Ne({name:"BackgroundMaterial",uniforms:ji(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function u(M,x){M.getRGB(or,hh(i)),n.buffers.color.setClear(or.r,or.g,or.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,u(a,c)},render:_,addToRenderList:p}}function Zp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,b,F,k,q){let st=!1,V=d(k,F,b);r!==V&&(r=V,l(r.object)),st=m(v,k,F,q),st&&g(v,k,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,y(v,b,F,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,b,F){let k=F.wireframe===!0,q=n[v.id];q===void 0&&(q={},n[v.id]=q);let st=q[b.id];st===void 0&&(st={},q[b.id]=st);let V=st[k];return V===void 0&&(V=f(c()),st[k]=V),V}function f(v){let b=[],F=[],k=[];for(let q=0;q<e;q++)b[q]=0,F[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:F,attributeDivisors:k,object:v,attributes:{},index:null}}function m(v,b,F,k){let q=r.attributes,st=b.attributes,V=0,K=F.getAttributes();for(let z in K)if(K[z].location>=0){let ct=q[z],ut=st[z];if(ut===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ut=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ut=v.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(v,b,F,k){let q={},st=b.attributes,V=0,K=F.getAttributes();for(let z in K)if(K[z].location>=0){let ct=st[z];ct===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),q[z]=ut,V++}r.attributes=q,r.attributesNum=V,r.index=k}function _(){let v=r.newAttributes;for(let b=0,F=v.length;b<F;b++)v[b]=0}function p(v){u(v,0)}function u(v,b){let F=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;F[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),q[v]!==b&&(i.vertexAttribDivisor(v,b),q[v]=b)}function M(){let v=r.newAttributes,b=r.enabledAttributes;for(let F=0,k=b.length;F<k;F++)b[F]!==v[F]&&(i.disableVertexAttribArray(F),b[F]=0)}function x(v,b,F,k,q,st,V){V===!0?i.vertexAttribIPointer(v,b,F,q,st):i.vertexAttribPointer(v,b,F,k,q,st)}function y(v,b,F,k){_();let q=k.attributes,st=F.getAttributes(),V=b.defaultAttributeValues;for(let K in st){let z=st[K];if(z.location>=0){let at=q[K];if(at===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){let ct=at.normalized,ut=at.itemSize,yt=t.get(at);if(yt===void 0)continue;let St=yt.buffer,B=yt.type,O=yt.bytesPerElement,L=B===i.INT||B===i.UNSIGNED_INT||at.gpuType===vc;if(at.isInterleavedBufferAttribute){let T=at.data,ht=T.stride,W=at.offset;if(T.isInstancedInterleavedBuffer){for(let Y=0;Y<z.locationSize;Y++)u(z.location+Y,T.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let Y=0;Y<z.locationSize;Y++)p(z.location+Y);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Y=0;Y<z.locationSize;Y++)x(z.location+Y,ut/z.locationSize,B,ct,ht*O,(W+ut/z.locationSize*Y)*O,L)}else{if(at.isInstancedBufferAttribute){for(let T=0;T<z.locationSize;T++)u(z.location+T,at.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let T=0;T<z.locationSize;T++)p(z.location+T);i.bindBuffer(i.ARRAY_BUFFER,St);for(let T=0;T<z.locationSize;T++)x(z.location+T,ut/z.locationSize,B,ct,ut*O,ut/z.locationSize*T*O,L)}}else if(V!==void 0){let ct=V[K];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(z.location,ct);break;case 3:i.vertexAttrib3fv(z.location,ct);break;case 4:i.vertexAttrib4fv(z.location,ct);break;default:i.vertexAttrib1fv(z.location,ct)}}}}M()}function P(){N();for(let v in n){let b=n[v];for(let F in b){let k=b[F];for(let q in k)h(k[q].object),delete k[q];delete b[F]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let F in b){let k=b[F];for(let q in k)h(k[q].object),delete k[q];delete b[F]}delete n[v.id]}function C(v){for(let b in n){let F=n[b];if(F[v.id]===void 0)continue;let k=F[v.id];for(let q in k)h(k[q].object),delete k[q];delete F[v.id]}}function N(){Q(),o=!0,r!==s&&(r=s,l(r.object))}function Q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:Q,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Qp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function c(l,h,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];for(let _=0;_<f.length;_++)e.update(g,n,f[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let N=C===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gn&&!N)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function Jp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Rn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let M=r?0:n,x=M*4,y=u.clippingState||null;c.value=y,y=h(g,f,x,m);for(let P=0;P!==x;++P)y[P]=e[P];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let u=m+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,y=m;x!==_;++x,y+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Kp(i){let t=new WeakMap;function e(o,a){return a===sa?o.mapping=Qi:a===ra&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sa||a===ra)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hi=4,gl=[.125,.215,.35,.446,.526,.582],ui=20,zo=new Dr,xl=new Wt,ko=null,Vo=0,Ho=0,Go=!1,ci=(1+Math.sqrt(5))/2,ki=1/ci,_l=[new j(-ci,ki,0),new j(ci,ki,0),new j(-ki,0,ci),new j(ki,0,ci),new j(0,ci,-ki),new j(0,ci,ki),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Vo,Ho),this._renderer.xr.enabled=Go,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ds,format:rn,colorSpace:$n,depthBuffer:!1},s=vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(xl),h.toneMapping=Yn,h.autoClear=!1;let m=new qe({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new Qt(new Ue,m),_=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(xl),_=!0);for(let u=0;u<6;u++){let M=u%3;M===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):M===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let x=this._cubeSize;ar(s,M*x,u>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ar(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_l[(s-r-1)%_l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Qt(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ui-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ui;p>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);let u=[],M=0;for(let C=0;C<ui;++C){let N=C/_,Q=Math.exp(-N*N/2);u.push(Q),C===0?M+=Q:C<p&&(M+=2*Q)}for(let C=0;C<u.length;C++)u[C]=u[C]/M;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[s],P=3*y*(s>x-Hi?s-x+Hi:0),A=4*(this._cubeSize-y);ar(e,P,A,3*y,2*y),c.setRenderTarget(e),c.render(d,zo)}};function jp(i){let t=[],e=[],n=[],s=i,r=i-Hi+1+gl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Hi?c=gl[o-i+Hi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,u=1,M=new Float32Array(_*g*m),x=new Float32Array(p*g*m),y=new Float32Array(u*g*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,N=A>2?0:-1,Q=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];M.set(Q,_*g*A),x.set(f,p*g*A);let v=[A,A,A,A,A,A];y.set(v,u*g*A)}let P=new ee;P.setAttribute("position",new Te(M,_)),P.setAttribute("uv",new Te(x,p)),P.setAttribute("faceIndex",new Te(y,u)),t.push(P),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vl(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){let n=new Float32Array(ui),s=new j(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function yl(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ml(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ac(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sa||c===ra,h=c===Qi||c===$i;if(l||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ur(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ur(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let _=m[g];for(let p=0,u=_.length;p<u;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,g=d.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let x=0,y=M.length;x<y;x+=3){let P=M[x+0],A=M[x+1],C=M[x+2];f.push(P,A,A,C,C,P)}}else if(g!==void 0){let M=g.array;_=g.version;for(let x=0,y=M.length/3-1;x<y;x+=3){let P=x+0,A=x+1,C=x+2;f.push(P,A,A,C,C,P)}}else return;let p=new(ch(f)?Pr:Rr)(f,1);p.version=_;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function sm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];e.update(p,n,1)}function d(f,m,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)l(f[u]/o,m[u],_[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let u=0;for(let M=0;M<g;M++)u+=m[M];for(let M=0;M<_.length;M++)e.update(u,n,_[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new he;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let Q=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],x=0;m===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*P*4*d),C=new Ar(A,y,P,d);C.type=gn,C.needsUpdate=!0;let N=x*4;for(let v=0;v<d;v++){let b=p[v],F=u[v],k=M[v],q=y*P*4*v;for(let st=0;st<b.count;st++){let V=st*N;m===!0&&(s.fromBufferAttribute(b,st),A[q+V+0]=s.x,A[q+V+1]=s.y,A[q+V+2]=s.z,A[q+V+3]=0),g===!0&&(s.fromBufferAttribute(F,st),A[q+V+4]=s.x,A[q+V+5]=s.y,A[q+V+6]=s.z,A[q+V+7]=0),_===!0&&(s.fromBufferAttribute(k,st),A[q+V+8]=s.x,A[q+V+9]=s.y,A[q+V+10]=s.z,A[q+V+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new _t(y,P)},n.set(a,f),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nr=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h=Xi){if(h!==Xi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xi&&(n=mi),n===void 0&&h===Ki&&(n=Ji),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Be,this.minFilter=c!==void 0?c:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fh=new ze,Sl=new Nr(1,1),dh=new Ar,ph=new Oa,mh=new Lr,bl=[],wl=[],El=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bl[s];if(r===void 0&&(r=new Float32Array(s),bl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function io(i,t){let e=wl[t];e===void 0&&(e=new Int32Array(t),wl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Al.set(n),i.uniformMatrix2fv(this.addr,!1,Al),_e(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Tl.set(n),i.uniformMatrix3fv(this.addr,!1,Tl),_e(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;El.set(n),i.uniformMatrix4fv(this.addr,!1,El),_e(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=ah,r=Sl):r=fh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ph,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dh,s)}function Am(i){switch(i){case 5126:return cm;case 35664:return lm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Rm(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fh,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ph,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mh,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=io(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dh,r[o])}function Ym(i){switch(i){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},Ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},Ga=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Cl(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),o=Wo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cl(e,l===void 0?new Va(a,i,t):new Ha(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ga(a),Cl(e,d)),e=d}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qm=37297,$m=0;function Jm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Km(i){let t=Kt.getPrimaries(Kt.workingColorSpace),e=Kt.getPrimaries(i),n;switch(t===e?n="":t===br&&e===Sr?n="LinearDisplayP3ToLinearSRGB":t===Sr&&e===br&&(n="LinearSRGBToLinearDisplayP3"),i){case $n:case no:return[n,"LinearTransferOETF"];case Pe:case Tc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Pl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jm(i.getShaderSource(t),o)}else return s}function jm(i,t){let e=Km(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function t0(i,t){let e;switch(t){case bu:e="Linear";break;case wu:e="Reinhard";break;case Eu:e="Cineon";break;case Tu:e="ACESFilmic";break;case Cu:e="AgX";break;case Ru:e="Neutral";break;case Au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cr=new j;function e0(){Kt.getLuminanceCoefficients(cr);let i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function i0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vs(i){return i!==""}function Il(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(i){return i.replace(r0,a0)}var o0=new Map;function a0(i,t){let e=Yt[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(i){return i.replace(c0,l0)}function l0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ul(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case $i:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$i&&(t="ENVMAP_MODE_REFRACTION"),t}function d0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case Su:t="ENVMAP_BLENDING_ADD";break}return t}function p0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=h0(e),l=u0(e),h=f0(e),d=d0(e),f=p0(e),m=n0(e),g=i0(r),_=s.createProgram(),p,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),u.length>0&&(u+=`
`)):(p=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),u=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=Wa(o),o=Il(o,e),o=Ll(o,e),a=Wa(a),a=Il(a,e),a=Ll(a,e),o=Dl(o),a=Dl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=M+p+o,y=M+u+a,P=Rl(s,s.VERTEX_SHADER,x),A=Rl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,P),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(b){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(P).trim(),q=s.getShaderInfoLog(A).trim(),st=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,A);else{let K=Pl(s,P,"vertex"),z=Pl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+K+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||q==="")&&(V=!1);V&&(b.diagnostics={runnable:st,programLog:F,vertexShader:{log:k,prefix:p},fragmentShader:{log:q,prefix:u}})}s.deleteShader(P),s.deleteShader(A),N=new Yi(s,_),Q=s0(s,_)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let Q;this.getAttributes=function(){return Q===void 0&&C(this),Q};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Qm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}var g0=0,Xa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qa(t),e.set(t,n)),n}},qa=class{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}};function x0(i,t,e,n,s,r,o){let a=new Cr,c=new Xa,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,m=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function u(v,b,F,k,q){let st=k.fog,V=q.geometry,K=v.isMeshStandardMaterial?k.environment:null,z=(v.isMeshStandardMaterial?e:t).get(v.envMap||K),at=z&&z.mapping===eo?z.image.height:null,ct=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=ut!==void 0?ut.length:0,St=0;V.morphAttributes.position!==void 0&&(St=1),V.morphAttributes.normal!==void 0&&(St=2),V.morphAttributes.color!==void 0&&(St=3);let B,O,L,T;if(ct){let Se=mn[ct];B=Se.vertexShader,O=Se.fragmentShader}else B=v.vertexShader,O=v.fragmentShader,c.update(v),L=c.getVertexShaderID(v),T=c.getFragmentShaderID(v);let ht=i.getRenderTarget(),W=q.isInstancedMesh===!0,Y=q.isBatchedMesh===!0,nt=!!v.map,G=!!v.matcap,E=!!z,$=!!v.aoMap,tt=!!v.lightMap,it=!!v.bumpMap,lt=!!v.normalMap,Z=!!v.displacementMap,D=!!v.emissiveMap,I=!!v.metalnessMap,w=!!v.roughnessMap,R=v.anisotropy>0,X=v.clearcoat>0,J=v.dispersion>0,H=v.iridescence>0,pt=v.sheen>0,mt=v.transmission>0,xt=R&&!!v.anisotropyMap,It=X&&!!v.clearcoatMap,vt=X&&!!v.clearcoatNormalMap,bt=X&&!!v.clearcoatRoughnessMap,Dt=H&&!!v.iridescenceMap,Ct=H&&!!v.iridescenceThicknessMap,Et=pt&&!!v.sheenColorMap,Gt=pt&&!!v.sheenRoughnessMap,Bt=!!v.specularMap,Zt=!!v.specularColorMap,et=!!v.specularIntensityMap,Tt=mt&&!!v.transmissionMap,gt=mt&&!!v.thicknessMap,Mt=!!v.gradientMap,Rt=!!v.alphaMap,Pt=v.alphaTest>0,qt=!!v.alphaHash,re=!!v.extensions,ve=Yn;v.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Xt={shaderID:ct,shaderType:v.type,shaderName:v.name,vertexShader:B,fragmentShader:O,defines:v.defines,customVertexShaderID:L,customFragmentShaderID:T,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:Y,batchingColor:Y&&q._colorsTexture!==null,instancing:W,instancingColor:W&&q.instanceColor!==null,instancingMorph:W&&q.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:$n,alphaToCoverage:!!v.alphaToCoverage,map:nt,matcap:G,envMap:E,envMapMode:E&&z.mapping,envMapCubeUVHeight:at,aoMap:$,lightMap:tt,bumpMap:it,normalMap:lt,displacementMap:m&&Z,emissiveMap:D,normalMapObjectSpace:lt&&v.normalMapType===Du,normalMapTangentSpace:lt&&v.normalMapType===oh,metalnessMap:I,roughnessMap:w,anisotropy:R,anisotropyMap:xt,clearcoat:X,clearcoatMap:It,clearcoatNormalMap:vt,clearcoatRoughnessMap:bt,dispersion:J,iridescence:H,iridescenceMap:Dt,iridescenceThicknessMap:Ct,sheen:pt,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Bt,specularColorMap:Zt,specularIntensityMap:et,transmission:mt,transmissionMap:Tt,thicknessMap:gt,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===Wi&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Pt,alphaHash:qt,combine:v.combine,mapUv:nt&&p(v.map.channel),aoMapUv:$&&p(v.aoMap.channel),lightMapUv:tt&&p(v.lightMap.channel),bumpMapUv:it&&p(v.bumpMap.channel),normalMapUv:lt&&p(v.normalMap.channel),displacementMapUv:Z&&p(v.displacementMap.channel),emissiveMapUv:D&&p(v.emissiveMap.channel),metalnessMapUv:I&&p(v.metalnessMap.channel),roughnessMapUv:w&&p(v.roughnessMap.channel),anisotropyMapUv:xt&&p(v.anisotropyMap.channel),clearcoatMapUv:It&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:vt&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&p(v.sheenRoughnessMap.channel),specularMapUv:Bt&&p(v.specularMap.channel),specularColorMapUv:Zt&&p(v.specularColorMap.channel),specularIntensityMapUv:et&&p(v.specularIntensityMap.channel),transmissionMapUv:Tt&&p(v.transmissionMap.channel),thicknessMapUv:gt&&p(v.thicknessMap.channel),alphaMapUv:Rt&&p(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(lt||R),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!V.attributes.uv&&(nt||Rt),fog:!!st,useFog:v.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:q.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:St,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:nt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===le,flipSided:v.side===Ie,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function M(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let F in v.defines)b.push(F),b.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(x(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function x(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),v.push(a.mask)}function P(v){let b=_[v.type],F;if(b){let k=mn[b];F=af.clone(k.uniforms)}else F=v.uniforms;return F}function A(v,b){let F;for(let k=0,q=h.length;k<q;k++){let st=h[k];if(st.cacheKey===b){F=st,++F.usedTimes;break}}return F===void 0&&(F=new m0(i,b,v,r),h.push(F)),F}function C(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function N(v){c.remove(v)}function Q(){c.dispose()}return{getParameters:u,getProgramCacheKey:M,getUniforms:P,acquireProgram:A,releaseProgram:C,releaseShaderCache:N,programs:h,dispose:Q}}function _0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,g,_,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),t++,u}function a(d,f,m,g,_,p){let u=o(d,f,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,g,_,p){let u=o(d,f,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||v0),n.length>1&&n.sort(f||Nl),s.length>1&&s.sort(f||Nl)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function y0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fl,i.set(n,[o])):s>=r.length?(o=new Fl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Wt};break;case"SpotLight":e={position:new j,direction:new j,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function S0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b0=0;function w0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E0(i){let t=new M0,e=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new se,o=new se;function a(l){let h=0,d=0,f=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let m=0,g=0,_=0,p=0,u=0,M=0,x=0,y=0,P=0,A=0,C=0;l.sort(w0);for(let Q=0,v=l.length;Q<v;Q++){let b=l[Q],F=b.color,k=b.intensity,q=b.distance,st=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=F.r*k,d+=F.g*k,f+=F.b*k;else if(b.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(b.sh.coefficients[V],k);C++}else if(b.isDirectionalLight){let V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,z=e.get(b);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=b.shadow.matrix,M++}n.directional[m]=V,m++}else if(b.isSpotLight){let V=t.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(F).multiplyScalar(k),V.distance=q,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,n.spot[_]=V;let K=b.shadow;if(b.map&&(n.spotLightMap[P]=b.map,P++,K.updateMatrices(b),b.castShadow&&A++),n.spotLightMatrix[_]=K.matrix,b.castShadow){let z=e.get(b);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=st,y++}_++}else if(b.isRectAreaLight){let V=t.get(b);V.color.copy(F).multiplyScalar(k),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=V,p++}else if(b.isPointLight){let V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){let K=b.shadow,z=e.get(b);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=b.shadow.matrix,x++}n.point[g]=V,g++}else if(b.isHemisphereLight){let V=t.get(b);V.skyColor.copy(b.color).multiplyScalar(k),V.groundColor.copy(b.groundColor).multiplyScalar(k),n.hemi[u]=V,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==m||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==p||N.hemiLength!==u||N.numDirectionalShadows!==M||N.numPointShadows!==x||N.numSpotShadows!==y||N.numSpotMaps!==P||N.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,N.directionalLength=m,N.pointLength=g,N.spotLength=_,N.rectAreaLength=p,N.hemiLength=u,N.numDirectionalShadows=M,N.numPointShadows=x,N.numSpotShadows=y,N.numSpotMaps=P,N.numLightProbes=C,n.version=b0++)}function c(l,h){let d=0,f=0,m=0,g=0,_=0,p=h.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){let x=l[u];if(x.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(x.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Ol(i){let t=new E0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function T0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ol(i),t.set(s,[a])):r>=o.length?(a=new Ol(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ya=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function R0(i,t,e){let n=new ws,s=new _t,r=new _t,o=new he,a=new Ya({depthPacking:Lu}),c=new Za,l={},h=e.maxTextureSize,d={[Zn]:Ie,[Ie]:Zn,[le]:le},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:A0,fragmentShader:C0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new ee;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let u=this.type;this.render=function(A,C,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let Q=i.getRenderTarget(),v=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=u!==Cn&&this.type===Cn,q=u===Cn&&this.type!==Cn;for(let st=0,V=A.length;st<V;st++){let K=A[st],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let at=z.getFrameExtents();if(s.multiply(at),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,z.mapSize.y=r.y)),z.map===null||k===!0||q===!0){let ut=this.type!==Cn?{minFilter:Be,magFilter:Be}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,ut),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ct=z.getViewportCount();for(let ut=0;ut<ct;ut++){let yt=z.getViewport(ut);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),F.viewport(o),z.updateMatrices(K,ut),n=z.getFrustum(),y(C,N,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===Cn&&M(z,N),z.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,v,b)};function M(A,C){let N=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,N,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,N,m,_,null)}function x(A,C,N,Q){let v=null,b=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=N.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let F=v.uuid,k=C.uuid,q=l[F];q===void 0&&(q={},l[F]=q);let st=q[k];st===void 0&&(st=v.clone(),q[k]=st,C.addEventListener("dispose",P)),v=st}if(v.visible=C.visible,v.wireframe=C.wireframe,Q===Cn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:d[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,N.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=N}return v}function y(A,C,N,Q,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let k=t.update(A),q=A.material;if(Array.isArray(q)){let st=k.groups;for(let V=0,K=st.length;V<K;V++){let z=st[V],at=q[z.materialIndex];if(at&&at.visible){let ct=x(A,at,Q,v);A.onBeforeShadow(i,A,C,N,k,ct,z),i.renderBufferDirect(N,null,k,ct,A,z),A.onAfterShadow(i,A,C,N,k,ct,z)}}}else if(q.visible){let st=x(A,q,Q,v);A.onBeforeShadow(i,A,C,N,k,st,null),i.renderBufferDirect(N,null,k,st,A,null),A.onAfterShadow(i,A,C,N,k,st,null)}}let F=A.children;for(let k=0,q=F.length;k<q;k++)y(F[k],C,N,Q,v)}function P(A){A.target.removeEventListener("dispose",P);for(let N in l){let Q=l[N],v=A.target.uuid;v in Q&&(Q[v].dispose(),delete Q[v])}}}var P0={[Jo]:Ko,[jo]:na,[ta]:ia,[Zi]:ea,[Ko]:Jo,[na]:jo,[ia]:ta,[ea]:Zi};function I0(i){function t(){let et=!1,Tt=new he,gt=null,Mt=new he(0,0,0,0);return{setMask:function(Rt){gt!==Rt&&!et&&(i.colorMask(Rt,Rt,Rt,Rt),gt=Rt)},setLocked:function(Rt){et=Rt},setClear:function(Rt,Pt,qt,re,ve){ve===!0&&(Rt*=re,Pt*=re,qt*=re),Tt.set(Rt,Pt,qt,re),Mt.equals(Tt)===!1&&(i.clearColor(Rt,Pt,qt,re),Mt.copy(Tt))},reset:function(){et=!1,gt=null,Mt.set(-1,0,0,0)}}}function e(){let et=!1,Tt=!1,gt=null,Mt=null,Rt=null;return{setReversed:function(Pt){Tt=Pt},setTest:function(Pt){Pt?L(i.DEPTH_TEST):T(i.DEPTH_TEST)},setMask:function(Pt){gt!==Pt&&!et&&(i.depthMask(Pt),gt=Pt)},setFunc:function(Pt){if(Tt&&(Pt=P0[Pt]),Mt!==Pt){switch(Pt){case Jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Pt}},setLocked:function(Pt){et=Pt},setClear:function(Pt){Rt!==Pt&&(i.clearDepth(Pt),Rt=Pt)},reset:function(){et=!1,gt=null,Mt=null,Rt=null}}}function n(){let et=!1,Tt=null,gt=null,Mt=null,Rt=null,Pt=null,qt=null,re=null,ve=null;return{setTest:function(Xt){et||(Xt?L(i.STENCIL_TEST):T(i.STENCIL_TEST))},setMask:function(Xt){Tt!==Xt&&!et&&(i.stencilMask(Xt),Tt=Xt)},setFunc:function(Xt,Se,te){(gt!==Xt||Mt!==Se||Rt!==te)&&(i.stencilFunc(Xt,Se,te),gt=Xt,Mt=Se,Rt=te)},setOp:function(Xt,Se,te){(Pt!==Xt||qt!==Se||re!==te)&&(i.stencilOp(Xt,Se,te),Pt=Xt,qt=Se,re=te)},setLocked:function(Xt){et=Xt},setClear:function(Xt){ve!==Xt&&(i.clearStencil(Xt),ve=Xt)},reset:function(){et=!1,Tt=null,gt=null,Mt=null,Rt=null,Pt=null,qt=null,re=null,ve=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,u=null,M=null,x=null,y=null,P=null,A=new Wt(0,0,0),C=0,N=!1,Q=null,v=null,b=null,F=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,V=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(K)[1]),st=V>=1):K.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),st=V>=2);let z=null,at={},ct=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),yt=new he().fromArray(ct),St=new he().fromArray(ut);function B(et,Tt,gt,Mt){let Rt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(et,Pt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<gt;qt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(Tt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Pt}let O={};O[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),L(i.DEPTH_TEST),r.setFunc(Zi),tt(!1),it(Gc),L(i.CULL_FACE),E(qn);function L(et){l[et]!==!0&&(i.enable(et),l[et]=!0)}function T(et){l[et]!==!1&&(i.disable(et),l[et]=!1)}function ht(et,Tt){return h[et]!==Tt?(i.bindFramebuffer(et,Tt),h[et]=Tt,et===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),et===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function W(et,Tt){let gt=f,Mt=!1;if(et){gt=d.get(Tt),gt===void 0&&(gt=[],d.set(Tt,gt));let Rt=et.textures;if(gt.length!==Rt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,qt=Rt.length;Pt<qt;Pt++)gt[Pt]=i.COLOR_ATTACHMENT0+Pt;gt.length=Rt.length,Mt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(gt)}function Y(et){return m!==et?(i.useProgram(et),m=et,!0):!1}let nt={[li]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};nt[ou]=i.MIN,nt[au]=i.MAX;let G={[cu]:i.ZERO,[lu]:i.ONE,[hu]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[uu]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(et,Tt,gt,Mt,Rt,Pt,qt,re,ve,Xt){if(et===qn){g===!0&&(T(i.BLEND),g=!1);return}if(g===!1&&(L(i.BLEND),g=!0),et!==iu){if(et!==_||Xt!==N){if((p!==li||x!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,x=li),Xt)switch(et){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}u=null,M=null,y=null,P=null,A.set(0,0,0),C=0,_=et,N=Xt}return}Rt=Rt||Tt,Pt=Pt||gt,qt=qt||Mt,(Tt!==p||Rt!==x)&&(i.blendEquationSeparate(nt[Tt],nt[Rt]),p=Tt,x=Rt),(gt!==u||Mt!==M||Pt!==y||qt!==P)&&(i.blendFuncSeparate(G[gt],G[Mt],G[Pt],G[qt]),u=gt,M=Mt,y=Pt,P=qt),(re.equals(A)===!1||ve!==C)&&(i.blendColor(re.r,re.g,re.b,ve),A.copy(re),C=ve),_=et,N=!1}function $(et,Tt){et.side===le?T(i.CULL_FACE):L(i.CULL_FACE);let gt=et.side===Ie;Tt&&(gt=!gt),tt(gt),et.blending===Wi&&et.transparent===!1?E(qn):E(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),r.setFunc(et.depthFunc),r.setTest(et.depthTest),r.setMask(et.depthWrite),s.setMask(et.colorWrite);let Mt=et.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(et.stencilWriteMask),o.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),o.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Z(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):T(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(et){Q!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),Q=et)}function it(et){et!==eu?(L(i.CULL_FACE),et!==v&&(et===Gc?i.cullFace(i.BACK):et===nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):T(i.CULL_FACE),v=et}function lt(et){et!==b&&(st&&i.lineWidth(et),b=et)}function Z(et,Tt,gt){et?(L(i.POLYGON_OFFSET_FILL),(F!==Tt||k!==gt)&&(i.polygonOffset(Tt,gt),F=Tt,k=gt)):T(i.POLYGON_OFFSET_FILL)}function D(et){et?L(i.SCISSOR_TEST):T(i.SCISSOR_TEST)}function I(et){et===void 0&&(et=i.TEXTURE0+q-1),z!==et&&(i.activeTexture(et),z=et)}function w(et,Tt,gt){gt===void 0&&(z===null?gt=i.TEXTURE0+q-1:gt=z);let Mt=at[gt];Mt===void 0&&(Mt={type:void 0,texture:void 0},at[gt]=Mt),(Mt.type!==et||Mt.texture!==Tt)&&(z!==gt&&(i.activeTexture(gt),z=gt),i.bindTexture(et,Tt||O[et]),Mt.type=et,Mt.texture=Tt)}function R(){let et=at[z];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function It(){try{i.texStorage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ct(et){yt.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),yt.copy(et))}function Et(et){St.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),St.copy(et))}function Gt(et,Tt){let gt=c.get(Tt);gt===void 0&&(gt=new WeakMap,c.set(Tt,gt));let Mt=gt.get(et);Mt===void 0&&(Mt=i.getUniformBlockIndex(Tt,et.name),gt.set(et,Mt))}function Bt(et,Tt){let Mt=c.get(Tt).get(et);a.get(Tt)!==Mt&&(i.uniformBlockBinding(Tt,Mt,et.__bindingPointIndex),a.set(Tt,Mt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},z=null,at={},h={},d=new WeakMap,f=[],m=null,g=!1,_=null,p=null,u=null,M=null,x=null,y=null,P=null,A=new Wt(0,0,0),C=0,N=!1,Q=null,v=null,b=null,F=null,k=null,yt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:L,disable:T,bindFramebuffer:ht,drawBuffers:W,useProgram:Y,setBlending:E,setMaterial:$,setFlipSided:tt,setCullFace:it,setLineWidth:lt,setPolygonOffset:Z,setScissorTest:D,activeTexture:I,bindTexture:w,unbindTexture:R,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:bt,texImage3D:Dt,updateUBOMapping:Gt,uniformBlockBinding:Bt,texStorage2D:It,texStorage3D:vt,texSubImage2D:H,texSubImage3D:pt,compressedTexSubImage2D:mt,compressedTexSubImage3D:xt,scissor:Ct,viewport:Et,reset:Zt}}function Bl(i,t,e,n){let s=L0(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case Sc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case wc:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(t,8)/4;case aa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _r:case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rh:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(i){switch(i){case In:case Jl:return{byteLength:1,components:1};case bs:case Kl:case Ds:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case mi:case vc:case gn:return{byteLength:4,components:1};case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function D0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Er("canvas")}function _(I,w,R){let X=1,J=D(I);if((J.width>R||J.height>R)&&(X=R/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H=Math.floor(X*J.width),pt=Math.floor(X*J.height);d===void 0&&(d=g(H,pt));let mt=w?g(H,pt):d;return mt.width=H,mt.height=pt,mt.getContext("2d").drawImage(I,0,0,H,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+pt+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function p(I){return I.generateMipmaps&&I.minFilter!==Be&&I.minFilter!==sn}function u(I){i.generateMipmap(I)}function M(I,w,R,X,J=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let H=w;if(w===i.RED&&(R===i.FLOAT&&(H=i.R32F),R===i.HALF_FLOAT&&(H=i.R16F),R===i.UNSIGNED_BYTE&&(H=i.R8)),w===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.R8UI),R===i.UNSIGNED_SHORT&&(H=i.R16UI),R===i.UNSIGNED_INT&&(H=i.R32UI),R===i.BYTE&&(H=i.R8I),R===i.SHORT&&(H=i.R16I),R===i.INT&&(H=i.R32I)),w===i.RG&&(R===i.FLOAT&&(H=i.RG32F),R===i.HALF_FLOAT&&(H=i.RG16F),R===i.UNSIGNED_BYTE&&(H=i.RG8)),w===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RG8UI),R===i.UNSIGNED_SHORT&&(H=i.RG16UI),R===i.UNSIGNED_INT&&(H=i.RG32UI),R===i.BYTE&&(H=i.RG8I),R===i.SHORT&&(H=i.RG16I),R===i.INT&&(H=i.RG32I)),w===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RGB8UI),R===i.UNSIGNED_SHORT&&(H=i.RGB16UI),R===i.UNSIGNED_INT&&(H=i.RGB32UI),R===i.BYTE&&(H=i.RGB8I),R===i.SHORT&&(H=i.RGB16I),R===i.INT&&(H=i.RGB32I)),w===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),R===i.UNSIGNED_INT&&(H=i.RGBA32UI),R===i.BYTE&&(H=i.RGBA8I),R===i.SHORT&&(H=i.RGBA16I),R===i.INT&&(H=i.RGBA32I)),w===i.RGB&&R===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),w===i.RGBA){let pt=J?Mr:Kt.getTransfer(X);R===i.FLOAT&&(H=i.RGBA32F),R===i.HALF_FLOAT&&(H=i.RGBA16F),R===i.UNSIGNED_BYTE&&(H=pt===ie?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function x(I,w){let R;return I?w===null||w===mi||w===Ji?R=i.DEPTH24_STENCIL8:w===gn?R=i.DEPTH32F_STENCIL8:w===bs&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mi||w===Ji?R=i.DEPTH_COMPONENT24:w===gn?R=i.DEPTH_COMPONENT32F:w===bs&&(R=i.DEPTH_COMPONENT16),R}function y(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Be&&I.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=I.target;w.removeEventListener("dispose",P),C(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),Q(w)}function C(I){let w=n.get(I);if(w.__webglInit===void 0)return;let R=I.source,X=f.get(R);if(X){let J=X[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&N(I),Object.keys(X).length===0&&f.delete(R)}n.remove(I)}function N(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let R=I.source,X=f.get(R);delete X[w.__cacheKey],o.memory.textures--}function Q(I){let w=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let J=0;J<w.__webglFramebuffer[X].length;J++)i.deleteFramebuffer(w.__webglFramebuffer[X][J]);else i.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)i.deleteFramebuffer(w.__webglFramebuffer[X]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let R=I.textures;for(let X=0,J=R.length;X<J;X++){let H=n.get(R[X]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(R[X])}n.remove(I)}let v=0;function b(){v=0}function F(){let I=v;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),v+=1,I}function k(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function q(I,w){let R=n.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.version>0&&R.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(R,I,w);return}}e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+w)}function st(I,w){let R=n.get(I);if(I.version>0&&R.__version!==I.version){St(R,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+w)}function V(I,w){let R=n.get(I);if(I.version>0&&R.__version!==I.version){St(R,I,w);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+w)}function K(I,w){let R=n.get(I);if(I.version>0&&R.__version!==I.version){B(R,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+w)}let z={[pi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},at={[Be]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[po]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ct={[Uu]:i.NEVER,[ku]:i.ALWAYS,[Nu]:i.LESS,[ah]:i.LEQUAL,[Fu]:i.EQUAL,[zu]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function ut(I,w){if(w.type===gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===sn||w.magFilter===po||w.magFilter===Hs||w.magFilter===di||w.minFilter===sn||w.minFilter===po||w.minFilter===Hs||w.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,z[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,z[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,z[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Be||w.minFilter!==Hs&&w.minFilter!==di||w.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function yt(I,w){let R=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P));let X=w.source,J=f.get(X);J===void 0&&(J={},f.set(X,J));let H=k(w);if(H!==I.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),J[H].usedTimes++;let pt=J[I.__cacheKey];pt!==void 0&&(J[I.__cacheKey].usedTimes--,pt.usedTimes===0&&N(w)),I.__cacheKey=H,I.__webglTexture=J[H].texture}return R}function St(I,w,R){let X=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=i.TEXTURE_3D);let J=yt(I,w),H=w.source;e.bindTexture(X,I.__webglTexture,i.TEXTURE0+R);let pt=n.get(H);if(H.version!==pt.__version||J===!0){e.activeTexture(i.TEXTURE0+R);let mt=Kt.getPrimaries(Kt.workingColorSpace),xt=w.colorSpace===Xn?null:Kt.getPrimaries(w.colorSpace),It=w.colorSpace===Xn||mt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let vt=_(w.image,!1,s.maxTextureSize);vt=Z(w,vt);let bt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Ct=M(w.internalFormat,bt,Dt,w.colorSpace,w.isVideoTexture);ut(X,w);let Et,Gt=w.mipmaps,Bt=w.isVideoTexture!==!0,Zt=pt.__version===void 0||J===!0,et=H.dataReady,Tt=y(w,vt);if(w.isDepthTexture)Ct=x(w.format===Ki,w.type),Zt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ct,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Ct,vt.width,vt.height,0,bt,Dt,null));else if(w.isDataTexture)if(Gt.length>0){Bt&&Zt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Gt[0].width,Gt[0].height);for(let gt=0,Mt=Gt.length;gt<Mt;gt++)Et=Gt[gt],Bt?et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,bt,Dt,Et.data):e.texImage2D(i.TEXTURE_2D,gt,Ct,Et.width,Et.height,0,bt,Dt,Et.data);w.generateMipmaps=!1}else Bt?(Zt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,vt.width,vt.height),et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,bt,Dt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,vt.width,vt.height,0,bt,Dt,vt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Bt&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ct,Gt[0].width,Gt[0].height,vt.depth);for(let gt=0,Mt=Gt.length;gt<Mt;gt++)if(Et=Gt[gt],w.format!==rn)if(bt!==null)if(Bt){if(et)if(w.layerUpdates.size>0){let Rt=Bl(Et.width,Et.height,w.format,w.type);for(let Pt of w.layerUpdates){let qt=Et.data.subarray(Pt*Rt/Et.data.BYTES_PER_ELEMENT,(Pt+1)*Rt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Pt,Et.width,Et.height,1,bt,qt,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Et.width,Et.height,vt.depth,bt,Et.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ct,Et.width,Et.height,vt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Et.width,Et.height,vt.depth,bt,Dt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ct,Et.width,Et.height,vt.depth,0,bt,Dt,Et.data)}else{Bt&&Zt&&e.texStorage2D(i.TEXTURE_2D,Tt,Ct,Gt[0].width,Gt[0].height);for(let gt=0,Mt=Gt.length;gt<Mt;gt++)Et=Gt[gt],w.format!==rn?bt!==null?Bt?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,bt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ct,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Et.width,Et.height,bt,Dt,Et.data):e.texImage2D(i.TEXTURE_2D,gt,Ct,Et.width,Et.height,0,bt,Dt,Et.data)}else if(w.isDataArrayTexture)if(Bt){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ct,vt.width,vt.height,vt.depth),et)if(w.layerUpdates.size>0){let gt=Bl(vt.width,vt.height,w.format,w.type);for(let Mt of w.layerUpdates){let Rt=vt.data.subarray(Mt*gt/vt.data.BYTES_PER_ELEMENT,(Mt+1)*gt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,vt.width,vt.height,1,bt,Dt,Rt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,bt,Dt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,vt.width,vt.height,vt.depth,0,bt,Dt,vt.data);else if(w.isData3DTexture)Bt?(Zt&&e.texStorage3D(i.TEXTURE_3D,Tt,Ct,vt.width,vt.height,vt.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,bt,Dt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,vt.width,vt.height,vt.depth,0,bt,Dt,vt.data);else if(w.isFramebufferTexture){if(Zt)if(Bt)e.texStorage2D(i.TEXTURE_2D,Tt,Ct,vt.width,vt.height);else{let gt=vt.width,Mt=vt.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Ct,gt,Mt,0,bt,Dt,null),gt>>=1,Mt>>=1}}else if(Gt.length>0){if(Bt&&Zt){let gt=D(Gt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ct,gt.width,gt.height)}for(let gt=0,Mt=Gt.length;gt<Mt;gt++)Et=Gt[gt],Bt?et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,bt,Dt,Et):e.texImage2D(i.TEXTURE_2D,gt,Ct,bt,Dt,Et);w.generateMipmaps=!1}else if(Bt){if(Zt){let gt=D(vt);e.texStorage2D(i.TEXTURE_2D,Tt,Ct,gt.width,gt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Dt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Ct,bt,Dt,vt);p(w)&&u(X),pt.__version=H.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function B(I,w,R){if(w.image.length!==6)return;let X=yt(I,w),J=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+R);let H=n.get(J);if(J.version!==H.__version||X===!0){e.activeTexture(i.TEXTURE0+R);let pt=Kt.getPrimaries(Kt.workingColorSpace),mt=w.colorSpace===Xn?null:Kt.getPrimaries(w.colorSpace),xt=w.colorSpace===Xn||pt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let It=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let Mt=0;Mt<6;Mt++)!It&&!vt?bt[Mt]=_(w.image[Mt],!0,s.maxCubemapSize):bt[Mt]=vt?w.image[Mt].image:w.image[Mt],bt[Mt]=Z(w,bt[Mt]);let Dt=bt[0],Ct=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),Gt=M(w.internalFormat,Ct,Et,w.colorSpace),Bt=w.isVideoTexture!==!0,Zt=H.__version===void 0||X===!0,et=J.dataReady,Tt=y(w,Dt);ut(i.TEXTURE_CUBE_MAP,w);let gt;if(It){Bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Gt,Dt.width,Dt.height);for(let Mt=0;Mt<6;Mt++){gt=bt[Mt].mipmaps;for(let Rt=0;Rt<gt.length;Rt++){let Pt=gt[Rt];w.format!==rn?Ct!==null?Bt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt,Gt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt,0,0,Pt.width,Pt.height,Ct,Et,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt,Gt,Pt.width,Pt.height,0,Ct,Et,Pt.data)}}}else{if(gt=w.mipmaps,Bt&&Zt){gt.length>0&&Tt++;let Mt=D(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Gt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(vt){Bt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,bt[Mt].width,bt[Mt].height,Ct,Et,bt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Gt,bt[Mt].width,bt[Mt].height,0,Ct,Et,bt[Mt].data);for(let Rt=0;Rt<gt.length;Rt++){let qt=gt[Rt].image[Mt].image;Bt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt+1,0,0,qt.width,qt.height,Ct,Et,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt+1,Gt,qt.width,qt.height,0,Ct,Et,qt.data)}}else{Bt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ct,Et,bt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Gt,Ct,Et,bt[Mt]);for(let Rt=0;Rt<gt.length;Rt++){let Pt=gt[Rt];Bt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt+1,0,0,Ct,Et,Pt.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt+1,Gt,Ct,Et,Pt.image[Mt])}}}p(w)&&u(i.TEXTURE_CUBE_MAP),H.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function O(I,w,R,X,J,H){let pt=r.convert(R.format,R.colorSpace),mt=r.convert(R.type),xt=M(R.internalFormat,pt,mt,R.colorSpace);if(!n.get(w).__hasExternalTextures){let vt=Math.max(1,w.width>>H),bt=Math.max(1,w.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,H,xt,vt,bt,w.depth,0,pt,mt,null):e.texImage2D(J,H,xt,vt,bt,0,pt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,J,n.get(R).__webglTexture,0,tt(w)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,J,n.get(R).__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(I,w,R){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let X=w.depthTexture,J=X&&X.isDepthTexture?X.type:null,H=x(w.stencilBuffer,J),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=tt(w);it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,H,w.width,w.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,H,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,H,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,I)}else{let X=w.textures;for(let J=0;J<X.length;J++){let H=X[J],pt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),xt=M(H.internalFormat,pt,mt,H.colorSpace),It=tt(w);R&&it(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,xt,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function T(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let X=n.get(w.depthTexture).__webglTexture,J=tt(w);if(w.depthTexture.format===Xi)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(w.depthTexture.format===Ki)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function ht(I){let w=n.get(I),R=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=X}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");T(w.__webglFramebuffer,I)}else if(R){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=i.createRenderbuffer(),L(w.__webglDepthbuffer[X],I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=w.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),L(w.__webglDepthbuffer,I,!1);else{let X=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(I,w,R){let X=n.get(I);w!==void 0&&O(X.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&ht(I)}function Y(I){let w=I.texture,R=n.get(I),X=n.get(w);I.addEventListener("dispose",A);let J=I.textures,H=I.isWebGLCubeRenderTarget===!0,pt=J.length>1;if(pt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=w.version,o.memory.textures++),H){R.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){R.__webglFramebuffer[mt]=[];for(let xt=0;xt<w.mipmaps.length;xt++)R.__webglFramebuffer[mt][xt]=i.createFramebuffer()}else R.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){R.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)R.__webglFramebuffer[mt]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(pt)for(let mt=0,xt=J.length;mt<xt;mt++){let It=n.get(J[mt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&it(I)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let mt=0;mt<J.length;mt++){let xt=J[mt];R.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[mt]);let It=r.convert(xt.format,xt.colorSpace),vt=r.convert(xt.type),bt=M(xt.internalFormat,It,vt,xt.colorSpace,I.isXRRenderTarget===!0),Dt=tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,R.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),L(R.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)O(R.__webglFramebuffer[mt][xt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else O(R.__webglFramebuffer[mt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let mt=0,xt=J.length;mt<xt;mt++){let It=J[mt],vt=n.get(It);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),ut(i.TEXTURE_2D,It),O(R.__webglFramebuffer,I,It,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),p(It)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,X.__webglTexture),ut(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)O(R.__webglFramebuffer[xt],I,w,i.COLOR_ATTACHMENT0,mt,xt);else O(R.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,mt,0);p(w)&&u(mt),e.unbindTexture()}I.depthBuffer&&ht(I)}function nt(I){let w=I.textures;for(let R=0,X=w.length;R<X;R++){let J=w[R];if(p(J)){let H=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pt=n.get(J).__webglTexture;e.bindTexture(H,pt),u(H),e.unbindTexture()}}}let G=[],E=[];function $(I){if(I.samples>0){if(it(I)===!1){let w=I.textures,R=I.width,X=I.height,J=i.COLOR_BUFFER_BIT,H=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(I),mt=w.length>1;if(mt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[xt]);let It=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,R,X,0,0,R,X,J,i.NEAREST),c===!0&&(G.length=0,E.length=0,G.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(G.push(H),E.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[xt]);let It=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function tt(I){return Math.min(s.maxSamples,I.samples)}function it(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Z(I,w){let R=I.colorSpace,X=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||R!==$n&&R!==Xn&&(Kt.getTransfer(R)===ie?(X!==rn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),w}function D(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=b,this.setTexture2D=q,this.setTexture2DArray=st,this.setTexture3D=V,this.setTextureCube=K,this.rebindTextures=W,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=O,this.useMultisampledRTT=it}function U0(i,t){function e(n,s=Xn){let r,o=Kt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===rn)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Sc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===xr)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===fa||n===da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===fa)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ba)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===Pa||n===Ia||n===La)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qa=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),u=this._getHandJoint(l,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:F0,fragmentShader:O0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ja=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,g=null,_=new $a,p=e.getContextAttributes(),u=null,M=null,x=[],y=[],P=new _t,A=null,C=new De;C.layers.enable(1),C.viewport=new he;let N=new De;N.layers.enable(2),N.viewport=new he;let Q=[C,N],v=new Qa;v.layers.enable(1),v.layers.enable(2);let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let O=x[B];return O===void 0&&(O=new ys,x[B]=O),O.getTargetRaySpace()},this.getControllerGrip=function(B){let O=x[B];return O===void 0&&(O=new ys,x[B]=O),O.getGripSpace()},this.getHand=function(B){let O=x[B];return O===void 0&&(O=new ys,x[B]=O),O.getHandSpace()};function k(B){let O=y.indexOf(B.inputSource);if(O===-1)return;let L=x[O];L!==void 0&&(L.update(B.inputSource,B.frame,l||o),L.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",st);for(let B=0;B<x.length;B++){let O=y[B];O!==null&&(y[B]=null,x[B].disconnect(O))}b=null,F=null,_.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",st),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let O={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ln(m.framebufferWidth,m.framebufferHeight,{format:rn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let O=null,L=null,T=null;p.depth&&(T=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=p.stencil?Ki:Xi,L=p.stencil?Ji:mi);let ht={colorFormat:e.RGBA8,depthFormat:T,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ln(f.textureWidth,f.textureHeight,{format:rn,type:In,depthTexture:new Nr(f.textureWidth,f.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function st(B){for(let O=0;O<B.removed.length;O++){let L=B.removed[O],T=y.indexOf(L);T>=0&&(y[T]=null,x[T].disconnect(L))}for(let O=0;O<B.added.length;O++){let L=B.added[O],T=y.indexOf(L);if(T===-1){for(let W=0;W<x.length;W++)if(W>=y.length){y.push(L),T=W;break}else if(y[W]===null){y[W]=L,T=W;break}if(T===-1)break}let ht=x[T];ht&&ht.connect(L)}}let V=new j,K=new j;function z(B,O,L){V.setFromMatrixPosition(O.matrixWorld),K.setFromMatrixPosition(L.matrixWorld);let T=V.distanceTo(K),ht=O.projectionMatrix.elements,W=L.projectionMatrix.elements,Y=ht[14]/(ht[10]-1),nt=ht[14]/(ht[10]+1),G=(ht[9]+1)/ht[5],E=(ht[9]-1)/ht[5],$=(ht[8]-1)/ht[0],tt=(W[8]+1)/W[0],it=Y*$,lt=Y*tt,Z=T/(-$+tt),D=Z*-$;if(O.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(D),B.translateZ(Z),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ht[10]===-1)B.projectionMatrix.copy(O.projectionMatrix),B.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let I=Y+Z,w=nt+Z,R=it-D,X=lt+(T-D),J=G*nt/w*I,H=E*nt/w*I;B.projectionMatrix.makePerspective(R,X,J,H,I,w),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function at(B,O){O===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(O.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let O=B.near,L=B.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(L=_.depthFar)),v.near=N.near=C.near=O,v.far=N.far=C.far=L,(b!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,F=v.far);let T=B.parent,ht=v.cameras;at(v,T);for(let W=0;W<ht.length;W++)at(ht[W],T);ht.length===2?z(v,C,N):v.projectionMatrix.copy(C.projectionMatrix),ct(B,v,T)};function ct(B,O,L){L===null?B.matrix.copy(O.matrixWorld):(B.matrix.copy(L.matrixWorld),B.matrix.invert(),B.matrix.multiply(O.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(O.projectionMatrix),B.projectionMatrixInverse.copy(O.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ua*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ut=null;function yt(B,O){if(h=O.getViewerPose(l||o),g=O,h!==null){let L=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let T=!1;L.length!==v.cameras.length&&(v.cameras.length=0,T=!0);for(let W=0;W<L.length;W++){let Y=L[W],nt=null;if(m!==null)nt=m.getViewport(Y);else{let E=d.getViewSubImage(f,Y);nt=E.viewport,W===0&&(t.setRenderTargetTextures(M,E.colorTexture,f.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(M))}let G=Q[W];G===void 0&&(G=new De,G.layers.enable(W),G.viewport=new he,Q[W]=G),G.matrix.fromArray(Y.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Y.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(nt.x,nt.y,nt.width,nt.height),W===0&&(v.matrix.copy(G.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),T===!0&&v.cameras.push(G)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let W=d.getDepthInformation(L[0]);W&&W.isValid&&W.texture&&_.init(t,W,s.renderState)}}for(let L=0;L<x.length;L++){let T=y[L],ht=x[L];T!==null&&ht!==void 0&&ht.update(T,O,l||o)}ut&&ut(B,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}let St=new uh;St.setAnimationLoop(yt),this.setAnimationLoop=function(B){ut=B},this.dispose=function(){}}},ai=new _n,B0=new se;function z0(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,hh(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,M,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,M,x):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ie&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ie&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let M=t.get(u),x=M.envMap,y=M.envMapRotation;x&&(p.envMap.value=x,ai.copy(y),ai.x*=-1,ai.y*=-1,ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),p.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(ai)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,M,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=x*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,M){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ie&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let M=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){let y=x.program;n.uniformBlockBinding(M,y)}function l(M,x){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",p));let P=x.program;n.updateUBOMapping(M,P);let A=t.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function h(M){let x=d();M.__bindingPointIndex=x;let y=i.createBuffer(),P=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let x=s[M.id],y=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,C=y.length;A<C;A++){let N=Array.isArray(y[A])?y[A]:[y[A]];for(let Q=0,v=N.length;Q<v;Q++){let b=N[Q];if(m(b,A,Q,P)===!0){let F=b.__offset,k=Array.isArray(b.value)?b.value:[b.value],q=0;for(let st=0;st<k.length;st++){let V=k[st],K=_(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+q,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,x,y,P){let A=M.value,C=x+"_"+y;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let N=P[C];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return P[C]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(M){let x=M.uniforms,y=0,P=16;for(let C=0,N=x.length;C<N;C++){let Q=Array.isArray(x[C])?x[C]:[x[C]];for(let v=0,b=Q.length;v<b;v++){let F=Q[v],k=Array.isArray(F.value)?F.value:[F.value];for(let q=0,st=k.length;q<st;q++){let V=k[q],K=_(V),z=y%P,at=z%K.boundary,ct=z+at;y+=at,ct!==0&&P-ct<K.storage&&(y+=P-ct),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=K.storage}}}let A=y%P;return A>0&&(y+=P-A),M.__size=y,M.__cache={},this}function _(M){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){let x=M.target;x.removeEventListener("dispose",p);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Fr=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,u=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Yn,this.toneMappingExposure=1;let x=this,y=!1,P=0,A=0,C=null,N=-1,Q=null,v=new he,b=new he,F=null,k=new Wt(0),q=0,st=e.width,V=e.height,K=1,z=null,at=null,ct=new he(0,0,st,V),ut=new he(0,0,st,V),yt=!1,St=new ws,B=!1,O=!1,L=new se,T=new se,ht=new j,W=new he,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function G(){return C===null?K:1}let E=n;function $(U,rt){return e.getContext(U,rt)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),E===null){let rt="webgl2";if(E=$(rt,U),E===null)throw $(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let tt,it,lt,Z,D,I,w,R,X,J,H,pt,mt,xt,It,vt,bt,Dt,Ct,Et,Gt,Bt,Zt,et;function Tt(){tt=new nm(E),tt.init(),Bt=new U0(E,tt),it=new $p(E,tt,t,Bt),lt=new I0(E),it.reverseDepthBuffer&&lt.buffers.depth.setReversed(!0),Z=new rm(E),D=new _0,I=new D0(E,tt,lt,D,it,Bt,Z),w=new Kp(x),R=new em(x),X=new ff(E),Zt=new Zp(E,X),J=new im(E,X,Z,Zt),H=new am(E,J,X,Z),Ct=new om(E,it,I),vt=new Jp(D),pt=new x0(x,w,R,tt,it,Zt,vt),mt=new z0(x,D),xt=new y0,It=new T0(tt),Dt=new Yp(x,w,R,lt,H,f,c),bt=new R0(x,H,it),et=new k0(E,Z,it,lt),Et=new Qp(E,tt,Z),Gt=new sm(E,tt,Z),Z.programs=pt.programs,x.capabilities=it,x.extensions=tt,x.properties=D,x.renderLists=xt,x.shadowMap=bt,x.state=lt,x.info=Z}Tt();let gt=new Ja(x,E);this.xr=gt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let U=tt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=tt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(st,V,!1))},this.getSize=function(U){return U.set(st,V)},this.setSize=function(U,rt,ft=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=U,V=rt,e.width=Math.floor(U*K),e.height=Math.floor(rt*K),ft===!0&&(e.style.width=U+"px",e.style.height=rt+"px"),this.setViewport(0,0,U,rt)},this.getDrawingBufferSize=function(U){return U.set(st*K,V*K).floor()},this.setDrawingBufferSize=function(U,rt,ft){st=U,V=rt,K=ft,e.width=Math.floor(U*ft),e.height=Math.floor(rt*ft),this.setViewport(0,0,U,rt)},this.getCurrentViewport=function(U){return U.copy(v)},this.getViewport=function(U){return U.copy(ct)},this.setViewport=function(U,rt,ft,dt){U.isVector4?ct.set(U.x,U.y,U.z,U.w):ct.set(U,rt,ft,dt),lt.viewport(v.copy(ct).multiplyScalar(K).round())},this.getScissor=function(U){return U.copy(ut)},this.setScissor=function(U,rt,ft,dt){U.isVector4?ut.set(U.x,U.y,U.z,U.w):ut.set(U,rt,ft,dt),lt.scissor(b.copy(ut).multiplyScalar(K).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(U){lt.setScissorTest(yt=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){at=U},this.getClearColor=function(U){return U.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(U=!0,rt=!0,ft=!0){let dt=0;if(U){let ot=!1;if(C!==null){let wt=C.texture.format;ot=wt===Ec||wt===wc||wt===bc}if(ot){let wt=C.texture.type,Lt=wt===In||wt===mi||wt===bs||wt===Ji||wt===yc||wt===Mc,Ut=Dt.getClearColor(),Nt=Dt.getClearAlpha(),kt=Ut.r,Ht=Ut.g,Ft=Ut.b;Lt?(m[0]=kt,m[1]=Ht,m[2]=Ft,m[3]=Nt,E.clearBufferuiv(E.COLOR,0,m)):(g[0]=kt,g[1]=Ht,g[2]=Ft,g[3]=Nt,E.clearBufferiv(E.COLOR,0,g))}else dt|=E.COLOR_BUFFER_BIT}rt&&(dt|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ft&&(dt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),xt.dispose(),It.dispose(),D.dispose(),w.dispose(),R.dispose(),H.dispose(),Zt.dispose(),et.dispose(),pt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",de),gt.removeEventListener("sessionend",pe),be.stop()};function Mt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let U=Z.autoReset,rt=bt.enabled,ft=bt.autoUpdate,dt=bt.needsUpdate,ot=bt.type;Tt(),Z.autoReset=U,bt.enabled=rt,bt.autoUpdate=ft,bt.needsUpdate=dt,bt.type=ot}function Pt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function qt(U){let rt=U.target;rt.removeEventListener("dispose",qt),re(rt)}function re(U){ve(U),D.remove(U)}function ve(U){let rt=D.get(U).programs;rt!==void 0&&(rt.forEach(function(ft){pt.releaseProgram(ft)}),U.isShaderMaterial&&pt.releaseShaderCache(U))}this.renderBufferDirect=function(U,rt,ft,dt,ot,wt){rt===null&&(rt=Y);let Lt=ot.isMesh&&ot.matrixWorld.determinant()<0,Ut=Jh(U,rt,ft,dt,ot);lt.setMaterial(dt,Lt);let Nt=ft.index,kt=1;if(dt.wireframe===!0){if(Nt=J.getWireframeAttribute(ft),Nt===void 0)return;kt=2}let Ht=ft.drawRange,Ft=ft.attributes.position,jt=Ht.start*kt,ne=(Ht.start+Ht.count)*kt;wt!==null&&(jt=Math.max(jt,wt.start*kt),ne=Math.min(ne,(wt.start+wt.count)*kt)),Nt!==null?(jt=Math.max(jt,0),ne=Math.min(ne,Nt.count)):Ft!=null&&(jt=Math.max(jt,0),ne=Math.min(ne,Ft.count));let ce=ne-jt;if(ce<0||ce===1/0)return;Zt.setup(ot,dt,Ut,ft,Nt);let Ve,$t=Et;if(Nt!==null&&(Ve=X.get(Nt),$t=Gt,$t.setIndex(Ve)),ot.isMesh)dt.wireframe===!0?(lt.setLineWidth(dt.wireframeLinewidth*G()),$t.setMode(E.LINES)):$t.setMode(E.TRIANGLES);else if(ot.isLine){let Ot=dt.linewidth;Ot===void 0&&(Ot=1),lt.setLineWidth(Ot*G()),ot.isLineSegments?$t.setMode(E.LINES):ot.isLineLoop?$t.setMode(E.LINE_LOOP):$t.setMode(E.LINE_STRIP)}else ot.isPoints?$t.setMode(E.POINTS):ot.isSprite&&$t.setMode(E.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)$t.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))$t.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Ot=ot._multiDrawStarts,we=ot._multiDrawCounts,Jt=ot._multiDrawCount,je=Nt?X.get(Nt).bytesPerElement:1,Ti=D.get(dt).currentProgram.getUniforms();for(let He=0;He<Jt;He++)Ti.setValue(E,"_gl_DrawID",He),$t.render(Ot[He]/je,we[He])}else if(ot.isInstancedMesh)$t.renderInstances(jt,ce,ot.count);else if(ft.isInstancedBufferGeometry){let Ot=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,we=Math.min(ft.instanceCount,Ot);$t.renderInstances(jt,ce,we)}else $t.render(jt,ce)};function Xt(U,rt,ft){U.transparent===!0&&U.side===le&&U.forceSinglePass===!1?(U.side=Ie,U.needsUpdate=!0,Vs(U,rt,ft),U.side=Zn,U.needsUpdate=!0,Vs(U,rt,ft),U.side=le):Vs(U,rt,ft)}this.compile=function(U,rt,ft=null){ft===null&&(ft=U),p=It.get(ft),p.init(rt),M.push(p),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(rt.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),U!==ft&&U.traverseVisible(function(ot){ot.isLight&&ot.layers.test(rt.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),p.setupLights();let dt=new Set;return U.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let wt=ot.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){let Ut=wt[Lt];Xt(Ut,ft,ot),dt.add(Ut)}else Xt(wt,ft,ot),dt.add(wt)}),M.pop(),p=null,dt},this.compileAsync=function(U,rt,ft=null){let dt=this.compile(U,rt,ft);return new Promise(ot=>{function wt(){if(dt.forEach(function(Lt){D.get(Lt).currentProgram.isReady()&&dt.delete(Lt)}),dt.size===0){ot(U);return}setTimeout(wt,10)}tt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Se=null;function te(U){Se&&Se(U)}function de(){be.stop()}function pe(){be.start()}let be=new uh;be.setAnimationLoop(te),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(U){Se=U,gt.setAnimationLoop(U),U===null?be.stop():be.start()},gt.addEventListener("sessionstart",de),gt.addEventListener("sessionend",pe),this.render=function(U,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(rt),rt=gt.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,rt,C),p=It.get(U,M.length),p.init(rt),M.push(p),T.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),St.setFromProjectionMatrix(T),O=this.localClippingEnabled,B=vt.init(this.clippingPlanes,O),_=xt.get(U,u.length),_.init(),u.push(_),gt.enabled===!0&&gt.isPresenting===!0){let wt=x.xr.getDepthSensingMesh();wt!==null&&ke(wt,rt,-1/0,x.sortObjects)}ke(U,rt,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(z,at),nt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,nt&&Dt.addToRenderList(_,U),this.info.render.frame++,B===!0&&vt.beginShadows();let ft=p.state.shadowsArray;bt.render(ft,U,rt),B===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=_.opaque,ot=_.transmissive;if(p.setupLights(),rt.isArrayCamera){let wt=rt.cameras;if(ot.length>0)for(let Lt=0,Ut=wt.length;Lt<Ut;Lt++){let Nt=wt[Lt];ti(dt,ot,U,Nt)}nt&&Dt.render(U);for(let Lt=0,Ut=wt.length;Lt<Ut;Lt++){let Nt=wt[Lt];Mn(_,U,Nt,Nt.viewport)}}else ot.length>0&&ti(dt,ot,U,rt),nt&&Dt.render(U),Mn(_,U,rt);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(x,U,rt),Zt.resetDefaultState(),N=-1,Q=null,M.pop(),M.length>0?(p=M[M.length-1],B===!0&&vt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function ke(U,rt,ft,dt){if(U.visible===!1)return;if(U.layers.test(rt.layers)){if(U.isGroup)ft=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(rt);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||St.intersectsSprite(U)){dt&&W.setFromMatrixPosition(U.matrixWorld).applyMatrix4(T);let Lt=H.update(U),Ut=U.material;Ut.visible&&_.push(U,Lt,Ut,ft,W.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||St.intersectsObject(U))){let Lt=H.update(U),Ut=U.material;if(dt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),W.copy(U.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),W.copy(Lt.boundingSphere.center)),W.applyMatrix4(U.matrixWorld).applyMatrix4(T)),Array.isArray(Ut)){let Nt=Lt.groups;for(let kt=0,Ht=Nt.length;kt<Ht;kt++){let Ft=Nt[kt],jt=Ut[Ft.materialIndex];jt&&jt.visible&&_.push(U,Lt,jt,ft,W.z,Ft)}}else Ut.visible&&_.push(U,Lt,Ut,ft,W.z,null)}}let wt=U.children;for(let Lt=0,Ut=wt.length;Lt<Ut;Lt++)ke(wt[Lt],rt,ft,dt)}function Mn(U,rt,ft,dt){let ot=U.opaque,wt=U.transmissive,Lt=U.transparent;p.setupLightsView(ft),B===!0&&vt.setGlobalState(x.clippingPlanes,ft),dt&&lt.viewport(v.copy(dt)),ot.length>0&&ei(ot,rt,ft),wt.length>0&&ei(wt,rt,ft),Lt.length>0&&ei(Lt,rt,ft),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ti(U,rt,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[dt.id]===void 0&&(p.state.transmissionRenderTarget[dt.id]=new Ln(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Ds:In,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let wt=p.state.transmissionRenderTarget[dt.id],Lt=dt.viewport||v;wt.setSize(Lt.z,Lt.w);let Ut=x.getRenderTarget();x.setRenderTarget(wt),x.getClearColor(k),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Dt.render(ft);let Nt=x.toneMapping;x.toneMapping=Yn;let kt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),p.setupLightsView(dt),B===!0&&vt.setGlobalState(x.clippingPlanes,dt),ei(U,ft,dt),I.updateMultisampleRenderTarget(wt),I.updateRenderTargetMipmap(wt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Ft=0,jt=rt.length;Ft<jt;Ft++){let ne=rt[Ft],ce=ne.object,Ve=ne.geometry,$t=ne.material,Ot=ne.group;if($t.side===le&&ce.layers.test(dt.layers)){let we=$t.side;$t.side=Ie,$t.needsUpdate=!0,Ei(ce,ft,dt,Ve,$t,Ot),$t.side=we,$t.needsUpdate=!0,Ht=!0}}Ht===!0&&(I.updateMultisampleRenderTarget(wt),I.updateRenderTargetMipmap(wt))}x.setRenderTarget(Ut),x.setClearColor(k,q),kt!==void 0&&(dt.viewport=kt),x.toneMapping=Nt}function ei(U,rt,ft){let dt=rt.isScene===!0?rt.overrideMaterial:null;for(let ot=0,wt=U.length;ot<wt;ot++){let Lt=U[ot],Ut=Lt.object,Nt=Lt.geometry,kt=dt===null?Lt.material:dt,Ht=Lt.group;Ut.layers.test(ft.layers)&&Ei(Ut,rt,ft,Nt,kt,Ht)}}function Ei(U,rt,ft,dt,ot,wt){U.onBeforeRender(x,rt,ft,dt,ot,wt),U.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ot.onBeforeRender(x,rt,ft,dt,U,wt),ot.transparent===!0&&ot.side===le&&ot.forceSinglePass===!1?(ot.side=Ie,ot.needsUpdate=!0,x.renderBufferDirect(ft,rt,dt,ot,U,wt),ot.side=Zn,ot.needsUpdate=!0,x.renderBufferDirect(ft,rt,dt,ot,U,wt),ot.side=le):x.renderBufferDirect(ft,rt,dt,ot,U,wt),U.onAfterRender(x,rt,ft,dt,ot,wt)}function Vs(U,rt,ft){rt.isScene!==!0&&(rt=Y);let dt=D.get(U),ot=p.state.lights,wt=p.state.shadowsArray,Lt=ot.state.version,Ut=pt.getParameters(U,ot.state,wt,rt,ft),Nt=pt.getProgramCacheKey(Ut),kt=dt.programs;dt.environment=U.isMeshStandardMaterial?rt.environment:null,dt.fog=rt.fog,dt.envMap=(U.isMeshStandardMaterial?R:w).get(U.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&U.envMap===null?rt.environmentRotation:U.envMapRotation,kt===void 0&&(U.addEventListener("dispose",qt),kt=new Map,dt.programs=kt);let Ht=kt.get(Nt);if(Ht!==void 0){if(dt.currentProgram===Ht&&dt.lightsStateVersion===Lt)return kc(U,Ut),Ht}else Ut.uniforms=pt.getUniforms(U),U.onBeforeCompile(Ut,x),Ht=pt.acquireProgram(Ut,Nt),kt.set(Nt,Ht),dt.uniforms=Ut.uniforms;let Ft=dt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ft.clippingPlanes=vt.uniform),kc(U,Ut),dt.needsLights=jh(U),dt.lightsStateVersion=Lt,dt.needsLights&&(Ft.ambientLightColor.value=ot.state.ambient,Ft.lightProbe.value=ot.state.probe,Ft.directionalLights.value=ot.state.directional,Ft.directionalLightShadows.value=ot.state.directionalShadow,Ft.spotLights.value=ot.state.spot,Ft.spotLightShadows.value=ot.state.spotShadow,Ft.rectAreaLights.value=ot.state.rectArea,Ft.ltc_1.value=ot.state.rectAreaLTC1,Ft.ltc_2.value=ot.state.rectAreaLTC2,Ft.pointLights.value=ot.state.point,Ft.pointLightShadows.value=ot.state.pointShadow,Ft.hemisphereLights.value=ot.state.hemi,Ft.directionalShadowMap.value=ot.state.directionalShadowMap,Ft.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Ft.spotShadowMap.value=ot.state.spotShadowMap,Ft.spotLightMatrix.value=ot.state.spotLightMatrix,Ft.spotLightMap.value=ot.state.spotLightMap,Ft.pointShadowMap.value=ot.state.pointShadowMap,Ft.pointShadowMatrix.value=ot.state.pointShadowMatrix),dt.currentProgram=Ht,dt.uniformsList=null,Ht}function zc(U){if(U.uniformsList===null){let rt=U.currentProgram.getUniforms();U.uniformsList=Yi.seqWithValue(rt.seq,U.uniforms)}return U.uniformsList}function kc(U,rt){let ft=D.get(U);ft.outputColorSpace=rt.outputColorSpace,ft.batching=rt.batching,ft.batchingColor=rt.batchingColor,ft.instancing=rt.instancing,ft.instancingColor=rt.instancingColor,ft.instancingMorph=rt.instancingMorph,ft.skinning=rt.skinning,ft.morphTargets=rt.morphTargets,ft.morphNormals=rt.morphNormals,ft.morphColors=rt.morphColors,ft.morphTargetsCount=rt.morphTargetsCount,ft.numClippingPlanes=rt.numClippingPlanes,ft.numIntersection=rt.numClipIntersection,ft.vertexAlphas=rt.vertexAlphas,ft.vertexTangents=rt.vertexTangents,ft.toneMapping=rt.toneMapping}function Jh(U,rt,ft,dt,ot){rt.isScene!==!0&&(rt=Y),I.resetTextureUnits();let wt=rt.fog,Lt=dt.isMeshStandardMaterial?rt.environment:null,Ut=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$n,Nt=(dt.isMeshStandardMaterial?R:w).get(dt.envMap||Lt),kt=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Ht=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ft=!!ft.morphAttributes.position,jt=!!ft.morphAttributes.normal,ne=!!ft.morphAttributes.color,ce=Yn;dt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ce=x.toneMapping);let Ve=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,$t=Ve!==void 0?Ve.length:0,Ot=D.get(dt),we=p.state.lights;if(B===!0&&(O===!0||U!==Q)){let $e=U===Q&&dt.id===N;vt.setState(dt,U,$e)}let Jt=!1;dt.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==we.state.version||Ot.outputColorSpace!==Ut||ot.isBatchedMesh&&Ot.batching===!1||!ot.isBatchedMesh&&Ot.batching===!0||ot.isBatchedMesh&&Ot.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Ot.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Ot.instancing===!1||!ot.isInstancedMesh&&Ot.instancing===!0||ot.isSkinnedMesh&&Ot.skinning===!1||!ot.isSkinnedMesh&&Ot.skinning===!0||ot.isInstancedMesh&&Ot.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Ot.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Ot.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Ot.instancingMorph===!1&&ot.morphTexture!==null||Ot.envMap!==Nt||dt.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==vt.numPlanes||Ot.numIntersection!==vt.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Ft||Ot.morphNormals!==jt||Ot.morphColors!==ne||Ot.toneMapping!==ce||Ot.morphTargetsCount!==$t)&&(Jt=!0):(Jt=!0,Ot.__version=dt.version);let je=Ot.currentProgram;Jt===!0&&(je=Vs(dt,rt,ot));let Ti=!1,He=!1,ho=!1,fe=je.getUniforms(),Bn=Ot.uniforms;if(lt.useProgram(je.program)&&(Ti=!0,He=!0,ho=!0),dt.id!==N&&(N=dt.id,He=!0),Ti||Q!==U){it.reverseDepthBuffer?(L.copy(U.projectionMatrix),Wu(L),Xu(L),fe.setValue(E,"projectionMatrix",L)):fe.setValue(E,"projectionMatrix",U.projectionMatrix),fe.setValue(E,"viewMatrix",U.matrixWorldInverse);let $e=fe.map.cameraPosition;$e!==void 0&&$e.setValue(E,ht.setFromMatrixPosition(U.matrixWorld)),it.logarithmicDepthBuffer&&fe.setValue(E,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&fe.setValue(E,"isOrthographic",U.isOrthographicCamera===!0),Q!==U&&(Q=U,He=!0,ho=!0)}if(ot.isSkinnedMesh){fe.setOptional(E,ot,"bindMatrix"),fe.setOptional(E,ot,"bindMatrixInverse");let $e=ot.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),fe.setValue(E,"boneTexture",$e.boneTexture,I))}ot.isBatchedMesh&&(fe.setOptional(E,ot,"batchingTexture"),fe.setValue(E,"batchingTexture",ot._matricesTexture,I),fe.setOptional(E,ot,"batchingIdTexture"),fe.setValue(E,"batchingIdTexture",ot._indirectTexture,I),fe.setOptional(E,ot,"batchingColorTexture"),ot._colorsTexture!==null&&fe.setValue(E,"batchingColorTexture",ot._colorsTexture,I));let uo=ft.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&Ct.update(ot,ft,je),(He||Ot.receiveShadow!==ot.receiveShadow)&&(Ot.receiveShadow=ot.receiveShadow,fe.setValue(E,"receiveShadow",ot.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Bn.envMap.value=Nt,Bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&rt.environment!==null&&(Bn.envMapIntensity.value=rt.environmentIntensity),He&&(fe.setValue(E,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Kh(Bn,ho),wt&&dt.fog===!0&&mt.refreshFogUniforms(Bn,wt),mt.refreshMaterialUniforms(Bn,dt,K,V,p.state.transmissionRenderTarget[U.id]),Yi.upload(E,zc(Ot),Bn,I)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Yi.upload(E,zc(Ot),Bn,I),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&fe.setValue(E,"center",ot.center),fe.setValue(E,"modelViewMatrix",ot.modelViewMatrix),fe.setValue(E,"normalMatrix",ot.normalMatrix),fe.setValue(E,"modelMatrix",ot.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let $e=dt.uniformsGroups;for(let fo=0,tu=$e.length;fo<tu;fo++){let Vc=$e[fo];et.update(Vc,je),et.bind(Vc,je)}}return je}function Kh(U,rt){U.ambientLightColor.needsUpdate=rt,U.lightProbe.needsUpdate=rt,U.directionalLights.needsUpdate=rt,U.directionalLightShadows.needsUpdate=rt,U.pointLights.needsUpdate=rt,U.pointLightShadows.needsUpdate=rt,U.spotLights.needsUpdate=rt,U.spotLightShadows.needsUpdate=rt,U.rectAreaLights.needsUpdate=rt,U.hemisphereLights.needsUpdate=rt}function jh(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,rt,ft){D.get(U.texture).__webglTexture=rt,D.get(U.depthTexture).__webglTexture=ft;let dt=D.get(U);dt.__hasExternalTextures=!0,dt.__autoAllocateDepthBuffer=ft===void 0,dt.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,rt){let ft=D.get(U);ft.__webglFramebuffer=rt,ft.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(U,rt=0,ft=0){C=U,P=rt,A=ft;let dt=!0,ot=null,wt=!1,Lt=!1;if(U){let Nt=D.get(U);if(Nt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(E.FRAMEBUFFER,null),dt=!1;else if(Nt.__webglFramebuffer===void 0)I.setupRenderTarget(U);else if(Nt.__hasExternalTextures)I.rebindTextures(U,D.get(U.texture).__webglTexture,D.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ft=U.depthTexture;if(Nt.__boundDepthTexture!==Ft){if(Ft!==null&&D.has(Ft)&&(U.width!==Ft.image.width||U.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(U)}}let kt=U.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Lt=!0);let Ht=D.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ht[rt])?ot=Ht[rt][ft]:ot=Ht[rt],wt=!0):U.samples>0&&I.useMultisampledRTT(U)===!1?ot=D.get(U).__webglMultisampledFramebuffer:Array.isArray(Ht)?ot=Ht[ft]:ot=Ht,v.copy(U.viewport),b.copy(U.scissor),F=U.scissorTest}else v.copy(ct).multiplyScalar(K).floor(),b.copy(ut).multiplyScalar(K).floor(),F=yt;if(lt.bindFramebuffer(E.FRAMEBUFFER,ot)&&dt&&lt.drawBuffers(U,ot),lt.viewport(v),lt.scissor(b),lt.setScissorTest(F),wt){let Nt=D.get(U.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Nt.__webglTexture,ft)}else if(Lt){let Nt=D.get(U.texture),kt=rt||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Nt.__webglTexture,ft||0,kt)}N=-1},this.readRenderTargetPixels=function(U,rt,ft,dt,ot,wt,Lt){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=D.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){lt.bindFramebuffer(E.FRAMEBUFFER,Ut);try{let Nt=U.texture,kt=Nt.format,Ht=Nt.type;if(!it.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=U.width-dt&&ft>=0&&ft<=U.height-ot&&E.readPixels(rt,ft,dt,ot,Bt.convert(kt),Bt.convert(Ht),wt)}finally{let Nt=C!==null?D.get(C).__webglFramebuffer:null;lt.bindFramebuffer(E.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(U,rt,ft,dt,ot,wt,Lt){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=D.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){let Nt=U.texture,kt=Nt.format,Ht=Nt.type;if(!it.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=U.width-dt&&ft>=0&&ft<=U.height-ot){lt.bindFramebuffer(E.FRAMEBUFFER,Ut);let Ft=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ft),E.bufferData(E.PIXEL_PACK_BUFFER,wt.byteLength,E.STREAM_READ),E.readPixels(rt,ft,dt,ot,Bt.convert(kt),Bt.convert(Ht),0);let jt=C!==null?D.get(C).__webglFramebuffer:null;lt.bindFramebuffer(E.FRAMEBUFFER,jt);let ne=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Gu(E,ne,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ft),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,wt),E.deleteBuffer(Ft),E.deleteSync(ne),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,rt=null,ft=0){U.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,U=arguments[1]);let dt=Math.pow(2,-ft),ot=Math.floor(U.image.width*dt),wt=Math.floor(U.image.height*dt),Lt=rt!==null?rt.x:0,Ut=rt!==null?rt.y:0;I.setTexture2D(U,0),E.copyTexSubImage2D(E.TEXTURE_2D,ft,0,0,Lt,Ut,ot,wt),lt.unbindTexture()},this.copyTextureToTexture=function(U,rt,ft=null,dt=null,ot=0){U.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),dt=arguments[0]||null,U=arguments[1],rt=arguments[2],ot=arguments[3]||0,ft=null);let wt,Lt,Ut,Nt,kt,Ht;ft!==null?(wt=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,Ut=ft.min.x,Nt=ft.min.y):(wt=U.image.width,Lt=U.image.height,Ut=0,Nt=0),dt!==null?(kt=dt.x,Ht=dt.y):(kt=0,Ht=0);let Ft=Bt.convert(rt.format),jt=Bt.convert(rt.type);I.setTexture2D(rt,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,rt.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,rt.unpackAlignment);let ne=E.getParameter(E.UNPACK_ROW_LENGTH),ce=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ve=E.getParameter(E.UNPACK_SKIP_PIXELS),$t=E.getParameter(E.UNPACK_SKIP_ROWS),Ot=E.getParameter(E.UNPACK_SKIP_IMAGES),we=U.isCompressedTexture?U.mipmaps[ot]:U.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,we.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,we.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ut),E.pixelStorei(E.UNPACK_SKIP_ROWS,Nt),U.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ot,kt,Ht,wt,Lt,Ft,jt,we.data):U.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ot,kt,Ht,we.width,we.height,Ft,we.data):E.texSubImage2D(E.TEXTURE_2D,ot,kt,Ht,wt,Lt,Ft,jt,we),E.pixelStorei(E.UNPACK_ROW_LENGTH,ne),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ce),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ve),E.pixelStorei(E.UNPACK_SKIP_ROWS,$t),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ot),ot===0&&rt.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(U,rt,ft=null,dt=null,ot=0){U.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,dt=arguments[1]||null,U=arguments[2],rt=arguments[3],ot=arguments[4]||0);let wt,Lt,Ut,Nt,kt,Ht,Ft,jt,ne,ce=U.isCompressedTexture?U.mipmaps[ot]:U.image;ft!==null?(wt=ft.max.x-ft.min.x,Lt=ft.max.y-ft.min.y,Ut=ft.max.z-ft.min.z,Nt=ft.min.x,kt=ft.min.y,Ht=ft.min.z):(wt=ce.width,Lt=ce.height,Ut=ce.depth,Nt=0,kt=0,Ht=0),dt!==null?(Ft=dt.x,jt=dt.y,ne=dt.z):(Ft=0,jt=0,ne=0);let Ve=Bt.convert(rt.format),$t=Bt.convert(rt.type),Ot;if(rt.isData3DTexture)I.setTexture3D(rt,0),Ot=E.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)I.setTexture2DArray(rt,0),Ot=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,rt.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,rt.unpackAlignment);let we=E.getParameter(E.UNPACK_ROW_LENGTH),Jt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),je=E.getParameter(E.UNPACK_SKIP_PIXELS),Ti=E.getParameter(E.UNPACK_SKIP_ROWS),He=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ce.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ce.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Nt),E.pixelStorei(E.UNPACK_SKIP_ROWS,kt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ht),U.isDataTexture||U.isData3DTexture?E.texSubImage3D(Ot,ot,Ft,jt,ne,wt,Lt,Ut,Ve,$t,ce.data):rt.isCompressedArrayTexture?E.compressedTexSubImage3D(Ot,ot,Ft,jt,ne,wt,Lt,Ut,Ve,ce.data):E.texSubImage3D(Ot,ot,Ft,jt,ne,wt,Lt,Ut,Ve,$t,ce),E.pixelStorei(E.UNPACK_ROW_LENGTH,we),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Jt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,je),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ti),E.pixelStorei(E.UNPACK_SKIP_IMAGES,He),ot===0&&rt.generateMipmaps&&E.generateMipmap(Ot),lt.unbindTexture()},this.initRenderTarget=function(U){D.get(U).__webglFramebuffer===void 0&&I.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?I.setTextureCube(U,0):U.isData3DTexture?I.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?I.setTexture2DArray(U,0):I.setTexture2D(U,0),lt.unbindTexture()},this.resetState=function(){P=0,A=0,C=null,lt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Tc?"display-p3":"srgb",e.unpackColorSpace=Kt.workingColorSpace===no?"display-p3":"srgb"}};var Or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ka=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Be,h=Be,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vi=new se,zl=new se,lr=[],kl=new Dn,V0=new se,xs=new Qt,_s=new gi,Ts=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),kl.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),_s.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),zl.multiplyMatrices(n,Vi),xs.matrixWorld=zl,xs.raycast(t,lr);for(let o=0,a=lr.length;o<a;o++){let c=lr[o];c.instanceId=r,c.object=this,e.push(c)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Sc,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cn=class extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ke=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new j,s=[],r=[],o=[],a=new j,c=new se;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},As=class extends Ke{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*d+this.aX,l=f*d+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends As{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var hr=new j,Xo=new Cc,qo=new Cc,Yo=new Cc,Un=class extends Ke{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(hr.subVectors(s[0],s[1]).add(s[0]),l=hr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Xo.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,_,p),qo.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,_,p),Yo.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Xo.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),qo.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Yo.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Xo.calc(c),qo.calc(c),Yo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function H0(i,t){let e=1-i;return e*e*t}function G0(i,t){return 2*(1-i)*i*t}function W0(i,t){return i*i*t}function Ms(i,t,e,n){return H0(i,t)+G0(i,e)+W0(i,n)}function X0(i,t){let e=1-i;return e*e*e*t}function q0(i,t){let e=1-i;return 3*e*e*i*t}function Y0(i,t){return 3*(1-i)*i*i*t}function Z0(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return X0(i,t)+q0(i,e)+Y0(i,n)+Z0(i,s)}var zr=class extends Ke{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Ke{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ss(t,s.x,r.x,o.x,a.x),Ss(t,s.y,r.y,o.y,a.y),Ss(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends Ke{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Ke{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Ke{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Ke{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(t,s.x,r.x,o.x),Ms(t,s.y,r.y,o.y),Ms(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Ke{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Vl(a,c.x,l.x,h.x,d.x),Vl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Wr=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Un,CubicBezierCurve:zr,CubicBezierCurve3:tc,EllipseCurve:As,LineCurve:kr,LineCurve3:ec,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Hr,SplineCurve:Gr}),nc=class extends Ke{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Wr[s.type]().fromJSON(s))}return this}},Nn=class extends nc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vr(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new zr(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new As(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class i extends ee{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new j,f=new _t,m=new j,g=new j,_=new j,p=0,u=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,m.x=u*1,m.y=-p,m.z=u*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(g)}for(let M=0;M<=e;M++){let x=n+M*h*s,y=Math.sin(x),P=Math.cos(x);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*P,o.push(d.x,d.y,d.z),f.x=M/e,f.y=A/(t.length-1),a.push(f.x,f.y);let C=c[3*A+0]*y,N=c[3*A+1],Q=c[3*A+0]*P;l.push(C,N,Q)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){let y=x+M*t.length,P=y,A=y+t.length,C=y+t.length+1,N=y+1;r.push(P,A,N),r.push(C,N,A)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ln=class i extends ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,_=[],p=n/2,u=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2));function M(){let y=new j,P=new j,A=0,C=(e-t)/n;for(let N=0;N<=r;N++){let Q=[],v=N/r,b=v*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,q=k*c+a,st=Math.sin(q),V=Math.cos(q);P.x=b*st,P.y=-v*n+p,P.z=b*V,d.push(P.x,P.y,P.z),y.set(st,C,V).normalize(),f.push(y.x,y.y,y.z),m.push(k,1-v),Q.push(g++)}_.push(Q)}for(let N=0;N<s;N++)for(let Q=0;Q<r;Q++){let v=_[Q][N],b=_[Q+1][N],F=_[Q+1][N+1],k=_[Q][N+1];t>0&&(h.push(v,b,k),A+=3),e>0&&(h.push(b,F,k),A+=3)}l.addGroup(u,A,0),u+=A}function x(y){let P=g,A=new _t,C=new j,N=0,Q=y===!0?t:e,v=y===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*v,0),f.push(0,v,0),m.push(.5,.5),g++;let b=g;for(let F=0;F<=s;F++){let q=F/s*c+a,st=Math.cos(q),V=Math.sin(q);C.x=Q*V,C.y=p*v,C.z=Q*st,d.push(C.x,C.y,C.z),f.push(0,v,0),A.x=st*.5+.5,A.y=V*.5*v+.5,m.push(A.x,A.y),g++}for(let F=0;F<s;F++){let k=P+F,q=b+F;y===!0?h.push(q,q+1,k):h.push(q+1,q,k),N+=3}l.addGroup(u,N,y===!0?1:2),u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let x=new j,y=new j,P=new j;for(let A=0;A<e.length;A+=3)m(e[A+0],x),m(e[A+1],y),m(e[A+2],P),c(x,y,P,M)}function c(M,x,y,P){let A=P+1,C=[];for(let N=0;N<=A;N++){C[N]=[];let Q=M.clone().lerp(y,N/A),v=x.clone().lerp(y,N/A),b=A-N;for(let F=0;F<=b;F++)F===0&&N===A?C[N][F]=Q:C[N][F]=Q.clone().lerp(v,F/b)}for(let N=0;N<A;N++)for(let Q=0;Q<2*(A-N)-1;Q++){let v=Math.floor(Q/2);Q%2===0?(f(C[N][v+1]),f(C[N+1][v]),f(C[N][v])):(f(C[N][v+1]),f(C[N+1][v+1]),f(C[N+1][v]))}}function l(M){let x=new j;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(M),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let M=new j;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];let y=p(M)/2/Math.PI+.5,P=u(M)/Math.PI+.5;o.push(y,1-P)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let x=o[M+0],y=o[M+2],P=o[M+4],A=Math.max(x,y,P),C=Math.min(x,y,P);A>.9&&C<.1&&(x<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,x){let y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let M=new j,x=new j,y=new j,P=new j,A=new _t,C=new _t,N=new _t;for(let Q=0,v=0;Q<r.length;Q+=9,v+=6){M.set(r[Q+0],r[Q+1],r[Q+2]),x.set(r[Q+3],r[Q+4],r[Q+5]),y.set(r[Q+6],r[Q+7],r[Q+8]),A.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),N.set(o[v+4],o[v+5]),P.copy(M).add(x).add(y).divideScalar(3);let b=p(P);_(A,v+0,M,b),_(C,v+2,x,b),_(N,v+4,y,b)}}function _(M,x,y,P){P<0&&M.x===1&&(o[x]=M.x-1),y.x===0&&y.z===0&&(o[x]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Zr=class i extends Yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xe=class extends Nn{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Nn().fromJSON(s))}return this}},Q0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,m;if(n&&(r=tg(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return Cs(r,o,e,a,c,m,0),o}};function gh(i,t,e,n,s){let r,o;if(s===ug(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Hl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Hl(r,i[r],i[r+1],o);return o&&so(o,o.next)&&(Ps(o),o=o.next),o}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||ae(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rg(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?J0(i,n,s,r):$0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ps(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=K0(_i(i),t,e),Cs(i,t,e,n,s,r,2)):o===2&&j0(i,t,e,n,s,r):Cs(_i(i),t,e,n,s,r,1);break}}}function $0(i){let t=i.prev,e=i,n=i.next;if(ae(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&Gi(s,a,r,c,o,l,g.x,g.y)&&ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ae(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<d?h<f?h:f:d<f?d:f,_=a>c?a>l?a:l:c>l?c:l,p=h>d?h>f?h:f:d>f?d:f,u=ic(m,g,t,e,n),M=ic(_,p,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=u&&y&&y.z<=M;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Gi(a,h,c,d,l,f,x.x,x.y)&&ae(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Gi(a,h,c,d,l,f,y.x,y.y)&&ae(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=u;){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Gi(a,h,c,d,l,f,x.x,x.y)&&ae(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Gi(a,h,c,d,l,f,y.x,y.y)&&ae(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function K0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!so(s,r)&&xh(s,n,n.next,r)&&Rs(s,r)&&Rs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ps(n),Ps(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function j0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cg(o,a)){let c=_h(o,a);o=_i(o,o.next),c=_i(c,c.next),Cs(o,t,e,n,s,r,0),Cs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tg(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=gh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(ag(l));for(s.sort(eg),r=0;r<s.length;r++)e=ng(s[r],e);return e}function eg(i,t){return i.x-t.x}function ng(i,t){let e=ig(i,t);if(!e)return t;let n=_h(e,i);return _i(n,n.next),_i(e,e.next)}function ig(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Rs(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&sg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function sg(i,t){return ae(i.prev,i,t.prev)<0&&ae(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=ic(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,og(s)}function og(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function ic(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ag(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lg(i,t)&&(Rs(i,t)&&Rs(t,i)&&hg(i,t)&&(ae(i.prev,i,t.prev)||ae(i,t.prev,t))||so(i,t)&&ae(i.prev,i,i.next)>0&&ae(t.prev,t,t.next)>0)}function ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function xh(i,t,e,n){let s=fr(ae(i,t,e)),r=fr(ae(i,t,n)),o=fr(ae(e,n,i)),a=fr(ae(e,n,t));return!!(s!==r&&o!==a||s===0&&ur(i,e,t)||r===0&&ur(i,n,t)||o===0&&ur(e,i,n)||a===0&&ur(e,t,n))}function ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fr(i){return i>0?1:i<0?-1:0}function lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rs(i,t){return ae(i.prev,i,i.next)<0?ae(i,t,i.next)>=0&&ae(i,i.prev,t)>=0:ae(i,t,i.prev)<0||ae(i,i.next,t)<0}function hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _h(i,t){let e=new sc(i.i,i.x,i.y),n=new sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hl(i,t,e,n){let s=new sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ug(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var on=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gl(t),Wl(n,t);let o=t.length;e.forEach(Gl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Wl(n,e[c]);let a=Q0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ts=class i extends ee{constructor(t=new Xe([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:fg,x,y=!1,P,A,C,N;u&&(x=u.getSpacedPoints(h),y=!0,f=!1,P=u.computeFrenetFrames(h,!1),A=new j,C=new j,N=new j),f||(p=0,m=0,g=0,_=0);let Q=a.extractPoints(l),v=Q.shape,b=Q.holes;if(!on.isClockWise(v)){v=v.reverse();for(let G=0,E=b.length;G<E;G++){let $=b[G];on.isClockWise($)&&(b[G]=$.reverse())}}let k=on.triangulateShape(v,b),q=v;for(let G=0,E=b.length;G<E;G++){let $=b[G];v=v.concat($)}function st(G,E,$){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(E,$)}let V=v.length,K=k.length;function z(G,E,$){let tt,it,lt,Z=G.x-E.x,D=G.y-E.y,I=$.x-G.x,w=$.y-G.y,R=Z*Z+D*D,X=Z*w-D*I;if(Math.abs(X)>Number.EPSILON){let J=Math.sqrt(R),H=Math.sqrt(I*I+w*w),pt=E.x-D/J,mt=E.y+Z/J,xt=$.x-w/H,It=$.y+I/H,vt=((xt-pt)*w-(It-mt)*I)/(Z*w-D*I);tt=pt+Z*vt-G.x,it=mt+D*vt-G.y;let bt=tt*tt+it*it;if(bt<=2)return new _t(tt,it);lt=Math.sqrt(bt/2)}else{let J=!1;Z>Number.EPSILON?I>Number.EPSILON&&(J=!0):Z<-Number.EPSILON?I<-Number.EPSILON&&(J=!0):Math.sign(D)===Math.sign(w)&&(J=!0),J?(tt=-D,it=Z,lt=Math.sqrt(R)):(tt=Z,it=D,lt=Math.sqrt(R/2))}return new _t(tt/lt,it/lt)}let at=[];for(let G=0,E=q.length,$=E-1,tt=G+1;G<E;G++,$++,tt++)$===E&&($=0),tt===E&&(tt=0),at[G]=z(q[G],q[$],q[tt]);let ct=[],ut,yt=at.concat();for(let G=0,E=b.length;G<E;G++){let $=b[G];ut=[];for(let tt=0,it=$.length,lt=it-1,Z=tt+1;tt<it;tt++,lt++,Z++)lt===it&&(lt=0),Z===it&&(Z=0),ut[tt]=z($[tt],$[lt],$[Z]);ct.push(ut),yt=yt.concat(ut)}for(let G=0;G<p;G++){let E=G/p,$=m*Math.cos(E*Math.PI/2),tt=g*Math.sin(E*Math.PI/2)+_;for(let it=0,lt=q.length;it<lt;it++){let Z=st(q[it],at[it],tt);T(Z.x,Z.y,-$)}for(let it=0,lt=b.length;it<lt;it++){let Z=b[it];ut=ct[it];for(let D=0,I=Z.length;D<I;D++){let w=st(Z[D],ut[D],tt);T(w.x,w.y,-$)}}}let St=g+_;for(let G=0;G<V;G++){let E=f?st(v[G],yt[G],St):v[G];y?(C.copy(P.normals[0]).multiplyScalar(E.x),A.copy(P.binormals[0]).multiplyScalar(E.y),N.copy(x[0]).add(C).add(A),T(N.x,N.y,N.z)):T(E.x,E.y,0)}for(let G=1;G<=h;G++)for(let E=0;E<V;E++){let $=f?st(v[E],yt[E],St):v[E];y?(C.copy(P.normals[G]).multiplyScalar($.x),A.copy(P.binormals[G]).multiplyScalar($.y),N.copy(x[G]).add(C).add(A),T(N.x,N.y,N.z)):T($.x,$.y,d/h*G)}for(let G=p-1;G>=0;G--){let E=G/p,$=m*Math.cos(E*Math.PI/2),tt=g*Math.sin(E*Math.PI/2)+_;for(let it=0,lt=q.length;it<lt;it++){let Z=st(q[it],at[it],tt);T(Z.x,Z.y,d+$)}for(let it=0,lt=b.length;it<lt;it++){let Z=b[it];ut=ct[it];for(let D=0,I=Z.length;D<I;D++){let w=st(Z[D],ut[D],tt);y?T(w.x,w.y+x[h-1].y,x[h-1].x+$):T(w.x,w.y,d+$)}}}B(),O();function B(){let G=s.length/3;if(f){let E=0,$=V*E;for(let tt=0;tt<K;tt++){let it=k[tt];ht(it[2]+$,it[1]+$,it[0]+$)}E=h+p*2,$=V*E;for(let tt=0;tt<K;tt++){let it=k[tt];ht(it[0]+$,it[1]+$,it[2]+$)}}else{for(let E=0;E<K;E++){let $=k[E];ht($[2],$[1],$[0])}for(let E=0;E<K;E++){let $=k[E];ht($[0]+V*h,$[1]+V*h,$[2]+V*h)}}n.addGroup(G,s.length/3-G,0)}function O(){let G=s.length/3,E=0;L(q,E),E+=q.length;for(let $=0,tt=b.length;$<tt;$++){let it=b[$];L(it,E),E+=it.length}n.addGroup(G,s.length/3-G,1)}function L(G,E){let $=G.length;for(;--$>=0;){let tt=$,it=$-1;it<0&&(it=G.length-1);for(let lt=0,Z=h+p*2;lt<Z;lt++){let D=V*lt,I=V*(lt+1),w=E+tt+D,R=E+it+D,X=E+it+I,J=E+tt+I;W(w,R,X,J)}}}function T(G,E,$){c.push(G),c.push(E),c.push($)}function ht(G,E,$){Y(G),Y(E),Y($);let tt=s.length/3,it=M.generateTopUV(n,s,tt-3,tt-2,tt-1);nt(it[0]),nt(it[1]),nt(it[2])}function W(G,E,$,tt){Y(G),Y(E),Y(tt),Y(E),Y($),Y(tt);let it=s.length/3,lt=M.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);nt(lt[0]),nt(lt[1]),nt(lt[3]),nt(lt[1]),nt(lt[2]),nt(lt[3])}function Y(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function nt(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wr[s.type]().fromJSON(s)),new i(n,t.options)}},fg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,c),new _t(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _t(o,1-c),new _t(l,1-d),new _t(f,1-g),new _t(_,1-u)]:[new _t(a,1-c),new _t(h,1-d),new _t(m,1-g),new _t(p,1-u)]}};function dg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends Yr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qr=class i extends ee{constructor(t=new Xe([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function l(h){let d=s.length/3,f=h.extractPoints(e),m=f.shape,g=f.holes;on.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,u=g.length;p<u;p++){let M=g[p];on.isClockWise(M)===!0&&(g[p]=M.reverse())}let _=on.triangulateShape(m,g);for(let p=0,u=g.length;p<u;p++){let M=g[p];m=m.concat(M)}for(let p=0,u=m.length;p<u;p++){let M=m[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,u=_.length;p<u;p++){let M=_[p],x=M[0]+d,y=M[1]+d,P=M[2]+d;n.push(x,y,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function pg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ye=class i extends ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new j,f=new j,m=[],g=[],_=[],p=[];for(let u=0;u<=n;u++){let M=[],x=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&c===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let A=P/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(A+y,1-x),M.push(l++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let x=h[u][M+1],y=h[u][M],P=h[u+1][M],A=h[u+1][M+1];(u!==0||o>0)&&m.push(x,y,A),(u!==n-1||c<Math.PI)&&m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var es=class i extends ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new j,d=new j,f=new j;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let _=g/s*r,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,M=(s+1)*m+g;o.push(_,p,M),o.push(p,u,M)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ns=class i extends ee{constructor(t=new Hr(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new j,c=new j,l=new _t,h=new j,d=[],f=[],m=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new zt(d,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(m,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),M(),u()}function p(x){h=t.getPointAt(x/e,h);let y=o.normals[x],P=o.binormals[x];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,N=Math.sin(C),Q=-Math.cos(C);c.x=Q*y.x+N*P.x,c.y=Q*y.y+N*P.y,c.z=Q*y.z+N*P.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let P=(s+1)*(x-1)+(y-1),A=(s+1)*x+(y-1),C=(s+1)*x+y,N=(s+1)*(x-1)+y;g.push(P,A,N),g.push(A,C,N)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)l.x=x/e,l.y=y/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,a=2*e-n;break;case Qc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=t,c=2*n-e;break;case Qc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,u=-f*p+2*f*_-f*g,M=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-m)*p+(1.5+m)*_+.5*g,y=m*p-m*_;for(let P=0;P!==a;++P)r[P]=u*o[h+P]+M*o[l+P]+x*o[c+P]+y*o[d+P];return r}},oc=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},ac=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Da;var vi=class extends un{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=yr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends un{};cc.prototype.ValueTypeName="color";var lc=class extends un{};lc.prototype.ValueTypeName="number";var hc=class extends is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},$r=class extends un{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends un{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=yr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends un{};uc.prototype.ValueTypeName="vector";var Xl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},gg=new fc,ss=class{constructor(t){this.manager=t!==void 0?t:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var An={},dc=class extends Error{constructor(t,e){super(t),this.response=e}},Jr=class extends ss{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Xl.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(An[t]!==void 0){An[t].push({onLoad:e,onProgress:n,onError:s});return}An[t]=[],An[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=An[t],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,g=m!==0,_=0,p=new ReadableStream({start(u){M();function M(){d.read().then(({done:x,value:y})=>{if(x)u.close();else{_+=y.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let A=0,C=h.length;A<C;A++){let N=h[A];N.onProgress&&N.onProgress(P)}u.enqueue(y),M()}},x=>{u.error(x)})}}});return new Response(p)}else throw new dc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{Xl.add(t,l);let h=An[t];delete An[t];for(let d=0,f=h.length;d<f;d++){let m=h[d];m.onLoad&&m.onLoad(l)}}).catch(l=>{let h=An[t];if(h===void 0)throw this.manager.itemError(t),l;delete An[t];for(let d=0,f=h.length;d<f;d++){let m=h[d];m.onError&&m.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Kr=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zo=new se,ql=new j,Yl=new j,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mc=class extends pc{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rc="\\[\\]\\.:\\/",xg=new RegExp("["+Rc+"]","g"),Pc="[^"+Rc+"]",_g="[^"+Rc.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Pc),yg=/(WCOD+)?/.source.replace("WCOD",_g),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),bg=new RegExp("^"+vg+yg+Mg+Sg+"$"),wg=["material","materials","bones","map"],gc=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xg,"")}static parseTrackName(t){let e=bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=gc;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);var Zl=new _t,to=class{constructor(t=new _t(1/0,1/0),e=new _t(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zl.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zl).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var vn=class{constructor(){this.type="ShapePath",this.color=new Wt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Nn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(u){let M=[];for(let x=0,y=u.length;x<y;x++){let P=u[x],A=new Xe;A.curves=P.curves,M.push(A)}return M}function n(u,M){let x=M.length,y=!1;for(let P=x-1,A=0;A<x;P=A++){let C=M[P],N=M[A],Q=N.x-C.x,v=N.y-C.y;if(Math.abs(v)>Number.EPSILON){if(v<0&&(C=M[A],Q=-Q,N=M[P],v=-v),u.y<C.y||u.y>N.y)continue;if(u.y===C.y){if(u.x===C.x)return!0}else{let b=v*(u.x-C.x)-Q*(u.y-C.y);if(b===0)return!0;if(b<0)continue;y=!y}}else{if(u.y!==C.y)continue;if(N.x<=u.x&&u.x<=C.x||C.x<=u.x&&u.x<=N.x)return!0}}return y}let s=on.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Xe,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;let d=[],f=[],m=[],g=0,_;f[g]=void 0,m[g]=[];for(let u=0,M=r.length;u<M;u++)a=r[u],_=a.getPoints(),o=s(_),o=t?!o:o,o?(!h&&f[g]&&g++,f[g]={s:new Xe,p:_},f[g].s.curves=a.curves,h&&g++,m[g]=[]):m[g].push({h:a,p:_[0]});if(!f[0])return e(r);if(f.length>1){let u=!1,M=0;for(let x=0,y=f.length;x<y;x++)d[x]=[];for(let x=0,y=f.length;x<y;x++){let P=m[x];for(let A=0;A<P.length;A++){let C=P[A],N=!0;for(let Q=0;Q<f.length;Q++)n(C.p,f[Q].p)&&(x!==Q&&M++,N?(N=!1,d[Q].push(C)):u=!0);N&&d[x].push(C)}}M>0&&u===!1&&(m=d)}let p;for(let u=0,M=f.length;u<M;u++){c=f[u].s,l.push(c),p=m[u];for(let x=0,y=p.length;x<y;x++)c.holes.push(p[x].h)}return l}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Jn=Math.PI,Ic=Jn*2;function ro(i){let t=document.createElement("canvas"),e=i==="jib",n=i==="pennant",s=i==="main"?2:1;t.width=1024*s,t.height=1024*s;let r=t.getContext("2d");r.scale(s,s);let o=(g,..._)=>{r.beginPath();for(let p of _)r.lineTo(...p);r.closePath(),r.fillStyle=g,r.fill()},a=(g,_,p,u)=>{r.beginPath(),r.arc(g,_,p,0,Ic),r.fillStyle=u,r.fill()},c=(g,_,p)=>{r.beginPath(),r.arc(0,0,g,0,Ic),r.lineWidth=_,r.strokeStyle=p,r.stroke()},l=(g,_,p=1)=>{r.lineWidth=p,r.strokeStyle=_,r.stroke(new Path2D(g))},h=(g,_)=>{r.fillStyle=_,r.fill(new Path2D(g))},d=(g,_,p,u,M)=>{let x=r.createLinearGradient(g,_,p,u);for(let[y,P]of M)x.addColorStop(y,P);return x};if(r.fillStyle=d(0,0,0,1024,[[0,"#e2af6c"],[.06,"#ffe9c3"],[.4,"#fffae7"],[.76,"#fff6de"],[1,"#ffe4b2"]]),r.fillRect(0,0,1024,1024),n||e){let g=d(0,0,0,1024,[[0,"#fa3527"],[.3,"#ff4930"],[.61,"#fa3426"],[1,"#c01a22"]]);if(n){r.fillStyle=g,r.fillRect(0,0,1024,1024),r.fillStyle="#ffb641";for(let _ of[42,956])r.fillRect(0,_,1024,24);r.fillStyle="#ffb33f",r.fillRect(9,0,5,1024),r.fillRect(20,0,2,1024),o("#ffe591",[93,177],[105,441],[145,512],[105,581],[93,847],[81,581],[41,512],[81,441])}else for(let _=0;_<5;_+=2)r.fillStyle=g,r.fillRect(_*204.8,0,205,1024),r.fillStyle="#ffcc8d",r.fillRect(_*204.8+9,0,3.8,1024),r.fillRect(_*204.8+192,0,3.8,1024)}if(!n){let g=e?5:i==="main"?10:8,_=1024/g;for(let p=1;p<g;p++){let u=p*_;r.fillStyle=d(u-26,0,u+27,0,[[0,"#b86a1900"],[.37,"#a7642414"],[.49,"#ae782a34"],[.52,"#fff8df55"],[1,"#ffffff00"]]),r.fillRect(u-26,0,53,1024),l("M"+u+" 0v1024","#ac723b92",1.8),l("M"+(u+6)+" 0v1024","#cb8d4659",1),r.setLineDash([6,5]),l("M"+(u-4)+" 0v1024","#a8643169",1.7),r.setLineDash([]),e||(o("#c67d3422",[u-9,0],[u,143+p%3*53],[u+5,0]),o("#b56d2616",[u,1024],[u+14,885],[u+6,1024]))}for(let p of[260,741])l("M0 "+p+"h1024","#b9672638",2),l("M0 "+(p+3)+"h1024","#fffef09e",2);if(!e)for(let[p,u,M]of[[0,0,0],[1024,0,Jn/2],[1024,1024,Jn],[0,1024,-Jn/2]])r.save(),r.translate(p,u),r.rotate(M),h("M0 0 H179 Q37 42 0 174 Z","#c07d3029"),l("M169 0Q35 40 0 169","#aa62295e",2.4),l("M12 116Q120 139 116 12 M18 130Q135 149 130 18","#bc773f8a",2),r.setLineDash([5,4]),l("M162 0Q34 34 0 162","#984e2a99",1.8),r.setLineDash([]),r.restore();for(let[p,u,M]of[[2,12,"#aa5c20bb"],[10,4,"#ffd77e"],[18,1.8,"#be773ac2"],[25,1,"#df9f56ab"]])r.strokeStyle=M,r.lineWidth=u,r.strokeRect(p,p,1024-p*2,1024-p*2);if(r.setLineDash([4.5,4.5]),r.strokeStyle="#8c4c249a",r.lineWidth=1.5,r.strokeRect(14,14,996,996),r.setLineDash([]),!e){l("M22 991H1002","#c27c22",3),l("M28 982H996","#f0b547",1.8);for(let p=0;p<17;p++)r.save(),r.translate(72+p*55,983),o("#cd8b2f",[0,-8],[11,0],[0,7],[-11,0]),p%4===0&&o("#167977",[0,-5],[6,0],[0,4],[-6,0]),r.restore();for(let p=0;p<=12;p++){let u=25+p*81.18;a(u,24,7,"#c78325"),a(u,24,4,"#65432c")}}}if(i==="main"){r.save(),r.translate(481,463),r.scale(.973,.943);let g="#075665",_="#018889",p="#53c5ac",u="#9c521f",M="#efac32",x="#ffe795",y=d(-301,-168,284,190,[[0,"#be7623"],[.2,"#ffda67"],[.34,"#f4af26"],[.72,"#e1991b"],[.88,"#ffd556"],[1,"#c38129"]]);c(301,2.4,"#aa6e3199"),c(286,18,u),c(286,14,y),c(291,2,x),c(273,3,M),c(247,2.7,"#cf8022"),c(210,1.5,"#e3a0428a");for(let P=0;P<96;P++){r.save(),r.rotate(P*Ic/96);let A=P%3===0?19:8;r.fillStyle=P%3===0?"#ab6422":"#cd8c2f",r.fillRect(-1.5,-272,3,A),P%12===6&&(a(0,-286,8,u),a(0,-286,5,x)),P%12===0&&(o(u,[-15,-291],[0,-323],[15,-291],[0,-276]),o(M,[-12,-291],[0,-318],[12,-291],[0,-279])),r.restore()}for(let P=0;P<3;P++){r.save(),P===0&&r.rotate(Jn/8),P===1&&r.rotate(Jn/4);let A=[194,305,361][P],C=[24,36,60][P];for(let N=0;N<(P?4:8);N++){if(o(P===2?u:"#c18527",[0,-A-6],[-C-6,-C-5],[0,0],[C+6,-C-5]),o(P===2?g:"#da8d23",[0,-A],[-C,-C],[0,0]),o(P===2?_:"#ffcd4c",[0,-A],[0,0],[C,-C]),o(P===2?p:x,[0,-A],[0,-C],[3,-C]),P===2&&(o("#ffbf43",[0,-390],[17,-348],[0,-356],[-17,-348]),o("#ffef98",[0,-390],[0,-356],[-17,-348]),o("#8c531c",[0,-344],[10,-325],[0,-304],[-10,-325]),o(M,[0,-340],[7,-325],[0,-309],[-7,-325]),N===0)){for(let Q of[-1,1])r.save(),r.scale(Q,1),h("M0 -381 C9 -406 39 -405 33 -381 C25 -369 19 -380 22 -387 Q8 -385 0 -363Z",y),r.restore();o(y,[0,-430],[12,-405],[0,-370],[-12,-405]),l("M-15 -382H15",u,4)}r.rotate(P?Jn/2:Jn/4)}r.restore()}a(0,0,33,u),a(0,0,30,M),a(0,0,24,x),a(0,0,20,g),a(4,-4,14,_),a(6,-9,4,"#befff6"),r.restore()}let f=new cn(t);f.colorSpace=Pe,f.anisotropy=6;let m=new hn({map:f,side:le,emissive:3284746,emissiveIntensity:.42});return m.name=i,m.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 uv=vMapUv;
      float sun=clamp(dot(normal,normalize((viewMatrix*vec4(.53,.73,.45,0.)).xyz)),0.,1.);
      float fold=smoothstep(.35,.88,uv.y)*(1.-smoothstep(.0,.45,uv.x));
      float hem=1.-smoothstep(.0,.145,uv.y);
      vec3 cel=mix(vec3(.64,.51,.47),vec3(.9,.786,.699),smoothstep(.15,.202,sun));
      cel=mix(cel,vec3(1.13,1.078,1.013),smoothstep(.47,.515,sun));
      vec3 soft=vec3(.98,.975,.948)+vec3(.272,.217,.132)*exp(-pow(abs(uv.x-.676)*3.95,2.));
      cel*=soft-vec3(.13,.21,.23)*hem-vec3(.14,.155,.17)*fold;
      outgoingLight=mix(diffuseColor.rgb * cel, outgoingLight, .26);
      #include <opaque_fragment>`)},m}function vh({block:i,rod:t,rim:e,oval:n,line:s,join:r,surface:o,shape:a,flank:c,h:l,w:h,X:d,mix:f,teak:m,oak:g,sun:_,gold:p,amber:u,dark:M,rope:x}){let y=2*Math.PI,P=(F,k)=>Array.from({length:F+1},(q,st)=>k(st/F)),A=6958878,C=16772507,N=12478752;function Q(F,k=1){let q=(V,K,z)=>F((V-.5)*.49*k,(K-.5)*.578*k+K*(Math.sqrt(Math.max(0,1-(2*V-1)**2))-.8)*.16*k,z);function st(V,K,z,at){let ct=o(16,6,(ut,yt)=>q((ut-.5)*V+.5,(yt-.5)*V+.5,K));at&&(ct.fit=3),r(ct,z)}st(1.09,.025,A),st(.998,.045,p),st(.905,.06,N),st(.795,.074,16755754,!0);for(let V of[-1,1])for(let K=0;K<=4;K++){let z=K*.25-.51,at=Math.max(.105,.105-z),ct=Math.min(.895,.895-z);ct-at>.01&&s(P(8,ut=>{let yt=f(at,ct,ut),St=yt+z;return q(V<0?1-St:St,yt,.082)}),.009,A,8,4)}for(let V of[0,1]){let K=V?.945:.055;s([q(K,.025,.085),q(K,.79,.085)],.013,_,2,5)}s(P(18,V=>q(V,.997,.08)),.014,C,24,5),s(P(6,V=>q(V,.046,.09)),.018,u,6,6),n(q(.5,.995,.093),[.031,.055,.034],_)}for(let F of[-1,1]){let K=function(at,ct,ut=p,yt=.055){let St=new Un(at.map(([L,T])=>new j(L,T,0))),B=P(30,L=>St.getPoint(L)),O=o(30,6,(L,T)=>{let ht=Math.round(30*L),W=B[ht],Y=B[Math.max(0,ht-1)],nt=B[Math.min(30,ht+1)],G=Math.atan2(nt.y-Y.y,nt.x-Y.x),E=ct*(.04+Math.pow(Math.sin(Math.PI*L),.69))*Math.cos(T*Math.PI);return st(W.x-Math.sin(G)*E,W.y+Math.cos(G)*E,yt+.68*ct*Math.sin(T*Math.PI)*Math.sin(Math.PI*L))});r(O,ut)},k=(at,ct,ut=0)=>[at,l(at)+ct,F*(h(at)+ut)],q=(at,ct,ut,yt,St=-4.25,B=4.3)=>s(P(68,O=>k(f(St,B,O),at,ct)),ut,yt,82);q(-.008,0,.074,A),q(.049,.024,.027,15244340),q(-.064,.025,.03,p),q(.375,-.012,.049,m),q(.417,-.012,.024,_),q(.319,0,.013,p);for(let[at,ct,ut]of[[.604,.035,p],[.579,.015,u],[.62,.01,_],[.975,.013,_],[.94,.011,N]]){let yt=P(80,St=>{let[B,O,L]=a(d(St),at);return[B,O,F*L]});s(yt,ct,ut,82,6)}for(let at=0;at<=30;at++){let ct=d(at/30);at%5===0?(t(k(ct,-.022),k(ct,.454),.061,m,.058,8),t(k(ct,.406),k(ct,.46),.08,p,.077),t(k(ct,.46),k(ct,.49),.058,N,.037),t(k(ct,.025),k(ct,.106),.073,u,.066)):(t(k(ct,.044),k(ct,.343),.027,g,.029,7),t(k(ct,.047),k(ct,.147),.048,m,.029,7),t(k(ct,.237),k(ct,.319),.028,14518840,.041,7),t(k(ct,.14),k(ct,.172),.037,p,.036,7))}for(let at of[-3.76,-3.19,-2.62]){let ct=l(at)-.475;Q((ut,yt,St)=>c(at+ut,ct+yt,F,St))}let st=(at,ct,ut)=>c(at,l(at)+ct,F,ut),V=[[-4.106,-.814],[-3.77,-.838],[-3.43,-.848],[-3.1,-.838],[-2.88,-.832],[-2.53,-.798],[-2.36,-.59],[-2.31,-.34],[-2.14,-.16],[-1.88,-.091]];for(let[at,ct,ut]of[[-.027,A,.059],[0,p,.036],[.041,_,.011]])s(V.map(([yt,St])=>st(yt,St+at,.077)),ut,ct,36);for(let at of[-3.98,-3.51,-2.926,-2.4])s([st(at,-.792,.074),st(at,-.629,.061),st(at,-.202,.052)],.025,N,7),n(st(at,-.768,.095),[.033,.046,.03],p);for(let at of[-1.34,-.15,1.035]){let ct=l(at)-.528,[ut,yt,St]=c(at,ct,F,.045),B=at*.043;t([ut,yt,St-F*.08],[ut,yt,St+F*.025],.2,5383976,.194,26),t([ut,yt,St+F*.028],[ut,yt,St+F*.049],.155,340554,.159,32),e([ut,yt,St+F*.056],.168,.03,p,F*B),e([ut,yt,St+F*.065],.142,.01,_,F*B),e([ut,yt,St+F*.046],.199,.011,u,F*B),n([ut-.045,yt+.057,St+F*.053],[.06,.019,.009],4241621),n([ut-.102,yt+.009,St+F*.053],[.012,.011,.01],_);for(let O=0;O<8;O++){let L=Math.sin(O*y/8),T=Math.cos(O*y/8);n([ut+.17*L,yt+.17*T,St+F*(.087-B*L*.15)],[.01,.01,.011],C)}}K([[1.89,-.42],[2.12,-.57],[2.49,-.588],[2.89,-.394],[3.25,-.234],[3.54,-.281],[3.55,-.436],[3.397,-.502],[3.28,-.45],[3.32,-.37],[3.39,-.384]],.043),K([[2.26,-.563],[2.12,-.476],[2.165,-.334],[2.286,-.316],[2.343,-.405],[2.29,-.45],[2.254,-.415]],.031,_),K([[2.44,-.58],[2.69,-.669],[2.97,-.709],[3.16,-.6],[3.06,-.521],[2.983,-.606]],.033),K([[2.503,-.557],[2.61,-.381],[2.858,-.247]],.053,_),K([[2.477,-.518],[2.452,-.361],[2.562,-.29]],.036,p),K([[2.68,-.587],[2.846,-.506],[3.03,-.466]],.037,_),K([[3.32,-.73],[3.498,-.605],[3.699,-.571],[3.89,-.342],[4.13,-.156]],.059),K([[3.701,-.566],[3.661,-.336],[3.75,-.186]],.056,_),K([[3.619,-.794],[3.77,-.717],[3.828,-.628],[4.066,-.399]],.031,_);for(let at of[-1.945,-.75,.43,1.702]){let ut=at>1?.127:.069,yt=(St,B,O)=>r(o(6,5,(L,T)=>st(at+(L-.5)*St*1.72,-.464+(T-.5)*St*2.35*(1-Math.abs(2*L-1)),B)),O);yt(ut*1.14,.073,N),yt(ut,.083,_),yt(ut*.69,.09,562067);for(let St of[-1,1]){let B=at+St*.305;K([[B,-.464],[at+.104*St,-.464+.024],[at+ut*St*.47,-.464]],.015,p)}}let z=(at,ct,ut)=>[at,ct,F*ut];s([z(3.64,-.33,.047),z(4.09,.44,.066),z(4.424,1.43,.079),z(4.584,1.897,.08),z(4.934,2.104,.056),z(5.003,2.258,.048),z(4.847,2.349,.05),z(4.72,2.277,.06),z(4.78,2.2,.06)],.04,p,40),n(z(4.807,2.22,.048),[.052,.049,.043],236956),s([z(4.075,.461,.09),z(4.366,1.48,.096),z(4.475,1.864,.088),z(4.684,2.132,.085)],.019,_),s([z(4.12,1.665,.16),z(4.8,1.94,.16),z(5.51,2.687,.019)],.016,x)}let v=l(-4.25),b=(F,k)=>{let[q,st,V]=a(-4.25,F);return[q-.18*(1-k*k),st,V*k]};for(let[F,k,q]of[[.605,.04,p],[.632,.016,_],[.95,.016,u],[1,.071,m]])s(P(20,st=>b(F,st*2-1)),k,q,22);for(let F of[0,.38,.42])s(P(22,k=>{let[q,st,V]=b(1,2*k-1);return[q,st+F,V]}),F===.42?.018:.043,F===.42?p:m);for(let F=-5;F<=5;F++){let[k,q,st]=b(1,F/6);t([k,q,st],[k,q+.38,st],.028,g),t([k,q+.09,st],[k,q+.146,st],.039,u)}for(let F of[-.535,0,.535])Q((k,q,st)=>{let V=1-(.474-q)/2.46,K=(F+k)/.868,[z,at,ct]=b(V,K);return[z-st,at,ct]},.95);r(o(14,1,(F,k)=>{let[q,st,V]=b(1,F*2-1);return[f(q,-4.24,k),st,V]}),g),s([[3.31,-.62,0],[3.91,.222,0],[4.325,1.375,0],[4.49,2.11,0],[4.76,2.35,0]],.102,m)}function Eg(){let i=1474,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=document.createElement("canvas");e.width=1536,e.height=1024;let n=e.getContext("2d");n.fillStyle="#b9b9b9",n.fillRect(0,0,1536,1024);for(let r=0;r<16;r++){n.save(),n.translate(0,64*r),n.beginPath(),n.rect(0,0,1536,64),n.clip(),n.fillStyle="rgba(50,50,50,"+.105*t()+")",n.fillRect(0,0,1536,64);let o=n.createLinearGradient(0,0,0,64);o.addColorStop(0,"#00000067"),o.addColorStop(.045,"#09090939"),o.addColorStop(.24,"#33333304"),o.addColorStop(.76,"#ffffff00"),o.addColorStop(.95,"#ffffff39"),o.addColorStop(.988,"#ffffffa1"),o.addColorStop(1,"#0000006c"),n.fillStyle=o,n.fillRect(0,0,1536,64);for(let a=0;a<32;a++){let c=t()*1640-145,l=2+59*t(),h=42+299*t(),d=t()*18-9;n.fillStyle=t()>.5?"#ffffff80":"#403a383c",n.beginPath(),n.moveTo(c,l),n.bezierCurveTo(c+.31*h,l+d,c+.58*h,l-d,c+h,l+d*.34),n.bezierCurveTo(c+.51*h,l-d+5*t(),c+.29*h,l+d+4*t(),c,l),n.fill()}for(let a=t()*385+195;a<1536;a+=t()*115+368){n.fillStyle="#3f393987",n.fillRect(a,0,2,64),n.fillStyle="#f0eeee85",n.fillRect(a+2,0,1.3,64);for(let c of[-9,10])for(let l of[11,53])n.fillStyle="#36302f8a",n.beginPath(),n.arc(a+c,l,2.2,0,Math.PI*2),n.fill()}n.restore()}let s=new cn(e);return s.anisotropy=6,s.wrapS=s.wrapT=pi,s}function yh(){let i=Eg(),t=new hn({vertexColors:!0,side:le});return t.onBeforeCompile=e=>{e.uniforms.deckGrain={value:i},e.vertexShader=`attribute vec3 info; varying vec3 vFit;varying vec3 vBoat;
`+e.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vFit=info; vBoat=position;`),e.fragmentShader=`uniform sampler2D deckGrain; varying vec3 vFit; varying vec3 vBoat;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 viewDir=normalize(vViewPosition);
       vec3 sunDir=normalize((viewMatrix*vec4(.74,.62,.27,0.)).xyz);
       float spec=pow(clamp(dot(normal,normalize(viewDir+sunDir)),0.,1.),26.);
       float metal=smoothstep(.71,.85,diffuseColor.r)*(1.-smoothstep(.275,.52,diffuseColor.b));
       float edge=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
       float board=texture2D(deckGrain,vFit.yz).r;
       float wood=smoothstep(.1,.2,vFit.x)*(1.-smoothstep(2.1,2.2,vFit.x));
       float ao=1.;
       if(vFit.x>.9 && vFit.x<1.1){
          float rimGap=1.-vFit.z;
          ao=.62+.38*smoothstep(.01,.13,rimGap);
          ao*=.87+.13*smoothstep(.01,.067,abs(rimGap-.397));
       }else if(vFit.x>1.8 && vFit.x<2.1){
          ao=.55+.45*smoothstep(.0,.105,min(vFit.z,1.-vFit.z));
          ao*=.62+.38*smoothstep(.12,.59,min(distance(vBoat.xz,vec2(.70,0.)),distance(vBoat.xz,vec2(-2.41,0.))));
       }
       if(vFit.x>2.7){
          vec2 coords=vFit.yz;
          float d=distance(coords,vec2(.50,.45));
          outgoingLight=mix(vec3(1.,.317,.016),vec3(1.46,1.16,.405),1.-smoothstep(.125,.62,d));
       }else{
          outgoingLight*=mix(1.,(board*1.52-.046)*ao,wood);
          outgoingLight*=.92+.179*smoothstep(.31,.43,dot(normal,sunDir));
          outgoingLight+=vec3(1.,.77,.443)*(spec*.106+metal*(smoothstep(.32,.44,spec)*.483+spec*.31)+edge*.057);
          outgoingLight+=vec3(.001,.043,.082)*(1.-smoothstep(-.2,.65,vBoat.y));
       }
       #include <opaque_fragment>`)},t}function Mh({block:i,rod:t,rim:e,oval:n,line:s,h:r,w:o,join:a}){let c=Math.PI*2,l=16758059,h=16768885,d=13267231,f=2111562,m=5580586,g=9845787,_=12016680,p=16172162,u=479333;function M(A,C,N,Q){let v=r(A),b=(V,K,z)=>[A+N*V,v+N*K,C+N*z];function F(V,K,z=Q,at=c,ct=16){let ut=V.map(([yt,St])=>new _t(N*yt,N*St));a(new Xr(ut,ct,z,at),K,[A,v,C])}let k=[[.209,-.05],[.239,.09],[.259,.285],[.242,.49],[.221,.587],[.194,.587],[.192,.558]],q=[11818278,13462060,12409895,14057528,12869924];for(let V=0;V<16;V++)F(k,q[V%q.length],Q+V*c/16,c/16,1);function st(V,K,z){F([[K-.016,V-.031],[K+.008,V-.031],[K+.015,V-.024],[K+.015+z,V+.024],[K+.01+z,V+.03],[K+z-.018,V+.03]],f),F([[K+.015,V+.012],[K+.016+z,V+.023]],5600387);for(let at=0;at<6;at++){let ct=Q+at*c/6,ut=yt=>b(yt*Math.sin(ct),V,yt*Math.cos(ct));t(ut(K+.009),ut(K+.019),.014*N,l,.012*N,6)}}st(.085,.237,.008),st(.484,.242,-.007),F([[.224,.563],[.229,.574],[.222,.592],[.193,.592],[.191,.57]],d),t(b(0,.544,0),b(0,.567,0),N*.196,14850896,N*.196,16);for(let V of[-.08,.044]){let K=Math.sqrt(.035721-V*V);t(b(V,.567,-K),b(V,.567,K),N*.0055,g,N*.0055,4)}t(b(.108,.566,.052),b(.108,.581,.052),N*.038,m,N*.037,9),t(b(.108,.58,.052),b(.108,.599,.052),N*.027,p,N*.031,9)}M(1.48,.46,1,.2),M(1.9,.844,.853,-.4);function x(A,C){let N=r(A),Q=(b,F,k)=>[A+b,N+F,C+k];i(Q(0,.122,0),[.748,.31,.454],g);for(let b of[-1,1]){for(let F=0;F<2;F++)i(Q(0,.103+F*.102,b*.23),[.74,.095,.023],F?12407590:13329960);i(Q(0,.043,b*.23),[.767,.055,.039],m),i(Q(0,.271,b*.233),[.776,.039,.037],l)}function v(b,F,k,q,st,V,K){let z=new ln(k,k,F,V,1,!1,q,st);a(z.rotateZ(-Math.PI/2),K,Q(b,.287,0))}v(0,.745,.228,Math.PI,Math.PI,12,g);for(let b=0;b<6;b++)v(0,.751,.236,Math.PI+b*c/12,c/12-.024,2,b%2?11093019:13197347);for(let b of[-.268,.268]){v(b,.069,.249,Math.PI,Math.PI,12,l);for(let F of[-1,1]){i(Q(b,.153,F*.245),[.068,.3,.023],l);for(let k of[.069,.22])t(Q(b,k,F*.254),Q(b,k,F*.266),.017,d,.013,6)}}i(Q(0,.26,.259),[.158,.183,.041],d),i(Q(0,.265,.279),[.146,.156,.016],h),t(Q(0,.282,.283),Q(0,.282,.295),.026,m,.026,8),i(Q(0,.245,.293),[.024,.049,.008],m)}x(-1.643,.878);function y(A,C){let N=C*(o(A)-.306),Q=(k,q,st)=>[A+k,r(A+k)+q,N+C*st],v=new Ue(.319,.046,.132).rotateZ(Math.atan((r(A+.16)-r(A-.16))/.32));a(v,f,Q(0,.025,0));for(let k of[-1,1])t(Q(k*.062,.031,0),Q(k*.067,.142,0),.046,d,.03,8),t(Q(0,.132,0),Q(k*.205,.151,0),.04,l,.027,8),t(Q(k*.197,.15,0),Q(k*.231,.165,0),.028,l,.018,8);let b=[Q(-.131,.103,0),Q(-.088,.095,.063),Q(.083,.082,.061),Q(.119,.067,0),Q(.075,.054,-.082),Q(-.165,.035,-.105)];s(b,.018,p,17,5);let F=[];for(let k=0;k<=42;k++){let q=k*c/14,st=.212-.144*k/42;F.push(Q(-.165-1.1*st*Math.sin(q),.027,-.316+st*Math.cos(q)))}s(F,.022,p,68,5)}y(.419,1),y(2.17,-1);function P(A,C){let N=r(A),Q=(b,F,k)=>[A+b,N+F,C+k],v=(b,F,k,q,st,V=12)=>t(Q(0,b,0),Q(0,F,0),k,st,q,V);v(-.108,.109,.14,.133,g),v(.1,.141,.149,.124,l),v(.14,.454,.11,.075,u),v(.435,.479,.106,.129,d),v(.476,.577,.122,.214,l,20),v(.576,.603,.214,.212,h,20),v(.603,.612,.185,.185,u,20);for(let b=0;b<12;b++){let F=b*c/12;i(Q(.154*Math.sin(F),.616,.154*Math.cos(F)),[.013,.008,b%3?.025:.045],b%3?p:l,F)}for(let b of[-1,1])t(Q(0,.628,0),Q(b*.127,.628,b*.054),.033,b===1?16726048:16773837,.002,4);v(.635,.665,.026,.021,h,8)}P(-2.89,.742)}var ue=(i,t,e)=>new j(i,t,e),Kn=Math.PI,Tg=2*Kn;function Sh(){let i=new Me,t=[],e=[],n=[],s=[],r=[],o=[],a=16759608,c=16768885,l=14121500,h=12016680,d=10109213,f=5448746,m=6502692,g=418933;function _(W,Y,nt,G,E){G&&W.applyQuaternion(new xn().setFromUnitVectors(ue(0,1,0),G.clone().normalize())),E&&W.rotateY(E),nt&&W.translate(...nt);let $=W.attributes.position,tt=W.attributes.normal,it=W.index,lt=e.length/3,Z=new Wt(Y);for(let D=0;D<$.count;D++)if(e.push($.getX(D),$.getY(D),$.getZ(D)),n.push(tt.getX(D),tt.getY(D),tt.getZ(D)),s.push(Z.r,Z.g,Z.b),W.fit){let I=W.attributes.uv,w=W.fit===1?(W.layer+6+(1-I.getY(D)))/16:I.getY(D);o.push(W.fit,I.getX(D),w)}else o.push(0,0,0);for(let D=0;D<(it?it.count:$.count);D++)r.push(lt+(it?it.getX(D):D));W.dispose()}function p(W,Y,nt,G=0){_(new Ue(...Y),nt,W,null,G)}function u(W,Y,nt){_(new Ye(1,14,9).scale(...Y),nt,W)}function M(W,Y,nt,G,E=nt,$=10){let tt=ue(...Y).sub(ue(...W));_(new ln(E,nt,tt.length(),$),G,ue(...W).lerp(ue(...Y),.5).toArray(),tt)}function x(W,Y,nt,G,E=0){_(new es(Y,nt,8,32),G,W,null,E)}function y(W,Y,nt,G=26,E=7){let $=new Un(W.map(tt=>ue(...tt)));_(new ns($,G,Y,E,!1),nt)}function P(W,Y,nt,G=!0){let E=[],$=[],tt=[];for(let lt=0;lt<=Y;lt++)for(let Z=0;Z<=W;Z++){let D=Z/W,I=lt/Y;E.push(...nt(D,I)),G&&$.push(D,1-I);let w=lt*(W+1)+Z;Z<W&&lt<Y&&tt.push(w,w+1,w+W+1,w+1,w+W+2,w+W+1)}let it=new ee;return it.setAttribute("position",new zt(E,3)),G&&it.setAttribute("uv",new zt($,2)),it.setIndex(tt),it.computeVertexNormals(),it}let A=W=>W*W,C=(W,Y,nt)=>W+(Y-W)*nt,N=(W,Y,nt)=>{let G=Math.max(0,Math.min(1,(W-Y)/(nt-Y)));return G*G*(3-2*G)},Q=W=>1.51*(1-.98*Math.pow(Math.max(0,W)/4.3,2.38)-.412*Math.pow(Math.max(0,-W)/4.25,3.8)),v=W=>1.16+.86*N(W,-1.62,-3.91)+.81*Math.pow(Math.max(0,(W-1.1)/3.2),1.78)+.12*A(W/4.3),b=W=>C(-4.25,4.3,W),F=(W,Y)=>[W*(1-.205*A(1-Y)),v(W)-2.46*(1-Y)-.62*(1-N(Y,0,.39)),Q(W)*(.13+.87*Math.pow(Math.sin(Y*1.63),.75))];function k(W,Y,nt,G=0){let E=W;for(let tt=0;tt<3;tt++)E=W/(1-.205*A((v(E)-Y)/2.46));let $=F(E,1-(v(E)-Y)/2.46);return[W,Y,nt*($[2]+G)]}let q=[f,d,h,12214308,14516536,218731,553605,556684,953746,1345170],st=[0,.18,.3,.4,.5,.605,.684,.763,.842,.921,1];for(let W=0;W<q.length;W++){let Y=st[W],nt=st[W+1];for(let G of[-1,1]){let E=(tt,it)=>{let[lt,Z,D]=F(b(it),tt);return[lt,Z,G*D]},$=P(74,5,(tt,it)=>E(C(Y,nt-.004,it)+Math.sin(Math.PI*it)*5e-4,tt));$.fit=1,$.layer=W,_($,q[W]),_(P(64,1,(tt,it)=>E(C(nt-.004,nt,it),tt)),W>=5?410709:d)}for(let G of[0,1])_(P(8,3,(E,$)=>{let[tt,it,lt]=F(b(G),C(Y,nt,$));return[tt+(G?1:-1)*.18*(1-A(2*E-1)),it,lt*(2*E-1)]}),q[W])}let V=P(96,8,(W,Y)=>[b(W),v(b(W)),Q(b(W))*(2*Y-1)]);V.fit=2,_(V,14585670);for(let W=-6;W<=6;W++){let Y=W*.224,nt=[];for(let G=0;G<=60;G++){let E=b(G/60);Math.abs(Y)<Q(E)&&nt.push([E,v(E)+.006,Y])}y(nt,.006,10244654,48,4)}p([-.76,1.22,0],[1.16,.145,1.05],d);for(let W=-3;W<=3;W++)p([-.76,1.31,W*.131],[1,.055,.11],13732421);for(let W of[-1,1])p([-.76+W*.35,1.356,0],[.09,.035,1],f);vh({block:p,rod:M,rim:x,oval:u,line:y,join:_,surface:P,shape:F,flank:k,h:v,w:Q,X:b,mix:C,teak:d,oak:h,sun:c,gold:a,amber:l,dark:f,rope:m});let K=v(-4.25),z=[3.04,1.76,0],at=[5.55,2.73,0];M(z,at,.103,h,.055,16);for(let W of[.25,.27,.29,.45,.471,.492,.66,.68,.86,.88,.917,.972]){let Y=nt=>ue(...z).lerp(ue(...at),W+nt).toArray();M(Y(0),Y(.013),.116-.045*W,W>.9?a:15317104,.116-.045*W,12)}u(at,[.096,.092,.092],a),y([[4.33,1.38,0],[5.01,1.82,0],at],.019,m);let ct=v(-3.03);M([-3.03,ct,0],[-3.03,ct+.58,0],.09,d),x([-3.03,ct+.56,0],.313,.034,h,Kn/2),x([-3.03,ct+.56,0],.348,.008,a,Kn/2);for(let W=0;W<8;W++){let Y=W*Kn/4;M([-3.03,ct+.56,0],[-3.03,ct+.56+.43*Math.cos(Y),.43*Math.sin(Y)],.025,d,.033)}M([-3.14,ct+.56,0],[-2.94,ct+.56,0],.086,a);for(let W of[-1,1]){let nt=W*.843,G=K+.43,E=($,tt,it,lt,Z)=>M([-4.155,G+$,nt],[-4.155,G+tt,nt],it,Z,lt,6);E(0,.126,.095,.044,d),E(.118,.182,.098,.141,a),E(.18,.461,.112,.14,16774046),E(.453,.5,.18,.18,l),E(.5,.62,.177,.04,a),E(.622,.693,.049,.016,l);for(let $=0;$<6;$++){let tt=(it,lt)=>[-4.155+it*Math.sin($*Kn/3),G+lt,nt+it*Math.cos($*Kn/3)];M(tt(.114,.165),tt(.145,.469),.012,d)}u([-4.155,G+.698,nt],[.039,.044,.039],c),x([-4.155,G+.761,nt],.05,.011,l)}function ut(W,Y,nt,G,E){let $=P(W,Y,(lt,Z)=>G(lt,Z,0)),tt=new Qt($,nt);tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt);let it=$.attributes.position;return t.push(lt=>{for(let Z=0,D=0;Z<=Y;Z++)for(let I=0;I<=W;I++,D++)it.setXYZ(D,...G(I/W,Z/Y,lt*E));it.needsUpdate=!0,$.computeVertexNormals()}),tt}i.userData.bord={w:Q,h:v,X:b};function yt(W,Y,nt){let G=Y-1.026,E=nt?2.215:2.52,$=nt?1:.79,tt=nt?3.63:2.88,it=nt?.742:.64,lt=Math.sqrt(1-it*it),Z=(R,X,J=0)=>[W+R*it+J*lt,X,-R*lt+J*it],D=(R,X,J,H,pt)=>M([W,R,0],[W,R+pt,0],X,H,J,16);M([W,v(W),0],[W,Y,0],.119*$,h,.043*$,18),D(v(W),.197,.168,d,.193);for(let R of[v(W)+.17,v(W)+.224,v(W)+.28,G-.24,G,.06+G,Y-.232,Y-.095])D(R,R<3?.147:.076,R<3?.144:.074,R<3?16760422:a,.031);for(let R of[-1,1]){let X=W-(R>0?nt?.955:.753:.025),J=X-.829,H=[J,v(J)+.32,R*(Q(J)+.042)],pt=[X,v(X)+.32,R*(Q(X)+.042)];for(let mt=0;mt<=2;mt++){let xt=ue(...H).lerp(ue(...pt),mt/2).toArray();M(xt,Z(0,G+.128),.014,m,.013,6),M(xt,[xt[0],xt[1]-.424,xt[2]],.023,d),u(xt,[.05,.078,.051],d),u([xt[0],xt[1],xt[2]+R*.044],[.033,.036,.012],a)}for(let mt=1;mt<19;mt++){let xt=mt/20;M(ue(...H).lerp(ue(...Z(0,G+.128)),xt).toArray(),ue(...pt).lerp(ue(...Z(0,G+.128)),xt).toArray(),.0098,7619370,.009,5)}}D(Y-.837,.101*$,.337*$,d,.165),D(Y-.757,.244*$,.263*$,l,.015),D(Y-.681,.365*$,.368*$,a,.041),D(Y-.64,.341*$,.34*$,h,.041);for(let R=0;R<12;R++){let X=R*Tg/12;M([W+.314*$*Math.sin(X),Y-.61,.314*$*Math.cos(X)],[W+.335*$*Math.sin(X),Y-.382,.335*$*Math.cos(X)],.022,h)}_(new es(.342*$,.03,8,36).rotateX(Kn/2),a,[W,Y-.389,0]),_(new es(.33*$,.012,6,36).rotateX(Kn/2),l,[W,Y-.501,0]),D(Y-.334,.076,.059,a,.058),D(Y+.066,.067,.042,l,.062),u([W,Y+.146,0],[.072,.081,.072],a),D(Y+.201,.037,.001,a,.107),M(Z(-tt*.55,G,.157),Z(tt*.55,G,.157),.052,h,.052);for(let R=0;R<=12;R++){let X=(R/12-.5)*tt*.954,J=Z(X,G-.036,.157);x(J,.078,.011,R%3===0?l:m,Math.atan2(it,-lt))}for(let R of[-1,1]){let X=Z(tt*.55*R,G,.157);M(Z(0,Y-.29),X,.013,m),u(X,[.071,.068,.071],a);for(let J of[.47,.49,.517])M(Z(R*tt*J,G,.157),Z(R*tt*(J+.012),G,.157),.064,16763761)}let I=ut(42,8,ro("pennant"),(R,X,J)=>{let H=(.27*Math.sin(R*8-J)+.066*Math.sin(R*15-1.29*J))*R;return[W-R*(nt?2.49:2.02)+.255*Math.pow(R,6)*(1-Math.abs(X*2-1)),Y+.07-X*(.393-.159*R)+.127*Math.sin(R*8.6-J)*R-.058*R+.044*Math.sin(R*5),H]},3.9);nt&&(i.userData.pavillon=I);let w=(R,X,J)=>{let H=2*R-1,pt=1-H*H,mt=Math.sin(Math.PI*X),xt=tt*(1+.161*X-.089*mt),It=Math.pow(Math.abs(H),3),vt=.022*Math.sin(R*62.832)*(1-.72*mt)+.058*Math.sin(R*29+J*.46)*Math.pow(X,6),bt=.475*pt*X*X+(.058*Math.sin(10*R+J)+.026*Math.sin(R*17+J))*X*X*pt;return Z(H*xt*.5,C(G-.054,E,X)+bt-.023*pt*(1-X),.152+$*((.704+.52*pt+.05*Math.sin(J+R*6)+.045*It*Math.sin(14*X+R*6+J))*mt+.36*pt*X+.212*X+vt*pt))};ut(52,30,ro(nt?"main":"back"),w,1.69);for(let R of[0,1]){let X=w(R,1,0),J=nt?R?2.32:-.32:R?-1:-3.48;M(X,[J,v(J)+.39,(R?-1:1)*Q(J)],.015,m),u(X,[.044,.053,.044],a);let H=Z((R?1:-1)*tt*.542,G,.155),pt=[J-.18,v(J-.18)+.365,(R?-1:1)*Q(J-.18)],mt=ue(...H).lerp(ue(...pt),.39);mt.x-=.128,mt.z+=R?-.092:.092,y([H,mt.toArray(),pt],.011,m,17,5);let xt=ue(...H).lerp(mt,.126);u(xt.toArray(),[.036,.062,.032],d)}}yt(-2.41,6.43,!1),yt(.7,7.67,!0),y([[-4.21,K+.424,0],[-3.35,4.25,0],[-2.41,6.25,0]],.015,m),y([[-2.41,6.25,0],[-1.02,6.46,0],[.7,7.34,0]],.014,m),M([.7,7.32,0],at,.015,m),y([[.7,7.21,0],[3.57,4.4,-.028],[5.49,2.77,0]],.009,m,16,5);for(let W=0;W<8;W++){let Y=ue(.7,7.32,0).lerp(ue(...at),.149+.105*W);x(Y.toArray(),.028,.008,l,Math.PI*.5)}let St=ue(1.02,6.91,-.06),B=ue(3.14,2.45,-.08),O=ue(5.31,2.81,-.06);ut(20,25,ro("jib"),(W,Y,nt)=>{let G=Y*.998+.002,E=St.clone().lerp(B.clone().lerp(O,W),G);return E.x+=.495*Math.sin(Math.PI*G)*(1-W),E.y+=.29*Math.sin(Math.PI*W)*Y,E.z+=.314*Math.sin(Math.PI*Y)+.17*Math.sin(Math.PI*W)*Y+.06*Math.sin(nt+W*3)*Y,E.toArray()},1.61),M(B.toArray(),[3.26,1.94,0],.013,m),Mh({block:p,rod:M,rim:x,oval:u,line:y,h:v,w:Q,join:_});let L=new ee;L.setAttribute("info",new zt(o,3)),i.scale.set(1.116,1,.954),L.setAttribute("position",new zt(e,3)),L.setAttribute("normal",new zt(n,3)),L.setAttribute("color",new zt(s,3)),L.setIndex(r);let T=yh(),ht=new Qt(L,T);return ht.castShadow=ht.receiveShadow=!0,i.add(ht),{boat:i,step(W){for(let Y of t)Y(W)}}}function bh(){let i=new Me;i.name="Lisbonne";let t=1541,e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,n=R=>R[Math.floor(e()*R.length)],s=[],r=[],o=new Map;function a(R){return o.has(R)||o.set(R,new Wt(R)),o.get(R)}function c(R,X,J,H){s.push(R,X,J),r.push(H.r,H.g,H.b)}function l(R,X,J,H){let pt=a(H);for(let mt of[R,X,J])c(mt[0],mt[1],mt[2],pt)}function h(R,X,J,H,pt){l(R,X,J,pt),l(J,H,R,pt)}let d=new Map;function f(R,X,J,H,pt,mt,xt,It,vt=0){let bt=R.attributes.position,Dt=R.index,Ct=Math.sin(vt),Et=Math.cos(vt),Gt=a(It);for(let Bt=0,Zt=Dt?Dt.count:bt.count;Bt<Zt;Bt++){let et=Dt?Dt.getX(Bt):Bt,Tt=bt.getX(et)*pt,gt=bt.getY(et)*mt,Mt=bt.getZ(et)*xt;c(X+Tt*Et+Mt*Ct,J+gt,H+Mt*Et-Tt*Ct,Gt)}}let m=new Is(1,1),g=new Ue(1,1,1),_=new Zr(1,0),p=new Is(1,0);function u(R,X,J,H,pt,mt,xt,It=0){f(g,R,X,J,H,pt,mt,xt,It)}function M(R,X,J,H,pt,mt,xt,It=8){let vt=[H,pt,It].join("/");d.has(vt)||d.set(vt,new ln(H,pt,1,It)),f(d.get(vt),R,X,J,1,mt,1,xt,Math.PI/It)}let x=[];function y(R,X,J,H,pt,mt,xt,It,vt,bt=e()*6.28){let Dt=s.length;f(R,X,J,H,pt,mt,xt,It,bt),x.push({start:Dt,end:s.length,x:X,y:J,z:H,w:pt,h:mt,d:xt,smooth:vt})}function P(R,X,J,H){y(p,R,X,J,H,H*(.5+e()*.65),H*.84,n([9794653,13080947,7759459,11174752,14925196]),.45)}let A=[2121031,2122549,1800530,4817207],C=[6067497,7843380,4166480,5935414],N=[10406460,9288517,6863682,7910202];function Q(R,X,J,H){y(_,R,X,J,.58*H,.35*H,.43*H,n(A),.69),y(p,R+.15*H,X+.18*H,J,.48*H,.35*H,.38*H,n(C),.63)}function v(R,X,J,H,pt=!1){M(R,X+.32*H,J,.048*H,.095*H,.95*H,7490360,6),pt?(y(m,R,X+1.12*H,J,.246*H,1.065*H,.26*H,n(A),.79),y(_,R+.055*H,X+1.73*H,J,.15*H,.57*H,.14*H,3241028,.68)):(y(m,R,X+.83*H,J,.67*H,.49*H,.66*H,n(A),.78),y(_,R-.25*H,X+1.08*H,J+.12*H,.46*H,.39*H,.42*H,n(C),.72),y(_,R+.24*H,X+1.18*H,J,.52*H,.45*H,.44*H,n(N),.68),y(p,R+.32*H,X+1.01*H,J+.32*H,.37*H,.33*H,.36*H,n(C),.59))}let b=48,F=2*Math.PI,k=[15520148,15187606,15981215,15977360],q=[9551941,11455049,10009659,12046694],st=[7576641,5408825,6591292,6263365],V=[12749662,14791032,15120772,13604711],K=[8610898,12025433,7953236,9072218],z=R=>.026*Math.cos(4*R)+.022*Math.sin(7*R+.73)+.018*Math.cos(12*R),at=R=>.18*Math.sin(R*4)+.13*Math.sin(R*7+.87)+.04*Math.sin(R*13);function ct(R,X,J){let H=X*(1+z(R));return[5.2+9.32*Math.cos(R)*H,J+Math.min(1,X*2)*at(R),-1.14+4.57*Math.sin(R)*H]}let ut;for(let[R,X,J]of[[1.035,-.96,K],[1.025,.14,K],[1.015,.34,k],[.986,.43,V],[.966,.93,V],[.963,1.05,q],[.916,1.19,q],[.75,1.3,q],[.714,1.85,st],[.675,2.38,st],[.62,2.55,q],[.485,2.58,q],[.435,3.35,st],[.39,3.68,q],[.26,3.78,q],[0,3.83,q]]){let H=Array.from({length:b},(pt,mt)=>ct(mt*F/b,R,X+(e()-.5)*.07));if(ut)for(let pt=0;pt<b;pt++){let mt=(pt+1)%b;R?h(ut[pt],H[pt],H[mt],ut[mt],n(J)):l(ut[pt],[5.2,X,-1.14],ut[mt],n(J))}ut=H}for(let R=0;R<32;R++){let X=F*R/32,[J,,H]=ct(X,1.004,0),pt=.28+e()*.42;P(J,.03,H,pt),R%3===0&&(P(J-.31,.14,H+.29,pt*.61),P(J+.29,.04,H+.43,pt*.43)),R<16&&R%4!==1&&Q(...ct(X,.935,1.2),.59+e()*.59)}let yt=16775391,St=2518146;function B(R,X,J,H,pt,mt,xt,It,vt){let bt=Math.cos(xt),Dt=Math.sin(xt),Ct=(te,de,pe)=>[R+te*bt+pe*Dt,X+de,J+pe*bt-te*Dt],Et=(te,de,pe,be,ke,Mn,ti)=>u(...Ct(te,de,pe),be,ke,Mn,ti,xt);function Gt(te,de,pe,be,ke,Mn){h(Ct(te-be/2,de-ke/2,pe),Ct(te+be/2,de-ke/2,pe),Ct(te+be/2,de+ke/2,pe),Ct(te-be/2,de+ke/2,pe),Mn)}Et(0,pt/2-.31,0,H,pt+.62,mt,It);let Bt=n([14567971,15622950,12990747,14242081]),Zt=H/2+.102,et=mt/2+.1,Tt=pt+.4*mt,gt=Ct(-Zt,pt,et),Mt=Ct(Zt,pt,et),Rt=Ct(Zt,pt,-et),Pt=Ct(-Zt,pt,-et),qt=e()>.24?.29*mt:0,re=Ct(-Zt+qt,Tt,0),ve=Ct(Zt-qt,Tt,0);h(gt,Mt,ve,re,Bt),h(re,ve,Rt,Pt,11615265),l(Rt,ve,Mt,qt?16086573:It),l(gt,re,Pt,qt?11746852:It),Et(0,Tt,0,2*(Zt-qt),.062,.07,16746560),Et(0,pt-.032,0,2*Zt,.066,2*et,11680545);for(let te=1;te<=3;te++){let de=Ei=>[Zt-Ei*qt,pt+Ei*(Tt-pt)+.008,et*(1-Ei)],[pe,be,ke]=de(te*.24),[Mn,ti,ei]=de(te*.24+.044);h(Ct(-pe,be,ke),Ct(pe,be,ke),Ct(Mn,ti,ei),Ct(-Mn,ti,ei),12075552)}let Xt=mt/2;Gt(0,pt-.1,Xt+.009,H,.08,15452039),Gt(0,.045,Xt+.009,H,.19,vt),Gt(0,.284,Xt+.02,.21,.56,6964780),Et(0,.58,Xt+.022,.26,.055,.09,vt);let Se=pt>1.17?[.34,.9]:[pt*.55];for(let te of[-1,1])for(let de of Se){let pe=te*H*.313;Gt(pe,de,Xt+.012,.29,.26,vt),Gt(pe,de,Xt+.021,.148,.27,1589848),Gt(pe,de+.08,Xt+.03,.115,.063,8969970),Et(pe,de-.15,Xt,.25,.045,.112,yt),Et(te*H*.5,de,0,.026,.26,.17,St)}Se.length===2&&(Gt(0,.915,Xt+.015,.211,.356,St),Et(0,.8,Xt+.056,.41,.057,.21,yt),Gt(0,.91,Xt+.16,.39,.042,8211001)),e()>.36&&(Et(-.24*H,Tt,-.18*mt,.146,.4,.16,It),Et(-.24*H,Tt+.21,-.18*mt,.21,.08,.23,Bt))}for(let[R,X,J]of[[1.23,.825,[-1.95,-.22,1.72,4.14,5.91,9.21,11.07,12.58]],[2.57,.551,[.62,2.6,5.71,7.88,9.71]],[3.77,.25,[3.31,5.79,7.38]]])for(let H of J){let pt=Math.acos((H-5.2)/(9.32*X)),mt=-1.14+4.57*Math.sin(pt)*X;B(H,R+at(pt)-.01,mt,1.13+e()*.39,.82+e()*.62,.84+e()*.24,(H-5.2)*.077+(e()-.5)*.51,n([yt,yt,16772551,16371574,16774620]),n([St,14321979,2585715]))}for(let[R,X,J,H,pt]of[[-3.34,1.06,-.2,1.34],[-2.65,1.17,-2,1.15,1],[-1.42,1.12,2,.75],[-.42,2.31,.04,.89,1],[.8,1.22,2.31,.72],[1.7,2.48,1.05,.86],[2.5,3.62,-1.1,1.04],[2.99,1.05,2.96,1.1],[3.62,3.7,-1.53,1.15],[4.1,2.55,1.66,1.17,1],[4.66,3.77,-.32,.93,1],[5.49,3.73,-2,1.29],[6.8,3.7,-1.65,1.16],[7.28,1.19,2.8,.85,1],[7.93,1.2,2.6,.79],[8.52,3.53,-1,1.24],[8.93,2.51,1,.65,1],[9.67,2.46,-2.14,1.07],[10.26,1.2,2.05,.81],[11.3,2.22,-.54,1.02],[13.17,1.08,-.27,.85],[13.44,1.15,-1.74,1.02,1],[12.15,1.13,-2.1,1.29]])v(R,X,J,H,pt);for(let[R,X,J,H]of[[-2.7,.98,1.36,1.56],[-.65,1.39,1.34,1.29],[1.14,1.88,1.65,1.32],[3.53,1.83,2.12,1.22],[5.16,1.86,2.16,1.29],[7.24,2.1,1.97,1.21],[9.23,1.91,1.6,1.2],[4.89,3.22,.91,1.16],[7.93,3.1,.42,1.17],[2.05,3.19,.25,1.01]])Q(R,X,J,H);let O=16772035,L=13934948,T=16774105,ht=9199948,W=2306889;y(_,-7.53,-.34,-.16,6.53,1.1,4.59,13080946,.29,.03);for(let R=0;R<32;R++){let X=F*R/32,J=-7.65+5.88*Math.cos(X),H=-.24+3.89*Math.sin(X);P(J,.04,H,.36+e()*.77),R<14&&R%2===0&&P(J-.34,.06,H+.29,.3+e()*.26)}P(-14.59,.04,.49,.61),P(-14.11,.06,-.2,.72);for(let[R,X,J,H]of[[-12.14,.33,.32,1.91],[-11.46,.21,1.32,1.71],[-5.71,.31,3.18,1.25],[-3.4,.51,2.52,1.65],[-3.1,.65,1.84,1.65]])Q(R,X,J,H);let Y=s.length,nt=-7.14,G=-.13;u(-7.68,.37,-.04,8.48,1.17,5.44,12356193),u(-7.68,.71,-.04,8.37,.49,5.37,14924682),u(-7.68,.87,-.04,8.51,.114,5.49,T),u(-7.68,1.12,-.04,8.03,1.25,5.13,O),u(-7.68,1.46,-.04,8.18,.16,5.24,L),u(-7.68,1.72,-.04,8.33,.24,5.36,T),u(-7.68,1.86,-.04,8.41,.11,5.43,L);for(let R=0;R<15;R++)u(-11.46+R*.54,2,2.54,.34,.29,.26,T);for(let R=0;R<9;R++)u(-11.6,2,-2.2+R*.55,.26,.29,.34,T),u(-3.76,2,-2.2+R*.55,.26,.29,.34,T);function E(R,X,J,H,pt,mt){let xt=H/2;h([R-xt,X,J],[R+xt,X,J],[R+xt,X+pt-xt,J],[R-xt,X+pt-xt,J],mt);for(let It=0;It<8;It++){let vt=bt=>[R+xt*Math.cos(bt*Math.PI/8),X+pt-xt+xt*Math.sin(bt*Math.PI/8),J];l([R,X+pt-xt,J],vt(It),vt(It+1),mt)}}for(let R=0;R<8;R++){let X=-11.04+R*.97;E(X,1,2.532,.43,.392,L),E(X,1,2.544,.29,.317,W),u(X,.98,2.575,.517,.068,.12,T)}for(let R=0;R<5;R++)u(-11.71,1.17,-2+R,.05,.28,.32,W);function $(R,X,J,H){let pt=[[-.09,.088,L],[.12,.29,L],[.32,.42,O],[.37,.469,L],[.45,.469,T],[.49,.348,L],[1.12,.348,O],[1.16,.403,L],[1.23,.417,T],[1.27,.349,L],[1.4,.312,T],[1.52,.213,T],[1.59,.115,T],[1.635,.049,O],[1.68,.091,L],[1.76,.045,T],[1.86,0,T]],mt;for(let[xt,It,vt]of pt){let bt=Array.from({length:10},(Dt,Ct)=>{let Et=F*(Ct+.5)/10;return[R+H*It*Math.cos(Et),X+H*xt,J+H*It*Math.sin(Et)]});if(mt)for(let Dt=0;Dt<10;Dt++){let Ct=(Dt+1)%10;It?h(mt[Dt],bt[Dt],bt[Ct],mt[Ct],vt):l(mt[Dt],bt[Dt],mt[Ct],vt)}mt=bt}for(let xt of[-.62832,.62832,0,-1.25664]){let It=Math.sin(xt),vt=Math.cos(xt);u(R+It*.343*H,X+.826*H,J+vt*.343*H,.073*H,.282*H,.043*H,W,xt)}}for(let R of[-11.64,-3.74])for(let X of[-2.46,2.5])$(R,1.3,X,.996);u(nt,3.93,G,3.22,4.17,2.89,O),u(nt,2.38,G,3.36,.15,3.03,L),u(nt,2.46,G,3.38,.053,3.04,T),u(nt,3.47,G,3.39,.12,3.12,L),u(nt,4.84,G,3.31,.1,3.02,T),u(nt,4.9,G,3.35,.04,3.07,L),u(nt,5.8,G,3.51,.19,3.18,L),u(nt,6.06,G,3.65,.36,3.34,T),u(nt,6.22,G,3.71,.12,3.39,L);for(let R of[-.99,0,.99]){let X=nt+R;for(let[J,H,pt]of[[2.66,.28,.51],[3.7,.67,.95],[5.06,.28,.48]]){E(X,J,G+1.453,H+.16,pt+.095,T),E(X,J,G+1.464,H+.1,pt+.063,L),E(X,J,G+1.476,H,pt,W),u(X,J,G+1.52,H+.21,.09,.19,T);for(let mt of[-1,1])u(nt+mt*1.615,J+pt*.46,G+R*.83,.038,.87*pt,H*.8,ht),u(nt+mt*1.63,J,G+R*.83,.105,.08,H*.94,T)}}u(nt,3.56,G+1.69,3.38,.2,.77,T),u(nt,3.67,G+1.71,3.44,.09,.84,L),u(nt,3.99,G+2,3.33,.08,.14,T);for(let R=0;R<=12;R++)u(nt-1.6+R*.2667,3.83,G+2,.101,.34,.11,O);for(let R of[-1.46,-.49,.49,1.46])M(nt+R,4.17,G+1.56,.082,.09,.981,T,8),M(nt+R,4.55,G+1.56,.166,.11,.11,L,8),u(nt+R,3.342,G+1.609,.19,.28,.49,L),u(nt+R,3.201,G+1.548,.147,.165,.29,O);for(let R=0;R<7;R++){let X=nt-1.56+R*.52;u(X,6.38,G+1.54,.321,.32,.27,T),u(X,6.57,G+1.54,.195,.122,.22,T),u(X,6.41,G-1.54,.35,.37,.27,T),u(X,5.81,G+1.562,.15,.233,.22,O)}for(let R of[-1,1]){for(let X=0;X<5;X++)u(nt+R*1.68,6.41,G-1.04+X*.52,.28,.37,.34,T);for(let X of[-1.52,1.52])$(nt+R*1.69,5.47,G+X,.92)}let tt=Math.cos(.29),it=Math.sin(.29);for(let R=Y;R<s.length;R+=3){let X=s[R]-nt,J=s[R+2]-G;s[R]=nt+X*tt+J*it,s[R+2]=G+J*tt-X*it}for(let R of[g,_,p,m,...d.values()])R.dispose();let lt=new ee;lt.setAttribute("position",new zt(s,3)),lt.setAttribute("color",new zt(r,3)),lt.computeVertexNormals();let Z=lt.attributes.normal.array,D=new j,I=new j;for(let{start:R,end:X,x:J,y:H,z:pt,w:mt,h:xt,d:It,smooth:vt}of x)for(let bt=R;bt<X;bt+=3)D.set((s[bt]-J)/(mt*mt),(s[bt+1]-H)/(xt*xt),(s[bt+2]-pt)/(It*It)).normalize(),I.fromArray(Z,bt).lerp(D,vt).normalize().toArray(Z,bt);lt.computeBoundingSphere();let w=new Qt(lt,new hn({vertexColors:!0}));return i.userData.rive=Y/3,w.name="Tour de Bel\xE9m et rive du Tage",i.add(w),i}function wh(i){let t=new Me;i.add(t);let e={value:0},n=.465,s=new Qt(new Ye(290,40,26),new Ne({fog:!1,depthWrite:!1,side:Ie,toneMapped:!1,uniforms:{breeze:e,horizon:{value:new _t(-Math.sin(n),-Math.cos(n))}},vertexShader:`
      varying vec3 skyDir;
      void main(){
        skyDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 skyDir;
      uniform float breeze;
      uniform vec2 horizon;
      void main(){
        vec3 dir = normalize(skyDir);
        float h = max(0.,dir.y+.005);
        vec3 c = mix(vec3(.32,.888,1.),vec3(.009,.289,1.),1.-exp(-h*22.0));
        c = mix(c,vec3(.005,.135,.76),smoothstep(.049,.41,h));
        c += vec3(.115,.046,0.)*(1.-smoothstep(-.037,.034,dir.y));
        // A broad glow and two soft bands of sunlight from just above the frame.
        float front = dot(dir.xz,horizon);
        vec2 sun = vec2(.357,.277)*front-vec2(dot(dir.xz,vec2(-horizon.y,horizon.x)),dir.y);
        float beam = normalize(sun+vec2(.0001)).x + .026*sin(breeze*.17);
        float light = exp(-12.*dot(sun,sun))*smoothstep(.50,.83,front);
        float streaks = (1.-smoothstep(.028,.155,abs(beam-.27)))
                      + .64*(1.-smoothstep(.012,.065,abs(beam-.53)));
        c += light * (vec3(.093,.115,.024) + vec3(.057,.062,.025)*streaks);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }
    `}));s.renderOrder=-1e3,t.add(s);function r(v){let b=document.createElement("canvas");b.width=1024,b.height=448;let F=b.getContext("2d"),k=(yt,St)=>{F.fillStyle=yt,F.fill(new Path2D(St))},q=(yt,St)=>{let B=F.createLinearGradient(0,40,0,400);return B.addColorStop(0,yt),B.addColorStop(1,St),B},st=q("#fffdf0","#e1f3ff"),V=q("#dee5ff","#a6d8ff"),K="#fffefa",z=v?"M15 379Q68 369 106 352Q139 338 179 343C192 296 232 276 278 282C285 253 307 241 339 243C329 204 353 166 398 174C425 91 557 82 594 173C672 140 732 202 722 266C763 249 816 267 830 311Q906 303 923 350Q965 350 1015 376Q851 396 668 391Q436 404 242 391Z":"M11 379Q63 370 87 354Q122 330 161 341C169 305 206 281 251 291C248 249 276 224 313 221C286 168 324 110 396 119C403 48 488 13 549 56C579 47 617 71 620 110C671 112 686 158 661 194C717 178 754 215 755 256C804 237 846 270 845 303C888 291 923 317 933 350Q980 351 1013 371Q882 393 788 392Q520 409 330 394Q138 392 11 379Z";k(st,z),F.save(),F.clip(new Path2D(z));let at=F.createRadialGradient(600,150,18,592,146,253);at.addColorStop(0,"#fffdf4"),at.addColorStop(1,"#fffae700"),k(at,z),F.strokeStyle="#fffef6",F.lineWidth=19,F.stroke(new Path2D(z)),v?(k(V,"M317 170Q365 157 402 173C369 208 394 247 429 247C473 247 480 196 445 197C426 197 426 222 445 214C442 235 405 221 420 196C443 162 498 195 482 235Q471 266 419 275Q375 250 328 266Z"),k(V,"M709 201Q712 276 648 256Q688 226 648 189Q696 182 709 201"),k("#fff","M412 179Q440 103 526 135Q452 125 412 179M594 181Q657 155 693 212Q652 168 594 181"),k("#e6f4ff","M480 173C507 180 535 228 474 273C517 225 493 186 480 173"),k("#c4ddffaa","M454 227C425 262 385 227 397 197C377 231 431 270 454 227"),k("#e4f3ff","M645 196C673 211 661 247 616 245C647 237 658 215 645 196")):(k(V,"M290 158Q342 103 405 124C339 134 342 213 413 201Q483 192 511 245C472 228 456 251 451 263Q394 223 335 273L285 224Z"),k(V,"M686 198C664 203 626 224 580 206C529 184 539 127 578 126C621 122 630 172 601 179C576 185 564 156 585 152C577 160 587 173 599 164C613 150 580 130 565 155C547 191 622 213 641 159Q654 117 609 107Q666 77 702 127Z"),k(V,"M856 339C821 319 773 316 734 327C748 294 719 249 672 250C696 222 742 219 762 258C762 287 806 288 817 268L866 294Z"),k("#fff","M425 123Q443 51 515 69C455 66 444 116 425 123M668 211Q718 190 739 244Q710 208 668 211"),k("#f0f7ff","M509 109C481 150 499 217 570 239C483 226 468 153 509 109"),k("#abd4ff99","M644 162C635 199 583 214 553 182C566 216 638 218 644 162"),k("#e9f4ff","M753 292C803 241 834 314 799 314C780 314 782 293 795 295C786 300 791 310 801 306C817 296 788 271 753 292")),k(V,"M-40 403L95 364Q139 343 189 359Q207 326 259 335Q283 290 327 312Q372 280 407 303C466 229 552 254 593 306C620 274 676 279 712 327Q766 318 798 349Q864 331 917 367L1050 371L1050 414L-40 436Z"),k("#e7f6ff","M121 390Q316 377 357 345Q382 325 428 336C402 338 382 356 395 369Q454 357 496 377Q424 383 325 380Z"),k(K,"M469 288C531 222 591 282 600 316C626 298 709 298 744 345Q713 333 647 345C614 352 604 339 580 311Q546 272 469 288Z"),k("#89c9f8","M494 380Q585 349 662 381Q712 371 798 385L953 379Q810 408 612 402Z"),k("#f2faffc9","M599 330Q649 369 774 339Q668 377 599 330M340 350Q257 322 224 366Q273 332 340 350"),F.restore(),v?(k("#f9fdff","M203 246C223 236 220 219 239 223Q251 204 276 218Q296 224 301 237Q280 228 257 238Q232 249 203 246"),k("#fffdf6","M330 193Q320 142 395 144Q342 148 330 193")):k("#effbff","M771 242Q785 220 811 229Q798 228 771 242M896 328C935 296 966 332 988 336Q926 320 896 328"),k("#f7fcff","M86 396Q185 393 258 402Q174 409 86 396M575 409Q684 395 831 403Q735 417 575 409M214 412Q272 404 335 416Z");let ct=new cn(b);ct.colorSpace=Pe;let ut=new qe({map:ct,fog:!1,depthWrite:!1,transparent:!0,toneMapped:!1,side:le});return ut.onBeforeCompile=yt=>{yt.uniforms.breeze=e,yt.fragmentShader=`uniform float breeze;
      `+yt.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvCloud = vMapUv;
        uvCloud.y += .011 * smoothstep(.10,.59,uvCloud.y)*sin(11.*uvCloud.x+.36*breeze);
        uvCloud.x += .006*uvCloud.y*sin(.27*breeze+8.*uvCloud.y);
        diffuseColor *= texture2D(map,uvCloud);
        diffuseColor.rgb /= max(diffuseColor.a, .001);`)},ut}let o=[r(!1),r(!0)],a=new an(1,1),c=[];function l(v,b,F,k,q,st){let V=new Qt(a,o[q]);V.renderOrder=b>.27?-30:-40,t.add(V),c.push({mesh:V,offset:v,width:b,height:F,base:k,flip:st})}l(.643,.39,.115,.008,0,1),l(-.456,.41,.162,.012,1,-1),l(.188,.104,.03,-.003,1,1),l(-.156,.116,.032,-.005,0,-1),l(-.065,.047,.015,.021,1,1);for(let v=0;v<6;v++){let b=1.02+v*.835;l(b,.37+.061*(v%3),.149+.019*((v+1)%3),.013,v%2,v%3?-1:1),l(b-.33,.142+.034*((v+1)%3),.048+.01*(v%2),.009,(v+1)%2,1),l(b-.15,.077,.028,.026,1,-1)}let h=document.createElement("canvas");h.width=896,h.height=160;let d=h.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,896,160);let f=d.createLinearGradient(10,0,886,0);f.addColorStop(0,"#000"),f.addColorStop(.24,"#ccc"),f.addColorStop(.47,"#fff"),f.addColorStop(.74,"#bbb"),f.addColorStop(1,"#000"),d.strokeStyle=f,d.lineWidth=7,d.stroke(new Path2D("M8 121C231 129 267 40 410 75C534 106 596 140 584 85C572 38 509 86 570 93C667 105 759 23 890 32")),d.lineWidth=3.5,d.stroke(new Path2D("M35 145C158 141 251 93 321 91M638 112Q707 99 784 53"));let m=new cn(h),g=[[.303,.81,.19,.06],[-.232,.52,.161,.44],[.389,.013,.235,.73]].map(([v,b,F,k])=>{let q=new Qt(a,new qe({alphaMap:m,color:16777208,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return q.renderOrder=-60,t.add(q),{mesh:q,offset:v,y:b,length:F,start:k}}),_=new ee,p=[],u=[],M=[];for(let v=0;v<=14;v++){let b=v/14,F=Math.sin(Math.PI*b),k=.025+.62*b,q=.017+.154*F+.019*b,st=.016+.058*F-.18*b*b,V=.099*Math.pow(1-b,.62)+.031*F;for(let K=0;K<3;K++){p.push(k,q+(K===0?.025:K===2?-.048:0)*(1-b),st+(1-K)*V);let z=new Wt(K===2?"#c1e0ff":"#fffefd");u.push(z.r,z.g,z.b)}if(v>0)for(let K=0;K<2;K++){let z=(v-1)*3+K;M.push(z,z+1,z+3,z+3,z+1,z+4)}}_.setAttribute("position",new zt(p,3)),_.setAttribute("color",new zt(u,3)),_.setIndex(M);let x=new qe({vertexColors:!0,side:le,fog:!1}),y=new Ye(1,10,8),P=new qr(.022,.086,6),A=new qe({color:16777210,fog:!1}),C=new qe({color:16756275,fog:!1}),N=[];for(let[v,b,F]of[[-.199,.507,1.28],[-.258,.366,.93],[-.21,.231,.75]]){let k=new Me,q=new Qt(_,x),st=new Qt(_,x);q.scale.x=-1;let V=new Qt(y,A);V.scale.set(.07,.058,.176);let K=new Qt(P,C);K.rotation.x=Math.PI*.5,K.position.set(0,.009,.188),k.add(q,st,V,K),t.add(k),N.push({offset:v,altitude:b,size:F,gull:k,left:q,right:st})}let Q=new j;return(v,b)=>{e.value=v,t.position.copy(b.position),b.getWorldDirection(Q);let F=b.fov*Math.PI/360,k=Math.max(.08,Math.min(.24,F+Math.asin(Q.y))),q=Math.min(1.34,Math.atan(Math.tan(F)*b.aspect)/.467),st=Math.min(1,.27+k*3.86);for(let{mesh:V,offset:K,y:z,length:at,start:ct}of g){let ut=(v*(.078+.018*ct)+ct)%1,yt=Math.sin(Math.PI*ut),St=n+q*(K+.2*(ut-.5)),B=z*k+.014*Math.sin(5*ut+ct);V.position.set(-180*Math.sin(St),180*B,-180*Math.cos(St)),V.rotation.y=St,V.scale.set(180*at*q*(.75+.35*yt),180*at*(z>.1?.15:.064),1),V.material.opacity=(z>.1?.46:.34)*yt*yt}for(let{mesh:V,offset:K,width:z,height:at,base:ct,flip:ut}of c){let yt=z>.27?151:165,St=K>-.9&&K<.9?q:1,B=n+K*St+Math.sin(.035*v+K)*.015,O=at*st*Math.pow(St,.38);V.position.set(-yt*Math.sin(B),yt*(ct+.381*O),-yt*Math.cos(B)),V.rotation.y=B,V.scale.set(ut*yt*z*St,yt*O,1)}N.forEach(({offset:V,altitude:K,size:z,gull:at,left:ct,right:ut},yt)=>{let St=v*.42+2.25*yt,B=n+(V+Math.sin(St*.37)*.029)*q,O=K*k+.006*Math.sin(St*1.3),L=32+1.5*Math.cos(St);at.position.set(-L*Math.sin(B),L*O,-L*Math.cos(B)),at.rotation.set(.05,B+.34*Math.cos(St),.15*Math.sin(St),"YXZ"),at.scale.setScalar(z*Math.min(1,q+.16));let T=.045+.215*Math.sin(v*4.8+yt*2.2)*Math.pow(.5+.5*Math.sin(St*1.32),2);ct.rotation.z=-T,ut.rotation.z=T})}}var Eh=Math.PI*2;function Ag(){let i=document.createElement("canvas");i.width=i.height=1536;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1536,1536);function e(o,a,c,l,h){for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){t.save(),t.translate(o+d*1536,a+f*1536),t.rotate(l),t.scale(c*h,.826*c),t.fillStyle="#00de00",t.fill(new Path2D("M-245 41 Q-174 53 -118 6 C-47 -51 6 -139 108 -54 Q156 -12 246 18 Q173 5 119 -10 Q41 -26 -56 32 Q-171 82 -245 41Z")),t.fillStyle="#006900",t.fill(new Path2D("M-236 54C-146 72 -95 36 -46 23 C-88 53 -164 73 -236 54 M106 -13C153 7 172 19 245 22C165 29 141 11 106 -13")),t.fillStyle="#f00",t.fill(new Path2D("M-245 41 C-158 59 -119 -31 -20 -84 C23 -107 65 -103 114 -53 Q167 -4 246 18 Q163 9 109 -36 C85 -59 63 -86 32 -70 C-24 -40 37 6 59 -24 C66 -39 48 -54 38 -40 C23 -47 51 -67 69 -46 C89 -12 47 16 15 1 C-21 -12 -16 -53 -2 -67 C-40 -58 -91 -1 -131 21 Q-189 59 -245 41Z")),t.fillStyle="#aa4c00",t.fill(new Path2D("M-132 5Q-69 -52 -37 -72 Q-61 -69 -132 5M98 -78Q107 -75 125 -60Q123 -69 98 -78M-79 47Q-126 71 -174 68Q-121 71 -79 47")),t.fillStyle="#f80";for(let[m,g,_]of[[-21,-94,3.8],[-36,-89,2.1],[107,-74,2.4],[134,-59,3.4],[-192,60,2.8]])t.beginPath(),t.ellipse(m,g,_*1.41,_*.68,-.35,0,Eh),t.fill();t.restore()}}e(249,231,1.05,-.49,-1),e(1018,507,1.02,-.6,1),e(613,1108,1.08,-.52,1),e(1480,1363,.59,-.57,-1),e(1029,910,.72,-.64,1),e(182,776,.88,-.44,-1);let n=873,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<53;o++){let a=s()*1536,c=s()*1536,l=.28+1.2*s(),h=-.35+s()*.23,d=o%2===0?"#f00":o%3===0?"#00ff00":"#009400";for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++)t.save(),t.translate(a+f*1536,c+m*1536),t.rotate(h),t.scale(l*1.36,o%2===0?l*.831:-l*.831),t.fillStyle=d,t.fill(new Path2D(o%3===0?"M-102 5 Q-55 0 -19 -15 Q2 -25 32 -9 Q73 7 110 0 Q67 12 27 2 Q-6 -9 -40 2 Q-76 9 -102 5Z":"M-61 8 Q-9 -16 83 0 Q25 -4 -61 8Z")),t.restore()}for(let o=0;o<78;o++){let a=s()*1536,c=s()*1536;t.fillStyle=o%3?"#007500":"#b00300",t.beginPath(),t.ellipse(a,c,5+s()*17,1.3+s()*2.9,-.51,0,Eh),t.fill()}let r=new cn(i);return r.wrapS=r.wrapT=pi,r.anisotropy=4,r}var Th=`
  float swell(vec2 p,float t){
    return .13*sin(.865*p.x+.47*p.y+t*1.52)+.088*sin(1.59*p.y-.37*p.x-t*1.33)+.052*sin(1.82*p.x-.9*p.y+t*2.35)+.035*sin(p.x*2.53+p.y*1.33+t*3.48);
  }
`;function Us(i,t,e){return .13*Math.sin(.865*i+.47*t+e*1.52)+.088*Math.sin(1.59*t-.37*i-e*1.33)+.052*Math.sin(1.82*i-.9*t+e*2.35)+.035*Math.sin(i*2.53+t*1.33+e*3.48)}function Ah(i){let e=new an(2,2,196,196);e.rotateX(-Math.PI/2);let n=e.attributes.position,s=x=>x*(14+32*x*x+175*x**8);for(let x=0;x<n.count;x++){let y=s(n.getX(x)),P=s(n.getZ(x)),A=Math.hypot(y,P),C=A>100?Math.max(.05,(A-100)/121):0,N=1+(Math.max(Math.abs(y),Math.abs(P))/Math.max(A,.01)-1)*Math.min(1,C);n.setXYZ(x,y*N,0,P*N)}let r={value:0},o=`
  uniform float t;
  varying vec3 vPos;
  ${Th}
  void main(){
    vec2 p=position.xz;
    float h = swell(p,t);
    float d=distance(p,vec2(0.));
    h+=.299*sin(.47*p.x-.39*p.y+1.385*t)*smoothstep(5.,13.,d);
    h*=1.-smoothstep(26.,95.,d);
    vPos=vec3(p.x,h,p.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(vPos,1.);
  }`,a=`
  uniform sampler2D crests;
  uniform float t;
  varying vec3 vPos;
  float aa(float rel,float shape) {
    float w=max(.006,.61*fwidth(shape));
    return smoothstep(rel-w,rel+w,shape);
  }
  void main(){
    vec2 p=vPos.xz;
    float x=p.x, z=p.y, a=abs(z);
    float d=distance(cameraPosition,vPos);
    float flow=x+t*1.59;
    float ribbon=.6*sin(.83*flow+1.55*z+.76*sin(flow*.58))+.26*sin(.68*flow-.84*z+.35*t)+.22*cos(z*2.83+1.45*flow);
    float l=vPos.y*.98+ribbon*.51+.07*sin(3.21*z+.7*flow+.62*t)+.082*sin(1.69*flow+2.6*z-.72*t);
    vec3 col=mix(vec3(.012,.311,.717),vec3(.008,.449,.82),.23+aa(-.38,l)*.77);
    col=mix(col,vec3(.008,.523,.888),.14+aa(.043,l)*.86);
    col=mix(col,vec3(.008,.658,.921),aa(.29,l)*.86);
    col=mix(col,vec3(.011,.78,.909),aa(.58,l)*.75);
    float tint=sin(.71*flow+.53*z+t*.29)+sin(1.64*z-.28*t);
    col+=vec3(.002,.059,.022)*tint;
    vec2 uv=vec2(flow*.987,z*.925-.2*t);
    uv+=vec2(.14*sin(uv.y*1.54+uv.x*.62+t*.4)+.2*sin(uv.y*.8+t),.132*sin(uv.x*1.03+t*.49)+.23*sin(.46*uv.y-.16*uv.x+.6*t));
    vec2 pattern=texture2D(crests,(uv+vec2(1.28,4.37))*.061).rg;
    float line=aa(.627,l+.07*sin(4.5*flow+4.9*z));
    col=mix(col,vec3(.06,.84,.956),min(1.,pattern.g*.92+line*.62));
    vec3 white=vec3(.99,1.,1.);
    col=mix(col,white,min(1.,1.43*pattern.r+.93*aa(.728,l)));
    // Short, broken, sunlit brushstrokes on the faces of the larger swells.
    float purl=sin(4.4*flow+7.82*z+sin(2.42*flow+2.88*z)-t*.91);
    float hatching=sin(2.6*flow-1.11*z+.94*sin(3.21*z+t));
    float fleck=smoothstep(.71,.95,purl)*smoothstep(.85,.96,hatching)*smoothstep(-.1,.41,l);
    float skim=smoothstep(.86,.99,purl)*smoothstep(.42,.73,hatching)*smoothstep(.12,.59,l);
    col=mix(col,vec3(.69,.972,1.),(.47*fleck+.34*skim)*(1.-smoothstep(20.,59.,d)));
    float fade=smoothstep(26.,114.,d);
    col=mix(col,vec3(.024,.514,.846),fade*.97);
    // Shadow falls away from the rising port side of the hull.
    float shadow=length((p+vec2(.81,.53)+vec2(.09*sin(flow+2.6*z),.18*ribbon))/vec2(5.05,2.02));
    col=mix(col,vec3(.016,.14,.395),.62*(1.-smoothstep(.88,1.04,shadow)));
    // A widening two-sided wake. The ripples are advected back faster than the sea.
    x*=.896; z*=1.048;a=abs(z);
    float k=max(0.,4.16-x);
    float rear=max(0.,-x-2.8);
    float b=1.25*(1.-exp(-.853*k))+.073*k+.18*rear;
    float c=(x+t*2.43);
    float chop=.083*sin(c*4.12+sin(z*4.75))+.06*sin(c*7.26+z*8.9)+.041*sin(c*15.51-z*16.72);
    float edge=a-b+chop+.083*sin(2.42*c+z*3.);
    float bow=1.-smoothstep(0.,3.,abs(x-2.42));
    float outer=.355+bow*.23+min(1.255,rear*.165);
    float inner=abs(edge+.05+.029*k);
    float wakeMask=(1.-smoothstep(10.,25.,rear))*(1.-smoothstep(3.97,4.66,x+chop));
    float wake=1.-smoothstep(outer-.04,outer+.012,inner);
    col=mix(col,vec3(.03,.89,.921),wakeMask*wake*.69);
    float fuzz=.26*sin(c*6.4+sin(z*15.))+.16*sin(z*11.-c*5.2)+.18*sin(z*15.6+10.24*c);
    float bubbles=cos(12.52*edge+fuzz*1.75+c*.93+sin(z*4.))*.395+fuzz*.594;
    float f=1.-inner/outer;
    float foam=aa(.56,f+bubbles*.79+.21*bow-.065*rear);
    float stream=1.-aa(.034+.038*max(0.,sin(4.6*c)),abs(edge-.35-.063*rear));
    float streak=(.64-.37*sin(2.72*c+z*4.94))*stream;
    float tendril=(1.-aa(.046,abs(edge-.646-.103*rear+.08*sin(c*2.7+z*4.94))))*smoothstep(.17,.57,hatching);
    streak+=.71*tendril;
    float stern=aa(.25,.36*ribbon+.45*cos(6.*z+chop*2.+c*.43)+fuzz+.38)*(1.-aa(1.46+.098*rear+chop,a))*smoothstep(2.33,4.,-x)*(1.-smoothstep(3.,16.,rear));
    col=mix(col,vec3(.51,.926,1.),clamp(stern*.86+wakeMask*aa(.25,f+bubbles*.94-.069*rear),0.,1.));
    col=mix(col,white,min(1.,(foam+streak)*wakeMask+stern*.49));
    col=mix(col,vec3(.04,.659,.95),smoothstep(140.,200.,d)*.68);
    gl_FragColor=vec4(col,1.);
  }`,c=new Ne({vertexShader:o,fragmentShader:a,uniforms:{t:r,crests:{value:Ag()}},side:le}),l=new Qt(e,c);l.frustumCulled=!1,i.add(l);let h=new Ts(new Ye(1,8,6),new qe({color:16515071,fog:!1}),174);h.frustumCulled=!1,i.add(h);let d=1523,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,m=new Ne({side:le,uniforms:{t:r},vertexShader:`
      uniform float t;
      varying vec2 film;
      ${Th}
      void main(){
        float q=uv.x, f=uv.y;
        float side=sign(position.z);
        float u=q*2.48, a=sin(3.14159265*q);
        float phase=u*9.7-t*5.8+side;
        float crest=.22+.093*sin(phase)+.053*sin(1.9*phase)+.033*sin(15.*u-t*6.)+.039*cos(u*21.2-t*4.3);
        float peel=.172*f*f*a*(1.+.67*sin(phase+.75));
        float lace=sin(26.5*u-11.*t+.92*cos(phase));
        float x=(4.39-u-.27*f*q-.51*peel+.038*f*a*lace)*1.116;
        float z=side*(.08+1.50*(1.-exp(-.73*u))+.322*q+.16*f*a+peel);
        float h=swell(vec2(x,z),t)+.032+(.24+.87*a)*crest*f+.084*a*sin(f*3.14)-.14*(1.-f)-.106*(1.-a)+.034*lace*a*f;
        film=vec2(uv.x,uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(x,h,z,1.);
      }
    `,fragmentShader:`
      varying vec2 film;
      void main(){
        vec3 co=mix(vec3(.635,.928,1.),vec3(.992,1.,1.),smoothstep(.46,.51,film.y+.083*sin(film.x*46.)+.093*sin(film.x*26.)+.048*sin(film.x*92.)));
        gl_FragColor=vec4(co,1.);
      }
    `});for(let x of[-1,1]){let y=new an(1,1,128,12).translate(0,0,x),P=new Qt(y,m);P.frustumCulled=!1,i.add(P)}let g=Array.from({length:174},(x,y)=>({x:y<121?4.93-f()*1.84:2-f()*5,sign:y%2?1:-1,d:f(),phase:f(),rate:.78+f()*.95,r:.009+f()**2*.049})),_=new Ae,p=new Xe;p.moveTo(0,1),p.quadraticCurveTo(.075,.085,.85,0),p.quadraticCurveTo(.07,-.09,0,-1),p.quadraticCurveTo(-.07,-.09,-.85,0),p.quadraticCurveTo(-.07,.09,0,1);let u=new Ts(new Qr(p,5),new qe({color:16777196,fog:!1,side:le}),154);u.frustumCulled=!1,i.add(u);let M=Array.from({length:154},()=>({x:f()*46,z:f()*40-23,phase:f()*32}));return(x,y,P)=>{r.value=x,P.position.y=.034+Us(0,0,x)*.73,P.rotation.z=(Us(2.3,0,x)-Us(-2.3,0,x))*.188+.019*Math.sin(.91*x),P.rotation.x=.047*Math.sin(x*1.36)+.026*Math.cos(x*2.05);for(let[A,C]of g.entries()){let N=(x*C.rate+C.phase)%1,Q=Math.sin(Math.PI*N),v=(C.x-N*(.87*C.d+1.04))*1.116,b=.94*C.sign*(.12+1.12*(1-Math.exp(-.87*(4.86-C.x)))+(.624+.864*C.d)*N),F=C.r*(.45+.84*Q)*(1-.83*N);_.position.set(v,Us(v,b,x)-.093+Q*(.179+C.d*C.d*(A<121?.69:.236)),b),_.scale.set(F*.875,F*(1.46+Math.abs(N-.5)*3.1),F),_.rotation.set(C.sign*(1-2*N),0,1.12-2.6*N),_.updateMatrix(),h.setMatrixAt(A,_.matrix)}h.instanceMatrix.needsUpdate=!0;for(let[A,C]of M.entries()){let N=(C.x+46-1.55*x%46)%46-23,Q=C.z,v=Math.max(0,Math.sin(x*2.83+C.phase))**8,b=(N*N+Q*Q<26?0:.073+.057*Math.cos(C.phase))*v;_.position.set(N,Us(N,Q,x)+.105,Q),_.scale.set(b,b*1.34,b),_.quaternion.copy(y.quaternion),_.updateMatrix(),u.setMatrixAt(A,_.matrix)}u.instanceMatrix.needsUpdate=!0}}var Cg=Pe,Ns=class i extends ss{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,o=new Jr(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(c){s?s(c):console.error(c),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(B,O){if(B.nodeType!==1)return;let L=y(B),T=!1,ht=null;switch(B.nodeName){case"svg":O=g(B,O);break;case"style":r(B);break;case"g":O=g(B,O);break;case"path":O=g(B,O),B.hasAttribute("d")&&(ht=s(B));break;case"rect":O=g(B,O),ht=c(B);break;case"polygon":O=g(B,O),ht=l(B);break;case"polyline":O=g(B,O),ht=h(B);break;case"circle":O=g(B,O),ht=d(B);break;case"ellipse":O=g(B,O),ht=f(B);break;case"line":O=g(B,O),ht=m(B);break;case"defs":T=!0;break;case"use":O=g(B,O);let nt=(B.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),G=B.viewportElement.getElementById(nt);G?n(G,O):console.warn("SVGLoader: 'use node' references non-existent node id: "+nt);break;default:}ht&&(O.fill!==void 0&&O.fill!=="none"&&ht.color.setStyle(O.fill,Cg),A(ht,ut),F.push(ht),ht.userData={node:B,style:O});let W=B.childNodes;for(let Y=0;Y<W.length;Y++){let nt=W[Y];T&&nt.nodeName!=="style"&&nt.nodeName!=="defs"||n(nt,O)}L&&(q.pop(),q.length>0?ut.copy(q[q.length-1]):ut.identity())}function s(B){let O=new vn,L=new _t,T=new _t,ht=new _t,W=!0,Y=!1,nt=B.getAttribute("d");if(nt===""||nt==="none")return null;let G=nt.match(/[a-df-z][^a-df-z]*/ig);for(let E=0,$=G.length;E<$;E++){let tt=G[E],it=tt.charAt(0),lt=tt.slice(1).trim();W===!0&&(Y=!0,W=!1);let Z;switch(it){case"M":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2)L.x=Z[D+0],L.y=Z[D+1],T.x=L.x,T.y=L.y,D===0?O.moveTo(L.x,L.y):O.lineTo(L.x,L.y),D===0&&ht.copy(L);break;case"H":Z=p(lt);for(let D=0,I=Z.length;D<I;D++)L.x=Z[D],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"V":Z=p(lt);for(let D=0,I=Z.length;D<I;D++)L.y=Z[D],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"L":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2)L.x=Z[D+0],L.y=Z[D+1],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"C":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=6)O.bezierCurveTo(Z[D+0],Z[D+1],Z[D+2],Z[D+3],Z[D+4],Z[D+5]),T.x=Z[D+2],T.y=Z[D+3],L.x=Z[D+4],L.y=Z[D+5],D===0&&Y===!0&&ht.copy(L);break;case"S":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=4)O.bezierCurveTo(_(L.x,T.x),_(L.y,T.y),Z[D+0],Z[D+1],Z[D+2],Z[D+3]),T.x=Z[D+0],T.y=Z[D+1],L.x=Z[D+2],L.y=Z[D+3],D===0&&Y===!0&&ht.copy(L);break;case"Q":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=4)O.quadraticCurveTo(Z[D+0],Z[D+1],Z[D+2],Z[D+3]),T.x=Z[D+0],T.y=Z[D+1],L.x=Z[D+2],L.y=Z[D+3],D===0&&Y===!0&&ht.copy(L);break;case"T":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2){let w=_(L.x,T.x),R=_(L.y,T.y);O.quadraticCurveTo(w,R,Z[D+0],Z[D+1]),T.x=w,T.y=R,L.x=Z[D+0],L.y=Z[D+1],D===0&&Y===!0&&ht.copy(L)}break;case"A":Z=p(lt,[3,4],7);for(let D=0,I=Z.length;D<I;D+=7){if(Z[D+5]==L.x&&Z[D+6]==L.y)continue;let w=L.clone();L.x=Z[D+5],L.y=Z[D+6],T.x=L.x,T.y=L.y,o(O,Z[D],Z[D+1],Z[D+2],Z[D+3],Z[D+4],w,L),D===0&&Y===!0&&ht.copy(L)}break;case"m":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2)L.x+=Z[D+0],L.y+=Z[D+1],T.x=L.x,T.y=L.y,D===0?O.moveTo(L.x,L.y):O.lineTo(L.x,L.y),D===0&&ht.copy(L);break;case"h":Z=p(lt);for(let D=0,I=Z.length;D<I;D++)L.x+=Z[D],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"v":Z=p(lt);for(let D=0,I=Z.length;D<I;D++)L.y+=Z[D],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"l":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2)L.x+=Z[D+0],L.y+=Z[D+1],T.x=L.x,T.y=L.y,O.lineTo(L.x,L.y),D===0&&Y===!0&&ht.copy(L);break;case"c":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=6)O.bezierCurveTo(L.x+Z[D+0],L.y+Z[D+1],L.x+Z[D+2],L.y+Z[D+3],L.x+Z[D+4],L.y+Z[D+5]),T.x=L.x+Z[D+2],T.y=L.y+Z[D+3],L.x+=Z[D+4],L.y+=Z[D+5],D===0&&Y===!0&&ht.copy(L);break;case"s":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=4)O.bezierCurveTo(_(L.x,T.x),_(L.y,T.y),L.x+Z[D+0],L.y+Z[D+1],L.x+Z[D+2],L.y+Z[D+3]),T.x=L.x+Z[D+0],T.y=L.y+Z[D+1],L.x+=Z[D+2],L.y+=Z[D+3],D===0&&Y===!0&&ht.copy(L);break;case"q":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=4)O.quadraticCurveTo(L.x+Z[D+0],L.y+Z[D+1],L.x+Z[D+2],L.y+Z[D+3]),T.x=L.x+Z[D+0],T.y=L.y+Z[D+1],L.x+=Z[D+2],L.y+=Z[D+3],D===0&&Y===!0&&ht.copy(L);break;case"t":Z=p(lt);for(let D=0,I=Z.length;D<I;D+=2){let w=_(L.x,T.x),R=_(L.y,T.y);O.quadraticCurveTo(w,R,L.x+Z[D+0],L.y+Z[D+1]),T.x=w,T.y=R,L.x=L.x+Z[D+0],L.y=L.y+Z[D+1],D===0&&Y===!0&&ht.copy(L)}break;case"a":Z=p(lt,[3,4],7);for(let D=0,I=Z.length;D<I;D+=7){if(Z[D+5]==0&&Z[D+6]==0)continue;let w=L.clone();L.x+=Z[D+5],L.y+=Z[D+6],T.x=L.x,T.y=L.y,o(O,Z[D],Z[D+1],Z[D+2],Z[D+3],Z[D+4],w,L),D===0&&Y===!0&&ht.copy(L)}break;case"Z":case"z":O.currentPath.autoClose=!0,O.currentPath.curves.length>0&&(L.copy(ht),O.currentPath.currentPoint.copy(L),W=!0);break;default:console.warn(tt)}Y=!1}return O}function r(B){if(!(!B.sheet||!B.sheet.cssRules||!B.sheet.cssRules.length))for(let O=0;O<B.sheet.cssRules.length;O++){let L=B.sheet.cssRules[O];if(L.type!==1)continue;let T=L.selectorText.split(/,/gm).filter(Boolean).map(ht=>ht.trim());for(let ht=0;ht<T.length;ht++){let W=Object.fromEntries(Object.entries(L.style).filter(([,Y])=>Y!==""));k[T[ht]]=Object.assign(k[T[ht]]||{},W)}}}function o(B,O,L,T,ht,W,Y,nt){if(O==0||L==0){B.lineTo(nt.x,nt.y);return}T=T*Math.PI/180,O=Math.abs(O),L=Math.abs(L);let G=(Y.x-nt.x)/2,E=(Y.y-nt.y)/2,$=Math.cos(T)*G+Math.sin(T)*E,tt=-Math.sin(T)*G+Math.cos(T)*E,it=O*O,lt=L*L,Z=$*$,D=tt*tt,I=Z/it+D/lt;if(I>1){let vt=Math.sqrt(I);O=vt*O,L=vt*L,it=O*O,lt=L*L}let w=it*D+lt*Z,R=(it*lt-w)/w,X=Math.sqrt(Math.max(0,R));ht===W&&(X=-X);let J=X*O*tt/L,H=-X*L*$/O,pt=Math.cos(T)*J-Math.sin(T)*H+(Y.x+nt.x)/2,mt=Math.sin(T)*J+Math.cos(T)*H+(Y.y+nt.y)/2,xt=a(1,0,($-J)/O,(tt-H)/L),It=a(($-J)/O,(tt-H)/L,(-$-J)/O,(-tt-H)/L)%(Math.PI*2);B.currentPath.absellipse(pt,mt,O,L,xt,xt+It,W===0,T)}function a(B,O,L,T){let ht=B*L+O*T,W=Math.sqrt(B*B+O*O)*Math.sqrt(L*L+T*T),Y=Math.acos(Math.max(-1,Math.min(1,ht/W)));return B*T-O*L<0&&(Y=-Y),Y}function c(B){let O=x(B.getAttribute("x")||0),L=x(B.getAttribute("y")||0),T=x(B.getAttribute("rx")||B.getAttribute("ry")||0),ht=x(B.getAttribute("ry")||B.getAttribute("rx")||0),W=x(B.getAttribute("width")),Y=x(B.getAttribute("height")),nt=1-.551915024494,G=new vn;return G.moveTo(O+T,L),G.lineTo(O+W-T,L),(T!==0||ht!==0)&&G.bezierCurveTo(O+W-T*nt,L,O+W,L+ht*nt,O+W,L+ht),G.lineTo(O+W,L+Y-ht),(T!==0||ht!==0)&&G.bezierCurveTo(O+W,L+Y-ht*nt,O+W-T*nt,L+Y,O+W-T,L+Y),G.lineTo(O+T,L+Y),(T!==0||ht!==0)&&G.bezierCurveTo(O+T*nt,L+Y,O,L+Y-ht*nt,O,L+Y-ht),G.lineTo(O,L+ht),(T!==0||ht!==0)&&G.bezierCurveTo(O,L+ht*nt,O+T*nt,L,O+T,L),G}function l(B){function O(W,Y,nt){let G=x(Y),E=x(nt);ht===0?T.moveTo(G,E):T.lineTo(G,E),ht++}let L=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,T=new vn,ht=0;return B.getAttribute("points").replace(L,O),T.currentPath.autoClose=!0,T}function h(B){function O(W,Y,nt){let G=x(Y),E=x(nt);ht===0?T.moveTo(G,E):T.lineTo(G,E),ht++}let L=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,T=new vn,ht=0;return B.getAttribute("points").replace(L,O),T.currentPath.autoClose=!1,T}function d(B){let O=x(B.getAttribute("cx")||0),L=x(B.getAttribute("cy")||0),T=x(B.getAttribute("r")||0),ht=new Nn;ht.absarc(O,L,T,0,Math.PI*2);let W=new vn;return W.subPaths.push(ht),W}function f(B){let O=x(B.getAttribute("cx")||0),L=x(B.getAttribute("cy")||0),T=x(B.getAttribute("rx")||0),ht=x(B.getAttribute("ry")||0),W=new Nn;W.absellipse(O,L,T,ht,0,Math.PI*2);let Y=new vn;return Y.subPaths.push(W),Y}function m(B){let O=x(B.getAttribute("x1")||0),L=x(B.getAttribute("y1")||0),T=x(B.getAttribute("x2")||0),ht=x(B.getAttribute("y2")||0),W=new vn;return W.moveTo(O,L),W.lineTo(T,ht),W.currentPath.autoClose=!1,W}function g(B,O){O=Object.assign({},O);let L={};if(B.hasAttribute("class")){let Y=B.getAttribute("class").split(/\s/).filter(Boolean).map(nt=>nt.trim());for(let nt=0;nt<Y.length;nt++)L=Object.assign(L,k["."+Y[nt]])}B.hasAttribute("id")&&(L=Object.assign(L,k["#"+B.getAttribute("id")]));function T(Y,nt,G){G===void 0&&(G=function($){return $.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),$}),B.hasAttribute(Y)&&(O[nt]=G(B.getAttribute(Y))),L[Y]&&(O[nt]=G(L[Y])),B.style&&B.style[Y]!==""&&(O[nt]=G(B.style[Y]))}function ht(Y){return Math.max(0,Math.min(1,x(Y)))}function W(Y){return Math.max(0,x(Y))}return T("fill","fill"),T("fill-opacity","fillOpacity",ht),T("fill-rule","fillRule"),T("opacity","opacity",ht),T("stroke","stroke"),T("stroke-opacity","strokeOpacity",ht),T("stroke-width","strokeWidth",W),T("stroke-linejoin","strokeLineJoin"),T("stroke-linecap","strokeLineCap"),T("stroke-miterlimit","strokeMiterLimit",W),T("visibility","visibility"),O}function _(B,O){return B-(O-B)}function p(B,O,L){if(typeof B!="string")throw new TypeError("Invalid input: "+typeof B);let T={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ht=0,W=1,Y=2,nt=3,G=ht,E=!0,$="",tt="",it=[];function lt(w,R,X){let J=new SyntaxError('Unexpected character "'+w+'" at index '+R+".");throw J.partial=X,J}function Z(){$!==""&&(tt===""?it.push(Number($)):it.push(Number($)*Math.pow(10,Number(tt)))),$="",tt=""}let D,I=B.length;for(let w=0;w<I;w++){if(D=B[w],Array.isArray(O)&&O.includes(it.length%L)&&T.FLAGS.test(D)){G=W,$=D,Z();continue}if(G===ht){if(T.WHITESPACE.test(D))continue;if(T.DIGIT.test(D)||T.SIGN.test(D)){G=W,$=D;continue}if(T.POINT.test(D)){G=Y,$=D;continue}T.COMMA.test(D)&&(E&&lt(D,w,it),E=!0)}if(G===W){if(T.DIGIT.test(D)){$+=D;continue}if(T.POINT.test(D)){$+=D,G=Y;continue}if(T.EXP.test(D)){G=nt;continue}T.SIGN.test(D)&&$.length===1&&T.SIGN.test($[0])&&lt(D,w,it)}if(G===Y){if(T.DIGIT.test(D)){$+=D;continue}if(T.EXP.test(D)){G=nt;continue}T.POINT.test(D)&&$[$.length-1]==="."&&lt(D,w,it)}if(G===nt){if(T.DIGIT.test(D)){tt+=D;continue}if(T.SIGN.test(D)){if(tt===""){tt+=D;continue}tt.length===1&&T.SIGN.test(tt)&&lt(D,w,it)}}T.WHITESPACE.test(D)?(Z(),G=ht,E=!1):T.COMMA.test(D)?(Z(),G=ht,E=!0):T.SIGN.test(D)?(Z(),G=W,$=D):T.POINT.test(D)?(Z(),G=Y,$=D):lt(D,w,it)}return Z(),it}let u=["mm","cm","in","pt","pc","px"],M={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function x(B){let O="px";if(typeof B=="string"||B instanceof String)for(let T=0,ht=u.length;T<ht;T++){let W=u[T];if(B.endsWith(W)){O=W,B=B.substring(0,B.length-W.length);break}}let L;return O==="px"&&e.defaultUnit!=="px"?L=M.in[e.defaultUnit]/e.defaultDPI:(L=M[O][e.defaultUnit],L<0&&(L=M[O].in*e.defaultDPI)),L*parseFloat(B)}function y(B){if(!(B.hasAttribute("transform")||B.nodeName==="use"&&(B.hasAttribute("x")||B.hasAttribute("y"))))return null;let O=P(B);return q.length>0&&O.premultiply(q[q.length-1]),ut.copy(O),q.push(O),O}function P(B){let O=new Vt,L=st;if(B.nodeName==="use"&&(B.hasAttribute("x")||B.hasAttribute("y"))){let T=x(B.getAttribute("x")),ht=x(B.getAttribute("y"));O.translate(T,ht)}if(B.hasAttribute("transform")){let T=B.getAttribute("transform").split(")");for(let ht=T.length-1;ht>=0;ht--){let W=T[ht].trim();if(W==="")continue;let Y=W.indexOf("("),nt=W.length;if(Y>0&&Y<nt){let G=W.slice(0,Y),E=p(W.slice(Y+1));switch(L.identity(),G){case"translate":if(E.length>=1){let $=E[0],tt=0;E.length>=2&&(tt=E[1]),L.translate($,tt)}break;case"rotate":if(E.length>=1){let $=0,tt=0,it=0;$=E[0]*Math.PI/180,E.length>=3&&(tt=E[1],it=E[2]),V.makeTranslation(-tt,-it),K.makeRotation($),z.multiplyMatrices(K,V),V.makeTranslation(tt,it),L.multiplyMatrices(V,z)}break;case"scale":if(E.length>=1){let $=E[0],tt=$;E.length>=2&&(tt=E[1]),L.scale($,tt)}break;case"skewX":E.length===1&&L.set(1,Math.tan(E[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":E.length===1&&L.set(1,0,0,Math.tan(E[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":E.length===6&&L.set(E[0],E[2],E[4],E[1],E[3],E[5],0,0,1);break}}O.premultiply(L)}}return O}function A(B,O){function L(Y){ct.set(Y.x,Y.y,1).applyMatrix3(O),Y.set(ct.x,ct.y)}function T(Y){let nt=Y.xRadius,G=Y.yRadius,E=Math.cos(Y.aRotation),$=Math.sin(Y.aRotation),tt=new j(nt*E,nt*$,0),it=new j(-G*$,G*E,0),lt=tt.applyMatrix3(O),Z=it.applyMatrix3(O),D=st.set(lt.x,Z.x,0,lt.y,Z.y,0,0,0,1),I=V.copy(D).invert(),X=K.copy(I).transpose().multiply(I).elements,J=b(X[0],X[1],X[4]),H=Math.sqrt(J.rt1),pt=Math.sqrt(J.rt2);if(Y.xRadius=1/H,Y.yRadius=1/pt,Y.aRotation=Math.atan2(J.sn,J.cs),!((Y.aEndAngle-Y.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let xt=V.set(H,0,0,0,pt,0,0,0,1),It=K.set(J.cs,J.sn,0,-J.sn,J.cs,0,0,0,1),vt=xt.multiply(It).multiply(D),bt=Dt=>{let{x:Ct,y:Et}=new j(Math.cos(Dt),Math.sin(Dt),0).applyMatrix3(vt);return Math.atan2(Et,Ct)};Y.aStartAngle=bt(Y.aStartAngle),Y.aEndAngle=bt(Y.aEndAngle),C(O)&&(Y.aClockwise=!Y.aClockwise)}}function ht(Y){let nt=Q(O),G=v(O);Y.xRadius*=nt,Y.yRadius*=G;let E=nt>Number.EPSILON?Math.atan2(O.elements[1],O.elements[0]):Math.atan2(-O.elements[3],O.elements[4]);Y.aRotation+=E,C(O)&&(Y.aStartAngle*=-1,Y.aEndAngle*=-1,Y.aClockwise=!Y.aClockwise)}let W=B.subPaths;for(let Y=0,nt=W.length;Y<nt;Y++){let E=W[Y].curves;for(let $=0;$<E.length;$++){let tt=E[$];tt.isLineCurve?(L(tt.v1),L(tt.v2)):tt.isCubicBezierCurve?(L(tt.v0),L(tt.v1),L(tt.v2),L(tt.v3)):tt.isQuadraticBezierCurve?(L(tt.v0),L(tt.v1),L(tt.v2)):tt.isEllipseCurve&&(at.set(tt.aX,tt.aY),L(at),tt.aX=at.x,tt.aY=at.y,N(O)?T(tt):ht(tt))}}}function C(B){let O=B.elements;return O[0]*O[4]-O[1]*O[3]<0}function N(B){let O=B.elements,L=O[0]*O[3]+O[1]*O[4];if(L===0)return!1;let T=Q(B),ht=v(B);return Math.abs(L/(T*ht))>Number.EPSILON}function Q(B){let O=B.elements;return Math.sqrt(O[0]*O[0]+O[1]*O[1])}function v(B){let O=B.elements;return Math.sqrt(O[3]*O[3]+O[4]*O[4])}function b(B,O,L){let T,ht,W,Y,nt,G=B+L,E=B-L,$=Math.sqrt(E*E+4*O*O);return G>0?(T=.5*(G+$),nt=1/T,ht=B*nt*L-O*nt*O):G<0?ht=.5*(G-$):(T=.5*$,ht=-.5*$),E>0?W=E+$:W=E-$,Math.abs(W)>2*Math.abs(O)?(nt=-2*O/W,Y=1/Math.sqrt(1+nt*nt),W=nt*Y):Math.abs(O)===0?(W=1,Y=0):(nt=-.5*W/O,W=1/Math.sqrt(1+nt*nt),Y=nt*W),E>0&&(nt=W,W=-Y,Y=nt),{rt1:T,rt2:ht,cs:W,sn:Y}}let F=[],k={},q=[],st=new Vt,V=new Vt,K=new Vt,z=new Vt,at=new _t,ct=new j,ut=new Vt,yt=new DOMParser().parseFromString(t,"image/svg+xml");return n(yt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:F,xml:yt.documentElement}}static createShapes(t){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:n.ORIGIN,t:0};function r(_,p,u,M){let x=_.x,y=p.x,P=u.x,A=M.x,C=_.y,N=p.y,Q=u.y,v=M.y,b=(A-P)*(C-Q)-(v-Q)*(x-P),F=(y-x)*(C-Q)-(N-C)*(x-P),k=(v-Q)*(y-x)-(A-P)*(N-C),q=b/k,st=F/k;if(k===0&&b!==0||q<=0||q>=1||st<0||st>1)return null;if(b===0&&k===0){for(let V=0;V<2;V++)if(o(V===0?u:M,_,p),s.loc==n.ORIGIN){let K=V===0?u:M;return{x:K.x,y:K.y,t:s.t}}else if(s.loc==n.BETWEEN){let K=+(x+s.t*(y-x)).toPrecision(10),z=+(C+s.t*(N-C)).toPrecision(10);return{x:K,y:z,t:s.t}}return null}else{for(let z=0;z<2;z++)if(o(z===0?u:M,_,p),s.loc==n.ORIGIN){let at=z===0?u:M;return{x:at.x,y:at.y,t:s.t}}let V=+(x+q*(y-x)).toPrecision(10),K=+(C+q*(N-C)).toPrecision(10);return{x:V,y:K,t:q}}}function o(_,p,u){let M=u.x-p.x,x=u.y-p.y,y=_.x-p.x,P=_.y-p.y,A=M*P-y*x;if(_.x===p.x&&_.y===p.y){s.loc=n.ORIGIN,s.t=0;return}if(_.x===u.x&&_.y===u.y){s.loc=n.DESTINATION,s.t=1;return}if(A<-Number.EPSILON){s.loc=n.LEFT;return}if(A>Number.EPSILON){s.loc=n.RIGHT;return}if(M*y<0||x*P<0){s.loc=n.BEHIND;return}if(Math.sqrt(M*M+x*x)<Math.sqrt(y*y+P*P)){s.loc=n.BEYOND;return}let C;M!==0?C=y/M:C=P/x,s.loc=n.BETWEEN,s.t=C}function a(_,p){let u=[],M=[];for(let x=1;x<_.length;x++){let y=_[x-1],P=_[x];for(let A=1;A<p.length;A++){let C=p[A-1],N=p[A],Q=r(y,P,C,N);Q!==null&&u.find(v=>v.t<=Q.t+Number.EPSILON&&v.t>=Q.t-Number.EPSILON)===void 0&&(u.push(Q),M.push(new _t(Q.x,Q.y)))}}return M}function c(_,p,u){let M=new _t;p.getCenter(M);let x=[];return u.forEach(y=>{y.boundingBox.containsPoint(M)&&a(_,y.points).forEach(A=>{x.push({identifier:y.identifier,isCW:y.isCW,point:A})})}),x.sort((y,P)=>y.point.x-P.point.x),x}function l(_,p,u,M,x){(x==null||x==="")&&(x="nonzero");let y=new _t;_.boundingBox.getCenter(y);let P=[new _t(u,y.y),new _t(M,y.y)],A=c(P,_.boundingBox,p);A.sort((F,k)=>F.point.x-k.point.x);let C=[],N=[];A.forEach(F=>{F.identifier===_.identifier?C.push(F):N.push(F)});let Q=C[0].point.x,v=[],b=0;for(;b<N.length&&N[b].point.x<Q;)v.length>0&&v[v.length-1]===N[b].identifier?v.pop():v.push(N[b].identifier),b++;if(v.push(_.identifier),x==="evenodd"){let F=v.length%2===0,k=v[v.length-2];return{identifier:_.identifier,isHole:F,for:k}}else if(x==="nonzero"){let F=!0,k=null,q=null;for(let st=0;st<v.length;st++){let V=v[st];F?(q=p[V].isCW,F=!1,k=V):q!==p[V].isCW&&(q=p[V].isCW,F=!0)}return{identifier:_.identifier,isHole:F,for:k}}else console.warn('fill-rule: "'+x+'" is currently not implemented.')}let h=999999999,d=-999999999,f=t.subPaths.map(_=>{let p=_.getPoints(),u=-999999999,M=999999999,x=-999999999,y=999999999;for(let P=0;P<p.length;P++){let A=p[P];A.y>u&&(u=A.y),A.y<M&&(M=A.y),A.x>x&&(x=A.x),A.x<y&&(y=A.x)}return d<=x&&(d=x+1),h>=y&&(h=y-1),{curves:_.curves,points:p,isCW:on.isClockWise(p),identifier:-1,boundingBox:new to(new _t(y,M),new _t(x,u))}});f=f.filter(_=>_.points.length>1);for(let _=0;_<f.length;_++)f[_].identifier=_;let m=f.map(_=>l(_,f,h,d,t.userData?t.userData.style.fillRule:void 0)),g=[];return f.forEach(_=>{if(!m[_.identifier].isHole){let u=new Xe;u.curves=_.curves,m.filter(x=>x.isHole&&x.for===_.identifier).forEach(x=>{let y=f[x.identifier],P=new Nn;P.curves=y.curves,u.holes.push(P)}),g.push(u)}}),g}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],o=[],a=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,o,a)===0)return null;let c=new ee;return c.setAttribute("position",new zt(r,3)),c.setAttribute("normal",new zt(o,3)),c.setAttribute("uv",new zt(a,2)),c}static pointsToStrokeWithBuffers(t,e,n,s,r,o,a,c){let l=new _t,h=new _t,d=new _t,f=new _t,m=new _t,g=new _t,_=new _t,p=new _t,u=new _t,M=new _t,x=new _t,y=new _t,P=new _t,A=new _t,C=new _t,N=new _t,Q=new _t;n=n!==void 0?n:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,t=E(t);let v=t.length;if(v<2)return 0;let b=t[0].equals(t[v-1]),F,k=t[0],q,st=e.strokeWidth/2,V=1/(v-1),K=0,z,at,ct,ut,yt=!1,St=0,B=c*3,O=c*2;L(t[0],t[1],l).multiplyScalar(st),p.copy(t[0]).sub(l),u.copy(t[0]).add(l),M.copy(p),x.copy(u);for(let $=1;$<v;$++){F=t[$],$===v-1?b?q=t[1]:q=void 0:q=t[$+1];let tt=l;if(L(k,F,tt),d.copy(tt).multiplyScalar(st),y.copy(F).sub(d),P.copy(F).add(d),z=K+V,at=!1,q!==void 0){L(F,q,h),d.copy(h).multiplyScalar(st),A.copy(F).sub(d),C.copy(F).add(d),ct=!0,d.subVectors(q,k),tt.dot(d)<0&&(ct=!1),$===1&&(yt=ct),d.subVectors(q,F),d.normalize();let it=Math.abs(tt.dot(d));if(it>Number.EPSILON){let lt=st/it;d.multiplyScalar(-lt),f.subVectors(F,k),m.copy(f).setLength(lt).add(d),N.copy(m).negate();let Z=m.length(),D=f.length();f.divideScalar(D),g.subVectors(q,F);let I=g.length();switch(g.divideScalar(I),f.dot(N)<D&&g.dot(N)<I&&(at=!0),Q.copy(m).add(F),N.add(F),ut=!1,at?ct?(C.copy(N),P.copy(N)):(A.copy(N),y.copy(N)):W(),e.strokeLineJoin){case"bevel":Y(ct,at,z);break;case"round":nt(ct,at),ct?ht(F,y,A,z,0):ht(F,C,P,z,1);break;default:let w=st*e.strokeMiterLimit/Z;if(w<1)if(e.strokeLineJoin!=="miter-clip"){Y(ct,at,z);break}else nt(ct,at),ct?(g.subVectors(Q,y).multiplyScalar(w).add(y),_.subVectors(Q,A).multiplyScalar(w).add(A),T(y,z,0),T(g,z,0),T(F,z,.5),T(F,z,.5),T(g,z,0),T(_,z,0),T(F,z,.5),T(_,z,0),T(A,z,0)):(g.subVectors(Q,P).multiplyScalar(w).add(P),_.subVectors(Q,C).multiplyScalar(w).add(C),T(P,z,1),T(g,z,1),T(F,z,.5),T(F,z,.5),T(g,z,1),T(_,z,1),T(F,z,.5),T(_,z,1),T(C,z,1));else at?(ct?(T(u,K,1),T(p,K,0),T(Q,z,0),T(u,K,1),T(Q,z,0),T(N,z,1)):(T(u,K,1),T(p,K,0),T(Q,z,1),T(p,K,0),T(N,z,0),T(Q,z,1)),ct?A.copy(Q):C.copy(Q)):ct?(T(y,z,0),T(Q,z,0),T(F,z,.5),T(F,z,.5),T(Q,z,0),T(A,z,0)):(T(P,z,1),T(Q,z,1),T(F,z,.5),T(F,z,.5),T(Q,z,1),T(C,z,1)),ut=!0;break}}else W()}else W();!b&&$===v-1&&G(t[0],M,x,ct,!0,K),K=z,k=F,p.copy(A),u.copy(C)}if(!b)G(F,y,P,ct,!1,z);else if(at&&r){let $=Q,tt=N;yt!==ct&&($=N,tt=Q),ct?(ut||yt)&&(tt.toArray(r,0),tt.toArray(r,9),ut&&$.toArray(r,3)):(ut||!yt)&&(tt.toArray(r,3),tt.toArray(r,9),ut&&$.toArray(r,0))}return St;function L($,tt,it){return it.subVectors(tt,$),it.set(-it.y,it.x).normalize()}function T($,tt,it){r&&(r[B]=$.x,r[B+1]=$.y,r[B+2]=0,o&&(o[B]=0,o[B+1]=0,o[B+2]=1),B+=3,a&&(a[O]=tt,a[O+1]=it,O+=2)),St+=3}function ht($,tt,it,lt,Z){l.copy(tt).sub($).normalize(),h.copy(it).sub($).normalize();let D=Math.PI,I=l.dot(h);Math.abs(I)<1&&(D=Math.abs(Math.acos(I))),D/=n,d.copy(tt);for(let w=0,R=n-1;w<R;w++)f.copy(d).rotateAround($,D),T(d,lt,Z),T(f,lt,Z),T($,lt,.5),d.copy(f);T(f,lt,Z),T(it,lt,Z),T($,lt,.5)}function W(){T(u,K,1),T(p,K,0),T(y,z,0),T(u,K,1),T(y,z,0),T(P,z,1)}function Y($,tt,it){tt?$?(T(u,K,1),T(p,K,0),T(y,z,0),T(u,K,1),T(y,z,0),T(N,z,1),T(y,it,0),T(A,it,0),T(N,it,.5)):(T(u,K,1),T(p,K,0),T(P,z,1),T(p,K,0),T(N,z,0),T(P,z,1),T(P,it,1),T(N,it,0),T(C,it,1)):$?(T(y,it,0),T(A,it,0),T(F,it,.5)):(T(P,it,1),T(C,it,0),T(F,it,.5))}function nt($,tt){tt&&($?(T(u,K,1),T(p,K,0),T(y,z,0),T(u,K,1),T(y,z,0),T(N,z,1),T(y,K,0),T(F,z,.5),T(N,z,1),T(F,z,.5),T(A,K,0),T(N,z,1)):(T(u,K,1),T(p,K,0),T(P,z,1),T(p,K,0),T(N,z,0),T(P,z,1),T(P,K,1),T(N,z,0),T(F,z,.5),T(F,z,.5),T(N,z,0),T(C,K,1)))}function G($,tt,it,lt,Z,D){switch(e.strokeLineCap){case"round":Z?ht($,it,tt,D,.5):ht($,tt,it,D,.5);break;case"square":if(Z)l.subVectors(tt,$),h.set(l.y,-l.x),d.addVectors(l,h).add($),f.subVectors(h,l).add($),lt?(d.toArray(r,3),f.toArray(r,0),f.toArray(r,9)):(d.toArray(r,3),a[7]===1?f.toArray(r,9):d.toArray(r,9),f.toArray(r,0));else{l.subVectors(it,$),h.set(l.y,-l.x),d.addVectors(l,h).add($),f.subVectors(h,l).add($);let I=r.length;lt?(d.toArray(r,I-3),f.toArray(r,I-6),f.toArray(r,I-12)):(f.toArray(r,I-6),d.toArray(r,I-3),f.toArray(r,I-12))}break;default:break}}function E($){let tt=!1;for(let lt=1,Z=$.length-1;lt<Z;lt++)if($[lt].distanceTo($[lt+1])<s){tt=!0;break}if(!tt)return $;let it=[];it.push($[0]);for(let lt=1,Z=$.length-1;lt<Z;lt++)$[lt].distanceTo($[lt+1])>=s&&it.push($[lt]);return it.push($[$.length-1]),it}}};function Lc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ee,l=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Ch(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){let m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][f]);let g=Ch(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ch(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Te(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Mi="#15294b",Fe="#ffbd26",dn="#fff399",yn="#d56818",jn="#ff5234",Ph="#ab1d41",Fs="#006691",Dc="#009575",Rg="#67dc75",Fn="#3bd5e7",Ze="#fffbe0",Rh="#482679",Uc="#a36cef",ge=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0Z`,On=(i,t,e,n,s=4,r=0)=>Array.from({length:2*s},(o,a)=>{let c=r+Math.PI*a/s,l=a%2?n:e;return(a?"L":"M")+[i+Math.cos(c)*l,t+Math.sin(c)*l].map(h=>+h.toFixed(2)).join(" ")}).join("")+"Z",oo=(i,t)=>[[ge(i,t,5),Mi],[ge(i+1.6,t-2,1.9),Ze]],Ih=[[On(50,50,48,29,12),Fe,2.4],[ge(50,50,30),yn],[ge(50,50,26),dn],["M30 46C34 24 68 20 72 46Q64 26 44 38C24 51 51 77 60 51Q61 38 47 45Q39 57 53 53C43 66 29 44 47 40C72 33 72 73 47 72Q24 68 30 46",yn]],Lh=[["M44 76L7 53L20 50L9 28L32 36L29 21L39 26L52 3L64 25L75 18L69 38L93 30L81 51L95 55L61 76L63 88L51 81L37 96L33 91Z",jn,3],["M44 76L12 54L39 62L34 44L51 68L54 11L60 32L71 23L64 51L88 35L57 73L60 84L48 76Z",yn],["M52 13L55 52L69 38L55 61L72 56L52 70L38 92L46 71L25 48L47 63Z",dn]],Pg=[["M34 14Q50-6 66 14L60 28H40Z",Fe,3],[ge(50,56,36),Fe,3],["M16 52Q56 93 83 46Q83 81 53 91Q19 89 16 52",yn],["M22 48Q26 26 56 26Q33 33 34 48Z",dn],["M11 49Q45 57 89 49L90 59Q53 68 10 59Z",Fe,3],[ge(50,74,7),Mi],["M47 75L45 92H55L53 75Z",Mi],["M50 24Q7-6 10 32L37 24L24 40L42 36L50 24L60 40L76 40L64 23L90 33Q94-6 50 24",jn,3],[ge(50,22,10),Ph,2],[ge(48,19,6),jn]],Ig=[[On(50,50,50,26,6),Dc,2],...Array.from({length:5},(i,t)=>[ge(50+24*Math.sin(t*1.257),50-24*Math.cos(t*1.257),19),t%2?"#ff8b89":"#ff5e80",2]),[On(50,50,26,12,10),Ze],[ge(50,50,13),Fe,2],[ge(46,45,5),dn]],Lg={hiver:[[On(50,50,49,22,6),Fn,3],[On(50,50,39,12,6),Ze],[ge(50,50,13),Fs],["M50 39L60 49L50 61L41 49Z",Fn]],carnaval:[["M42 86Q-4 56 12 23Q44 32 49 75Q40 9 73 5Q83 44 51 77Q87 26 93 43Q89 71 50 88Z",Uc,3],["M46 81Q34 34 63 13Q71 38 52 67L68 55Z",Fn],["M48 82L22 38L42 60L59 29L51 70L81 52L59 84Z",dn],[ge(45,81,13),Fe,3],[ge(46,80,7),jn]],printemps:Ig,oeufs:[["M50 5C77 5 113 98 50 96C-15 93 24 4 50 5","#ff8ab6",3],["M20 46L34 54L51 39L68 54L80 46L83 67L68 74L51 60L35 75L17 66Z",Ze],["M20 52L35 60L51 45L67 60L81 52L82 61L68 69L51 55L35 69L18 60Z",Fn],[ge(44,23,7),Ze],[ge(50,78,6),Fe]],automne:Lh,ete:Ih,noel:Pg,halloween:[["M41 25L57 7L70 10L53 20L56 30Z",Dc,3],["M50 25C98 7 110 86 66 87Q50 96 32 87C-8 92-4 7 50 25","#ff8422",3],["M45 25Q13 59 42 87Q-3 52 45 25M59 24Q96 51 60 88Q84 53 59 24",yn],["M15 49L33 39L41 54Z M58 54L69 38L84 48Z M23 61L41 66L41 71L51 71L51 66L80 61Q48 97 23 61Z",Mi]],lanternes:[["M42 28V12Q50-3 58 12V28Z",Fe,3],["M32 79L20 32L50 19L80 32L68 79Z",dn,4],["M32 76L26 35L37 33L44 76M60 76L65 32L74 35L67 75",Fe],["M15 34L38 16H62L85 34ZM23 77H77L66 86H55L50 98L45 86H34Z",yn,3],[On(50,53,18,6),Ze]]},Nc={dauphin:[["M7 86Q36 86 34 65Q30 49 15 46Q24 38 36 42Q41 29 28 17Q49 12 57 29C74 25 78 35 89 35C102 35 98 46 83 49Q70 63 58 63L45 86Z",Fn,3],["M12 85Q51 76 41 50L32 45L49 45Q59 37 75 38L66 47Q37 58 48 84Z",Fs],["M36 85Q44 55 68 50L88 43Q73 61 55 62L42 86Z",Ze],["M54 55Q34 61 48 79L65 57",Fn,2],["M39 37Q64 16 79 36Q59 30 39 37",Ze],...oo(71,41)],"proue-dragon":[["M8 85Q48 61 14 53L32 43L12 24L38 26L53 8L61 23Q76 20 79 36Q97 32 96 49L85 59L59 56L53 85Z",Uc,3],["M40 43L19 28L43 31L52 17L51 33Q38 48 52 61L38 85L19 83L39 71L24 53Z",Rh],["M35 32Q8 31 10 14L45 25M48 26L45 7L61 23",Fe,2],["M34 86L48 60Q62 44 80 46L93 43Q93 58 78 58L60 53L53 86Z",dn],["M53 45Q32 47 33 31Q51 30 53 45",jn,2],...oo(67,36),[ge(87,44,2),Mi],["M66 51Q75 54 84 51Q76 59 66 51",Rh]],"proue-hippocampe":[["M24 88Q7 80 11 67Q17 52 30 57C49 63 24 84 24 68Q18 79 35 76Q54 69 36 52L22 44L33 35L21 23L37 21L41 6L53 17L67 6L68 20Q78 22 77 37L95 44L91 54L63 49Q56 51 65 64Q70 77 55 88Z",Fe,3],["M37 78Q51 73 41 53Q25 37 51 21Q37 39 49 52Q63 73 37 78",yn],["M55 38L91 48L64 46Q52 53 63 70L53 83L55 63Z",dn],["M34 52L13 43L10 23Q33 34 34 52",Fn,2],...oo(62,31),[ge(86,47,2),yn]],"proue-phoque":[["M8 87Q26 81 18 62L36 68Q39 63 37 49Q28 21 55 15Q78 11 84 33Q104 42 83 51Q69 53 67 72Q66 81 54 87Z",Ze,3],["M14 86L30 81L22 68L37 72Q51 57 39 42Q55 62 77 54Q61 65 55 87Z","#8fc5e1"],["M48 56Q35 54 31 76Q44 79 55 62",Ze,2],["M39 50Q65 58 76 50L70 59Q60 64 43 57Z",jn,2],[ge(62,61,6),Fe,2],...oo(64,32),["M79 37Q82 33 90 37Q86 46 79 37",Mi],["M76 41L54 43L76 43L58 49Z",Fs]]},Dg=[["M4 82H61L56 96H5Z",yn,3],["M5 84H58L57 88H5Z",dn],["M23 87L31 80L40 87L31 95Z",Fs,2]];for(let i of Object.values(Nc))i.push(...Dg);var Dh={"voile-ete":[Fs,Fn,Ih],"voile-automne":["#8b273c","#ff982e",Lh],"voile-noel":[Ze,Ph,[["M50 3L28 38H37L18 64H31L8 89H92L69 64H82L62 38H73Z",Dc,4],["M49 10L45 54L16 86H50L39 78L68 83L46 67L69 61L45 52L57 43Z",Rg],["M34 36L68 29L69 36L35 44ZM25 64L69 48L74 54L29 72Z",Fe],[On(50,11,15,7,5,-1.57),Fe,2],...[[34,52],[64,71],[50,83],[50,32]].map(([i,t])=>[ge(i,t,5),jn,1])]],constellation:["#143174","#564bbd",[["M9 27L37 42L50 19L93 43L67 89L36 46L9 31ZM40 44L66 81L87 45L51 25Z",Ze],...[[11,29,12],[37,44,17],[50,21,11],[89,44,13],[66,85,16],[22,76,6],[66,58,8],[77,21,6]].map(([i,t,e])=>[On(i,t,e,.29*e),dn])]]};function Uh(i,t){return i==="carnaval"?[["M12 10H88L50 96Z",[jn,Fe,Fn,Uc][t%4],4],[On(50,39,18,7),Ze]]:i==="ete"?[["M42 93C3 52-5 32 19 29Q22 10 38 15Q51-2 64 16Q80 11 82 29C104 24 99 56 59 93Z",dn,3],["M42 86L18 32L47 78L38 16L52 73L65 19L57 77L84 30L56 87Z",yn]]:Lg[i]}var Nh=i=>i.map(([t,e,n])=>`<path d="${t}" fill="${e}"${n?` stroke="${Mi}" stroke-width="${n}"`:""}/>`).join("");var Os=16762420;function Fh(i,t){let[e,n,s]=Dh[t];i.save(),i.fillStyle=e,i.fillRect(0,0,1024,1024),i.fillStyle=n;for(let r of[0,896])i.fillRect(r,0,128,1024);i.fillRect(0,967,1024,57),i.fillStyle="#ffcb46";for(let r of[28,114,148,867,901,987])i.fillRect(r,0,9,1024);for(let r of[946,962,1009])i.fillRect(0,r,1024,6);i.translate(504,739),i.transform(6.55,.62,-3.45,2.62,0,0),i.translate(-50,-50),i.lineJoin="round";for(let[r,o,a]of s){let c=new Path2D(r);a&&(i.lineWidth=a,i.strokeStyle="#742916",i.stroke(c)),i.fillStyle=o,i.fill(c)}i.restore()}function Oh(i){i.fillStyle="#ffbb14",i.fillRect(0,0,1024,1024),i.fillStyle="#f77c14",i.fillRect(0,784,1024,240),i.fillStyle="#fff078",i.fillRect(0,0,1024,135),i.fillStyle="#fff8b6";for(let t of[155,896])i.fillRect(0,t,1024,25);i.save(),i.translate(120,512),i.scale(1,6.6),i.fillStyle="#a24b16",i.fill(new Path2D("M0-57L14-16L45-34L27-5L60 1L25 12L37 39L10 22L0 56L-10 21L-37 38L-22 8L-54-4L-24-11L-38-37L-9-24Z")),i.fillStyle="#fff8b6",i.beginPath(),i.arc(0,0,21,0,Math.PI*2),i.fill(),i.restore()}function Bh({w:i,h:t,X:e},n,s){let r=[],o=new Map;function a(f,m){let g=new Wt(m),_=new Float32Array(f.attributes.position.count*3);for(let p=0;p<_.length;p+=3)g.toArray(_,p);return f.setAttribute("color",new Te(_,3)),f}function c(f,m){m!==void 0&&a(f,m),r.push(f.index?f.toNonIndexed():f)}function l(f,m,g){if(!o.has(f)){let{paths:_}=new Ns().parse(`<svg xmlns="http://www.w3.org/2000/svg">${Nh(m)}</svg>`),p=[];_.forEach((u,M)=>{let x=g+M*.49;for(let y of Ns.createShapes(u)){let P=new ts(y,{depth:2*x,bevelEnabled:!1,curveSegments:5});p.push(a(P.translate(-50,-50,-x),u.color))}}),o.set(f,Lc(p).rotateX(Math.PI))}return o.get(f).clone()}function h(f,m,g){c(new Ye(m,9,7).translate(...f),g)}function d(f,m,g){let _=new Un(f.map(p=>new j(...p)));c(new ns(_,f.length*2,m,6,!1),g)}if(n&&(d([[4.04,.78,0],[4.32,1.05,0],[4.6,1.2,0],[4.79,1.25,0]],.112,10765850),d([[4.17,.77,0],[4.37,.98,0],[4.63,1.11,0],[4.82,1.16,0]],.046,Os),c(l(n,Nc[n],9).scale(.013,.013,.013).translate(4.83,1.755,0))),s){let f=s.replace("bateau-","");for(let m of[-1,1]){let g=(_,p,u=.154)=>[_,t(_)+p,m*(i(_)+u)];for(let _=1;_<=5;_++){let p=e(_/6),u=e((_+1)/6);if(d([g(p,.38,0),g(p,.38,.103),g(p,.34)],.031,Os),h(g(p,.34),.066,Os),_===5)break;let M=y=>g(p+(u-p)*y,.34-1.6*y*(1-y)),x=Array.from({length:13},(y,P)=>M(P/12));if(d(x,f==="noel"?.044:.025,f==="noel"?163920:16756260),f==="noel"){d(x.map(([y,P,A])=>[y,P-.012,A+m*.038]),.013,Os);for(let y of[.12,.21,.38,.45,.55,.62,.79,.88]){let[P,A,C]=M(y);h([P,A+.018,C+m*.025],.045,y<.5?16729138:16760864)}}for(let y of[.27,.72]){let[P,A,C]=M(y),N=_*2+(y>.5?1:0),Q=Math.atan((i(P-.02)-i(P+.02))/.04)*m,v=f==="lanternes"?.00375:.00326,b=l(f==="carnaval"?N%4:0,Uh(f,N),7);d([[P,A,C],[P,A-.05,C+m*.018],[P,A-.092,C+m*.026]],.017,Os),c(b.scale(v,v,v).rotateY(Q).translate(P,A-.176,C+m*.027))}}}}return r.length?Lc(r):null}var zh={base:[16777215,16777215],automne:[16763778,16765100],halloween:[14068991,14135551],noel:[16775644,12648423],hiver:[12577535,12052223],carnaval:[16760051,15516415],printemps:[14090191,13500371],oeufs:[16767980,16768750],ete:[16772502,11271935]},kh=[16777215,16773045,8770815,16750710,16768124,11403260];function Ug(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=s*Math.PI/5-Math.PI/2,o=s%2?n*.49:n;i.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}i.closePath(),i.strokeStyle="#992f12",i.lineWidth=5,i.stroke(),i.fillStyle="#ffcc40",i.fill()}function Fc(i,t,e,n){i.save(),i.translate(t,e),i.scale(n/100,n/100);let s=new Path2D("M-91 46L-40 7L-46-53L-16-18L40-39L93-80L61-25L78-20L27 12L13 48L-2 23L-63 56L-38 18Z");i.lineWidth=10,i.strokeStyle="#83432b",i.stroke(s),i.globalCompositeOperation="destination-out",i.fill(s),i.globalCompositeOperation="source-over",i.fillStyle="#c38649",i.fill(new Path2D("M-46-53L-16-18L-48-26ZM27 12L13 48L46 24Z")),i.fillStyle="#fff6c4",i.fill(new Path2D("M-46-53L-16-18L-32-53ZM27 12L13 48L31 35Z")),i.restore()}function Ng(i,t,e,n){let s=i.map.image,r=s.getContext("2d");if(!i.userData.original){let o=document.createElement("canvas");o.width=s.width,o.height=s.height,o.getContext("2d").drawImage(s,0,0),i.userData.original=o}if(r.save(),r.setTransform(s.width/1024,0,0,s.height/1024,0,0),r.clearRect(0,0,1024,1024),r.drawImage(i.userData.original,0,0,1024,1024),t&&i.name==="jib"&&Fh(r,t),t&&i.name==="pennant"&&Oh(r),i.name==="back"){for(let o=0;o<e;o++)Ug(r,512+(o-(e-1)/2)*145,780,62);if(e===3)for(let o=80;o<1e3;o+=150)r.lineWidth=12,r.strokeStyle="#873f1a",r.beginPath(),r.moveTo(0,o),r.quadraticCurveTo(512,o+30,1024,o),r.stroke();n<3&&Fc(r,680,320,85),n<2&&Fc(r,275,640,108)}i.name==="main"&&n<2&&Fc(r,760,710,79),r.restore(),i.map.needsUpdate=!0}function Vh(i,t=Bh,e=null){let n=i.children.map(f=>f.material).filter(f=>f?.name),s=i.children.find(f=>f.material?.vertexColors).material,r=Fg(i),o=e||new hn({vertexColors:!0,emissive:2495242,emissiveIntensity:.42}),a,c="",l="",h,d=0;return window.addEventListener("coffrechange",()=>{d++}),(f,m,g)=>{let _=[f,m,g,d].join();if(c===_&&h===S.coffre)return;c=_,h=S.coffre;let p={};for(let P of Coffre.resume().equipes){let A=Coffre.CATALOGUE.find(C=>C.id===P);A?.cible==="bateau"&&(p[A.emplacement]=P)}let[u,M]=zh[f]||zh.base;s.color.setHex(M),r(m);for(let P of n){let A=P.name==="jib"?p.voile:P===i.userData.pavillon.material?p.pavillon:null;P.color.setHex(A?16777215:P.name==="back"?kh[m]:u);let C=[A,P.name==="back"?m:0,P.name==="back"||P.name==="main"?g:3].join();P.userData.dessin!==C&&(P.alphaTest=.5,Ng(P,A,m,g),P.userData.dessin=C)}let x=[p.proue,p.guirlande].join();if(x===l)return;l=x,a&&(i.remove(a),a.geometry.dispose(),a=null);let y=t(i.userData.bord,p.proue,p.guirlande);y&&(a=new Qt(y,o),a.castShadow=!0,i.add(a))}}function Fg(i){let t=new Me,e=new Me,n=new Me;i.add(t,e,n);function s(l,h,d,f,m,g){let _=new Qt(h,new hn({color:d,side:le}));return _.position.set(f,m,g),_.castShadow=!0,l.add(_),_}let r=16759609;s(t,new ln(.036,.068,3.54,8),9519896,-3.87,3.39,0),s(t,new Ye(.11,12,8),r,-3.87,5.19,0);let o=new an(1,1,16,16),a=o.attributes.position;for(let l=0;l<a.count;l++){let h=a.getX(l)+.5,d=a.getY(l)+.5;a.setXYZ(l,-1.47*h*(1-.46*d)+.19*Math.sin(Math.PI*d),d*(2.18-.4*h)+.18*h,-.46*h+.25*Math.sin(Math.PI*h)*Math.sin(Math.PI*d))}o.computeVertexNormals();let c=s(t,o,16772533,-3.84,2.77,.04);for(let l of[-1,1]){let h=new Me;e.add(h),h.position.set(-3.57,1.97,l*1.08),h.rotation.y=-l*.16,s(h,new Ue(1.43,.57,.23),477308,0,0,0);for(let d=-2;d<=2;d++)s(h,new Ue(.185,.3,.25),16772244,d*.268,0,0);for(let d of[-.26,.26])s(h,new Ue(1.54,.085,.29),r,0,d,0);for(let d=0;d<4;d++){let f=new Xe;f.moveTo(0,0),f.bezierCurveTo(-.9,-.35,-1.65,.3,-2.04,.98),f.quadraticCurveTo(-1.38,.55,-1.03,.72),f.quadraticCurveTo(-.4,.74,0,0),s(n,new ts(f,{depth:.045,bevelEnabled:!1}),d%2?9168115:16776150,-3.42-d*.12,1.42+d*.18,l*(1.26+d*.052)).rotation.set(.16*l,.44*l,-.17*d)}}return l=>{t.visible=l===2||l>=4,c.material.color.setHex(kh[l]),e.visible=l>=4,n.visible=l===5}}var Qe=document.createElement("canvas");Qe.className="v3-mer";Qe.setAttribute("aria-hidden","true");var ks=matchMedia("(prefers-reduced-motion: reduce)"),wi=.465,ao=wi,bi=wi,cs=!ks.matches,pn=!0,lo=!1,zs=!1,Bs,ls,Bc,Hh,Oc=0,Si=.49,Gh,as,Wh;function qh(i){i.addEventListener("pointerdown",t=>{t.button||as||t.target.closest("button,a,section:not(#scr-tbi)")||(i.setPointerCapture(t.pointerId),as={id:t.pointerId,x:t.clientX,angle:bi})}),i.addEventListener("pointermove",t=>{as?.id===t.pointerId&&(bi=as.angle-(t.clientX-as.x)*5.82/i.clientWidth,pn=!0)}),i.addEventListener("lostpointercapture",()=>{as=null}),i.addEventListener("dblclick",()=>{bi=wi,pn=!0})}qh(Qe);Qe.addEventListener("webglcontextlost",i=>{i.preventDefault(),lo=!0,Qe.hidden=!0,document.documentElement.classList.remove("v3-webgl")});Qe.addEventListener("webglcontextrestored",()=>{lo=!1,pn=!0,hs()});ks.addEventListener("change",()=>{cs=!ks.matches,pn=!0});for(let i of["coffrechange","navirechange","themechange","resize","visibilitychange"])window.addEventListener(i,()=>{pn=!0});function Og(){let i=Qe.getContext("webgl2",{alpha:!1,antialias:!0});if(!i)return null;let t=i.getExtension("WEBGL_debug_renderer_info"),e=t&&/SwiftShader|llvmpipe/i.test(i.getParameter(t.UNMASKED_RENDERER_WEBGL)),n=new Fr({canvas:Qe,context:i,antialias:!0}),s=new Br,r=new De(34,1,.25,400),o=new Ls(16773079,2.77);o.position.set(8,10,4.35),s.add(o,new jr(16775668,10864631,2.024));let a=new Ls(16772028,1.13);a.position.set(-3,6,-6),s.add(a),n.shadowMap.enabled=!0,n.shadowMap.type=xc,o.castShadow=!0,o.shadow.mapSize.setScalar(e?512:1024),Object.assign(o.shadow.camera,{left:-7,right:7,bottom:-5,top:9,near:1,far:26}),o.shadow.normalBias=.013,o.shadow.bias=-39e-5,s.fog=new Or(10479103,30,164);let{boat:c,step:l}=Sh();s.add(c);let h=wh(s),d=Ah(s),f=bh(),m=Vh(c);s.add(f);let g="",_=-1;return({vue:p,w:u,h:M,dest:x,orage:y,k:P,x:A,y:C,largeur:N,theme:Q,coque:v,grade:b})=>{let F=p==="telephone",k=p==="accueil",q=p==="jeu",st=k&&u<=660,V=u/M,K=u+"x"+M;K!==g&&(g=K,n.setPixelRatio(Math.min(e?1:F?2:1.65,Math.max(1.3,devicePixelRatio),1920/u,1500/M)),n.setSize(u,M,!1));let z=24.46,at=.012,ct=.147,ut=.071;if(st){ct=-.015;let B=Math.min(216,M*.31),O=Math.min(224,M*.33);ut=(O-B)/2/M,z=Math.max(21.3/V,15.2*M/Math.max(1,M-B-O)),at=.073}else k?(z=Math.max(24.46,42.7/V),ut=.071*Math.min(1,V/1.76)):F?(z=Math.max(21.3,35.7/V),ct=.19,ut=.008,at=.074):q?(z=Math.min(150,17.45*M/N),ct=A/u-.5,ut=.5-C/M+5.9/z,at=.035):(ct=V>1?.148:0,ut=V>1?.008:.13,z=Math.max(19.2,(V>1?32:21.5)/V),at=.105);r.setViewOffset(u,M,-u*ct,M*ut,u,M);let yt=q||F?wi:ao;r.position.set(Math.sin(yt)*Math.cos(at)*z,3.56+z*Math.sin(at),Math.cos(yt)*Math.cos(at)*z),r.lookAt(.11,3.56,0),f.visible=!q&&!F&&!["noel","hiver"].includes(Q);let St=wi-(st?.265:.501);f.position.set(-Math.sin(St)*59,0,-Math.cos(St)*59),f.rotation.y=St+.165,f.scale.setScalar(st?.605:.932),f.children[0].geometry.setDrawRange(0,x==="Lisbonne"?1/0:f.userData.rive),o.intensity=2.77-y*1.3,h(Si,r),m(Q,b,p==="grand"?3:v),_!==Si&&(l(Si),_=Si),d(Si,r,c),c.rotation.z*=1+y*1.75,P&&(c.rotation.z-=P.rotation,c.position.y-=P.immersion*10),n.render(s,r)}}function Yh(i,t,e){if(zs||lo)return!1;if(!(t.w>0&&t.h>0)||document.hidden)return!0;try{if(!Bs&&(Bs=Og(),!Bs))return zs=!0,!1;Qe.parentNode!==i&&(t.vue==="jeu"||t.vue==="accueil"?i.prepend(Qe):i.append(Qe),pn=!0);let{vue:n,w:s,h:r,dest:o,theme:a,grade:c,coque:l,orage:h,x:d,y:f,largeur:m,k:g}=t,_=[n,s,r,o,a,c,l,h.toFixed(2),Math.round(d),Math.round(f),Math.round(m)].join("/"),p=n==="telephone"?50:32;if(!pn&&Wh===S.coffre&&Hh===_&&(!cs&&!g||e-Oc<p))return!0;let u=Math.min(.09,Math.max(0,(e-Oc)*.001));return Wh=S.coffre,Hh=_,Oc=e,cs&&(Si+=u*(1+h*.9)),ao+=(bi-ao)*(ks.matches?1:1-Math.exp(-u*13)),pn=Math.abs(bi-ao)>1e-4,Bs(t),Qe.hidden=!1,document.documentElement.classList.add("v3-webgl"),!0}catch(n){return zs=!0,console.warn("Rendu 3D indisponible, reprise du dessin de secours.",n),Qe.remove(),document.documentElement.classList.remove("v3-webgl"),!1}}function Bg(){let i=Themes.choix();return window.Noel?.actif()?"noel":i.explicite?i.id:"base"}function Zh(){return{theme:Bg(),grade:Navires.niveau(),coque:S.reglages.kraken?S.kraken?.coque??3:3}}function Qh(){let i=document.querySelector("dialog.bateau-grand[open]");return Gh!==i&&(Gh=i,i&&(i.addEventListener("close",()=>{bi=wi,pn=!0},{once:!0}),i.querySelector("canvas").setAttribute("aria-label","Notre bateau d\xE9cor\xE9. Faire glisser pour le tourner."))),i}function zg({cv:i,g:t,W:e,H:n,st:s,mer:r,s:o,combat:a,now:c,theme:l,port:h,etiquette:d}){if(!e||!n||document.hidden||document.getElementById("mini"))return!0;let f=Qh();if(!f&&(Accueil.courant()!=="scr-tbi"||i.closest("[hidden]")))return!0;let m=!!document.querySelector("#layer > .menu-voyage"),g=Math.min(e*.46,290*o),_=e*(a?.5:.31+.38*Math.max(0,Math.min(1,s.progAff))),p=Math.min(n-12,r+38*o-(a?8:0)),u=a?KrakenMer.frame({now:c,W:e,H:n,mer:r,x:_,y:p,w:g,h:g*.79,theme:l}):null,M=s.orageAff,x={...Zh(),dest:s.dest,orage:M,k:u,x:u?.x??_,y:p,largeur:g},y=Yh(f||i.parentNode,{...x,vue:f?"grand":m?"accueil":"jeu",w:f?.clientWidth||e,h:f?.clientHeight||n},c);if(!y&&!m)return!1;if(t.clearRect(0,0,e,n),!y||f)return!0;if(!m&&!a&&r<n&&e>470){let P=Math.min(e*.185,239*o);for(let[A,C]of[[s.dep,P*.54],[s.dest,e-P*.54]]){let N=h(A,C,r+17*o,P);d(A,C,r+7*o-N,Math.max(14,Math.min(22,e*.015)))}}if(u){KrakenMer.dessineDos(t,u),KrakenMer.dessineDevant(t,u),KrakenMer.dessineSurface(t,u);let P="Le Kraken attaque le bateau. Coque "+u.coque+" sur 3.";i.getAttribute("aria-label")!==P&&i.setAttribute("aria-label",P)}return kg(t,e,n,x,Si,s),!0}function kg(i,t,e,{theme:n,orage:s},r,o){let a=n==="noel"||n==="hiver",c={halloween:"#24095483",automne:"#ff912524",noel:"#3c86b024",hiver:"#97e3ff35",carnaval:"#bb54ce21",printemps:"#70ffbd15",oeufs:"#edaae825",ete:"#ffec4412"};if(i.save(),c[n]&&(i.fillStyle=c[n],i.fillRect(0,0,t,e)),s>.02&&(i.fillStyle="rgba(13,24,71,"+.52*s+")",i.fillRect(0,0,t,e)),a||s>.02){i.beginPath();for(let l=0;l<(a?86:190);l++){let h=.65+l%13*.045,d=((1237.8*l-r*(a?23:175)*h)%t+t)%t,f=(67.43*l+r*(a?48:660)*h)%e;i.moveTo(d,f),a?i.arc(d,f,1+l%3*.65,0,Math.PI*2):i.lineTo(d-6,f+20)}a?(i.fillStyle="#ffffffbd",i.fill()):(i.strokeStyle="rgba(196,235,255,"+s*.63+")",i.lineWidth=1.6,i.stroke())}o.eclair>0&&(ks.matches||(i.fillStyle="rgba(255,255,240,"+o.eclair*.65+")",i.fillRect(0,0,t,e)),o.eclair-=.06),i.restore()}var co=0;function $h(i){if(co=0,!ls?.isConnected||zs||document.hidden)return;let t=Qh(),e=t||ls;!t&&(!Bc||ls.closest("[hidden]"))||Yh(e,{...Zh(),vue:t?"grand":"telephone",w:e.clientWidth,h:e.clientHeight,orage:0},i)&&(co=requestAnimationFrame($h))}function hs(){!co&&ls&&(co=requestAnimationFrame($h))}var Xh=new IntersectionObserver(([i])=>{Bc=i.isIntersecting,hs()});function Vg(i){ls=i,Xh.disconnect(),Xh.observe(ls),Bc=!0,hs()}document.addEventListener("visibilitychange",hs);new MutationObserver(hs).observe(document.body,{childList:!0});window.Voyage3D={traversee:zg,monte:Vg,tourne:qh,lagon:Hc,get disponible(){return!!Bs&&!lo&&!zs},get anime(){return cs},pause(){cs=!cs,pn=!0,hs()},recentre(){bi=wi,pn=!0}};})();
