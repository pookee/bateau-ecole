(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var q0=0,Ru=1,$0=2;var qh=1,Ao=2,Fi=3,cs=0,fn=1,fe=2,rs=0,br=1,Lu=2,Iu=3,Uu=4,J0=5,Us=100,Z0=101,j0=102,Q0=103,Y0=104,K0=200,t1=201,e1=202,n1=203,fl=204,ul=205,i1=206,s1=207,r1=208,o1=209,a1=210,c1=211,l1=212,f1=213,u1=214,hl=0,dl=1,pl=2,Ar=3,ml=4,xl=5,gl=6,vl=7,ic=0,h1=1,d1=2,os=0,p1=1,m1=2,x1=3,g1=4,v1=5,y1=6,_1=7,Bu="attached",b1="detached",$h=300,Dr=301,wr=302,yl=303,_l=304,sc=306,vn=1e3,Fs=1001,bl=1002,En=1003,M1=1004;var Jo=1005;var ze=1006,Ec=1007;var bn=1008;var On=1009,Jh=1010,Zh=1011,mo=1012,Uf=1013,Oi=1014,hi=1015,Di=1016,Bf=1017,Nf=1018,Cr=1020,jh=35902,Qh=1021,Yh=1022,Zn=1023,Kh=1024,td=1025,Mr=1026,Er=1027,Do=1028,Ff=1029,ed=1030,Hf=1031;var Of=1033,Sa=33776,Ta=33777,Aa=33778,Da=33779,Ml=35840,Sl=35841,Tl=35842,Al=35843,Dl=36196,wl=37492,Cl=37496,El=37808,Pl=37809,Rl=37810,Ll=37811,Il=37812,Ul=37813,Bl=37814,Nl=37815,Fl=37816,Hl=37817,Ol=37818,zl=37819,kl=37820,Vl=37821,wa=36492,Gl=36494,Xl=36495,nd=36283,Wl=36284,ql=36285,$l=36286;var Ea=2300,Jl=2301,Pc=2302,Nu=2400,Fu=2401,Hu=2402;var S1=3200,T1=3201;var rc=0,A1=1,ss="",Cn="srgb",gs="srgb-linear",zf="display-p3",oc="display-p3-linear",Pa="linear",Re="srgb",Ra="rec709",La="p3";var ir=7680;var Ou=519,D1=512,w1=513,C1=514,id=515,E1=516,P1=517,R1=518,L1=519,zu=35044,Ln=35048;var ku="300 es",Hi=2e3,Ia=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,lo=Math.PI/180,xo=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function kf(i,t){return(i%t+t)%t}function I1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function U1(i,t,e){return i!==t?(e-i)/(t-i):0}function fo(i,t,e){return(1-e)*i+e*t}function B1(i,t,e,n){return fo(i,t,1-Math.exp(-e*n))}function N1(i,t=1){return t-Math.abs(kf(i,t*2)-t)}function F1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function H1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function O1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function z1(i,t){return i+Math.random()*(t-i)}function k1(i){return i*(.5-Math.random())}function V1(i){i!==void 0&&(Vu=i);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function G1(i){return i*lo}function X1(i){return i*xo}function W1(i){return(i&i-1)===0&&i!==0}function q1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function J1(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),f=a((t+n)/2),u=r((t-n)/2),h=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*f,c*u,c*h,o*l);break;case"YZY":i.set(c*h,o*f,c*u,o*l);break;case"ZXZ":i.set(c*u,c*h,o*f,o*l);break;case"XZX":i.set(o*f,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*f,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*f,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe={DEG2RAD:lo,RAD2DEG:xo,generateUUID:vs,clamp:sn,euclideanModulo:kf,mapLinear:I1,inverseLerp:U1,lerp:fo,damp:B1,pingpong:N1,smoothstep:F1,smootherstep:H1,randInt:O1,randFloat:z1,randFloatSpread:k1,seededRandom:V1,degToRad:G1,radToDeg:X1,isPowerOfTwo:W1,ceilPowerOfTwo:q1,floorPowerOfTwo:$1,setQuaternionFromProperEuler:J1,normalize:yn,denormalize:vr},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],m=n[8],g=s[0],p=s[3],x=s[6],y=s[1],v=s[4],_=s[7],w=s[2],T=s[5],D=s[8];return r[0]=a*g+o*y+c*w,r[3]=a*p+o*v+c*T,r[6]=a*x+o*_+c*D,r[1]=l*g+f*y+u*w,r[4]=l*p+f*v+u*T,r[7]=l*x+f*_+u*D,r[2]=h*g+d*y+m*w,r[5]=h*p+d*v+m*T,r[8]=h*x+d*_+m*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,m=e*u+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-f*n)*g,t[2]=(o*n-s*a)*g,t[3]=h*g,t[4]=(f*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new se;function sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z1(){let i=go("canvas");return i.style.display="block",i}var Gu={};function Ca(i){i in Gu||(Gu[i]=!0,console.warn(i))}function j1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Q1(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Y1(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xu=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wu=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),eo={[gs]:{transfer:Pa,primaries:Ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Cn]:{transfer:Re,primaries:Ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[oc]:{transfer:Pa,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Wu),fromReference:i=>i.applyMatrix3(Xu)},[zf]:{transfer:Re,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Wu),fromReference:i=>i.applyMatrix3(Xu).convertLinearToSRGB()}},K1=new Set([gs,oc]),be={enabled:!0,_workingColorSpace:gs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!K1.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=eo[t].toReference,s=eo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return eo[i].primaries},getTransfer:function(i){return i===ss?Pa:eo[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(eo[t].luminanceCoefficients)}};function Sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sr===void 0&&(sr=go("canvas")),sr.width=t.width,sr.height=t.height;let n=sr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=sr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Sr(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sr(e[n]/255)*255):e[n]=Sr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ep=0,Mn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fs,s=Fs,r=ze,a=bn,o=Zn,c=On,l=i.DEFAULT_ANISOTROPY,f=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=vs(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=$h;Mn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],m=c[9],g=c[2],p=c[6],x=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,w=(x+1)/2,T=(f+h)/4,D=(u+g)/4,P=(m+p)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=D/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=D/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-g)/y,this.z=(h-f)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ba=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==h||l!==d||f!==m){let p=1-o,x=c*h+l*d+f*m+u*g,y=x>=0?1:-1,v=1-x*x;if(v>Number.EPSILON){let w=Math.sqrt(v),T=Math.atan2(w,x*y);p=Math.sin(p*T)/w,o=Math.sin(o*T)/w}let _=o*y;if(c=c*p+h*_,l=l*p+d*_,f=f*p+m*_,u=u*p+g*_,p===1-o){let w=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=w,l*=w,f*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*u+c*d-l*h,t[e+1]=c*m+f*h+l*u-o*d,t[e+2]=l*m+f*d+o*h-c*u,t[e+3]=f*m-o*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),u=o(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"YZX":this._x=h*f*u+l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u-h*d*m;break;case"XZY":this._x=h*f*u-l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*f,this.y=n+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new Q,qu=new Ye,Sn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),jo.subVectors(this.max,no),rr.subVectors(t.a,no),or.subVectors(t.b,no),ar.subVectors(t.c,no),Yi.subVectors(or,rr),Ki.subVectors(ar,or),ws.subVectors(rr,ar);let e=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-ws.z,ws.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,ws.z,0,-ws.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-ws.y,ws.x,0];return!Bc(e,rr,or,ar,jo)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,rr,or,ar,jo))?!1:(Qo.crossVectors(Yi,Ki),e=[Qo.x,Qo.y,Qo.z],Bc(e,rr,or,ar,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ri=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ci=new Q,Zo=new Sn,rr=new Q,or=new Q,ar=new Q,Yi=new Q,Ki=new Q,ws=new Q,no=new Q,jo=new Q,Qo=new Q,Cs=new Q;function Bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),f=n.dot(Cs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var np=new Sn,io=new Q,Nc=new Q,jn=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Nc)),this.expandByPoint(io.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new Q,Fc=new Q,Yo=new Q,ts=new Q,Hc=new Q,Ko=new Q,Oc=new Q,vo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=ts.dot(this.direction),c=-ts.dot(Yo),l=ts.lengthSq(),f=Math.abs(1-a*a),u,h,d,m;if(f>0)if(u=a*c-o,h=a*o-c,m=r*f,u>=0)if(h>=-m)if(h<=m){let g=1/f;u*=g,h*=g,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(Yo,h),d}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){Hc.subVectors(e,t),Ko.subVectors(n,t),Oc.crossVectors(Hc,Ko);let a=this.direction.dot(Oc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);let c=o*this.direction.dot(Ko.crossVectors(ts,Ko));if(c<0)return null;let l=o*this.direction.dot(Hc.cross(ts));if(l<0||c+l>a)return null;let f=-o*ts.dot(Oc);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,a,o,c,l,f,u,h,d,m,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,u,h,d,m,g,p)}set(t,e,n,s,r,a,o,c,l,f,u,h,d,m,g,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=f,x[10]=u,x[14]=h,x[3]=d,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,m=o*f,g=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=h-g*l,e[9]=-o*c,e[2]=g-h*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,d=c*u,m=l*f,g=l*u;e[0]=h+g*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=g+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,d=c*u,m=l*f,g=l*u;e[0]=h-g*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=g-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,d=a*u,m=o*f,g=o*u;e[0]=c*f,e[4]=m*l-d,e[8]=h*l+g,e[1]=c*u,e[5]=g*l+h,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,d=a*l,m=o*c,g=o*l;e[0]=c*f,e[4]=g-h*u,e[8]=m*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*u+m,e[10]=h-g*u}else if(t.order==="XZY"){let h=a*c,d=a*l,m=o*c,g=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+g,e[5]=a*f,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*f,e[10]=g*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),es.crossVectors(n,Fn),es.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),es.crossVectors(n,Fn)),es.normalize(),ta.crossVectors(Fn,es),s[0]=es.x,s[4]=ta.x,s[8]=Fn.x,s[1]=es.y,s[5]=ta.y,s[9]=Fn.y,s[2]=es.z,s[6]=ta.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],m=n[2],g=n[6],p=n[10],x=n[14],y=n[3],v=n[7],_=n[11],w=n[15],T=s[0],D=s[4],P=s[8],C=s[12],b=s[1],A=s[5],F=s[9],k=s[13],G=s[2],$=s[6],X=s[10],Z=s[14],W=s[3],J=s[7],M=s[11],E=s[15];return r[0]=a*T+o*b+c*G+l*W,r[4]=a*D+o*A+c*$+l*J,r[8]=a*P+o*F+c*X+l*M,r[12]=a*C+o*k+c*Z+l*E,r[1]=f*T+u*b+h*G+d*W,r[5]=f*D+u*A+h*$+d*J,r[9]=f*P+u*F+h*X+d*M,r[13]=f*C+u*k+h*Z+d*E,r[2]=m*T+g*b+p*G+x*W,r[6]=m*D+g*A+p*$+x*J,r[10]=m*P+g*F+p*X+x*M,r[14]=m*C+g*k+p*Z+x*E,r[3]=y*T+v*b+_*G+w*W,r[7]=y*D+v*A+_*$+w*J,r[11]=y*P+v*F+_*X+w*M,r[15]=y*C+v*k+_*Z+w*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],m=t[3],g=t[7],p=t[11],x=t[15];return m*(+r*c*u-s*l*u-r*o*h+n*l*h+s*o*d-n*c*d)+g*(+e*c*d-e*l*h+r*a*h-s*a*d+s*l*f-r*c*f)+p*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*f-n*l*f)+x*(-s*o*f-e*c*u+e*o*h+s*a*u-n*a*h+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],m=t[12],g=t[13],p=t[14],x=t[15],y=u*p*l-g*h*l+g*c*d-o*p*d-u*c*x+o*h*x,v=m*h*l-f*p*l-m*c*d+a*p*d+f*c*x-a*h*x,_=f*g*l-m*u*l+m*o*d-a*g*d-f*o*x+a*u*x,w=m*u*c-f*g*c-m*o*h+a*g*h+f*o*p-a*u*p,T=e*y+n*v+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return t[0]=y*D,t[1]=(g*h*r-u*p*r-g*s*d+n*p*d+u*s*x-n*h*x)*D,t[2]=(o*p*r-g*c*r+g*s*l-n*p*l-o*s*x+n*c*x)*D,t[3]=(u*c*r-o*h*r-u*s*l+n*h*l+o*s*d-n*c*d)*D,t[4]=v*D,t[5]=(f*p*r-m*h*r+m*s*d-e*p*d-f*s*x+e*h*x)*D,t[6]=(m*c*r-a*p*r-m*s*l+e*p*l+a*s*x-e*c*x)*D,t[7]=(a*h*r-f*c*r+f*s*l-e*h*l-a*s*d+e*c*d)*D,t[8]=_*D,t[9]=(m*u*r-f*g*r-m*n*d+e*g*d+f*n*x-e*u*x)*D,t[10]=(a*g*r-m*o*r+m*n*l-e*g*l-a*n*x+e*o*x)*D,t[11]=(f*o*r-a*u*r-f*n*l+e*u*l+a*n*d-e*o*d)*D,t[12]=w*D,t[13]=(f*g*s-m*u*s+m*n*h-e*g*h-f*n*p+e*u*p)*D,t[14]=(m*o*s-a*g*s-m*n*c+e*g*c+a*n*p-e*o*p)*D,t[15]=(a*u*s-f*o*s+f*n*c-e*u*c-a*n*h+e*o*h)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,m=r*u,g=a*f,p=a*u,x=o*u,y=c*l,v=c*f,_=c*u,w=n.x,T=n.y,D=n.z;return s[0]=(1-(g+x))*w,s[1]=(d+_)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(h+x))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+v)*D,s[9]=(p-y)*D,s[10]=(1-(h+g))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),o=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let l=1/r,f=1/a,u=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Hi){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s),d,m;if(o===Hi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ia)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hi){let c=this.elements,l=1/(e-t),f=1/(n-s),u=1/(a-r),h=(e+t)*l,d=(n+s)*f,m,g;if(o===Hi)m=(a+r)*u,g=-2*u;else if(o===Ia)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new Q,li=new ce,ip=new Q(0,0,0),sp=new Q(1,1,1),es=new Q,ta=new Q,Fn=new Q,$u=new ce,Ju=new Ye,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(sn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,Zu=new Q,lr=new Ye,Ii=new ce,ea=new Q,so=new Q,op=new Q,ap=new Ye,ju=new Q(1,0,0),Qu=new Q(0,1,0),Yu=new Q(0,0,1),Ku={type:"added"},cp={type:"removed"},fr={type:"childadded",child:null},zc={type:"childremoved",child:null},rn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new Pn,n=new Ye,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new se}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(Yu,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(Yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(so,ea,this.up):Ii.lookAt(ea,so,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ii),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new Q(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new Q,Ui=new Q,kc=new Q,Bi=new Q,ur=new Q,hr=new Q,th=new Q,Vc=new Q,Gc=new Q,Xc=new Q,Wc=new Le,qc=new Le,$c=new Le,Bs=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Ui.subVectors(n,e),kc.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Ui),c=fi.dot(kc),l=Ui.dot(Ui),f=Ui.dot(kc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*c-o*f)*h,m=(a*f-o*c)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wc.setScalar(0),qc.setScalar(0),$c.setScalar(0),Wc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Ui.subVectors(t,e),fi.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),fi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ur.subVectors(s,n),hr.subVectors(r,n),Vc.subVectors(t,n);let c=ur.dot(Vc),l=hr.dot(Vc);if(c<=0&&l<=0)return e.copy(n);Gc.subVectors(t,s);let f=ur.dot(Gc),u=hr.dot(Gc);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(ur,a);Xc.subVectors(t,r);let d=ur.dot(Xc),m=hr.dot(Xc);if(m>=0&&d<=m)return e.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(hr,o);let p=f*m-d*u;if(p<=0&&u-f>=0&&d-m>=0)return th.subVectors(r,s),o=(u-f)/(u-f+(d-m)),e.copy(s).addScaledVector(th,o);let x=1/(p+g+h);return a=g*x,o=h*x,e.copy(n).addScaledVector(ur,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},na={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=kf(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jc(a,r,t+1/3),this.g=Jc(a,r,t),this.b=Jc(a,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=rd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}copyLinearToSRGB(t){return this.r=Lc(t.r),this.g=Lc(t.g),this.b=Lc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return be.fromWorkingColorSpace(gn.copy(this),t),Math.round(sn(gn.r*255,0,255))*65536+Math.round(sn(gn.g*255,0,255))*256+Math.round(sn(gn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Cn){be.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(na);let n=fo(ns.h,na.h,e),s=fo(ns.s,na.s,e),r=fo(ns.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Rt;Rt.NAMES=rd;var lp=0,Mi=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=br,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=ul,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pr=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var en=new Q,ia=new Tt,ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zu&&(t.usage=this.usage),t}};var Rr=class extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fa=class extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},fp=0,Jn=new ce,Zc=new rn,dr=new Q,Hn=new Sn,ro=new Sn,ln=new Q,te=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sd(t)?Fa:Rr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ft(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(Hn.min,ro.min),Hn.expandByPoint(ln),ln.addVectors(Hn.max,ro.max),Hn.expandByPoint(ln)):(Hn.expandByPoint(ro.min),Hn.expandByPoint(ro.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)ln.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(t,l),ln.add(dr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new Q,c[P]=new Q;let l=new Q,f=new Q,u=new Q,h=new Tt,d=new Tt,m=new Tt,g=new Q,p=new Q;function x(P,C,b){l.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),h.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),f.sub(l),u.sub(l),d.sub(h),m.sub(h);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(A),o[P].add(g),o[C].add(g),o[b].add(g),c[P].add(p),c[C].add(p),c[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,C=y.length;P<C;++P){let b=y[P],A=b.start,F=b.count;for(let k=A,G=A+F;k<G;k+=3)x(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new Q,_=new Q,w=new Q,T=new Q;function D(P){w.fromBufferAttribute(s,P),T.copy(w);let C=o[P];v.copy(C),v.sub(w.multiplyScalar(w.dot(C))).normalize(),_.crossVectors(T,C);let A=_.dot(c[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,A)}for(let P=0,C=y.length;P<C;++P){let b=y[P],A=b.start,F=b.count;for(let k=A,G=A+F;k<G;k+=3)D(t.getX(k+0)),D(t.getX(k+1)),D(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,c=new Q,l=new Q,f=new Q,u=new Q;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),o.add(f),c.add(f),l.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),d=0,m=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*f;for(let x=0;x<f;x++)h[m++]=l[d++]}return new ue(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=t(h,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new ce,Es=new vo,sa=new jn,nh=new Q,ra=new Q,oa=new Q,aa=new Q,jc=new Q,ca=new Q,ih=new Q,la=new Q,Xt=class extends rn{constructor(t=new te,e=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],u=r[c];f!==0&&(jc.fromBufferAttribute(u,t),a?ca.addScaledVector(jc,f):ca.addScaledVector(jc.sub(e),f))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(sa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(sa,nh)===null||Es.origin.distanceToSquared(nh)>(t.far-t.near)**2))&&(eh.copy(r).invert(),Es.copy(t.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let p=h[m],x=a[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=v;_<w;_+=3){let T=o.getX(_),D=o.getX(_+1),P=o.getX(_+2);s=fa(this,x,t,n,l,f,u,T,D,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=o.getX(p),v=o.getX(p+1),_=o.getX(p+2);s=fa(this,a,t,n,l,f,u,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let p=h[m],x=a[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=v;_<w;_+=3){let T=_,D=_+1,P=_+2;s=fa(this,x,t,n,l,f,u,T,D,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=p,v=p+1,_=p+2;s=fa(this,a,t,n,l,f,u,y,v,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function up(i,t,e,n,s,r,a,o){let c;if(t.side===fn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===cs,o),c===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:i}}function fa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ra),i.getVertexPosition(c,oa),i.getVertexPosition(l,aa);let f=up(i,t,e,n,ra,oa,aa,ih);if(f){let u=new Q;Bs.getBarycoord(ih,ra,oa,aa,u),s&&(f.uv=Bs.getInterpolatedAttribute(s,o,c,l,u,new Tt)),r&&(f.uv1=Bs.getInterpolatedAttribute(r,o,c,l,u,new Tt)),a&&(f.normal=Bs.getInterpolatedAttribute(a,o,c,l,u,new Q),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new Q,materialIndex:0};Bs.getNormal(ra,oa,aa,h.normal),f.face=h,f.barycoord=u}return f}var Ke=class i extends te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(u,2));function m(g,p,x,y,v,_,w,T,D,P,C){let b=_/D,A=w/P,F=_/2,k=w/2,G=T/2,$=D+1,X=P+1,Z=0,W=0,J=new Q;for(let M=0;M<X;M++){let E=M*A-k;for(let B=0;B<$;B++){let N=B*b-F;J[g]=N*y,J[p]=E*v,J[x]=G,l.push(J.x,J.y,J.z),J[g]=0,J[p]=0,J[x]=T>0?1:-1,f.push(J.x,J.y,J.z),u.push(B/D),u.push(1-M/P),Z+=1}}for(let M=0;M<P;M++)for(let E=0;E<D;E++){let B=h+E+$*M,N=h+E+$*(M+1),R=h+(E+1)+$*(M+1),z=h+(E+1)+$*M;c.push(B,N,z),c.push(N,R,z),W+=6}o.addGroup(d,W,C),d+=W,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function hp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var dp={clone:Lr,merge:_n},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new Q,sh=new Tt,rh=new Tt,Qe=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,sh,rh),e.subVectors(rh,sh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,Yl=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new Qe(pr,mr,t,e);r.layers=this.layers,this.add(r);let a=new Qe(pr,mr,t,e);a.layers=this.layers,this.add(a);let o=new Qe(pr,mr,t,e);o.layers=this.layers,this.add(o);let c=new Qe(pr,mr,t,e);c.layers=this.layers,this.add(c);let l=new Qe(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Oa=class extends Mn{constructor(t,e,n,s,r,a,o,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Dr,super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:rs});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=ze),new Yl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=new Q,xp=new Q,gp=new se,ui=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qc.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new jn,ua=new Q,yo=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],f=s[5],u=s[6],h=s[7],d=s[8],m=s[9],g=s[10],p=s[11],x=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,h-l,p-d,_-x).normalize(),n[1].setComponents(c+r,h+l,p+d,_+x).normalize(),n[2].setComponents(c+a,h+f,p+m,_+y).normalize(),n[3].setComponents(c-a,h-f,p-m,_-y).normalize(),n[4].setComponents(c-o,h-u,p-g,_-v).normalize(),e===Hi)n[5].setComponents(c+o,h+u,p+g,_+v).normalize();else if(e===Ia)n[5].setComponents(o,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ad(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<u.length;d++){let m=u[h],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++h,u[h]=g)}u.length=h+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ve=class i extends te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,u=t/o,h=e/c,d=[],m=[],g=[],p=[];for(let x=0;x<f;x++){let y=x*h-a;for(let v=0;v<l;v++){let _=v*u-r;m.push(_,-y,0),g.push(0,0,1),p.push(v/o),p.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<o;y++){let v=y+l*x,_=y+l*(x+1),w=y+1+l*(x+1),T=y+1+l*x;d.push(v,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`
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
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,om=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cm=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i3=`float getShadowMask() {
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
}`,s3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r3=`#ifdef USE_SKINNING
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
#endif`,o3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a3=`#ifdef USE_SKINNING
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
#endif`,c3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h3=`#ifdef USE_TRANSMISSION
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
#endif`,d3=`#ifdef USE_TRANSMISSION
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y3=`uniform sampler2D t2D;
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
}`,_3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T3=`#include <common>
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
}`,A3=`#if DEPTH_PACKING == 3200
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
}`,D3=`#define DISTANCE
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
}`,w3=`#define DISTANCE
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P3=`uniform float scale;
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
}`,R3=`uniform vec3 diffuse;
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
}`,L3=`#include <common>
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
}`,I3=`uniform vec3 diffuse;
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
}`,U3=`#define LAMBERT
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
}`,B3=`#define LAMBERT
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
}`,N3=`#define MATCAP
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
}`,F3=`#define MATCAP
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
}`,H3=`#define NORMAL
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
}`,O3=`#define NORMAL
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
}`,z3=`#define PHONG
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
}`,k3=`#define PHONG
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
}`,V3=`#define STANDARD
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
}`,G3=`#define STANDARD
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
}`,X3=`#define TOON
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
}`,W3=`#define TOON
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
}`,q3=`uniform float size;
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
}`,$3=`uniform vec3 diffuse;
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
}`,J3=`#include <common>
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
}`,Z3=`uniform vec3 color;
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
}`,j3=`uniform float rotation;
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
}`,Q3=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:yp,alphahash_pars_fragment:_p,alphamap_fragment:bp,alphamap_pars_fragment:Mp,alphatest_fragment:Sp,alphatest_pars_fragment:Tp,aomap_fragment:Ap,aomap_pars_fragment:Dp,batching_pars_vertex:wp,batching_vertex:Cp,begin_vertex:Ep,beginnormal_vertex:Pp,bsdfs:Rp,iridescence_fragment:Lp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Hp,color_pars_fragment:Op,color_pars_vertex:zp,color_vertex:kp,common:Vp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Wp,displacementmap_vertex:qp,emissivemap_fragment:$p,emissivemap_pars_fragment:Jp,colorspace_fragment:Zp,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Kp,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:om,lightmap_pars_fragment:am,lights_lambert_fragment:cm,lights_lambert_pars_fragment:lm,lights_pars_begin:fm,lights_toon_fragment:hm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:xm,lights_physical_pars_fragment:gm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:_m,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Dm,map_particle_fragment:wm,map_particle_pars_fragment:Cm,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Rm,morphcolor_vertex:Lm,morphnormal_vertex:Im,morphtarget_pars_vertex:Um,morphtarget_vertex:Bm,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Hm,normal_pars_vertex:Om,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:Wm,opaque_fragment:qm,packing:$m,premultiplied_alpha_fragment:Jm,project_vertex:Zm,dithering_fragment:jm,dithering_pars_fragment:Qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:t3,shadowmap_pars_vertex:e3,shadowmap_vertex:n3,shadowmask_pars_fragment:i3,skinbase_vertex:s3,skinning_pars_vertex:r3,skinning_vertex:o3,skinnormal_vertex:a3,specularmap_fragment:c3,specularmap_pars_fragment:l3,tonemapping_fragment:f3,tonemapping_pars_fragment:u3,transmission_fragment:h3,transmission_pars_fragment:d3,uv_pars_fragment:p3,uv_pars_vertex:m3,uv_vertex:x3,worldpos_vertex:g3,background_vert:v3,background_frag:y3,backgroundCube_vert:_3,backgroundCube_frag:b3,cube_vert:M3,cube_frag:S3,depth_vert:T3,depth_frag:A3,distanceRGBA_vert:D3,distanceRGBA_frag:w3,equirect_vert:C3,equirect_frag:E3,linedashed_vert:P3,linedashed_frag:R3,meshbasic_vert:L3,meshbasic_frag:I3,meshlambert_vert:U3,meshlambert_frag:B3,meshmatcap_vert:N3,meshmatcap_frag:F3,meshnormal_vert:H3,meshnormal_frag:O3,meshphong_vert:z3,meshphong_frag:k3,meshphysical_vert:V3,meshphysical_frag:G3,meshtoon_vert:X3,meshtoon_frag:W3,points_vert:q3,points_frag:$3,shadow_vert:J3,shadow_frag:Z3,sprite_vert:j3,sprite_frag:Q3},zt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},_i={basic:{uniforms:_n([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:_n([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:_n([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:_n([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:_n([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:_n([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:_n([zt.points,zt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:_n([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:_n([zt.common,zt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:_n([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:_n([zt.sprite,zt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:_n([zt.common,zt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:_n([zt.lights,zt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ha={r:0,b:0,g:0},Rs=new Pn,Y3=new ce;function K3(i,t,e,n,s,r,a){let o=new Rt(0),c=r===!0?0:1,l,f,u=null,h=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function g(y){let v=!1,_=m(y);_===null?x(o,c):_&&_.isColor&&(x(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===sc)?(f===void 0&&(f=new Xt(new Ke(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Lr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Rs.copy(v.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Y3.makeRotationFromEuler(Rs)),f.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,(u!==_||h!==_.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xt(new Ve(2,2),new we({name:"BackgroundMaterial",uniforms:Lr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=be.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,v){y.getRGB(ha,od(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,x(o,c)},render:g,addToRenderList:p}}function t2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(b,A,F,k,G){let $=!1,X=u(k,F,A);r!==X&&(r=X,l(r.object)),$=d(b,k,F,G),$&&m(b,k,F,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(b,A,F,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,A,F){let k=F.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let $=G[A.id];$===void 0&&($={},G[A.id]=$);let X=$[k];return X===void 0&&(X=h(c()),$[k]=X),X}function h(b){let A=[],F=[],k=[];for(let G=0;G<e;G++)A[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,A,F,k){let G=r.attributes,$=A.attributes,X=0,Z=F.getAttributes();for(let W in Z)if(Z[W].location>=0){let M=G[W],E=$[W];if(E===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(E=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(E=b.instanceColor)),M===void 0||M.attribute!==E||E&&M.data!==E.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function m(b,A,F,k){let G={},$=A.attributes,X=0,Z=F.getAttributes();for(let W in Z)if(Z[W].location>=0){let M=$[W];M===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(M=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(M=b.instanceColor));let E={};E.attribute=M,M&&M.data&&(E.data=M.data),G[W]=E,X++}r.attributes=G,r.attributesNum=X,r.index=k}function g(){let b=r.newAttributes;for(let A=0,F=b.length;A<F;A++)b[A]=0}function p(b){x(b,0)}function x(b,A){let F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),G[b]!==A&&(i.vertexAttribDivisor(b,A),G[b]=A)}function y(){let b=r.newAttributes,A=r.enabledAttributes;for(let F=0,k=A.length;F<k;F++)A[F]!==b[F]&&(i.disableVertexAttribArray(F),A[F]=0)}function v(b,A,F,k,G,$,X){X===!0?i.vertexAttribIPointer(b,A,F,G,$):i.vertexAttribPointer(b,A,F,k,G,$)}function _(b,A,F,k){g();let G=k.attributes,$=F.getAttributes(),X=A.defaultAttributeValues;for(let Z in $){let W=$[Z];if(W.location>=0){let J=G[Z];if(J===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let M=J.normalized,E=J.itemSize,B=t.get(J);if(B===void 0)continue;let N=B.buffer,R=B.type,z=B.bytesPerElement,U=R===i.INT||R===i.UNSIGNED_INT||J.gpuType===Uf;if(J.isInterleavedBufferAttribute){let I=J.data,Y=I.stride,K=J.offset;if(I.isInstancedInterleavedBuffer){for(let st=0;st<W.locationSize;st++)x(W.location+st,I.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let st=0;st<W.locationSize;st++)p(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,N);for(let st=0;st<W.locationSize;st++)v(W.location+st,E/W.locationSize,R,M,Y*z,(K+E/W.locationSize*st)*z,U)}else{if(J.isInstancedBufferAttribute){for(let I=0;I<W.locationSize;I++)x(W.location+I,J.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let I=0;I<W.locationSize;I++)p(W.location+I);i.bindBuffer(i.ARRAY_BUFFER,N);for(let I=0;I<W.locationSize;I++)v(W.location+I,E/W.locationSize,R,M,E*z,E/W.locationSize*I*z,U)}}else if(X!==void 0){let M=X[Z];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(W.location,M);break;case 3:i.vertexAttrib3fv(W.location,M);break;case 4:i.vertexAttrib4fv(W.location,M);break;default:i.vertexAttrib1fv(W.location,M)}}}}y()}function w(){P();for(let b in n){let A=n[b];for(let F in A){let k=A[F];for(let G in k)f(k[G].object),delete k[G];delete A[F]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let F in A){let k=A[F];for(let G in k)f(k[G].object),delete k[G];delete A[F]}delete n[b.id]}function D(b){for(let A in n){let F=n[A];if(F[b.id]===void 0)continue;let k=F[b.id];for(let G in k)f(k[G].object),delete k[G];delete F[b.id]}}function P(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function e2(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function a(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),e.update(f,n,u))}function o(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let m=0;m<u;m++)d+=f[m];e.update(d,n,1)}function c(l,f,u,h){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],f[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=f[g];for(let g=0;g<h.length;g++)e.update(m,n,h[g])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function n2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Zn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let P=D===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==On&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==hi&&!P)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){let D=t.get("EXT_clip_control");D.clipControlEXT(D.LOWER_LEFT_EXT,D.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function i2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?f(null):l();else{let y=r?0:n,v=y*4,_=x.clippingState||null;c.value=_,_=f(m,h,v,d);for(let w=0;w!==v;++w)_[w]=e[w];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let x=d+g*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let v=0,_=d;v!==g;++v,_+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function s2(i){let t=new WeakMap;function e(a,o){return o===yl?a.mapping=Dr:o===_l&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yl||o===_l)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Kl(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fs=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yr=4,oh=[.125,.215,.35,.446,.526,.582],Ns=20,Yc=new fs,ah=new Rt,Kc=null,tl=0,el=0,nl=!1,Is=(1+Math.sqrt(5))/2,xr=1/Is,ch=[new Q(-Is,xr,0),new Q(Is,xr,0),new Q(-xr,0,Is),new Q(xr,0,Is),new Q(0,Is,-xr),new Q(0,Is,xr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],za=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Kc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:Di,format:Zn,colorSpace:gs,depthBuffer:!1},s=lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(r)),this._blurMaterial=o2(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,n,s){let o=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(ah),f.toneMapping=os,f.autoClear=!1;let d=new Pr({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Xt(new Ke,d),g=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy(ah),g=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(o.up.set(0,c[x],0),o.lookAt(l[x],0,0)):y===1?(o.up.set(0,0,c[x]),o.lookAt(0,l[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,l[x]));let v=this._cubeSize;da(s,y*v,x>2?v:0,v,v),f.setRenderTarget(s),g&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Dr||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Yc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ch[(s-r-1)%ch.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Xt(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),g=r/m,p=isFinite(r)?1+Math.floor(f*g):Ns;p>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ns}`);let x=[],y=0;for(let D=0;D<Ns;++D){let P=D/g,C=Math.exp(-P*P/2);x.push(C),D===0?y+=C:D<p&&(y+=2*C)}for(let D=0;D<x.length;D++)x[D]=x[D]/y;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=x,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-n;let _=this._sizeLods[s],w=3*_*(s>v-yr?s-v+yr:0),T=4*(this._cubeSize-_);da(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Yc)}};function r2(i){let t=[],e=[],n=[],s=i,r=i-yr+1+oh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-yr?c=oh[a-i+yr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,g=3,p=2,x=1,y=new Float32Array(g*m*d),v=new Float32Array(p*m*d),_=new Float32Array(x*m*d);for(let T=0;T<d;T++){let D=T%3*2/3-1,P=T>2?0:-1,C=[D,P,0,D+2/3,P,0,D+2/3,P+1,0,D,P,0,D+2/3,P+1,0,D,P+1,0];y.set(C,g*m*T),v.set(h,p*m*T);let b=[T,T,T,T,T,T];_.set(b,x*m*T)}let w=new te;w.setAttribute("position",new ue(y,g)),w.setAttribute("uv",new ue(v,p)),w.setAttribute("faceIndex",new ue(_,x)),t.push(w),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lh(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=sc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function o2(i,t,e){let n=new Float32Array(Ns),s=new Q(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function fh(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vf(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function uh(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Vf(){return`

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
	`}function a2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yl||c===_l,f=c===Dr||c===wr;if(l||f){let u=t.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new za(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new za(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function c2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l2(i,t,e,n){let s={},r=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let g=h.morphAttributes[m];for(let p=0,x=g.length;p<x;p++)t.remove(g[p])}h.removeEventListener("dispose",a),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let m in h)t.update(h[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let p=0,x=g.length;p<x;p++)t.update(g[p],i.ARRAY_BUFFER)}}function l(u){let h=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],T=y[v+1],D=y[v+2];h.push(w,T,T,D,D,w)}}else if(m!==void 0){let y=m.array;g=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,T=v+1,D=v+2;h.push(w,T,T,D,D,w)}}else return;let p=new(sd(h)?Fa:Rr)(h,1);p.version=g;let x=r.get(u);x&&t.remove(x),r.set(u,p)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function f2(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),e.update(d,n,m))}function f(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x];e.update(p,n,1)}function u(h,d,m,g){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)l(h[x]/a,d[x],g[x]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,g,0,m);let x=0;for(let y=0;y<m;y++)x+=d[y];for(let y=0;y<g.length;y++)e.update(x,n,g[y])}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function u2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h2(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let C=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let _=o.attributes.position.count*v,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*u),D=new Ba(T,_,w,u);D.type=hi,D.needsUpdate=!0;let P=v*4;for(let b=0;b<u;b++){let A=p[b],F=x[b],k=y[b],G=_*w*4*b;for(let $=0;$<A.count;$++){let X=$*P;d===!0&&(s.fromBufferAttribute(A,$),T[G+X+0]=s.x,T[G+X+1]=s.y,T[G+X+2]=s.z,T[G+X+3]=0),m===!0&&(s.fromBufferAttribute(F,$),T[G+X+4]=s.x,T[G+X+5]=s.y,T[G+X+6]=s.z,T[G+X+7]=0),g===!0&&(s.fromBufferAttribute(k,$),T[G+X+8]=s.x,T[G+X+9]=s.y,T[G+X+10]=s.z,T[G+X+11]=k.itemSize===4?s.w:1)}}h={count:u,texture:D,size:new Tt(_,w)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function d2(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var us=class extends Mn{constructor(t,e,n,s,r,a,o,c,l,f=Mr){if(f!==Mr&&f!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Mr&&(n=Oi),n===void 0&&f===Er&&(n=Cr),super(null,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:En,this.minFilter=c!==void 0?c:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cd=new Mn,hh=new us(1,1),ld=new Ba,fd=new Ql,ud=new Oa,dh=[],ph=[],mh=new Float32Array(16),xh=new Float32Array(9),gh=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function g2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function v2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),an(e,n)}}function y2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),an(e,n)}}function _2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),an(e,n)}}function b2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function T2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function A2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function w2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function E2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=id,r=hh):r=cd,e.setTexture2D(t||r,s)}function P2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fd,s)}function R2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ud,s)}function L2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function I2(i){switch(i){case 5126:return p2;case 35664:return m2;case 35665:return x2;case 35666:return g2;case 35674:return v2;case 35675:return y2;case 35676:return _2;case 5124:case 35670:return b2;case 35667:case 35671:return M2;case 35668:case 35672:return S2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return D2;case 36295:return w2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return L2}}function U2(i,t){i.uniform1fv(this.addr,t)}function B2(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function N2(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function F2(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function H2(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O2(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z2(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k2(i,t){i.uniform1iv(this.addr,t)}function V2(i,t){i.uniform2iv(this.addr,t)}function G2(i,t){i.uniform3iv(this.addr,t)}function X2(i,t){i.uniform4iv(this.addr,t)}function W2(i,t){i.uniform1uiv(this.addr,t)}function q2(i,t){i.uniform2uiv(this.addr,t)}function $2(i,t){i.uniform3uiv(this.addr,t)}function J2(i,t){i.uniform4uiv(this.addr,t)}function Z2(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||cd,r[a])}function j2(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fd,r[a])}function Q2(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ud,r[a])}function Y2(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ld,r[a])}function K2(i){switch(i){case 5126:return U2;case 35664:return B2;case 35665:return N2;case 35666:return F2;case 35674:return H2;case 35675:return O2;case 35676:return z2;case 5124:case 35670:return k2;case 35667:case 35671:return V2;case 35668:case 35672:return G2;case 35669:case 35673:return X2;case 5125:return W2;case 36294:return q2;case 36295:return $2;case 36296:return J2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return Y2}}var tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I2(e.type)}},ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K2(e.type)}},nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function vh(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),a=il.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vh(e,l===void 0?new tf(o,i,t):new ef(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nf(o),vh(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ex=37297,nx=0;function ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function sx(i){let t=be.getPrimaries(be.workingColorSpace),e=be.getPrimaries(i),n;switch(t===e?n="":t===La&&e===Ra?n="LinearDisplayP3ToLinearSRGB":t===Ra&&e===La&&(n="LinearSRGBToLinearDisplayP3"),i){case gs:case oc:return[n,"LinearTransferOETF"];case Cn:case zf:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _h(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ix(i.getShaderSource(t),a)}else return s}function rx(i,t){let e=sx(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ox(i,t){let e;switch(t){case p1:e="Linear";break;case m1:e="Reinhard";break;case x1:e="Cineon";break;case g1:e="ACESFilmic";break;case y1:e="AgX";break;case _1:e="Neutral";break;case v1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new Q;function ax(){be.getLuminanceCoefficients(pa);let i=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function co(i){return i!==""}function bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(i){return i.replace(ux,dx)}var hx=new Map;function dx(i,t){let e=le[t];if(e===void 0){let n=hx.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sf(e)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(i){return i.replace(px,mx)}function mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function gx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case wr:t="ENVMAP_TYPE_CUBE";break;case sc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case h1:t="ENVMAP_BLENDING_MIX";break;case d1:t="ENVMAP_BLENDING_ADD";break}return t}function _x(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=xx(e),l=gx(e),f=vx(e),u=yx(e),h=_x(e),d=cx(e),m=lx(r),g=s.createProgram(),p,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(co).join(`
`),x.length>0&&(x+=`
`)):(p=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),x=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?le.tonemapping_pars_fragment:"",e.toneMapping!==os?ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=sf(a),a=bh(a,e),a=Mh(a,e),o=sf(o),o=bh(o,e),o=Mh(o,e),a=Sh(a),o=Sh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,x=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=y+p+a,_=y+x+o,w=yh(s,s.VERTEX_SHADER,v),T=yh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function D(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(w).trim(),G=s.getShaderInfoLog(T).trim(),$=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let Z=_h(s,w,"vertex"),W=_h(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+Z+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(X=!1);X&&(A.diagnostics={runnable:$,programLog:F,vertexShader:{log:k,prefix:p},fragmentShader:{log:G,prefix:x}})}s.deleteShader(w),s.deleteShader(T),P=new Tr(s,g),C=fx(s,g)}let P;this.getUniforms=function(){return P===void 0&&D(this),P};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,ex)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var Mx=0,rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new of(t),e.set(t,n)),n}},of=class{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}};function Sx(i,t,e,n,s,r,a){let o=new Na,c=new rf,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,A,F,k,G){let $=k.fog,X=G.geometry,Z=b.isMeshStandardMaterial?k.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),J=W&&W.mapping===sc?W.image.height:null,M=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let E=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,B=E!==void 0?E.length:0,N=0;X.morphAttributes.position!==void 0&&(N=1),X.morphAttributes.normal!==void 0&&(N=2),X.morphAttributes.color!==void 0&&(N=3);let R,z,U,I;if(M){let Te=_i[M];R=Te.vertexShader,z=Te.fragmentShader}else R=b.vertexShader,z=b.fragmentShader,c.update(b),U=c.getVertexShaderID(b),I=c.getFragmentShaderID(b);let Y=i.getRenderTarget(),K=G.isInstancedMesh===!0,st=G.isBatchedMesh===!0,ut=!!b.map,it=!!b.matcap,V=!!W,tt=!!b.aoMap,at=!!b.lightMap,lt=!!b.bumpMap,dt=!!b.normalMap,et=!!b.displacementMap,O=!!b.emissiveMap,H=!!b.metalnessMap,L=!!b.roughnessMap,j=b.anisotropy>0,ft=b.clearcoat>0,ct=b.dispersion>0,mt=b.iridescence>0,wt=b.sheen>0,Dt=b.transmission>0,At=j&&!!b.anisotropyMap,ht=ft&&!!b.clearcoatMap,ot=ft&&!!b.clearcoatNormalMap,gt=ft&&!!b.clearcoatRoughnessMap,rt=mt&&!!b.iridescenceMap,yt=mt&&!!b.iridescenceThicknessMap,vt=wt&&!!b.sheenColorMap,It=wt&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,Ot=!!b.specularColorMap,nt=!!b.specularIntensityMap,Ct=Dt&&!!b.transmissionMap,_t=Dt&&!!b.thicknessMap,St=!!b.gradientMap,Lt=!!b.alphaMap,Ut=b.alphaTest>0,Wt=!!b.alphaHash,ae=!!b.extensions,ee=os;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ee=i.toneMapping);let ne={shaderID:M,shaderType:b.type,shaderName:b.name,vertexShader:R,fragmentShader:z,defines:b.defines,customVertexShaderID:U,customFragmentShaderID:I,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:st,batchingColor:st&&G._colorsTexture!==null,instancing:K,instancingColor:K&&G.instanceColor!==null,instancingMorph:K&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:gs,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:it,envMap:V,envMapMode:V&&W.mapping,envMapCubeUVHeight:J,aoMap:tt,lightMap:at,bumpMap:lt,normalMap:dt,displacementMap:d&&et,emissiveMap:O,normalMapObjectSpace:dt&&b.normalMapType===A1,normalMapTangentSpace:dt&&b.normalMapType===rc,metalnessMap:H,roughnessMap:L,anisotropy:j,anisotropyMap:At,clearcoat:ft,clearcoatMap:ht,clearcoatNormalMap:ot,clearcoatRoughnessMap:gt,dispersion:ct,iridescence:mt,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:wt,sheenColorMap:vt,sheenRoughnessMap:It,specularMap:Pt,specularColorMap:Ot,specularIntensityMap:nt,transmission:Dt,transmissionMap:Ct,thicknessMap:_t,gradientMap:St,opaque:b.transparent===!1&&b.blending===br&&b.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ut,alphaHash:Wt,combine:b.combine,mapUv:ut&&p(b.map.channel),aoMapUv:tt&&p(b.aoMap.channel),lightMapUv:at&&p(b.lightMap.channel),bumpMapUv:lt&&p(b.bumpMap.channel),normalMapUv:dt&&p(b.normalMap.channel),displacementMapUv:et&&p(b.displacementMap.channel),emissiveMapUv:O&&p(b.emissiveMap.channel),metalnessMapUv:H&&p(b.metalnessMap.channel),roughnessMapUv:L&&p(b.roughnessMap.channel),anisotropyMapUv:At&&p(b.anisotropyMap.channel),clearcoatMapUv:ht&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:It&&p(b.sheenRoughnessMap.channel),specularMapUv:Pt&&p(b.specularMap.channel),specularColorMapUv:Ot&&p(b.specularColorMap.channel),specularIntensityMapUv:nt&&p(b.specularIntensityMap.channel),transmissionMapUv:Ct&&p(b.transmissionMap.channel),thicknessMapUv:_t&&p(b.thicknessMap.channel),alphaMapUv:Lt&&p(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(dt||j),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(ut||Lt),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:N,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&be.getTransfer(b.map.colorSpace)===Re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fe,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ae&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&b.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function y(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)A.push(F),A.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(v(A,b),_(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function v(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function _(b,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),b.push(o.mask)}function w(b){let A=g[b.type],F;if(A){let k=_i[A];F=dp.clone(k.uniforms)}else F=b.uniforms;return F}function T(b,A){let F;for(let k=0,G=f.length;k<G;k++){let $=f[k];if($.cacheKey===A){F=$,++F.usedTimes;break}}return F===void 0&&(F=new bx(i,A,b,r),f.push(F)),F}function D(b){if(--b.usedTimes===0){let A=f.indexOf(b);f[A]=f[f.length-1],f.pop(),b.destroy()}}function P(b){c.remove(b)}function C(){c.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:w,acquireProgram:T,releaseProgram:D,releaseShaderCache:P,programs:f,dispose:C}}function Tx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,h,d,m,g,p){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:h,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:p},i[t]=x):(x.id=u.id,x.object=u,x.geometry=h,x.material=d,x.groupOrder=m,x.renderOrder=u.renderOrder,x.z=g,x.group=p),t++,x}function o(u,h,d,m,g,p){let x=a(u,h,d,m,g,p);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function c(u,h,d,m,g,p){let x=a(u,h,d,m,g,p);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function l(u,h){e.length>1&&e.sort(u||Ax),n.length>1&&n.sort(h||Ah),s.length>1&&s.sort(h||Ah)}function f(){for(let u=t,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dh,i.set(n,[a])):s>=r.length?(a=new Dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new Rt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ex=0;function Px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rx(i){let t=new wx,e=Cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Q);let s=new Q,r=new ce,a=new ce;function o(l){let f=0,u=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,g=0,p=0,x=0,y=0,v=0,_=0,w=0,T=0,D=0;l.sort(Px);for(let C=0,b=l.length;C<b;C++){let A=l[C],F=A.color,k=A.intensity,G=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=F.r*k,u+=F.g*k,h+=F.b*k;else if(A.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(A.sh.coefficients[X],k);D++}else if(A.isDirectionalLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,W=e.get(A);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=X,d++}else if(A.isSpotLight){let X=t.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(F).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,n.spot[g]=X;let Z=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,Z.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[g]=Z.matrix,A.castShadow){let W=e.get(A);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=$,_++}g++}else if(A.isRectAreaLight){let X=t.get(A);X.color.copy(F).multiplyScalar(k),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=X,p++}else if(A.isPointLight){let X=t.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let Z=A.shadow,W=e.get(A);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=X,m++}else if(A.isHemisphereLight){let X=t.get(A);X.skyColor.copy(A.color).multiplyScalar(k),X.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[x]=X,x++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==x||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==D)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,P.directionalLength=d,P.pointLength=m,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=x,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=D,n.version=Ex++)}function c(l,f){let u=0,h=0,d=0,m=0,g=0,p=f.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let v=l[x];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function wh(i){let t=new Rx(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Lx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wh(i),t.set(s,[o])):r>=a.length?(o=new wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var af=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cf=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Bx(i,t,e){let n=new yo,s=new Tt,r=new Tt,a=new Le,o=new af({depthPacking:T1}),c=new cf,l={},f=e.maxTextureSize,u={[cs]:fn,[fn]:cs,[fe]:fe},h=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Ix,fragmentShader:Ux}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new te;m.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Xt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let x=this.type;this.render=function(T,D,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let C=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(rs),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=x!==Fi&&this.type===Fi,G=x===Fi&&this.type!==Fi;for(let $=0,X=T.length;$<X;$++){let Z=T[$],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let J=W.getFrameExtents();if(s.multiply(J),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,W.mapSize.y=r.y)),W.map===null||k===!0||G===!0){let E=this.type!==Fi?{minFilter:En,magFilter:En}:{};W.map!==null&&W.map.dispose(),W.map=new hn(s.x,s.y,E),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let M=W.getViewportCount();for(let E=0;E<M;E++){let B=W.getViewport(E);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(a),W.updateMatrices(Z,E),n=W.getFrustum(),_(D,P,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Fi&&y(W,P),W.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(C,b,A)};function y(T,D){let P=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,P,h,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,P,d,g,null)}function v(T,D,P,C){let b=null,A=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)b=A;else if(b=P.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let F=b.uuid,k=D.uuid,G=l[F];G===void 0&&(G={},l[F]=G);let $=G[k];$===void 0&&($=b.clone(),G[k]=$,D.addEventListener("dispose",w)),b=$}if(b.visible=D.visible,b.wireframe=D.wireframe,C===Fi?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:u[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=P}return b}function _(T,D,P,C,b){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Fi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=t.update(T),G=T.material;if(Array.isArray(G)){let $=k.groups;for(let X=0,Z=$.length;X<Z;X++){let W=$[X],J=G[W.materialIndex];if(J&&J.visible){let M=v(T,J,C,b);T.onBeforeShadow(i,T,D,P,k,M,W),i.renderBufferDirect(P,null,k,M,T,W),T.onAfterShadow(i,T,D,P,k,M,W)}}}else if(G.visible){let $=v(T,G,C,b);T.onBeforeShadow(i,T,D,P,k,$,null),i.renderBufferDirect(P,null,k,$,T,null),T.onAfterShadow(i,T,D,P,k,$,null)}}let F=T.children;for(let k=0,G=F.length;k<G;k++)_(F[k],D,P,C,b)}function w(T){T.target.removeEventListener("dispose",w);for(let P in l){let C=l[P],b=T.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}var Nx={[hl]:dl,[pl]:gl,[ml]:vl,[Ar]:xl,[dl]:hl,[gl]:pl,[vl]:ml,[xl]:Ar};function Fx(i){function t(){let nt=!1,Ct=new Le,_t=null,St=new Le(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!nt&&(i.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){nt=Lt},setClear:function(Lt,Ut,Wt,ae,ee){ee===!0&&(Lt*=ae,Ut*=ae,Wt*=ae),Ct.set(Lt,Ut,Wt,ae),St.equals(Ct)===!1&&(i.clearColor(Lt,Ut,Wt,ae),St.copy(Ct))},reset:function(){nt=!1,_t=null,St.set(-1,0,0,0)}}}function e(){let nt=!1,Ct=!1,_t=null,St=null,Lt=null;return{setReversed:function(Ut){Ct=Ut},setTest:function(Ut){Ut?U(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(Ut){_t!==Ut&&!nt&&(i.depthMask(Ut),_t=Ut)},setFunc:function(Ut){if(Ct&&(Ut=Nx[Ut]),St!==Ut){switch(Ut){case hl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Ut}},setLocked:function(Ut){nt=Ut},setClear:function(Ut){Lt!==Ut&&(i.clearDepth(Ut),Lt=Ut)},reset:function(){nt=!1,_t=null,St=null,Lt=null}}}function n(){let nt=!1,Ct=null,_t=null,St=null,Lt=null,Ut=null,Wt=null,ae=null,ee=null;return{setTest:function(ne){nt||(ne?U(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(ne){Ct!==ne&&!nt&&(i.stencilMask(ne),Ct=ne)},setFunc:function(ne,Te,Oe){(_t!==ne||St!==Te||Lt!==Oe)&&(i.stencilFunc(ne,Te,Oe),_t=ne,St=Te,Lt=Oe)},setOp:function(ne,Te,Oe){(Ut!==ne||Wt!==Te||ae!==Oe)&&(i.stencilOp(ne,Te,Oe),Ut=ne,Wt=Te,ae=Oe)},setLocked:function(ne){nt=ne},setClear:function(ne){ee!==ne&&(i.clearStencil(ne),ee=ne)},reset:function(){nt=!1,Ct=null,_t=null,St=null,Lt=null,Ut=null,Wt=null,ae=null,ee=null}}}let s=new t,r=new e,a=new n,o=new WeakMap,c=new WeakMap,l={},f={},u=new WeakMap,h=[],d=null,m=!1,g=null,p=null,x=null,y=null,v=null,_=null,w=null,T=new Rt(0,0,0),D=0,P=!1,C=null,b=null,A=null,F=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,X=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=X>=2);let W=null,J={},M=i.getParameter(i.SCISSOR_BOX),E=i.getParameter(i.VIEWPORT),B=new Le().fromArray(M),N=new Le().fromArray(E);function R(nt,Ct,_t,St){let Lt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(nt,Ut),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<_t;Wt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ct+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ut}let z={};z[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),U(i.DEPTH_TEST),r.setFunc(Ar),at(!1),lt(Ru),U(i.CULL_FACE),V(rs);function U(nt){l[nt]!==!0&&(i.enable(nt),l[nt]=!0)}function I(nt){l[nt]!==!1&&(i.disable(nt),l[nt]=!1)}function Y(nt,Ct){return f[nt]!==Ct?(i.bindFramebuffer(nt,Ct),f[nt]=Ct,nt===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ct),nt===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function K(nt,Ct){let _t=h,St=!1;if(nt){_t=u.get(Ct),_t===void 0&&(_t=[],u.set(Ct,_t));let Lt=nt.textures;if(_t.length!==Lt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,Wt=Lt.length;Ut<Wt;Ut++)_t[Ut]=i.COLOR_ATTACHMENT0+Ut;_t.length=Lt.length,St=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,St=!0);St&&i.drawBuffers(_t)}function st(nt){return d!==nt?(i.useProgram(nt),d=nt,!0):!1}let ut={[Us]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[j0]:i.FUNC_REVERSE_SUBTRACT};ut[Q0]=i.MIN,ut[Y0]=i.MAX;let it={[K0]:i.ZERO,[t1]:i.ONE,[e1]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[a1]:i.SRC_ALPHA_SATURATE,[r1]:i.DST_COLOR,[i1]:i.DST_ALPHA,[n1]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[o1]:i.ONE_MINUS_DST_COLOR,[s1]:i.ONE_MINUS_DST_ALPHA,[c1]:i.CONSTANT_COLOR,[l1]:i.ONE_MINUS_CONSTANT_COLOR,[f1]:i.CONSTANT_ALPHA,[u1]:i.ONE_MINUS_CONSTANT_ALPHA};function V(nt,Ct,_t,St,Lt,Ut,Wt,ae,ee,ne){if(nt===rs){m===!0&&(I(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),nt!==J0){if(nt!==g||ne!==P){if((p!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,v=Us),ne)switch(nt){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}else switch(nt){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",nt);break}x=null,y=null,_=null,w=null,T.set(0,0,0),D=0,g=nt,P=ne}return}Lt=Lt||Ct,Ut=Ut||_t,Wt=Wt||St,(Ct!==p||Lt!==v)&&(i.blendEquationSeparate(ut[Ct],ut[Lt]),p=Ct,v=Lt),(_t!==x||St!==y||Ut!==_||Wt!==w)&&(i.blendFuncSeparate(it[_t],it[St],it[Ut],it[Wt]),x=_t,y=St,_=Ut,w=Wt),(ae.equals(T)===!1||ee!==D)&&(i.blendColor(ae.r,ae.g,ae.b,ee),T.copy(ae),D=ee),g=nt,P=!1}function tt(nt,Ct){nt.side===fe?I(i.CULL_FACE):U(i.CULL_FACE);let _t=nt.side===fn;Ct&&(_t=!_t),at(_t),nt.blending===br&&nt.transparent===!1?V(rs):V(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),s.setMask(nt.colorWrite);let St=nt.stencilWrite;a.setTest(St),St&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),et(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(nt){C!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),C=nt)}function lt(nt){nt!==q0?(U(i.CULL_FACE),nt!==b&&(nt===Ru?i.cullFace(i.BACK):nt===$0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),b=nt}function dt(nt){nt!==A&&($&&i.lineWidth(nt),A=nt)}function et(nt,Ct,_t){nt?(U(i.POLYGON_OFFSET_FILL),(F!==Ct||k!==_t)&&(i.polygonOffset(Ct,_t),F=Ct,k=_t)):I(i.POLYGON_OFFSET_FILL)}function O(nt){nt?U(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function H(nt){nt===void 0&&(nt=i.TEXTURE0+G-1),W!==nt&&(i.activeTexture(nt),W=nt)}function L(nt,Ct,_t){_t===void 0&&(W===null?_t=i.TEXTURE0+G-1:_t=W);let St=J[_t];St===void 0&&(St={type:void 0,texture:void 0},J[_t]=St),(St.type!==nt||St.texture!==Ct)&&(W!==_t&&(i.activeTexture(_t),W=_t),i.bindTexture(nt,Ct||z[nt]),St.type=nt,St.texture=Ct)}function j(){let nt=J[W];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ht(){try{i.texStorage2D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(nt){console.error("THREE.WebGLState:",nt)}}function yt(nt){B.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),B.copy(nt))}function vt(nt){N.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),N.copy(nt))}function It(nt,Ct){let _t=c.get(Ct);_t===void 0&&(_t=new WeakMap,c.set(Ct,_t));let St=_t.get(nt);St===void 0&&(St=i.getUniformBlockIndex(Ct,nt.name),_t.set(nt,St))}function Pt(nt,Ct){let St=c.get(Ct).get(nt);o.get(Ct)!==St&&(i.uniformBlockBinding(Ct,St,nt.__bindingPointIndex),o.set(Ct,St))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,J={},f={},u=new WeakMap,h=[],d=null,m=!1,g=null,p=null,x=null,y=null,v=null,_=null,w=null,T=new Rt(0,0,0),D=0,P=!1,C=null,b=null,A=null,F=null,k=null,B.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:U,disable:I,bindFramebuffer:Y,drawBuffers:K,useProgram:st,setBlending:V,setMaterial:tt,setFlipSided:at,setCullFace:lt,setLineWidth:dt,setPolygonOffset:et,setScissorTest:O,activeTexture:H,bindTexture:L,unbindTexture:j,compressedTexImage2D:ft,compressedTexImage3D:ct,texImage2D:gt,texImage3D:rt,updateUBOMapping:It,uniformBlockBinding:Pt,texStorage2D:ht,texStorage3D:ot,texSubImage2D:mt,texSubImage3D:wt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:At,scissor:yt,viewport:vt,reset:Ot}}function Ch(i,t,e,n){let s=Hx(n);switch(e){case Qh:return i*t;case Kh:return i*t;case td:return i*t*2;case Do:return i*t/s.components*s.byteLength;case Ff:return i*t/s.components*s.byteLength;case ed:return i*t*2/s.components*s.byteLength;case Hf:return i*t*2/s.components*s.byteLength;case Yh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Of:return i*t*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Dl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Gl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nd:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ql:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hx(i){switch(i){case On:case Jh:return{byteLength:1,components:1};case mo:case Zh:case Di:return{byteLength:2,components:1};case Bf:case Nf:return{byteLength:2,components:4};case Oi:case Uf:case hi:return{byteLength:4,components:1};case jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ox(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,L){return d?new OffscreenCanvas(H,L):go("canvas")}function g(H,L,j){let ft=1,ct=O(H);if((ct.width>j||ct.height>j)&&(ft=j/Math.max(ct.width,ct.height)),ft<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let mt=Math.floor(ft*ct.width),wt=Math.floor(ft*ct.height);u===void 0&&(u=m(mt,wt));let Dt=L?m(mt,wt):u;return Dt.width=mt,Dt.height=wt,Dt.getContext("2d").drawImage(H,0,0,mt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+mt+"x"+wt+")."),Dt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),H;return H}function p(H){return H.generateMipmaps&&H.minFilter!==En&&H.minFilter!==ze}function x(H){i.generateMipmap(H)}function y(H,L,j,ft,ct=!1){if(H!==null){if(i[H]!==void 0)return i[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let mt=L;if(L===i.RED&&(j===i.FLOAT&&(mt=i.R32F),j===i.HALF_FLOAT&&(mt=i.R16F),j===i.UNSIGNED_BYTE&&(mt=i.R8)),L===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.R8UI),j===i.UNSIGNED_SHORT&&(mt=i.R16UI),j===i.UNSIGNED_INT&&(mt=i.R32UI),j===i.BYTE&&(mt=i.R8I),j===i.SHORT&&(mt=i.R16I),j===i.INT&&(mt=i.R32I)),L===i.RG&&(j===i.FLOAT&&(mt=i.RG32F),j===i.HALF_FLOAT&&(mt=i.RG16F),j===i.UNSIGNED_BYTE&&(mt=i.RG8)),L===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RG8UI),j===i.UNSIGNED_SHORT&&(mt=i.RG16UI),j===i.UNSIGNED_INT&&(mt=i.RG32UI),j===i.BYTE&&(mt=i.RG8I),j===i.SHORT&&(mt=i.RG16I),j===i.INT&&(mt=i.RG32I)),L===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),j===i.UNSIGNED_INT&&(mt=i.RGB32UI),j===i.BYTE&&(mt=i.RGB8I),j===i.SHORT&&(mt=i.RGB16I),j===i.INT&&(mt=i.RGB32I)),L===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),j===i.UNSIGNED_INT&&(mt=i.RGBA32UI),j===i.BYTE&&(mt=i.RGBA8I),j===i.SHORT&&(mt=i.RGBA16I),j===i.INT&&(mt=i.RGBA32I)),L===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),L===i.RGBA){let wt=ct?Pa:be.getTransfer(ft);j===i.FLOAT&&(mt=i.RGBA32F),j===i.HALF_FLOAT&&(mt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(mt=wt===Re?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(H,L){let j;return H?L===null||L===Oi||L===Cr?j=i.DEPTH24_STENCIL8:L===hi?j=i.DEPTH32F_STENCIL8:L===mo&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Oi||L===Cr?j=i.DEPTH_COMPONENT24:L===hi?j=i.DEPTH_COMPONENT32F:L===mo&&(j=i.DEPTH_COMPONENT16),j}function _(H,L){return p(H)===!0||H.isFramebufferTexture&&H.minFilter!==En&&H.minFilter!==ze?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function w(H){let L=H.target;L.removeEventListener("dispose",w),D(L),L.isVideoTexture&&f.delete(L)}function T(H){let L=H.target;L.removeEventListener("dispose",T),C(L)}function D(H){let L=n.get(H);if(L.__webglInit===void 0)return;let j=H.source,ft=h.get(j);if(ft){let ct=ft[L.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&P(H),Object.keys(ft).length===0&&h.delete(j)}n.remove(H)}function P(H){let L=n.get(H);i.deleteTexture(L.__webglTexture);let j=H.source,ft=h.get(j);delete ft[L.__cacheKey],a.memory.textures--}function C(H){let L=n.get(H);if(H.depthTexture&&H.depthTexture.dispose(),H.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(L.__webglFramebuffer[ft]))for(let ct=0;ct<L.__webglFramebuffer[ft].length;ct++)i.deleteFramebuffer(L.__webglFramebuffer[ft][ct]);else i.deleteFramebuffer(L.__webglFramebuffer[ft]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ft])}else{if(Array.isArray(L.__webglFramebuffer))for(let ft=0;ft<L.__webglFramebuffer.length;ft++)i.deleteFramebuffer(L.__webglFramebuffer[ft]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ft=0;ft<L.__webglColorRenderbuffer.length;ft++)L.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ft]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let j=H.textures;for(let ft=0,ct=j.length;ft<ct;ft++){let mt=n.get(j[ft]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(j[ft])}n.remove(H)}let b=0;function A(){b=0}function F(){let H=b;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),b+=1,H}function k(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function G(H,L){let j=n.get(H);if(H.isVideoTexture&&dt(H),H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){let ft=H.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(j,H,L);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+L)}function $(H,L){let j=n.get(H);if(H.version>0&&j.__version!==H.version){N(j,H,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+L)}function X(H,L){let j=n.get(H);if(H.version>0&&j.__version!==H.version){N(j,H,L);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+L)}function Z(H,L){let j=n.get(H);if(H.version>0&&j.__version!==H.version){R(j,H,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+L)}let W={[vn]:i.REPEAT,[Fs]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},J={[En]:i.NEAREST,[M1]:i.NEAREST_MIPMAP_NEAREST,[Jo]:i.NEAREST_MIPMAP_LINEAR,[ze]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},M={[D1]:i.NEVER,[L1]:i.ALWAYS,[w1]:i.LESS,[id]:i.LEQUAL,[C1]:i.EQUAL,[R1]:i.GEQUAL,[E1]:i.GREATER,[P1]:i.NOTEQUAL};function E(H,L){if(L.type===hi&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===ze||L.magFilter===Ec||L.magFilter===Jo||L.magFilter===bn||L.minFilter===ze||L.minFilter===Ec||L.minFilter===Jo||L.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,W[L.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,W[L.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,W[L.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,J[L.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,J[L.minFilter]),L.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,M[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===En||L.minFilter!==Jo&&L.minFilter!==bn||L.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function B(H,L){let j=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",w));let ft=L.source,ct=h.get(ft);ct===void 0&&(ct={},h.set(ft,ct));let mt=k(L);if(mt!==H.__cacheKey){ct[mt]===void 0&&(ct[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ct[mt].usedTimes++;let wt=ct[H.__cacheKey];wt!==void 0&&(ct[H.__cacheKey].usedTimes--,wt.usedTimes===0&&P(L)),H.__cacheKey=mt,H.__webglTexture=ct[mt].texture}return j}function N(H,L,j){let ft=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ft=i.TEXTURE_3D);let ct=B(H,L),mt=L.source;e.bindTexture(ft,H.__webglTexture,i.TEXTURE0+j);let wt=n.get(mt);if(mt.version!==wt.__version||ct===!0){e.activeTexture(i.TEXTURE0+j);let Dt=be.getPrimaries(be.workingColorSpace),At=L.colorSpace===ss?null:be.getPrimaries(L.colorSpace),ht=L.colorSpace===ss||Dt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let ot=g(L.image,!1,s.maxTextureSize);ot=et(L,ot);let gt=r.convert(L.format,L.colorSpace),rt=r.convert(L.type),yt=y(L.internalFormat,gt,rt,L.colorSpace,L.isVideoTexture);E(ft,L);let vt,It=L.mipmaps,Pt=L.isVideoTexture!==!0,Ot=wt.__version===void 0||ct===!0,nt=mt.dataReady,Ct=_(L,ot);if(L.isDepthTexture)yt=v(L.format===Er,L.type),Ot&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,yt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,yt,ot.width,ot.height,0,gt,rt,null));else if(L.isDataTexture)if(It.length>0){Pt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Ct,yt,It[0].width,It[0].height);for(let _t=0,St=It.length;_t<St;_t++)vt=It[_t],Pt?nt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,vt.width,vt.height,gt,rt,vt.data):e.texImage2D(i.TEXTURE_2D,_t,yt,vt.width,vt.height,0,gt,rt,vt.data);L.generateMipmaps=!1}else Pt?(Ot&&e.texStorage2D(i.TEXTURE_2D,Ct,yt,ot.width,ot.height),nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,gt,rt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,yt,ot.width,ot.height,0,gt,rt,ot.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Pt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,yt,It[0].width,It[0].height,ot.depth);for(let _t=0,St=It.length;_t<St;_t++)if(vt=It[_t],L.format!==Zn)if(gt!==null)if(Pt){if(nt)if(L.layerUpdates.size>0){let Lt=Ch(vt.width,vt.height,L.format,L.type);for(let Ut of L.layerUpdates){let Wt=vt.data.subarray(Ut*Lt/vt.data.BYTES_PER_ELEMENT,(Ut+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ut,vt.width,vt.height,1,gt,Wt,0,0)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,vt.width,vt.height,ot.depth,gt,vt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,yt,vt.width,vt.height,ot.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,vt.width,vt.height,ot.depth,gt,rt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,yt,vt.width,vt.height,ot.depth,0,gt,rt,vt.data)}else{Pt&&Ot&&e.texStorage2D(i.TEXTURE_2D,Ct,yt,It[0].width,It[0].height);for(let _t=0,St=It.length;_t<St;_t++)vt=It[_t],L.format!==Zn?gt!==null?Pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,yt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?nt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,vt.width,vt.height,gt,rt,vt.data):e.texImage2D(i.TEXTURE_2D,_t,yt,vt.width,vt.height,0,gt,rt,vt.data)}else if(L.isDataArrayTexture)if(Pt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,yt,ot.width,ot.height,ot.depth),nt)if(L.layerUpdates.size>0){let _t=Ch(ot.width,ot.height,L.format,L.type);for(let St of L.layerUpdates){let Lt=ot.data.subarray(St*_t/ot.data.BYTES_PER_ELEMENT,(St+1)*_t/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,ot.width,ot.height,1,gt,rt,Lt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,gt,rt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,ot.width,ot.height,ot.depth,0,gt,rt,ot.data);else if(L.isData3DTexture)Pt?(Ot&&e.texStorage3D(i.TEXTURE_3D,Ct,yt,ot.width,ot.height,ot.depth),nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,gt,rt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,yt,ot.width,ot.height,ot.depth,0,gt,rt,ot.data);else if(L.isFramebufferTexture){if(Ot)if(Pt)e.texStorage2D(i.TEXTURE_2D,Ct,yt,ot.width,ot.height);else{let _t=ot.width,St=ot.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,yt,_t,St,0,gt,rt,null),_t>>=1,St>>=1}}else if(It.length>0){if(Pt&&Ot){let _t=O(It[0]);e.texStorage2D(i.TEXTURE_2D,Ct,yt,_t.width,_t.height)}for(let _t=0,St=It.length;_t<St;_t++)vt=It[_t],Pt?nt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,gt,rt,vt):e.texImage2D(i.TEXTURE_2D,_t,yt,gt,rt,vt);L.generateMipmaps=!1}else if(Pt){if(Ot){let _t=O(ot);e.texStorage2D(i.TEXTURE_2D,Ct,yt,_t.width,_t.height)}nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,rt,ot)}else e.texImage2D(i.TEXTURE_2D,0,yt,gt,rt,ot);p(L)&&x(ft),wt.__version=mt.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function R(H,L,j){if(L.image.length!==6)return;let ft=B(H,L),ct=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+j);let mt=n.get(ct);if(ct.version!==mt.__version||ft===!0){e.activeTexture(i.TEXTURE0+j);let wt=be.getPrimaries(be.workingColorSpace),Dt=L.colorSpace===ss?null:be.getPrimaries(L.colorSpace),At=L.colorSpace===ss||wt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ht=L.isCompressedTexture||L.image[0].isCompressedTexture,ot=L.image[0]&&L.image[0].isDataTexture,gt=[];for(let St=0;St<6;St++)!ht&&!ot?gt[St]=g(L.image[St],!0,s.maxCubemapSize):gt[St]=ot?L.image[St].image:L.image[St],gt[St]=et(L,gt[St]);let rt=gt[0],yt=r.convert(L.format,L.colorSpace),vt=r.convert(L.type),It=y(L.internalFormat,yt,vt,L.colorSpace),Pt=L.isVideoTexture!==!0,Ot=mt.__version===void 0||ft===!0,nt=ct.dataReady,Ct=_(L,rt);E(i.TEXTURE_CUBE_MAP,L);let _t;if(ht){Pt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,It,rt.width,rt.height);for(let St=0;St<6;St++){_t=gt[St].mipmaps;for(let Lt=0;Lt<_t.length;Lt++){let Ut=_t[Lt];L.format!==Zn?yt!==null?Pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,0,0,Ut.width,Ut.height,yt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,It,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,0,0,Ut.width,Ut.height,yt,vt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt,It,Ut.width,Ut.height,0,yt,vt,Ut.data)}}}else{if(_t=L.mipmaps,Pt&&Ot){_t.length>0&&Ct++;let St=O(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,It,St.width,St.height)}for(let St=0;St<6;St++)if(ot){Pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt[St].width,gt[St].height,yt,vt,gt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,gt[St].width,gt[St].height,0,yt,vt,gt[St].data);for(let Lt=0;Lt<_t.length;Lt++){let Wt=_t[Lt].image[St].image;Pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,0,0,Wt.width,Wt.height,yt,vt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,It,Wt.width,Wt.height,0,yt,vt,Wt.data)}}else{Pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,yt,vt,gt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,It,yt,vt,gt[St]);for(let Lt=0;Lt<_t.length;Lt++){let Ut=_t[Lt];Pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,0,0,yt,vt,Ut.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt+1,It,yt,vt,Ut.image[St])}}}p(L)&&x(i.TEXTURE_CUBE_MAP),mt.__version=ct.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function z(H,L,j,ft,ct,mt){let wt=r.convert(j.format,j.colorSpace),Dt=r.convert(j.type),At=y(j.internalFormat,wt,Dt,j.colorSpace);if(!n.get(L).__hasExternalTextures){let ot=Math.max(1,L.width>>mt),gt=Math.max(1,L.height>>mt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,mt,At,ot,gt,L.depth,0,wt,Dt,null):e.texImage2D(ct,mt,At,ot,gt,0,wt,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),lt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ct,n.get(j).__webglTexture,0,at(L)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ct,n.get(j).__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function U(H,L,j){if(i.bindRenderbuffer(i.RENDERBUFFER,H),L.depthBuffer){let ft=L.depthTexture,ct=ft&&ft.isDepthTexture?ft.type:null,mt=v(L.stencilBuffer,ct),wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=at(L);lt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,mt,L.width,L.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,mt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,mt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,H)}else{let ft=L.textures;for(let ct=0;ct<ft.length;ct++){let mt=ft[ct],wt=r.convert(mt.format,mt.colorSpace),Dt=r.convert(mt.type),At=y(mt.internalFormat,wt,Dt,mt.colorSpace),ht=at(L);j&&lt(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,At,L.width,L.height):lt(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,At,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,At,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(L.depthTexture).__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),G(L.depthTexture,0);let ft=n.get(L.depthTexture).__webglTexture,ct=at(L);if(L.depthTexture.format===Mr)lt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(L.depthTexture.format===Er)lt(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Y(H){let L=n.get(H),j=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let ft=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ft){let ct=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ft.removeEventListener("dispose",ct)};ft.addEventListener("dispose",ct),L.__depthDisposeCallback=ct}L.__boundDepthTexture=ft}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");I(L.__webglFramebuffer,H)}else if(j){L.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[ft]),L.__webglDepthbuffer[ft]===void 0)L.__webglDepthbuffer[ft]=i.createRenderbuffer(),U(L.__webglDepthbuffer[ft],H,!1);else{let ct=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=L.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),U(L.__webglDepthbuffer,H,!1);else{let ft=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(H,L,j){let ft=n.get(H);L!==void 0&&z(ft.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Y(H)}function st(H){let L=H.texture,j=n.get(H),ft=n.get(L);H.addEventListener("dispose",T);let ct=H.textures,mt=H.isWebGLCubeRenderTarget===!0,wt=ct.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=L.version,a.memory.textures++),mt){j.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer[Dt]=[];for(let At=0;At<L.mipmaps.length;At++)j.__webglFramebuffer[Dt][At]=i.createFramebuffer()}else j.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){j.__webglFramebuffer=[];for(let Dt=0;Dt<L.mipmaps.length;Dt++)j.__webglFramebuffer[Dt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(wt)for(let Dt=0,At=ct.length;Dt<At;Dt++){let ht=n.get(ct[Dt]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&lt(H)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Dt=0;Dt<ct.length;Dt++){let At=ct[Dt];j.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Dt]);let ht=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),gt=y(At.internalFormat,ht,ot,At.colorSpace,H.isXRRenderTarget===!0),rt=at(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,gt,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),U(j.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),E(i.TEXTURE_CUBE_MAP,L);for(let Dt=0;Dt<6;Dt++)if(L.mipmaps&&L.mipmaps.length>0)for(let At=0;At<L.mipmaps.length;At++)z(j.__webglFramebuffer[Dt][At],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,At);else z(j.__webglFramebuffer[Dt],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(L)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let Dt=0,At=ct.length;Dt<At;Dt++){let ht=ct[Dt],ot=n.get(ht);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),E(i.TEXTURE_2D,ht),z(j.__webglFramebuffer,H,ht,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),p(ht)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Dt=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,ft.__webglTexture),E(Dt,L),L.mipmaps&&L.mipmaps.length>0)for(let At=0;At<L.mipmaps.length;At++)z(j.__webglFramebuffer[At],H,L,i.COLOR_ATTACHMENT0,Dt,At);else z(j.__webglFramebuffer,H,L,i.COLOR_ATTACHMENT0,Dt,0);p(L)&&x(Dt),e.unbindTexture()}H.depthBuffer&&Y(H)}function ut(H){let L=H.textures;for(let j=0,ft=L.length;j<ft;j++){let ct=L[j];if(p(ct)){let mt=H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,wt=n.get(ct).__webglTexture;e.bindTexture(mt,wt),x(mt),e.unbindTexture()}}}let it=[],V=[];function tt(H){if(H.samples>0){if(lt(H)===!1){let L=H.textures,j=H.width,ft=H.height,ct=i.COLOR_BUFFER_BIT,mt=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(H),Dt=L.length>1;if(Dt)for(let At=0;At<L.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let At=0;At<L.length;At++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let ht=n.get(L[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,j,ft,0,0,j,ft,ct,i.NEAREST),c===!0&&(it.length=0,V.length=0,it.push(i.COLOR_ATTACHMENT0+At),H.depthBuffer&&H.resolveDepthBuffer===!1&&(it.push(mt),V.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let At=0;At<L.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let ht=n.get(L[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let L=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function at(H){return Math.min(s.maxSamples,H.samples)}function lt(H){let L=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function dt(H){let L=a.render.frame;f.get(H)!==L&&(f.set(H,L),H.update())}function et(H,L){let j=H.colorSpace,ft=H.format,ct=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||j!==gs&&j!==ss&&(be.getTransfer(j)===Re?(ft!==Zn||ct!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),L}function O(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=A,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=X,this.setTextureCube=Z,this.rebindTextures=K,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=z,this.useMultisampledRTT=lt}function zx(i,t){function e(n,s=ss){let r,a=be.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Bf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Uf)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===Zn)return i.RGBA;if(n===Kh)return i.LUMINANCE;if(n===td)return i.LUMINANCE_ALPHA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===Do)return i.RED;if(n===Ff)return i.RED_INTEGER;if(n===ed)return i.RG;if(n===Hf)return i.RG_INTEGER;if(n===Of)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===Aa||n===Da)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===wl||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===wl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Pl||n===Rl||n===Ll||n===Il||n===Ul||n===Bl||n===Nl||n===Fl||n===Hl||n===Ol||n===zl||n===kl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Gl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nd||n===Wl||n===ql||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lf=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kx={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),x=this._getHandJoint(l,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,m=null,g=new ff,p=e.getContextAttributes(),x=null,y=null,v=[],_=[],w=new Tt,T=null,D=new Qe;D.layers.enable(1),D.viewport=new Le;let P=new Qe;P.layers.enable(2),P.viewport=new Le;let C=[D,P],b=new lf;b.layers.enable(1),b.layers.enable(2);let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let z=v[R];return z===void 0&&(z=new uo,v[R]=z),z.getTargetRaySpace()},this.getControllerGrip=function(R){let z=v[R];return z===void 0&&(z=new uo,v[R]=z),z.getGripSpace()},this.getHand=function(R){let z=v[R];return z===void 0&&(z=new uo,v[R]=z),z.getHandSpace()};function k(R){let z=_.indexOf(R.inputSource);if(z===-1)return;let U=v[z];U!==void 0&&(U.update(R.inputSource,R.frame,l||a),U.dispatchEvent({type:R.type,data:R.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let R=0;R<v.length;R++){let z=_[R];z!==null&&(_[R]=null,v[R].disconnect(z))}A=null,F=null,g.reset(),t.setRenderTarget(x),d=null,h=null,u=null,s=null,y=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(R){l=R},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let z=null,U=null,I=null;p.depth&&(I=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=p.stencil?Er:Mr,U=p.stencil?Cr:Oi);let Y={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Y),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new hn(h.textureWidth,h.textureHeight,{format:Zn,type:On,depthTexture:new us(h.textureWidth,h.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(R){for(let z=0;z<R.removed.length;z++){let U=R.removed[z],I=_.indexOf(U);I>=0&&(_[I]=null,v[I].disconnect(U))}for(let z=0;z<R.added.length;z++){let U=R.added[z],I=_.indexOf(U);if(I===-1){for(let K=0;K<v.length;K++)if(K>=_.length){_.push(U),I=K;break}else if(_[K]===null){_[K]=U,I=K;break}if(I===-1)break}let Y=v[I];Y&&Y.connect(U)}}let X=new Q,Z=new Q;function W(R,z,U){X.setFromMatrixPosition(z.matrixWorld),Z.setFromMatrixPosition(U.matrixWorld);let I=X.distanceTo(Z),Y=z.projectionMatrix.elements,K=U.projectionMatrix.elements,st=Y[14]/(Y[10]-1),ut=Y[14]/(Y[10]+1),it=(Y[9]+1)/Y[5],V=(Y[9]-1)/Y[5],tt=(Y[8]-1)/Y[0],at=(K[8]+1)/K[0],lt=st*tt,dt=st*at,et=I/(-tt+at),O=et*-tt;if(z.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(O),R.translateZ(et),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Y[10]===-1)R.projectionMatrix.copy(z.projectionMatrix),R.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let H=st+et,L=ut+et,j=lt-O,ft=dt+(I-O),ct=it*ut/L*H,mt=V*ut/L*H;R.projectionMatrix.makePerspective(j,ft,ct,mt,H,L),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function J(R,z){z===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(z.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let z=R.near,U=R.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(U=g.depthFar)),b.near=P.near=D.near=z,b.far=P.far=D.far=U,(A!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,F=b.far);let I=R.parent,Y=b.cameras;J(b,I);for(let K=0;K<Y.length;K++)J(Y[K],I);Y.length===2?W(b,D,P):b.projectionMatrix.copy(D.projectionMatrix),M(R,b,I)};function M(R,z,U){U===null?R.matrix.copy(z.matrixWorld):(R.matrix.copy(U.matrixWorld),R.matrix.invert(),R.matrix.multiply(z.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(z.projectionMatrix),R.projectionMatrixInverse.copy(z.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=xo*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(R){c=R,h!==null&&(h.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let E=null;function B(R,z){if(f=z.getViewerPose(l||a),m=z,f!==null){let U=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let I=!1;U.length!==b.cameras.length&&(b.cameras.length=0,I=!0);for(let K=0;K<U.length;K++){let st=U[K],ut=null;if(d!==null)ut=d.getViewport(st);else{let V=u.getViewSubImage(h,st);ut=V.viewport,K===0&&(t.setRenderTargetTextures(y,V.colorTexture,h.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(y))}let it=C[K];it===void 0&&(it=new Qe,it.layers.enable(K),it.viewport=new Le,C[K]=it),it.matrix.fromArray(st.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(st.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ut.x,ut.y,ut.width,ut.height),K===0&&(b.matrix.copy(it.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),I===!0&&b.cameras.push(it)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let K=u.getDepthInformation(U[0]);K&&K.isValid&&K.texture&&g.init(t,K,s.renderState)}}for(let U=0;U<v.length;U++){let I=_[U],Y=v[U];I!==null&&Y!==void 0&&Y.update(I,z,l||a)}E&&E(R,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let N=new ad;N.setAnimationLoop(B),this.setAnimationLoop=function(R){E=R},this.dispose=function(){}}},Ls=new Pn,Xx=new ce;function Wx(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,od(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,v,_){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(p,x):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),f(p,x)):x.isMeshStandardMaterial?(r(p,x),h(p,x),x.isMeshPhysicalMaterial&&d(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?c(p,x,y,v):x.isSpriteMaterial?l(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===fn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===fn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),v=y.envMap,_=y.envMapRotation;v&&(p.envMap.value=v,Ls.copy(_),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),p.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(Ls)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function c(p,x,y,v){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=v*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function l(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function f(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function h(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,y){p.ior.value=x.ior,x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===fn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(m(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",p));let w=v.program;n.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(h(y),r[y.id]=T)}function f(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),w=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,D=_.length;T<D;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let C=0,b=P.length;C<b;C++){let A=P[C];if(d(A,T,C,w)===!0){let F=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],G=0;for(let $=0;$<k.length;$++){let X=k[$],Z=g(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+G,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,w){let T=y.value,D=v+"_"+_;if(w[D]===void 0)return typeof T=="number"||typeof T=="boolean"?w[D]=T:w[D]=T.clone(),!0;{let P=w[D];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return w[D]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(y){let v=y.uniforms,_=0,w=16;for(let D=0,P=v.length;D<P;D++){let C=Array.isArray(v[D])?v[D]:[v[D]];for(let b=0,A=C.length;b<A;b++){let F=C[b],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,$=k.length;G<$;G++){let X=k[G],Z=g(X),W=_%w,J=W%Z.boundary,M=W+J;_+=J,M!==0&&w-M<Z.storage&&(_+=w-M),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Z.storage}}}let T=_%w;return T>0&&(_+=w-T),y.__size=_,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:x}}var hs=class{constructor(t={}){let{canvas:e=Z1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let d=new Uint32Array(4),m=new Int32Array(4),g=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=os,this.toneMappingExposure=1;let v=this,_=!1,w=0,T=0,D=null,P=-1,C=null,b=new Le,A=new Le,F=null,k=new Rt(0),G=0,$=e.width,X=e.height,Z=1,W=null,J=null,M=new Le(0,0,$,X),E=new Le(0,0,$,X),B=!1,N=new yo,R=!1,z=!1,U=new ce,I=new ce,Y=new Q,K=new Le,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function it(){return D===null?Z:1}let V=n;function tt(q,pt){return e.getContext(q,pt)}try{let q={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),V===null){let pt="webgl2";if(V=tt(pt,q),V===null)throw tt(pt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(q){throw console.error("THREE.WebGLRenderer: "+q.message),q}let at,lt,dt,et,O,H,L,j,ft,ct,mt,wt,Dt,At,ht,ot,gt,rt,yt,vt,It,Pt,Ot,nt;function Ct(){at=new c2(V),at.init(),Pt=new zx(V,at),lt=new n2(V,at,t,Pt),dt=new Fx(V),lt.reverseDepthBuffer&&dt.buffers.depth.setReversed(!0),et=new u2(V),O=new Tx,H=new Ox(V,at,dt,O,lt,Pt,et),L=new s2(v),j=new a2(v),ft=new vp(V),Ot=new t2(V,ft),ct=new l2(V,ft,et,Ot),mt=new d2(V,ct,ft,et),yt=new h2(V,lt,H),ot=new i2(O),wt=new Sx(v,L,j,at,lt,Ot,ot),Dt=new Wx(v,O),At=new Dx,ht=new Lx(at),rt=new K3(v,L,j,dt,mt,h,c),gt=new Bx(v,mt,lt),nt=new qx(V,et,lt,dt),vt=new e2(V,at,et),It=new f2(V,at,et),et.programs=wt.programs,v.capabilities=lt,v.extensions=at,v.properties=O,v.renderLists=At,v.shadowMap=gt,v.state=dt,v.info=et}Ct();let _t=new uf(v,V);this.xr=_t,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let q=at.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=at.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(q){q!==void 0&&(Z=q,this.setSize($,X,!1))},this.getSize=function(q){return q.set($,X)},this.setSize=function(q,pt,bt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=q,X=pt,e.width=Math.floor(q*Z),e.height=Math.floor(pt*Z),bt===!0&&(e.style.width=q+"px",e.style.height=pt+"px"),this.setViewport(0,0,q,pt)},this.getDrawingBufferSize=function(q){return q.set($*Z,X*Z).floor()},this.setDrawingBufferSize=function(q,pt,bt){$=q,X=pt,Z=bt,e.width=Math.floor(q*bt),e.height=Math.floor(pt*bt),this.setViewport(0,0,q,pt)},this.getCurrentViewport=function(q){return q.copy(b)},this.getViewport=function(q){return q.copy(M)},this.setViewport=function(q,pt,bt,Mt){q.isVector4?M.set(q.x,q.y,q.z,q.w):M.set(q,pt,bt,Mt),dt.viewport(b.copy(M).multiplyScalar(Z).round())},this.getScissor=function(q){return q.copy(E)},this.setScissor=function(q,pt,bt,Mt){q.isVector4?E.set(q.x,q.y,q.z,q.w):E.set(q,pt,bt,Mt),dt.scissor(A.copy(E).multiplyScalar(Z).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(q){dt.setScissorTest(B=q)},this.setOpaqueSort=function(q){W=q},this.setTransparentSort=function(q){J=q},this.getClearColor=function(q){return q.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(q=!0,pt=!0,bt=!0){let Mt=0;if(q){let xt=!1;if(D!==null){let Bt=D.texture.format;xt=Bt===Of||Bt===Hf||Bt===Ff}if(xt){let Bt=D.texture.type,Gt=Bt===On||Bt===Oi||Bt===mo||Bt===Cr||Bt===Bf||Bt===Nf,$t=rt.getClearColor(),Jt=rt.getClearAlpha(),ie=$t.r,re=$t.g,jt=$t.b;Gt?(d[0]=ie,d[1]=re,d[2]=jt,d[3]=Jt,V.clearBufferuiv(V.COLOR,0,d)):(m[0]=ie,m[1]=re,m[2]=jt,m[3]=Jt,V.clearBufferiv(V.COLOR,0,m))}else Mt|=V.COLOR_BUFFER_BIT}pt&&(Mt|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),bt&&(Mt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),At.dispose(),ht.dispose(),O.dispose(),L.dispose(),j.dispose(),mt.dispose(),Ot.dispose(),nt.dispose(),wt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",qn),_t.removeEventListener("sessionend",Kr),yi.stop()};function St(q){q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let q=et.autoReset,pt=gt.enabled,bt=gt.autoUpdate,Mt=gt.needsUpdate,xt=gt.type;Ct(),et.autoReset=q,gt.enabled=pt,gt.autoUpdate=bt,gt.needsUpdate=Mt,gt.type=xt}function Ut(q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function Wt(q){let pt=q.target;pt.removeEventListener("dispose",Wt),ae(pt)}function ae(q){ee(q),O.remove(q)}function ee(q){let pt=O.get(q).programs;pt!==void 0&&(pt.forEach(function(bt){wt.releaseProgram(bt)}),q.isShaderMaterial&&wt.releaseShaderCache(q))}this.renderBufferDirect=function(q,pt,bt,Mt,xt,Bt){pt===null&&(pt=st);let Gt=xt.isMesh&&xt.matrixWorld.determinant()<0,$t=V0(q,pt,bt,Mt,xt);dt.setMaterial(Mt,Gt);let Jt=bt.index,ie=1;if(Mt.wireframe===!0){if(Jt=ct.getWireframeAttribute(bt),Jt===void 0)return;ie=2}let re=bt.drawRange,jt=bt.attributes.position,Ae=re.start*ie,Pe=(re.start+re.count)*ie;Bt!==null&&(Ae=Math.max(Ae,Bt.start*ie),Pe=Math.min(Pe,(Bt.start+Bt.count)*ie)),Jt!==null?(Ae=Math.max(Ae,0),Pe=Math.min(Pe,Jt.count)):jt!=null&&(Ae=Math.max(Ae,0),Pe=Math.min(Pe,jt.count));let qe=Pe-Ae;if(qe<0||qe===1/0)return;Ot.setup(xt,Mt,$t,bt,Jt);let Bn,ye=vt;if(Jt!==null&&(Bn=ft.get(Jt),ye=It,ye.setIndex(Bn)),xt.isMesh)Mt.wireframe===!0?(dt.setLineWidth(Mt.wireframeLinewidth*it()),ye.setMode(V.LINES)):ye.setMode(V.TRIANGLES);else if(xt.isLine){let Qt=Mt.linewidth;Qt===void 0&&(Qt=1),dt.setLineWidth(Qt*it()),xt.isLineSegments?ye.setMode(V.LINES):xt.isLineLoop?ye.setMode(V.LINE_LOOP):ye.setMode(V.LINE_STRIP)}else xt.isPoints?ye.setMode(V.POINTS):xt.isSprite&&ye.setMode(V.TRIANGLES);if(xt.isBatchedMesh)if(xt._multiDrawInstances!==null)ye.renderMultiDrawInstances(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount,xt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ye.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let Qt=xt._multiDrawStarts,un=xt._multiDrawCounts,_e=xt._multiDrawCount,ai=Jt?ft.get(Jt).bytesPerElement:1,nr=O.get(Mt).currentProgram.getUniforms();for(let Nn=0;Nn<_e;Nn++)nr.setValue(V,"_gl_DrawID",Nn),ye.render(Qt[Nn]/ai,un[Nn])}else if(xt.isInstancedMesh)ye.renderInstances(Ae,qe,xt.count);else if(bt.isInstancedBufferGeometry){let Qt=bt._maxInstanceCount!==void 0?bt._maxInstanceCount:1/0,un=Math.min(bt.instanceCount,Qt);ye.renderInstances(Ae,qe,un)}else ye.render(Ae,qe)};function ne(q,pt,bt){q.transparent===!0&&q.side===fe&&q.forceSinglePass===!1?(q.side=fn,q.needsUpdate=!0,$o(q,pt,bt),q.side=cs,q.needsUpdate=!0,$o(q,pt,bt),q.side=fe):$o(q,pt,bt)}this.compile=function(q,pt,bt=null){bt===null&&(bt=q),p=ht.get(bt),p.init(pt),y.push(p),bt.traverseVisible(function(xt){xt.isLight&&xt.layers.test(pt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),q!==bt&&q.traverseVisible(function(xt){xt.isLight&&xt.layers.test(pt.layers)&&(p.pushLight(xt),xt.castShadow&&p.pushShadow(xt))}),p.setupLights();let Mt=new Set;return q.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let Bt=xt.material;if(Bt)if(Array.isArray(Bt))for(let Gt=0;Gt<Bt.length;Gt++){let $t=Bt[Gt];ne($t,bt,xt),Mt.add($t)}else ne(Bt,bt,xt),Mt.add(Bt)}),y.pop(),p=null,Mt},this.compileAsync=function(q,pt,bt=null){let Mt=this.compile(q,pt,bt);return new Promise(xt=>{function Bt(){if(Mt.forEach(function(Gt){O.get(Gt).currentProgram.isReady()&&Mt.delete(Gt)}),Mt.size===0){xt(q);return}setTimeout(Bt,10)}at.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Te=null;function Oe(q){Te&&Te(q)}function qn(){yi.stop()}function Kr(){yi.start()}let yi=new ad;yi.setAnimationLoop(Oe),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(q){Te=q,_t.setAnimationLoop(q),q===null?yi.stop():yi.start()},_t.addEventListener("sessionstart",qn),_t.addEventListener("sessionend",Kr),this.render=function(q,pt){if(pt!==void 0&&pt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.parent===null&&pt.matrixWorldAutoUpdate===!0&&pt.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(pt),pt=_t.getCamera()),q.isScene===!0&&q.onBeforeRender(v,q,pt,D),p=ht.get(q,y.length),p.init(pt),y.push(p),I.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),N.setFromProjectionMatrix(I),z=this.localClippingEnabled,R=ot.init(this.clippingPlanes,z),g=At.get(q,x.length),g.init(),x.push(g),_t.enabled===!0&&_t.isPresenting===!0){let Bt=v.xr.getDepthSensingMesh();Bt!==null&&er(Bt,pt,-1/0,v.sortObjects)}er(q,pt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(W,J),ut=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,ut&&rt.addToRenderList(g,q),this.info.render.frame++,R===!0&&ot.beginShadows();let bt=p.state.shadowsArray;gt.render(bt,q,pt),R===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Mt=g.opaque,xt=g.transmissive;if(p.setupLights(),pt.isArrayCamera){let Bt=pt.cameras;if(xt.length>0)for(let Gt=0,$t=Bt.length;Gt<$t;Gt++){let Jt=Bt[Gt];Du(Mt,xt,q,Jt)}ut&&rt.render(q);for(let Gt=0,$t=Bt.length;Gt<$t;Gt++){let Jt=Bt[Gt];to(g,q,Jt,Jt.viewport)}}else xt.length>0&&Du(Mt,xt,q,pt),ut&&rt.render(q),to(g,q,pt);D!==null&&(H.updateMultisampleRenderTarget(D),H.updateRenderTargetMipmap(D)),q.isScene===!0&&q.onAfterRender(v,q,pt),Ot.resetDefaultState(),P=-1,C=null,y.pop(),y.length>0?(p=y[y.length-1],R===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function er(q,pt,bt,Mt){if(q.visible===!1)return;if(q.layers.test(pt.layers)){if(q.isGroup)bt=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(pt);else if(q.isLight)p.pushLight(q),q.castShadow&&p.pushShadow(q);else if(q.isSprite){if(!q.frustumCulled||N.intersectsSprite(q)){Mt&&K.setFromMatrixPosition(q.matrixWorld).applyMatrix4(I);let Gt=mt.update(q),$t=q.material;$t.visible&&g.push(q,Gt,$t,bt,K.z,null)}}else if((q.isMesh||q.isLine||q.isPoints)&&(!q.frustumCulled||N.intersectsObject(q))){let Gt=mt.update(q),$t=q.material;if(Mt&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),K.copy(q.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),K.copy(Gt.boundingSphere.center)),K.applyMatrix4(q.matrixWorld).applyMatrix4(I)),Array.isArray($t)){let Jt=Gt.groups;for(let ie=0,re=Jt.length;ie<re;ie++){let jt=Jt[ie],Ae=$t[jt.materialIndex];Ae&&Ae.visible&&g.push(q,Gt,Ae,bt,K.z,jt)}}else $t.visible&&g.push(q,Gt,$t,bt,K.z,null)}}let Bt=q.children;for(let Gt=0,$t=Bt.length;Gt<$t;Gt++)er(Bt[Gt],pt,bt,Mt)}function to(q,pt,bt,Mt){let xt=q.opaque,Bt=q.transmissive,Gt=q.transparent;p.setupLightsView(bt),R===!0&&ot.setGlobalState(v.clippingPlanes,bt),Mt&&dt.viewport(b.copy(Mt)),xt.length>0&&qo(xt,pt,bt),Bt.length>0&&qo(Bt,pt,bt),Gt.length>0&&qo(Gt,pt,bt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Du(q,pt,bt,Mt){if((bt.isScene===!0?bt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Mt.id]===void 0&&(p.state.transmissionRenderTarget[Mt.id]=new hn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Di:On,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let Bt=p.state.transmissionRenderTarget[Mt.id],Gt=Mt.viewport||b;Bt.setSize(Gt.z,Gt.w);let $t=v.getRenderTarget();v.setRenderTarget(Bt),v.getClearColor(k),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),ut&&rt.render(bt);let Jt=v.toneMapping;v.toneMapping=os;let ie=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),p.setupLightsView(Mt),R===!0&&ot.setGlobalState(v.clippingPlanes,Mt),qo(q,bt,Mt),H.updateMultisampleRenderTarget(Bt),H.updateRenderTargetMipmap(Bt),at.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let jt=0,Ae=pt.length;jt<Ae;jt++){let Pe=pt[jt],qe=Pe.object,Bn=Pe.geometry,ye=Pe.material,Qt=Pe.group;if(ye.side===fe&&qe.layers.test(Mt.layers)){let un=ye.side;ye.side=fn,ye.needsUpdate=!0,wu(qe,bt,Mt,Bn,ye,Qt),ye.side=un,ye.needsUpdate=!0,re=!0}}re===!0&&(H.updateMultisampleRenderTarget(Bt),H.updateRenderTargetMipmap(Bt))}v.setRenderTarget($t),v.setClearColor(k,G),ie!==void 0&&(Mt.viewport=ie),v.toneMapping=Jt}function qo(q,pt,bt){let Mt=pt.isScene===!0?pt.overrideMaterial:null;for(let xt=0,Bt=q.length;xt<Bt;xt++){let Gt=q[xt],$t=Gt.object,Jt=Gt.geometry,ie=Mt===null?Gt.material:Mt,re=Gt.group;$t.layers.test(bt.layers)&&wu($t,pt,bt,Jt,ie,re)}}function wu(q,pt,bt,Mt,xt,Bt){q.onBeforeRender(v,pt,bt,Mt,xt,Bt),q.modelViewMatrix.multiplyMatrices(bt.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),xt.onBeforeRender(v,pt,bt,Mt,q,Bt),xt.transparent===!0&&xt.side===fe&&xt.forceSinglePass===!1?(xt.side=fn,xt.needsUpdate=!0,v.renderBufferDirect(bt,pt,Mt,xt,q,Bt),xt.side=cs,xt.needsUpdate=!0,v.renderBufferDirect(bt,pt,Mt,xt,q,Bt),xt.side=fe):v.renderBufferDirect(bt,pt,Mt,xt,q,Bt),q.onAfterRender(v,pt,bt,Mt,xt,Bt)}function $o(q,pt,bt){pt.isScene!==!0&&(pt=st);let Mt=O.get(q),xt=p.state.lights,Bt=p.state.shadowsArray,Gt=xt.state.version,$t=wt.getParameters(q,xt.state,Bt,pt,bt),Jt=wt.getProgramCacheKey($t),ie=Mt.programs;Mt.environment=q.isMeshStandardMaterial?pt.environment:null,Mt.fog=pt.fog,Mt.envMap=(q.isMeshStandardMaterial?j:L).get(q.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&q.envMap===null?pt.environmentRotation:q.envMapRotation,ie===void 0&&(q.addEventListener("dispose",Wt),ie=new Map,Mt.programs=ie);let re=ie.get(Jt);if(re!==void 0){if(Mt.currentProgram===re&&Mt.lightsStateVersion===Gt)return Eu(q,$t),re}else $t.uniforms=wt.getUniforms(q),q.onBeforeCompile($t,v),re=wt.acquireProgram($t,Jt),ie.set(Jt,re),Mt.uniforms=$t.uniforms;let jt=Mt.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(jt.clippingPlanes=ot.uniform),Eu(q,$t),Mt.needsLights=X0(q),Mt.lightsStateVersion=Gt,Mt.needsLights&&(jt.ambientLightColor.value=xt.state.ambient,jt.lightProbe.value=xt.state.probe,jt.directionalLights.value=xt.state.directional,jt.directionalLightShadows.value=xt.state.directionalShadow,jt.spotLights.value=xt.state.spot,jt.spotLightShadows.value=xt.state.spotShadow,jt.rectAreaLights.value=xt.state.rectArea,jt.ltc_1.value=xt.state.rectAreaLTC1,jt.ltc_2.value=xt.state.rectAreaLTC2,jt.pointLights.value=xt.state.point,jt.pointLightShadows.value=xt.state.pointShadow,jt.hemisphereLights.value=xt.state.hemi,jt.directionalShadowMap.value=xt.state.directionalShadowMap,jt.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,jt.spotShadowMap.value=xt.state.spotShadowMap,jt.spotLightMatrix.value=xt.state.spotLightMatrix,jt.spotLightMap.value=xt.state.spotLightMap,jt.pointShadowMap.value=xt.state.pointShadowMap,jt.pointShadowMatrix.value=xt.state.pointShadowMatrix),Mt.currentProgram=re,Mt.uniformsList=null,re}function Cu(q){if(q.uniformsList===null){let pt=q.currentProgram.getUniforms();q.uniformsList=Tr.seqWithValue(pt.seq,q.uniforms)}return q.uniformsList}function Eu(q,pt){let bt=O.get(q);bt.outputColorSpace=pt.outputColorSpace,bt.batching=pt.batching,bt.batchingColor=pt.batchingColor,bt.instancing=pt.instancing,bt.instancingColor=pt.instancingColor,bt.instancingMorph=pt.instancingMorph,bt.skinning=pt.skinning,bt.morphTargets=pt.morphTargets,bt.morphNormals=pt.morphNormals,bt.morphColors=pt.morphColors,bt.morphTargetsCount=pt.morphTargetsCount,bt.numClippingPlanes=pt.numClippingPlanes,bt.numIntersection=pt.numClipIntersection,bt.vertexAlphas=pt.vertexAlphas,bt.vertexTangents=pt.vertexTangents,bt.toneMapping=pt.toneMapping}function V0(q,pt,bt,Mt,xt){pt.isScene!==!0&&(pt=st),H.resetTextureUnits();let Bt=pt.fog,Gt=Mt.isMeshStandardMaterial?pt.environment:null,$t=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gs,Jt=(Mt.isMeshStandardMaterial?j:L).get(Mt.envMap||Gt),ie=Mt.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,re=!!bt.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),jt=!!bt.morphAttributes.position,Ae=!!bt.morphAttributes.normal,Pe=!!bt.morphAttributes.color,qe=os;Mt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(qe=v.toneMapping);let Bn=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,ye=Bn!==void 0?Bn.length:0,Qt=O.get(Mt),un=p.state.lights;if(R===!0&&(z===!0||q!==C)){let $n=q===C&&Mt.id===P;ot.setState(Mt,q,$n)}let _e=!1;Mt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==un.state.version||Qt.outputColorSpace!==$t||xt.isBatchedMesh&&Qt.batching===!1||!xt.isBatchedMesh&&Qt.batching===!0||xt.isBatchedMesh&&Qt.batchingColor===!0&&xt.colorTexture===null||xt.isBatchedMesh&&Qt.batchingColor===!1&&xt.colorTexture!==null||xt.isInstancedMesh&&Qt.instancing===!1||!xt.isInstancedMesh&&Qt.instancing===!0||xt.isSkinnedMesh&&Qt.skinning===!1||!xt.isSkinnedMesh&&Qt.skinning===!0||xt.isInstancedMesh&&Qt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&Qt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&Qt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&Qt.instancingMorph===!1&&xt.morphTexture!==null||Qt.envMap!==Jt||Mt.fog===!0&&Qt.fog!==Bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ot.numPlanes||Qt.numIntersection!==ot.numIntersection)||Qt.vertexAlphas!==ie||Qt.vertexTangents!==re||Qt.morphTargets!==jt||Qt.morphNormals!==Ae||Qt.morphColors!==Pe||Qt.toneMapping!==qe||Qt.morphTargetsCount!==ye)&&(_e=!0):(_e=!0,Qt.__version=Mt.version);let ai=Qt.currentProgram;_e===!0&&(ai=$o(Mt,pt,xt));let nr=!1,Nn=!1,Dc=!1,je=ai.getUniforms(),Qi=Qt.uniforms;if(dt.useProgram(ai.program)&&(nr=!0,Nn=!0,Dc=!0),Mt.id!==P&&(P=Mt.id,Nn=!0),nr||C!==q){lt.reverseDepthBuffer?(U.copy(q.projectionMatrix),Q1(U),Y1(U),je.setValue(V,"projectionMatrix",U)):je.setValue(V,"projectionMatrix",q.projectionMatrix),je.setValue(V,"viewMatrix",q.matrixWorldInverse);let $n=je.map.cameraPosition;$n!==void 0&&$n.setValue(V,Y.setFromMatrixPosition(q.matrixWorld)),lt.logarithmicDepthBuffer&&je.setValue(V,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&je.setValue(V,"isOrthographic",q.isOrthographicCamera===!0),C!==q&&(C=q,Nn=!0,Dc=!0)}if(xt.isSkinnedMesh){je.setOptional(V,xt,"bindMatrix"),je.setOptional(V,xt,"bindMatrixInverse");let $n=xt.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),je.setValue(V,"boneTexture",$n.boneTexture,H))}xt.isBatchedMesh&&(je.setOptional(V,xt,"batchingTexture"),je.setValue(V,"batchingTexture",xt._matricesTexture,H),je.setOptional(V,xt,"batchingIdTexture"),je.setValue(V,"batchingIdTexture",xt._indirectTexture,H),je.setOptional(V,xt,"batchingColorTexture"),xt._colorsTexture!==null&&je.setValue(V,"batchingColorTexture",xt._colorsTexture,H));let wc=bt.morphAttributes;if((wc.position!==void 0||wc.normal!==void 0||wc.color!==void 0)&&yt.update(xt,bt,ai),(Nn||Qt.receiveShadow!==xt.receiveShadow)&&(Qt.receiveShadow=xt.receiveShadow,je.setValue(V,"receiveShadow",xt.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(Qi.envMap.value=Jt,Qi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&pt.environment!==null&&(Qi.envMapIntensity.value=pt.environmentIntensity),Nn&&(je.setValue(V,"toneMappingExposure",v.toneMappingExposure),Qt.needsLights&&G0(Qi,Dc),Bt&&Mt.fog===!0&&Dt.refreshFogUniforms(Qi,Bt),Dt.refreshMaterialUniforms(Qi,Mt,Z,X,p.state.transmissionRenderTarget[q.id]),Tr.upload(V,Cu(Qt),Qi,H)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(Tr.upload(V,Cu(Qt),Qi,H),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&je.setValue(V,"center",xt.center),je.setValue(V,"modelViewMatrix",xt.modelViewMatrix),je.setValue(V,"normalMatrix",xt.normalMatrix),je.setValue(V,"modelMatrix",xt.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){let $n=Mt.uniformsGroups;for(let Cc=0,W0=$n.length;Cc<W0;Cc++){let Pu=$n[Cc];nt.update(Pu,ai),nt.bind(Pu,ai)}}return ai}function G0(q,pt){q.ambientLightColor.needsUpdate=pt,q.lightProbe.needsUpdate=pt,q.directionalLights.needsUpdate=pt,q.directionalLightShadows.needsUpdate=pt,q.pointLights.needsUpdate=pt,q.pointLightShadows.needsUpdate=pt,q.spotLights.needsUpdate=pt,q.spotLightShadows.needsUpdate=pt,q.rectAreaLights.needsUpdate=pt,q.hemisphereLights.needsUpdate=pt}function X0(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(q,pt,bt){O.get(q.texture).__webglTexture=pt,O.get(q.depthTexture).__webglTexture=bt;let Mt=O.get(q);Mt.__hasExternalTextures=!0,Mt.__autoAllocateDepthBuffer=bt===void 0,Mt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(q,pt){let bt=O.get(q);bt.__webglFramebuffer=pt,bt.__useDefaultFramebuffer=pt===void 0},this.setRenderTarget=function(q,pt=0,bt=0){D=q,w=pt,T=bt;let Mt=!0,xt=null,Bt=!1,Gt=!1;if(q){let Jt=O.get(q);if(Jt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(V.FRAMEBUFFER,null),Mt=!1;else if(Jt.__webglFramebuffer===void 0)H.setupRenderTarget(q);else if(Jt.__hasExternalTextures)H.rebindTextures(q,O.get(q.texture).__webglTexture,O.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let jt=q.depthTexture;if(Jt.__boundDepthTexture!==jt){if(jt!==null&&O.has(jt)&&(q.width!==jt.image.width||q.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(q)}}let ie=q.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Gt=!0);let re=O.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(re[pt])?xt=re[pt][bt]:xt=re[pt],Bt=!0):q.samples>0&&H.useMultisampledRTT(q)===!1?xt=O.get(q).__webglMultisampledFramebuffer:Array.isArray(re)?xt=re[bt]:xt=re,b.copy(q.viewport),A.copy(q.scissor),F=q.scissorTest}else b.copy(M).multiplyScalar(Z).floor(),A.copy(E).multiplyScalar(Z).floor(),F=B;if(dt.bindFramebuffer(V.FRAMEBUFFER,xt)&&Mt&&dt.drawBuffers(q,xt),dt.viewport(b),dt.scissor(A),dt.setScissorTest(F),Bt){let Jt=O.get(q.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Jt.__webglTexture,bt)}else if(Gt){let Jt=O.get(q.texture),ie=pt||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jt.__webglTexture,bt||0,ie)}P=-1},this.readRenderTargetPixels=function(q,pt,bt,Mt,xt,Bt,Gt){if(!(q&&q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=O.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Gt!==void 0&&($t=$t[Gt]),$t){dt.bindFramebuffer(V.FRAMEBUFFER,$t);try{let Jt=q.texture,ie=Jt.format,re=Jt.type;if(!lt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pt>=0&&pt<=q.width-Mt&&bt>=0&&bt<=q.height-xt&&V.readPixels(pt,bt,Mt,xt,Pt.convert(ie),Pt.convert(re),Bt)}finally{let Jt=D!==null?O.get(D).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(q,pt,bt,Mt,xt,Bt,Gt){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=O.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Gt!==void 0&&($t=$t[Gt]),$t){let Jt=q.texture,ie=Jt.format,re=Jt.type;if(!lt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(pt>=0&&pt<=q.width-Mt&&bt>=0&&bt<=q.height-xt){dt.bindFramebuffer(V.FRAMEBUFFER,$t);let jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.bufferData(V.PIXEL_PACK_BUFFER,Bt.byteLength,V.STREAM_READ),V.readPixels(pt,bt,Mt,xt,Pt.convert(ie),Pt.convert(re),0);let Ae=D!==null?O.get(D).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Ae);let Pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await j1(V,Pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Bt),V.deleteBuffer(jt),V.deleteSync(Pe),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(q,pt=null,bt=0){q.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),pt=arguments[0]||null,q=arguments[1]);let Mt=Math.pow(2,-bt),xt=Math.floor(q.image.width*Mt),Bt=Math.floor(q.image.height*Mt),Gt=pt!==null?pt.x:0,$t=pt!==null?pt.y:0;H.setTexture2D(q,0),V.copyTexSubImage2D(V.TEXTURE_2D,bt,0,0,Gt,$t,xt,Bt),dt.unbindTexture()},this.copyTextureToTexture=function(q,pt,bt=null,Mt=null,xt=0){q.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),Mt=arguments[0]||null,q=arguments[1],pt=arguments[2],xt=arguments[3]||0,bt=null);let Bt,Gt,$t,Jt,ie,re;bt!==null?(Bt=bt.max.x-bt.min.x,Gt=bt.max.y-bt.min.y,$t=bt.min.x,Jt=bt.min.y):(Bt=q.image.width,Gt=q.image.height,$t=0,Jt=0),Mt!==null?(ie=Mt.x,re=Mt.y):(ie=0,re=0);let jt=Pt.convert(pt.format),Ae=Pt.convert(pt.type);H.setTexture2D(pt,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,pt.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,pt.unpackAlignment);let Pe=V.getParameter(V.UNPACK_ROW_LENGTH),qe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Bn=V.getParameter(V.UNPACK_SKIP_PIXELS),ye=V.getParameter(V.UNPACK_SKIP_ROWS),Qt=V.getParameter(V.UNPACK_SKIP_IMAGES),un=q.isCompressedTexture?q.mipmaps[xt]:q.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,un.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,un.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),V.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),q.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xt,ie,re,Bt,Gt,jt,Ae,un.data):q.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xt,ie,re,un.width,un.height,jt,un.data):V.texSubImage2D(V.TEXTURE_2D,xt,ie,re,Bt,Gt,jt,Ae,un),V.pixelStorei(V.UNPACK_ROW_LENGTH,Pe),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Bn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ye),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt),xt===0&&pt.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(q,pt,bt=null,Mt=null,xt=0){q.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),bt=arguments[0]||null,Mt=arguments[1]||null,q=arguments[2],pt=arguments[3],xt=arguments[4]||0);let Bt,Gt,$t,Jt,ie,re,jt,Ae,Pe,qe=q.isCompressedTexture?q.mipmaps[xt]:q.image;bt!==null?(Bt=bt.max.x-bt.min.x,Gt=bt.max.y-bt.min.y,$t=bt.max.z-bt.min.z,Jt=bt.min.x,ie=bt.min.y,re=bt.min.z):(Bt=qe.width,Gt=qe.height,$t=qe.depth,Jt=0,ie=0,re=0),Mt!==null?(jt=Mt.x,Ae=Mt.y,Pe=Mt.z):(jt=0,Ae=0,Pe=0);let Bn=Pt.convert(pt.format),ye=Pt.convert(pt.type),Qt;if(pt.isData3DTexture)H.setTexture3D(pt,0),Qt=V.TEXTURE_3D;else if(pt.isDataArrayTexture||pt.isCompressedArrayTexture)H.setTexture2DArray(pt,0),Qt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,pt.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pt.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,pt.unpackAlignment);let un=V.getParameter(V.UNPACK_ROW_LENGTH),_e=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ai=V.getParameter(V.UNPACK_SKIP_PIXELS),nr=V.getParameter(V.UNPACK_SKIP_ROWS),Nn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,qe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,re),q.isDataTexture||q.isData3DTexture?V.texSubImage3D(Qt,xt,jt,Ae,Pe,Bt,Gt,$t,Bn,ye,qe.data):pt.isCompressedArrayTexture?V.compressedTexSubImage3D(Qt,xt,jt,Ae,Pe,Bt,Gt,$t,Bn,qe.data):V.texSubImage3D(Qt,xt,jt,Ae,Pe,Bt,Gt,$t,Bn,ye,qe),V.pixelStorei(V.UNPACK_ROW_LENGTH,un),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_e),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ai),V.pixelStorei(V.UNPACK_SKIP_ROWS,nr),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Nn),xt===0&&pt.generateMipmaps&&V.generateMipmap(Qt),dt.unbindTexture()},this.initRenderTarget=function(q){O.get(q).__webglFramebuffer===void 0&&H.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?H.setTextureCube(q,0):q.isData3DTexture?H.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?H.setTexture2DArray(q,0):H.setTexture2D(q,0),dt.unbindTexture()},this.resetState=function(){w=0,T=0,D=null,dt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===zf?"display-p3":"srgb",e.unpackColorSpace=be.workingColorSpace===oc?"display-p3":"srgb"}},ka=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qn=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Eh=new Q,Ph=new Le,Rh=new Le,$x=new Q,Lh=new ce,ma=new Q,sl=new jn,Ih=new ce,rl=new vo,Ga=class extends Xt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bu,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(s),t.ray.intersectsSphere(sl)!==!1&&(Ih.copy(s).invert(),rl.copy(t.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ph.fromBufferAttribute(s.attributes.skinIndex,t),Rh.fromBufferAttribute(s.attributes.skinWeight,t),Eh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Rh.getComponent(r);if(a!==0){let o=Ph.getComponent(r);Lh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector($x.copy(Eh).applyMatrix4(Lh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ds=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rn=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=En,f=En,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uh=new ce,Jx=new ce,Xa=class i{constructor(t=[],e=[]){this.uuid=vs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ce;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Jx;Uh.multiplyMatrices(o,e[r]),Uh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Rn(e,t,t,Zn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ds),this.bones.push(a),this.boneInverses.push(new ce().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},_o=class extends ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ce,Bh=new ce,xa=[],Nh=new Sn,Zx=new ce,oo=new Xt,ao=new jn,Ir=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Nh.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),ao.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),t.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Bh.multiplyMatrices(n,gr),oo.matrixWorld=Bh,oo.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,Do,hi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var hf=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fh=new ce,df=new vo,ga=new jn,va=new Q,Ur=class extends rn{constructor(t=new te,e=new hf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Fh.copy(s).invert(),df.copy(t.ray).applyMatrix4(Fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=h,g=d;m<g;m++){let p=l.getX(m);va.fromBufferAttribute(u,p),Hh(va,p,c,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=h,g=d;m<g;m++)va.fromBufferAttribute(u,m),Hh(va,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(i,t,e,n,s,r,a){let o=df.distanceSqToPoint(i);if(o<e){let c=new Q;df.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Br=class extends Mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(a-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Tt:new Q);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new Q,s=[],r=[],a=[],o=new Q,c=new ce;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new Q)}r[0]=new Q,a[0]=new Q;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(sn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bo=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pf=class extends bo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gf(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;h*=f,d*=f,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ya=new Q,ol=new Gf,al=new Gf,cl=new Gf,Ge=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(f),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),ol.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,m,g,p),al.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,m,g,p),cl.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,m,g,p)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),al.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),cl.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(ol.calc(c),al.calc(c),cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function jx(i,t){let e=1-i;return e*e*t}function Qx(i,t){return 2*(1-i)*i*t}function Yx(i,t){return i*i*t}function ho(i,t,e,n){return jx(i,t)+Qx(i,e)+Yx(i,n)}function Kx(i,t){let e=1-i;return e*e*e*t}function tg(i,t){let e=1-i;return 3*e*e*i*t}function eg(i,t){return 3*(1-i)*i*i*t}function ng(i,t){return i*i*i*t}function po(i,t,e,n,s){return Kx(i,t)+tg(i,e)+eg(i,n)+ng(i,s)}var Wa=class extends Yn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mf=class extends Yn{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y),po(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Yn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xf=class extends Yn{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Yn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Yn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ho(t,s.x,r.x,a.x),ho(t,s.y,r.y,a.y),ho(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Oh(o,c.x,l.x,f.x,u.x),Oh(o,c.y,l.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:pf,CatmullRomCurve3:Ge,CubicBezierCurve:Wa,CubicBezierCurve3:mf,EllipseCurve:bo,LineCurve:qa,LineCurve3:xf,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Ja,SplineCurve:Za}),gf=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ja[s.type]().fromJSON(s))}return this}},zi=class extends gf{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new $a(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new bo(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nr=class i extends te{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=sn(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],f=1/e,u=new Q,h=new Tt,d=new Q,m=new Q,g=new Q,p=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,d.x=x*1,d.y=-p,d.z=x*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let y=0;y<=e;y++){let v=n+y*f*s,_=Math.sin(v),w=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),h.x=y/e,h.y=T/(t.length-1),o.push(h.x,h.y);let D=c[3*T+0]*_,P=c[3*T+1],C=c[3*T+0]*w;l.push(D,P,C)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,w=_,T=_+t.length,D=_+t.length+1,P=_+1;r.push(w,T,P),r.push(D,P,T)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Me=class i extends te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],m=0,g=[],p=n/2,x=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function y(){let _=new Q,w=new Q,T=0,D=(e-t)/n;for(let P=0;P<=r;P++){let C=[],b=P/r,A=b*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,G=k*c+o,$=Math.sin(G),X=Math.cos(G);w.x=A*$,w.y=-b*n+p,w.z=A*X,u.push(w.x,w.y,w.z),_.set($,D,X).normalize(),h.push(_.x,_.y,_.z),d.push(k,1-b),C.push(m++)}g.push(C)}for(let P=0;P<s;P++)for(let C=0;C<r;C++){let b=g[C][P],A=g[C+1][P],F=g[C+1][P+1],k=g[C][P+1];t>0&&(f.push(b,A,k),T+=3),e>0&&(f.push(A,F,k),T+=3)}l.addGroup(x,T,0),x+=T}function v(_){let w=m,T=new Tt,D=new Q,P=0,C=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*b,0),h.push(0,b,0),d.push(.5,.5),m++;let A=m;for(let F=0;F<=s;F++){let G=F/s*c+o,$=Math.cos(G),X=Math.sin(G);D.x=C*X,D.y=p*b,D.z=C*$,u.push(D.x,D.y,D.z),h.push(0,b,0),T.x=$*.5+.5,T.y=X*.5*b+.5,d.push(T.x,T.y),m++}for(let F=0;F<s;F++){let k=w+F,G=A+F;_===!0?f.push(G,G+1,k):f.push(G+1,G,k),P+=3}l.addGroup(x,P,_===!0?1:2),x+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hs=class i extends Me{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vf=class i extends te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),f(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new Q,_=new Q,w=new Q;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],_),d(e[T+2],w),c(v,_,w,y)}function c(y,v,_,w){let T=w+1,D=[];for(let P=0;P<=T;P++){D[P]=[];let C=y.clone().lerp(_,P/T),b=v.clone().lerp(_,P/T),A=T-P;for(let F=0;F<=A;F++)F===0&&P===T?D[P][F]=C:D[P][F]=C.clone().lerp(b,F/A)}for(let P=0;P<T;P++)for(let C=0;C<2*(T-P)-1;C++){let b=Math.floor(C/2);C%2===0?(h(D[P][b+1]),h(D[P+1][b]),h(D[P][b])):(h(D[P][b+1]),h(D[P+1][b+1]),h(D[P+1][b]))}}function l(y){let v=new Q;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function f(){let y=new Q;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=p(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;a.push(_,1-w)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],w=a[y+4],T=Math.max(v,_,w),D=Math.min(v,_,w);T>.9&&D<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let y=new Q,v=new Q,_=new Q,w=new Q,T=new Tt,D=new Tt,P=new Tt;for(let C=0,b=0;C<r.length;C+=9,b+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),T.set(a[b+0],a[b+1]),D.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),w.copy(y).add(v).add(_).divideScalar(3);let A=p(w);g(T,b+0,y,A),g(D,b+2,v,A),g(P,b+4,_,A)}}function g(y,v,_,w){w<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var bi=class extends zi{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zi().fromJSON(s))}return this}},ig={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,f,u,h,d;if(n&&(r=cg(i,t,r,e)),i.length>80*e){o=l=i[0],c=f=i[1];for(let m=e;m<s;m+=e)u=i[m],h=i[m+1],u<o&&(o=u),h<c&&(c=h),u>l&&(l=u),h>f&&(f=h);d=Math.max(l-o,f-c),d=d!==0?32767/d:0}return Mo(r,a,e,o,c,d,0),a}};function hd(i,t,e,n,s){let r,a;if(s===yg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=zh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=zh(r,i[r],i[r+1],a);return a&&cc(a,a.next)&&(To(a),a=a.next),a}function Os(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cc(e,e.next)||ke(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dg(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?rg(i,n,s,r):sg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),To(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=og(Os(i),t,e),Mo(i,t,e,n,s,r,2)):a===2&&ag(i,t,e,n,s,r):Mo(Os(i),t,e,n,s,r,1);break}}}function sg(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,f=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,h=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=d&&_r(s,o,r,c,a,l,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,h=a.y,d=o<c?o<l?o:l:c<l?c:l,m=f<u?f<h?f:h:u<h?u:h,g=o>c?o>l?o:l:c>l?c:l,p=f>u?f>h?f:h:u>h?u:h,x=yf(d,m,t,e,n),y=yf(g,p,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=x&&_&&_.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&_r(o,f,c,u,l,h,v.x,v.y)&&ke(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&_r(o,f,c,u,l,h,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&_r(o,f,c,u,l,h,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&_r(o,f,c,u,l,h,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function og(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!cc(s,r)&&dd(s,n,n.next,r)&&So(s,r)&&So(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),To(n),To(n.next),n=i=r),n=n.next}while(n!==i);return Os(n)}function ag(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xg(a,o)){let c=pd(a,o);a=Os(a,a.next),c=Os(c,c.next),Mo(a,t,e,n,s,r,0),Mo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cg(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=hd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(mg(l));for(s.sort(lg),r=0;r<s.length;r++)e=fg(s[r],e);return e}function lg(i,t){return i.x-t.x}function fg(i,t){let e=ug(i,t);if(!e)return t;let n=pd(e,i);return Os(n,n.next),Os(e,e.next)}function ug(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,f=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&_r(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),So(e,i)&&(u<f||u===f&&(e.x>s.x||e.x===s.x&&hg(s,e)))&&(s=e,f=u)),e=e.next;while(e!==o);return s}function hg(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function dg(i,t,e,n){let s=i;do s.z===0&&(s.z=yf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function yf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _r(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gg(i,t)&&(So(i,t)&&So(t,i)&&vg(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||cc(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cc(i,t){return i.x===t.x&&i.y===t.y}function dd(i,t,e,n){let s=ba(ke(i,t,e)),r=ba(ke(i,t,n)),a=ba(ke(e,n,i)),o=ba(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||a===0&&_a(e,i,n)||o===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ba(i){return i>0?1:i<0?-1:0}function gg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function So(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function vg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pd(i,t){let e=new _f(i.i,i.x,i.y),n=new _f(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zh(i,t,e,n){let s=new _f(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _f(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kh(t),Vh(n,t);let a=t.length;e.forEach(kh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Vh(n,e[c]);let o=ig.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ps=class i extends te{constructor(t=new bi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_g,v,_=!1,w,T,D,P;x&&(v=x.getSpacedPoints(f),_=!0,h=!1,w=x.computeFrenetFrames(f,!1),T=new Q,D=new Q,P=new Q),h||(p=0,d=0,m=0,g=0);let C=o.extractPoints(l),b=C.shape,A=C.holes;if(!as.isClockWise(b)){b=b.reverse();for(let it=0,V=A.length;it<V;it++){let tt=A[it];as.isClockWise(tt)&&(A[it]=tt.reverse())}}let k=as.triangulateShape(b,A),G=b;for(let it=0,V=A.length;it<V;it++){let tt=A[it];b=b.concat(tt)}function $(it,V,tt){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(V,tt)}let X=b.length,Z=k.length;function W(it,V,tt){let at,lt,dt,et=it.x-V.x,O=it.y-V.y,H=tt.x-it.x,L=tt.y-it.y,j=et*et+O*O,ft=et*L-O*H;if(Math.abs(ft)>Number.EPSILON){let ct=Math.sqrt(j),mt=Math.sqrt(H*H+L*L),wt=V.x-O/ct,Dt=V.y+et/ct,At=tt.x-L/mt,ht=tt.y+H/mt,ot=((At-wt)*L-(ht-Dt)*H)/(et*L-O*H);at=wt+et*ot-it.x,lt=Dt+O*ot-it.y;let gt=at*at+lt*lt;if(gt<=2)return new Tt(at,lt);dt=Math.sqrt(gt/2)}else{let ct=!1;et>Number.EPSILON?H>Number.EPSILON&&(ct=!0):et<-Number.EPSILON?H<-Number.EPSILON&&(ct=!0):Math.sign(O)===Math.sign(L)&&(ct=!0),ct?(at=-O,lt=et,dt=Math.sqrt(j)):(at=et,lt=O,dt=Math.sqrt(j/2))}return new Tt(at/dt,lt/dt)}let J=[];for(let it=0,V=G.length,tt=V-1,at=it+1;it<V;it++,tt++,at++)tt===V&&(tt=0),at===V&&(at=0),J[it]=W(G[it],G[tt],G[at]);let M=[],E,B=J.concat();for(let it=0,V=A.length;it<V;it++){let tt=A[it];E=[];for(let at=0,lt=tt.length,dt=lt-1,et=at+1;at<lt;at++,dt++,et++)dt===lt&&(dt=0),et===lt&&(et=0),E[at]=W(tt[at],tt[dt],tt[et]);M.push(E),B=B.concat(E)}for(let it=0;it<p;it++){let V=it/p,tt=d*Math.cos(V*Math.PI/2),at=m*Math.sin(V*Math.PI/2)+g;for(let lt=0,dt=G.length;lt<dt;lt++){let et=$(G[lt],J[lt],at);I(et.x,et.y,-tt)}for(let lt=0,dt=A.length;lt<dt;lt++){let et=A[lt];E=M[lt];for(let O=0,H=et.length;O<H;O++){let L=$(et[O],E[O],at);I(L.x,L.y,-tt)}}}let N=m+g;for(let it=0;it<X;it++){let V=h?$(b[it],B[it],N):b[it];_?(D.copy(w.normals[0]).multiplyScalar(V.x),T.copy(w.binormals[0]).multiplyScalar(V.y),P.copy(v[0]).add(D).add(T),I(P.x,P.y,P.z)):I(V.x,V.y,0)}for(let it=1;it<=f;it++)for(let V=0;V<X;V++){let tt=h?$(b[V],B[V],N):b[V];_?(D.copy(w.normals[it]).multiplyScalar(tt.x),T.copy(w.binormals[it]).multiplyScalar(tt.y),P.copy(v[it]).add(D).add(T),I(P.x,P.y,P.z)):I(tt.x,tt.y,u/f*it)}for(let it=p-1;it>=0;it--){let V=it/p,tt=d*Math.cos(V*Math.PI/2),at=m*Math.sin(V*Math.PI/2)+g;for(let lt=0,dt=G.length;lt<dt;lt++){let et=$(G[lt],J[lt],at);I(et.x,et.y,u+tt)}for(let lt=0,dt=A.length;lt<dt;lt++){let et=A[lt];E=M[lt];for(let O=0,H=et.length;O<H;O++){let L=$(et[O],E[O],at);_?I(L.x,L.y+v[f-1].y,v[f-1].x+tt):I(L.x,L.y,u+tt)}}}R(),z();function R(){let it=s.length/3;if(h){let V=0,tt=X*V;for(let at=0;at<Z;at++){let lt=k[at];Y(lt[2]+tt,lt[1]+tt,lt[0]+tt)}V=f+p*2,tt=X*V;for(let at=0;at<Z;at++){let lt=k[at];Y(lt[0]+tt,lt[1]+tt,lt[2]+tt)}}else{for(let V=0;V<Z;V++){let tt=k[V];Y(tt[2],tt[1],tt[0])}for(let V=0;V<Z;V++){let tt=k[V];Y(tt[0]+X*f,tt[1]+X*f,tt[2]+X*f)}}n.addGroup(it,s.length/3-it,0)}function z(){let it=s.length/3,V=0;U(G,V),V+=G.length;for(let tt=0,at=A.length;tt<at;tt++){let lt=A[tt];U(lt,V),V+=lt.length}n.addGroup(it,s.length/3-it,1)}function U(it,V){let tt=it.length;for(;--tt>=0;){let at=tt,lt=tt-1;lt<0&&(lt=it.length-1);for(let dt=0,et=f+p*2;dt<et;dt++){let O=X*dt,H=X*(dt+1),L=V+at+O,j=V+lt+O,ft=V+lt+H,ct=V+at+H;K(L,j,ft,ct)}}}function I(it,V,tt){c.push(it),c.push(V),c.push(tt)}function Y(it,V,tt){st(it),st(V),st(tt);let at=s.length/3,lt=y.generateTopUV(n,s,at-3,at-2,at-1);ut(lt[0]),ut(lt[1]),ut(lt[2])}function K(it,V,tt,at){st(it),st(V),st(at),st(V),st(tt),st(at);let lt=s.length/3,dt=y.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);ut(dt[0]),ut(dt[1]),ut(dt[3]),ut(dt[1]),ut(dt[2]),ut(dt[3])}function st(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function ut(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ja[s.type]().fromJSON(s)),new i(n,t.options)}},_g={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new Tt(r,a),new Tt(o,c),new Tt(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],u=t[n*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new Tt(a,1-c),new Tt(l,1-u),new Tt(h,1-m),new Tt(g,1-x)]:[new Tt(o,1-c),new Tt(f,1-u),new Tt(d,1-m),new Tt(p,1-x)]}};function bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Si=class i extends vf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Be=class i extends te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],u=new Q,h=new Q,d=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let y=[],v=x/n,_=0;x===0&&a===0?_=.5/e:x===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),h.copy(u).normalize(),g.push(h.x,h.y,h.z),p.push(T+_,1-v),y.push(l++)}f.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let v=f[x][y+1],_=f[x][y],w=f[x+1][y],T=f[x+1][y+1];(x!==0||a>0)&&d.push(v,_,T),(x!==n-1||c<Math.PI)&&d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(g,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],f=new Q,u=new Q,h=new Q;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let g=m/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(g),u.y=(t+e*Math.cos(p))*Math.sin(g),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,p=(s+1)*(d-1)+m-1,x=(s+1)*(d-1)+m,y=(s+1)*d+m;a.push(g,p,y),a.push(p,x,y)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ti=class i extends te{constructor(t=new Ja(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Q,c=new Q,l=new Tt,f=new Q,u=[],h=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function g(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),y(),x()}function p(v){f=t.getPointAt(v/e,f);let _=a.normals[v],w=a.binormals[v];for(let T=0;T<=s;T++){let D=T/s*Math.PI*2,P=Math.sin(D),C=-Math.cos(D);c.x=C*_.x+P*w.x,c.y=C*_.y+P*w.y,c.z=C*_.z+P*w.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,u.push(o.x,o.y,o.z)}}function x(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let w=(s+1)*(v-1)+(_-1),T=(s+1)*v+(_-1),D=(s+1)*v+_,P=(s+1)*(v-1)+_;m.push(w,T,P),m.push(T,D,P)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)l.x=v/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var zs=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qa=class extends zs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ne=class extends Mi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ma(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bf=class extends Fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,o=2*e-n;break;case Hu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:a=t,c=2*n-e;break;case Hu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,p=g*m,x=-h*p+2*h*g-h*m,y=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*m+1,v=(-1-d)*p+(1.5+d)*g+.5*m,_=d*p-d*g;for(let w=0;w!==o;++w)r[w]=x*a[f+w]+y*a[l+w]+v*a[c+w]+_*a[u+w];return r}},Mf=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},Sf=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Mg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[h+m]||g!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Jl;var ks=class extends di{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ea;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends di{};Tf.prototype.ValueTypeName="color";var Af=class extends di{};Af.prototype.ValueTypeName="number";var Df=class extends Fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)Ye.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ya=class extends di{InterpolantFactoryMethodLinear(t){return new Df(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends di{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ea;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends di{};wf.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Cf=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},Sg=new Cf,ms=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Ef=class extends Error{constructor(t,e){super(t),this.response=e}},tc=class extends ms{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ka.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ni[t]!==void 0){Ni[t].push({onLoad:e,onProgress:n,onError:s});return}Ni[t]=[],Ni[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=Ni[t],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,g=0,p=new ReadableStream({start(x){y();function y(){u.read().then(({done:v,value:_})=>{if(v)x.close();else{g+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let T=0,D=f.length;T<D;T++){let P=f[T];P.onProgress&&P.onProgress(w)}x.enqueue(_),y()}},v=>{x.error(v)})}}});return new Response(p)}else throw new Ef(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ka.add(t,l);let f=Ni[t];delete Ni[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let f=Ni[t];if(f===void 0)throw this.manager.itemError(t),l;delete Ni[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Pf=class extends ms{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ka.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=go("img");function c(){f(),Ka.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){f(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Hr=class extends ms{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,a=new Pf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ec=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xs=class extends ec{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ll=new ce,Gh=new Q,Xh=new Q,Rf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lf=class extends Rf{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Lf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xf="\\[\\]\\.:\\/",Tg=new RegExp("["+Xf+"]","g"),Wf="[^"+Xf+"]",Ag="[^"+Xf.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",Wf),wg=/(WCOD+)?/.source.replace("WCOD",Ag),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wf),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wf),Pg=new RegExp("^"+Dg+wg+Cg+Eg+"$"),Rg=["material","materials","bones","map"],If=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=If;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Wh=new Tt,nc=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Ai=class{constructor(){this.type="ShapePath",this.color=new Rt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new zi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(x){let y=[];for(let v=0,_=x.length;v<_;v++){let w=x[v],T=new bi;T.curves=w.curves,y.push(T)}return y}function n(x,y){let v=y.length,_=!1;for(let w=v-1,T=0;T<v;w=T++){let D=y[w],P=y[T],C=P.x-D.x,b=P.y-D.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(D=y[T],C=-C,P=y[w],b=-b),x.y<D.y||x.y>P.y)continue;if(x.y===D.y){if(x.x===D.x)return!0}else{let A=b*(x.x-D.x)-C*(x.y-D.y);if(A===0)return!0;if(A<0)continue;_=!_}}else{if(x.y!==D.y)continue;if(P.x<=x.x&&x.x<=D.x||D.x<=x.x&&x.x<=P.x)return!0}}return _}let s=as.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c,l=[];if(r.length===1)return o=r[0],c=new bi,c.curves=o.curves,l.push(c),l;let f=!s(r[0].getPoints());f=t?!f:f;let u=[],h=[],d=[],m=0,g;h[m]=void 0,d[m]=[];for(let x=0,y=r.length;x<y;x++)o=r[x],g=o.getPoints(),a=s(g),a=t?!a:a,a?(!f&&h[m]&&m++,h[m]={s:new bi,p:g},h[m].s.curves=o.curves,f&&m++,d[m]=[]):d[m].push({h:o,p:g[0]});if(!h[0])return e(r);if(h.length>1){let x=!1,y=0;for(let v=0,_=h.length;v<_;v++)u[v]=[];for(let v=0,_=h.length;v<_;v++){let w=d[v];for(let T=0;T<w.length;T++){let D=w[T],P=!0;for(let C=0;C<h.length;C++)n(D.p,h[C].p)&&(v!==C&&y++,P?(P=!1,u[C].push(D)):x=!0);P&&u[v].push(D)}}y>0&&x===!1&&(d=u)}let p;for(let x=0,y=h.length;x<y;x++){c=h[x].s,l.push(c),p=d[x];for(let v=0,_=p.length;v<_;v++)c.holes.push(p[v].h)}return l}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Lg=Cn,ys=class i extends ms{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new tc(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(R,z){if(R.nodeType!==1)return;let U=_(R),I=!1,Y=null;switch(R.nodeName){case"svg":z=m(R,z);break;case"style":r(R);break;case"g":z=m(R,z);break;case"path":z=m(R,z),R.hasAttribute("d")&&(Y=s(R));break;case"rect":z=m(R,z),Y=c(R);break;case"polygon":z=m(R,z),Y=l(R);break;case"polyline":z=m(R,z),Y=f(R);break;case"circle":z=m(R,z),Y=u(R);break;case"ellipse":z=m(R,z),Y=h(R);break;case"line":z=m(R,z),Y=d(R);break;case"defs":I=!0;break;case"use":z=m(R,z);let ut=(R.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),it=R.viewportElement.getElementById(ut);it?n(it,z):console.warn("SVGLoader: 'use node' references non-existent node id: "+ut);break;default:}Y&&(z.fill!==void 0&&z.fill!=="none"&&Y.color.setStyle(z.fill,Lg),T(Y,E),F.push(Y),Y.userData={node:R,style:z});let K=R.childNodes;for(let st=0;st<K.length;st++){let ut=K[st];I&&ut.nodeName!=="style"&&ut.nodeName!=="defs"||n(ut,z)}U&&(G.pop(),G.length>0?E.copy(G[G.length-1]):E.identity())}function s(R){let z=new Ai,U=new Tt,I=new Tt,Y=new Tt,K=!0,st=!1,ut=R.getAttribute("d");if(ut===""||ut==="none")return null;let it=ut.match(/[a-df-z][^a-df-z]*/ig);for(let V=0,tt=it.length;V<tt;V++){let at=it[V],lt=at.charAt(0),dt=at.slice(1).trim();K===!0&&(st=!0,K=!1);let et;switch(lt){case"M":et=p(dt);for(let O=0,H=et.length;O<H;O+=2)U.x=et[O+0],U.y=et[O+1],I.x=U.x,I.y=U.y,O===0?z.moveTo(U.x,U.y):z.lineTo(U.x,U.y),O===0&&Y.copy(U);break;case"H":et=p(dt);for(let O=0,H=et.length;O<H;O++)U.x=et[O],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"V":et=p(dt);for(let O=0,H=et.length;O<H;O++)U.y=et[O],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"L":et=p(dt);for(let O=0,H=et.length;O<H;O+=2)U.x=et[O+0],U.y=et[O+1],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"C":et=p(dt);for(let O=0,H=et.length;O<H;O+=6)z.bezierCurveTo(et[O+0],et[O+1],et[O+2],et[O+3],et[O+4],et[O+5]),I.x=et[O+2],I.y=et[O+3],U.x=et[O+4],U.y=et[O+5],O===0&&st===!0&&Y.copy(U);break;case"S":et=p(dt);for(let O=0,H=et.length;O<H;O+=4)z.bezierCurveTo(g(U.x,I.x),g(U.y,I.y),et[O+0],et[O+1],et[O+2],et[O+3]),I.x=et[O+0],I.y=et[O+1],U.x=et[O+2],U.y=et[O+3],O===0&&st===!0&&Y.copy(U);break;case"Q":et=p(dt);for(let O=0,H=et.length;O<H;O+=4)z.quadraticCurveTo(et[O+0],et[O+1],et[O+2],et[O+3]),I.x=et[O+0],I.y=et[O+1],U.x=et[O+2],U.y=et[O+3],O===0&&st===!0&&Y.copy(U);break;case"T":et=p(dt);for(let O=0,H=et.length;O<H;O+=2){let L=g(U.x,I.x),j=g(U.y,I.y);z.quadraticCurveTo(L,j,et[O+0],et[O+1]),I.x=L,I.y=j,U.x=et[O+0],U.y=et[O+1],O===0&&st===!0&&Y.copy(U)}break;case"A":et=p(dt,[3,4],7);for(let O=0,H=et.length;O<H;O+=7){if(et[O+5]==U.x&&et[O+6]==U.y)continue;let L=U.clone();U.x=et[O+5],U.y=et[O+6],I.x=U.x,I.y=U.y,a(z,et[O],et[O+1],et[O+2],et[O+3],et[O+4],L,U),O===0&&st===!0&&Y.copy(U)}break;case"m":et=p(dt);for(let O=0,H=et.length;O<H;O+=2)U.x+=et[O+0],U.y+=et[O+1],I.x=U.x,I.y=U.y,O===0?z.moveTo(U.x,U.y):z.lineTo(U.x,U.y),O===0&&Y.copy(U);break;case"h":et=p(dt);for(let O=0,H=et.length;O<H;O++)U.x+=et[O],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"v":et=p(dt);for(let O=0,H=et.length;O<H;O++)U.y+=et[O],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"l":et=p(dt);for(let O=0,H=et.length;O<H;O+=2)U.x+=et[O+0],U.y+=et[O+1],I.x=U.x,I.y=U.y,z.lineTo(U.x,U.y),O===0&&st===!0&&Y.copy(U);break;case"c":et=p(dt);for(let O=0,H=et.length;O<H;O+=6)z.bezierCurveTo(U.x+et[O+0],U.y+et[O+1],U.x+et[O+2],U.y+et[O+3],U.x+et[O+4],U.y+et[O+5]),I.x=U.x+et[O+2],I.y=U.y+et[O+3],U.x+=et[O+4],U.y+=et[O+5],O===0&&st===!0&&Y.copy(U);break;case"s":et=p(dt);for(let O=0,H=et.length;O<H;O+=4)z.bezierCurveTo(g(U.x,I.x),g(U.y,I.y),U.x+et[O+0],U.y+et[O+1],U.x+et[O+2],U.y+et[O+3]),I.x=U.x+et[O+0],I.y=U.y+et[O+1],U.x+=et[O+2],U.y+=et[O+3],O===0&&st===!0&&Y.copy(U);break;case"q":et=p(dt);for(let O=0,H=et.length;O<H;O+=4)z.quadraticCurveTo(U.x+et[O+0],U.y+et[O+1],U.x+et[O+2],U.y+et[O+3]),I.x=U.x+et[O+0],I.y=U.y+et[O+1],U.x+=et[O+2],U.y+=et[O+3],O===0&&st===!0&&Y.copy(U);break;case"t":et=p(dt);for(let O=0,H=et.length;O<H;O+=2){let L=g(U.x,I.x),j=g(U.y,I.y);z.quadraticCurveTo(L,j,U.x+et[O+0],U.y+et[O+1]),I.x=L,I.y=j,U.x=U.x+et[O+0],U.y=U.y+et[O+1],O===0&&st===!0&&Y.copy(U)}break;case"a":et=p(dt,[3,4],7);for(let O=0,H=et.length;O<H;O+=7){if(et[O+5]==0&&et[O+6]==0)continue;let L=U.clone();U.x+=et[O+5],U.y+=et[O+6],I.x=U.x,I.y=U.y,a(z,et[O],et[O+1],et[O+2],et[O+3],et[O+4],L,U),O===0&&st===!0&&Y.copy(U)}break;case"Z":case"z":z.currentPath.autoClose=!0,z.currentPath.curves.length>0&&(U.copy(Y),z.currentPath.currentPoint.copy(U),K=!0);break;default:console.warn(at)}st=!1}return z}function r(R){if(!(!R.sheet||!R.sheet.cssRules||!R.sheet.cssRules.length))for(let z=0;z<R.sheet.cssRules.length;z++){let U=R.sheet.cssRules[z];if(U.type!==1)continue;let I=U.selectorText.split(/,/gm).filter(Boolean).map(Y=>Y.trim());for(let Y=0;Y<I.length;Y++){let K=Object.fromEntries(Object.entries(U.style).filter(([,st])=>st!==""));k[I[Y]]=Object.assign(k[I[Y]]||{},K)}}}function a(R,z,U,I,Y,K,st,ut){if(z==0||U==0){R.lineTo(ut.x,ut.y);return}I=I*Math.PI/180,z=Math.abs(z),U=Math.abs(U);let it=(st.x-ut.x)/2,V=(st.y-ut.y)/2,tt=Math.cos(I)*it+Math.sin(I)*V,at=-Math.sin(I)*it+Math.cos(I)*V,lt=z*z,dt=U*U,et=tt*tt,O=at*at,H=et/lt+O/dt;if(H>1){let ot=Math.sqrt(H);z=ot*z,U=ot*U,lt=z*z,dt=U*U}let L=lt*O+dt*et,j=(lt*dt-L)/L,ft=Math.sqrt(Math.max(0,j));Y===K&&(ft=-ft);let ct=ft*z*at/U,mt=-ft*U*tt/z,wt=Math.cos(I)*ct-Math.sin(I)*mt+(st.x+ut.x)/2,Dt=Math.sin(I)*ct+Math.cos(I)*mt+(st.y+ut.y)/2,At=o(1,0,(tt-ct)/z,(at-mt)/U),ht=o((tt-ct)/z,(at-mt)/U,(-tt-ct)/z,(-at-mt)/U)%(Math.PI*2);R.currentPath.absellipse(wt,Dt,z,U,At,At+ht,K===0,I)}function o(R,z,U,I){let Y=R*U+z*I,K=Math.sqrt(R*R+z*z)*Math.sqrt(U*U+I*I),st=Math.acos(Math.max(-1,Math.min(1,Y/K)));return R*I-z*U<0&&(st=-st),st}function c(R){let z=v(R.getAttribute("x")||0),U=v(R.getAttribute("y")||0),I=v(R.getAttribute("rx")||R.getAttribute("ry")||0),Y=v(R.getAttribute("ry")||R.getAttribute("rx")||0),K=v(R.getAttribute("width")),st=v(R.getAttribute("height")),ut=1-.551915024494,it=new Ai;return it.moveTo(z+I,U),it.lineTo(z+K-I,U),(I!==0||Y!==0)&&it.bezierCurveTo(z+K-I*ut,U,z+K,U+Y*ut,z+K,U+Y),it.lineTo(z+K,U+st-Y),(I!==0||Y!==0)&&it.bezierCurveTo(z+K,U+st-Y*ut,z+K-I*ut,U+st,z+K-I,U+st),it.lineTo(z+I,U+st),(I!==0||Y!==0)&&it.bezierCurveTo(z+I*ut,U+st,z,U+st-Y*ut,z,U+st-Y),it.lineTo(z,U+Y),(I!==0||Y!==0)&&it.bezierCurveTo(z,U+Y*ut,z+I*ut,U,z+I,U),it}function l(R){function z(K,st,ut){let it=v(st),V=v(ut);Y===0?I.moveTo(it,V):I.lineTo(it,V),Y++}let U=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,I=new Ai,Y=0;return R.getAttribute("points").replace(U,z),I.currentPath.autoClose=!0,I}function f(R){function z(K,st,ut){let it=v(st),V=v(ut);Y===0?I.moveTo(it,V):I.lineTo(it,V),Y++}let U=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,I=new Ai,Y=0;return R.getAttribute("points").replace(U,z),I.currentPath.autoClose=!1,I}function u(R){let z=v(R.getAttribute("cx")||0),U=v(R.getAttribute("cy")||0),I=v(R.getAttribute("r")||0),Y=new zi;Y.absarc(z,U,I,0,Math.PI*2);let K=new Ai;return K.subPaths.push(Y),K}function h(R){let z=v(R.getAttribute("cx")||0),U=v(R.getAttribute("cy")||0),I=v(R.getAttribute("rx")||0),Y=v(R.getAttribute("ry")||0),K=new zi;K.absellipse(z,U,I,Y,0,Math.PI*2);let st=new Ai;return st.subPaths.push(K),st}function d(R){let z=v(R.getAttribute("x1")||0),U=v(R.getAttribute("y1")||0),I=v(R.getAttribute("x2")||0),Y=v(R.getAttribute("y2")||0),K=new Ai;return K.moveTo(z,U),K.lineTo(I,Y),K.currentPath.autoClose=!1,K}function m(R,z){z=Object.assign({},z);let U={};if(R.hasAttribute("class")){let st=R.getAttribute("class").split(/\s/).filter(Boolean).map(ut=>ut.trim());for(let ut=0;ut<st.length;ut++)U=Object.assign(U,k["."+st[ut]])}R.hasAttribute("id")&&(U=Object.assign(U,k["#"+R.getAttribute("id")]));function I(st,ut,it){it===void 0&&(it=function(tt){return tt.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),tt}),R.hasAttribute(st)&&(z[ut]=it(R.getAttribute(st))),U[st]&&(z[ut]=it(U[st])),R.style&&R.style[st]!==""&&(z[ut]=it(R.style[st]))}function Y(st){return Math.max(0,Math.min(1,v(st)))}function K(st){return Math.max(0,v(st))}return I("fill","fill"),I("fill-opacity","fillOpacity",Y),I("fill-rule","fillRule"),I("opacity","opacity",Y),I("stroke","stroke"),I("stroke-opacity","strokeOpacity",Y),I("stroke-width","strokeWidth",K),I("stroke-linejoin","strokeLineJoin"),I("stroke-linecap","strokeLineCap"),I("stroke-miterlimit","strokeMiterLimit",K),I("visibility","visibility"),z}function g(R,z){return R-(z-R)}function p(R,z,U){if(typeof R!="string")throw new TypeError("Invalid input: "+typeof R);let I={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},Y=0,K=1,st=2,ut=3,it=Y,V=!0,tt="",at="",lt=[];function dt(L,j,ft){let ct=new SyntaxError('Unexpected character "'+L+'" at index '+j+".");throw ct.partial=ft,ct}function et(){tt!==""&&(at===""?lt.push(Number(tt)):lt.push(Number(tt)*Math.pow(10,Number(at)))),tt="",at=""}let O,H=R.length;for(let L=0;L<H;L++){if(O=R[L],Array.isArray(z)&&z.includes(lt.length%U)&&I.FLAGS.test(O)){it=K,tt=O,et();continue}if(it===Y){if(I.WHITESPACE.test(O))continue;if(I.DIGIT.test(O)||I.SIGN.test(O)){it=K,tt=O;continue}if(I.POINT.test(O)){it=st,tt=O;continue}I.COMMA.test(O)&&(V&&dt(O,L,lt),V=!0)}if(it===K){if(I.DIGIT.test(O)){tt+=O;continue}if(I.POINT.test(O)){tt+=O,it=st;continue}if(I.EXP.test(O)){it=ut;continue}I.SIGN.test(O)&&tt.length===1&&I.SIGN.test(tt[0])&&dt(O,L,lt)}if(it===st){if(I.DIGIT.test(O)){tt+=O;continue}if(I.EXP.test(O)){it=ut;continue}I.POINT.test(O)&&tt[tt.length-1]==="."&&dt(O,L,lt)}if(it===ut){if(I.DIGIT.test(O)){at+=O;continue}if(I.SIGN.test(O)){if(at===""){at+=O;continue}at.length===1&&I.SIGN.test(at)&&dt(O,L,lt)}}I.WHITESPACE.test(O)?(et(),it=Y,V=!1):I.COMMA.test(O)?(et(),it=Y,V=!0):I.SIGN.test(O)?(et(),it=K,tt=O):I.POINT.test(O)?(et(),it=st,tt=O):dt(O,L,lt)}return et(),lt}let x=["mm","cm","in","pt","pc","px"],y={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(R){let z="px";if(typeof R=="string"||R instanceof String)for(let I=0,Y=x.length;I<Y;I++){let K=x[I];if(R.endsWith(K)){z=K,R=R.substring(0,R.length-K.length);break}}let U;return z==="px"&&e.defaultUnit!=="px"?U=y.in[e.defaultUnit]/e.defaultDPI:(U=y[z][e.defaultUnit],U<0&&(U=y[z].in*e.defaultDPI)),U*parseFloat(R)}function _(R){if(!(R.hasAttribute("transform")||R.nodeName==="use"&&(R.hasAttribute("x")||R.hasAttribute("y"))))return null;let z=w(R);return G.length>0&&z.premultiply(G[G.length-1]),E.copy(z),G.push(z),z}function w(R){let z=new se,U=$;if(R.nodeName==="use"&&(R.hasAttribute("x")||R.hasAttribute("y"))){let I=v(R.getAttribute("x")),Y=v(R.getAttribute("y"));z.translate(I,Y)}if(R.hasAttribute("transform")){let I=R.getAttribute("transform").split(")");for(let Y=I.length-1;Y>=0;Y--){let K=I[Y].trim();if(K==="")continue;let st=K.indexOf("("),ut=K.length;if(st>0&&st<ut){let it=K.slice(0,st),V=p(K.slice(st+1));switch(U.identity(),it){case"translate":if(V.length>=1){let tt=V[0],at=0;V.length>=2&&(at=V[1]),U.translate(tt,at)}break;case"rotate":if(V.length>=1){let tt=0,at=0,lt=0;tt=V[0]*Math.PI/180,V.length>=3&&(at=V[1],lt=V[2]),X.makeTranslation(-at,-lt),Z.makeRotation(tt),W.multiplyMatrices(Z,X),X.makeTranslation(at,lt),U.multiplyMatrices(X,W)}break;case"scale":if(V.length>=1){let tt=V[0],at=tt;V.length>=2&&(at=V[1]),U.scale(tt,at)}break;case"skewX":V.length===1&&U.set(1,Math.tan(V[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":V.length===1&&U.set(1,0,0,Math.tan(V[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":V.length===6&&U.set(V[0],V[2],V[4],V[1],V[3],V[5],0,0,1);break}}z.premultiply(U)}}return z}function T(R,z){function U(st){M.set(st.x,st.y,1).applyMatrix3(z),st.set(M.x,M.y)}function I(st){let ut=st.xRadius,it=st.yRadius,V=Math.cos(st.aRotation),tt=Math.sin(st.aRotation),at=new Q(ut*V,ut*tt,0),lt=new Q(-it*tt,it*V,0),dt=at.applyMatrix3(z),et=lt.applyMatrix3(z),O=$.set(dt.x,et.x,0,dt.y,et.y,0,0,0,1),H=X.copy(O).invert(),ft=Z.copy(H).transpose().multiply(H).elements,ct=A(ft[0],ft[1],ft[4]),mt=Math.sqrt(ct.rt1),wt=Math.sqrt(ct.rt2);if(st.xRadius=1/mt,st.yRadius=1/wt,st.aRotation=Math.atan2(ct.sn,ct.cs),!((st.aEndAngle-st.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let At=X.set(mt,0,0,0,wt,0,0,0,1),ht=Z.set(ct.cs,ct.sn,0,-ct.sn,ct.cs,0,0,0,1),ot=At.multiply(ht).multiply(O),gt=rt=>{let{x:yt,y:vt}=new Q(Math.cos(rt),Math.sin(rt),0).applyMatrix3(ot);return Math.atan2(vt,yt)};st.aStartAngle=gt(st.aStartAngle),st.aEndAngle=gt(st.aEndAngle),D(z)&&(st.aClockwise=!st.aClockwise)}}function Y(st){let ut=C(z),it=b(z);st.xRadius*=ut,st.yRadius*=it;let V=ut>Number.EPSILON?Math.atan2(z.elements[1],z.elements[0]):Math.atan2(-z.elements[3],z.elements[4]);st.aRotation+=V,D(z)&&(st.aStartAngle*=-1,st.aEndAngle*=-1,st.aClockwise=!st.aClockwise)}let K=R.subPaths;for(let st=0,ut=K.length;st<ut;st++){let V=K[st].curves;for(let tt=0;tt<V.length;tt++){let at=V[tt];at.isLineCurve?(U(at.v1),U(at.v2)):at.isCubicBezierCurve?(U(at.v0),U(at.v1),U(at.v2),U(at.v3)):at.isQuadraticBezierCurve?(U(at.v0),U(at.v1),U(at.v2)):at.isEllipseCurve&&(J.set(at.aX,at.aY),U(J),at.aX=J.x,at.aY=J.y,P(z)?I(at):Y(at))}}}function D(R){let z=R.elements;return z[0]*z[4]-z[1]*z[3]<0}function P(R){let z=R.elements,U=z[0]*z[3]+z[1]*z[4];if(U===0)return!1;let I=C(R),Y=b(R);return Math.abs(U/(I*Y))>Number.EPSILON}function C(R){let z=R.elements;return Math.sqrt(z[0]*z[0]+z[1]*z[1])}function b(R){let z=R.elements;return Math.sqrt(z[3]*z[3]+z[4]*z[4])}function A(R,z,U){let I,Y,K,st,ut,it=R+U,V=R-U,tt=Math.sqrt(V*V+4*z*z);return it>0?(I=.5*(it+tt),ut=1/I,Y=R*ut*U-z*ut*z):it<0?Y=.5*(it-tt):(I=.5*tt,Y=-.5*tt),V>0?K=V+tt:K=V-tt,Math.abs(K)>2*Math.abs(z)?(ut=-2*z/K,st=1/Math.sqrt(1+ut*ut),K=ut*st):Math.abs(z)===0?(K=1,st=0):(ut=-.5*K/z,K=1/Math.sqrt(1+ut*ut),st=ut*K),V>0&&(ut=K,K=-st,st=ut),{rt1:I,rt2:Y,cs:K,sn:st}}let F=[],k={},G=[],$=new se,X=new se,Z=new se,W=new se,J=new Tt,M=new Q,E=new se,B=new DOMParser().parseFromString(t,"image/svg+xml");return n(B.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:F,xml:B.documentElement}}static createShapes(t){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},s={loc:n.ORIGIN,t:0};function r(g,p,x,y){let v=g.x,_=p.x,w=x.x,T=y.x,D=g.y,P=p.y,C=x.y,b=y.y,A=(T-w)*(D-C)-(b-C)*(v-w),F=(_-v)*(D-C)-(P-D)*(v-w),k=(b-C)*(_-v)-(T-w)*(P-D),G=A/k,$=F/k;if(k===0&&A!==0||G<=0||G>=1||$<0||$>1)return null;if(A===0&&k===0){for(let X=0;X<2;X++)if(a(X===0?x:y,g,p),s.loc==n.ORIGIN){let Z=X===0?x:y;return{x:Z.x,y:Z.y,t:s.t}}else if(s.loc==n.BETWEEN){let Z=+(v+s.t*(_-v)).toPrecision(10),W=+(D+s.t*(P-D)).toPrecision(10);return{x:Z,y:W,t:s.t}}return null}else{for(let W=0;W<2;W++)if(a(W===0?x:y,g,p),s.loc==n.ORIGIN){let J=W===0?x:y;return{x:J.x,y:J.y,t:s.t}}let X=+(v+G*(_-v)).toPrecision(10),Z=+(D+G*(P-D)).toPrecision(10);return{x:X,y:Z,t:G}}}function a(g,p,x){let y=x.x-p.x,v=x.y-p.y,_=g.x-p.x,w=g.y-p.y,T=y*w-_*v;if(g.x===p.x&&g.y===p.y){s.loc=n.ORIGIN,s.t=0;return}if(g.x===x.x&&g.y===x.y){s.loc=n.DESTINATION,s.t=1;return}if(T<-Number.EPSILON){s.loc=n.LEFT;return}if(T>Number.EPSILON){s.loc=n.RIGHT;return}if(y*_<0||v*w<0){s.loc=n.BEHIND;return}if(Math.sqrt(y*y+v*v)<Math.sqrt(_*_+w*w)){s.loc=n.BEYOND;return}let D;y!==0?D=_/y:D=w/v,s.loc=n.BETWEEN,s.t=D}function o(g,p){let x=[],y=[];for(let v=1;v<g.length;v++){let _=g[v-1],w=g[v];for(let T=1;T<p.length;T++){let D=p[T-1],P=p[T],C=r(_,w,D,P);C!==null&&x.find(b=>b.t<=C.t+Number.EPSILON&&b.t>=C.t-Number.EPSILON)===void 0&&(x.push(C),y.push(new Tt(C.x,C.y)))}}return y}function c(g,p,x){let y=new Tt;p.getCenter(y);let v=[];return x.forEach(_=>{_.boundingBox.containsPoint(y)&&o(g,_.points).forEach(T=>{v.push({identifier:_.identifier,isCW:_.isCW,point:T})})}),v.sort((_,w)=>_.point.x-w.point.x),v}function l(g,p,x,y,v){(v==null||v==="")&&(v="nonzero");let _=new Tt;g.boundingBox.getCenter(_);let w=[new Tt(x,_.y),new Tt(y,_.y)],T=c(w,g.boundingBox,p);T.sort((F,k)=>F.point.x-k.point.x);let D=[],P=[];T.forEach(F=>{F.identifier===g.identifier?D.push(F):P.push(F)});let C=D[0].point.x,b=[],A=0;for(;A<P.length&&P[A].point.x<C;)b.length>0&&b[b.length-1]===P[A].identifier?b.pop():b.push(P[A].identifier),A++;if(b.push(g.identifier),v==="evenodd"){let F=b.length%2===0,k=b[b.length-2];return{identifier:g.identifier,isHole:F,for:k}}else if(v==="nonzero"){let F=!0,k=null,G=null;for(let $=0;$<b.length;$++){let X=b[$];F?(G=p[X].isCW,F=!1,k=X):G!==p[X].isCW&&(G=p[X].isCW,F=!0)}return{identifier:g.identifier,isHole:F,for:k}}else console.warn('fill-rule: "'+v+'" is currently not implemented.')}let f=999999999,u=-999999999,h=t.subPaths.map(g=>{let p=g.getPoints(),x=-999999999,y=999999999,v=-999999999,_=999999999;for(let w=0;w<p.length;w++){let T=p[w];T.y>x&&(x=T.y),T.y<y&&(y=T.y),T.x>v&&(v=T.x),T.x<_&&(_=T.x)}return u<=v&&(u=v+1),f>=_&&(f=_-1),{curves:g.curves,points:p,isCW:as.isClockWise(p),identifier:-1,boundingBox:new nc(new Tt(_,y),new Tt(v,x))}});h=h.filter(g=>g.points.length>1);for(let g=0;g<h.length;g++)h[g].identifier=g;let d=h.map(g=>l(g,h,f,u,t.userData?t.userData.style.fillRule:void 0)),m=[];return h.forEach(g=>{if(!d[g.identifier].isHole){let x=new bi;x.curves=g.curves,d.filter(v=>v.isHole&&v.for===g.identifier).forEach(v=>{let _=h[v.identifier],w=new zi;w.curves=_.curves,x.holes.push(w)}),m.push(x)}}),m}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let c=new te;return c.setAttribute("position",new Ft(r,3)),c.setAttribute("normal",new Ft(a,3)),c.setAttribute("uv",new Ft(o,2)),c}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,c){let l=new Tt,f=new Tt,u=new Tt,h=new Tt,d=new Tt,m=new Tt,g=new Tt,p=new Tt,x=new Tt,y=new Tt,v=new Tt,_=new Tt,w=new Tt,T=new Tt,D=new Tt,P=new Tt,C=new Tt;n=n!==void 0?n:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,t=V(t);let b=t.length;if(b<2)return 0;let A=t[0].equals(t[b-1]),F,k=t[0],G,$=e.strokeWidth/2,X=1/(b-1),Z=0,W,J,M,E,B=!1,N=0,R=c*3,z=c*2;U(t[0],t[1],l).multiplyScalar($),p.copy(t[0]).sub(l),x.copy(t[0]).add(l),y.copy(p),v.copy(x);for(let tt=1;tt<b;tt++){F=t[tt],tt===b-1?A?G=t[1]:G=void 0:G=t[tt+1];let at=l;if(U(k,F,at),u.copy(at).multiplyScalar($),_.copy(F).sub(u),w.copy(F).add(u),W=Z+X,J=!1,G!==void 0){U(F,G,f),u.copy(f).multiplyScalar($),T.copy(F).sub(u),D.copy(F).add(u),M=!0,u.subVectors(G,k),at.dot(u)<0&&(M=!1),tt===1&&(B=M),u.subVectors(G,F),u.normalize();let lt=Math.abs(at.dot(u));if(lt>Number.EPSILON){let dt=$/lt;u.multiplyScalar(-dt),h.subVectors(F,k),d.copy(h).setLength(dt).add(u),P.copy(d).negate();let et=d.length(),O=h.length();h.divideScalar(O),m.subVectors(G,F);let H=m.length();switch(m.divideScalar(H),h.dot(P)<O&&m.dot(P)<H&&(J=!0),C.copy(d).add(F),P.add(F),E=!1,J?M?(D.copy(P),w.copy(P)):(T.copy(P),_.copy(P)):K(),e.strokeLineJoin){case"bevel":st(M,J,W);break;case"round":ut(M,J),M?Y(F,_,T,W,0):Y(F,D,w,W,1);break;default:let L=$*e.strokeMiterLimit/et;if(L<1)if(e.strokeLineJoin!=="miter-clip"){st(M,J,W);break}else ut(M,J),M?(m.subVectors(C,_).multiplyScalar(L).add(_),g.subVectors(C,T).multiplyScalar(L).add(T),I(_,W,0),I(m,W,0),I(F,W,.5),I(F,W,.5),I(m,W,0),I(g,W,0),I(F,W,.5),I(g,W,0),I(T,W,0)):(m.subVectors(C,w).multiplyScalar(L).add(w),g.subVectors(C,D).multiplyScalar(L).add(D),I(w,W,1),I(m,W,1),I(F,W,.5),I(F,W,.5),I(m,W,1),I(g,W,1),I(F,W,.5),I(g,W,1),I(D,W,1));else J?(M?(I(x,Z,1),I(p,Z,0),I(C,W,0),I(x,Z,1),I(C,W,0),I(P,W,1)):(I(x,Z,1),I(p,Z,0),I(C,W,1),I(p,Z,0),I(P,W,0),I(C,W,1)),M?T.copy(C):D.copy(C)):M?(I(_,W,0),I(C,W,0),I(F,W,.5),I(F,W,.5),I(C,W,0),I(T,W,0)):(I(w,W,1),I(C,W,1),I(F,W,.5),I(F,W,.5),I(C,W,1),I(D,W,1)),E=!0;break}}else K()}else K();!A&&tt===b-1&&it(t[0],y,v,M,!0,Z),Z=W,k=F,p.copy(T),x.copy(D)}if(!A)it(F,_,w,M,!1,W);else if(J&&r){let tt=C,at=P;B!==M&&(tt=P,at=C),M?(E||B)&&(at.toArray(r,0),at.toArray(r,9),E&&tt.toArray(r,3)):(E||!B)&&(at.toArray(r,3),at.toArray(r,9),E&&tt.toArray(r,0))}return N;function U(tt,at,lt){return lt.subVectors(at,tt),lt.set(-lt.y,lt.x).normalize()}function I(tt,at,lt){r&&(r[R]=tt.x,r[R+1]=tt.y,r[R+2]=0,a&&(a[R]=0,a[R+1]=0,a[R+2]=1),R+=3,o&&(o[z]=at,o[z+1]=lt,z+=2)),N+=3}function Y(tt,at,lt,dt,et){l.copy(at).sub(tt).normalize(),f.copy(lt).sub(tt).normalize();let O=Math.PI,H=l.dot(f);Math.abs(H)<1&&(O=Math.abs(Math.acos(H))),O/=n,u.copy(at);for(let L=0,j=n-1;L<j;L++)h.copy(u).rotateAround(tt,O),I(u,dt,et),I(h,dt,et),I(tt,dt,.5),u.copy(h);I(h,dt,et),I(lt,dt,et),I(tt,dt,.5)}function K(){I(x,Z,1),I(p,Z,0),I(_,W,0),I(x,Z,1),I(_,W,0),I(w,W,1)}function st(tt,at,lt){at?tt?(I(x,Z,1),I(p,Z,0),I(_,W,0),I(x,Z,1),I(_,W,0),I(P,W,1),I(_,lt,0),I(T,lt,0),I(P,lt,.5)):(I(x,Z,1),I(p,Z,0),I(w,W,1),I(p,Z,0),I(P,W,0),I(w,W,1),I(w,lt,1),I(P,lt,0),I(D,lt,1)):tt?(I(_,lt,0),I(T,lt,0),I(F,lt,.5)):(I(w,lt,1),I(D,lt,0),I(F,lt,.5))}function ut(tt,at){at&&(tt?(I(x,Z,1),I(p,Z,0),I(_,W,0),I(x,Z,1),I(_,W,0),I(P,W,1),I(_,Z,0),I(F,W,.5),I(P,W,1),I(F,W,.5),I(T,Z,0),I(P,W,1)):(I(x,Z,1),I(p,Z,0),I(w,W,1),I(p,Z,0),I(P,W,0),I(w,W,1),I(w,Z,1),I(P,W,0),I(F,W,.5),I(F,W,.5),I(P,W,0),I(D,Z,1)))}function it(tt,at,lt,dt,et,O){switch(e.strokeLineCap){case"round":et?Y(tt,lt,at,O,.5):Y(tt,at,lt,O,.5);break;case"square":if(et)l.subVectors(at,tt),f.set(l.y,-l.x),u.addVectors(l,f).add(tt),h.subVectors(f,l).add(tt),dt?(u.toArray(r,3),h.toArray(r,0),h.toArray(r,9)):(u.toArray(r,3),o[7]===1?h.toArray(r,9):u.toArray(r,9),h.toArray(r,0));else{l.subVectors(lt,tt),f.set(l.y,-l.x),u.addVectors(l,f).add(tt),h.subVectors(f,l).add(tt);let H=r.length;dt?(u.toArray(r,H-3),h.toArray(r,H-6),h.toArray(r,H-12)):(h.toArray(r,H-6),u.toArray(r,H-3),h.toArray(r,H-12))}break;default:break}}function V(tt){let at=!1;for(let dt=1,et=tt.length-1;dt<et;dt++)if(tt[dt].distanceTo(tt[dt+1])<s){at=!0;break}if(!at)return tt;let lt=[];lt.push(tt[0]);for(let dt=1,et=tt.length-1;dt<et;dt++)tt[dt].distanceTo(tt[dt+1])>=s&&lt.push(tt[dt]);return lt.push(tt[tt.length-1]),lt}}};function zn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new te,l=0;for(let f=0;f<i.length;++f){let u=i[f],h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0,u=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+f);f+=i[h].attributes.position.count}c.setIndex(u)}for(let f in r){let u=md(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){let d=[];for(let g=0;g<a[f].length;++g)d.push(a[f][g][h]);let m=md(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function md(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let f=i[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new ue(a,e,n),c=0;for(let l=0;l<i.length;++l){let f=i[l];if(f.isInterleavedBufferAttribute){let u=c/e;for(let h=0,d=f.count;h<d;h++)for(let m=0;m<e;m++){let g=f.getComponent(h,m);o.setComponent(h+u,m,g)}}else a.set(f.array,c);c+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var wi="#15294b",pn="#ffbd26",ei="#fff399",Ci="#d56818",_s="#ff5234",gd="#ab1d41",Co="#006691",fc="#009575",Ig="#67dc75",ki="#3bd5e7",kn="#fffbe0",xd="#482679",qf="#a36cef",nn=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0Z`,Vi=(i,t,e,n,s=4,r=0)=>Array.from({length:2*s},(a,o)=>{let c=r+Math.PI*o/s,l=o%2?n:e;return(o?"L":"M")+[i+Math.cos(c)*l,t+Math.sin(c)*l].map(f=>+f.toFixed(2)).join(" ")}).join("")+"Z",lc=(i,t)=>[[nn(i,t,5),wi],[nn(i+1.6,t-2,1.9),kn]],$f=[[Vi(50,50,48,29,12),pn,2.4],[nn(50,50,30),Ci],[nn(50,50,26),ei],["M30 46C34 24 68 20 72 46Q64 26 44 38C24 51 51 77 60 51Q61 38 47 45Q39 57 53 53C43 66 29 44 47 40C72 33 72 73 47 72Q24 68 30 46",Ci]],vd=[["M44 76L7 53L20 50L9 28L32 36L29 21L39 26L52 3L64 25L75 18L69 38L93 30L81 51L95 55L61 76L63 88L51 81L37 96L33 91Z",_s,3],["M44 76L12 54L39 62L34 44L51 68L54 11L60 32L71 23L64 51L88 35L57 73L60 84L48 76Z",Ci],["M52 13L55 52L69 38L55 61L72 56L52 70L38 92L46 71L25 48L47 63Z",ei]],Ug=[["M34 14Q50-6 66 14L60 28H40Z",pn,3],[nn(50,56,36),pn,3],["M16 52Q56 93 83 46Q83 81 53 91Q19 89 16 52",Ci],["M22 48Q26 26 56 26Q33 33 34 48Z",ei],["M11 49Q45 57 89 49L90 59Q53 68 10 59Z",pn,3],[nn(50,74,7),wi],["M47 75L45 92H55L53 75Z",wi],["M50 24Q7-6 10 32L37 24L24 40L42 36L50 24L60 40L76 40L64 23L90 33Q94-6 50 24",_s,3],[nn(50,22,10),gd,2],[nn(48,19,6),_s]],Bg=[[Vi(50,50,50,26,6),fc,2],...Array.from({length:5},(i,t)=>[nn(50+24*Math.sin(t*1.257),50-24*Math.cos(t*1.257),19),t%2?"#ff8b89":"#ff5e80",2]),[Vi(50,50,26,12,10),kn],[nn(50,50,13),pn,2],[nn(46,45,5),ei]],yd={hiver:[[Vi(50,50,49,22,6),ki,3],[Vi(50,50,39,12,6),kn],[nn(50,50,13),Co],["M50 39L60 49L50 61L41 49Z",ki]],carnaval:[["M42 86Q-4 56 12 23Q44 32 49 75Q40 9 73 5Q83 44 51 77Q87 26 93 43Q89 71 50 88Z",qf,3],["M46 81Q34 34 63 13Q71 38 52 67L68 55Z",ki],["M48 82L22 38L42 60L59 29L51 70L81 52L59 84Z",ei],[nn(45,81,13),pn,3],[nn(46,80,7),_s]],printemps:Bg,oeufs:[["M50 5C77 5 113 98 50 96C-15 93 24 4 50 5","#ff8ab6",3],["M20 46L34 54L51 39L68 54L80 46L83 67L68 74L51 60L35 75L17 66Z",kn],["M20 52L35 60L51 45L67 60L81 52L82 61L68 69L51 55L35 69L18 60Z",ki],[nn(44,23,7),kn],[nn(50,78,6),pn]],automne:vd,ete:$f,noel:Ug,halloween:[["M41 25L57 7L70 10L53 20L56 30Z",fc,3],["M50 25C98 7 110 86 66 87Q50 96 32 87C-8 92-4 7 50 25","#ff8422",3],["M45 25Q13 59 42 87Q-3 52 45 25M59 24Q96 51 60 88Q84 53 59 24",Ci],["M15 49L33 39L41 54Z M58 54L69 38L84 48Z M23 61L41 66L41 71L51 71L51 66L80 61Q48 97 23 61Z",wi]],lanternes:[["M42 28V12Q50-3 58 12V28Z",pn,3],["M32 79L20 32L50 19L80 32L68 79Z",ei,4],["M32 76L26 35L37 33L44 76M60 76L65 32L74 35L67 75",pn],["M15 34L38 16H62L85 34ZM23 77H77L66 86H55L50 98L45 86H34Z",Ci,3],[Vi(50,53,18,6),kn]]},uc={dauphin:[["M7 86Q36 86 34 65Q30 49 15 46Q24 38 36 42Q41 29 28 17Q49 12 57 29C74 25 78 35 89 35C102 35 98 46 83 49Q70 63 58 63L45 86Z",ki,3],["M12 85Q51 76 41 50L32 45L49 45Q59 37 75 38L66 47Q37 58 48 84Z",Co],["M36 85Q44 55 68 50L88 43Q73 61 55 62L42 86Z",kn],["M54 55Q34 61 48 79L65 57",ki,2],["M39 37Q64 16 79 36Q59 30 39 37",kn],...lc(71,41)],"proue-dragon":[["M8 85Q48 61 14 53L32 43L12 24L38 26L53 8L61 23Q76 20 79 36Q97 32 96 49L85 59L59 56L53 85Z",qf,3],["M40 43L19 28L43 31L52 17L51 33Q38 48 52 61L38 85L19 83L39 71L24 53Z",xd],["M35 32Q8 31 10 14L45 25M48 26L45 7L61 23",pn,2],["M34 86L48 60Q62 44 80 46L93 43Q93 58 78 58L60 53L53 86Z",ei],["M53 45Q32 47 33 31Q51 30 53 45",_s,2],...lc(67,36),[nn(87,44,2),wi],["M66 51Q75 54 84 51Q76 59 66 51",xd]],"proue-hippocampe":[["M24 88Q7 80 11 67Q17 52 30 57C49 63 24 84 24 68Q18 79 35 76Q54 69 36 52L22 44L33 35L21 23L37 21L41 6L53 17L67 6L68 20Q78 22 77 37L95 44L91 54L63 49Q56 51 65 64Q70 77 55 88Z",pn,3],["M37 78Q51 73 41 53Q25 37 51 21Q37 39 49 52Q63 73 37 78",Ci],["M55 38L91 48L64 46Q52 53 63 70L53 83L55 63Z",ei],["M34 52L13 43L10 23Q33 34 34 52",ki,2],...lc(62,31),[nn(86,47,2),Ci]],"proue-phoque":[["M8 87Q26 81 18 62L36 68Q39 63 37 49Q28 21 55 15Q78 11 84 33Q104 42 83 51Q69 53 67 72Q66 81 54 87Z",kn,3],["M14 86L30 81L22 68L37 72Q51 57 39 42Q55 62 77 54Q61 65 55 87Z","#8fc5e1"],["M48 56Q35 54 31 76Q44 79 55 62",kn,2],["M39 50Q65 58 76 50L70 59Q60 64 43 57Z",_s,2],[nn(62,61,6),pn,2],...lc(64,32),["M79 37Q82 33 90 37Q86 46 79 37",wi],["M76 41L54 43L76 43L58 49Z",Co]]},Ng=[["M4 82H61L56 96H5Z",Ci,3],["M5 84H58L57 88H5Z",ei],["M23 87L31 80L40 87L31 95Z",Co,2]];for(let i of Object.values(uc))i.push(...Ng);var Jf={"voile-ete":[Co,ki,$f],"voile-automne":["#8b273c","#ff982e",vd],"voile-noel":[kn,gd,[["M50 3L28 38H37L18 64H31L8 89H92L69 64H82L62 38H73Z",fc,4],["M49 10L45 54L16 86H50L39 78L68 83L46 67L69 61L45 52L57 43Z",Ig],["M34 36L68 29L69 36L35 44ZM25 64L69 48L74 54L29 72Z",pn],[Vi(50,11,15,7,5,-1.57),pn,2],...[[34,52],[64,71],[50,83],[50,32]].map(([i,t])=>[nn(i,t,5),_s,1])]],constellation:["#143174","#564bbd",[["M9 27L37 42L50 19L93 43L67 89L36 46L9 31ZM40 44L66 81L87 45L51 25Z",kn],...[[11,29,12],[37,44,17],[50,21,11],[89,44,13],[66,85,16],[22,76,6],[66,58,8],[77,21,6]].map(([i,t,e])=>[Vi(i,t,e,.29*e),ei])]]};function Zf(i,t){return i==="carnaval"?[["M12 10H88L50 96Z",[_s,pn,ki,qf][t%4],4],[Vi(50,39,18,7),kn]]:i==="ete"?[["M42 93C3 52-5 32 19 29Q22 10 38 15Q51-2 64 16Q80 11 82 29C104 24 99 56 59 93Z",ei,3],["M42 86L18 32L47 78L38 16L52 73L65 19L57 77L84 30L56 87Z",Ci]]:yd[i]}var Gs=i=>i.map(([t,e,n])=>`<path d="${t}" fill="${e}"${n?` stroke="${wi}" stroke-width="${n}"`:""}/>`).join(""),wo=(i,t,e)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${i*4}" height="${t*4}" viewBox="0 0 ${i} ${t}" stroke-linejoin="round">${e}</svg>`;function _d(){let i={pavillon:wo(240,70,`<path fill="${pn}" stroke="${wi}" stroke-width="3" d="M238 4C155-3 107 34 4 5L39 32L4 57C105 87 129 41 238 57Z"/><path fill="${ei}" d="M232 8Q177 7 121 20L72 59Q112 60 162 48L204 17L227 13Z"/><g transform="translate(178 6) scale(.48)">${Gs($f)}</g>`)};for(let[t,e]of Object.entries(uc))i[t]=wo(100,100,Gs(e));for(let[t,[e,n,s]]of Object.entries(Jf))i[t]=wo(146,180,`<path fill="${e}" stroke="${wi}" stroke-width="3" d="M4 3L143 174L5 178Q18 113 4 3Z"/><path fill="${n}" d="M10 19L137 171L9 174L15 152L19 164L120 163Z"/><g transform="translate(18 89) scale(.68)">${Gs(s)}</g>`);for(let[t,e]of Object.entries(yd)){t!=="lanternes"&&(i["kiko-"+t]=wo(100,100,Gs(e)));let n="M4 5Q89 74 180 5Q271 74 356 5";i[t==="lanternes"?t:"bateau-"+t]=wo(360,102,`<path d="${n}" fill="none" stroke="${wi}" stroke-width="9"/><path d="${n}" fill="none" stroke="${t==="noel"?fc:pn}" stroke-width="5"/>`+Array.from({length:7},(s,r)=>`<g transform="translate(${r*51+2} ${[9,28,34,4,34,28,9][r]}) scale(.5)">${Gs(Zf(t,r))}</g>`).join(""))}return Object.fromEntries(Object.entries(i).map(([t,e])=>["recompense-"+t,e]))}var jf,Fg=13935957;function Hg(i){jf??(jf=_d());let t=jf["recompense-"+i];if(!t)return null;let e=new he,n=new zs({color:Fg,metalness:.67,roughness:.245}),s=new Qa({vertexColors:!0,metalness:.29,roughness:.25,clearcoat:1,clearcoatRoughness:.128}),r=[],a=[];function o(f,u){let h=new Rt(u);h.offsetHSL(0,-.21,-.104);let d=new Float32Array(f.attributes.position.count*3);for(let m=0;m<d.length;m+=3){let g=f.attributes.position,p=g.getX(m/3),x=g.getY(m/3),y=.68+.22*Math.sin(p*.057+x*.094)+.125*Math.sin(x*.19-p*.082);h.clone().multiplyScalar(y).toArray(d,m)}f.setAttribute("color",new ue(d,3)),r.push(f)}function c(f,u,h,d){let m=new ps(f,{depth:u,bevelSegments:5,bevelThickness:h,bevelSize:h,curveSegments:12}).translate(-50,-50,-d).rotateX(Math.PI),g=m.attributes.position,p=m.attributes.normal;for(let x=0;x<g.count;x++){let y=g.getX(x),v=g.getY(x);g.setZ(x,g.getZ(x)+.004*(2500-y*y-v*v));let _=new Q(p.getX(x)+.012*y*p.getZ(x),p.getY(x)+.012*v*p.getZ(x),p.getZ(x)).normalize();p.setXYZ(x,_.x,_.y,_.z)}return m}let{paths:l}=new ys().parse(t);for(let[f,u]of l.entries())if(u.userData.style.fill!=="none")for(let h of ys.createShapes(u))a.push(c(h,f===0?5:1.75,2.1,.2+f*1.92)),o(c(h,1.87,.84,2.1+f*1.92),u.color);a.push(new Me(2.6,2.6,51,12).rotateZ(Math.PI/2).translate(0,0,-6).toNonIndexed()),e.add(new Xt(zn(a),n),new Xt(zn(r),s));for(let f of[...r,...a])f.dispose();return e}function Og(i){i.removeFromParent(),i.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()})}function bd(i){let t,e;return n=>{n!==e&&(e=n,t&&Og(t),t=n&&Hg(n),t&&(t.scale.setScalar(.00126),t.position.set(.235,-.077,.107),t.rotation.set(.41,.7,.28),i.add(t)))}}var{sin:Vn,cos:Ro,PI:zr,exp:zg,sqrt:kg,pow:Xs,abs:Md,max:Po,hypot:Vg}=Math,{lerp:Eo,smoothstep:Tn}=Fe;function Gg(){let i=new Ne({vertexColors:!0,side:fe,specular:1582898,shininess:27});return i.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 plume; varying vec3 vPlume; varying vec2 vTrame;
`+t.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vPlume=plume;
        vTrame=uv;
      `),t.fragmentShader=`varying vec3 vPlume; varying vec2 vTrame;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float d=abs(vTrame.x), t=vTrame.y, graine=vPlume.x;
        float echelle=clamp(vPlume.y,0.,1.);

        float p=t*(19.+vPlume.y*99.)-d*(5.+vPlume.z*4.)*(1.-t*.31)
          + d*d*3.1 +.83*sin(t*16.+graine)*d+graine;
        float f=1.-smoothstep(.34,2.1,fwidth(p));
        float barbes=.168*sin(p*6.283)+.081*sin(p*11.37+graine)+.091*sin(p*3.819);
        float touffes=(.122*sin(p*1.14)+.106*sin(p*.57+graine))*(1.-smoothstep(1.,4.,fwidth(p)));
        float lisere=smoothstep(.57,.967,d);
        float bord=.33*smoothstep(.71,.985,d)*(.73+.24*sin(p*.5)+.17*sin(p*2.7));
        float rive=.23*smoothstep(.0,.088,vTrame.x);
        float creux=1.-smoothstep(0.,.109,d);
        float rachis=(.056-.041*t)*(.52+.53*echelle);
        float filtre=max(.004,.58*fwidth(vTrame.x));
        float fil=1.-smoothstep(rachis-filtre,rachis+filtre,d);
        fil*=smoothstep(.0,.12,t)*(1.-smoothstep(.73,.982,t))*(1.-smoothstep(.035,.36,filtre));
        if(vPlume.y>0.){
          diffuseColor.rgb *= (1.14+barbes*f+touffes+.13*bord-.26*creux-rive-.28*lisere)
            *(.39+.61*smoothstep(.16,.76,t));
          diffuseColor.rgb += fil*mix(vec3(.18,.17,.104),vec3(.039,.062,.071),t);
          diffuseColor.rgb += diffuseColor.rgb*.216*smoothstep(.765,.968,t);
          if(d>.73 && f>.21 && fract(.1362*p)<.116 && d>.919-.181*sin(2.1*p+graine)) discard;
          // Une barbe en relief, une bande d'ombre \xE0 sa base.
          float ombre=smoothstep(.658,.689+filtre,t)*(1.-smoothstep(.66,.823+filtre,t));
          diffuseColor.rgb*=1.-.181*ombre;
        }
      `).replace("#include <opaque_fragment>",`
        // Diffusion de la lumi\xE8re rasante au travers des extr\xE9mit\xE9s.
        float anglePlume=abs(dot(normal,normalize(vViewPosition)));
        float satin=pow(1.-clamp(anglePlume,0.,1.),2.);
        vec3 soleilPlume=normalize(mat3(viewMatrix)*vec3(.766,.31,-.574));
        float translucide=max(0.,-dot(soleilPlume,normal));
        outgoingLight+=diffuseColor.rgb*(vec3(.14,.16,.22)+
          vec3(.76,.67,.31)*translucide*(.26+.73*t)+vec3(.27,.34,.43)*satin);
        outgoingLight+=vec3(.023,.045,.089)*satin;
        float orPlume=max(0.,dot(soleilPlume,normalize(-vViewPosition)));
        outgoingLight+=vec3(.184,.117,.037)*satin*(.285+.715*orPlume);
        #include <opaque_fragment>
      `)},i}function Xg(){let i=341522,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=()=>t()-.5,n=[],s=[],r=[],a=[],o=[],c=[],l=[];function f(y,v,_,w,T,D,P,C,b,A){n.push(y,v,_),s.push(w.r,w.g,w.b),r.push(T,D),a.push(P,C,b);let F=Tn(A,.043,.245),k=Tn(A,.263,.442),G=Tn(A,.48,.709);o.push(0,1,2,3),c.push(1-F,F-k,k-G,G)}function u(y,v,_,w=!1){let T=n.length/3;for(let D=0;D<=y;D++)for(let P=0;P<=v;P++){if(_(D/y,P/v),D===y||P===v)continue;let C=T+D*(v+1)+P,b=C+v+1;w?l.push(C,b,C+1,b,b+1,C+1):l.push(C,C+1,b,b,C+1,b+1)}}let h=y=>.055+.065*Tn(y,.08,.352)-.223*Tn(y,.348,.884),d=(y,v)=>.109*(y-.037)-.047*v*v+.008*Vn(8.7*v),m=(y,v)=>{let _=Po(0,h(v)-y);return(.058-.027*Tn(v,.016,.323)-.031*Tn(v,.348,.713))*kg(Po(0,1-Xs(Po(0,1-_/.086),2)))*zg(-Xs((_-.067)/.126,2))};u(32,32,(y,v)=>{let _=Eo(-.064,.577,y),w=zr*2*v,T=.212-.146*Tn(_,.325,.6),D=h(_)-T*(1-Ro(w))*.5,P=Vn(w)>0?1:-1,C=m(D,_)*(.89-.15*(P<0)),b=d(D,_)+P*C*Tn(Md(Vn(w)),0,.34),A=new Rt(7575596).lerp(new Rt(227463),Tn(_,.245,.538));f(D,b,_,A.multiplyScalar(.71+.31*Po(0,Ro(w))),0,0,0,0,0,_)},!0);function g(y,v,_,w,T,D,P,C=0,b=0,A=1,F=0){let k=_-y,G=w-v,$=Vg(k,G),X=-G/$,Z=k/$,W=t()*41,J=new Rt(D),M=new Rt(P),E=.91+e()*.211,B=.069+e()*.077,N=T*e()*.18,R=F?.266:.141;u(F?21:C===1?15:10,F?10:6,(I,Y)=>{let K=Y*2-1,st=Vn(zr*I),ut=K>0?1:-1,it=F?.917+.068*Tn($,.345,.439):.886,V=Xs(.001+Vn(zr*it*Xs(I,F?.984:1.22)),F?.412:.365),tt=T*.5*V*(1+R*ut)*(F?1.116-.131*I:1),at=1-.058*Xs(Md(K),5)*(.47+.53*Vn(W+I*44)),lt=tt*K*at+N*st+F*.153*T*Vn(zr*I),dt=I-(F?.044:.072)*(K*K+.164*K)*Xs(I,3),et=y+dt*k+lt*X,O=v+dt*G+lt*Z,H=T*((1-K*K)*.061+B*K)*V,L=C>0?m(et,O)*(A>0?1:.76):0,j=C>0?(.0031+.00276*C)*(.09+.91*Tn(I,0,.46))*Tn(h(O)-et,0,.023):0,ft=d(et,O)+A*(L+j+H+.043*T*st)+b*I*I,ct=J.clone().lerp(M,Tn(I,.29,.975));ct.multiplyScalar(E*(.819+.18*I+.12*(1-K*K)));let mt=F?Eo(v,O,.77):O;f(et,ft,O,ct,K,I,W,$*2,T*8,mt)},A<0)}let p=[[.096,.409,-.007,.764,.072,556441,1194093],[.079,.404,-.067,.852,.081,42422,1196160],[.061,.407,-.133,.838,.087,499379,1063283],[.045,.397,-.193,.793,.09,891058,1063027],[.025,.389,-.244,.731,.096,564142,1128812],[.009,.384,-.277,.676,.098,494237,932983],[-.013,.377,-.297,.609,.098,491927,1063021],[-.034,.368,-.313,.552,.098,563607,608643],[-.054,.355,-.325,.494,.098,1611141,1066105],[-.075,.339,-.335,.437,.098,3505505,741484]];for(let y=0;y<p.length;y++){let[v,_,w,T,D,P,C]=p[y],b=-.011-.009*Vn(y*1.136)+e()*.014;g(v,_,w,T,D,P,C,0,b,1,1);for(let A of[-1,1]){let F=.539+e()*.106;g(v,_,v+(w-v)*F,_+(T-_)*F,D*.96,A>0?3444283:6723635,y<7?2324095:2651490,1,0,A),g(v+.014,_-.033,v+(w-v)*.365,_+(T-_)*.337,D*.83,5604153,y<5?2324053:4816436,2,0,A)}}for(let y=0;y<11;y++){let v=y/10,_=-.041+.029*v,w=.012+.314*v,T=-.274-.067*v-.039*Vn(zr*v)+e()*.019,D=-.012+.397*v+e()*.012;g(_,w,T,D,.088,6657082,y<3?2781503:y<7?1534821:1138296,0,-.013*v+e()*.009,1,1);for(let P of[-1,1]){let C=.594+.059*Vn(v*zr)+e()*.053;g(_+.019,w,Eo(_,T,C),Eo(w,D,.85)+.017,.078,4816403,y<5?5998894:2324027,1,0,P)}}for(let y of[-1,1]){for(let[v,_,w,T,D,P,C,b,A]of[[2,14,-.024,.335,.072,.212,.064,3765796,6526511],[3,18,-.034,.383,.036,.159,.058,5600040,7841083],[4,22,-.031,.422,.009,.105,.044,7772436,7838009],[5,23,-.025,.429,.003,.054,.037,4753953,6394933]])for(let F=0;F<_;F++){let k=F/(_-1),G=Eo(w,T,k)+e()*.009,$=h(G)-D,X=h(G)-P+e()*.023,Z=G+.019+k*k*.058+e()*.018,W=k>.78&&v<4?4560948:A;g($,G,X,Z,C,b,W,v,0,y)}for(let v=0;v<4;v++)g(.112-v*.01,.326,.027-v*.026,.511-v*.011,.049,4165925,v===0?431744:1146193,4,.002*y,y)}for(let y=0;y<30;y++){let v=-.032+.0151*y,_=t()*41,w=.036+t()*.009;u(6,8,(T,D)=>{let P=2*D-1,C=v+w*T-.008*P*P,b=(.019+.013*Xs(T,.68))*P*P,A=h(C)-b,F=(.001+.005*T)*(1-P*P),k=d(A,C)+m(A,C)*(P<0?-.827:1),G=new Rt(6393909).lerp(new Rt(625016),Tn(C,.279,.427));f(A+F,k,C,G.multiplyScalar(.71+.34*T),P,T,_,.093,.23,C)})}let x=new te;return x.setAttribute("position",new Ft(n,3)),x.setAttribute("color",new Ft(s,3)),x.setAttribute("uv",new Ft(r,2)),x.setAttribute("plume",new Ft(a,3)),x.setAttribute("skinWeight",new Ft(c,4)),x.setAttribute("skinIndex",new Rr(o,4)),x.setIndex(l),x.computeVertexNormals(),x}function Sd(i){let t=Xg(),e=Gg(),n=[-1,1].map(s=>{let r=new Ga(t,e);r.name=s>0?"Aile droite":"Aile gauche",r.frustumCulled=!1;let a=new ds,o=new ds,c=new ds,l=new ds;return o.position.set(-.088,.002,.147),c.position.set(.163,.001,.194),l.position.set(-.066,-.018,.205),r.add(a),a.add(o),o.add(c),c.add(l),r.bind(new Xa([a,o,c,l])),r.position.set(.03,.057,.091*s),r.scale.z=s,i.add(r),{s,bras:a,coude:o,poignet:c,doigts:l}});return function(r,a,o,c,l,f){let u=Po(0,-Ro(l)),h=o*o*c;for(let{s:d,bras:m,coude:g,poignet:p,doigts:x}of n){let y=.054*Vn(3.12*r+d*.26)+d*.079*f;m.rotation.set(-.147-.91*a*c-y,-.088-.38*h,.129-.21*Ro(l)*c,"YXZ"),g.rotation.set(.061-.12*c*Vn(l-.65),.075+.54*h,.033-.113*o*c),p.rotation.set(.091-.32*c*Vn(l-1.42)+.23*h,-.06-.77*h,-.254*o*c,"YXZ"),x.rotation.set(.033+.134*c*Ro(l-.57),-.026-.147*h,.084*c*u)}}}var{sin:xe,cos:He,PI:Qf,sqrt:Dd,exp:Lo}=Math,Io=2*Qf;function Wg(){let t=new Uint8Array(36864);for(let s=0;s<96;s++)for(let r=0;r<96;r++){let a=Io*r/6,o=Io*s/6,c=.5+.5*He((a-2*o)/4),l=234+15*(c*He(a)+(1-c)*He(o))+5*xe(3*a+2*o),f=4*(s*96+r);t[f]=t[f+1]=t[f+2]=l,t[f+3]=255}let e=new Rn(t,96,96);e.wrapS=e.wrapT=vn,e.magFilter=ze,e.minFilter=bn,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0;let n=new Ne({vertexColors:!0,side:fe,map:e,specular:3745062,shininess:15});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
      float rasant=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=vec3(.046,.018,.012)*rasant*rasant*rasant;
      #include <opaque_fragment>
    `)},n}function Td(i,t,e){let n=[],s=[],r=[],a=[];function o(l,f,u,h,d){let m=n.length/3,g=new Rt(16775668);for(let p=0;p<=l;p++)for(let x=0;x<=f;x++){let y=p/l,v=2*x/f-1,[_,w,T,D]=d(y,v);if(n.push(_,w,T),s.push(y*u,v*h*.5),r.push(g.r*D,g.g*D,g.b*D),p<l&&x<f){let P=m+p*(f+1)+x,C=P+f+1;a.push(P,C,P+1,C,C+1,P+1)}}return m}function c(){let l=new te;l.setAttribute("position",new Ft(n,3)),l.setAttribute("color",new Ft(r,3)),l.setAttribute("uv",new Ft(s,2)),l.setIndex(a),l.computeVertexNormals();let f=new Xt(l,t);return f.name=e,i.add(f),l}return{bande:o,monter:c}}function Ad(i,t,e,n,s,r,a,o,c,l,f){let u=He(f),h=xe(f),d=((i-r)*u+(t-a)*h)/o,m=((t-a)*u-(i-r)*h)/c,g=(e*u+n*h)/o,p=(n*u-e*h)/c,x=s/l,y=g*g+p*p+x*x,v=d*g+m*p,_=v*v-y*(d*d+m*m-1);return _>0?(Dd(_)-v)/y:0}function wd(i,t){let e=Wg(),n=Td(i,e,"Foulard \xB7 col et n\u0153ud"),s=.53,r=He(s),a=xe(s),o=.43;n.bande(72,26,38,3.8,(_,w)=>{let T=Io*_+o,D=a*He(T),P=-r*He(T),C=xe(T),b=Lo(10*(He(T-o)-1)),A=Math.abs(w),F=xe(Qf*(2.45*w+.43*xe(T+1.5)+.19*He(2*T)+.39*w*He(T))),G=(.035+.005*xe(T*2)-.018*b)*w+.005*xe(2*T)+.003*He(T)-.006*C*C,$=.136+r*G,X=.08+a*G,Z=Ad($,X,D,P,C,.113,.071,.157,.145,.14,.35),W=Ad($,X,D,P,C,-.018,0,.305,.15,.142,.26),J=.0038*F+.0016*He(14*w+3*xe(T))+.0015*xe(5*T+2*w),M=Math.max(Z,W)+.012+.004*(1-A*A)+J-.019*A**18;return[$+M*D,X+M*P,M*C,(.9+.105*F-.21*b)*(1-.3*A**18)]});let c=.212,l=-.058,f=.071;function u(_,w,T,D){let P=T*He(o)-w*xe(o);return[c+r*_+a*P,l+a*_-r*P,f+w*He(o)+T*xe(o),D]}n.bande(36,16,10,4,(_,w)=>{let T=Io*_,D=(.035+.004*xe(3*T+2*w))*Dd(1-.999*w*w);return u(.053*w+.007*xe(T)*(1-w*w),D*1.14*xe(T),D*He(T),.73+.093*He(T)-.16*xe(w*Qf))}),n.bande(36,16,11,2.1,(_,w)=>{let T=Io*_,D=Math.abs(w)**8,P=He(7*w+.9*xe(T)),C=.041+.0023*P-.012*D+.002*xe(T*3+1.4*w),b=.023*w+.014*xe(T);return u(b,C*1.09*xe(T)-.3*b,C*He(T)+.002,.94+.08*P-.24*D)}),n.monter();let h=Td(i,e,"Foulard \xB7 pans au vent"),d=38,m=16,g=[1,-1].map(_=>({s:_,longueur:_>0?.282:.202,base:h.bande(d,m,_>0?15:11.5,2.8,(w,T)=>{let D=Math.abs(T)**10;return[0,0,0,(_>0?1:.84)*(.68+.32*Math.min(1,w*7))*(.97+.1*D+.056*xe(6*T+w*5))]})})),p=h.monter(),x=p.attributes.position;x.setUsage(Ln),p.attributes.normal.setUsage(Ln);function y(_,w,T){for(let{s:D,longueur:P,base:C}of g){let b=D>0,A=P/d,F=c-.009,k=l-.014,G=f+D*.009;for(let $=0;$<=d;$++){let X=$/d,Z=10*X-7.3*_+D,W=T-5*X,M=(b?.046+1.05*Lo(-3.85*X):.63+.84*Lo(-2.6*X))+X*(.214*xe(Z)+.093*xe(Z*1.81)+.074*w*xe(W)),E=(b?.204:-.31)+.145*X*He(Z*.84)+.032*w*xe(W),B=He(M),N=xe(M),R=He(E),z=xe(E),U=-B*R,I=-N,Y=B*z;$&&(F+=A*U,k+=A*I,G+=A*Y);let K=.28*D+.29*xe(Z*.8)+.22*He(X*5+1.6*D)+.39*Lo(-4*X),st=(b?.036:.031)*(.48+.62*(1-Lo(-5*X))-.26*X**4),ut=He(K),it=xe(K);for(let V=0;V<=m;V++){let tt=2*V/m-1,at=X**6*(D*.024*tt-.007*tt*tt),dt=(.0046*He(5.1*tt+.87*xe(Z*.68))+.0028*xe(9*tt+2.3*X))*(1-.59*X)+.0037*(1-tt*tt)+.002*Math.abs(tt)**8,et=st*tt*ut-dt*it,O=st*tt*it+dt*ut;x.setXYZ(C+$*(m+1)+V,F+at*U+et*N*R+O*z,k+at*I-et*B,G+at*Y-et*N*z+O*R)}}}x.needsUpdate=!0,p.computeVertexNormals()}y(0,0,0),p.computeBoundingSphere(),p.boundingSphere.radius+=.13;let v=e.onBeforeCompile;return e.onBeforeCompile=_=>{v(_),_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float point = smoothstep(.47,.59,fract(vMapUv.x*2.7));
      float bord = smoothstep(.01,.0,abs(fract(vMapUv.y/3.8)-.061));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.64,.49,.25),.8*bord*point);
    `)},y.tenue=_=>{e.color.setHex(_==="noel"?8593974:_==="halloween"?10047525:11806251)},y.tenue(t),y}var{sin:qt,cos:ge,abs:Ws,pow:Cd,exp:qg,PI:mn,sqrt:Yf,max:Bo,min:$g}=Math,ii=2*mn,{lerp:kr,clamp:Jg,smoothstep:cn}=Fe,Gn=i=>new Rt(i),hc=(i,t,e)=>new Q(i,t,e),ni=(i,t,e)=>Gn(i).lerp(Gn(t),Jg(e,0,1));function bs(i,t,e,n,s){let r=new he;return r.position.set(t,e,n),r.name=s,i.add(r),r}function pi(i,t,e){let n=[],s=[],r=[],a=[];function o(u,h,d){let m=n.length/3;for(let g=0;g<=u;g++)for(let p=0;p<=h;p++){let[x,y,v,_,w=0,T=0]=d(g/u,p/h);if(n.push(x,y,v),s.push(_.r,_.g,_.b),r.push(w,T),g<u&&p<h){let D=m+g*(h+1)+p,P=D+h+1;a.push(D,P,D+1,P,P+1,D+1)}}}function c(){let u=new te;u.setAttribute("position",new Ft(n,3)),u.setAttribute("color",new Ft(s,3)),u.setAttribute("uv",new Ft(r,2)),u.setIndex(a),u.computeVertexNormals();let h=new Xt(u,e);return h.name=t,i.add(h),h}function l(u,h,d,m,g,p,x,y=0,v=16){o(v,2*v,(_,w)=>{let T=1e-4+_*(mn-2e-4),D=ge(T)*m,P=qt(T)*ge(ii*w)*g;return[u+D*ge(y)-P*qt(y),h+D*qt(y)+P*ge(y),d+qt(T)*qt(ii*w)*p,typeof x=="function"?x(_,w):Gn(x)]})}function f(u,h,d,m,g=12){let p=new Ge(u.map(y=>hc(...y))),x=p.computeFrenetFrames(g,!1);o(g,9,(y,v)=>{let _=Math.round(y*g),w=kr(h,d,y),T=p.getPointAt(y).addScaledVector(x.normals[_],w*ge(ii*v)).addScaledVector(x.binormals[_],w*qt(ii*v));return[T.x,T.y,T.z,typeof m=="function"?m(y,v):Gn(m)]})}return{grille:o,ovale:l,tube:f,monter:c}}var qs=i=>new Ne({vertexColors:!0,side:fe,...i});function Zg(){let i=qs({specular:1318163,shininess:27});return i.onBeforeCompile=t=>{t.vertexShader=`varying vec2 aileUV;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      aileUV=uv;
    `),t.fragmentShader=`varying vec2 aileUV;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float d=abs(aileUV.x), h=abs(aileUV.y);
        float longueur=h>2. ? 5. : 1.;
        float t=longueur>1. ? h-3. : h;
        float angle=d*(1.+.161*t);
        float s=angle*15.-t*(longueur>1.?57.:4.)+.36*sin(t*5.+aileUV.x*3.);
        float freq=fwidth(s);
        float fibres=.166*sin(s*6.28)+.09*sin(s*3.13)+.112*cos(s*5.31);
        float opacite=1.-smoothstep(.2,1.31,freq);
        float mech=(.123*sin(1.23*s)+.113*sin(2.84*s))*(1.-smoothstep(.59,3.8,freq));
        float creux=1.-smoothstep(.76,1.,d);
        float nervure=(1.-smoothstep(.0,.046,d))*smoothstep(.11,.58,t)*(1.-smoothstep(.76,1.,t));
        float rayon=1.-smoothstep(.05,.81,fwidth(d));
        float duvet=.062*sin(9.4*s+aileUV.y*5.)*(1.-smoothstep(.16,.76,freq));
        float l=1.+duvet+fibres*opacite+mech+rayon*(.21*nervure-.136*(1.-creux)-.098*(1.-smoothstep(.0,.126,d)));
        float bord=sin(s*4.1)+sin(s*1.1);
        if(h>.025 && d>.79 && opacite>.18 && d>.915+.073*bord) discard;
        if(h>.0)diffuseColor.rgb*=l;
      `).replace("#include <opaque_fragment>",`
        float rasant=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.7);
        vec3 soleil=normalize(mat3(viewMatrix)*vec3(.766,.31,-.574));
        float transparence=max(0.,-dot(soleil,normal));
        outgoingLight+=diffuseColor.rgb*(vec3(.07,.091,.07)+.44*transparence*vec3(1.,.80,.36));
        vec3 vue=normalize(vViewPosition);
        float contreJour=smoothstep(-.16,.83,-dot(vue,soleil))*smoothstep(-.21,.44,dot(normal,soleil));
        outgoingLight+=rasant*(vec3(.025,.037,.026)+.29*diffuseColor.rgb+contreJour*vec3(.58,.42,.18));
        #include <opaque_fragment>
      `)},i}function Uo(i,t,e,n,s,r,a,o=()=>!1){let[c,l,f]=t,[u,h,d]=e,m=ge(n),g=qt(n),p=1272884,x=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296-.5,y=c===0;function v(_,w,T=0){if(y&&T>0){let C=(u*ge(_)-.05)/.074,b=(h*qt(_)*ge(w)-.002)/.066;T*=.34+.66*cn(C*C+b*b,.84,1.35)}let D=(u+T)*ge(_),P=(h+T)*qt(_)*ge(w);return[c+D*m-P*g,l+D*g+P*m,f+(d+T)*qt(_)*qt(w)]}i.grille(38,64,(_,w)=>{let T=v(1e-5+_*(mn-2e-5),w*ii);return[...T,s(...T).multiplyScalar(.78)]});for(let _=0;_<r;_++){let w=(mn-.29)/r,T=.086+_*w,D=Bo(6,Math.round(a*qt(T+w*.67)));for(let P=0;P<D;P++){let C=(P+_*.447+.21*x())*ii/D,b=T+w*x()*.5,A=(.783+.2*x())*ii/D,F=$g(mn-.018,b+w*(2.37+.65*x()));if(o(...v((b+F)*.5,C)))continue;let k=.61*x()+.32*qt(C),G=.96+.245*x(),$=(.033+.014*x())*d;if(u>.12)for(let X=0;X<(y?13:9);X++){let Z=x()*1.75,W=.024+.048*(x()+.5),J=x()*.103,M=.47+.19*x(),E=1.061+.22*x(),B=G*(.98+.6*x()),N=$*(1.09+.39*x());i.grille(2,1,(R,z)=>{let U=Z*(1-.4*R)+R*J+W*(2*z-1)*(1-.98*R),I=kr(M,E,R),Y=C+A*(U+k*I),K=v(kr(b,F,I),Y,N*(.04+1.4*R+.38*qt(mn*R)-.18*U*U));return[...K,s(...K).multiplyScalar(B*(.74+.35*R))]})}i.grille(5,6,(X,Z)=>{let W=2*Z-1,J=X*(1-.085*W*W),M=C+A*(W*(.7+.3*qt(X*mn))*Cd(.001+1-X**4,.41)+k*X),E=$*(1.31*X+.45*qt(X*mn)-.46*W*W-.27),B=v(kr(b,F,J),M,E);return[...B,s(...B).multiplyScalar(G*(.67+.399*X+.031*W)),W,X]})}}}function jg(i,t){let e=pi(i,"Plumage du poitrail et du dos",t),n=(o,c,l)=>{let f=c-.29*o,u=ni(549694,6863144,.4+2.7*o-2.8*f),h=.25*qg(-((o-.017)**2/.01+(c-.042)**2/.005));return u.lerp(Gn(14998832),cn(o*.67-f,.073,.27)).multiplyScalar(1-h)};Uo(e,[-.018,0,0],[.305,.15,.142],.26,n,16,24),Uo(e,[.113,.071,0],[.157,.145,.14],.35,n,9,20,(o,c)=>o<.088);for(let o of[-1,1])Uo(e,[-.143,-.094,o*.063],[.087,.049,.048],.55,n,8,12,(c,l)=>l>-.081);Uo(e,[.188,.1,0],[.134,.126,.118],.45,(o,c)=>ni(3768613,8957732,o*.9+.2*c),10,18,(o,c)=>o<.138||c>.173),e.monter();let s=pi(i,"Tarses et doigts repli\xE9s",qs({specular:2630946,shininess:19}));for(let o of[-1,1]){let c=o*.069;s.tube([[-.164,-.111,c],[-.2,-.146,c],[-.235,-.147,c]],.022,.013,6575954);for(let l=-1;l<=1;l++){let f=c+.014*l,u=-.258+.009*Ws(l);s.tube([[-.217,-.146,c],[-.241,-.158,f],[u,-.155,f],[u-.009,-.143,f]],.009,.006,h=>ni(5392458,8942951,.47+.41*ge(h*34))),s.tube([[u-.009,-.143,f],[u-.006,-.133,f],[u+.006,-.129,f]],.0062,2e-4,2563876)}s.tube([[-.219,-.153,c],[-.226,-.168,c+o*.01],[-.249,-.166,c+o*.014]],.008,.001,4470584)}s.monter();let r=bs(i,-.181,-.032,0,"\xC9ventail de la queue"),a=pi(r,"Rectrices",t);for(let o=-5;o<=5;o++){let c=Ws(o),l=.675-c*.053+.009*ge(o*27);a.grille(29,10,(f,u)=>{let h=u*2-1,d=Cd(.001+qt(mn*f*.988),.329),m=(.054-.001*c)*d*(1.12-.24*f),g=-l*f+.026*h*h*f+.0039*qt(o+h*1.1)*f,p=-.131*f-.024*c*f+.024*qt(mn*f)+.005*(1-h*h)-.0077*c-.036*h*d*(o<0?-1:1),x=o*(.01+.024*f)+m*h,y=ni(4758561,162705,cn(f,.04,.55)).lerp(Gn(c>2?1130392:356768),cn(f,.49,.95)).lerp(Gn(4831419),cn(f,.965,1)*.52);return[g,p,x,y.multiplyScalar(.94-.053*c+.13*h),h,f+3]})}return a.monter(),r}function Qg(i){let t=qs({shininess:47,specular:3749174});t.onBeforeCompile=s=>{s.vertexShader=`varying vec2 vBec;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBec=uv;`),s.fragmentShader=`varying vec2 vBec;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float p=206.*vBec.y+.7*sin(vBec.x*11.)+.57*sin(vBec.y*31.);
      float fibre=.109*cos(p*6.28)+.061*sin(p*2.7)+.043*cos(p*1.22);
      diffuseColor.rgb*=1.+fibre*(1.-smoothstep(.2,1.8,fwidth(p)));
    `)};let e=pi(i,"Bec \xB7 k\xE9ratine",t);function n(s,r){let a=new Ge(s.map(([c,l,f,u,h])=>hc(c,l,h)),!1,"catmullrom"),o=new Ge(s.map(([c,l,f,u,h])=>hc(f,u,h)),!1,"catmullrom");e.grille(48,64,(c,l)=>{let f=a.getPoint(c),u=o.getPoint(c),h=ii*l,d=ge(h),m=qt(h),g=.5-.5*d,p=kr(f.x,u.x,g),x=kr(f.y,u.y,g),y=f.z*m*(1-(r?.245:-.15)*d),v=r?ni(11379085,4473673,.16+g*.79-.12*qt(c*mn)).lerp(Gn(1513499),cn(c+.048*g,.702,.96)).lerp(Gn(2565665),cn(g,.785,.99)*.73):ni(6578787,1579035,.38+g*.53+.21*qt(mn*c));return v.multiplyScalar(.76+.23*qt(c*2.87)+.04*qt(l*54+c*4)),[p,x,y,v,c,l]})}n([[.075,.052,.059,-.064,.047],[.116,.065,.09,-.058,.064],[.158,.055,.112,-.053,.068],[.201,.024,.137,-.048,.058],[.221,-.018,.163,-.043,.044],[.223,-.054,.182,-.056,.029],[.211,-.086,.19,-.079,.015],[.192,-.111,.192,-.111,25e-5]],!0),n([[.072,-.032,.053,-.067,.035],[.102,-.036,.096,-.091,.057],[.135,-.031,.127,-.101,.054],[.167,-.036,.155,-.093,.04],[.188,-.044,.178,-.068,.022],[.19,-.055,.191,-.055,2e-4]],!1);for(let s of[-1,1]){e.tube([[.092,-.041,s*.056],[.108,-.038,s*.061],[.134,-.033,s*.058],[.17,-.037,s*.041],[.189,-.062,s*.023]],.0033,.0014,2496283);let r=bs(i,.142,.035,s*.0467,"Narine");r.rotation.set(-s*.65,s*.47,-.28,"YXZ"),r.scale.z=s;let a=pi(r,"Cire et narine",qs({shininess:21,specular:2233612}));a.ovale(0,0,0,.017,.009,.005,9537658,-.07),a.ovale(.001,2e-4,.004,.009,.0048,.0027,2959654,-.09),a.monter()}e.ovale(.136,-.041,0,.053,.017,.053,3216149),e.monter()}function Yg(i){let t=pi(i,"Joues et traits de plumes",qs({shininess:12,specular:1907476})),e=qs({specular:3681313,shininess:86}),n=new Pr({vertexColors:!0,side:fe}),s=[];for(let r of[-1,1]){let a=(m,g)=>.136*Yf(Bo(.001,1-(m/.145)**2-(g/.139)**2));t.grille(18,76,(m,g)=>{let p=g*ii,x=m*(1+.059*ge(3*p+.3)+.011*qt(41*p)),y=.049+.055*x*ge(p)+.007*m*m*qt(2*p),v=.014+.048*x*qt(p)-.004*x*ge(p),_=cn(m,.63,.94),w=ni(14275513,10264695,m*.85+.081*ge(44*m+qt(p*14))+.11*qt(p*37+m*19));return w.lerp(Gn(6722361),_*.94),[y,v,r*(a(y,v)+.0074-.0065*m**6+29e-5*ge(54*m+qt(11*p))),w]});for(let m=0;m<4;m++){let g=8-m;for(let p=0;p<g;p++){let v=function(_){let w=y-_*.0101,T=.019+82e-5*qt(m*3.1+w*120)-Yf(Bo(1e-5,(.028+m*.008)**2-((w-.056)*.55)**2))-.041*(w-.04);return[w,T,r*(a(w,T)+.00716-.0011*m/3)]},y=.076-m*.002-p*.0101+.00126*qt(m*7+p*.57);t.tube([v(0),v(.37),v(.88)],.00139,28e-5,m<2?4608298:6848570,5)}}let o=bs(i,.052,.017,r*.126,"\u0152il");o.rotation.set(-r*.115,r*.38,0,"YXZ"),o.scale.set(.74,.74,r*.75);let c=pi(o,"Cercle orbital et iris",e);c.grille(70,14,(m,g)=>{let p=ii*m,x=ii*g,y=.0312+.0042*ge(x)+27e-5*qt(72*p);return[y*ge(p),y*qt(p)*.965,.005+.0046*qt(x),ni(7688754,14600357,.61+.24*qt(p*66)+.24*ge(x))]}),c.ovale(0,0,.005,.03,.029,.012,2168853),c.monter();let l=bs(o,0,0,0,"Regard"),f=pi(l,"Iris ambr\xE9",e);f.grille(14,150,(m,g)=>{let p=ii*g,x=.026*(.42+.58*m),y=ni(5515796,12879181,.62+.22*ge(p*61)+.21*qt(p*109+m*.48)+.09*qt(13*p));return y.multiplyScalar((.54+.53*qt(mn*m))*(1-.47*qt(p))),[x*ge(p),x*qt(p),.019-.006*m*m,y]}),f.ovale(.001,0,.013,.0174,.0178,.009,395281),f.monter();let u=pi(o,"Reflet du ciel",n);u.grille(12,28,(m,g)=>{let p=.017*ge(mn*g)*(.64+.36*m),x=.006+(.005+.008*m)*qt(mn*g)-.0083*m,y=.013+.009*Yf(Bo(.001,1-((p-.001)/.0203)**2-(x/.0207)**2))+81e-5;return[p,x,y,ni(7837366,792358,.18+m*.88+.05*ge(34*g))]}),u.ovale(.007,.009,.0216,.0049,.0038,.0014,16776689,-.38,10),u.ovale(-.009,.006,.0207,.00145,.00159,7e-4,9879521,0,6),u.monter();let h=bs(o,0,-.031,.007,"Paupi\xE8re inf\xE9rieure"),d=pi(h,"Paupi\xE8re",qs({specular:1380880,shininess:22}));d.grille(15,26,(m,g)=>{let p=mn*m,x=mn*g,y=-.03*ge(p);return[.031*qt(p)*ge(x),y+.031,.0166*qt(p)*qt(x),ni(16768941,5256742,cn(m,.83,.98))]}),d.monter(),s.push({paupiere:h,globe:l})}return t.monter(),s}function Kg(i,t){let e=bs(i,.253,.156,0,"T\xEAte"),n=pi(e,"Calotte et nuque",t);Uo(n,[0,0,0],[.145,.139,.136],0,(o,c,l)=>{let f=ni(2249520,7641395,.71+o*3.8+.52*qt(c*13)),u=cn(1.13*o+c*.65-.36*Ws(l),.088,.178),h=f.lerp(Gn(14468690),u).lerp(Gn(5274931),cn(-c,.066,.14)*.39),d=cn(c,-.113,.019)*(1-cn(c,.033,.122))*cn(Ws(l),.05,.128);return h.lerp(Gn(4419122),d*.31)},15,32,(o,c,l)=>o>-.01&&Ws(l)>.092&&((o-.051)/.054)**2+((c-.014)/.05)**2<.87),n.monter();let r=Yg(e),a=bs(e,.016,.004,0,"Mandibules");return a.scale.set(.86,.85,.89),Qg(a),function(c,l,f){let u=.5+.5*qt(.91*c+.67),h=cn(qt(c*1.89+.19),.39,.86),d=cn(qt(c*1.02+.48),.17,.82);e.rotation.set(-.81*l+.073*qt(c*1.11),-.031-.292*u+.107*h-.071*d,-.029-f*.86-.083*h+.048*qt(c*1.59));let m=1-cn(Ws((c+1.12+.32*qt(c*.71))%4.58-2.29),.014,.096),g=cn(qt(c*2.13)+.18*qt(c*4.77),-.22,.014);for(let{paupiere:p,globe:x}of r)x.rotation.y=.071*g-.008,x.rotation.x=.058*h-.023*d,p.visible=m>.01,p.scale.y=m}}function dc(i,t="base"){let e=bs(i,0,0,0,"Kiko");e.scale.setScalar(1.1);let n=Zg(),s=jg(e,n),r=Kg(e,n),a=Sd(e),o=wd(e,t);function c(l){let f=cn(qt(1.36*l-1.11),.38,.9),u=1-f,h=l*13.39+.29*qt(2.07*l)+1.25,d=qt(h),m=Bo(0,ge(h)),g=.18*qt(.92*l)-.19*ge(1.21*l),p=.052*ge(1.24*l)-.028*d*u;c.trajectoire.set(-4.5+.32*qt(.78*l),3.68+.26*qt(1.24*l),3.37+.28*qt(.92*l)),e.position.copy(c.trajectoire),e.position.y-=.036*d*u,e.rotation.set(g,.058*ge(.92*l)+.196,p,"YXZ"),s.rotation.set(-.34*g,.062*qt(1.2*l),.072*qt(l*1.58)-.053*qt(h-.9)*u),s.scale.z=.92+.19*f+.17*Ws(g),r(l,g,p),a(l,d,m,u,h,g),o(l,u,h)}return c.trajectoire=hc(0,0,0),c.oiseau=e,c.broche=bd(e),c.tenue=o.tenue,c}function Ed(i,t,e="salut",n){let s=new Qn,r=new Qe(34,1,.1,15),a=new hs({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),o=dc(s,t),c=o.oiseau,l=c.getObjectByName("T\xEAte");o.broche(n);let f=new ti(16773849,1.94),u=new ti(16768425,2.7);f.position.set(3,5,4),u.position.set(-4,3,-4),s.add(new xs(15135999,12627354,1.36),f,u);let[h,d,m,g]={salut:[.04,.45,-.35,-.3],bravo:[.585,.29,-.29,-.07],tempete:[.205,.11,-.36,-.31]}[e];r.position.set(1.15,.28,2.4),r.lookAt(-.105,.056,0);let p=new Q;function x(v=0){return o(h+v*.71),c.position.set(0,.011*Math.sin(v*3),0),c.rotation.set(-.04,-.04,d+.019*Math.sin(v*2)),l.rotation.set(.095*Math.cos(v*2),m+.12*Math.sin(1.4*v),g+.044*Math.cos(2.4*v)),a.render(s,r),c.localToWorld(p.set(.212,-.058,.071)).project(r),{x:(1+p.x)/2,y:(1-p.y)/2,taille:.125}}function y(){s.traverse(v=>{v.geometry?.dispose(),v.material?.map?.dispose(),v.material?.dispose()}),a.dispose(),a.forceContextLoss()}return{dessine:x,libere:y}}window.kikoEnVol=function(i){let t=i.querySelector("img[data-coffre-kiko-apercu]");if(!t||!i.open||i.querySelector("canvas")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=document.createElement("canvas");e.width=e.height=Math.min(1100,Math.ceil(t.clientWidth*devicePixelRatio)),e.className="coffre-kiko-apercu",e.setAttribute("aria-label",t.alt),e.setAttribute("role","img");let n,s,r=performance.now();function a(){cancelAnimationFrame(s),n?.libere(),e.remove(),t.style.visibility=""}function o(c){if(!i.open||!t.isConnected)return a();n.dessine((c-r)/1e3),s=requestAnimationFrame(o)}try{n=Ed(e,Noel.actif()?"noel":Themes.actuel(),"salut",t.dataset.coffreKikoApercu),o(r),t.style.visibility="hidden",t.after(e)}catch{a()}};function Pd(i,t,e){let n=new hn(1,1,{depthTexture:new us(1,1),samples:e?2:4,type:i.extensions.has("EXT_color_buffer_float")?Di:On}),s=new Qn,r=new fs(-1,1,1,-1,0,2),a=new we({uniforms:{couleur:{value:n.texture},profondeur:{value:n.depthTexture},taille:{value:new Tt},plans:{value:new Tt(t.near,t.far)}},vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D couleur,profondeur;
      uniform vec2 plans,taille;
      float distanceVue(vec2 p){
        float z=texture2D(profondeur,p).r;
        return (plans.x*plans.y)/(plans.y-z*(plans.y-plans.x));
      }
      void main(){
        float d=distanceVue(coord);
        float rayon=smoothstep(6.6,13.,d)*.008;
        vec3 somme=texture2D(couleur,coord).rgb;
        float poids=1.;
        if(rayon>.00014){
          vec2 axe=vec2(1.,0.);
          for(int i=0;i<16;i++){
            axe=mat2(-.73737,.67549,-.67549,-.73737)*axe;
            vec2 p=coord+axe*vec2(taille.y/taille.x,1.)*sqrt((float(i)+1.)*.0625)*rayon;
            float w=smoothstep(6.22,7.36,distanceVue(p));
            somme+=texture2D(couleur,p).rgb*w;
            poids+=w;
          }
        }
        gl_FragColor=vec4(somme/poids,1.);
        #include <colorspace_fragment>
      }
    `}),o=new Ve(2,2);return s.add(new Xt(o,a)),{dessine(c){i.getDrawingBufferSize(a.uniforms.taille.value);let{x:l,y:f}=a.uniforms.taille.value;n.setSize(l,f),i.setRenderTarget(n),i.render(c,t),i.setRenderTarget(null),i.render(s,r)},libere(){o.dispose(),a.dispose(),n.dispose()}}}var mc=class extends Xt{constructor(t,e,n=!1,s=!1,r=1e4){let a=new te;super(a,e),this.isMarchingCubes=!0;let o=this,c=new Float32Array(36),l=new Float32Array(36),f=new Float32Array(36);this.enableUvs=n,this.enableColors=s,this.init=function(y){this.resolution=y,this.isolation=80,this.size=y,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let v=r*3;this.positionArray=new Float32Array(v*3);let _=new ue(this.positionArray,3);_.setUsage(Ln),a.setAttribute("position",_),this.normalArray=new Float32Array(v*3);let w=new ue(this.normalArray,3);if(w.setUsage(Ln),a.setAttribute("normal",w),this.enableUvs){this.uvArray=new Float32Array(v*2);let T=new ue(this.uvArray,2);T.setUsage(Ln),a.setAttribute("uv",T)}if(this.enableColors){this.colorArray=new Float32Array(v*3);let T=new ue(this.colorArray,3);T.setUsage(Ln),a.setAttribute("color",T)}a.boundingSphere=new jn(new Q,1)};function u(y,v,_){return y+(v-y)*_}function h(y,v,_,w,T,D,P,C,b,A){let F=(_-P)/(C-P),k=o.normal_cache;c[v+0]=w+F*o.delta,c[v+1]=T,c[v+2]=D,l[v+0]=u(k[y+0],k[y+3],F),l[v+1]=u(k[y+1],k[y+4],F),l[v+2]=u(k[y+2],k[y+5],F),f[v+0]=u(o.palette[b*3+0],o.palette[A*3+0],F),f[v+1]=u(o.palette[b*3+1],o.palette[A*3+1],F),f[v+2]=u(o.palette[b*3+2],o.palette[A*3+2],F)}function d(y,v,_,w,T,D,P,C,b,A){let F=(_-P)/(C-P),k=o.normal_cache;c[v+0]=w,c[v+1]=T+F*o.delta,c[v+2]=D;let G=y+o.yd*3;l[v+0]=u(k[y+0],k[G+0],F),l[v+1]=u(k[y+1],k[G+1],F),l[v+2]=u(k[y+2],k[G+2],F),f[v+0]=u(o.palette[b*3+0],o.palette[A*3+0],F),f[v+1]=u(o.palette[b*3+1],o.palette[A*3+1],F),f[v+2]=u(o.palette[b*3+2],o.palette[A*3+2],F)}function m(y,v,_,w,T,D,P,C,b,A){let F=(_-P)/(C-P),k=o.normal_cache;c[v+0]=w,c[v+1]=T,c[v+2]=D+F*o.delta;let G=y+o.zd*3;l[v+0]=u(k[y+0],k[G+0],F),l[v+1]=u(k[y+1],k[G+1],F),l[v+2]=u(k[y+2],k[G+2],F),f[v+0]=u(o.palette[b*3+0],o.palette[A*3+0],F),f[v+1]=u(o.palette[b*3+1],o.palette[A*3+1],F),f[v+2]=u(o.palette[b*3+2],o.palette[A*3+2],F)}function g(y){let v=y*3;o.normal_cache[v]===0&&(o.normal_cache[v+0]=o.field[y-1]-o.field[y+1],o.normal_cache[v+1]=o.field[y-o.yd]-o.field[y+o.yd],o.normal_cache[v+2]=o.field[y-o.zd]-o.field[y+o.zd])}function p(y,v,_,w,T){let D=w+1,P=w+o.yd,C=w+o.zd,b=D+o.yd,A=D+o.zd,F=w+o.yd+o.zd,k=D+o.yd+o.zd,G=0,$=o.field[w],X=o.field[D],Z=o.field[P],W=o.field[b],J=o.field[C],M=o.field[A],E=o.field[F],B=o.field[k];$<T&&(G|=1),X<T&&(G|=2),Z<T&&(G|=8),W<T&&(G|=4),J<T&&(G|=16),M<T&&(G|=32),E<T&&(G|=128),B<T&&(G|=64);let N=t4[G];if(N===0)return 0;let R=o.delta,z=y+R,U=v+R,I=_+R;N&1&&(g(w),g(D),h(w*3,0,T,y,v,_,$,X,w,D)),N&2&&(g(D),g(b),d(D*3,3,T,z,v,_,X,W,D,b)),N&4&&(g(P),g(b),h(P*3,6,T,y,U,_,Z,W,P,b)),N&8&&(g(w),g(P),d(w*3,9,T,y,v,_,$,Z,w,P)),N&16&&(g(C),g(A),h(C*3,12,T,y,v,I,J,M,C,A)),N&32&&(g(A),g(k),d(A*3,15,T,z,v,I,M,B,A,k)),N&64&&(g(F),g(k),h(F*3,18,T,y,U,I,E,B,F,k)),N&128&&(g(C),g(F),d(C*3,21,T,y,v,I,J,E,C,F)),N&256&&(g(w),g(C),m(w*3,24,T,y,v,_,$,J,w,C)),N&512&&(g(D),g(A),m(D*3,27,T,z,v,_,X,M,D,A)),N&1024&&(g(b),g(k),m(b*3,30,T,z,U,_,W,B,b,k)),N&2048&&(g(P),g(F),m(P*3,33,T,y,U,_,Z,E,P,F)),G<<=4;let Y,K,st,ut=0,it=0;for(;pc[G+it]!=-1;)Y=G+it,K=Y+1,st=Y+2,x(c,l,f,3*pc[Y],3*pc[K],3*pc[st]),it+=3,ut++;return ut}function x(y,v,_,w,T,D){let P=o.count*3;if(o.positionArray[P+0]=y[w],o.positionArray[P+1]=y[w+1],o.positionArray[P+2]=y[w+2],o.positionArray[P+3]=y[T],o.positionArray[P+4]=y[T+1],o.positionArray[P+5]=y[T+2],o.positionArray[P+6]=y[D],o.positionArray[P+7]=y[D+1],o.positionArray[P+8]=y[D+2],o.material.flatShading===!0){let C=(v[w+0]+v[T+0]+v[D+0])/3,b=(v[w+1]+v[T+1]+v[D+1])/3,A=(v[w+2]+v[T+2]+v[D+2])/3;o.normalArray[P+0]=C,o.normalArray[P+1]=b,o.normalArray[P+2]=A,o.normalArray[P+3]=C,o.normalArray[P+4]=b,o.normalArray[P+5]=A,o.normalArray[P+6]=C,o.normalArray[P+7]=b,o.normalArray[P+8]=A}else o.normalArray[P+0]=v[w+0],o.normalArray[P+1]=v[w+1],o.normalArray[P+2]=v[w+2],o.normalArray[P+3]=v[T+0],o.normalArray[P+4]=v[T+1],o.normalArray[P+5]=v[T+2],o.normalArray[P+6]=v[D+0],o.normalArray[P+7]=v[D+1],o.normalArray[P+8]=v[D+2];if(o.enableUvs){let C=o.count*2;o.uvArray[C+0]=y[w+0],o.uvArray[C+1]=y[w+2],o.uvArray[C+2]=y[T+0],o.uvArray[C+3]=y[T+2],o.uvArray[C+4]=y[D+0],o.uvArray[C+5]=y[D+2]}o.enableColors&&(o.colorArray[P+0]=_[w+0],o.colorArray[P+1]=_[w+1],o.colorArray[P+2]=_[w+2],o.colorArray[P+3]=_[T+0],o.colorArray[P+4]=_[T+1],o.colorArray[P+5]=_[T+2],o.colorArray[P+6]=_[D+0],o.colorArray[P+7]=_[D+1],o.colorArray[P+8]=_[D+2]),o.count+=3}this.addBall=function(y,v,_,w,T,D){let P=Math.sign(w);w=Math.abs(w);let C=D!=null,b=new Rt(y,v,_);if(C)try{b=D instanceof Rt?D:Array.isArray(D)?new Rt(Math.min(Math.abs(D[0]),1),Math.min(Math.abs(D[1]),1),Math.min(Math.abs(D[2]),1)):new Rt(D)}catch{b=new Rt(y,v,_)}let A=this.size*Math.sqrt(w/T),F=_*this.size,k=v*this.size,G=y*this.size,$=Math.floor(F-A);$<1&&($=1);let X=Math.floor(F+A);X>this.size-1&&(X=this.size-1);let Z=Math.floor(k-A);Z<1&&(Z=1);let W=Math.floor(k+A);W>this.size-1&&(W=this.size-1);let J=Math.floor(G-A);J<1&&(J=1);let M=Math.floor(G+A);M>this.size-1&&(M=this.size-1);let E,B,N,R,z,U,I,Y,K,st,ut;for(N=$;N<X;N++)for(z=this.size2*N,Y=N/this.size-_,K=Y*Y,B=Z;B<W;B++)for(R=z+this.size*B,I=B/this.size-v,st=I*I,E=J;E<M;E++)if(U=E/this.size-y,ut=w/(1e-6+U*U+st+K)-T,ut>0){this.field[R+E]+=ut*P;let it=Math.sqrt((E-G)*(E-G)+(B-k)*(B-k)+(N-F)*(N-F))/A,V=1-it*it*it*(it*(it*6-15)+10);this.palette[(R+E)*3+0]+=b.r*V,this.palette[(R+E)*3+1]+=b.g*V,this.palette[(R+E)*3+2]+=b.b*V}},this.addPlaneX=function(y,v){let _=this.size,w=this.yd,T=this.zd,D=this.field,P,C,b,A,F,k,G,$=_*Math.sqrt(y/v);for($>_&&($=_),P=0;P<$;P++)if(k=P/_,A=k*k,F=y/(1e-4+A)-v,F>0)for(C=0;C<_;C++)for(G=P+C*w,b=0;b<_;b++)D[T*b+G]+=F},this.addPlaneY=function(y,v){let _=this.size,w=this.yd,T=this.zd,D=this.field,P,C,b,A,F,k,G,$,X=_*Math.sqrt(y/v);for(X>_&&(X=_),C=0;C<X;C++)if(k=C/_,A=k*k,F=y/(1e-4+A)-v,F>0)for(G=C*w,P=0;P<_;P++)for($=G+P,b=0;b<_;b++)D[T*b+$]+=F},this.addPlaneZ=function(y,v){let _=this.size,w=this.yd,T=this.zd,D=this.field,P,C,b,A,F,k,G,$,X=_*Math.sqrt(y/v);for(X>_&&(X=_),b=0;b<X;b++)if(k=b/_,A=k*k,F=y/(1e-4+A)-v,F>0)for(G=T*b,C=0;C<_;C++)for($=G+C*w,P=0;P<_;P++)D[$+P]+=F},this.setCell=function(y,v,_,w){let T=this.size2*_+this.size*v+y;this.field[T]=w},this.getCell=function(y,v,_){let w=this.size2*_+this.size*v+y;return this.field[w]},this.blur=function(y=1){let v=this.field,_=v.slice(),w=this.size,T=this.size2;for(let D=0;D<w;D++)for(let P=0;P<w;P++)for(let C=0;C<w;C++){let b=T*C+w*P+D,A=_[b],F=1;for(let k=-1;k<=1;k+=2){let G=k+D;if(!(G<0||G>=w))for(let $=-1;$<=1;$+=2){let X=$+P;if(!(X<0||X>=w))for(let Z=-1;Z<=1;Z+=2){let W=Z+C;if(W<0||W>=w)continue;let J=T*W+w*X+G,M=_[J];F++,A+=y*(M-A)/F}}}v[b]=A}},this.reset=function(){for(let y=0;y<this.size3;y++)this.normal_cache[y*3]=0,this.field[y]=0,this.palette[y*3]=this.palette[y*3+1]=this.palette[y*3+2]=0},this.update=function(){this.count=0;let y=this.size-2;for(let v=1;v<y;v++){let _=this.size2*v,w=(v-this.halfsize)/this.halfsize;for(let T=1;T<y;T++){let D=_+this.size*T,P=(T-this.halfsize)/this.halfsize;for(let C=1;C<y;C++){let b=(C-this.halfsize)/this.halfsize,A=D+C;p(b,P,w,A,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}},t4=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),pc=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var Ee=(i=0,t=0,e=0)=>new Q(i,t,e),No=i=>new Rt(i),{sin:Et,cos:oe,abs:Se,PI:$e,max:Ss,min:Rd,pow:kv,sqrt:Gi,exp:Fo}=Math,{lerp:mi,clamp:e4,smoothstep:Vt}=Fe,kt=(i,t,e)=>No(i).lerp(No(t),e4(e,0,1)),Xi=1907488,Ts=16775401,ve=!1,Vr=!1;function Ld(i,t=!1){ve=i,Vr=t}var Kf=55,Zt=()=>(Kf=Math.imul(Kf,1664525)+1013904223>>>0)/4294967296;function Yt(i,t=0,e=0,n=0,s=1,r=0,a=0){let o=new he;return i||(Kf=4153),o.position.set(t,e,n),o.rotation.set(0,r,a,"YXZ"),o.scale.setScalar(s),i?.add(o),o}var n4=new Ne({vertexColors:!0,side:fe,specular:6448488,shininess:85}),tu=new Ne({vertexColors:!0,side:fe,specular:1316374,shininess:16}),Id=new dn({vertexColors:!0,side:fe});Id.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",le.normal_fragment_begin.replace("normal *= faceDirection;",""))};tu.onBeforeCompile=i=>{i.vertexShader=`varying vec3 locale;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 locale=position;`),i.fragmentShader=`varying vec3 locale;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 u=fract(locale*vec3(251.7,300.38,238.4));
    u+=dot(u,u.zyx+37.8);
    float grain = fract((u.x+u.y)*u.z);
    vec3 veinure = locale*138.1+sin(locale.zxy*54.3+sin(locale.yzx*120.3));
    float relief = dot(sin(veinure),vec3(.39,.34,.27));
    diffuseColor.rgb*=.891+.207*grain+.089*relief;
  `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    normal = normalize(normal + vec3(relief,grain-.472,.31*relief)*.093);
  `)};function An(i,t,e,n=0){let s=t.attributes.position,r=new Float32Array(s.count*3),a=typeof e=="function"?null:No(e);t.attributes.normal||t.computeVertexNormals();for(let c=0;c<s.count;c++){let l=a||e(s.getX(c),s.getY(c),s.getZ(c));(l.isColor?l:No(l)).toArray(r,c*3)}t.setAttribute("color",new ue(r,3));let o=new Xt(t,n<0?n4:tu);return o.castShadow=o.receiveShadow=!0,i.add(o),(n>0||typeof n=="function")&&i4(o,n),o}function Nt(i,t,e,n,s,r,a,o,c=0,l=0,f=0){let u=Ss(s,r,a)<.15||i.scale.x<.18,h=i.scale.x<.1&&s>.16,d=new Be(1,ve?u?23:47:h?12:u?7:16,ve?u?16:33:h?8:u?5:12);return d.scale(s,r,a).rotateZ(c).rotateY(f).translate(t,e,n),An(i,d,o,l)}function si(i,t,e,n=!1){let s=[],r=[];for(let o=0;o<=i;o++)for(let c=0;c<(n?t:t+1);c++){let l=s.length/3,f=l+(n?t:t+1),u=n&&c===t-1?1-t:1;s.push(...e(o/i,c/t)),o<i&&c<t&&r.push(l,l+u,f,f,l+u,f+u)}let a=new te;return a.setAttribute("position",new Ft(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function Kt(i,t,e,n=0,s=[0,0,1],r=32){ve||(r=Math.max(9,Math.floor(r/2)));let a=new Ge(t.map(d=>Ee(...d))),o=new Ge(t.map(([d,m,g,p,x=p],y)=>Ee(p,x,y)),!1,"catmullrom",.45),c=Ee(...s),l,f,u,h=si((t.length-1)*(ve?r<16?3:7:3),r,(d,m)=>{if(!m){l=a.getPoint(d);let g=a.getTangent(d),p=o.getPoint(d);f=c.clone().cross(g).normalize(),f.lengthSq()<.001&&f.set(0,1,0),u=g.clone().cross(f).normalize().multiplyScalar(Ss(2e-4,p.y)),f.multiplyScalar(Ss(2e-4,p.x))}return l.clone().addScaledVector(f,oe(2*$e*m)).addScaledVector(u,Et(2*$e*m)).toArray()},!0);return An(i,h,e,n)}function Ht(i,t,e,n,s=e){let r=new Ge(t.map(f=>Ee(...f))),a=t.length*(ve?5:2),o=ve?e<.03?7:13:e<.03?4:7,c=new Ti(r,a,e,o,!1),l=c.attributes.position;if(s!==e)for(let f=0;f<=a;f++)for(let u=0;u<=o;u++){let h=f*(o+1)+u,d=r.getPointAt(f/a),m=Ee().fromBufferAttribute(l,h).sub(d).multiplyScalar(mi(1,s/e,f/a)).add(d);l.setXYZ(h,m.x,m.y,m.z)}return An(i,c,n)}function i4(i,t){let e=i.geometry,{position:n,normal:s,color:r}=e.attributes,a=e.index?.array,o=a?a.length:n.count,c=ve?typeof t=="function"?46500:18500:typeof t=="function"?Vr?16400:2670:1270,l=Ee(),f=Ee(),u=Ee(),h=Ee(),d=Ee(),m=Ee(),g=Ee(),p=Ee(),x=Ee(),y=[],v=0;for(let b=0;b<o;b+=3){let A=a?a[b]:b,F=a?a[b+1]:b+1,k=a?a[b+2]:b+2;l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,F).sub(l),u.fromBufferAttribute(n,k).sub(l);let G=Math.floor(m.crossVectors(f,u).length()*.5*c+Zt());G>0&&y.push(A,F,k,G),v+=G}let _=new Float32Array(v*9),w=new Float32Array(v*9),T=new Float32Array(v*9),D=0;for(let b=0;b<y.length;b+=4){let A=y[b],F=y[b+1],k=y[b+2];l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,F).sub(l),u.fromBufferAttribute(n,k).sub(l);for(let G=0;G<y[b+3];G++){let $=Gi(Zt()),X=Zt()*$;h.copy(l).addScaledVector(f,$-X).addScaledVector(u,X),d.fromBufferAttribute(s,A).multiplyScalar(1-$),d.addScaledVector(m.fromBufferAttribute(s,F),$-X).addScaledVector(m.fromBufferAttribute(s,k),X).normalize();let{x:Z,y:W,z:J}=h,M=Et(28*W+4*Et(21*Z-31*J))*.17+Et(93*J+87*W)*.073;m.set(-.86+.44*Zt(),-.78+.29*Zt()+M,-.18+.36*Zt()+M);let E=typeof t=="function"?t(Z,W,J,m):t;m.addScaledVector(d,.26+.36*Zt()-m.dot(d)).normalize().multiplyScalar(E*(.42+.91*Zt())),p.set(.5,.2,1).cross(m).normalize().multiplyScalar(Vr?45e-5+.00104*Zt():83e-5+.00185*Zt()),x.fromBufferAttribute(r,A).multiplyScalar(Vr?.76+.354*Zt()+M*.18:.56+.592*Zt()+M*.35);for(let B=-1;B<2;B++){g.copy(h).addScaledVector(d,B?-.001:.002),B?g.addScaledVector(p,B):g.add(m),g.toArray(_,D),d.toArray(w,D);let N=B?.736:1.55;T[D]=x.x*N,T[D+1]=x.y*N,T[D+2]=x.z*N,D+=3}}}let P=new te;P.setAttribute("position",new ue(_,3)),P.setAttribute("normal",new ue(w,3)),P.setAttribute("color",new ue(T,3));let C=new Xt(P,Id);C.receiveShadow=!0,i.add(C)}function Je(i,t,e,n,s,r=9589792,a=.91){let o=No(r).multiplyScalar(1.38),c=[16763680,16758313,16373101,16295975,14466408].includes(r);for(let l of[-1,1]){let f=Yt(i,t,e,n*l,s,-a*l),u=c?1:.812,h=(d,m,g)=>kt(3154201,1381143,Vt(m,.021,.892));Nt(f,-.147,.044,0,.473,1.08*u,1.322,h),Nt(f,.192,.005,0,.497,.948*u,.977,(d,m,g)=>{let p=Gi(g*g+(m/u)**2),x=.53+.125*oe(29*Math.atan2(m,g))+.056*Et(37*g-21*m);return kt(1117708,o,(1-Vt(p,.69,.958))*x*(1-.41*Vt(m,.027,.441))*1.65)},0,-1),Nt(f,.424,.058,0,.321,.671*u,r===7378502?.201:.514,921104,0,-1),Nt(f,.674,.293*u,.174,.071,.133,.123,15267839,0,-1),ve&&Nt(f,.693,.159*u,.352,.032,.048,.052,14871532),c||(Ht(f,[[-.067,.023,-1.301],[.188,.578,-.696],[.312,.741,.01],[.174,.619,.599],[-.045,.017,1.321]],.114,2890515,.064),Ht(f,[[-.112,.037,-1.21],[.179,-.558,-.523],[.218,-.704,.086],[.149,-.511,.692],[-.126,-.014,1.191]],.065,3745567,.047))}}var Ms;function tn(i,t,e,n=0,s=.08){let r=ve?132:Vr?96:59;Ms?.resolution!==r&&(Ms=new mc(r,tu,!1,!1,ve?22e4:Vr?128e3:42e3));let{field:a,normal_cache:o}=Ms,c=new Sn;a.fill(-4),o.fill(0),Ms.isolation=0;let l=t.map(([x,y,v,_,w,T,D=0,P=0,C=0,b=s])=>{let A=new ce().makeRotationFromEuler(new Pn(C,P,D,"YXZ")).setPosition(x,y,v),F=new Sn(Ee(-_,-w,-T),Ee(_,w,T)).applyMatrix4(A).expandByScalar(b+.024);return c.union(F),{a:_,h:w,w:T,fusion:b,boite:F,m:A.invert().elements}}),f=c.getCenter(Ee()),u=c.getSize(Ee()),h=Ss(...u.toArray())*1.04,d=h/r,m=f.clone().addScalar(-h*.5);for(let{a:x,h:y,w:v,fusion:_,boite:w,m:T}of l){let D=w.min.sub(m).divideScalar(d).floor(),P=w.max.sub(m).divideScalar(d).ceil();for(let C=D.z;C<=P.z;C++)for(let b=D.y;b<=P.y;b++){let A=m.y+b*d,F=m.z+C*d;for(let k=D.x;k<=P.x;k++){let G=m.x+k*d,$=(C*r+b)*r+k,X=(T[0]*G+T[4]*A+T[8]*F+T[12])/x,Z=(T[1]*G+T[5]*A+T[9]*F+T[13])/y,W=(T[2]*G+T[6]*A+T[10]*F+T[14])/v,J=Gi(X*X+Z*Z+W*W),M=(1-J)*J/Gi(1e-6+X*X/(x*x)+Z*Z/(y*y)+W*W/(v*v)),E=a[$],B=Ss(_-Se(M-E),0);a[$]=Ss(E,M)+B*B*.25/_}}}Ms.update();let g=new te,p=Ms.count*3;return g.setAttribute("position",new ue(Ms.positionArray.slice(0,p),3)),g.setAttribute("normal",new ue(Ms.normalArray.slice(0,p),3)),g.scale(h/2,h/2,h/2).translate(...f.toArray()),g.normalizeNormals(),An(i,g,e,n)}function me(i,t,e,n,s=0){let r=i.rotation[t],a=i.userData.anime;return i.userData.anime=o=>{a&&a(o),i.rotation[t]=r+e*Et(o*n+s)},i}function eu(i,t,e){let n=i.geometry.attributes.position,s=n.array.slice(),r=t==="x"?0:t==="y"?1:2;return i.userData.anime=a=>{for(let o=0;o<s.length;o+=3)n.array[o+r]=s[o+r]+e(a,s[o],s[o+1],s[o+2]);n.needsUpdate=!0},i}function nu(i,t,e=29){return(n,s,r)=>{let a=e*n+oe(r*e*.73)*.21,o=e*(s+.388*r),c=Se(Et(a+Math.floor(o)*1.568)*Et(o*3.14159));return kt(i,t,.155+.181*Et(7*n+3*Et(13*s+7*r))+.181*c+.244*Zt())}}function s4(i,t){let n=t?.462:.826,s=.774,r=(u,h,d=0)=>[1.041*Et(u)*oe(h),n*oe(u)+d,s*Et(u)*Et(h)],a=t?7754015:5259825,o=(u,h,d)=>kt(t?3680792:2169882,a,.712+.12*Et(51*u+8*Et(39*d))+.134*Zt()),c=t?14596462:8483156;An(i,si(53,89,(u,h)=>r(u*1.72,h*2*$e),!0),o),Nt(i,0,-.076,0,1.036,.198,.761,c);let l=[1,8,12,16,24],f=[0,.419,.868,1.303,1.571,1.733];for(let u=0;u<l.length;u++){let h=l[u],d=u%2?.5:0,m=f[u],g=f[u+1];for(let p=0;p<h;p++){let x=kt(a,t?13605688:10846286,.291*Zt()),y=si(ve?15:7,ve?19:8,(v,_)=>{let T=mi(m+.014,g-.014,v)+.071*Et($e*_)*(_-.5),D=2*$e*(p+d+mi(.014,1-.014,_))/h,P=Et($e*v)*Et($e*_);return r(T,D).map((b,A)=>b*(1+.043*P)+.007*(A===1?oe(T):Et(T)*(A===0?oe(D):Et(D))))});An(i,y,(v,_,w)=>kt(x,t?14988388:9666666,.124+.084*Et(53*v+7*Et(w*31))+.096*Zt()))}}}function r4(i,t){let e=Yt(i,0,t?0:.686,0,1,t?-.14:0,t?.119:0),n=nu(t?4940078:4668203,t?13287030:12164467);s4(e,t);let s=me(Yt(e,.749,-.032,0,1,-.169),"z",.081,1.341);Kt(s,[[0,0,0,.159],[.223,.012,0,.148],[.436,t?.056:.161,0,.149],[.548,t?.088:.254,0,.112]],n);let r=me(Yt(s,.602,t?.096:.238,0,1,-.132,-.13),"y",.126,1.082);tn(r,[[0,0,0,.251,.205,.211],[.197,-.049,0,.164,.125,.146],[.172,-.116,0,.157,.087,.134]],n),Je(r,.114,.046,.183,.042,6574119,1.061);for(let a of[-1,1]){Ht(r,[[.341,-.086,0],[.294,-.106,.108*a],[.111,-.093,.182*a]],.009,3744027,.004),Nt(r,.313,.017,.065*a,.014,.013,.012,Xi);for(let o of[!0,!1]){let c=o?.638:-.614;if(t){let l=me(Yt(e,c,-.111,a*.395,o?1:.562),"x",.352*a,1.647,o?.971:-.637);l.scale.z=a,Kt(l,[[0,.013,0,.08,.173],[.03,-.034,.23,.09,.19],[.036,-.124,.551,.079,.263],[-.103,-.241,.791,.067,.215],[-.342,-.36,1.061,.042,.131],[-.676,-.431,1.191,.003]],n,0,[1,0,0]);for(let f=0;f<19;f++){let u=f%6/6,h=Math.floor(f/6);Nt(l,.134-h*.13-u*u*.311,-.024-u*.313,.309+u*.841,.064,.016,.051,4082729,-.168)}}else{Kt(e,[[c*.761,-.037,.353*a,.151],[c,-.174,.485*a,.218],[c*1.112,-.356,.497*a,.196],[c*1.182,-.573,.502*a,.149],[c*1.203,-.663,.502*a,.151],[c*1.182,-.686,.502*a,.006]],n);for(let l=-2;l<=2;l++){Nt(e,c*1.184+.132-Se(l)*.021,-.652,.5*a+l*.053,.065,.028,.028,9732967,-.481);for(let f=0;f<4;f++)Nt(e,c*1.114+.171-Se(l)*.021,-.283-f*.068,.487*a+l*.071,.036,.047,.036,n,-.479)}}}}return[t?.62:.736,t?.776:.338,t]}function o4(i,t){let e=t===24,n=t===18,s=e?2700572:n?5456686:2106921,r=nu(s,e?9343305:n?9732954:5661543),a=(m,g,p)=>kt(r(m,g,p),n?11046245:12759943,Vt(-g,.114,.292)),o=e?.314:n?.42:.31,c=Yt(i,0,o,0);Kt(c,[[-1.24,-.047,.031,.067],[-.942,-.031,0,.218,.221],[-.461,0,0,.327,.389],[.219,.026,0,.317,.386],[.691,.044,0,.266,.296],[.977,.119,0,.227,.221],[1.193,e?.141:.255,0,.178,.207]],a,0,[0,0,1],72);let f=me(Yt(c,-.911,-.019,0),"y",.134,1.48);if(Kt(f,[[.08,0,0,.214,.218],[-.371,-.071,-.078,.174,.159],[-.901,-.176,-.306,.127,.106],[-1.385,-.199,-.475,.082],[-1.717,-.22,-.336,.059],[-1.922,-.207,.069,.032],[-1.791,-.202,.473,.009]],r),e){for(let m=0;m<21;m++)for(let g=-2;g<=2;g++){let p=-1.108+m*.099,x=g*.101,y=.334-.092*(p+.054)**2-.134*Se(g)*.26;Kt(c,[[p,y-.046,x,.067,.062],[p-.03,y+.016,x,.062,.047],[p-.073,y+.087,x,.005]],r,0,[0,0,1],11)}for(let m=0;m<12;m++){let g=-.261-m*.108;Ht(f,[[g,.211+.313*g+.068*g*g,.338*g],[g-.091,.326+.313*g+.068*g*g,.344*g]],.056,s,.002)}}else if(!n)for(let m=0;m<20;m++)for(let g of[-1,1]){let p=-.901+m*.081;Nt(c,p,.124+.034*oe(m*2.83),g*(.372-.186*(p+.092)**2),.023+Zt()*.019,.032,.029,kt(14336314,15067838,Zt()))}let u=me(Yt(c,1.131,e?.134:.248,0,1,-.224,e?-.069:.06),"y",.135,1.183);Kt(u,[[-.132,0,0,.18,.203],[.117,.027,0,.229,.259],[.351,.022,0,.158,.219],[e?.809:.587,.025,0,.096,.139],[e?1.061:.701,.054,0,.103,.119],[e?1.178:.762,.046,0,.009]],r,0,[0,0,1],53);let h=e?1.129:.737,d=me(Yt(u,.093,-.064,0,1,0,e?-.172:-.025),"z",e?.091:.022,2.284);Kt(d,[[0,-.042,0,.107,.232],[.308,-.032,0,.091,.204],[h-.231,-.028,0,.066,.132],[h-.094,-.016,0,.016]],(m,g,p)=>kt(s,14137733,Vt(-g,.031,.087))),Je(u,.201,.123,.219,.054,12551988,1.051);for(let m of[-1,1]){if(Nt(u,.192,.177,.167*m,.119,.047,.084,r,-.241),Nt(u,h-.073,.137,.064*m,.023,.014,.02,Xi),e)for(let g=0;g<13;g++){let p=.268+g*.064,x=m*(.223-.114*(p-.166)),y=.033+.044*Zt();Ht(u,[[p,-.011,x],[p+.014,-.028-y,x]],.022,14997167,.002),Ht(d,[[p-.128,-.017,x],[p-.143,.013+y*.711,x]],.016,14997167,.002)}else Ht(u,[[.174,-.087,.221*m],[.386,-.089,.202*m],[.611,-.069,.128*m],[h,-.028,0]],.008,2563094,.004);for(let g of[!0,!1]){let p=g?.651:-.664,x=g?1:-1,y=m*.578;Kt(c,[[p,.031,m*.194,.077],[p-.041*x,.037,m*.387,.128],[p-.189*x,-.056,m*.55,.088],[p-.036*x,-.206,m*.607,.068],[p+.111*x,.052-o,y,.052]],r,0,[0,1,0]);for(let v=-2;v<=2;v++){let _=y+v*.071;Ht(c,[[p+.081*x,.056-o,y],[p+.173*x,.039-o,_],[p+(.359-Se(v)*.056)*x,-o+.011,_+v*.029]],.029,r,.009),Ht(c,[[p+(.332-Se(v)*.056)*x,.018-o,_+v*.024],[p+(.413-Se(v)*.056)*x,-o+.003,_+v*.027]],.013,3811360,.001)}}}if(n){let m=me(Yt(u,.474,-.051,0),"z",.103,7.53);Ht(m,[[0,0,0],[.332,-.016,0],[.565,-.104,.013]],.021,14789257,.014);for(let g of[-1,1])Ht(m,[[.559,-.101,.013],[.679,-.123,.059*g],[.756,-.189,.109*g]],.012,14530199,.001);m.userData.anime=g=>{m.scale.x=.201+.799*Vt(Et(g*3.23),-.625,.331),m.rotation.z=.093*Et(g*7.451)}}return[e?.806:.766,.47]}function a4(i){let n=nu(1066294,2727539),s=[],r=f=>[-.345+oe(9.38*f+.93)*(.877+.201*Et(6.281*f))+.81*f*f*f,-1.126+2.286*f+.182*Et(7.59*f),.586*Et(9.38*f+.93),.04+.154*Vt(f,0,.427)];for(let f=0;f<=36;f++){let[u,h,d,m]=r(f/36);if(s.push([u,h,d,m]),f>2){let g=f/36;Ht(i,[[u,h+m*.49,d],[u-.053,h+m+.05,d],[u-.16,h+m+.127,d]],.053,15114554,.004);for(let p=0;p<8;p++){let x=$e*p/4;Nt(i,u+oe(x)*m*.9,h+m*.19,d+Et(x)*m*.9,.066,.068,.063,kt(1270872,2266991,Zt()))}}}Kt(i,s,n,0,[0,1,0]);let[a,o,c]=s.at(-1),l=me(Yt(i,a,o,c,1,-.372,-.214),"y",.131,1.696);tn(l,[[0,0,0,.34,.261,.261],[.331,-.041,0,.296,.14,.161],[.513,-.043,0,.153,.171,.187]],n),Je(l,.148,.073,.22,.059,15047205,.669);for(let f of[-1,1]){let u=[[-.071,.177,f*.144],[-.104,.333,f*.202],[-.273,.477,f*.268],[-.381,.648,f*.286],[-.461,.719,f*.306]];Ht(l,u,.046,15114554,.004),Ht(l,[u[2],[-.216,.593,f*.253],[-.231,.702,f*.275]],.032,15114554,.002),Nt(l,.571,.091,.086*f,.047,.04,.043,861467),Ht(l,[[.648,-.068,0],[.594,-.086,.16*f],[.342,-.115,.159*f],[.202,-.121,.202*f]],.019,4856592,.009),Ht(l,[[.448,-.087,.151*f],[.482,-.239,.159*f]],.029,15650702,.001),Ht(l,[[.611,.034,.141*f],[.866,.084,.329*f],[.947,-.13,.492*f],[.839,-.373,.667*f],[.924,-.496,.694*f]],.014,15114554,.002);for(let h=0;h<20;h++){let d=h/19;Ht(l,[[.039,.111-d*.272,f*.205],[-.134-.164*d,.143-d*.358,f*(.259+d*.091)],[-.437-.253*d,.331-d*.551,f*(.313+d*.12)]],.045,kt(9713425,15114554,Zt()),.001)}for(let h of[.31,.739]){let[d,m,g]=r(h),p=me(Yt(i,d,m,g),"z",.111,2.024,f);Ht(p,[[0,0,0],[.162,.069,.271*f],[.258,-.068,.357*f],[.482,-.091,.478*f]],.082,1270872,.049);for(let x=-1;x<=1;x++)Ht(p,[[.473,-.089,.478*f],[.591,-.074,.47*f+x*.071],[.652,-.164,.478*f+x*.11]],.03,15114554,.003)}}return[.363,.234,!0]}function Ud(i,t){return t===16?a4(i):t===10||t===20?r4(i,t===20):o4(i,t)}var Ho=12918546,Bd=1399462;var iu=4205347,c4=16299557;function xc(i,t,e,n,s,r,a=.061){let o=Ee(...t),c=Ee(...e).sub(o),l=Ee(...r).normalize(),f=Ee(),u=si(ve?17:9,ve?8:4,(h,d)=>{let m=2*d-1,g=n*Et($e*h)**.524,p=o.clone().addScaledVector(c,h);return p.addScaledVector(l,g*m),p.y+=a*h*h+.012*(1-m*m)-.01*Se(m),p.toArray()});An(i,u,(h,d,m)=>kt(s,2169882,Zt()*.113+.224*Vt(Ee(h,d,m).distanceTo(Ee(...e)),.18,.641))),ve&&(f.copy(o).lerp(Ee(...e),.5),f.y+=.012+a*.25,Ht(i,[[t[0],t[1]+.012,t[2]],f.toArray(),[e[0],e[1]+a+.012,e[2]]],.005,kt(s,Ts,.099),.001))}function l4(i,t){let e=t?14992540:15577407;Kt(i,[[.064,-.037,0,.026],[.169,-.04,0,.096,.112],[.269,-.091,0,.074,.091],[.306,-.164,0,.044,.048],[.317,-.219,0,.007]],t?3549731:7558457),Kt(i,[[.103,.012,0,.084],[.204,.022,0,.124,.116],[.291,.021,0,.103,.102],[.381,-.045,0,.072,.077],[.399,-.143,0,.042,.044],[.358,-.224,0,.004]],(n,s)=>kt(e,2366747,Vt(n-s*.41,.242,t?.517:.43)));for(let n of[-1,1])Nt(i,.253,.061,.102*n,.029,.011,.009,5256480,-.314)}function f4(i,t){let e=t?Ho:iu,n=Yt(i,0,0,0,1,-.002,t?.351:.139);tn(n,[[-.104,0,0,.626,.219,.226],[.235,.037,0,.382,.226,.223],[.507,.141,0,.213,.201,.19]],(a,o)=>t?kt(8984335,Ho,Vt(o,-.176,.181)):kt(iu,10183211,Vt(a,.28,.61)),.019,.098);let s=me(Yt(n,.616,.172,0,t?1.014:.816,-.124,-.183),"y",.174,1.237);Nt(s,0,0,0,.218,.221,.209,t?Ho:10184757,0,.013);for(let a of[-1,1])if(t){Nt(s,.106,-.014,a*.154,.144,.139,.058,15918550,.381,0,.331*a);for(let o=0;o<4;o++)Ht(s,[[.071,-.011-o*.023,.211*a],[.133,-.012-o*.021,.199*a],[.188,-.029-o*.016,.177*a]],.0033,9577496,.001)}else Nt(s,.11,.09,.157*a,.088,.024,.044,8475691,-.348,.008);Je(s,.153,.033,t?.203:.165,.033,t?16373101:16295975,1.183),l4(s,t);let r=me(Yt(n,-.395,0,0),"z",.084,2.073);for(let a=-6;a<=6;a++){let o=a/6;xc(r,[-.011,.023-o*o*.023,o*.121],[t?-1.257+Se(o)*.463:-.696+o*o*.114,-.106-o*o*.057,o*(t?.257:.29)],.063,t?Se(o)<.338?Ho:Bd:iu,[0,0,1],-.069)}for(let a of[-1,1]){let o=me(Yt(n,.211,.075,.096*a,1,0,-.146),"x",.523,t?5.18:2.44,1.013);o.scale.z=a,o.rotation.x=-a*.653,o.userData.anime=l=>{o.rotation.x=a*(-.152-.501*Et(l*(t?5.18:2.44)+1.4))};let c=Yt(o,0,.027,.716);me(c,"x",.289,t?5.18:2.44,.14),Kt(o,[[0,0,0,.139,.256],[-.077,.019,.296,.091,.31],[-.111,.024,.584,.068,.299],[-.074,.039,.781,.049,.223],[.01,.021,.89,.009]],e,0,[1,0,0]);for(let l=0;l<11;l++){let f=l/10,u=t?kt(1193584,1478609,f):kt(2170400,5453095,f);xc(c,[.013-.364*f,0,-.147],[.013-.924*f-.055*oe($e*f),-.126+.036*Et(4*f),.517+.38*Et($e*(f+.161))],.092,u,[1,0,.711*f],.08)}for(let l=0;l<3;l++)for(let f=0;f<14;f++){let u=f/13,h=.129-.086*Et($e*u),d=t?[Bd,c4,Ho][l]:[3615014,5717806,8606763][l],m=kt(d,Ts,Zt()*.043);xc(o,[h,.04+.024*l,.071+u*.621],[h-.673+l*.178-.106*Et(u*$e),.003+l*.022,.088+u*.857],.092,m,[0,0,1],.017),xc(o,[h,-.041-.014*l,.074+u*.617],[h-.654+l*.171-.106*Et(u*$e),-.048-l*.013,.085+u*.857],.089,m,[0,0,1],-.019)}for(let l=0;l<4;l++)Ht(n,[[-.066,-.176,.113*a],[-.289,-.252,.132*a],[-.368,-.235,(.143+l*.019)*a],[-.386,-.21,(.144+l*.023)*a]],.018,t?4867905:12420135,.003)}return[t?1.162:1.04,t?.181:.207,!0]}function u4(i){tn(i,[[0,.781,0,.419,.721,.412,-.132],[.092,1.179,0,.329,.424,.339,-.152],[.122,1.471,0,.277,.407,.295]],(n,s,r)=>{let a=n+.081-.52*Se(r),o=s+.164*oe(6*r);return a>.06&&o<1.394&&(o<1.091||o>1.181)?15853775:1514788},.015,.151);let e=me(Yt(i,.177,1.698,0,1,-.235,-.078),"y",.246,1.353);Nt(e,0,.017,0,.341,.322,.32,(n,s,r)=>s>.122&&s<.223&&n>-.187?15920605:1514274,0,.014),Kt(e,[[.166,-.041,0,.108],[.327,-.066,0,.068,.116],[.489,-.079,0,.046,.071],[.636,-.134,0,.009]],(n,s,r)=>Se(r)>.064&&n>.414?12878447:2367003),Je(e,.208,.038,.241,.038,6965298,1.221);for(let n of[-1,1]){Ht(e,[[.219,.089,.223*n],[.13,.087,.284*n],[.062,.081,.303*n]],.026,13404272,.006),Ht(e,[[.228,.191,.164*n],[.044,.197,.251*n],[-.139,.148,.258*n],[-.217,.007,.224*n],[-.196,-.177,.23*n],[-.04,-.276,.216*n],[.147,-.28,.155*n],[.173,-.291,.08*n]],.043,Ts,.051);let s=me(Yt(i,.039,1.189,.294*n),"x",n*.071,2.781);Kt(s,[[.028,.116,0,.044],[.032,-.039,.094*n,.141,.064],[-.076,-.294,.211*n,.178,.068],[-.234,-.608,.337*n,.104,.04],[-.387,-.794,.354*n,.009]],2501166),Nt(i,.073,.064,.175*n,.282,.06,.142,3484201);for(let r=-1;r<=1;r++)Nt(i,.215,.041,.191*n+r*.104,.167,.041,.041,2695454)}return[.91,.129]}function h4(i){let t=(n,s,r)=>kt(6832684,15654327,.436+.291*Et(31*s+6*oe(24*r+4*n))+.21*oe(44*n+23*s));tn(i,[[0,.777,0,.384,.612,.449,-.236],[.093,1.021,0,.364,.416,.474]],t,.037);let e=me(Yt(i,.115,1.302,0,1,-.541),"y",.308,1.184);Nt(e,0,0,0,.434,.381,.531,t,0,.029);for(let n of[-1,1]){Nt(e,.302,.003,.218*n,.135,.244,.248,t,.109,.024),Nt(e,.378,.015,.214*n,.078,.164,.174,6637360,0,.019),Nt(e,.38,.136,.239*n,.091,.042,.231,15919051,-.338,.024,-.082*n),Ht(e,[[.448,.14,.061*n],[.457,.162,.197*n],[.386,.201,.351*n],[.312,.219,.433*n]],.047,15392955,.009),Nt(i,-.142,.741,.314*n,.254,.552,.158,t,-.493,.024);for(let s=0;s<10;s++)Nt(i,-.243-s*.025,.713-s*.042,.406*n,.093,.239,.052,t,-.531,.014);Ht(i,[[.049,.402,.195*n],[.038,.106,.193*n]],.077,15128232,.062);for(let s=-1;s<=1;s++)Ht(i,[[.037,.117,.194*n],[.173,.072,.192*n+s*.085],[.266,.046,.194*n+s*.11],[.291,.013,.196*n+s*.114]],.031,9925702,.003)}return Je(e,.412,.011,.193,.094,16763680,.221),Kt(e,[[.37,.042,0,.009],[.449,-.025,0,.061,.067],[.527,-.106,0,.042,.034],[.505,-.187,0,.003]],14525245),[1.029,.138]}function d4(i){let t=(n,s,r)=>kt(4470320,9992793,.354+.272*Zt()+.104*Et(28*s+4*Et(17*n))+Et(22*r+n*16)*.119),e=n=>An(i,si((n.length-1)*3,96,(s,r)=>{let a=Rd(n.length-2,Math.floor(s*(n.length-1))),[o,c,l,f]=n[a].map((m,g)=>mi(m,n[a+1][g],s*(n.length-1)-a)),u=r*2*$e,h=.009*Zt(),d=m=>Math.sign(m)*Se(m)**.51;return[o+l*d(oe(u))+h,c+h,f*d(Et(u))+h]},!0),t);e([[0,0,.003,.003],[0,0,.479,.744],[0,.443,.481,.711],[0,.623,.393,.614],[0,.71,.28,.397],[0,1.12,.326,.373]]),e([[.138,.781,.004,.004],[.149,.823,.514,.383],[.103,.983,.541,.415],[0,1.534,.459,.436],[0,1.882,.394,.43],[.028,1.966,.474,.445],[.008,2.027,.511,.458],[0,2.151,.471,.447],[-.041,2.539,.443,.449],[-.012,2.601,.364,.378],[0,2.616,.002,.001]]),e([[.369,1.379,.014,.026],[.556,1.409,.198,.167],[.592,1.493,.228,.12],[.459,1.999,.124,.064],[.404,2.072,.053,.051]]),e([[.474,1.107,.023,.131],[.588,1.139,.04,.293],[.615,1.176,.03,.258],[.537,1.212,.032,.222]]);for(let n of[-1,1])Ht(i,[[.641,1.158,0],[.622,1.151,.152*n],[.552,1.136,.273*n]],.013,2826781),Kt(i,[[.061,1.076,.371*n,.014],[.017,1.212,.423*n,.087,.065],[-.088,1.807,.431*n,.097,.057],[-.081,1.979,.408*n,.011]],t),Nt(i,.38,1.866,.229*n,.016,.045,.112,3220764,-.092,0,.118*n);return[1.49,.156]}function Nd(i,t){return t===8?u4(i):t===9?d4(i):t===25?h4(i):f4(i,t===6)}function p4(i,t){let e=Yt(i,0,0,0,1,-.06,t?.731:-.064),n=(f,u)=>.499*Vt(-u,.252,2)*Et(f*(t?2.16:4.39)+u*1.1),s=t?2504261:3564160,r=t?5399410:8497849,a=(f,u,h)=>.035*Et(78*f+17*Et(26*h)+14*oe(44*u)),o=(f,u,h)=>{let d=u+.071+(f-.12)**2*.187-.077*Et(3*f)+a(f,u,h);return kt(kt(r,Ts,Vt(-d,.014,.225)),s,Vt(d,.076,.412))},c=[[-1.95,-.817,0,.03,.067],[-1.756,-.64,0,.103,.071],[-1.245,-.263,0,.202,.167],[-.68,-.031,0,.31,.277]],l=t?[[.077,.026,0,.421,.421],[.686,.045,0,.48,.434],[1.235,.009,0,.438,.414],[1.649,.009,0,.291,.271],[1.841,.005,0,.029,.041]]:[[-.035,.095,0,.391,.392],[.568,.072,0,.339,.332],[.939,.027,0,.261,.275],[1.184,-.024,0,.167,.188],[1.213,-.104,0,.007]];eu(Kt(e,[...c,...l],o,-1,[0,0,1],64),"y",n),Kt(e,[[-.301,.221,0,.202,.085],[-.369,.355,0,.194,.082],[-.447,.548,0,.093,.041],[-.583,.656,0,.031,.014],[-.668,.681,0,.001]],s,-1);for(let f of[-1,1]){let u=Yt(e);if(u.scale.z=f,eu(Kt(u,[[-1.831,-.707,0,.029,.082],[-1.908,-.771,.186,.061,.215],[-1.932,-.838,.407,.049,.156],[-2.046,-.899,.664,.025,.085],[-2.18,-.905,.803,.001]],s,-1,[1,0,0]),"y",n),t){Kt(u,[[.237,-.096,.277,.08],[.106,-.153,.48,.146,.119],[-.079,-.235,.747,.161,.097],[-.329,-.318,1.016,.136,.072],[-.558,-.397,1.343,.101,.054],[-.783,-.393,1.506,.009]],(h,d,m)=>kt(s,16052956,Vt(m+a(h,d,m),.504,.86)),-1,[0,1,0]);for(let h=0;h<7;h++)Nt(u,.077-h*.113,-.256-h*.029,.742+h*.114,.049,.036,.048,Ts);Ht(u,[[.695,-.039,.436],[.879,.036,.436],[1.443,.038,.356],[1.751,.068,.207],[1.841,.04,0]],.021,1382179,.007);for(let h=0;h<7;h++){let d=h*.173+.037;Ht(u,[[.045,.011-.403*oe(d),.404*Et(d)],[.663,.041-.478*oe(d),.44*Et(d)],[1.236,.008-.44*oe(d),.416*Et(d)],[1.627,.002-.312*oe(d),.282*Et(d)],[1.819,.024-.092*oe(d),.104*Et(d)]],.011,6976375,.006)}for(let h=0;h<6;h++){let d=.856+.146*h;Nt(u,d,.43-.36*(d-1.024)**2,.2-.106*(d-1),.044,.045,.042,4673889)}}else Kt(u,[[.274,-.065,.216,.062],[.227,-.108,.353,.145,.084],[.104,-.245,.597,.152,.064],[-.104,-.37,.757,.093,.036],[-.319,-.45,.832,.002]],s,-1,[0,1,0]),Ht(u,[[.898,-.116,.245],[1.031,-.162,.223],[1.227,-.165,.154],[1.514,-.163,.098],[1.603,-.143,.002]],.012,1911607,.005)}return t?Je(e,.627,-.012,.439,.043,6371608,1.37):(Kt(e,[[.871,-.108,0,.093],[1.037,-.112,0,.169,.242],[1.273,-.139,0,.094,.149],[1.519,-.127,0,.077,.099],[1.609,-.117,0,.006]],(f,u)=>kt(8232622,Ts,Vt(-u,.093,.162)),-1),Je(e,.859,-.013,.29,.042,5716256,1.35),Nt(e,.593,.412,0,.065,.008,.04,2441304)),[t?.49:.47,t?-.198:.252,!0]}function su(i){let e=(s,r,a)=>kt(kt(14998986,10208462,Vt(r,-.3,.037)),1067876,Vt(r,.024,.267));Kt(i,[[-1.516,.044,0,.019],[-1.234,.025,0,.121,.053],[-.932,.015,0,.151,.117],[-.409,.002,0,.277,.182],[.133,0,0,.314,.204],[.712,0,0,.298,.186],[1.104,-.028,0,.211,.159],[1.392,-.084,0,.039,.037],[1.427,-.092,0,.002]],e,-1,[0,0,1],64);for(let s of[-1,1]){Kt(i,[[-1.182,.021,0,.052,.022],[-1.394,s*.096,0,.108,.031],[-1.601,s*.244,0,.078,.024],[-1.806,.412*s,0,.005]],1067876,-1);for(let a=0;a<10;a++)Ht(i,[[-1.207,0,.028],[-1.412,s*(.064+a*.009),.029],[-1.456-a*.034,s*(.128+a*.031),.005]],.005,7579312,.001);for(let a=0;a<30;a++){let o=-1.108+a*.063,c=(o-.184)*.68;for(let l=-4;l<=4;l++){let f=l*.242,u=(.195-.162*c*c)*oe(f);Nt(i,o+l%2*.028,.304*(1-.745*c*c)*Et(f),u*s,.042,.044,.014,kt(e(o,.303*Et(f),u),16186359,Zt()*.22),0,-1)}}Ht(i,[[1.006,.227,.069*s],[.814,.126,.184*s],[.765,-.129,.176*s],[.914,-.25,.057*s]],.016,4678265,.006),Ht(i,[[1.164,-.083,.134*s],[1.293,-.128,.091*s],[1.414,-.096,0]],.01,Xi),Kt(i,[[.709,-.078,.177*s,.014],[.598,-.11,.211*s,.067,.017],[.407,-.196,.275*s,.039,.012],[.306,-.208,.304*s,.001]],5601162,-1);for(let a=0;a<11;a++)Nt(i,.585-.107*a,.093,.19*s,.021,.022,.021,1591649)}Kt(i,[[-.19,.25,0,.152,.024],[-.195,.352,0,.119,.022],[-.212,.431,0,.06,.012],[-.253,.51,0,.001]],1067876,-1);for(let s=0;s<10;s++)Ht(i,[[-.332+s*.021,.26,.024],[-.292+s*.008,.34+s*.014,.016]],.004,6588825,.002);for(let s of[-.778,.017])Kt(i,[[s,-.188,0,.049,.023],[s-.095,-.272,0,.093,.024],[s-.291,-.344,0,.002]],1067876);Je(i,1.088,.046,.16,.086,14466408,1.217)}function m4(i){let t=(e,n,s)=>kt(10693141,16029780,.35+.21*Et(e*12+n*9)+.172*Et(s*31+e*13)+Zt()*.14);Kt(i,[[.021,.067,0,.138],[.071,.298,0,.473,.416],[.033,.643,0,.417,.368],[-.069,1.037,0,.509,.494],[-.118,1.347,0,.47,.451],[-.117,1.577,0,.322,.331],[-.101,1.693,0,.188,.19],[-.094,1.732,0,.003]],t,0,[0,0,1],61);for(let e of[-1,1]){Nt(i,.275,.705,.263*e,.175,.209,.179,t);let n=Yt(i,.363,.694,.364*e,1,-.889*e);Nt(n,0,0,0,.091,.146,.152,9316630),Nt(n,.046,0,0,.087,.113,.134,16759626,0,-1),Nt(n,.097,.012,0,.049,.034,.116,Xi,0,-1),Nt(n,.141,.032,.038,.012,.014,.028,16777197)}for(let e=0;e<8;e++){let n=Yt(i,0,0,0,.91+.11*Et(23*e),e*$e/4-.074),s=.29*Et(e*9.3),r=e%2?1:-1,a=[[.03,.389,0,.201],[.354,.243,0,.172],[.609,.101,.005,.146],[.849,.026+s,.064*r,.117],[1.178,.134+s,.158*r,.088],[1.413,.369+s,.109*r,.066],[1.494,.647+s,.052*r,.054],[1.348,.764+s,.028*r,.041],[1.247,.653+s,.064*r,.028],[1.322,.547+s,.081*r,.007]];if(e===2||e===6||e===7)for(let o of a)o[1]=.347-(o[0]-.071)*.816+Ss(0,o[1]-.121)*.63;me(n,"z",.175,1.52,e*1.731),Kt(n,a,t);for(let o=1;o<a.length-1;o++){let[c,l,f,u]=a[o],[h,d,m,g]=a[o+1],p=Math.ceil(Math.hypot(h-c,d-l)/u*(ve?1.381:.485));for(let x=0;x<p;x++){let y=x/p,v=mi(u,g,y),_=Math.atan2(d-l,h-c);for(let w of ve?[-1,1]:[0]){if(!ve&&v<.065)continue;let T=Yt(n,mi(c,h,y)+Et(_)*v*.91,mi(l,d,y)-oe(_)*v*.91,mi(f,m,y)+w*v*.445,v,0,_);Nt(T,0,0,0,ve?.342:.514,.166,ve?.316:.512,16763281),ve&&Nt(T,0,-.116,0,.184,.076,.166,11950657)}}}}return[.33,-.049,!0]}function Fd(i,t){if(t===1)return m4(i);if(t===3){let e=me(Yt(i,0,0,0,1,-.125,.229),"y",.177,5.23);return su(e),[.281,.113,!0]}return p4(i,t===13)}var Hd=15722958,ru=7950906,x4=(i,t)=>kt(ru,14137226,Vt(1.46-t,0,.7));function Gr(i,t,e,n,s,r,a=.265,o=.132,c=12154980){let l=Yt(i,e,n,t*s,1,-1.05*t,.23);l.rotation.x=.39*t,Kt(l,[[0,-.074,0,.059,o*.62],[0,0,0,.078,o],[-.02,a*.53,0,.053,o*.74],[-.062,a,0,.007,.004]],r,.021),Kt(l,[[.064,-.015,0,.007],[.066,a*.18,0,.024,o*.72],[.027,a*.57,0,.02,o*.43],[-.034,a*.83,0,.002]],c,.011)}function zd(i,t,e,n=!1,s=!1){let r=(o,c,l)=>kt(t,e,Vt(-c+o*.13,-.03,.15)),a=n?.606:.535;tn(i,[[0,0,0,.327,.296,.311],[.174,-.017,0,.204,.186,.211],[.305,-.071,0,.223,.118,.145,-.169],[a-.112,-.104,0,.134,.097,.116],[.344,-.166,0,.184,.076,.114]],(o,c,l)=>kt(r(o,c,l),7165250,.644*Fo(-((o-.249)**2*400+(c-.043)**2*630+(Se(l)-.185)**2*312))),.027,.073);for(let o of[-1,1])n?(Nt(i,-.117,.196,.231*o,.102,.127,.089,t,-.46,.027),Nt(i,-.067,.222,.271*o,.059,.084,.052,9600106,-.54,.013)):Gr(i,o,-.089,.188,.181,t,.246,.136,s?6899769:12162961),Nt(i,.061,-.079,.145*o,.233,.176,.173,r,-.09,.037);for(let o of[-1,1])if(Ht(i,[[a-.02,-.158,.048*o],[.414,-.171,.116*o],[.327,-.166,.149*o],[.263,-.149,.172*o]],.009,4402729,.002),Nt(i,.212,.118,.159*o,.094,.035,.063,t,-.178,.016),!n)for(let c=0;c<5;c++)Ht(i,[[.398,-.112+c*.009,.122*o],[.355,-.115+c*.021,.222*o],[.218+c*.021,-.177+c*.044,o*(.36+c*.01)]],.0024,6971488,4e-4);Xr(i,a-.017,-.064,n?1.361:.97),Je(i,.245,.044,.193,n?.037:.038,s?14195232:6832414,.8)}function g4(i,t){if(t===28)return b4(i);if(t===30)return ou(i,30,(s,r)=>kt(12429966,Hd,Vt(r,.06,1.18)),.048,1.071,1.151),zd(xi(i,1.45,1.257,0,1.034,-.428,-.113),Hd,13745301,!0),[.574,.214];ou(i,29,(n,s)=>kt(14734779,kt(x4(n,s),14669255,Vt(n-s*.32,.094,.411)*Vt(s,1.26,1.82)),Vt(s,.17,.584)),.042,1.558,.95),Nt(i,-1.152,1.676,0,.191,.126,.112,14994864,-.638,.036);let e=xi(i,1.256,2.391,0,1,-.326,-.19);Nt(e,0,0,0,.323,.287,.241,ru,0,.024),Kt(e,[[.019,.019,0,.087],[.214,-.036,0,.211,.177],[.442,-.104,0,.132,.136],[.583,-.113,0,.14,.145],[.686,-.1,0,.006]],(n,s)=>kt(3679521,11766365,Vt(.551-n+s*.17,0,.34)),.014),Nt(e,.468,-.214,0,.156,.06,.113,12823695,0,.014),Je(e,.164,.058,.206,.039),Xr(e,.628,-.067,1.25);for(let n of[-1,1]){Gr(e,n,-.147,.091,.169,ru,.348,.112,13610130);let s=Yt(e,-.073,.203,.114*n,1,n*.137);s.scale.z*=n;let r=(a,o)=>kt(7622714,15256994,Vt(o,.07,.87));Ht(s,[[0,0,0],[-.132,.309,.139],[-.35,.592,.296],[-.388,.82,.323],[-.236,1.076,.371],[.081,1.292,.441]],.055,r,.003),Ht(s,[[-.056,.174,.075],[.111,.233,.124],[.401,.326,.162],[.548,.53,.197]],.036,r,.002),Ht(s,[[.305,.281,.154],[.521,.288,.211],[.646,.367,.209]],.024,r,.003),Ht(s,[[-.272,.475,.264],[-.183,.639,.325],[.108,.788,.374],[.259,.961,.342]],.034,r,.002);for(let a=0;a<3;a++)Ht(s,[[-.36+.098*a,.891+.125*a,.352],[-.481+.109*a,1.109+.104*a,.377],[-.482+.126*a,1.23+.085*a,.452]],.03,r,.002)}return[.423,.134]}function kd(i,t){return t>=28?g4(i,t):[2,5,7,22,23,26,27].includes(t)?A4(i,t):t===12?D4(i):t===19?w4(i):C4(i,t)}function Xr(i,t,e,n){let s=Yt(i,t,e,0,n);Kt(s,[[0,-.071,0,.002],[.018,-.044,0,.038,.039],[.012,-.003,0,.051,.081],[.006,.026,0,.045,.086],[-.008,.043,0,.028,.065],[-.021,.051,0,.002]],2499366);for(let r of[-1,1])Nt(s,.049,.006,.046*r,.013,.021,.022,855571,.37,0,-.45*r),Ht(s,[[.031,-.018,.08*r],[.036,-.007,.065*r],[.05,.001,.05*r]],.003,1051919);Ht(s,[[.062,.003,0],[.052,-.042,0],[.024,-.081,0]],.002,1052179)}function gc(i){i.traverse(t=>{if(!t.geometry)return;let e=t.geometry.attributes.position;for(let n=0;n<e.count;n++){let s=e.getY(n);s<.032&&e.setY(n,s<=0?0:s*s*(.064-s)/(.032*.032))}t===i&&t.geometry.computeVertexNormals()})}function Od(i,t,e,n){let s=(r,a,o)=>kt(9798510,15460315,Vt(a,.002,.088));gc(Nt(i,e+.028,.08,n,.116,.094,.088,s,-.17,.013));for(let r=0;r<4;r++){let a=r-1.5,o=Se(a)>1,c=e+(o?.083:.109)+t*a*.004,l=n+a*.045;gc(Nt(i,c,.048,l,.077,o?.048:.054,.032,s,-.178,.009,.097*a));let f=c+(o?.06:.064);Ht(i,[[f,.034,l],[f+.014,.031,l+a*.002],[f+.021,.018,l+a*.002]],.0083,7430734,.0016)}}function v4(i,t){let e=Yt(i,-.028,.186,.198*t,.92,t*(-.314+.087*t),.052);e.userData.anime=n=>{let s=Vt(Et(1.37*n+t*1.94),.842,.996);e.rotation.x=t*(.308+t*.061-.129*s),e.rotation.y=-.31*t+.098-.149*t*s},e.rotation.x=t*(.308+t*.061),An(e,si(32,32,(n,s)=>{let r=2*$e*s,a=oe(r),o=Et(r),c=(.142-.075*n)*Gi(1-n**4)*(.071+.929*Vt(n,-.023,.402)),l=.075*a*a,f=o<0?.094*o:.033*o;return[.011+Gi(1-n**6)*(f+l-.012*n),n*.244-.026+.022*(1-a*a)*(1-n),a*c]},!0),(n,s,r)=>{let a=Fo(-((s-.128)**2*251+r*r*167));return kt(15459546,7889749,a*Vt(n,-.027,.023))},(n,s,r,a)=>(a.z=-r*6.4+Zt()*.63-.32,a.y+=1.36,.034+.016*Vt(-s,-.128,-.037)));for(let n=0;n<(ve?563:54);n++){let s=.216+Zt()*.748,r=Zt()>.5?1:-1,a=.122*r*(1-s*.492)*Gi(1-s**4),o=s*.231-.016;Ht(e,[[.048,o,a],[.089+Zt()*.013,o+.019,a*.766],[.078+Zt()*.022,o+.032+Zt()*.038,a*(.059+Zt()*.662)]],.00113,kt(11245959,16645110,Zt()*.53+s*.602),15e-5)}}function y4(i,t){let e=Yt(i,.258,.022,.153*t,.871,-.483*t);e.rotation.x=-t*.052,e.userData.anime=s=>{let r=Vt(Et(s*1.49+.721*Et(.831*s)),.993,1);e.scale.y=.74-.66*r-.043*Et(.932*s)},An(e,si(23,19,(s,r)=>{let a=s*2-1,o=2*r-1,c=(1-a*a)**.731;return[.009+.022*c*(1-.5*o*o),(.035*o+.0013)*c,a*.054]}),2563609);let n=Yt(e,.016,0,-.0046*t);n.userData.anime=s=>{let r=Vt(Et(1.273*s+.18),-.16,.052);n.rotation.y=.285*t+.091-.17*r+.024*Et(5.493*s),n.position.z=-.0046*t+.003*(r-.5),n.rotation.z=.041+.164*Et(.941*s+.1)+.076*Vt(oe(2.17*s),.837,.957)},An(n,si(11,39,(s,r)=>{let a=2*$e*r;return[.023-.014*s*s,.031*s*Et(a),.034*s*oe(a)]},!0),(s,r,a)=>{let o=Gi(r*r+a*a),c=Math.atan2(r,a),l=.064*Et(19*c)+.091*Et(32*c)+.093*Zt(),f=kt(4206626,11770992,.198+.527*Vt(-r,-.022,.024)+l);return kt(f,2496782,Vt(o,.026,.034))},-1),Nt(n,.021,3e-4,0,.0055,.017,.014,1314575,0,-1),Nt(n,.025,.013,.008,.003,.0056,.0065,16186111),Nt(n,.024,.009,.014,.0021,.0024,.0028,12047325),Ht(e,[[.007,.001,-.059],[.019,.026,-.031],[.023,.036,.001],[.016,.031,.034],[.008,.001,.061]],.0063,2957593,.004),Ht(e,[[.006,-.001,-.058],[.02,-.026,-.029],[.02,-.032,.003],[.015,-.029,.026],[.007,.001,.058]],.0048,5061167,.0033)}function _4(i){let t=Yt(i,.51,-.103,0,1.14);Kt(t,[[-.024,-.041,0,.003,.013],[-.003,-.029,0,.024,.032],[.002,-.006,0,.034,.052],[-.002,.013,0,.032,.056],[-.011,.029,0,.023,.039],[-.02,.036,0,.007]],(n,s,r)=>kt(1380884,4339512,Vt(s,-.029,.031)*(.44+.37*Zt())),0,[0,0,1],39);for(let n of[-1,1])Nt(t,.025,.002,.03*n,.006,.012,.014,394761,-.27,0,-.583*n),Ht(t,[[.007,-.009,.05*n],[.019,-.005,.041*n],[.027,.001,.033*n],[.03,.007,.026*n]],.0033,854539,.002),Ht(t,[[.014,.011,.048*n],[.023,.016,.034*n],[.029,.012,.024*n]],.003,5656395,7e-4);Ht(t,[[.034,-.006,0],[.025,-.03,0],[.013,-.044,0],[-.006,-.06,0]],.0018,3680806,.0014)}function b4(i){let t=[[-.437,.543,0,.528,.568,.431,.273],[-.058,.946,-.006,.662,.419,.371,.507],[.271,1.116,0,.45,.401,.358,.59],[.414,1.373,.036,.357,.469,.32,-.335]];for(let a of[-1,1]){let o=.449+.042*a,c=.146*a;t.push([-.374,.356,a*.28,.439,.276,.211,.119],[-.171,.119,a*.242,.367,.135,.124,-.082],[.35+.021*a,.797,a*.179,.131,.391,.121,-.126],[o-.017,.388,c,.079,.367,.084,-.077],[o+.013,.139,c,.083,.117,.077,.156]),Od(i,a,o,c),Od(i,a,.124+.018*a,a*.246)}gc(tn(i,t,(a,o,c)=>kt(11646387,16183522,.43+Vt(a+o*.62,-.51,1.042)*.43+.076*Et(16*o+4*Et(11*c-7*a))),(a,o,c,l)=>(l.x-=.142+.172*Et(31*o+6*a),l.y-=.201+.189*Et(23*a+11*c),l.z+=.246*Et(12*a-13*o+7*c)+.153*Et(35*a+23*o),.021+.101*Vt(o,.162,.838)+.013*Et(a*13-o*7+3*Et(11*c))),.116));let e=Yt(i,.467,1.638,.117,1.103,-1.021,-.196);e.rotation.x=.037,e.userData.anime=a=>{let o=Vt(Et(a*.974+.12),.04,.931);e.rotation.y=-1.071+.214*o+.064*Et(1.667*a),e.rotation.x=.036-.077*Vt(oe(a*1.153),.38,.906),e.rotation.z=-.158+.066*Et(1.18*a)+.016*Et(3.532*a)};let n=[[-.06,.023,0,.353,.288,.336],[.071,.062,0,.238,.216,.224],[.291,-.035,0,.226,.103,.119,-.265],[.171,-.108,0,.154,.075,.123,-.047]];for(let a of[-1,1])n.push([-.046,-.057,.168*a,.267,.207,.183,.185,-.103*a],[.191,.094,.118*a,.112,.049,.097,-.064,-.6*a,0,.029],[.383,-.105,.042*a,.139,.058,.067,.017,.19*a],[-.062,.172,.181*a,.089,.111,.094,.137,-.21*a,.414*a]);let s=(a,o,c)=>Fo(-((a-.244)**2*377+(o-.031)**2*654+(Se(c)-.153)**2*216));tn(e,n,(a,o,c)=>{let l=kt(13815744,16382194,Vt(o+a*.46,-.115,.204)),f=Fo(-((a-.196)**2*56+(o-.043)**2*419+(Se(c)-.224)**2*196));return kt(l,5588281,.861*s(a,o,c)+.235*f)},(a,o,c,l)=>(l.z+=c*3.93,l.y+=.741+o*4.25+.29*Et(29*c+17*a),l.x-=.39,.012+.083*Vt(.33-a,.016,.397)+.032*Vt(o,.034,.19)),.061);let r=Yt(e,.138,-.098,0,.964);r.userData.anime=a=>{r.rotation.z=-.014*Vt(oe(1.8*a),.522,.961)},Kt(r,[[0,-.017,0,.068,.108],[.066,-.044,0,.065,.123],[.173,-.062,0,.05,.106],[.278,-.064,0,.038,.079],[.343,-.053,0,.022,.046],[.361,-.042,0,.002]],(a,o)=>kt(10918794,14998989,Vt(-o,.031,.083)),.018),_4(e);for(let a of[-1,1]){v4(e,a),y4(e,a),Ht(e,[[.508,-.147,0],[.473,-.151,.056*a],[.421,-.155,.083*a],[.341,-.152,.104*a],[.281,-.149,.115*a],[.232,-.157,.112*a]],.0031,5325110,.0011);for(let o=0;o<11;o++){let c=-.123+o*.004,l=.366+Zt()*.078;Ht(e,[[l,c,.091*a],[l-.029,c+.024,.175*a],[l-.211+Zt()*.083,c-.099+.144*Zt(),(.347+Zt()*.072)*a]],.00103,o%3?11245952:15788764,23e-5),Nt(e,l,c,(.104-.142*(l-.383))*a,.003,.003,.003,6772548)}}return gc(Kt(i,[[-.626,.226,-.151,.083],[-.981,.202,-.023,.155],[-1.009,.194,.274,.197],[-.749,.18,.52,.193],[-.348,.161,.577,.172],[.033,.125,.489,.137],[.245,.091,.433,.088],[.36,.063,.361,.037],[.393,.06,.306,.004]],(a,o,c)=>kt(11383994,15986143,Vt(a+o*.68,-.976,.219)),(a,o,c,l)=>(l.x+=1.721,l.z-=a*.735,.029+.077*Vt(o,0,.143)),[0,1,0])),[.386,.159]}var M4=11561513;function xi(i,t,e,n,s,r,a,o=.13){let c=Yt(i,t,e,n,s,r,a);return me(c,"y",o,1.093),me(c,"z",o*.49,1.78)}function S4(i,t,e){let n=Se(e),s=(i-.07*Et(t*5+n*7))/.347,r=(t+.033*oe(i*8-n*6))/.344,a=3,o=3;for(let c=Math.floor(s)-1;c<=Math.floor(s)+1;c++)for(let l=Math.floor(r)-1;l<=Math.floor(r)+1;l++){let f=Et(c*841.457+l*417.326),u=(s-c-.327*Et(184*f))**2+(r-l-.301*oe(86*f))**2;u<a?(o=a,a=u):u<o&&(o=u)}return kt(15717794,kt(8205587,12214564,Et(i*9+t*17)*.34+.42),Vt(o-a,.036,.217)*Vt(t,.26,1.349))}function ou(i,t,e,n,s,r){let a=[[-.811,s,0,.499,.546*r,.441],[.479,s,0,.588,.579*r,.419],[-.103,s-.041,0,.894,.536*r,.46],[.688,s+.135,0,.317,.407*r,.347]];if(t===2&&a.push([-.131,s+.472,0,.607,.42,.338],[-.074,s+.769,0,.313,.309,.208]),t===27&&a.push([.358,s+.236,0,.587,.471,.414]),t===23&&a.push([-.155,s+.081,0,1.211,.736,.62]),t===22&&a.push([.763,s+.621,0,.311,.853,.302,-.281],[1.015,s+1.386,0,.232,.804,.213,-.291]),t===7&&a.push([.938,s+.427,0,.332,.666,.277,-.491],[1.174,s+.773,0,.287,.534,.211,-.643]),t===26&&a.push([.807,s+.349,0,.343,.601,.311,-.314]),t===29&&a.push([.837,s+.405,0,.347,.622,.302,-.493],[1.098,s+.728,0,.238,.343,.217,-.434]),t===30&&a.push([.746,s+.135,0,.657,.511,.471],[1.093,s+.161,0,.478,.384,.369]),t===2&&a.push([.928,s+.048,0,.429,.382,.317],[1.243,s+.483,0,.246,.765,.233,-.463],[1.458,s+.957,0,.244,.391,.215,-.029]),t!==7){let o=t===23?1.59:t===30?1.19:[29,22,2].includes(t)?.769:.948;for(let c of[-1,1])for(let l of[!0,!1]){let f=l?.732:-.873,u=(t===23?.354:.274)*c,h=(l?-.212:.317)*c,d=f+(l?.012:-.11)+h*.637,m=Math.atan2(d-f,s*.594),g=o*(l?.212:.25);a.push([f,s-.055,u,g*1.416,.421*o,g*.94,.094],[f+(l?0:.101),s*.847,u,g*1.036,s*.238,g*.82,.06],[f+(d-f)*.494,s*.611,u,g*.634,s*.262,g*.54,m]);let p=f+h;if(a.push([d,s*.408,u,.122*o,s*.137,.116*o],[.5*(p+d),s*.257,u,.092*o,s*.214,.096*o,Math.atan2(p-d,s*.316)],[p,.16,u,.109*o,.137,.109*o]),[2,22,27,29].includes(t))for(let x of[-1,1])Nt(i,p+.031,.091,u+x*.047*o,.154*o,.092,.067*o,3549988,-.29);else if(t===23){a.push([f+h*.71,s*.496,u,.232,.573,.206,m],[p,.216,u,.236,.319,.208,.119]);for(let x=-1;x<=1;x++)Nt(i,p+.218-Se(x)*.034,.058,u+x*.111,.046,.069,.061,10719612)}else{a.push([p+.055,.118*o,u,.184*o,.104*o,.141*o,-.14]);for(let x=-1;x<=1;x++)Nt(i,p+.138*o,.064*o,u+x*.079*o,.109*o,.065*o,.067*o,e,0,.012),Nt(i,p+.238*o,.036*o,u+x*.079*o,.029*o,.015*o,.012*o,5259577,-.267)}}}tn(i,a,e,n,t===23?.083:.064)}function T4(i,t,e){for(let n of[-1,1])for(let s of[!0,!1]){let r=Yt(i,s?.744:-.844,e,.264*n),a=s?1:-1,o=s?n*.321:n*.481;me(r,"z",.31,7.23,n*.947+a*1.472);let c=s?.636+o:-.708+o,l=s?-1.127-o*.69:-1.227+o*.461;Kt(r,[[-.073,.337,0,.038],[0,-.013,0,.279,.188],[.111,-.367,0,.194,.154],[s?.413:-.212,-.596,0,.124,.107],[s?.548:-.406,-.743,0,.089],[c,l,0,.068],[c+a*.044,l-.153,0,.106,.08]],(f,u)=>kt(14998471,t(f,u+e),Vt(u,-.916,-.681)),.009),Nt(r,c+a*.054,l-.234,0,.128,.101,.102,4075559,-.31)}}function A4(i,t){let e={2:1.55,5:1.107,7:1.534,22:1.866,23:1.255,26:1.109,27:.873}[t],n=t===7?8927251:t===2?12814929:t===23?8617078:t===27?4995631:t===26?7827553:M4,s=t===22?S4:(c,l,f=0)=>kt(n,kt(n,16768436,t===23?.066:.49),Vt(e-l+.073*Et(11*f),.084,.841));ou(i,t,s,t===23?.003:t===27?.052:t===26?.046:.017,e,[7,2,22].includes(t)?.868:t===26?.731:1);let r=me(Yt(i,-1.185,e+.215,0),"y",.341,2.973),a=t===5?1.012:t===7?1.32:t===27?.55:.78;if(t!==26)if(t!==7&&Kt(r,[[.048,.04,0,.079],[-.154,-.148,.058,.056],[-.244,-.514*a,.173,.033],[-.309,-.902*a,.281,.029],[-.579,-1.05*a,.378,.015]],n,.017),t===7)for(let c=0;c<(ve?324:65);c++){let l=(Zt()-.5)*.352,f=Zt();Ht(r,[[0,.054,l*.377],[-.279,.147+l,l*.413],[-.643,.091+l,l*.88],[-.902,-.157+l,l*.42],[-1.331+f*.404,-.219+l*.997,l*1.414]],.018,kt(3481109,7881511,f),.001)}else t!==27&&Nt(r,-.568,-1.041*a,.378,.178,.059,.069,4205602,.379,.049);else Kt(r,[[.077,.025,0,.122],[-.189,-.147,.01,.136],[-.433,-.482,.032,.17],[-.746,-.654,.159,.124],[-.909,-.702,.218,.003]],(c,l)=>kt(3419429,8419180,Vt(c,-.78,-.32)),.075);if([2,7,22].includes(t)){let l=xi(i,t===22?1.246:t===2?1.47:1.347,e+(t===22?1.99:t===2?1.155:1.012),0,t===22?.914:1,-.28,t===7?-.51:-.279);tn(l,[[0,0,0,.326,.298,.225],[.292,-.039,0,.405,.169,.158,-.149],[.554,-.076,0,.161,.136,.159],[.338,-.171,0,.278,.102,.117,-.102]],(u,h,d)=>kt(t===22?11761207:n,t===7?3548706:6835508,Vt(u,.268,.654)),.013,.067),Je(l,.142,.065,.201,.039,7749142,1.18);for(let u of[-1,1])Gr(l,u,-.147,.203,.151,n,t===2?.21:.303,.089,9591877),Nt(l,.627,-.063,.118*u,.045,.023,.019,2694682,.673,0,-.46*u),Ht(l,[[.709,-.123,0],[.632,-.173,.112*u],[.477,-.177,.132*u],[.372,-.184,.114*u]],.009,3744027,.003),t===22&&(Ht(l,[[-.095,.181,.091*u],[-.115,.414,.126*u]],.052,12357723,.036),Nt(l,-.126,.428,.121*u,.054,.062,.047,4730136,0,.023));if(t===7){T4(i,s,e);for(let u=0;u<(ve?218:74);u++){let h=Zt(),d=Zt(),m=.523+h*.661,g=e+.426+.746*h;Ht(i,[[m+.155,g-.11,.042],[m+.026,g+.074,d*.118],[m-.082,g+.069,.186],[m-.163,g+.033-.311*d,.157+d*.091]],.017,kt(2233364,6041886,d),.001)}Ht(l,[[.013,.296,0],[.225,.214,0],[.437,.121,0],[.625,.044,0]],.057,15657433,.014)}else if(t===2)for(let u of[-1,1]){let h=Yt(i,-.087,e+.257,.522*u,1,0,.027);An(h,si(30,60,(d,m)=>[(d-.5)*1.336,m-.51,u*(.061*(1-(m-.5)**2*4)-.163*Vt(m,.284,1))+.011*oe(d*34)]),(d,m,g)=>Se(m)>.415||Se(d)>.569?9512222:Se(m)>.362||Se(d)>.521?16498260:oe(d*34)*oe(m*31)>.055?9711908:2516346);for(let d=0;d<15;d++)Ht(h,[[-.665+d*.093,-.494,0],[-.673+d*.093,-.627,0]],.022,d%2?14195256:10887711,.009);Ht(l,[[-.166,.177,.169*u],[.012,-.141,.208*u],[.479,-.131,.134*u]],.018,10958115),Ht(l,[[.501,.08,0],[.499,.022,.123*u],[.473,-.13,.155*u],[.441,-.255,0]],.02,10035998)}else for(let u=0;u<87;u++)Ht(i,[[.443+u*.006,e+.422+u*.018,0],[.351+u*.0062,e+.465+u*.018,.012]],.028,5845532,.001);return[t===22?.27:.369,.116,t===7]}if(t===5){let c=xi(i,1.009,e+.353,0,1,-.566,-.089);for(let l=0;l<(ve?43:23);l++){let f=l*2.39996,u=Zt(),h=kt(4333583,10112792,u*.713+.206*Et(f));Nt(c,-.224+u*.174,.446*oe(f)-.084,.426*Et(f),.341+u*.128,.165+u*.066,.195,h,.083*oe(f)+.249,.108,-.421*Et(f))}tn(c,[[.129,.012,0,.412,.398,.391],[.311,-.038,0,.264,.245,.286],[.384,-.18,.091,.198,.136,.127],[.384,-.18,-.091,.198,.136,.127],[.344,-.283,0,.196,.119,.149]],(l,f)=>kt(12813895,16244656,Vt(-f+l*.257,.191,.366)),.021),Je(c,.487,.051,.209,.047,12943894,.812);for(let l of[-1,1]){Ht(c,[[.465,.023,.218*l],[.477,-.032,.201*l],[.47,-.099,.19*l]],.014,6368019,.003),Nt(c,.012,.311,.327*l,.119,.146,.094,9654311,-.594,.034),Ht(c,[[.403,-.233,.18*l],[.521,-.247,.101*l],[.572,-.219,0]],.009,Xi);for(let f=0;f<8;f++)Ht(c,[[.521,-.143-.008*f,.162*l],[.479,-.162-.008*f,.31*l],[.347+Zt()*.141,-.366+Zt()*.289,.451*l]],.002,16379872,3e-4)}for(let l=0;l<(ve?332:68);l++){let f=l*2.39,u=.382+.119*Zt(),h=.062+.201*Zt();Ht(c,[[.104,u*oe(f)-.066,u*Et(f)],[-.087,(u+.158)*oe(f)-.085,(u+.159)*Et(f)],[-.274,(u+.203)*oe(f)-.141,(u+.17)*Et(f)],[-.316-h,(u+.234)*oe(f)-.219,(u+.202)*Et(f)]],.012,kt(4727054,11561265,Zt()),.001)}return Xr(c,.551,-.097,1.432),[.473,.179]}if(t===26){let c=xi(i,.963,e+.824,0,1,-.25,1.113);return zd(c,6642767,14866115,!1,!0),[.263,.172]}if(t===23){let c=xi(i,1.057,e+.19,0,1,-.354,-.153);tn(c,[[0,0,0,.518,.595,.524],[.243,.247,0,.371,.4,.439],[.361,-.137,0,.349,.341,.374]],n);let l=Kt(c,[[.364,.152,0,.231],[.573,-.066,0,.208],[.744,-.44,0,.154],[.769,-.943,0,.113],[.934,-1.165,.028,.093],[1.168,-1.124,.126,.078],[1.214,-.971,.173,.058]],(f,u)=>kt(n,5519916,.233+.155*oe(u*141)));l.userData.anime=f=>{l.rotation.x=.124*Et(f*1.04)},Je(c,.449,.021,.351,.034,5518875,1.111);for(let f of[-1,1]){let u=me(Yt(c,.109,.094,.447*f,1,1.114*f),"y",.186,2.45,f);Kt(u,[[.028,.413,0,.021],[-.179,.369,0,.201,.054],[-.253,.104,0,.329,.073],[-.286,-.246,0,.273,.069],[-.196,-.51,0,.076,.031],[-.142,-.582,0,.005]],(h,d)=>kt(7760227,12160371,Vt(h+d*.28,-.485,.123)*.736)),Ht(c,[[.426,-.211,.26*f],[.722,-.441,.232*f],[.937,-.482,.244*f],[1.116,-.406,.277*f]],.071,16246202,.004)}return[.479,.205]}let o=xi(i,.916,e+.017,0,1,-.257,-.402);tn(o,[[0,0,0,.497,.428,.352],[.385,-.079,0,.437,.229,.234,-.172],[.682,-.158,0,.202,.16,.181]],n,.036),Je(o,.197,.035,.317,.037,9194518,1.181),Nt(o,.824,-.142,0,.075,.132,.179,6307382);for(let c of[-1,1])Gr(o,c,-.166,.236,.225,n,.298,.14,7753792),Nt(o,.889,-.14,.073*c,.016,.044,.032,Xi),Ht(o,[[.399,-.279,.158*c],[.541,-.171,.245*c],[.599,-.07,.272*c],[.583,.023,.279*c]],.036,14732198,.003);return[.48,.141]}function Vd(i,t,e,n,s,r,a=.434){for(let o=0;o<13;o++){let c=Zt()-.5;Ht(i,[[e+c*.032,n+.041*c,s*t],[e-.025,n+.043*c+.033,t*(s+.103)],[e-.102+Zt()*.082,n-.058+c*.22,(s+a*.75)*t]],.0022,r,3e-4)}}function D4(i){Kt(i,[[-1.431,.161,0,.068],[-1.19,.162,0,.14,.181],[-.662,.279,0,.253,.309],[-.163,.37,0,.367,.409],[.386,.473,0,.451,.443],[.649,.727,0,.371,.36],[.759,1.053,0,.269,.253],[.879,1.345,0,.244,.22]],(n,s)=>kt(3745053,9856062,Vt(s,.033,1.52)+Zt()*.057),-1);let e=xi(i,.929,1.418,0,1,-.314,.309);tn(e,[[0,0,0,.29,.26,.233],[.219,-.054,0,.254,.142,.156],[.258,-.139,0,.168,.1,.132]],(n,s)=>kt(8607289,13740154,Vt(n-s*.56,.077,.349)),.011),Je(e,.165,.058,.191,.042,4993822,1.05),Xr(e,.43,-.02,1.057);for(let n of[-1,1]){Nt(e,-.129,.032,.217*n,.045,.086,.029,6964013,-.633,.007),Ht(e,[[.436,-.102,.024*n],[.377,-.119,.123*n],[.233,-.109,.158*n]],.009,2169881,.004),Vd(e,n,.386,-.053,.091,16116682);let s=me(Yt(i,.395,.492,.277*n),"x",.05,1.664,n);Kt(s,[[0,.087,0,.111],[.022,-.097,.142*n,.18,.093],[.05,-.341,.199*n,.134,.069],[.272,-.441,.248*n,.072,.126],[.619,-.458,.336*n,.033,.071],[.708,-.458,.35*n,.003]],4928037,-1),Kt(i,[[-1.203,.163,.023*n,.104],[-1.467,.112,.129*n,.071,.122],[-1.689,.071,.268*n,.039,.159],[-1.922,.054,.369*n,.004]],4205604,-1);for(let r=0;r<4;r++)Ht(i,[[-1.547,.123,n*(.091+r*.071)],[-1.832,.085,n*(.248+r*.061)],[-1.939,.052,n*(.258+r*.066)]],.027,3679262,.004)}return[.561,.204]}function w4(i){let t=(r,a,o)=>kt(10575928,14729888,Vt(r-a*.32,.032,.462)),e=[[-.232,.877,0,.608,.452,.45,.496],[.412,.79,0,.279,.311,.304,.133],[.247,1.239,0,.746,.362,.377,.868],[.596,1.71,0,.407,.238,.218,1.118]];for(let r of[-1,1]){e.push([-.091,.754,.288*r,.431,.296,.203,.081],[-.174,.467,.327*r,.394,.139,.129,.733],[-.041,.103,.33*r,.544,.092,.098,.009]),Kt(i,[[.448,1.591,.147*r,.07],[.511,1.428,.262*r,.105],[.464,1.184,.312*r,.082],[.718,1.122,.286*r,.064],[.799,1.003,.253*r,.069],[.821,.908,.217*r,.018]],(a,o)=>kt(3615003,12284996,Vt(o,.929,1.131)),.015);for(let a=-1;a<=1;a++)Nt(i,.489,.071,.327*r+a*.053,.145,.041,.039,3351323,-.089,.007)}tn(i,e,t,.026,.097);let n=me(Yt(i,-.511,.703,0),"y",.071,1.87);Kt(n,[[0,.011,0,.281],[-.338,-.279,-.044,.214],[-.796,-.517,-.129,.139],[-1.418,-.617,-.061,.086],[-1.957,-.656,.131,.044],[-2.116,-.649,.263,.004]],10049846,.019);function s(r){tn(r,[[0,0,0,.27,.25,.19],[.224,-.057,0,.279,.124,.131,-.166],[.292,-.125,0,.173,.091,.109]],(a,o)=>kt(11236686,14860695,Vt(-o,.031,.147)),.016),Je(r,.137,.049,.163,.049,6044188,1.015),Xr(r,.466,-.073,1.092);for(let a of[-1,1])Gr(r,a,-.119,.135,.117,10379322,.38,.096,6833718),Ht(r,[[.457,-.148,.033*a],[.379,-.167,.091*a],[.291,-.161,.114*a]],.006,5255970,.002)}return s(xi(i,.737,2.053,0,1,-.414,-.137)),Nt(i,.371,.741,0,.337,.369,.309,14267018,0,.023),s(xi(i,.633,.933,.086,.503,-.493,-.054,.151)),Ht(i,[[.477,.911,-.247],[.623,.839,-.193],[.701,.784,0],[.631,.84,.194],[.489,.894,.234]],.046,14792332),[.476,.104]}function C4(i,t){let e=t===15,n=t===14,s=t===17,r=t===21,a=15722972,o=2301473,c=6504229,l=(x,y,v)=>n?y<.616&&v>.206?11948829:y>.912&&v<-.217?o:a:e?y>1.006||Se(v)>.436&&y<.691?o:a:s?kt(c,13544567,Vt(x-y*.097,.202,.443)):kt(6512473,a,Vt(x-y*.052,.098,.294)),f=[[-.174,.59,0,.471,.563,.47],[.057,.875,0,.361,.529,.368,-.286]];e&&f.push([.073,.658,0,.599,.645,.614]);for(let x of[-1,1])f.push([-.077,.336,(e?.482:.301)*x,.341,.302,.172,.434],[.212,.126,(e?.517:.291)*x,.289,.109,.13,.142]),!e&&!s&&(r||x===-1)&&f.push([.296,.656,x*.209,.123,.456,.107,.099],[.357,.298,x*.201,.083,.237,.085],[.426,.087,x*.207,.164,.081,.099]);if(tn(i,f,l,n?0:e?.039:.032,.116),r||s||n){let x=me(Yt(i,-.439,.402,0),"y",.104,1.218);r?Kt(x,[[-.036,0,0,.117],[-.317,-.252,-.099,.114],[-.657,-.222,-.167,.116],[-.911,.071,-.182,.119],[-.932,.613,-.166,.122],[-.813,1.117,-.092,.121],[-.988,1.492,.054,.108],[-1.292,1.598,.087,.085],[-1.421,1.482,.059,.009]],(v,_)=>Et(18.9*(_-.669*v))>0?o:a,.036):Kt(x,[[.043,.093,0,.161],[-.312,-.163,.012,.123],[-.488,-.31,.296,.086],[-.372,-.324,.594,.074],[-.057,-.337,.726,.049],[.127,-.341,.797,.009]],s?c:13667137,s?.013:0)}let u=xi(i,.19,1.46,0,e?1.195:r?.892:s?.941:1,-.448,-.041),h=(x,y,v)=>{if(n)return y>.161&&Se(v)>.054?v>0?13067553:o:a;if(s)return kt(c,14728842,Vt(x-y*.946,.18,.487));if(r&&x>.286&&y<.025)return o;let _=((Se(v)-.197+y*.407)/.114)**2+((y-.026)/.163)**2;return kt(o,a,Vt(_,.552,1.221))},d=n?.412:e?.445:.344,m=s?.321:r?.289:.442,g=s?.492:r?.544:.455;if(tn(u,[[0,0,0,d,.367,m],[.168,-.086,0,.234,.193,.196],[g-.147,-.093,0,.179,.104,.138],[g-.117,-.149,0,.126,.068,.106]],h,n?0:.027),n){Nt(u,.462,-.053,0,.029,.035,.063,12941416),Nt(i,.13,1.16,0,.362,.096,.409,11734800),Nt(i,.511,1.089,0,.099,.108,.103,16035620,0,-1);let x=me(Yt(i,.169,.877,.376),"z",.253,3.83);Kt(x,[[0,.013,0,.147],[.169,.234,.148,.137],[.19,.618,.205,.117],[.141,.804,.213,.129],[.134,.891,.211,.007]],a);for(let y=-1;y<=1;y++)Nt(x,.18,.806,.207+y*.071,.099,.088,.061,a)}else Xr(u,g+.012,-.048,e?1.131:s?.836:.742);Je(u,n?.366:e?.396:s?.274:.268,.037,r?.163:s?.181:.177,n?.061:e?.042:s?.046:.059,r?16758313:n?7378502:6897948,.746);for(let x of[-1,1])r||n?Gr(u,x,-.079,.229,r?.176:.263,r?a:x===1?12673316:o,n?.266:.179,.129,r?3288361:13007976):Nt(u,-.101,e?.286:.099,x*(e?.322:.282),e?.138:.077,e?.158:.084,e?.112:.051,e?o:c,-.12,.021),(s||n)&&Vd(u,x,g-.085,-.109,.112,11905942,.306),Ht(u,[[g+.012,-.107,0],[g-.034,-.156,.098*x],[g-.136,-.139,.143*x]],.006,4466465,.002);if(e||s){let x=me(Yt(i,.129,1.064,0),"z",.068,2.331);for(let y of[-1,1]){Kt(x,[[0,.036,.172*y,.091],[.015,-.036,.397*y,.164],[.296,-.156,.427*y,.141],[.55,-.126,.294*y,.112],[.589,-.053,.194*y,.103],[.589,.011,.147*y,.016]],e?o:c,.019);for(let v=-1;v<=1;v++)Nt(x,.621,-.028,.187*y+v*.049,.072,.073,.043,e?o:c,0,.009)}if(s)su(Yt(x,.611,.06,0,.433,1.219,.133));else{let y=Yt(x,.595,-.336,-.122);y.rotation.x=-.48,Ht(y,[[0,0,0],[0,.726,0],[-.13,1.411,.013]],.038,5341991,.029);for(let v=0;v<5;v++){let _=v%2?1:-1;Nt(y,-.039-.016*v,.715+v*.142,_*.149,.051,.23,.024,5935414,-.809,0,1.211*_)}}}return[r?.753:1.101,.179]}function E4(i){let t=new Map;i.traverse(e=>{if(!e.geometry||e.userData.anime)return;let n=e.parent;for(;n!==i&&!n.userData.anime;)n=n.parent;let s=n.id+"_"+e.material.id;t.has(s)||t.set(s,{pivot:n,mat:e.material,meshes:[]}),t.get(s).meshes.push(e)});for(let{pivot:e,mat:n,meshes:s}of t.values()){let r=[],a=e.matrixWorld.clone().invert();for(let c of s){let l=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();l.deleteAttribute("uv"),l.applyMatrix4(new ce().multiplyMatrices(a,c.matrixWorld)),r.push(l)}let o=new Xt(zn(r),n);o.castShadow=o.receiveShadow=!0,e.add(o),r.forEach(c=>c.dispose())}for(let{meshes:e}of t.values())for(let n of e)n.geometry.dispose(),n.removeFromParent()}function Gd(i,t=!1){Ld(t,i===28);let e=Yt(null),n=Yt(e),s=Yt(n),r=[0,1,3,13].includes(i)?Fd:[6,8,9,11,25].includes(i)?Nd:[4,10,16,18,20,24].includes(i)?Ud:kd,[a=.47,o=.19,c=!1]=r(s,i);e.updateMatrixWorld();let l=new Sn().setFromObject(s,!0),f=l.getCenter(new Q),u=2/Math.max(...l.getSize(new Q).toArray());if(!t){n.scale.setScalar(u),n.rotation.y=-Math.atan(a),s.position.copy(f).multiplyScalar(-1);let g=i===28?.032:l.min.y+(c?0:.012);(!c||i===7)&&(s.position.y=-g-(i===7?.95:1)/u),e.updateMatrixWorld(),E4(s)}let h=[];s.traverse(g=>{g.userData.anime&&h.push(g.userData.anime)});let d=s.position.y;function m(g){if(c&&i!==7)n.position.y=.069*Math.sin(1.472*g),n.rotation.z=.061*Math.sin(1.318*g),n.rotation.y=-Math.atan(a)+.117*Math.sin(.82*g);else if(i!==9){let p=.008*Math.sin(2.23*g);s.scale.y=1+p,s.position.y=d-(i===28?0:l.min.y)*p}for(let p of h)p(g)}return{groupe:e,anime:m,azimut:a,haut:o,suspendu:c}}function Xd(i){let s=new Q,r=new Float32Array(256*256).fill(1);i.updateMatrixWorld(!0),i.traverse(f=>{let u=f.geometry?.attributes.position;if(u)for(let h=0;h<u.count;h++){if(s.fromBufferAttribute(u,h).applyMatrix4(f.matrixWorld),s.y>-.51)continue;let d=Math.floor(s.x*80+256*.5),m=Math.floor(s.z*80+256*.5);if(d<0||d>=256||m<0||m>=256)continue;let g=d+m*256;r[g]=Math.min(r[g],Math.max(0,s.y+1))}});let a=new Uint8Array(256*256);for(let f=0;f<256*256;f++){let u=r[f];if(u>=.49)continue;let h=255*Math.exp(-u*6.7),d=3+Math.round(u*80*.65),m=f%256,g=(f-m)/256;for(let p=-d;p<=d;p++)for(let x=-d;x<=d;x++){if(m+x<0||m+x>=256||g+p<0||g+p>=256)continue;let y=f+x+256*p,v=h*Math.exp(-2.2*(x*x+p*p)/(d*d));v>a[y]&&(a[y]=v)}}let o=new Float32Array(256*256),c=new Float32Array(256*256);for(let[f,u]of[[2,.47],[7,.34],[17,.19]]){let h=f*2+1;for(let d=0;d<256;d++){let m=0;for(let g=-f;g<256;g++)g+f<256&&(m+=a[d*256+g+f]),g>f&&(m-=a[d*256+g-f-1]),g>=0&&(o[d*256+g]=m/h)}for(let d=0;d<256;d++){let m=0;for(let g=-f;g<256;g++)g+f<256&&(m+=o[(g+f)*256+d]),g>f&&(m-=o[(g-f-1)*256+d]),g>=0&&(c[g*256+d]+=m*u/h)}}let l=new Rn(new Uint8Array(c),256,256,Do);return l.magFilter=l.minFilter=ze,l.needsUpdate=!0,l}var{sin:De,cos:Dn,PI:Zs,exp:cy,abs:$s,sqrt:ly}=Math,Js=2*Zs,In=(i,t,e)=>new Q(i,t,e),Oo=i=>new Rt(i),{smoothstep:js,lerp:au}=Fe,P4=["calanque","recif","dunes","atlantique","lave","savane","canop\xE9e","pampa","banquise","falaise","basalte","cime","gr\xE8ve","oc\xE9an","jardin","bambous","karst","mangrove","brousse","eucalyptus","lagon","palmes","acacias","mousson","roseaux","cr\xE9puscule","sapins","ch\xEAnaie","toundra","ta\xEFga","glacier"];function R4(i){return typeof i=="number"?i:/islande|renard/.test(i)?28:/laponie|renne/.test(i)?29:/pole-nord|ours/.test(i)?30:Number(i.match(/\d+/)?.[0]??0)}function L4(i){let e=new Uint8Array(262144),n=[4,8,16,32,64,128].map(r=>{let a=Float32Array.from({length:r*r},()=>i()-.5);return(o,c)=>{let l=o*r/256,f=c*r/256,u=l|0,h=f|0,d=(u+1)%r,m=(h+1)%r,g=js(l-u,0,1),p=js(f-h,0,1);return au(au(a[h*r+u],a[h*r+d],g),au(a[m*r+u],a[m*r+d],g),p)}});for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a),c=n[0](a,r)+.59*n[1](a,r)+.38*n[2](a,r),l=n[3](a,r)+.58*n[4](a,r)+.39*n[5](a,r);e[o]=Fe.clamp(126+135*c+42*l,0,255),e[o+1]=Fe.clamp(127+157*l,0,255),e[o+2]=128+248*n[2](r,a),e[o+3]=255*i()}let s=new Rn(e,256,256);return s.wrapS=s.wrapT=vn,s.generateMipmaps=!0,s.minFilter=bn,s.magFilter=ze,s.needsUpdate=!0,s}var I4=`
  uniform sampler2D motif;
  uniform float t,aurore;
  uniform vec3 haut,horizon;
  varying vec3 d;
  void main(){
    vec3 dir=normalize(d);
    vec2 uv=dir.xz/(max(.0,dir.y)+.178);
    vec2 vent=vec2(.0013*t,.00058*t);
    vec2 a=uv*.208+vent;
    float m=texture2D(motif,a).r+.25*texture2D(motif,1.97*a-vent).g;
    float h=max(.0,dir.y);
    float n=smoothstep(.59,.94,m)*smoothstep(.0,.11,h);
    vec3 col=mix(horizon,haut,smoothstep(-.05,.389,h));
    float l=length(dir-normalize(vec3(-.278,.207,-1.)));
    vec3 nuage=mix(horizon*.68,vec3(1.,.945,.849),smoothstep(.54,.91,m));
    col=mix(col,nuage,n*.67);
    col+=vec3(1.,.681,.376)*(.77*exp(-5.3*l)+4.*exp(-77.*l));
    if(aurore>.0){
      float y=dir.y-.212-.059*sin(10.*dir.x+.193*t)-.027*sin(dir.x*24.+.28*t);
      float onde=exp(-19.*abs(y))*smoothstep(-.063,.008,y);
      float rayon=texture2D(motif,vec2(dir.x*.61,.029*t)).g;
      col+=aurore*onde*vec3(.039,.824,.526)*(.43+.83*rayon);
    }
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,U4=`
  uniform sampler2D motif;
  uniform float t;
  uniform vec3 haut,horizon;
  varying vec3 d;
  void main(){
    vec3 dir=normalize(d);
    float y=dir.y+.124;
    vec2 p=dir.xz/(max(.01,dir.y)+.172)*vec2(.52,.38);
    vec2 flot=vec2(.006*t,-.014*t);
    vec4 a=texture2D(motif,p+flot);
    vec4 b=texture2D(motif,p*.48-flot);
    float ecume=smoothstep(.37,.84,a.g*.39+b.r*.63+a.r*.32);
    vec3 col=mix(horizon,haut,smoothstep(-.04,.57,y));
    float sommet=smoothstep(.094,.44,dir.y);
    col*=1.-.49*sommet+.77*ecume*sommet;
    float soleil=exp(-3.16*distance(dir,normalize(vec3(-.249,.43,-1.))));
    float x=(dir.x+.249)/(1.46-dir.y);
    float rais=texture2D(motif,vec2(1.34*x,.012*t)).r;
    float fin=texture2D(motif,vec2(.76*x+.15,.0059*t)).g;
    float voile=smoothstep(-.26,.19,dir.y);
    col+=vec3(.59,1.36,1.41)*soleil*(.844*rais+.318*fin)*(.51+.74*ecume*sommet)*voile;
    col+=vec3(.592,1.,1.)*pow(soleil,11.);
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,B4=`
  uniform sampler2D motif;
  uniform vec3 haut,horizon;
  uniform float t;
  varying vec3 lieu;
  void main(){
    vec2 p=lieu.xz*vec2(.128,.236);
    vec2 flot=vec2(.014*t,-.018*t);
    vec4 a=texture2D(motif,p*.44+flot),b=texture2D(motif,p-.61*flot+.064*a.gb);
    vec3 n=normalize(vec3(.101*(a.r+b.g-1.),1.,.41*(a.g+b.b-1.)));
    vec3 v=normalize(cameraPosition-lieu);
    vec3 r=reflect(-v,n);
    float d=distance(cameraPosition,lieu);
    float l=dot(r,normalize(vec3(-.27,.17,-1.)));
    float s=smoothstep(-.22,.224,r.y);
    vec3 col=mix(haut,horizon*.91,.72*s);
    vec4 c=texture2D(motif,p*vec2(2.2,3.8)+flot*1.76+.06*a.rg);
    float onde=.63*c.g+.45*c.r-.5;
    col*=.91+.46*onde+.121*b.g;
    col+=vec3(1.,.785,.52)*(.21*pow(max(0.,l),74.)+1.26*pow(clamp(l+.052*onde,0.,1.),592.));
    col+=vec3(.224,.286,.429)*smoothstep(.76,.941,b.g+.82*onde);
    col=mix(col,horizon,smoothstep(12.,32.,d));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Wd(i,t,e,n){let s=R4(e),r=P4[s],a=(941+s)*9137,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=(ht,ot)=>ht+(ot-ht)*o(),l=ht=>ht[Math.floor(o()*ht.length)],f=(...ht)=>ht.includes(s),u=f(0,1,3,13,20),h=f(1,20),d=f(8,28,29,30),m=f(28,29,30),g=f(5,7,19,22),p=s===2,x=f(2,4,5,10,18,19,22),y=f(6,17,18,21,23),v=f(6,14,15,17,21,23,25,26,27,29),_=f(17,23,24),w=f(4,8,9,10,11,12,16,18,30),T=f(0,3,6,11,13,16),D=f(13,3),P=f(25,28),C=r==="toundra",b=u?D?344426:489611:P?7834524:v&&!d?10267034:x?16375737:14280936,A=u?D?2529490:829881:P?1194073:x?8563907:4690618,F=new he;F.name="Milieu naturel \xB7 "+r,i.add(F),i.fog=new Va(b,6.72,u?16.1:v?15.7:d?22.8:26.3);let k=L4(o),G={value:0},$=(ht,ot)=>({t:G,haut:{value:Oo(ht)},horizon:{value:Oo(ot)},motif:{value:k},aurore:{value:s===28?.55:0}}),X=new Xt(new Be(21,32,16),new we({uniforms:$(A,b),side:fn,depthWrite:!1,vertexShader:`varying vec3 d;
      void main(){
        d=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*d,1.);
        gl_Position.z=.999999*gl_Position.w;
      }`,fragmentShader:u?U4:I4}));F.add(X),X.frustumCulled=!1,X.renderOrder=-5;let Z=T?-2.751:-1.139;if(w||_){let ht=new Xt(new Ve(68,68).rotateX(-Zs*.5),new we({uniforms:$(d?2315120:_?4087879:1468284,_?9413509:11587797),vertexShader:`varying vec3 lieu;
        void main(){
          lieu=(modelMatrix*vec4(position,1.)).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(lieu,1.);
        }`,fragmentShader:B4}));ht.position.y=Z,F.add(ht)}function W(ht,ot){let gt=Math.hypot(ht,ot),rt=js(gt,.92,3.8),yt=De(ht*1.72+ot*.87)+.46*De(ht*3.58-ot*2.347)+.147*De(ht*12.23+ot*13.9),vt=Dn(ht*.59+ot*.16)*De(ot*.69+ht*.23),It=w||_?js(-ot+.33*$s(ht)+.26*vt,.73,3.02):0,Pt=T&&!n?-2.87:-1,Ot=js(-ot,5.63,16.3),nt=Dn(.356*ht+.283*ot+.59*s)*.627+De(ht*.21-.188*ot)*.72;if(C){let _t=js(gt,.95,2.38),St=De(7.91*ot+2.17*ht+.52*De(3.13*ht))+.31*Dn(20.3*ot+5.9*ht),Lt=De(2.917*ot+1.48*ht+.62*vt),Ut=$s(De(.789*ht+.24*ot+.47*yt))+.31*$s(De(1.37*ot-1.42*ht));return Pt+_t*(.017*St+.065*Lt+.111*vt+.016*yt)+js(-ot,2.2,5.25)*(.38+.24*vt)+Ot*(1.16+.86*nt+.688*Ut+.14*yt)}let Ct=u?-.78+vt*.42:p?1.47+.96*nt:v?.813+.89*nt:g?.782+.792*nt:1.814+.955*nt+.344*vt+.138*yt;return Pt+rt*(p?.254*vt:.038*yt+.126*vt)+Ot*Ct-It*.996}let J=u?10133125:d?13229290:p?14328679:x?10777922:f(9,7)?8425543:v?6771256:7693130,M=d?9481663:f(4,9,10,12)?4999494:u?4091492:x?9529925:6316106,E=new Ve(2,2,C?232:114,C?268:118).rotateX(-Zs*.5),B=E.attributes.position;for(let ht=0;ht<B.count;ht++){let ot=B.getX(ht),gt=B.getZ(ht),rt=ot*(3.28+23*ot*ot),yt=gt*(3.1+(gt>0?5.4:23)*gt*gt);B.setXYZ(ht,rt,W(rt,yt),yt)}E.computeVertexNormals();let N=n?Xd(n):null,R=new dn({color:J});R.onBeforeCompile=ht=>{ht.uniforms.motif={value:k},ht.uniforms.empreinte={value:N},ht.uniforms.t=G,ht.uniforms.roc={value:Oo(M)},ht.defines={...ht.defines,CONTACT:N?1:0,NEIGE:m?1:0,PLONGEE:u?1:0,SABLE:p?1:0,VOL:T?1:0,TOUNDRA:C?1:0},ht.vertexShader=`varying vec3 lieu;
`+ht.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lieu=position;`),ht.fragmentShader=`varying vec3 lieu; uniform float t; uniform sampler2D empreinte; uniform sampler2D motif; uniform vec3 roc;
`+ht.fragmentShader.replace("#include <color_fragment>",`
        vec2 st=lieu.xz+lieu.y*vec2(.17,.61);
        vec4 a=texture2D(motif,st*.19);
        vec4 b=texture2D(motif,st*1.04);
        vec4 c=texture2D(motif,st*2.83);
        float d=length(lieu.xz);
        float creux=exp(-6.*dot(lieu.xz,lieu.xz*vec2(.48,2.4)));
        vec3 terre=diffuseColor.rgb;
        terre=mix(terre,roc,.54*smoothstep(.35,.91,a.r+.276*b.r));
        float grain=fract(52.98219*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        terre*=.221+.46*a.g+.47*b.g+.31*c.r+.482*c.a+.178*grain;
        terre*=1.+.62*(c.g-.5)+.23*(c.r-.5);
        #if TOUNDRA == 1
          vec2 axe=vec2(st.x-.23*st.y,st.y+.23*st.x);
          float trace=texture2D(motif,axe*vec2(.31,2.08)+.085*a.rg).r;
          float neige=.60+.27*a.r+.17*trace+.074*c.g+.13*b.a+.055*grain;
          terre=neige*mix(vec3(.69,.81,.94),vec3(.99,.96,.89),smoothstep(.42,.93,a.r+.14*trace));
          // Quelques reflets de cristaux uniquement pr\xE8s de l'objectif.
          terre+=.38*smoothstep(.868,.958,b.a)*smoothstep(.58,.68,c.b);
        #endif
        #if VOL == 0
          terre*=1.-.28*creux;
          #if CONTACT == 1
            vec2 uvSol=lieu.xz/3.2+vec2(.5);
            float contact=texture2D(empreinte,uvSol).r;
            terre*=mix(vec3(1.),vec3(.11,.155,.21),pow(contact,.73));
          #endif
        #endif
        #if PLONGEE == 1
          vec2 flot=vec2(.021*t,-.029*t);
          vec2 uv=st*.23;
          float s=texture2D(motif,uv+flot).r;
          float l=texture2D(motif,uv*1.27-flot*.74).g;
          float vague=abs(.62*s+.38*l-.446);
          float brillant=1.-smoothstep(.004,.064,vague);
          terre*=vec3(.39,.89,.93)*(.67+.48*l+brillant*.91);
        #else
          float lumiere=texture2D(motif,st*.053+vec2(.008*t,.012*t)).r;
          #if NEIGE == 1
            // Une neige moins r\xE9fl\xE9chissante pr\xE8s du sol. Le grain reste
            // solidaire du terrain pendant les mouvements de la cam\xE9ra.
            terre*=.775+.227*smoothstep(.27,.8,lumiere);
            terre*=.94+.08*b.a;
          #else
            terre*=.45+.791*smoothstep(.156,.719,lumiere);
          #endif
          terre*=.911+.12*smoothstep(.0,.6,d);
          terre*=1.-.22*smoothstep(.72,2.4,d)*(1.-smoothstep(.47,.687,lumiere+.28*b.x));
          #if SABLE == 1
            terre*=.932+.08*sin(37.*lieu.z+8.*a.x+19.*lieu.x);
            terre*=1.13;
          #endif
        #endif
        diffuseColor.rgb=terre;
      `)},R.customProgramCacheKey=()=>[u,p,T,m,C,!!N].join();let z=new Xt(E,R);z.receiveShadow=!0,F.add(z);let U=[],I=[],Y=[],K=[];function st(ht,ot,gt,rt,yt=0,vt=1){let It=U.length/3;return U.push(ht,ot,gt),I.push(rt.r*vt,rt.g*vt,rt.b*vt),Y.push(yt),It}function ut(ht,ot,gt,rt){K.push(ht,ot,rt,ot,gt,rt)}let it=new Si(1,1),V=new Si(1,3),tt=new Me(.56,1,1,7,1,!0),at=new Me(.932,1,1,8,1,!0),lt=new Ye,dt=In(),et=In(0,1,0);function O(ht,ot,gt,rt,yt,vt,It,Pt,Ot,nt=0,Ct=0){let _t=ht.attributes.position,St=U.length/3,Lt=Oo(Pt).multiplyScalar(c(.79,1.14));for(let Wt=0;Wt<_t.count;Wt++){dt.fromBufferAttribute(_t,Wt);let ae=De(dt.x*23.26+gt)+Dn(dt.z*17.53-rt)+De(dt.y*15.54+ot),ee=1+nt*(De(dt.x*7.26+gt)+De(dt.z*12.32+rt)+Dn(dt.y*9.67+ot)+.481*ae)*.277,ne=dt.y;dt.set(dt.x*yt,ne*vt,dt.z*It).multiplyScalar(ee).applyQuaternion(Ot),st(ot+dt.x,gt+dt.y,rt+dt.z,Lt,Ct,.834+.35*ne)}let Ut=ht.index;if(Ut)for(let Wt=0;Wt<Ut.count;Wt++)K.push(St+Ut.getX(Wt));else for(let Wt=0;Wt<_t.count;Wt++)K.push(St+Wt)}function H(ht,ot,gt,rt,yt,vt,It=M,Pt=.27,Ot=0){O(rt>.383&&Ot===0?V:it,ht,ot,gt,rt,yt,vt,It,lt.setFromAxisAngle(et,o()*Js),Pt,Ot)}function L(ht,ot,gt,rt,yt=!1){let vt=ot.clone().sub(ht),It=vt.length();It<1e-4||(lt.setFromUnitVectors(et,vt.normalize()),O(yt?at:tt,(ht.x+ot.x)*.5,(ht.y+ot.y)*.5,(ht.z+ot.z)*.5,gt,It,gt,rt,lt))}function j(ht,ot,gt,rt,yt,vt,It,Pt,Ot,nt=0,Ct=4){let _t=De(rt),St=Dn(rt),Lt=Oo(Pt).multiplyScalar(c(.71,1.12)),Ut,Wt;for(let ae=0;ae<=Ct;ae++){let ee=ae/Ct,ne=It*(.006+De(Zs*(.154+.846*ee))),Te=ht+_t*ee*yt,Oe=ot+vt*ee+nt*De(Zs*ee),qn=gt+St*ee*yt,Kr=Ot*(ee*ee+1e-4),yi=.43+ee*.739,er=st(Te-St*ne,Oe-.32*ne,qn+_t*ne,Lt,Kr,yi),to=st(Te+St*ne,Oe+.32*ne,qn-_t*ne,Lt,Kr,yi);ae&&ut(Ut,Wt,to,er),Ut=er,Wt=to}}let ft=y?[1591341,3432226,3962409,5473081,3235359]:x?[6643490,7632178,5328674,7370297]:[1916460,3231011,5534010,4412979],ct=x?[11961920,13345375,9271865,8745772,10055991]:u?[2383178,3240267,2712901,2321511]:[5467697,4612904,7709499,8228665],mt=[5587761,6440489,5654842,6377269];function wt(ht,ot,gt,rt,yt,vt,It=8){for(let Pt=0;Pt<It;Pt++){let Ot=Pt*2.39,nt=Math.acos(1.944*(Pt+.5)/It-1),Ct=c(.27,.65);H(ht+rt*.737*De(nt)*Dn(Ot),ot+yt*.738*Dn(nt),gt+rt*.733*De(nt)*De(Ot),rt*Ct,yt*Ct,rt*Ct,vt,.421,-.033)}for(let Pt=0;Pt<52;Pt++){let Ot=o()*Js,nt=c(-1,1),Ct=o(),_t=ht+Dn(Ot)*rt*Ct,St=ot+nt*yt*(1-.38*Ct),Lt=gt+De(Ot)*rt*Ct;j(_t,St,Lt,Ot,rt*.45,c(-.33,.25)*yt,rt*.095,vt,.058,.06,2)}}function Dt(ht,ot,gt,rt,yt){let vt=l(mt),It=l(ft),Pt=In(ht,ot-.162,gt),Ot=In(ht+rt*c(-.09,.09),ot+rt*.77,gt+c(-.21,.21)),nt=yt==="palmier"?.022:.032,Ct=Pt.clone().lerp(Ot,.48);Ct.x+=.028*rt,Ct.z-=.056*rt,L(Pt,Ct,nt*1.129*rt,vt),L(Ct,Ot,nt*.739*rt,vt);for(let St=0;St<5;St++){let Lt=St/5*Js;L(Pt.clone().lerp(Ct,.34),In(ht+Dn(Lt)*.094*rt,ot-.04,gt+De(Lt)*.094*rt),nt*.657*rt,vt)}if(yt==="sapin"){for(let St=0;St<14;St++){let Lt=St/14,Ut=Pt.clone().lerp(Ot,.32+.867*Lt),Wt=rt*(.209-.166*Lt);for(let ae=0;ae<9;ae++){let ee=ae/9*Js+o()*.36,ne=In(Wt*De(ee),-.19*Wt,Wt*Dn(ee)).add(Ut),Te=m&&o()>.42;j(Ut.x,Ut.y,Ut.z,ee,Wt,-.295*Wt,Wt*.136,Te?12111580:2442040,-.028,-.047*Wt);for(let Oe=0;Oe<4;Oe++){let qn=ne.clone().lerp(Ut,Oe*.214);j(qn.x,qn.y,qn.z,ee+(.5-Oe%2)*2,Wt*.46,-.22*Wt,Wt*.113,Te?12702936:1587506,-.024)}}}return}if(yt==="palmier"){for(let St=0;St<13;St++){let Lt=St*2.396,Ut=rt*c(.234,.46),Wt=rt*c(-.31,.07),ae=ee=>In(Ut*ee*De(Lt),Wt*ee+.129*rt*De(ee*Zs),Ut*ee*Dn(Lt)).add(Ot);for(let ee=0;ee<4;ee++)L(ae(ee*.25),ae((ee+1)*.25),rt*.004,It);for(let ee=1;ee<=14;ee++)for(let ne of[-1,1]){let Te=ee/15,Oe=ae(Te),qn=rt*(.018+.067*De(Te*Zs));j(Oe.x,Oe.y,Oe.z,Lt+ne*1.04,qn,-.59*qn,.013*rt,l(ft),.043,.005*rt,2)}}return}let _t=yt==="acacia";for(let St=0;St<6;St++){let Lt=Js*(St+.33)/6,Ut=Ct.clone().lerp(Ot,c(0,.68)),Wt=rt*c(.13,_t?.484:.32),ae=In(ht+Wt*Dn(Lt),ot+rt*c(_t?.769:.56,.91),gt+Wt*De(Lt)),ee=Ut.clone().lerp(ae,.48);ee.y+=Wt*.17,L(Ut,ee,.016*rt,vt),L(ee,ae,.011*rt,vt);for(let Te=0;Te<3;Te++){let Oe=ae.clone().add(In(rt*.105*De(Lt+Te),rt*.008,rt*.105*Dn(Lt+Te)));L(ee.clone().lerp(ae,.317*Te),Oe,rt*.0052,vt)}let ne=l(s===14?[11419945,13397034,10759446]:ft);wt(ae.x,ae.y,ae.z,rt*(_t?.224:.186),rt*(_t?.079:.18),ne,_t?6:5)}}if(!u&&!p){let ht=v?14:x?8:3;if(!f(4,8,9,10,11,12,16,28,30)&&s!==15)for(let gt=0;gt<ht;gt++){let rt=(gt%2?1:-1)*c(gt<2?2.657:1.478,gt<2?4.271:10.283),yt=c(gt<2?-4.3:-13.03,gt<2?-2.532:-4.68),vt=c(g?2.77:3.64,v?7.612:g?4.42:5.455),It=f(5,22)?"acacia":f(26,29)?"sapin":y&&gt%3!==1?"palmier":"feuillu";Dt(rt,W(rt,yt),yt,vt,It)}if(s===15)for(let gt=0;gt<51;gt++){let rt=c(-7,7),yt=c(-9,-1.85),vt=In(rt,W(rt,yt)-.1,yt),It=In(rt+c(-.74,.81),c(4,8),yt),Pt=c(.046,.116);for(let Ot=0;Ot<12;Ot++){let nt=vt.clone().lerp(It,Ot/12),Ct=vt.clone().lerp(It,(Ot+1)/12);if(L(nt,Ct,Pt,l([7374397,7371304,5272613]),!0),L(nt,nt.clone().lerp(Ct,.044),Pt*1.116,10394718,!0),o()<.315)for(let _t=0;_t<8;_t++)j(nt.x,nt.y,nt.z,_t*2.38,c(.131,.645),c(-.366,.247),.038,l(ft),.076,.105)}}}if((w||m||u)&&!C)for(let ht=0;ht<(u?8:14);ht++){let ot=c(-12.2,12.2),gt=c(-15.75,-7.56);if(!u&&!m&&$s(ot)<2)continue;let rt=c(.573,3.8),yt=s===16?c(2.6,5.29):d?c(.73,3.074):u?c(.27,.97):c(.651,3.72),vt=Z-.57;if(H(ot,vt,gt,rt,yt,rt*.85,M,.296),d&&H(ot,vt+yt*.421,gt,rt*.786,yt*.637,rt*.7,15135734,.37),s===16){wt(ot,vt+yt*.9,gt,rt*.674,.37,3433029);for(let It=0;It<9;It++){let Pt=It*2.37;H(ot+rt*.591*Dn(Pt),vt+yt*.64,gt+rt*.559*De(Pt),.391,.338,.416,l(ft),.282,-.023)}}}if(!p&&!T&&!C)for(let ht=0;ht<(d?36:116);ht++){let ot=c(-4.37,4.37),gt=c(-5.11,2.25);if(ot*ot+gt*gt<1.53)continue;let rt=c(.029,gt>0?.16:.38)*(w||u?1.84:1),yt=W(ot,gt);H(ot,yt,gt,rt,.739*rt,rt*.83,M),m&&H(ot,yt+.294*rt,gt,rt*.911,rt*.61,rt*.796,16120058)}if(s===12&&H(0,-1.34,.04,1.41,.379,.84,5856086,.078),f(4,10,18))for(let ht=0;ht<21;ht++){let ot=c(-5,5),gt=c(-4.8,1.406);if(ot*ot+gt*gt<2.77||$s(ot)<1.334)continue;let rt=W(ot,gt);for(let yt=0;yt<21;yt++){let vt=yt/21;j(ot,rt,gt,yt*2.39,.51*vt,.48*(1-vt)+.151,.064,l([6982744,4807470,8627300]),.012,.13)}}if(!m&&!d&&!p&&!T)for(let ht=0;ht<685;ht++){let ot=c(-5.26,5.26),gt=c(-6.19,2.49);if(gt>-.264&&$s(ot)<1.18)continue;let rt=c(.086,.346),yt=W(ot,gt);if(yt<Z-.017&&!u||w&&o()<.61)continue;let vt=u?.033:.009;for(let It=0;It<9;It++){let Pt=rt*c(.338,1.39)*(u?2.135:_?1.95:1);j(ot+c(-.126,.126),yt-.027,gt+c(-.129,.129),o()*Js,rt*c(.12,.671),Pt,vt,l(ct),Pt*.26,.088*Pt,3)}if(y&&ht%7===0)for(let It=0;It<8;It++){let Pt=c(.21,.747);j(ot,yt,gt,It*2.391,Pt,Pt*.49,Pt*.17,l(ft),.048,.41*Pt,7)}}if(!T&&!u&&!d&&!p){for(let ht=0;ht<1720;ht++){let ot=c(-3.346,3.346),gt=c(-3.671,1.951),rt=ot*ot+gt*gt,yt=W(ot,gt);if(yt<Z-.03||rt<.67)continue;let vt=c(.034,.18)*($s(ot)<1.034&&gt>-.23?.25:1);for(let It=0;It<4;It++)j(ot+c(-.072,.072),yt-.014,gt+c(-.076,.076),o()*Js,vt*.767,vt*c(.32,1.13),.006,l(ct),vt*.267,.17*vt,2)}for(let ht=0;ht<138;ht++){let ot=c(-2.39,2.39),gt=c(-.884,2.187),rt=c(.008,.045),yt=W(ot,gt);if(ot*ot+gt*gt<.36||yt<Z)continue;let vt=l(v?[7751968,9199910,12814662,7164196]:[8608309,5585180,8677689]);H(ot,yt+.003,gt,rt,rt*.344,rt*.52,vt,.38)}}if(h)for(let ht=0;ht<22;ht++){let ot=c(-4,4),gt=c(-5,.61),rt=W(ot,gt);if(ot*ot+gt*gt<1.722)continue;let yt=l([13059896,12674110,15302982,13264220,16688471]),vt=c(.46,.937),It=In(ot,rt,gt);for(let Pt=0;Pt<8;Pt++){let Ot=In(ot+c(-vt,vt)*.426,rt+c(.231,.713)*vt,gt+c(-.342,.342)*vt);L(It,Ot,.067*vt,yt);for(let nt=0;nt<4;nt++){let Ct=Ot.clone().lerp(It,nt*.16),_t=Ct.clone().add(In(c(-.196,.196)*vt,.318*vt,c(-.138,.138)*vt));L(Ct,_t,.052*vt,yt)}}}if(it.dispose(),V.dispose(),tt.dispose(),at.dispose(),K.length){let ht=new te;ht.setIndex(K),ht.setAttribute("position",new Ft(U,3)),ht.setAttribute("color",new Ft(I,3)),ht.setAttribute("souffle",new Ft(Y,1)),ht.computeVertexNormals();let ot=new dn({vertexColors:!0,side:fe});ot.onBeforeCompile=rt=>{rt.uniforms.motif={value:k},rt.uniforms.t=G,rt.vertexShader=`attribute float souffle; varying vec3 objet; varying float pousse; uniform float t;
`+rt.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          objet=position;
          pousse=souffle;
          float vent=sin(t*1.871+position.z*2.47+position.x*1.057);
          transformed.x+=abs(souffle)*(.68*vent+.36*sin(t*3.1+position.z));
          transformed.z+=abs(souffle)*.39*cos(2.11*t+position.x*2.392);
        `),rt.fragmentShader=`varying vec3 objet; varying float pousse; uniform sampler2D motif; uniform float t;
`+rt.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 uv=objet.xy+objet.z*vec2(.73,.41);
          vec4 n=texture2D(motif,uv*.384)-.5;
          vec4 fin=texture2D(motif,uv*1.024)-.5;
          float q=texture2D(motif,uv*.076+vec2(.0043*t,.0071*t)).r;
          vec3 teinte=diffuseColor.rgb;
          teinte*=.874+.47*n.r+.36*n.g+.25*fin.g+.29*fin.a+.369*fin.r;
          teinte*=.827+.273*q;
          if(pousse<0.){
            vec4 feuilles=texture2D(motif,uv*.824);
            float eclat=.31*feuilles.b+.43*feuilles.g+.53*feuilles.a;
            if(eclat<.39+.231*fin.r)discard;
            teinte*=.35+eclat*eclat*1.59;
            teinte+=vec3(.063,.067,.015)*smoothstep(.74,.98,eclat);
          }
          if(pousse>.003) {
            teinte*=.832+.471*n.g+.438*fin.a+.42*q;
            teinte+=vec3(.055,.078,.016)*smoothstep(.514,.946,q+.274*n.g);
          }
          diffuseColor.rgb=teinte;
        `)};let gt=new Xt(ht,ot);gt.receiveShadow=!0,F.add(gt)}if(u||m||p||v||x){let ht=new te,ot=[],gt=u||m?287:81;for(let yt=0;yt<gt;yt++)ot.push(c(-4.15,4.15),c(-1.92,3.179),c(-5.35,2.39));ht.setAttribute("position",new Ft(ot,3));let rt=new we({uniforms:{t:G,vertical:{value:m?-.324:u?.132:.038},densite:{value:m?.729:u?.361:.203}},transparent:!0,depthWrite:!1,vertexShader:`
        uniform float t,vertical;
        varying float alpha;
        void main(){
          vec3 p=position;
          float f=fract(p.x*45.44+p.z*31.625);
          p.y=mod(p.y+2.+vertical*(.51+f)*t,5.)-2.;
          p.x+=.18*sin(t*(.51+f)+p.z)+.23*sin(.37*t+p.y);
          vec4 v=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp((8.+19.*f)/-v.z,1.,7.);
          alpha=smoothstep(-1.25,-.68,p.y)*(1.-smoothstep(2.4,3.,p.y));
        }`,fragmentShader:`
        varying float alpha;
        uniform float densite;
        void main(){
          float t=1.-smoothstep(.10,.5,distance(gl_PointCoord,vec2(.5)));
          gl_FragColor=vec4(1.,.992,.931,alpha*densite*t);
          #include <colorspace_fragment>
        }`});F.add(new Ur(ht,rt))}return F.addEventListener("removed",()=>{k.dispose(),N?.dispose()}),ht=>{G.value=ht}}window.observeNature=function(i,t){let e=i.querySelector(".habitat"),n=document.createElement("canvas"),s=matchMedia("(pointer:coarse)").matches,r=n.getContext("webgl2",{antialias:!0,powerPreference:"high-performance"});if(!r)return!1;let a=new hs({canvas:n,context:r,antialias:!0}),o=new Qn,c=new Qe(33,1,.05,60),l=new ti(16774119,t===28?2.36:2.1);l.position.set(-4,5,4),l.castShadow=!0,l.shadow.mapSize.setScalar(s?1024:2048),Object.assign(l.shadow.camera,{left:-3,right:3,bottom:-3,top:3,near:.5,far:16}),l.shadow.normalBias=.006,l.shadow.bias=-2e-4,a.shadowMap.enabled=!0,a.shadowMap.type=Ao;let f=new ti(16772556,t===28?.96:1.92);f.position.set(4,3,-4),o.add(l,l.target,f,new xs(13953791,12364198,t===28?1.31:1.61));let u=[4,18,20,24].includes(t),h=u?1.93:t===28?.65:.29,d=u&&t!==20?-.62:t===28?-.105:0;c.position.set(0,h,5.9),c.lookAt(0,d,0);let m=Pd(a,c,s),g=Gd(t);o.add(g.groupe);let p=Wd(o,c,t,g.suspendu?null:g.groupe),x,y=.2,v=0,_=0,w=0,T,D=0,P=0,C=matchMedia("(prefers-reduced-motion: reduce)").matches,b=i.querySelector("[data-nature-pause]"),A=i.querySelector("[data-nature-zoom]"),F=1;A&&(A.hidden=!1,A.onclick=()=>{F=F===1?1.31:1,A.setAttribute("aria-pressed",String(F>1)),A.setAttribute("aria-label",F>1?"Revenir au plan large":"Agrandir"),_=0,$()});function k(){b.hidden=!1,b.innerHTML=C?LucideV4.play+"Animer":LucideV4.pause+"Pause"}function G(W){if(!i.open)return;let J=Math.max(0,Math.min(.075,(W-v)*.001));v=W;let M=e.clientWidth,E=e.clientHeight;if(_!==M||w!==E){_=M,w=E,c.aspect=M/E,c.fov=2*Math.atan(.21/F/Math.min(1,c.aspect))*180/Math.PI,c.updateProjectionMatrix();let B=Math.min(devicePixelRatio,Math.sqrt((s?144e4:336e4)/(M*E)));a.setSize(M*B,E*B,!1)}C||(y+=J),D+=(P-D)*(1-Math.exp(-J*12)),c.position.set(Math.sin(D)*5.9,h,Math.cos(D)*5.9),c.lookAt(0,d+(F-1)*.52,0),g.anime(y),p(y),m.dessine(o),(!C||Math.abs(D-P)>.001)&&(x=requestAnimationFrame(G))}let $=()=>{cancelAnimationFrame(x),x=requestAnimationFrame(G)};b.onclick=()=>{C=!C,k(),$()},n.onpointerdown=W=>{n.setPointerCapture(W.pointerId),T={x:W.clientX,depart:P}},n.onpointermove=W=>{T&&(P=Fe.clamp(T.depart+(T.x-W.clientX)/_,-.34,.34),C&&$())},n.onlostpointercapture=()=>{T=null};let X=new ResizeObserver($);function Z(){X.disconnect(),cancelAnimationFrame(x);let W=new Set;o.traverse(J=>{J.geometry&&W.add(J.geometry);for(let M of[J.material].flat().filter(Boolean)){W.add(M);for(let E of Object.values(M))E?.isTexture&&W.add(E);for(let E of Object.values(M.uniforms||{}))E?.value?.isTexture&&W.add(E.value)}});for(let J of W)J.dispose();l.shadow.dispose(),m.libere(),o.clear(),a.dispose(),n.remove(),a.forceContextLoss()}return i.addEventListener("close",Z,{once:!0}),n.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(x),n.remove(),b.hidden=!0,X.disconnect()}),k(),G(performance.now()),e.append(n),X.observe(e),!0};function qd(i,t,e,n){i.fillStyle="#0674be",i.fillRect(0,0,t,e);for(let s=0;s<e/57+1;s++)for(let r=0;r<t/256+3;r++){let a=r*256-(n*(70+s%5*11)+s*99)%256-130,o=57*s+9*Math.sin(s+r*3+n*1.1);if(i.save(),i.translate(a,o),i.fillStyle=s%3===0?"#0858a7":"#008cce",i.beginPath(),i.moveTo(-42,10),i.quadraticCurveTo(23,-22,96,7),i.quadraticCurveTo(162,27,246,1),i.quadraticCurveTo(208,42,128,26),i.quadraticCurveTo(70,7,-42,10),i.fill(),i.fillStyle="#1fc9e1",i.beginPath(),i.moveTo(20,3),i.quadraticCurveTo(44,-16,122,14),i.quadraticCurveTo(79,6,20,3),i.fill(),(r+2*s)%3===1){i.fillStyle="#d9fff6",i.beginPath(),i.moveTo(72,34),i.bezierCurveTo(161,28,173,55,222,25),i.quadraticCurveTo(205,54,151,46),i.lineTo(174,49),i.fill();let c=2+5*Math.sin(s+r+n*2)**6;i.beginPath();for(let l=0;l<8;l++){let f=l%2?c*.3:c;i.lineTo(78+Math.cos(l*Math.PI/4)*f,24+Math.sin(l*Math.PI/4)*f*1.5)}i.fill()}i.restore()}}var $d="v4/textures/chene-GYR4NYVR.webp";var Jd="v4/textures/toile-KPMNUARU.webp";var gi;function Wi(){if(gi)return gi;let i=459,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=512,n=new Float32Array(e*e);for(let r=8;r<=e;r*=2){let a=Float32Array.from({length:r*r},()=>t()-.5);for(let o=0;o<e;o++){let c=o*r/e,l=c|0,f=c-l,u=l*r,h=(l+1)%r*r;for(let d=0;d<e;d++){let m=d*r/e,g=m|0,p=m-g,x=(g+1)%r;n[o*e+d]+=Math.pow(8/r,.41)*((1-f)*((1-p)*a[u+g]+p*a[u+x])+f*((1-p)*a[h+g]+p*a[h+x]))}}}let s=new Uint8ClampedArray(e*e*4);for(let r=0;r<n.length;r++){let a=r%e,o=r/e|0;s[4*r]=127+n[r]*155,s[4*r+1]=t()*255,s[4*r+2]=128+n[e*(o*7%e)+a]*128,s[4*r+3]=255}return gi=new Rn(new Uint8Array(s.buffer),e,e),gi.wrapS=gi.wrapT=vn,gi.generateMipmaps=!0,gi.minFilter=bn,gi.magFilter=ze,gi.anisotropy=4,gi.needsUpdate=!0,gi}function Zd(i,t){let e=new dn({map:i,side:fe});return e.name=t,e.onBeforeCompile=n=>{n.uniforms.patine={value:Wi()},n.uniforms.lin={value:jd},n.uniforms.pans={value:t==="main"?10:t==="back"?8:t==="jib"?5:1},n.fragmentShader=`uniform sampler2D patine,lin; uniform float pans;
`+n.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`).replace("#include <normal_fragment_maps>",`
        vec2 st=vMapUv;
        vec3 fiber=texture2D(patine,st*3.).rgb-.5;
        float crease=texture2D(patine,st*vec2(8.,1.4)).r-.5;
        vec3 trame=texture2D(lin,st*vec2(2.4,2.4)*clamp(pans*.13,.47,1.)).rgb;
        float seam=abs(fract(st.x*pans)-.5)*2.;
        float dust=texture2D(patine,st*1.6).r-.5;
        float border=1.-smoothstep(.0,.105,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
        float wear=(.5+.55*border)*dust;
        float threads=sin(st.x*1508.)+sin(st.y*1508.);
        float threadWeight=1.-smoothstep(.0008,.0038,max(fwidth(st.x),fwidth(st.y)));
        float grain=1.+fiber.x*.26+fiber.y*.17+crease*.17+wear*.41+(trame.r-.668)*2.92+threads*.052*threadWeight;
        float biais=sin(st.x*192.+7.*st.y+4.*sin(4.2*st.y+2.*st.x));
        float fronce=sin(st.x*103.+st.y*27.+.57*biais)*pow(abs(st.y-.5)*2.,5.);
        float couture=smoothstep(.86,.99,seam);
        grain*=1.-.19*border-.195*couture+.091*fronce;
        grain*=.926+.074*cos(17.39*floor(st.x*pans)+.21);
        vec2 fil=(trame.gb-.5)*.51;
        normal=normalize(normal+vec3(fil+vec2(fiber.y*.109+crease*.173+.13*fronce,fiber.x*.096),0.));
        diffuseColor.rgb*=max(.15,grain)*vec3(.94,.891,.813);
        diffuseColor.rgb*=1.-vec3(.08,.14,.21)*smoothstep(.04,.40,abs(crease+dust))*(.4+border);
      `).replace("#include <opaque_fragment>",`
        vec3 sun=normalize((viewMatrix*vec4(.76,.38,-.59,0.)).xyz);
        float back=max(0.,dot(-normal,sun));
        float lift=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
        float large=exp(-pow(abs(st.x-.65)*2.90,2.)-pow(abs(st.y-.613)*2.24,2.));
        float chaud=(.18+.28*back+.76*large+.07*lift);
        float trans=1.-.29*border-.21*couture;
        vec3 glow=diffuseColor.rgb*vec3(1.,.718,.393)*chaud*trans;
        float soleilBord=smoothstep(.375,.94,st.x);
        float renfort=1.-.23*smoothstep(.267,.55,abs(st.x-.544));
        float eclat=1.+.13*soleilBord+.15*fronce;
        float hauteur=1.-.21*exp(-pow(abs(st.y-.141)*10.,2.))*smoothstep(.38,.75,st.x);
        // Une bande de toile peut occulter la lumi\xE8re qui arrive par l'arri\xE8re.
        vec2 coin=vec2(min(st.x,1.-st.x),min(st.y,1.-st.y));
        float theta=atan(coin.y,coin.x);
        float tension=exp(-5.3*length(coin))*smoothstep(.0,.07,coin.y);
        float plis=.36*sin(16.*theta+3.*st.y)+.22*sin(32.*theta+st.x)+.26*sin(56.*theta);
        float soleil=.42+.58*getShadowMask();
        float pigment=smoothstep(.23,.70,diffuseColor.g);
        outgoingLight=(outgoingLight*.69+glow*soleil*(1.+.599*pigment))*renfort*eclat*hauteur;
        outgoingLight*=1.+tension*plis+smoothstep(.43,1.,st.y)*.054;
        if(pans<6.)outgoingLight*=1.-.19*smoothstep(.15,.43,st.x)*smoothstep(.35,.76,1.-st.y);
        outgoingLight+=diffuseColor.rgb*vec3(.007,.03,.095)*pow(1.-st.y,3.);
        if(pans>6.){
          // La courbure des laizes assombrit les ourlets, \xE9clair\xE9s par la mer.
          float ombre=pow(max(0.,1.-st.x),3.)*smoothstep(.07,.55,st.y);
          float travers=st.y-.19-.32*st.x+.082*sin(4.09*st.x);
          float pli=exp(-pow(abs(travers)*12.,2.))*smoothstep(.3,.96,st.x);
          outgoingLight*=vec3(1.)-vec3(.414,.33,.204)*ombre-.25*pli;
        }else if(pans<2.){
          float alignement=clamp(dot(normal,sun),-1.,1.);
          outgoingLight*=.45+.79*smoothstep(-.5,.75,alignement);
        }
        #include <opaque_fragment>
      `)},e}var cu,jd;async function Qd(){let i=new Hr,t=async e=>{let n=await i.loadAsync(e);return n.wrapS=n.wrapT=vn,n.anisotropy=8,n};[cu,jd]=await Promise.all([t($d),t(Jd)])}var{sin:vi,cos:Pi,PI:vc,pow:H4}=Math,lu=2*vc,Ei=(...i)=>new Q(...i),qi=i=>new Rt(i),{smoothstep:qr,lerp:My}=Fe;function O4(){let i=new Ne({vertexColors:!0,side:fe,specular:10191775,shininess:64});return i.onBeforeCompile=t=>{t.uniforms.patine={value:Wi()},t.vertexShader=`varying vec2 peau;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
peau=uv;`),t.fragmentShader=`varying vec2 peau;uniform sampler2D patine;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 grain=texture2D(patine,peau*vec2(1.,1.1)).rgb-.5;
        float reflet=texture2D(patine,peau*vec2(2.,2.8)).r;
        diffuseColor.rgb*=1.+grain.r*.72+.16*grain.g;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.33,.31),.48*smoothstep(.71,.91,reflet));
      `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+vec3(grain.g,grain.b,grain.r)*.088);
      `)},i}function z4(i,t){let e=[],n=(r,a,o,c,l,f,u,h=0,d=0)=>{let m=new Be(1,c>.31?22:12,c>.31?14:8),g=m.attributes.position,p=[];for(let x=0;x<g.count;x++){let y=typeof u=="function"?u(g.getX(x),g.getY(x),g.getZ(x)):qi(u);p.push(y.r,y.g,y.b)}m.setAttribute("color",new Ft(p,3)),e.push(m.scale(c,l,f).rotateZ(h).rotateY(d).translate(r,a,o))};n(0,-.055,-.268,1.916,2.117,1.686,(r,a)=>qi(5321057).lerp(qi(11564715),qr(a,-.273,1)),.163),n(0,-.504,.693,1.598,1.293,1.015,6832755);for(let r of[-1,1]){n(1.331*r,-.181,.689,.568,.702,.521,7226481,.307*r);for(let a=0;a<4;a++){let o=.42+a*.206;n((.851+.679*Pi(o))*r,.121+.69*vi(o),.894-.19*a*.103,.103,.124,.119,11828109)}n(.786*r,.046,1.224,.741,.726,.469,5452639,-r*.289),n(.739*r,.067,1.483,.578,.547,.29,2957113),n(.718*r,.094,1.586,.493,.451,.248,(a,o,c)=>qi(13456918).lerp(qi(16771476),Math.max(0,c*.958-.176*o))),n(.652*r,.091,1.795,.131,.35,.077,1512227,-r*.035),n(.598*r,.257,1.864,.052,.065,.028,16776435),n(.724*r,.503,1.507,.737,.159,.248,8409217,r*.312,-r*.124),n(.746*r,-.342,1.517,.56,.117,.146,6898026,-r*.153)}let s=new Xt(zn(e),t);return e.forEach(r=>r.dispose()),s.castShadow=s.receiveShadow=!0,i.add(s),s}function k4(){let i=[[.68,-.24],[.79,.02],[1,.294],[.967,.494],[.741,.635],[.528,.539],[.461,.244],[.316,.108],[0,.087]],t=new Nr(i.map(([n,s])=>new Tt(n,s)),8),e=[];for(let n=0;n<t.attributes.position.count;n++){let s=n%i.length,r=qi([10769003,13336449,16100249,16767936,16770500,15903632,10504291,7939913,6760521][s]);e.push(r.r,r.g,r.b)}return t.setAttribute("color",new Ft(e,3)),t}var Yd=[[[-3.74,-2.3,-1.92],[-4.98,1.27,-1.92],[-5.34,3.994,-2.09],[-4.623,5.351,-2.17],[-3.457,5.343,-2.261],[-3.228,4.538,-2.112],[-3.716,4.074,-1.738],[-4.101,4.315,-1.586]],[[-6.39,-2.61,-.374],[-6.59,.396,-.793],[-7.188,2.139,-.763],[-7.793,3.225,-.531],[-7.496,4.019,-.366],[-6.798,4.222,-.225],[-6.496,3.61,-.078],[-6.843,3.412,-.061]],[[3.529,-2.745,-2.773],[4.006,.843,-2.225],[4.804,3.638,-2.495],[4.383,5.096,-2.746],[3.209,5.735,-2.69],[2.65,5.191,-2.29],[2.688,4.205,-2.061],[2.28,3.669,-1.799]],[[7.374,-2.881,-2.376],[7.914,.873,-2.195],[9.188,2.613,-2.15],[9.306,3.907,-1.98],[8.581,4.907,-1.653],[7.822,4.932,-1.423],[7.528,4.41,-1.27],[7.798,4.044,-1.113]],[[-6.845,-2.09,1.031],[-5.689,.641,1.202],[-4.395,1.51,1.747],[-3.142,1.788,2.063],[-2.061,1.34,2.173],[-1.408,.752,1.963],[-.847,.681,1.645],[-.769,1.142,1.49]],[[6.683,-2.04,1.572],[5.886,.63,1.722],[5.126,2.377,1.759],[4.058,3.275,2.062],[2.815,3.023,2.382],[1.84,2.411,2.068],[1.376,1.978,1.786],[1.563,1.611,1.538]]],V4=[.793,.608,.758,.639,.68,.776],Wr=48,Qs=16;function G4(i,t){let e=Yd.map(P=>new Ge(P.map(C=>Ei(...C)))),n=new te,s=[],r=[],a=[],o=e.length*(Wr+1)*(Qs+1),c=new ue(new Float32Array(o*3),3).setUsage(Ln),l=new ue(new Float32Array(o*3),3).setUsage(Ln);for(let[P]of e.entries())for(let C=0;C<=Wr;C++){let b=C/Wr;for(let A=0;A<=Qs;A++){let F=A/Qs,k=r.length/2,G=k+Qs+1;r.push(F,2*b);let $=qi(6832252).lerp(qi(11894454),.54*b+.121+.111*Pi(b*37+P*4+F*lu*2));$.lerp(qi(15304839),qr(Pi(lu*F),.461,.94)*.85),a.push($.r,$.g,$.b),C<Wr&&A<Qs&&s.push(k,k+1,G,G,k+1,G+1)}}n.setAttribute("position",c),n.setAttribute("normal",l),n.setAttribute("uv",new Ft(r,2)),n.setAttribute("color",new Ft(a,3)),n.setIndex(s);let f=new Xt(n,t);f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let u=new Ir(k4(),new Ne({vertexColors:!0,side:fe,specular:8348256,shininess:37}),e.length*2*17);u.instanceMatrix.setUsage(Ln),u.frustumCulled=!1,i.add(f,u);let h=Ei(),d=Ei(),m=Ei(),g=Ei(),p=Ei(),x=Ei(),y=Ei(),v=new ce,_=new Ye,w=Ei(0,1,0),T=Ei(),D=[.36,-.29,-.42,.316,.187,-.213];return(P,C,b)=>{let A=0,F=0,k=P.calme?0:P.coup,G=qr(P.immersion,.18,.89);for(let $=0;$<e.length;$++){let X=e[$],Z=$>3;Z&&(y.set($===4?-.764:1.559,$===4?1.128:.706,1.458),b&&y.applyQuaternion(b.quaternion).add(b.position));for(let J=0;J<X.points.length;J++){let M=X.points[J],E=J/(X.points.length-1),B=1.48*C+$*1.94-4.1*E,N=Yd[$][J];if(M.set(...N),M.x+=E*(.275*vi(B)+.176*Pi(1.7*B)),M.z+=E*.211*Pi(B+.316),M.y+=.245*E*Pi(B)-(.324+E*.676)*(1-P.presence)*(Z?5.182:6.035),!Z)M.y-=G*1.056*E,M.x+=vi(vc*E)*k*($<2?.484:-.458);else{$===5&&(M.y-=k*1.273*qr(E,.196,.746),M.x-=k*.521*vi(vc*E));let R=qr(E,.531,1)*qr(P.presence,.436,.786)*($===4?1:Math.max(k,G));M.lerp(y,R),M.y-=G*($===5?5.8:3.71)*vi(vc*E)}}let W=7;for(let J=0;J<=Wr;J++){let M=J/Wr;X.getPoint(M,h),X.getTangent(M,d);let E=D[$]+.706*vi(5.8*M+C*.733+$);m.set(vi(E),.064,Pi(E)),g.crossVectors(d,m).normalize(),m.crossVectors(g,d).normalize();let B=V4[$]*(.018+.982*H4(1-M,.866))*(1+.035*vi(29*M+C*2));for(let N=0;N<=Qs;N++){let R=lu*N/Qs;p.copy(m).multiplyScalar(Pi(R)).addScaledVector(g,vi(R));let z=B*(1+.038*Pi(3*R));x.copy(h).addScaledVector(p,z),c.setXYZ(A,x.x,x.y,x.z),l.setXYZ(A++,p.x,p.y,p.z)}if(J===W&&J<45){if(W+=J<23?3:2,h.y<-B-.6)continue;for(let N of[-1,1])p.copy(m).multiplyScalar(.884).addScaledVector(g,N*.468),x.copy(h).addScaledVector(p,B*.954),_.setFromUnitVectors(w,p),T.setScalar(B*.361),u.setMatrixAt(F++,v.compose(x,_,T))}}}c.needsUpdate=l.needsUpdate=u.instanceMatrix.needsUpdate=!0,u.count=F}}function Kd(i){let t=new he;t.name="Kraken",t.visible=!1,i.add(t);let e,n;return(s,r,a)=>{if(t.visible=!!s&&s.presence>.01,!t.visible)return;if(!n){let c=O4();e=z4(t,c),n=G4(t,c)}let o=s.calme?0:r;e.position.set(7.107,1.527-4.418*(1-s.presence)+.121*vi(o*1.523),-.371),e.rotation.y=-.112+.063*vi(o*.841),e.rotation.z=-.106+.052*Pi(o*1.204)-.064*s.coup,n(s,o,a)}}function zo(i,t=0){let e=i-t,n=.69+.058*Math.sin(e*.51)+.036*Math.sin(e*.89+.12),s=.84+.102*Math.sin(1.21*e)+.052*Math.sin(2.07*e+.8);return{x:Math.cos(n),z:Math.sin(n),force:s}}function t0(i,t,e,n){let r=Array.from({length:56},()=>[0,0,0]),a;function o(c){a=c;for(let l=1;l<=55;l++){let f=(l-.5)/55,u=zo(c,f*.55-i*.035),h=f*8.4-5.3*c-.38*i,d=u.force*(.37*Math.sin(h)+.118*Math.sin(h*1.7+.35*c))*(.36+.64*f),m=e/55,g=Math.atan2(u.z,u.x)+d,p=.108*Math.sin(h-1.6)+.047*Math.sin(1.79*h)-.29*(1-u.force)*f,[x,y,v]=r[l-1];r[l][0]=x+m*Math.cos(g)*Math.cos(p),r[l][1]=y+m*Math.sin(p),r[l][2]=v+m*Math.sin(g)*Math.cos(p)}}return(c,l,f)=>{f!==a&&o(f);let[u,h,d]=r[Math.round(c*55)],m=.035*c*Math.sin(13*c+5*l-6*f),g=.21*c**6*(1-Math.abs(2*l-1));return[i+u-.76*g-m*.64,t+.07+h-l*(n?.393:.34)*(1-.52*c),d-.64*g+m*.76]}}function yc(i,t){let e=i.geometry,n=e.attributes.position,s=e.attributes.uv,r=n.array.slice();n.setUsage(Ln),i.userData.souffle=a=>{let o=zo(a,.43);for(let c=0;c<n.count;c++){let l=s.getX(c),f=s.getY(c),h=Math.sin(l*Math.PI)*Math.sin(f*Math.PI)*t*(o.force-.84+.042*Math.sin(16*l-3*a+5*f));n.setXYZ(c,r[3*c]+h*o.x,r[3*c+1],r[3*c+2]+h*o.z)}n.needsUpdate=!0,e.computeVertexNormals()}}function e0({second:i,block:t,rod:e,line:n,join:s,flank:r,h:a,w:o,teak:c,oak:l,gold:f,amber:u,rope:h}){let x=J=>new Q(...J),y=(J,M,E)=>x(J).lerp(x(M),E).toArray(),v=(J,M,E,B)=>[J[0]+M,J[1]+E,J[2]+B],_=J=>new Ge(J.map(x)),w=(J,M)=>x(M).sub(x(J)).normalize(),T=new Q(0,1,0),D=(J,M,E,B,N=6)=>e(J,M,E,B,E,N);function P(J,M,E,B,N,R=10){s(new Kn(E,B,5,R).rotateX(Math.PI/2),N,J,M)}function C(J,M,E=1){let B=new Ye().setFromUnitVectors(T,M);function N(R,z){s(R.scale(E,E,E).applyQuaternion(B),z,J)}N(new Kn(.051,.013,5,12).scale(1,1.51,1),3745572),N(new Me(.047,.047,.044,10).rotateX(Math.PI/2),4273969);for(let R of[-1,1])N(new Be(1,8,5).scale(.052,.085,.017).translate(0,0,R*.029),l),N(new Me(.019,.019,.011,7).rotateX(Math.PI/2).translate(0,0,R*.047),3745572),N(new Me(.01,.012,.013,6).rotateX(Math.PI/2).translate(0,0,R*.053),f)}function b(J,M,E){let B=w(J,M),N=x(J),R=(U,I,Y)=>N.clone().addScaledVector(B,I).add(new Q(U,0,Y*E)).toArray();for(let U of[0,.205]){D(R(0,U,-.03),R(0,U,.033),.057,3745572,9),D(R(0,U,.033),R(0,U,.047),.045,c,9);for(let I of[-1,0,1]){let Y=U+(U?1:-1)*(I?.012:-.013);D(R(.024*I,Y,.047),R(.024*I,Y,.053),.012,4273969,5),U||D(R(.024*I,Y,.052),R(.024*I,.205-Y,.052),.008,11894860,5)}}D(R(0,.27,0),R(0,.325,0),.023,11894860),D(R(0,.293,0),R(0,.304,0),.024,3745572);let z=r(J[0],a(J[0])-.135,E,.057);D(R(0,-.045,.014),z,.022,4273969),D(z,v(z,0,0,E*.033),.026,u)}function A(J,M,E,B){let N=J-(B>0?E?.955:.753:.025),R=ut=>[ut,a(ut)+.32,B*(o(ut)+.042)],z=R(N-.829),U=R(N),I=[J,M+.128,0];for(let ut=0;ut<3;ut++){let it=y(z,U,ut/2),V=w(it,I);b(it,I,B);for(let tt=2;tt<17;tt++){let at=tt/20,lt=y(it,I,at),dt=x(lt);D(dt.clone().addScaledVector(V,-.019).toArray(),dt.addScaledVector(V,.019).toArray(),.022,tt%3?h:11894860,5)}}let Y=[N-.905,a(N-.905)+.36,B*(o(N-.905)+.01)],K=[J-.14,M+.343,B*(E?.258:.19)];D(Y,K,.014,3745572),D(K,[J,M+.18,0],.022,h);let st=y(Y,K,.063);C(st,w(Y,K),.82),D(Y,v(st,-.036,0,0),.009,11894860,5)}function F(J){let M=[0,1,2].map(N=>{let R=.71-.35*J+.33*(N-1),z=J*1.065;return[R,a(R)+.092,z]}),E=[0,1,2].map(N=>[.7+.168*(N-1),6.994,J*.238]),B=(N,R)=>y(M[N],E[N],R);for(let N=0;N<3;N++){let R=M[N];D(R,E[N],.016,h),D(v(R,0,-.116,0),R,.047,c,8),D(R,B(N,.005),.052,u,8);for(let z=0;z<3;z++)D(B(N,.008+z*.003),B(N,.011+z*.003),.028,z===1?h:11894860)}for(let N=1;N<=24;N++){let R=N/25;for(let z=0;z<3;z++){if(D(B(z,R-.0036),B(z,R+.0036),.023,N%3?3745572:11894860,5),z===2)continue;let U=B(z,R),I=B(z+1,R),Y=v(y(U,I,.5),0,-.016*(1-R),0);n([U,Y,I],.0125,h,3,5)}}}F(1),F(-1);function k(J,M,E){let B=M-1.026,N=E?3.63:2.88,R=E?.742:.64,z=Math.sqrt(1-R*R),U=(K,st,ut=.157)=>[J+K*R+ut*z,st,-K*z+ut*R],I=new Q(R,0,-z);for(let K=0;K<=12;K++){let st=(K/12-.5)*N*.954;P(U(st+.017,B),I,.057,.0095,11894860,9),K%3===0&&P(U(st-.017,B),I,.057,.0095,14923904,9)}for(let K of[-1,1]){A(J,B,E,K);let st=U(K*N*.542,B,.155),ut=E?K>0?2.32:-.32:K>0?-1:-3.48,it=[ut-.18,a(ut-.18)+.365,-K*o(ut-.18)],V=v(y(st,it,.39),-.128,0,-K*.092),tt=_([st,V,it]),at=tt.getLength(),lt=At=>tt.getPointAt(At).toArray(),dt=.049,et=1-.29/at,O=tt.getTangentAt(dt);C(lt(dt),O,E?1.14:.96),C(lt(et),tt.getTangentAt(et),.99),P(lt(.1/at),O,.023,.009,4273969,8),D(st,lt(dt),.017,3745572);let H=K>0?.068:-.068;n([lt(dt),v(lt(dt+.022),H,0,0),v(lt(.5),H*1.52,-.035,-K*.018),v(lt(et-.022),H,0,0),lt(et)],.0105,11894860,17,5),D(lt(et),v(it,H*.6,0,0),.011,3745572);for(let At of[.032,.052,.072])P(lt(1-At/at),tt.getTangentAt(1-At/at),.022,.009,11894860,8);let L=U(K*N*.43,B),j=[J,B+.363,-K*(E?.267:.19)];n([L,v(y(L,j,.49),0,-.057,0),j],.009,11894860,6,5);let ft=E?-1.42:-4.054,ct=[ft,a(ft)+.389,-K*(o(ft)-.054)],mt=U(K*N*.523,B),wt=[mt,v(y(mt,ct,.52),-.042,-.059,-K*.104),ct];n(wt,.0105,h,10,5);let Dt=_(wt);C(Dt.getPointAt(.79).toArray(),Dt.getTangentAt(.79),.88);for(let At of[-1,0,1])D([J+At*.054,B-.08,K*.051],[J+At*.129,B+.349,K*(E?.248:.177)],.013,3745572,5)}let Y=a(J);for(let K=0;K<5;K++)P([J,Y+.354+K*.026,0],T,E?.123:.098,.015,K===2?h:11894860,12);for(let K of[-1,1]){let st=K*(E?.156:.134);t([J,Y+.29,st],[.43,.052,.073],c);for(let tt of[-.155,-.074,.074,.155])D([J+tt,Y+.202,st],[J+tt,Y+.397,st],.014,l),D([J+tt,Y+.348,st],[J+tt,Y+.407,st],.023,u);let ut=[J-.155,Y+.38,st],it=[J-.063,B-.095,K*.03];n([ut,[J-.246,Y+.726,st*.6],it],.011,11894860,8,5);let V=[];for(let tt=0;tt<=36;tt++){let at=tt*Math.PI/6;V.push(v(ut,.074*Math.sin(at),.156*(Math.cos(at)-1),K*(.026+tt*.0016)))}n(V,.0115,11894860,36,5),D(ut,V[0],.0115,11894860)}}i(()=>k(-2.41,6.43,!1)),k(.7,7.67,!0);let G=_([[4.33,1.38,0],[5.01,1.82,0],[5.55,2.73,0]]),$=Math.round(G.getLength()/.061);for(let J=0;J<$;J++){let M=(J+.5)/$,E=new Kn(.028,.009,5,9).scale(.93,1.55,1).rotateY(J%2*Math.PI/2+.24);s(E,J%2?4273969:7557684,G.getPointAt(M).toArray(),G.getTangentAt(M))}let X=[3.04,1.76,0],Z=[5.55,2.73,0],W=w(X,Z);for(let J of[.277,.47,.671,.876,.947])for(let M=-2;M<=2;M++){let E=J+M*.011;P(y(X,Z,E),W,.116-.045*E,.0165,M===-2||M===2?h:14923904,12)}for(let J of[-1,1]){let M=[4.12,1.665,J*.16],E=[4.8,1.94,J*.16],B=[5.51,2.687,J*.019],N=r(4.05,1.649,J,.03);D(N,M,.035,4273969),D(N,v(N,0,0,J*.052),.036,u,8);let R=_([M,E,B]);for(let z of[.083,.898]){let U=R.getPointAt(z).toArray();C(U,R.getTangentAt(z),.82)}n([R.getPointAt(.083).toArray(),v(E,0,-.042,J*.042),R.getPointAt(.898).toArray()],.01,11894860,9,5)}C([3.185,2.265,-.05],w([3.26,1.94,0],[3.14,2.45,-.08]),.92)}var As=Math.PI,fu=As*2;function $r(i){let t=document.createElement("canvas"),e=i==="jib",n=i==="pennant",s=i==="main"?2:1;t.width=1024*s,t.height=1024*s;let r=t.getContext("2d");r.scale(s,s);let a=(d,...m)=>{r.beginPath();for(let g of m)r.lineTo(...g);r.closePath(),r.fillStyle=d,r.fill()},o=(d,m,g,p)=>{r.beginPath(),r.arc(d,m,g,0,fu),r.fillStyle=p,r.fill()},c=(d,m,g)=>{r.beginPath(),r.arc(0,0,d,0,fu),r.lineWidth=m,r.strokeStyle=g,r.stroke()},l=(d,m,g=1)=>{r.lineWidth=g,r.strokeStyle=m,r.stroke(new Path2D(d))},f=(d,m)=>{r.fillStyle=m,r.fill(new Path2D(d))},u=(d,m,g,p,x)=>{let y=r.createLinearGradient(d,m,g,p);for(let[v,_]of x)y.addColorStop(v,_);return y};if(r.fillStyle=u(0,0,0,1024,[[0,"#e2af6c"],[.06,"#ffe9c3"],[.4,"#fffae7"],[.76,"#fff6de"],[1,"#ffe4b2"]]),r.fillRect(0,0,1024,1024),n||e){let d=u(0,0,0,1024,[[0,"#fa3527"],[.3,"#ff4930"],[.61,"#fa3426"],[1,"#c01a22"]]);if(n){r.fillStyle=d,r.fillRect(0,0,1024,1024),r.fillStyle="#ffb641";for(let m of[42,956])r.fillRect(0,m,1024,24);r.fillStyle="#ffb33f",r.fillRect(9,0,5,1024),r.fillRect(20,0,2,1024),a("#ffe591",[93,177],[105,441],[145,512],[105,581],[93,847],[81,581],[41,512],[81,441])}else for(let m=0;m<5;m+=2)r.fillStyle=d,r.fillRect(m*204.8,0,205,1024),r.fillStyle="#ffcc8d",r.fillRect(m*204.8+9,0,3.8,1024),r.fillRect(m*204.8+192,0,3.8,1024)}if(!n){let d=e?5:i==="main"?10:8,m=1024/d;for(let g=1;g<d;g++){let p=g*m;r.fillStyle=u(p-26,0,p+27,0,[[0,"#b86a1900"],[.37,"#a7642414"],[.49,"#ae782a34"],[.52,"#fff8df55"],[1,"#ffffff00"]]),r.fillRect(p-26,0,53,1024),l("M"+p+" 0v1024","#ac723b92",1.8),l("M"+(p+6)+" 0v1024","#cb8d4659",1),r.setLineDash([6,5]),l("M"+(p-4)+" 0v1024","#a8643169",1.7),r.setLineDash([]),e||(a("#c67d3422",[p-9,0],[p,143+g%3*53],[p+5,0]),a("#b56d2616",[p,1024],[p+14,885],[p+6,1024]))}for(let g of[260,741])l("M0 "+g+"h1024","#b9672638",2),l("M0 "+(g+3)+"h1024","#fffef09e",2);if(!e)for(let[g,p,x]of[[0,0,0],[1024,0,As/2],[1024,1024,As],[0,1024,-As/2]])r.save(),r.translate(g,p),r.rotate(x),f("M0 0 H179 Q37 42 0 174 Z","#c07d3029"),l("M169 0Q35 40 0 169","#aa62295e",2.4),l("M12 116Q120 139 116 12 M18 130Q135 149 130 18","#bc773f8a",2),r.setLineDash([5,4]),l("M162 0Q34 34 0 162","#984e2a99",1.8),r.setLineDash([]),r.restore();for(let[g,p,x]of[[2,12,"#aa5c20bb"],[10,4,"#ffd77e"],[18,1.8,"#be773ac2"],[25,1,"#df9f56ab"]])r.strokeStyle=x,r.lineWidth=p,r.strokeRect(g,g,1024-g*2,1024-g*2);if(r.setLineDash([4.5,4.5]),r.strokeStyle="#8c4c249a",r.lineWidth=1.5,r.strokeRect(14,14,996,996),r.setLineDash([]),!e){l("M22 991H1002","#c27c22",3),l("M28 982H996","#f0b547",1.8);for(let g=0;g<17;g++)r.save(),r.translate(72+g*55,983),a("#cd8b2f",[0,-8],[11,0],[0,7],[-11,0]),g%4===0&&a("#167977",[0,-5],[6,0],[0,4],[-6,0]),r.restore();for(let g=0;g<=12;g++){let p=25+g*81.18;o(p,24,7,"#c78325"),o(p,24,4,"#65432c")}}}if(i==="main"){r.save(),r.translate(470,468),r.scale(1.055,.938);let d="#075665",m="#018889",g="#53c5ac",p="#9c521f",x="#efac32",y="#ffe795",v=u(-301,-168,284,190,[[0,"#be7623"],[.2,"#ffda67"],[.34,"#f4af26"],[.72,"#e1991b"],[.88,"#ffd556"],[1,"#c38129"]]);c(301,2.4,"#aa6e3199"),c(286,18,p),c(286,14,v),c(291,2,y),c(273,3,x),c(247,2.7,"#cf8022"),c(210,1.5,"#e3a0428a");for(let _=0;_<96;_++){r.save(),r.rotate(_*fu/96);let w=_%3===0?19:8;r.fillStyle=_%3===0?"#ab6422":"#cd8c2f",r.fillRect(-1.5,-272,3,w),_%12===6&&(o(0,-286,8,p),o(0,-286,5,y)),_%12===0&&(a(p,[-15,-291],[0,-323],[15,-291],[0,-276]),a(x,[-12,-291],[0,-318],[12,-291],[0,-279])),r.restore()}for(let _=0;_<3;_++){r.save(),_===0&&r.rotate(As/8),_===1&&r.rotate(As/4);let w=[194,305,361][_],T=[24,38,72][_];for(let D=0;D<(_?4:8);D++){if(a(_===2?p:"#c18527",[0,-w-6],[-T-6,-T-5],[0,0],[T+6,-T-5]),a(_===2?d:"#da8d23",[0,-w],[-T,-T],[0,0]),a(_===2?m:"#ffcd4c",[0,-w],[0,0],[T,-T]),a(_===2?g:y,[0,-w],[0,-T],[3,-T]),_===2&&(a("#ffbf43",[0,-390],[17,-348],[0,-356],[-17,-348]),a("#ffef98",[0,-390],[0,-356],[-17,-348]),a("#8c531c",[0,-344],[10,-325],[0,-304],[-10,-325]),a(x,[0,-340],[7,-325],[0,-309],[-7,-325]),D===0)){for(let P of[-1,1])r.save(),r.scale(P,1),f("M0 -381 C9 -406 39 -405 33 -381 C25 -369 19 -380 22 -387 Q8 -385 0 -363Z",v),r.restore();a(v,[0,-430],[12,-405],[0,-370],[-12,-405]),l("M-15 -382H15",p,4)}r.rotate(_?As/2:As/4)}r.restore()}o(0,0,33,p),o(0,0,30,x),o(0,0,24,y),o(0,0,20,d),o(4,-4,14,m),o(6,-9,4,"#befff6"),r.restore()}let h=new Br(t);return h.colorSpace=Cn,h.anisotropy=6,Zd(h,i)}function n0({block:i,rod:t,rim:e,oval:n,line:s,join:r,surface:a,shape:o,flank:c,h:l,w:f,X:u,mix:h,teak:d,oak:m,sun:g,gold:p,amber:x,dark:y,rope:v}){let _=2*Math.PI,w=(F,k)=>Array.from({length:F+1},(G,$)=>k($/F)),T=6958878,D=16772507,P=12478752;function C(F,k=1){let G=(X,Z,W)=>F((X-.5)*.49*k,(Z-.5)*.578*k+Z*(Math.sqrt(Math.max(0,1-(2*X-1)**2))-.8)*.16*k,W);function $(X,Z,W,J){let M=a(16,6,(E,B)=>G((E-.5)*X+.5,(B-.5)*X+.5,Z));J&&(M.fit=3),r(M,W)}$(1.09,.025,T),$(.998,.045,p),$(.905,.06,P),$(.795,.074,16755754,!0);for(let X of[-1,1])for(let Z=0;Z<=4;Z++){let W=Z*.25-.51,J=Math.max(.105,.105-W),M=Math.min(.895,.895-W);M-J>.01&&s(w(8,E=>{let B=h(J,M,E),N=B+W;return G(X<0?1-N:N,B,.082)}),.009,T,8,4)}for(let X of[0,1]){let Z=X?.945:.055;s([G(Z,.025,.085),G(Z,.79,.085)],.013,g,2,5)}s(w(18,X=>G(X,.997,.08)),.014,D,24,5),s(w(6,X=>G(X,.046,.09)),.018,x,6,6),n(G(.5,.995,.093),[.031,.055,.034],g)}for(let F of[-1,1]){let Z=function(J,M,E=p,B=.055){let N=new Ge(J.map(([U,I])=>new Q(U,I,0))),R=w(30,U=>N.getPoint(U)),z=a(30,6,(U,I)=>{let Y=Math.round(30*U),K=R[Y],st=R[Math.max(0,Y-1)],ut=R[Math.min(30,Y+1)],it=Math.atan2(ut.y-st.y,ut.x-st.x),V=M*(.04+Math.pow(Math.sin(Math.PI*U),.69))*Math.cos(I*Math.PI);return $(K.x-Math.sin(it)*V,K.y+Math.cos(it)*V,B+.68*M*Math.sin(I*Math.PI)*Math.sin(Math.PI*U))});r(z,E)},k=(J,M,E=0)=>[J,l(J)+M,F*(f(J)+E)],G=(J,M,E,B,N=-4.25,R=4.3)=>s(w(68,z=>k(h(N,R,z),J,M)),E,B,82);G(-.008,0,.074,T),G(.049,.024,.027,15244340),G(-.064,.025,.03,p),G(.375,-.012,.049,d),G(.417,-.012,.024,g),G(.319,0,.013,p);for(let[J,M,E]of[[.604,.035,p],[.579,.015,x],[.62,.01,g],[.975,.013,g],[.94,.011,P]]){let B=w(80,N=>{let[R,z,U]=o(u(N),J);return[R,z,F*U]});s(B,M,E,82,6)}for(let J=0;J<=30;J++){let M=u(J/30);J%5===0?(t(k(M,-.022),k(M,.454),.061,d,.058,8),t(k(M,.406),k(M,.46),.08,p,.077),t(k(M,.46),k(M,.49),.058,P,.037),t(k(M,.025),k(M,.106),.073,x,.066)):(t(k(M,.044),k(M,.343),.027,m,.029,7),t(k(M,.047),k(M,.147),.048,d,.029,7),t(k(M,.237),k(M,.319),.028,14518840,.041,7),t(k(M,.14),k(M,.172),.037,p,.036,7))}for(let J of[-3.76,-3.19,-2.62]){let M=l(J)-.475;C((E,B,N)=>c(J+E,M+B,F,N))}let $=(J,M,E)=>c(J,l(J)+M,F,E),X=[[-4.106,-.814],[-3.77,-.838],[-3.43,-.848],[-3.1,-.838],[-2.88,-.832],[-2.53,-.798],[-2.36,-.59],[-2.31,-.34],[-2.14,-.16],[-1.88,-.091]];for(let[J,M,E]of[[-.027,T,.059],[0,p,.036],[.041,g,.011]])s(X.map(([B,N])=>$(B,N+J,.077)),E,M,36);for(let J of[-3.98,-3.51,-2.926,-2.4])s([$(J,-.792,.074),$(J,-.629,.061),$(J,-.202,.052)],.025,P,7),n($(J,-.768,.095),[.033,.046,.03],p);for(let J=0;J<39;J++){let M=-4.14+J*.216;for(let E of[-.132,-.912]){let B=c(M,l(M)+E,F,.009);n(B,[.014,.014,.009],7553319),n([M,B[1]+.002,B[2]+F*.005],[.009,.008,.008],x)}}for(let J of[-1.34,-.15,1.035]){let M=l(J)-.528,[E,B,N]=c(J,M,F,.045),R=J*.043;t([E,B,N-F*.08],[E,B,N+F*.025],.2,5383976,.194,26),t([E,B,N+F*.028],[E,B,N+F*.049],.155,340554,.159,32),e([E,B,N+F*.056],.168,.036,p,F*R),e([E,B,N+F*.065],.142,.01,g,F*R),e([E,B,N+F*.046],.199,.011,x,F*R),n([E,B,N+F*.054],[.142,.142,.043],206141),n([E-.078,B+.045,N+F*.089],[.01,.009,.006],15460579);for(let z=0;z<8;z++){let U=Math.sin(z*_/8),I=Math.cos(z*_/8);n([E+.17*U,B+.17*I,N+F*(.087-R*U*.15)],[.01,.01,.011],D)}}Z([[1.89,-.42],[2.12,-.57],[2.49,-.588],[2.89,-.394],[3.25,-.234],[3.54,-.281],[3.55,-.436],[3.397,-.502],[3.28,-.45],[3.32,-.37],[3.39,-.384]],.043),Z([[2.26,-.563],[2.12,-.476],[2.165,-.334],[2.286,-.316],[2.343,-.405],[2.29,-.45],[2.254,-.415]],.031,g),Z([[2.44,-.58],[2.69,-.669],[2.97,-.709],[3.16,-.6],[3.06,-.521],[2.983,-.606]],.033),Z([[2.503,-.557],[2.61,-.381],[2.858,-.247]],.053,g),Z([[2.477,-.518],[2.452,-.361],[2.562,-.29]],.036,p),Z([[2.68,-.587],[2.846,-.506],[3.03,-.466]],.037,g),Z([[3.32,-.73],[3.498,-.605],[3.699,-.571],[3.89,-.342],[4.13,-.156]],.059),Z([[3.701,-.566],[3.661,-.336],[3.75,-.186]],.056,g),Z([[3.619,-.794],[3.77,-.717],[3.828,-.628],[4.066,-.399]],.031,g);for(let J of[-1.945,-.75,.43,1.702]){let E=J>1?.127:.069,B=(N,R,z)=>r(a(6,5,(U,I)=>$(J+(U-.5)*N*1.72,-.464+(I-.5)*N*2.35*(1-Math.abs(2*U-1)),R)),z);B(E*1.14,.073,P),B(E,.083,g),B(E*.69,.09,562067);for(let N of[-1,1]){let R=J+N*.305;Z([[R,-.464],[J+.104*N,-.464+.024],[J+E*N*.47,-.464]],.015,p)}}let W=(J,M,E)=>[J,M,F*E];s([W(3.64,-.33,.047),W(4.09,.44,.066),W(4.424,1.43,.079),W(4.584,1.897,.08),W(4.934,2.104,.056),W(5.003,2.258,.048),W(4.847,2.349,.05),W(4.72,2.277,.06),W(4.78,2.2,.06)],.04,p,40),n(W(4.807,2.22,.048),[.052,.049,.043],236956),s([W(4.075,.461,.09),W(4.366,1.48,.096),W(4.475,1.864,.088),W(4.684,2.132,.085)],.019,g),s([W(4.12,1.665,.16),W(4.8,1.94,.16),W(5.51,2.687,.019)],.016,v)}let b=l(-4.25),A=(F,k)=>{let[G,$,X]=o(-4.25,F);return[G-.18*(1-k*k),$,X*k]};for(let[F,k,G]of[[.605,.04,p],[.632,.016,g],[.95,.016,x],[1,.071,d]])s(w(20,$=>A(F,$*2-1)),k,G,22);for(let F of[0,.38,.42])s(w(22,k=>{let[G,$,X]=A(1,2*k-1);return[G,$+F,X]}),F===.42?.018:.043,F===.42?p:d);for(let F=-5;F<=5;F++){let[k,G,$]=A(1,F/6);t([k,G,$],[k,G+.38,$],.028,m),t([k,G+.09,$],[k,G+.146,$],.039,x)}for(let F of[-.535,0,.535])C((k,G,$)=>{let X=1-(.474-G)/2.46,Z=(F+k)/.868,[W,J,M]=A(X,Z);return[W-$,J,M]},.95);r(a(14,1,(F,k)=>{let[G,$,X]=A(1,F*2-1);return[h(G,-4.24,k),$,X]}),m),s([[3.31,-.62,0],[3.91,.222,0],[4.325,1.375,0],[4.49,2.11,0],[4.76,2.35,0]],.102,d)}function X4(){let i=1474,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=document.createElement("canvas");e.width=1536,e.height=1024;let n=e.getContext("2d");n.fillStyle="#b9b9b9",n.fillRect(0,0,1536,1024);for(let r=0;r<16;r++){n.save(),n.translate(0,64*r),n.beginPath(),n.rect(0,0,1536,64),n.clip(),n.fillStyle="rgba(50,50,50,"+.105*t()+")",n.fillRect(0,0,1536,64);let a=n.createLinearGradient(0,0,0,64);a.addColorStop(0,"#00000067"),a.addColorStop(.045,"#09090939"),a.addColorStop(.24,"#33333304"),a.addColorStop(.76,"#ffffff00"),a.addColorStop(.95,"#ffffff39"),a.addColorStop(.988,"#ffffffa1"),a.addColorStop(1,"#0000006c"),n.fillStyle=a,n.fillRect(0,0,1536,64);for(let o=0;o<32;o++){let c=t()*1640-145,l=2+59*t(),f=42+299*t(),u=t()*18-9;n.fillStyle=t()>.5?"#ffffff80":"#403a383c",n.beginPath(),n.moveTo(c,l),n.bezierCurveTo(c+.31*f,l+u,c+.58*f,l-u,c+f,l+u*.34),n.bezierCurveTo(c+.51*f,l-u+5*t(),c+.29*f,l+u+4*t(),c,l),n.fill()}for(let o=t()*385+195;o<1536;o+=t()*115+368){n.fillStyle="#3f393987",n.fillRect(o,0,2,64),n.fillStyle="#f0eeee85",n.fillRect(o+2,0,1.3,64);for(let c of[-9,10])for(let l of[11,53])n.fillStyle="#36302f8a",n.beginPath(),n.arc(o+c,l,2.2,0,Math.PI*2),n.fill()}n.restore()}let s=new Br(e);return s.anisotropy=6,s.wrapS=s.wrapT=vn,s}function i0(){let i=X4(),t=new Ne({vertexColors:!0,side:fe});return t.onBeforeCompile=e=>{e.uniforms.teck={value:cu},e.uniforms.deckGrain={value:i},e.uniforms.patine={value:Wi()},e.vertexShader=`attribute vec3 info; varying vec3 vFit;varying vec3 vBoat;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vFit=info; vBoat=position;`),e.fragmentShader=`uniform sampler2D deckGrain, patine, teck; varying vec3 vFit; varying vec3 vBoat;
`+e.fragmentShader.replace("#include <normal_fragment_maps>",`
      vec3 base=diffuseColor.rgb;
      float metal=smoothstep(.79,.98,base.r)*(1.-smoothstep(.23,.45,base.b));
      bool coque=vFit.x>.9 && vFit.x<1.1;
      bool pont=vFit.x>1.8 && vFit.x<2.1;
      float hum=(1.-smoothstep(.04,.72,vBoat.y));
      float ao=1.;
      vec2 uv=vec2(vBoat.x+vBoat.z*.47,vBoat.y);
      bool vitrage=base.b>base.g && base.g<.04 && base.r<.01;
      if(coque || pont){
        uv=vFit.yz*vec2(8.,3.1);
        if(coque){
          float rimGap=1.-vFit.z;
          ao=.47+.53*smoothstep(.01,.1,rimGap);
          ao*=.68+.32*smoothstep(.01,.06,abs(rimGap-.397));
        }else{
          ao=.51+.49*smoothstep(.0,.125,min(vFit.z,1.-vFit.z));
          ao*=.59+.41*smoothstep(.12,.59,min(distance(vBoat.xz,vec2(.70,0.)),distance(vBoat.xz,vec2(-2.41,0.))));
        }
        float plank=texture2D(deckGrain,vFit.yz).r;
        ao*=max(.06,plank*1.6-.158);
      }else if(vBoat.y>2.65){
        uv=uv.yx;
      }
      vec3 pat=texture2D(patine,uv*vec2(.74,1.52)).xyz-.5;
      float grain=texture2D(patine,uv*vec2(.26,5.)+pat.x*.043).r-.5;
      float mic=texture2D(patine,uv*vec2(.52,22.)+grain*.022).r-.5;
      vec2 fibre=uv*vec2(.55,.65);
      if(coque){
        float rangee=floor(vFit.z*16.);
        float coupe=mod(rangee*2.,9.);
        fibre=vec2(vFit.y*2.7+.17*rangee, (coupe+.05+fract(vFit.z*16.)*.904)/9.6);
      }
      if(pont)fibre=vec2(3.47*vFit.y,.47*vBoat.z);
      vec3 bois=texture2D(teck,fibre).rgb;
      float stries=clamp((bois.r-.273)*4.37,-.63,.88);
      float polish=1.+.39*grain+.415*mic+.22*pat.y+.33*pat.x;
      float rainure=coque?abs(fract(vFit.z*16.)-.5)*2.:.0;
      float mouille=hum+.35*max(0.,mic+pat.x);
      float finition=clamp(metal+float(vitrage),0.,1.);
      float fibreBois=(1.-finition)*(1.-.47*float(base.b>base.r));
      vec2 relief=(bois.gb-.5)*.42*fibreBois+vec2(.084*pat.y,.091*mic+.062*grain);
      normal=normalize(normal+vec3(relief,.03*pat.z));
      ao*=1.-.52*smoothstep(.844,.995,rainure);
      diffuseColor.rgb*=mix(vec3(.659,.574,.557),vec3(.47,.46,.54),metal)*max(.31,polish)*ao*(1.-.39*hum);
      diffuseColor.rgb*=1.+fibreBois*stries*.88;
      if(coque && base.b>base.r){
        float usure=smoothstep(.39,.66,pat.x+.26*mic+.204*stries+.275*rainure);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.11,.041)*ao,usure*.71);
      }
    `).replace("#include <lights_phong_fragment>",`
      #include <lights_phong_fragment>
      material.specularShininess=mix(36.,87.,metal)+hum*30.;
      material.specularColor=mix(vec3(.036),vec3(1.,.63,.19),metal)*(.56+.58*polish);
    `).replace("#include <opaque_fragment>",`
      vec3 viewDir=normalize(vViewPosition);
      vec3 R=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
      float edge=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
      vec3 env=mix(vec3(.014,.019,.027),vec3(.32,.44,.61),smoothstep(-.1,.12,R.y));
      env+=vec3(.73,.65,.44)*exp(-abs(R.y-.15)*6.5);
      env+=vec3(1.,.71,.32)*1.8*pow(max(0.,dot(R,normalize(vec3(.47,.35,-.856)))),36.);
      if(vFit.x>2.7){
        float d=distance(vFit.yz,vec2(.50,.45));
        outgoingLight=mix(vec3(.42,.111,.016),vec3(1.46,1.01,.307),1.-smoothstep(.05,.62,d));
      }else{
        outgoingLight+=env*(.018+edge*.18+hum*.066)*ao;
        outgoingLight+=metal*env*vec3(1.,.47,.137)*.90*polish;
        if(coque || pont){
          vec3 halo=normalize(vec3(.25,.32,-.916));
          float vernis=pow(max(0.,dot(R,halo)),24.);
          outgoingLight+=(.024+.075*mouille)*env*pow(max(0.,polish),2.)*ao;
          outgoingLight+=vec3(1.,.53,.20)*.074*vernis*ao;
        }
        if(vitrage){
          outgoingLight=vec3(.001,.019,.032)+env*.155+vec3(.61,.70,.81)*pow(max(0.,dot(R,normalize(vec3(-.26,.41,.88)))),54.);
        }
        // La coque se r\xE9fl\xE9chit sous les mains courantes, les bordages expos\xE9s
        // prennent le soleil en arrivant sur la proue.
        if(coque){
          float expose=smoothstep(.82,4.32,vBoat.x)*(.32+.68*smoothstep(-.15,.85,vBoat.y));
          outgoingLight*=vec3(.82,.886,.932)+vec3(1.32,.81,.313)*expose;
          outgoingLight+=diffuseColor.rgb*expose*vec3(.47,.28,.112);
        }
        if(base.r>.99 && base.g>.86 && base.b>.268)outgoingLight+=vec3(2.05,.971,.26);
        outgoingLight+=vec3(.0,.014,.026)*hum;
      }
      #include <opaque_fragment>`)},t}function s0({block:i,rod:t,rim:e,oval:n,line:s,h:r,w:a,join:o}){let c=Math.PI*2,l=16758059,f=16768885,u=13267231,h=2111562,d=5580586,m=9845787,g=12016680,p=16172162,x=479333;function y(T,D,P,C){let b=r(T),A=(X,Z,W)=>[T+P*X,b+P*Z,D+P*W];function F(X,Z,W=C,J=c,M=16){let E=X.map(([B,N])=>new Tt(P*B,P*N));o(new Nr(E,M,W,J),Z,[T,b,D])}let k=[[.209,-.05],[.239,.09],[.259,.285],[.242,.49],[.221,.587],[.194,.587],[.192,.558]],G=[11818278,13462060,12409895,14057528,12869924];for(let X=0;X<16;X++)F(k,G[X%G.length],C+X*c/16,c/16,1);function $(X,Z,W){F([[Z-.016,X-.031],[Z+.008,X-.031],[Z+.015,X-.024],[Z+.015+W,X+.024],[Z+.01+W,X+.03],[Z+W-.018,X+.03]],h),F([[Z+.015,X+.012],[Z+.016+W,X+.023]],5600387);for(let J=0;J<6;J++){let M=C+J*c/6,E=B=>A(B*Math.sin(M),X,B*Math.cos(M));t(E(Z+.009),E(Z+.019),.014*P,l,.012*P,6)}}$(.085,.237,.008),$(.484,.242,-.007),F([[.224,.563],[.229,.574],[.222,.592],[.193,.592],[.191,.57]],u),t(A(0,.544,0),A(0,.567,0),P*.196,14850896,P*.196,16);for(let X of[-.08,.044]){let Z=Math.sqrt(.035721-X*X);t(A(X,.567,-Z),A(X,.567,Z),P*.0055,m,P*.0055,4)}t(A(.108,.566,.052),A(.108,.581,.052),P*.038,d,P*.037,9),t(A(.108,.58,.052),A(.108,.599,.052),P*.027,p,P*.031,9)}y(1.48,.46,1,.2),y(1.9,.844,.853,-.4);function v(T,D){let P=r(T),C=(A,F,k)=>[T+A,P+F,D+k];i(C(0,.122,0),[.748,.31,.454],m);for(let A of[-1,1]){for(let F=0;F<2;F++)i(C(0,.103+F*.102,A*.23),[.74,.095,.023],F?12407590:13329960);i(C(0,.043,A*.23),[.767,.055,.039],d),i(C(0,.271,A*.233),[.776,.039,.037],l)}function b(A,F,k,G,$,X,Z){let W=new Me(k,k,F,X,1,!1,G,$);o(W.rotateZ(-Math.PI/2),Z,C(A,.287,0))}b(0,.745,.228,Math.PI,Math.PI,12,m);for(let A=0;A<6;A++)b(0,.751,.236,Math.PI+A*c/12,c/12-.024,2,A%2?11093019:13197347);for(let A of[-.268,.268]){b(A,.069,.249,Math.PI,Math.PI,12,l);for(let F of[-1,1]){i(C(A,.153,F*.245),[.068,.3,.023],l);for(let k of[.069,.22])t(C(A,k,F*.254),C(A,k,F*.266),.017,u,.013,6)}}i(C(0,.26,.259),[.158,.183,.041],u),i(C(0,.265,.279),[.146,.156,.016],f),t(C(0,.282,.283),C(0,.282,.295),.026,d,.026,8),i(C(0,.245,.293),[.024,.049,.008],d)}v(-1.643,.878);function _(T,D){let P=D*(a(T)-.306),C=(k,G,$)=>[T+k,r(T+k)+G,P+D*$],b=new Ke(.319,.046,.132).rotateZ(Math.atan((r(T+.16)-r(T-.16))/.32));o(b,h,C(0,.025,0));for(let k of[-1,1])t(C(k*.062,.031,0),C(k*.067,.142,0),.046,u,.03,8),t(C(0,.132,0),C(k*.205,.151,0),.04,l,.027,8),t(C(k*.197,.15,0),C(k*.231,.165,0),.028,l,.018,8);let A=[C(-.131,.103,0),C(-.088,.095,.063),C(.083,.082,.061),C(.119,.067,0),C(.075,.054,-.082),C(-.165,.035,-.105)];s(A,.018,p,17,5);let F=[];for(let k=0;k<=42;k++){let G=k*c/14,$=.212-.144*k/42;F.push(C(-.165-1.1*$*Math.sin(G),.027,-.316+$*Math.cos(G)))}s(F,.022,p,68,5)}_(.419,1),_(2.17,-1);function w(T,D){let P=r(T),C=(A,F,k)=>[T+A,P+F,D+k],b=(A,F,k,G,$,X=12)=>t(C(0,A,0),C(0,F,0),k,$,G,X);b(-.108,.109,.14,.133,m),b(.1,.141,.149,.124,l),b(.14,.454,.11,.075,x),b(.435,.479,.106,.129,u),b(.476,.577,.122,.214,l,20),b(.576,.603,.214,.212,f,20),b(.603,.612,.185,.185,x,20);for(let A=0;A<12;A++){let F=A*c/12;i(C(.154*Math.sin(F),.616,.154*Math.cos(F)),[.013,.008,A%3?.025:.045],A%3?p:l,F)}for(let A of[-1,1])t(C(0,.628,0),C(A*.127,.628,A*.054),.033,A===1?16726048:16773837,.002,4);b(.635,.665,.026,.021,f,8)}w(-2.89,.742)}var Ze=(i,t,e)=>new Q(i,t,e),$i=Math.PI,W4=2*$i;function r0(){let i=new he,t=[],e=[],n=[],s=[],r=[],a=[],o=16759608,c=16768885,l=14121500,f=12016680,u=10109213,h=5448746,d=6502692,m=418933;function g(O,H,L,j,ft){j&&O.applyQuaternion(new Ye().setFromUnitVectors(Ze(0,1,0),j.clone().normalize())),ft&&O.rotateY(ft),L&&O.translate(...L);let ct=O.attributes.position,mt=O.attributes.normal,wt=O.index,Dt=e.length/3,At=new Rt(H);for(let ht=0;ht<ct.count;ht++)if(e.push(ct.getX(ht),ct.getY(ht),ct.getZ(ht)),n.push(mt.getX(ht),mt.getY(ht),mt.getZ(ht)),s.push(At.r,At.g,At.b),O.fit){let ot=O.attributes.uv,gt=O.fit===1?(O.layer+6+(1-ot.getY(ht)))/16:ot.getY(ht);a.push(O.fit,ot.getX(ht),gt)}else a.push(0,0,0);for(let ht=0;ht<(wt?wt.count:ct.count);ht++)r.push(Dt+(wt?wt.getX(ht):ht));O.dispose()}function p(O,H,L,j=0){g(new Ke(...H),L,O,null,j)}function x(O,H,L){g(new Be(1,14,9).scale(...H),L,O)}function y(O,H,L,j,ft=L,ct=10){let mt=Ze(...H).sub(Ze(...O));g(new Me(ft,L,mt.length(),ct),j,Ze(...O).lerp(Ze(...H),.5).toArray(),mt)}function v(O,H,L,j,ft=0){g(new Kn(H,L,8,32),j,O,null,ft)}function _(O,H,L,j=26,ft=7){let ct=new Ge(O.map(mt=>Ze(...mt)));g(new Ti(ct,j,H,ft,!1),L)}function w(O,H,L,j=!0){let ft=[],ct=[],mt=[];for(let Dt=0;Dt<=H;Dt++)for(let At=0;At<=O;At++){let ht=At/O,ot=Dt/H;ft.push(...L(ht,ot)),j&&ct.push(ht,1-ot);let gt=Dt*(O+1)+At;At<O&&Dt<H&&mt.push(gt,gt+1,gt+O+1,gt+1,gt+O+2,gt+O+1)}let wt=new te;return wt.setAttribute("position",new Ft(ft,3)),j&&wt.setAttribute("uv",new Ft(ct,2)),wt.setIndex(mt),wt.computeVertexNormals(),wt}let T=O=>O*O,D=(O,H,L)=>O+(H-O)*L,P=(O,H,L)=>{let j=Math.max(0,Math.min(1,(O-H)/(L-H)));return j*j*(3-2*j)},C=O=>1.51*(1-.98*Math.pow(Math.max(0,O)/4.3,2.38)-.412*Math.pow(Math.max(0,-O)/4.25,3.8)),b=O=>1.16+.86*P(O,-1.62,-3.91)+.81*Math.pow(Math.max(0,(O-1.1)/3.2),1.78)+.12*T(O/4.3),A=O=>D(-4.25,4.3,O),F=(O,H)=>[O*(1-.205*T(1-H)),b(O)-2.46*(1-H)-.62*(1-P(H,0,.39)),C(O)*(.13+.87*Math.pow(Math.sin(H*1.63),.75))];function k(O,H,L,j=0){let ft=O;for(let mt=0;mt<3;mt++)ft=O/(1-.205*T((b(ft)-H)/2.46));let ct=F(ft,1-(b(ft)-H)/2.46);return[O,H,L*(ct[2]+j)]}let G=[h,u,f,12150324,12348471,810345,946561,1733249,950416,1345170],$=[0,.18,.3,.4,.5,.605,.684,.763,.842,.921,1];for(let O=0;O<G.length;O++){let H=$[O],L=$[O+1];for(let j of[-1,1]){let ft=(mt,wt)=>{let[Dt,At,ht]=F(A(wt),mt);return[Dt,At,j*ht]},ct=w(96,10,(mt,wt)=>{let Dt=ft(D(H,L-.0018,wt),mt);return Dt[2]+=j*(.0065*(1-Math.pow(Math.abs(wt*2-1),8))+.0015*Math.sin(Math.PI*wt)),Dt});ct.fit=1,ct.layer=O,g(ct,G[O]),g(w(64,1,(mt,wt)=>ft(D(L-.0018,L,wt),mt)),O>=5?410709:u)}for(let j of[0,1])g(w(8,3,(ft,ct)=>{let[mt,wt,Dt]=F(A(j),D(H,L,ct));return[mt+(j?1:-1)*.18*(1-T(2*ft-1)),wt,Dt*(2*ft-1)]}),G[O])}let X=w(96,8,(O,H)=>[A(O),b(A(O)),C(A(O))*(2*H-1)]);X.fit=2,g(X,14585670);for(let O=-6;O<=6;O++){let H=O*.224,L=[];for(let j=0;j<=60;j++){let ft=A(j/60);Math.abs(H)<C(ft)&&L.push([ft,b(ft)+.006,H])}_(L,.006,10244654,48,4)}p([-.76,1.22,0],[1.16,.145,1.05],u);for(let O=-3;O<=3;O++)p([-.76,1.31,O*.131],[1,.055,.11],13732421);for(let O of[-1,1])p([-.76+O*.35,1.356,0],[.09,.035,1],h);n0({block:p,rod:y,rim:v,oval:x,line:_,join:g,surface:w,shape:F,flank:k,h:b,w:C,X:A,mix:D,teak:u,oak:f,sun:c,gold:o,amber:l,dark:h,rope:d});let Z=b(-4.25),W=[3.04,1.76,0],J=[5.55,2.73,0];y(W,J,.103,f,.055,16);for(let O of[.25,.27,.29,.45,.471,.492,.66,.68,.86,.88,.917,.972]){let H=L=>Ze(...W).lerp(Ze(...J),O+L).toArray();y(H(0),H(.013),.116-.045*O,O>.9?o:15317104,.116-.045*O,12)}x(J,[.096,.092,.092],o),_([[4.33,1.38,0],[5.01,1.82,0],J],.019,d);let M=b(-3.03);y([-3.03,M,0],[-3.03,M+.58,0],.09,u),v([-3.03,M+.56,0],.313,.034,f,$i/2),v([-3.03,M+.56,0],.348,.008,o,$i/2);for(let O=0;O<8;O++){let H=O*$i/4;y([-3.03,M+.56,0],[-3.03,M+.56+.43*Math.cos(H),.43*Math.sin(H)],.025,u,.033)}y([-3.14,M+.56,0],[-2.94,M+.56,0],.086,o),y([-3.158,M+.56,0],[-3.14,M+.56,0],.065,m),y([-3.164,M+.56,0],[-3.158,M+.56,0],.032,o,.03,6);for(let O=0;O<8;O++){let H=O*$i/4,L=j=>[-3.03,M+.56+j*Math.cos(H),j*Math.sin(H)];y(L(.359),L(.375),.039,o),y(L(.418),L(.466),.036,u,.042),x(L(.465),[.042,.042,.042],f),y(L(.455),L(.463),.044,o),x([-3.065,...L(.313).slice(1)],[.01,.016,.016],c)}for(let O of[-1,1]){let L=O*.843,j=Z+.43,ft=(ct,mt,wt,Dt,At)=>y([-4.155,j+ct,L],[-4.155,j+mt,L],wt,At,Dt,6);ft(0,.126,.095,.044,u),ft(.118,.182,.098,.141,o),ft(.18,.461,.112,.14,16774046),ft(.453,.5,.18,.18,l),ft(.5,.62,.177,.04,o),ft(.622,.693,.049,.016,l);for(let ct=0;ct<6;ct++){let mt=(wt,Dt)=>[-4.155+wt*Math.sin(ct*$i/3),j+Dt,L+wt*Math.cos(ct*$i/3)];y(mt(.114,.165),mt(.145,.469),.012,u)}x([-4.155,j+.698,L],[.039,.044,.039],c),v([-4.155,j+.761,L],.05,.011,l)}function E(O,H,L,j,ft){let ct=w(O,H,(Dt,At)=>j(Dt,At,0)),mt=new Xt(ct,L);mt.castShadow=!0,mt.receiveShadow=!0,i.add(mt);let wt=ct.attributes.position;return t.push(Dt=>{for(let At=0,ht=0;At<=H;At++)for(let ot=0;ot<=O;ot++,ht++)wt.setXYZ(ht,...j(ot/O,At/H,Dt*ft));wt.needsUpdate=!0,ct.computeVertexNormals()}),mt}i.userData.bord={w:C,h:b,X:A};let B=zo(0,.35);function N(O,H,L){let j=H-1.026,ft=L?2.215:2.52,ct=L?1:.79,mt=L?3.63:2.88,wt=L?.742:.64,Dt=Math.sqrt(1-wt*wt),At=(rt,yt,vt=0)=>[O+rt*wt+vt*Dt,yt,-rt*Dt+vt*wt],ht=(rt,yt,vt,It,Pt)=>y([O,rt,0],[O,rt+Pt,0],yt,It,vt,16);y([O,b(O),0],[O,H,0],.119*ct,f,.043*ct,18),ht(b(O),.197,.168,u,.193);for(let rt of[b(O)+.17,b(O)+.224,b(O)+.28,j-.24,j,.06+j,H-.232,H-.095])ht(rt,rt<3?.147:.076,rt<3?.144:.074,rt<3?16760422:o,.031);for(let rt of[-1,1]){let yt=O-(rt>0?L?.955:.753:.025),vt=yt-.829,It=[vt,b(vt)+.32,rt*(C(vt)+.042)],Pt=[yt,b(yt)+.32,rt*(C(yt)+.042)];for(let Ot=0;Ot<=2;Ot++){let nt=Ze(...It).lerp(Ze(...Pt),Ot/2).toArray();y(nt,At(0,j+.128),.014,d,.013,6),y(nt,[nt[0],nt[1]-.424,nt[2]],.023,u),x(nt,[.05,.078,.051],u),x([nt[0],nt[1],nt[2]+rt*.044],[.033,.036,.012],o)}for(let Ot=1;Ot<19;Ot++){let nt=Ot/20;y(Ze(...It).lerp(Ze(...At(0,j+.128)),nt).toArray(),Ze(...Pt).lerp(Ze(...At(0,j+.128)),nt).toArray(),.0098,7619370,.009,5)}}ht(H-.837,.101*ct,.337*ct,u,.165),ht(H-.757,.244*ct,.263*ct,l,.015),ht(H-.681,.365*ct,.368*ct,o,.041),ht(H-.64,.341*ct,.34*ct,f,.041);for(let rt=0;rt<12;rt++){let yt=rt*W4/12;y([O+.314*ct*Math.sin(yt),H-.61,.314*ct*Math.cos(yt)],[O+.335*ct*Math.sin(yt),H-.382,.335*ct*Math.cos(yt)],.022,f)}g(new Kn(.342*ct,.03,8,36).rotateX($i/2),o,[O,H-.389,0]),g(new Kn(.33*ct,.012,6,36).rotateX($i/2),l,[O,H-.501,0]),ht(H-.334,.076,.059,o,.058),ht(H+.066,.067,.042,l,.062),x([O,H+.146,0],[.072,.081,.072],o),ht(H+.201,.037,.001,o,.107),y(At(-mt*.55,j,.157),At(mt*.55,j,.157),.052,f,.052);for(let rt=0;rt<=12;rt++){let yt=(rt/12-.5)*mt*.954,vt=At(yt,j-.036,.157);v(vt,.078,.011,rt%3===0?l:d,Math.atan2(wt,-Dt))}for(let rt of[-1,1]){let yt=At(mt*.55*rt,j,.157);y(At(0,H-.29),yt,.013,d),x(yt,[.071,.068,.071],o);for(let vt of[.47,.49,.517])y(At(rt*mt*vt,j,.157),At(rt*mt*(vt+.012),j,.157),.064,16763761)}let ot=E(55,14,$r("pennant"),t0(O,H,L?2.49:2.02,L),1);L&&(i.userData.pavillon=ot);let gt=(rt,yt,vt)=>{let It=2*rt-1,Pt=1-It*It,Ot=Math.sin(Math.PI*yt),nt=mt*(1+.161*yt-.089*Ot),Ct=Math.pow(Math.abs(It),3),_t=.019*Math.sin(rt*62.832)*(1-.72*Ot)+.048*Math.sin(rt*29+vt*.46)*Math.pow(yt,6)+(.031*Math.sin(rt*103+yt*9+vt*.52)+.014*Math.sin(174*rt-yt*8+vt))*Math.pow(1-Ot,3)*Math.min(1,yt*9)+Ct*Ot*(.036*Math.sin(yt*24+vt*.8-9*rt)+.014*Math.sin(57*yt-rt*37-vt*.73)),St=.475*Pt*yt*yt+(.058*Math.sin(10*rt+vt)+.026*Math.sin(rt*17+vt))*yt*yt*Pt;return At(It*nt*.5,D(j-.054,ft,yt)+St-.023*Pt*(1-yt),.152+ct*((.704+.52*Pt+.05*Math.sin(vt+rt*6)+.045*Ct*Math.sin(14*yt+rt*6+vt))*Ot*(.28+.86*B.force)+.36*Pt*yt+.212*yt+_t*Pt+.009*Math.sin(rt*68+yt*5)*Ot+.012*Math.sin(rt*9-yt*29)*Ot*Ct))};E(88,44,$r(L?"main":"back"),gt,1.69);for(let rt of[0,1]){let yt=gt(rt,1,0),vt=L?rt?2.32:-.32:rt?-1:-3.48;y(yt,[vt,b(vt)+.39,(rt?-1:1)*C(vt)],.015,d),x(yt,[.044,.053,.044],o);let It=At((rt?1:-1)*mt*.542,j,.155),Pt=[vt-.18,b(vt-.18)+.365,(rt?-1:1)*C(vt-.18)],Ot=Ze(...It).lerp(Ze(...Pt),.39);Ot.x-=.128,Ot.z+=rt?-.092:.092,_([It,Ot.toArray(),Pt],.011,d,17,5);let nt=Ze(...It).lerp(Ot,.126);x(nt.toArray(),[.036,.062,.032],u)}}let R=[];function z(O){let H=r.length;O(),R.push([H,r.length])}z(()=>N(-2.41,6.43,!1)),N(.7,7.67,!0),z(()=>{_([[-4.21,Z+.424,0],[-3.35,4.25,0],[-2.41,6.25,0]],.015,d),_([[-2.41,6.25,0],[-1.02,6.46,0],[.7,7.34,0]],.014,d)}),y([.7,7.32,0],J,.015,d),_([[.7,7.21,0],[3.57,4.4,-.028],[5.49,2.77,0]],.009,d,16,5);for(let O=0;O<8;O++){let H=Ze(.7,7.32,0).lerp(Ze(...J),.149+.105*O);v(H.toArray(),.028,.008,l,Math.PI*.5)}let U=Ze(1.02,6.91,-.06),I=Ze(3.14,2.45,-.08),Y=Ze(5.31,2.81,-.06);E(48,38,$r("jib"),(O,H,L)=>{let j=H*.998+.002,ft=U.clone().lerp(I.clone().lerp(Y,O),j);return ft.x+=.55*B.x*B.force*Math.sin(Math.PI*j)*(1-O),ft.y+=.29*Math.sin(Math.PI*O)*H,ft.z+=.033*Math.sin(O*34+H*6-.6*L)*H*H+.055*Math.sin(H*22-O*3-L*.56)*H*(1-O)+.59*B.z*B.force*Math.sin(Math.PI*H)+.17*Math.sin(Math.PI*O)*H+.06*Math.sin(L+O*3)*H,ft.toArray()},1.61),y(I.toArray(),[3.26,1.94,0],.013,d),e0({second:z,block:p,rod:y,rim:v,oval:x,line:_,join:g,surface:w,shape:F,flank:k,h:b,w:C,X:A,mix:D,teak:u,oak:f,sun:c,gold:o,amber:l,dark:h,rope:d}),s0({block:p,rod:y,rim:v,oval:x,line:_,h:b,w:C,join:g});let K=new te;K.setAttribute("info",new Ft(a,3)),i.scale.set(1.184,1,.954),K.setAttribute("position",new Ft(e,3)),K.setAttribute("normal",new Ft(n,3)),K.setAttribute("color",new Ft(s,3)),K.setIndex(r);let[st,ut,it]=R,V=K.index.array,tt=new V.constructor(V.length),at=0;for(let[O,H]of[[0,st[0]],[st[1],ut[0]],[ut[1],it[0]],[it[1],V.length],...R])tt.set(V.subarray(O,H),at),at+=H-O;K.index.array.set(tt);let lt=at-R.reduce((O,[H,L])=>O+L-H,0);i.userData.second=O=>{K.setDrawRange(0,O?at:lt);for(let H of i.children)(H.material?.name==="back"||H.material?.name==="pennant"&&H!==i.userData.pavillon)&&(H.visible=O)};let dt=i0(),et=new Xt(K,dt);return et.castShadow=et.receiveShadow=!0,i.add(et),{boat:i,step(O){B=zo(O,.35);for(let H of t)H(O);for(let H of i.children)if(H.visible&&H.isGroup)for(let L of H.children)L.userData.souffle?.(O)}}}function o0(){let i=new he;i.name="Lisbonne";let t=Math.PI*2,e=[],n=[],s=new Map;function r(C){return s.has(C)||s.set(C,new Rt(C)),s.get(C)}function a(C,b,A,F){e.push(C,b,A),n.push(F.r,F.g,F.b)}function o(C,b,A,F){let k=r(F);for(let G of[C,b,A])a(G[0],G[1],G[2],k)}function c(C,b,A,F,k){o(C,b,A,k),o(A,F,C,k)}let l=new Map;function f(C,b,A,F,k,G,$,X,Z=0){let W=C.attributes.position,J=C.index,M=Math.sin(Z),E=Math.cos(Z),B=r(X);for(let N=0,R=J?J.count:W.count;N<R;N++){let z=J?J.getX(N):N,U=W.getX(z)*k,I=W.getY(z)*G,Y=W.getZ(z)*$;a(b+U*E+Y*M,A+I,F+Y*E-U*M,B)}}let u=new Ke(1,1,1);function h(C,b,A,F,k,G,$,X=0){f(u,C,b,A,F,k,G,$,X)}function d(C,b,A,F,k,G,$,X=8){let Z=[F,k,X].join("/");l.has(Z)||l.set(Z,new Me(F,k,1,X)),f(l.get(Z),C,b,A,1,G,1,$,Math.PI/X)}let m=15121546,g=10975310,p=16772037,x=6112316,y=2365457,v=-6.03,_=-.5;h(-7.68,.37,-.04,8.48,1.17,5.44,12356193),h(-7.68,.71,-.04,8.37,.49,5.37,14924682),h(-7.68,.87,-.04,8.51,.114,5.49,p),h(-7.68,1.12,-.04,8.03,1.25,5.13,m),h(-7.68,1.46,-.04,8.18,.16,5.24,g),h(-7.68,1.72,-.04,8.33,.24,5.36,p),h(-7.68,1.86,-.04,8.41,.11,5.43,g);for(let C=0;C<15;C++)h(-11.46+C*.54,2.06,2.54,.235,.39,.26,p);for(let C=0;C<9;C++)h(-11.6,2,-2.2+C*.55,.26,.29,.34,p),h(-3.76,2,-2.2+C*.55,.26,.29,.34,p);function w(C,b,A,F,k,G){let $=F/2;c([C-$,b,A],[C+$,b,A],[C+$,b+k-$,A],[C-$,b+k-$,A],G);for(let X=0;X<8;X++){let Z=W=>[C+$*Math.cos(W*Math.PI/8),b+k-$+$*Math.sin(W*Math.PI/8),A];o([C,b+k-$,A],Z(X),Z(X+1),G)}}for(let C=0;C<8;C++){let b=-11.04+C*.97;w(b,1,2.532,.43,.392,g),w(b,1,2.544,.29,.317,y),h(b,.98,2.575,.517,.068,.12,p)}for(let C=0;C<5;C++)h(-11.71,1.17,-2+C,.05,.28,.32,y);function T(C,b,A,F){let k=[[-.09,.088,g],[.12,.29,g],[.32,.42,m],[.37,.469,g],[.45,.469,p],[.49,.348,g],[1.12,.348,m],[1.16,.403,g],[1.23,.417,p],[1.27,.349,g],[1.4,.312,p],[1.52,.213,p],[1.59,.115,p],[1.635,.049,m],[1.68,.091,g],[1.76,.045,p],[1.86,0,p]],G;for(let[$,X,Z]of k){let W=Array.from({length:10},(J,M)=>{let E=t*(M+.5)/10;return[C+F*X*Math.cos(E),b+F*$,A+F*X*Math.sin(E)]});if(G)for(let J=0;J<10;J++){let M=(J+1)%10;X?c(G[J],W[J],W[M],G[M],Z):o(G[J],W[J],G[M],Z)}G=W}for(let $ of[-.62832,.62832,0,-1.25664]){let X=Math.sin($),Z=Math.cos($);h(C+X*.343*F,b+.826*F,A+Z*.343*F,.073*F,.282*F,.043*F,y,$)}}for(let C of[-11.64,-3.74])for(let b of[-2.46,2.5])T(C,1.3,b,.845);h(v,3.93,_,3.22,4.17,2.89,m),h(v,2.38,_,3.36,.15,3.03,g),h(v,2.46,_,3.38,.053,3.04,p),h(v,3.47,_,3.39,.12,3.12,g),h(v,4.84,_,3.31,.1,3.02,p),h(v,4.9,_,3.35,.04,3.07,g),h(v,5.8,_,3.51,.19,3.18,g),h(v,6.06,_,3.65,.36,3.34,p),h(v,6.22,_,3.71,.12,3.39,g);for(let C of[-.99,0,.99]){let b=v+C;for(let[A,F,k]of[[2.66,.28,.51],[3.7,.67,.95],[5.06,.28,.48]]){w(b,A,_+1.453,F+.16,k+.095,p),w(b,A,_+1.464,F+.1,k+.063,g),w(b,A,_+1.476,F,k,y),h(b,A,_+1.52,F+.21,.09,.19,p);for(let G of[-1,1])h(v+G*1.615,A+k*.46,_+C*.83,.038,.87*k,F*.8,x),h(v+G*1.63,A,_+C*.83,.105,.08,F*.94,p)}}h(v,3.56,_+1.69,3.38,.2,.77,p),h(v,3.67,_+1.71,3.44,.09,.84,g),h(v,3.99,_+2,3.33,.08,.14,p);for(let C=0;C<=12;C++)h(v-1.6+C*.2667,3.83,_+2,.101,.34,.11,m);for(let C of[-1.46,-.49,.49,1.46])d(v+C,4.17,_+1.56,.082,.09,.981,p,8),d(v+C,4.55,_+1.56,.166,.11,.11,g,8),h(v+C,3.342,_+1.609,.19,.28,.49,g),h(v+C,3.201,_+1.548,.147,.165,.29,m);for(let C=0;C<7;C++){let b=v-1.56+C*.52;h(b,6.38,_+1.54,.321,.32,.27,p),h(b,6.57,_+1.54,.195,.122,.22,p),h(b,6.41,_-1.54,.35,.37,.27,p),h(b,5.81,_+1.562,.15,.233,.22,m)}for(let C of[-1,1]){for(let b=0;b<5;b++)h(v+C*1.68,6.41,_-1.04+b*.52,.28,.37,.34,p);for(let b of[-1.52,1.52])T(v+C*1.69,5.47,_+b,.835)}for(let C of[-1,1]){for(let b=0;b<7;b++){let A=_-1.26+.42*b;h(v+C*1.704,5.715,A,.24,.46,.115,g),h(v+C*1.687,5.56,A,.108,.32,.115,m),h(v+C*1.726,6.52,A,.14,.08,.28,m)}for(let b of[-1,1]){let A=v+C*1.602,F=_+b*1.435;d(A,3.8,F,.064,.089,3.82,m);for(let k=0;k<18;k++)h(A,2.07+k*.205,F,.169,.116,.151,k%2?m:p)}for(let b of[-1.52,1.52])d(v+C*1.69,7.045,_+b,.007,.035,.43,g),d(v+C*1.69,7.18,_+b,.043,.039,.068,p);for(let b=0;b<3;b++){let A=_-.88+.88*b;h(v+C*1.685,4.12,A,.114,.83,.052,p),h(v+C*1.731,4.14,A,.114,.06,.612,g),d(v+C*1.747,6.626,A,.004,.064,.353,m)}}for(let C=0;C<15;C++){let b=-11.46+C*.54;h(b,2.267,2.54,.278,.047,.31,m),d(b,2.328,2.54,.019,.096,.112,p,4),h(b,1.58,2.591,.092,.171,.172,g)}for(let C=0;C<11;C++){let b=v-1.585+C*.317;h(b,5.72,_+1.57,.097,.4,.188,g),h(b,5.58,_+1.496,.07,.29,.12,p),h(b,5.857,_+1.623,.171,.121,.161,m),C%2&&d(b,6.65,_+1.556,.009,.05,.444,g)}for(let C=0;C<3;C++){let b=v-.99+.99*C;h(b,4.132,_+1.495,.056,.78,.093,m),h(b,2.875,_+1.49,.03,.41,.071,m),h(b,4.328,_+1.49,.613,.052,.09,g)}for(let C of[u,...l.values()])C.dispose();let D=new te;D.setAttribute("position",new Ft(e,3)),D.setAttribute("color",new Ft(n,3)),D.translate(-v,0,-_),D.computeVertexNormals();let P=new Xt(D,new we({vertexColors:!0,vertexShader:`
    varying vec3 local, tint, n;
    void main(){
      local=position;
      tint=color;
      n=normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 local,tint,n;
    float hash(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float shade(float y,float edge,float len){return 1.-step(y,edge)*(1.-smoothstep(0.,len,edge-y));}
    void main(){
      vec2 uv=vec2(abs(n.z)>.65?local.x:local.z,local.y);
      vec2 block=uv*vec2(4.4,8.);
      block.x+=.5*mod(floor(block.y),2.);
      vec2 grout=abs(fract(block)-.5);
      float brick=hash(floor(block));
      float relief=.81+.32*brick-.155*smoothstep(.35,.5,max(grout.x,grout.y));
      float dust=hash(floor(uv*vec2(19.,23.)));
      float rust=hash(floor(uv*vec2(13.,2.8)));
      float y=local.y;
      float cavity=.66*shade(y,5.94,.459)*shade(y,3.55,.5)*shade(y,1.72,.35)+.34;
      float wet=.445+.555*smoothstep(.15,.83,y+.22*rust);
      float light=max(0.,dot(n,normalize(vec3(.86,.43,-.42))));
      vec3 sky=vec3(.61,.532,.513)*(.77+.3*n.y);
      vec3 sun=vec3(1.53,1.27,.727)*light;
      vec3 stone=tint*(sky+sun)*cavity*wet*relief*(.67+.55*dust+.15*rust);
      stone+=vec3(.024,.012,.006)*max(0.,n.x);
      gl_FragColor=vec4(mix(stone,vec3(.53,.53,.58),.047),1.);
      #include <colorspace_fragment>
    }`}));return P.name="Tour de Bel\xE9m",i.add(P),i}function a0(i){let{sin:t,cos:e,PI:n}=Math,s=(M,E,B)=>Fe.smoothstep(B,M,E),r=new he;r.name="Les collines de Lisbonne";let a=3391,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=M=>M[Math.floor(o()*M.length)],l=o0();l.rotation.y=-.547,l.position.set(10.52,-.12,-76),l.scale.set(1.084,1.255,1.035),r.add(l);let f=[],u=[],h=[],d=[],m=[],g=[],p=[],x=new Ke,y=new te,v=[-.54,0,.54],_=[.54,0,.54],w=[.54,0,-.54],T=[-.54,0,-.54],D=[-.348,1,0],P=[.348,1,0];y.setAttribute("position",new Ft([v,_,P,P,D,v,_,w,P,D,P,w,w,T,D,T,v,D].flat(),3)),y.computeVertexNormals();function C(M,E,B){let N=new we({defines:{FAMILLE:B},vertexShader:`
      varying vec3 p,loc,n,tint;
      varying float range;
      void main(){
        loc=position;
        #if FAMILLE == 0
          vec4 v=vec4(position,1.);
          n=normal;
          tint=vec3(.132,.129,.058);
        #else
          vec4 v=instanceMatrix*vec4(position,1.);
          mat3 basis=mat3(instanceMatrix);
          n=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
          tint=instanceColor;
        #endif
        p=v.xyz;
        vec4 cam=modelViewMatrix*v;
        range=length(cam.xyz);
        gl_Position=projectionMatrix*cam;
      }`,fragmentShader:`
      varying vec3 p,loc,n,tint;
      varying float range;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main(){
        vec3 N=normalize(n);
        vec3 col=tint;
        float sun=max(0.,dot(N,normalize(vec3(.94,.49,-.16))));
        vec3 light=vec3(.426,.474,.577)*(.89+.21*N.y)+vec3(1.73,1.19,.67)*sun;
        float noise=hash(floor((p.xy+p.z*vec2(.72,.26))*21.));
        float patchiness=sin(p.x*.431+p.z*.185)*cos(p.z*.88)+.59*cos(p.y*.82+p.x*.938);
        float expose=.7+.3*smoothstep(-1.,.05,patchiness);
        #if FAMILLE == 1
          // Maisons sur le coteau, fen\xEAtres \xE0 volets, appuis et corniches.
          float x=abs(loc.x)>.499?loc.z:loc.x;
          vec2 uv=vec2(x+.5,.50-loc.y)*4.;
          vec2 u=fract(uv);
          float panneau=step(.218,u.x)*step(u.x,.702)*step(.226,u.y)*step(u.y,.824);
          float voile=hash(floor(uv)+floor(p.xz));
          float vitrage=step(.346,u.x)*step(u.x,.642)*step(.246,u.y)*step(u.y,.79);
          col*=1.-panneau*(.32+.34*voile)-vitrage*.25;
          if(u.y>.8 && u.y<.89) col+=.086;
          col*=.51+.49*smoothstep(-.4,.28,loc.y);
          col*=1.-.33*step(.442,loc.y);
          col*=.80+.35*noise;
          if(voile<.25 && u.y>.63 && u.y<.85 && u.x<.68) col*=vec3(1.37,1.22,.96);
        #elif FAMILLE == 2
          col*=.70+.55*noise;
          col*=.94+.16*smoothstep(.72,1.,loc.y);
        #elif FAMILLE == 3
          // La couronne est un volume. Seul son contour irr\xE9gulier laisse
          // entrevoir les immeubles entre des bouquets de feuilles.
          if(length(loc.xy)>.885 && noise<.16) discard;
          float y=smoothstep(-.409,.85,loc.y+noise*.421);
          col*=vec3(.30,.37,.31)+vec3(1.7,1.53,1.18)*y*(.59+.96*noise);
          col+=vec3(.165,.102,.018)*smoothstep(.72,1.,y)*noise;
          light+=vec3(.35,.235,.141)*y;
        #elif FAMILLE == 4
          col*=.63+.565*noise;
          col*=.35+.65*smoothstep(0.,.77,p.y);
        #elif FAMILLE == 0
          col*=.65+.74*noise;
          col=mix(vec3(.11,.072,.054),col,smoothstep(.17,.55,p.y));
        #else
          col*=.84+.32*noise;
        #endif
        col*=light*expose;
        float soleil=.62+.38*smoothstep(-.31,.53,sin(.68*p.x+.23*p.z)+.49*cos(.91*p.z-.33*p.x));
        col*=vec3(soleil,.88*soleil+.12,.69*soleil+.31);
        // La p\xE9ninsule reste nette. Les quartiers lointains se fondent
        // progressivement dans la brume bleue.
        float brume=.029+.215*smoothstep(78.,154.,range)+.29*smoothstep(150.,245.,range);
        gl_FragColor=vec4(mix(col,vec3(.33,.426,.608),brume),1.);
        #include <colorspace_fragment>
      }`});if(!B){r.add(new Xt(E,N));return}let R=new Ir(E,N,M.length),z=new rn,U=new Rt;M.forEach(([I,Y,K,st,ut,it,V,tt=0],at)=>{z.position.set(I,Y,K),z.scale.set(st,ut,it),z.rotation.y=tt,z.updateMatrix(),R.setMatrixAt(at,z.matrix),R.setColorAt(at,U.set(V))}),r.add(R)}let b=[3163959,5857322,4608809,4017442,1981992,3752483];function A(M,E,B,N,R=!1){if(R)h.push([M,E+N*1.52,B,N*.318,N*1.64,.34*N,c(b),o()*6.28]),h.push([M+.029,E+2.76*N,B,N*.152,N*.76,.154*N,2965019]);else if(h.push([M,E+.69*N,B,N,.734*N,.83*N,c(b),o()*6.28]),B>-102||o()<.19)for(let z=0;z<3;z++){let U=z*2.08+o()*.63,I=N*(.43+.195*o());h.push([M+.536*N*e(U),E+(.72+o()*.517)*N,B+.61*N*t(U),I,.87*I,I,c(b),U])}}let F=M=>-84.9+1.64*t(.218*M)+1.15*e(.391*M)+2.21*e(.102*M);function k(M,E){let B=F(M)-E,N=s(-51,-13,M)*s(-128,-87,-M),R=s(-4,1.93,B),z=.67+.16*t(.802*M)+.174*e(B*1.45+M*.33),U=5.69+.681*t(.185*M+.096*B)+1.17*e(.0631*M-.054*B)+.64*e(.453*M+.61*B)+.328*t(.78*M+.331*B),I=z+s(5,36,B)*U,Y=1-s(5.18,7.88,Math.hypot(M+3,E+121)),K=.84+I*(1-Y)+6.71*Y;return-1.02+N*R*K*s(-81,-44,-B)}let G=new Ve(185,97,145,67).rotateX(-n/2),$=G.attributes.position;for(let M=0;M<$.count;M++){let E=$.getX(M)+38,B=$.getZ(M)-116;$.setXYZ(M,E,k(E,B),B)}G.computeVertexNormals(),C([],G,0);let X=[15390900,15517581,16775647,15381664,16773071,16774117,16116702],Z=[13195828,12339747,13326889,12348478,9850934,14839349,11947054];function W(M,E,B,N,R,z,U){let I=c(X);f.push([M,E+R*.5-.46,B,N,R+.92,z,I,U]),u.push([M,E+R,B,N,.16+z*.12,z,c(Z),U]),o()<.41&&m.push([M,E+R+.28,B+.13,.116,.523,.161,I,U])}for(let M=0;M<17;M++){let E=1.73+M*2.52;for(let B=-38+o()*2;B<108;){let N=1.03+o()*1.54;B+=N+.1+o()*.428;let R=F(B)-E+o()*.635,z=k(B,R);if(z<.03||Math.hypot(B+3,R+121)<5.35)continue;let U=.34*t(.331*B+.277*E)+.31*e(.153*B-.65*E)+.19*o();if((M<3&&B<8||M<6&&B>13&&B<38||U<.116)&&!(B>-11&&B<12&&M>6)&&o()<.883){let Y=.513+o()*1.05+(o()<.125?.516:0);W(B,z-.16,R,N,Y,1.11+.671*o(),.61*t(.231*B+.07*E)+o()*.19),o()<.43&&A(B+N*.39,z-.13,R+1,.31+o()*.42)}else for(let Y=0;Y<2;Y++){let K=B+(o()-.5)*N,st=R+(o()-.5)*1.937;A(K,k(K,st)-.091,st,.41+o()*.741,o()<.088&&(K<-10||K>3))}}}let J=16773324;W(-3,6.21,-121,9.09,2.51,1.88,.05);for(let M of[-7.34,1.24]){g.push([M,8.314,-120.19,.572,2.81,.572,J]),g.push([M,9.684,-120.19,.641,.164,.641,J]),g.push([M,10.03,-120.19,.346,.611,.346,14993310]),p.push([M,10.82,-120.19,.437,1.036,.437,9733738]);for(let E of[-1,1])m.push([M+E*.184,9.22,-119.663,.135,.48,.07,4404010])}for(let M=0;M<17;M++)m.push([-7+M*.49,8.252,-119.631,.122,1.71,.512,J]);for(let M=0;M<250;M++){let E=-35+o()*122,B=F(E)+1.39,N=.14+o()*.35;d.push([E,0,B,N,.64*N,N*.9,c([7426616,5126706,9725257]),o()*6.28])}m.push([9.18,-.266,-76.34,9.7,.854,6.26,5981496,-.547]);for(let M=0;M<122;M++){let E=6.28*o(),B=9.18+4.65*Math.sign(e(E))*Math.pow(Math.abs(e(E)),.346),N=-76.34+3.03*Math.sign(t(E))*Math.pow(Math.abs(t(E)),.346),R=.134+o()*.396,z=9.18+.854*(B-9.18)-.52*(N+76.34),U=-76.34+.52*(B-9.18)+.854*(N+76.34);d.push([z,-.014,U,R,.616*R,.96*R,c([9003082,8414020,5323306]),o()*6.28])}for(let M=0;M<116;M++){let E=-29+1.106*M,B=F(E)+.29;m.push([E,-.21,B,1.443,1.032,2.225,9864298,.22*t(.219*E)]),o()<.474&&A(E,.262,B+.51,.278+.329*o(),o()<.113)}m.push([19.88,.038,-78.92,16.18,.88,7.72,8216636,-.159]);for(let M=0;M<150;M++){let E=11.2+16.01*o(),B=-75.1+1.32*t(.456*E)+.389*o(),N=.162+o()*.652;d.push([E,.07,B,N,.53*N,N,c([5586998,9726291,5649706,10648406]),o()*6.28]),M<45&&A(E,.226,B-1.026,.252+o()*.649,E>15.34&&o()<.18)}for(let M=0;M<34;M++){let E=18+o()*9.8,B=-74.75-.25*t(E*.93)+.075*(E-18),N=o()*.45+.365;d.push([E,.11,B,N,.61*N,N,c([5850161,9005123,7688503]),o()*6.28]),M%2===0&&A(E,.235,B-1.11,.41+o()*.43)}for(let M=0;M<125;M++){let E=-25+o()*55,B=F(E)-o()*6,N=k(E,B);N>.08&&A(E,N-.07,B,.2+o()*.63,o()<.082)}return C(f,x,1),C(u,y,2),C(h,new Si(1,0),3),C(d,new Si(1,0),4),C(m,x,5),C(g,new Me(1,1,1,8),5),C(p,new Hs(1,1,8),5),i.add(r),{rive:r,tour:l}}var c0="v4/textures/ciel-DNZ2C3B7.webp";async function l0(i,t,e=2048){let n=await new Hr().loadAsync(c0);n.wrapS=vn;let s=new Xt(new Be(480,48,32),new we({uniforms:{turbulence:{value:Wi()},panorama:{value:n},soleil:{value:t}},side:fn,depthWrite:!1,vertexShader:`
    varying vec3 direction;
    void main() {
      direction=position;
      gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    }`,fragmentShader:`
    varying vec3 direction;
    uniform sampler2D panorama, turbulence;
    uniform vec3 soleil;
    void main() {
      vec3 d=normalize(direction);
      float az=atan(d.x,-d.z) - atan(soleil.x,-soleil.z);
      float h=max(0.,d.y);
      float u=fract(.75 + az*.15915494);
      float plancher=.254-.166*smoothstep(.365,.524,u)*(1.-smoothstep(.781,.869,u));
      float a=atan(1.375*h,sqrt(max(.0,1.-h*h)))*.63661977;
      vec2 uv=vec2(u,mix(plancher,1.,a));
      // Le relief du ciel est filtr\xE9 selon l'angle solide d'un pixel.
      vec2 turbulent=vec2(texture2D(turbulence,uv*vec2(13.,3.25)).r,texture2D(turbulence,uv*vec2(13.,3.25)+.38).r)-.5;
      vec2 fin=vec2(texture2D(turbulence,uv*vec2(51.,12.75)).r,texture2D(turbulence,uv*vec2(51.,12.75)+.2).r)-.5;
      vec2 ridges=uv+vec2(.00087,.00348)*(turbulent+.41*fin);
      vec3 pic=texture2D(panorama,ridges,.81).rgb;
      float gris=dot(pic,vec3(.27,.58,.15))+.013*turbulent.r+.006*fin.r;
      float vraiSoleil=length((uv-vec2(.6003,.603))*vec2(4.,1.));
      float nuage=(1.-smoothstep(.027,.158,pic.b-pic.r))*smoothstep(.037,.12,vraiSoleil);
      float angle=length(d-soleil);
      float lueur=exp(-angle*5.2);
      vec3 bleu=mix(vec3(.33,.56,.81),vec3(.083,.328,.6),smoothstep(.0,.37,h));
      bleu+=vec3(.065,.05,.024)*sin(d.x*14.+d.z*7.)*.29;
      // Lumi\xE8re diffus\xE9e dans les bords fins des cumulus et ombre de leur volume.
      vec2 delta=vec2(-.007*clamp(7.*sin(az),-1.,1.),.033);
      float large=texture2D(panorama,ridges+delta*1.52,1.72).g;
      float voisin=texture2D(panorama,ridges+delta*.41,1.72).g;
      float relief=(gris-voisin)*1.61+(gris-large)*.73;
      float contour=gris-texture2D(panorama,ridges+delta*.078,1.32).g;
      float l=smoothstep(.51,.91,gris+.126*relief+.36*contour);
      vec3 ombre=mix(vec3(.119,.21,.37),vec3(.462,.53,.638),.24+.52*gris);
      vec3 creme=mix(vec3(.947,.943,.934),vec3(1.26,1.016,.826),smoothstep(.0,.58,.74-angle));
      vec3 volume=mix(ombre,creme,pow(l,3.98)*.89);
      volume+=vec3(.84,.71,.52)*(.45*relief+contour*1.16);
      vec3 ciel=mix(bleu,volume,nuage);
      ciel=mix(ciel,vec3(1.,.759,.524),lueur*.38);
      ciel=mix(vec3(.495,.678,.863),ciel,smoothstep(-.014,.115,h));
      float theta=atan(d.y-soleil.y,d.x-soleil.x);
      float trait=pow(abs(cos(theta*6.+.36)),23.);
      float rayons=.34*sin(19.*theta)+.27*sin(32.*theta)+.17*sin(51.*theta)+.1*sin(83.*theta);
      vec3 radiance=pow(max(ciel,vec3(.03)),vec3(2.15));
      radiance+=vec3(1.,.573,.221)*((.312+.139*rayons)*lueur+1.06*exp(-angle*29.)+10.*exp(-angle*angle*7900.)+.469*trait*exp(-angle*26.));
      gl_FragColor=vec4(radiance,1.);
    }`}));s.frustumCulled=!1,s.renderOrder=-5,i.add(s),i.fog=new ka(12635356,.006);let{rive:r,tour:a}=a0(i),o=new xs(11390975,7645127,1.48),c=new ti(16768686,5.21);c.position.set(12,8.5,-9),c.target.position.set(0,3.1,0),c.castShadow=!0,c.shadow.mapSize.setScalar(e),Object.assign(c.shadow.camera,{left:-7.9,right:7.9,top:7,bottom:-7,near:1,far:26}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.009,c.shadow.bias=-13e-5;let l=new ti(15068927,.688);l.position.set(-5.3,4,8);let f=new ti(16764565,1.17);return f.position.set(6,1.98,3.8),i.add(o,c,c.target,l,f),{rive:r,tour:a,direct:c,dome:s}}function f0(i,t,e,n=4){let s=i.extensions.has("EXT_color_buffer_float")?Di:On,r=i.getContext(),a=r.getInternalformatParameter(r.RENDERBUFFER,s===Di?r.RGBA16F:r.RGBA8,r.SAMPLES)[0]||0,o=new hn(1,1,{type:s,samples:Math.min(n,a),depthTexture:new us(1,1,Oi)}),c=[2,4,8,16,32].map(()=>new hn(1,1,{type:s,depthBuffer:!1})),l=new Xt(new Ve(2,2)),f=new fs(-1,1,1,-1,.1,2);f.position.z=1,l.frustumCulled=!1;let u=new Qn;u.add(l);let h=(T,D)=>new we({uniforms:Object.fromEntries(Object.entries(T).map(([P,C])=>[P,{value:C}])),vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+D,depthTest:!1,depthWrite:!1}),d=h({source:o.texture,texel:new Tt,premier:!0},`
    uniform sampler2D source;
    uniform vec2 texel;
    uniform bool premier;
    vec3 echantillon(vec2 uv) {
      vec3 c=texture2D(source,uv).rgb;
      if(premier)c*=smoothstep(.42,1.30,max(c.r,max(c.b,c.g)));
      return min(c,vec3(6.));
    }
    void main(){
      vec2 s=texel;
      vec3 c=echantillon(v+vec2(-s.x,s.y))+echantillon(v+vec2(s.x,-s.y))
             +echantillon(v+s)+echantillon(v-s);
      gl_FragColor=vec4(c*.25,1.);
    }`),m=new hn(1,1,{type:s,depthBuffer:!1}),g=m.clone(),p=`
    uniform sampler2D profondeur;
    uniform float foyer;
    float z(vec2 uv){
      return (.075*650.)/(650.-(650.-.075)*texture2D(profondeur,uv).r);
    }
    float horsFoyer(float p){
      return smoothstep(foyer+1.045,foyer+1.94,p);
    }`,x=h({source:o.texture,profondeur:o.depthTexture,foyer:0,recip:new Tt},p+`
    uniform sampler2D source;
    uniform vec2 recip;
    vec4 fondSeul(vec2 uv){
      float poids=horsFoyer(z(uv));
      return vec4(min(texture2D(source,uv).rgb,vec3(6.))*poids,poids);
    }
    void main(){
      vec2 uv=2.*gl_FragCoord.xy*recip;
      vec2 d=.5*recip;
      gl_FragColor=.25*(fondSeul(uv-d)+fondSeul(uv+d)
                      +fondSeul(uv+vec2(-d.x,d.y))+fondSeul(uv+vec2(d.x,-d.y)));
    }`),y=h({source:m.texture,rayon:new Tt},`
    uniform sampler2D source;
    uniform vec2 rayon;
    void main(){
      vec2 dir=vec2(1.,0.);
      vec4 c=vec4(0.);
      for(int i=0;i<24;i++){
        float u=(float(i)+.5)/24.;
        c+=texture2D(source,v+dir*sqrt(u)*rayon);
        dir=mat2(-.7373689,.6754903,-.6754903,-.7373689)*dir;
      }
      gl_FragColor=c/24.;
    }`),v=h({source:o.texture,profondeur:o.depthTexture,recip:new Tt,echelle:1,foyer:0,arriere:o.texture,doux:c[1].texture,brume:c[3].texture,halo:c[4].texture},p+`
    uniform vec2 recip;
    uniform float echelle;
    uniform sampler2D source, arriere, doux, brume, halo;
    float hasard(vec2 uv){return fract(52.982*fract(dot(uv,vec2(.06711056,.00583715))));}
    float occlusion(float p,float phi) {
      if(p>44.)return 0.;
      float acc=0.;
      vec2 rot=vec2(cos(phi),sin(phi));
      for(int i=0;i<6;i++) {
        float r=.017+.235*pow((float(i)+.33)/6.,1.5);
        vec2 shift=rot*recip*clamp(r*echelle/p,1.,38.);
        vec2 delta=p-vec2(z(v-shift),z(v+shift));
        vec2 d=delta*inversesqrt(delta*delta+r*r);
        vec2 w=1.-smoothstep(.09+r,.38+2.*r,abs(delta));
        acc+=max(0.,dot(w,d)-.12);
        rot=mat2(.362358,.93204,-.93204,.362358)*rot;
      }
      return min(.48,acc*.104);
    }
    vec3 courbe(vec3 c){
      c=max(vec3(.0),c);
      vec3 a=max(vec3(0.),c-.60);
      return min(c,.60)+a/(1.+a*2.35);
    }
    void main(){
      vec3 col=texture2D(source,v).rgb;
      vec3 halo1=texture2D(doux,v).rgb;
      vec3 halo2=texture2D(brume,v).rgb;
      vec3 halo3=texture2D(halo,v).rgb;
      float p=z(v);
      float grain=hasard(gl_FragCoord.xy);
      float occ=occlusion(p,grain*3.14159);
      if(foyer>0.){
        float flou=horsFoyer(p);
        vec4 fond=texture2D(arriere,v);
        vec3 couleur=fond.rgb/max(.015,fond.a);
        col=mix(col,couleur,flou*smoothstep(.015,.13,fond.a));
        occ*=1.-flou;
        // Tr\xE8s fin liser\xE9 uniquement devant un fond chaud et lumineux.
        if(abs(p-foyer)<1.1 && fond.a>.14){
          float lumiere=smoothstep(.53,1.22,couleur.r)*smoothstep(.0,.26,couleur.r-couleur.b);
          vec2 d=recip*max(1.,.0016/recip.y);
          float bord=max(horsFoyer(z(v+d)),horsFoyer(z(v+vec2(-d.x,d.y))));
          col+=vec3(.117,.066,.021)*bord*lumiere;
        }
      }
      col*=1.-occ;
      col+=.048*halo1+.057*halo2+.065*halo3;
      vec2 vignette=(v-.5)*1.45;
      col*=1.067-.169*dot(vignette,vignette);
      // Courbe douce dans les blancs et ombres marines l\xE9g\xE8rement froides.
      col=courbe(col);
      float y=dot(col,vec3(.2126,.7152,.0722));
      col=mix(vec3(y),col,1.075);
      col=clamp(col,0.,1.);
      col=pow(col,vec3(1.055,1.047,1.04)) + vec3(.001,.002,.005)*(1.-y);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(grain-.5)*.011;
    }`),_=new Tt;function w(){i.getDrawingBufferSize(_),o.setSize(_.x,_.y),i.setRenderTarget(o),i.render(t,e);let T=e.userData.kikoDistance||0;if(v.uniforms.foyer.value=T,v.uniforms.arriere.value=T>0?g.texture:o.texture,T>0){let P=Math.ceil(_.x/2),C=Math.ceil(_.y/2);m.setSize(P,C),g.setSize(P,C),x.uniforms.foyer.value=T,x.uniforms.recip.value.set(1/_.x,1/_.y),l.material=x,i.setRenderTarget(m),i.render(u,f),y.uniforms.rayon.value.set(.01*_.y/_.x,.01),l.material=y,i.setRenderTarget(g),i.render(u,f)}l.material=d;let D=o;for(let P of c)P.setSize(Math.max(1,D.width>>1),Math.max(1,D.height>>1)),d.uniforms.source.value=D.texture,d.uniforms.texel.value.set(.82/D.width,.82/D.height),d.uniforms.premier.value=D===o,i.setRenderTarget(P),i.render(u,f),D=P;v.uniforms.recip.value.set(1/_.x,1/_.y),v.uniforms.echelle.value=e.projectionMatrix.elements[5]*_.y*.5,l.material=v,i.setRenderTarget(null),i.render(u,f)}return w}var uu=[[.486,.366,.257,1.49,.43],[-.33,.919,.154,-1.32,1.85],[1.38,.544,.079,2.26,4.65],[1.06,-1.91,.048,2.64,2.61],[2.83,1.57,.034,4.66,3.18],[-1.23,3.93,.028,-3.09,.25],[5.06,-2.91,.021,6.85,1.19],[3.83,6.44,.016,5.52,4.23],[9.47,2.36,.011,10.83,5.73],[-5.37,11.5,.009,-8.87,2.81],[-.828,.22,.118,-1.03,3.48],[.123,.549,.165,-.778,2.14],[.68,-1.11,.069,.81,5.85],[-1.57,-.465,.052,-.88,5.48],[-2.034,1.23,.046,-1.31,.45],[-3.34,.456,.028,-2.72,.24],[.966,4.895,.021,-1.17,5.74]];function hu(i,t,e,n){let s=0;for(let[f,u,h,d,m]of uu)s+=h*Math.sin(f*i+u*t+d*e+m);let r=Math.max(0,4.36-i),a=1.46*(1-Math.exp(-.505*r))+.043*r+.146*Math.max(0,-i-2.2),o=Math.abs(t)-a,c=Math.exp(-9*o*o-.18*Math.abs(i-3.1))*(1-Fe.smoothstep(i,4.12,4.64)),l=Math.exp(-.037*i*i-.238*t*t);return n*(s*(1-.45*l)+.109*c-.075*l)}function $4(){let i=692,t=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,e=512,n=new Float32Array(e*e),s=new Uint8ClampedArray(e*e*4);for(let c=4;c<=256;c*=2){let l=Float32Array.from({length:c*c},()=>t()-.5),f=Math.pow(4/c,.86);for(let u=0,h=0;u<e;u++){let d=u*c/e,m=d|0,g=d-m,p=g*g*(3-2*g),x=m*c,y=(m+1)%c*c;for(let v=0;v<e;v++,h++){let _=v*c/e,w=_|0,T=_-w,D=T*T*(3-2*T),P=(w+1)%c,C=l[x+w]*(1-D)+l[x+P]*D,b=l[y+w]*(1-D)+l[y+P]*D;n[h]+=f*(C*(1-p)+b*p)}}}let r=34,a=Float32Array.from({length:2*r*r},t);for(let c=0,l=0;c<e;c++)for(let f=0;f<e;f++,l++){let u=f*r/e,h=c*r/e,d=9,m=9;for(let x=(h|0)-1;x<=(h|0)+1;x++)for(let y=(u|0)-1;y<=(u|0)+1;y++){let v=2*((y+r)%r+(x+r)%r*r),_=y+a[v]-u,w=x+a[v+1]-h,T=_*_+w*w;T<d?(m=d,d=T):T<m&&(m=T)}let g=n[c*e+(f+1)%e]-n[c*e+(f+e-1)%e],p=n[(c+1)%e*e+f]-n[(c+e-1)%e*e+f];s[l*4]=128+1250*g,s[l*4+1]=128+1250*p,s[l*4+2]=128+208*n[l],s[l*4+3]=255*Math.exp(-10*(Math.sqrt(m)-Math.sqrt(d)))}let o=new Rn(new Uint8Array(s.buffer),e,e);return o.wrapS=o.wrapT=vn,o.generateMipmaps=!0,o.minFilter=bn,o.magFilter=ze,o.anisotropy=4,o.needsUpdate=!0,o}var u0=`
  uniform float t,hauteur;
  varying vec3 world;
  varying vec2 slope;
  varying float crest;
  varying vec2 uv0;
  // Ligne d'\xE9trave puis sillage divergent.
  float bowLine(float x){
    float k=max(0.,4.36-x);
    return 1.46*(1.-exp(-.505*k)) + .043*k + .146*max(0.,-x-2.2);
  }
`,J4=u0+`
  void swell(vec2 p,vec2 k,float amp,float phase){
    float theta=dot(p,k)+phase;
    float a=hauteur*amp*sin(theta), b=hauteur*amp*cos(theta);
    world.y+=a;
    world.xz+=normalize(k)*(.32*b);
    slope+=k*b;
    crest+=length(k)*a;
  }
  void main(){
    vec2 p=position.xz;
    p+=hauteur*smoothstep(6.,21.,length(p))*vec2(.55*sin(.36*p.y+.29*t)+.32*sin(p.x*.62-.23*t),.78*cos(.42*p.x+.17*t));
    float d=length(p);
    uv0=p;
    slope=vec2(0.); crest=0.; world=position;
    ${uu.map(([i,t,e,n,s])=>`swell(p,vec2(${i},${t}),${e},t*(${n})+${s});`).join(`
`)}
    slope*=1./max(.65,1.-.33*crest);
    float openSea=hauteur*smoothstep(6.,17.,d);
    float angle=.338*p.x-.502*p.y+.91*t+1.6;
    world.y+=.214*openSea*sin(angle);
    slope+=openSea*vec2(.0723,-.1074)*cos(angle);
    vec2 q=world.xz;
    float b=abs(q.y)-bowLine(q.x);
    float ridge=exp(-9.*b*b-.18*abs(q.x-3.1))*(1.-smoothstep(4.12,4.64,q.x));
    float waterline=exp(-.037*q.x*q.x-.238*q.y*q.y);
    world.y=world.y*(1.-.45*waterline)+hauteur*(.109*ridge-.075*waterline);
    slope*=1.-.45*waterline;
    slope-=1.962*hauteur*ridge*b*vec2(.737*exp(-.505*max(0.,4.36-q.x))+.043,sign(q.y));
    world.y*=1.-smoothstep(60.,155.,d);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,Z4=u0+`
  uniform sampler2D ripples, reflet;
  uniform mat4 projectionReflet;
  uniform vec3 sunDirection;
  void main(){
    vec2 p=world.xz;
    vec3 V=normalize(cameraPosition-world);
    float d=length(cameraPosition-world);
    float scale=1.-.75*smoothstep(18.,100.,d);
    vec2 uv=uv0+.056*slope;
    uv=mat2(.955,.296,-.296,.955)*uv;
    vec4 a=texture2D(ripples,(uv+vec2(1.43,-.34)*t)*.147);
    vec4 b=texture2D(ripples,(uv.yx+vec2(.48,1.10)*t)*.284 + .015*a.rg);
    vec4 c=texture2D(ripples,(uv+vec2(1.18,.12)*t)*.712+.013*b.rg);
    vec4 j=texture2D(ripples,(uv.yx+vec2(-.21,1.33)*t)*1.392);
    vec2 ripple=.41*(a.rg-.5)+.31*(b.gr-.5)+.18*(c.rg-.5)+.12*(j.gr-.5);
    vec2 grad=slope*scale+mat2(.955,-.296,.296,.955)*ripple*(.11+.93*hauteur)*scale;
    vec3 N=normalize(vec3(-grad.x,1.,-grad.y));
    vec3 L=sunDirection;
    vec3 R=reflect(-V,N);
    float NV=max(0.,dot(N,V));
    float NL=max(0.,dot(N,L));
    float nearSun=max(0.,dot(-V,L));
    float depth=smoothstep(-.47,.73,world.y+.08*crest);
    float light=smoothstep(.15,1.22,world.y+.67*crest+.19*(a.b+b.b-1.));
    float face=clamp(-dot(grad,V.xz),0.,1.);
    // La lumi\xE8re traverse le haut des lames, diffus\xE9e par les microbulles.
    vec3 base=mix(vec3(.002,.047,.079),vec3(.004,.116,.156),depth);
    base+=vec3(.001,.12,.08)*light*light*(.54+face)*(.39+.61*nearSun);
    float fresnel=.026+.69*pow(1.-NV,4.);
    vec3 sky=mix(vec3(.025,.085,.161),vec3(.186,.378,.73),smoothstep(-.109,.475,R.y));
    sky+=vec3(.17,.142,.126)*pow(nearSun,12.);
    sky*=.47+.53*depth;
    // Projection du bateau et du rivage dans le plan de l'eau. Le d\xE9calage
    // suit l'inclinaison de chaque vaguelette, y compris \xE0 l'arr\xEAt.
    float portee=clamp(1.7+.15*d,1.8,12.);
    vec3 plan=vec3(world.x,0.,world.z)+portee*vec3(-grad.x,1.36*dot(grad,V.xz),-grad.y);
    vec4 clip=projectionReflet*vec4(plan,1.);
    vec2 st=.5+.5*clip.xy/max(.001,clip.w);
    vec2 bord=min(st,1.-st);
    float visible=smoothstep(.0,.08,min(bord.x,bord.y))*(1.-smoothstep(48.,155.,d));
    vec3 image=texture2D(reflet,clamp(st,0.,1.)).rgb;
    vec3 reflechie=mix(sky,image,visible*(.89-.56*hauteur));
    vec3 water=mix(base,reflechie,fresnel);
    // Images du soleil et des nuages \xE9tir\xE9es sur les rides capillaires.
    float spec=max(0.,dot(R,L));
    vec3 glint=vec3(1.,.736,.413)*(.029*pow(spec,12.)+.528*pow(spec,167.)+7.5*pow(spec,1320.));
    glint+=vec3(.07,.105,.142)*pow(max(0.,R.y),5.)*depth;
    glint+=vec3(.96,.72,.36)*pow(max(0.,dot(R,normalize(vec3(.22,.38,-1.)))),114.)*.51;
    water+=glint*(.28+fresnel)*(.54+.46*hauteur);
    float x=p.x, z=abs(p.y);
    float hull=length(vec2(x*.228,z*.682))+.039*(a.b+b.b-1.);
    water*=.38+.62*smoothstep(.9,1.52,hull);
    // Le ressac file sur les deux bords puis s'\xE9tale \xE0 l'arri\xE8re.
    float aft=max(0.,-x-2.7);
    float bow=1.-smoothstep(.0,3.8,abs(x-3.3));
    float edge=z-bowLine(x);
    vec2 wakeUV=vec2(x+t*2.35,p.y)+.14*slope+.07*(b.rg-.5);
    vec4 e=texture2D(ripples,wakeUV*vec2(.215,.47));
    vec4 f=texture2D(ripples,wakeUV*vec2(.54,1.24)+.045*e.gr);
    float warp=(.57+.43*hauteur)*(.38*(e.b-.5)+.23*(f.b-.5)+.105*(c.b-.5));
    float width=(.38+.62*hauteur)*(.30+.126*bow+.064*aft);
    float gate=(1.-smoothstep(4.55,5.23,x+warp))*(1.-smoothstep(4.,24.,aft));
    float ridge=abs(edge+warp);
    float wake=gate*(1.-smoothstep(.01,width*1.72,ridge))*(.84+.28*bow);
    float jet=(1.-smoothstep(.36,1.86+.134*aft,z+warp))*smoothstep(2.7,4.6,-x)*(1.-smoothstep(1.,15.,aft));
    float rip=gate*(1.-smoothstep(.0,.135+.032*aft,abs(edge+warp-.49-.089*aft)))*.39;
    float turbulence=max(wake,.65*jet)+.48*rip;
    float cap=smoothstep(.57,.936,crest+.155*world.y+.16*(a.b+b.b-1.)+.11*(c.b-j.b));
    float lace=max(e.a,f.a)*.18+c.a*.18+j.a*.13;
    float bubbles=.41*(e.b-.5)+.49*(f.b-.5)+.39*(c.b-.5)+.30*(j.b-.5);
    float lap=(1.-smoothstep(.895,1.02+.14*hauteur,hull+warp*.36))*smoothstep(.64,.88,hull-warp*.22);
    float strength=max(max(turbulence,lap*.81),cap);
    float foam=smoothstep(.49,1.29,strength+1.77*bubbles+lace)*smoothstep(.065,.45,strength)*sqrt(hauteur);
    water=mix(water,vec3(.008,.139,.204),min(.66,.62*strength*sqrt(hauteur)));
    vec3 white=mix(vec3(.241,.367,.553),vec3(1.34,1.19,.945),clamp(.19+.89*NL+.22*bubbles+.19*depth,0.,1.));
    water=mix(water,white,foam*(.42+.51*j.b+.26*c.a+.26*j.a));
    // Dentelle arrach\xE9e aux cr\xEAtes, filaments suivant la tension de la surface.
    float silk=crest+.086*world.y+.149*e.b+.16*c.b+.19*j.b;
    vec4 spray=texture2D(ripples,(p+vec2(1.94,.04)*t+vec2(a.b,b.b)*.086)*1.122);
    float small=sin(26.*p.y+13.*world.y+16.*e.b+5.*b.b-6.*t);
    vec3 gn=fract(gl_FragCoord.xyx*vec3(.1031,.11369,.13787));
    gn+=dot(gn,gn.yzx+19.19);
    float noise=fract((gn.x+gn.y)*gn.z);
    water*=1.+.39*foam*(noise-.5);
    float streaks=smoothstep(.77,1.04,spray.b+.37*spray.a+.36*f.a+.29*j.a+.16*small);
    float diamonds=smoothstep(.66,.93,b.b+.59*c.b+.31*ripple.x);
    water+=vec3(.76,.67,.514)*diamonds*streaks*(.06+.55*depth)*hauteur;
    float stroke=smoothstep(.77,.98,.31*a.b+.24*b.b+.32*c.b+.29*j.b+.38*e.a);
    water+=vec3(1.,.945,.86)*(.074+.42*depth)*stroke*hauteur;
    float thread=smoothstep(.61,.91,silk+.133*(e.a+c.a)+.17*bubbles)*(.49+.73*streaks);
    float shimmer=pow(max(0.,1.-abs(R.y-.115)*7.),4.)*smoothstep(.42,.91,f.b+.24*j.a);
    water+=vec3(.79,.81,.82)*foam*smoothstep(.62,.95,spray.b+.36*j.a+.264*noise);
    water+=vec3(1.17,1.016,.87)*(.77*thread*thread*(.31+.74*j.b)+.31*shimmer*(.26+nearSun))*hauteur;
    water=mix(water,vec3(.035,.098,.192),.71*smoothstep(30.,144.,d));
    water=mix(water,vec3(.49,.60,.71),smoothstep(196.,436.,d));
    gl_FragColor=vec4(water,1.);
    #include <colorspace_fragment>
  }`;function h0(i,t,e=418){let n=new Ve(2,2,e,e).rotateX(-Math.PI/2),s=n.attributes.position,r=x=>x*(9+27*x*x+405*x**10);for(let x=0;x<s.count;x++)s.setXYZ(x,r(s.getX(x)),0,r(s.getZ(x)));let a=new Qe,o=new hn(1,1,{minFilter:ze,magFilter:ze}),c=new ce,l=new Q,f=new Tt,u=[new ui(new Q(0,1,0),.035)],h={t:{value:0},hauteur:{value:0},sunDirection:{value:t},ripples:{value:$4()},reflet:{value:o.texture},projectionReflet:{value:c}},d=new we({vertexShader:J4,fragmentShader:Z4,uniforms:h,side:fe}),m=new Xt(n,d);m.frustumCulled=!1,i.add(m);function g(x,y){x.getDrawingBufferSize(f);let v=Math.min(.48,Math.min(720,e*2)/Math.max(f.x,f.y));o.setSize(Math.max(1,Math.floor(f.x*v)),Math.max(1,Math.floor(f.y*v))),a.position.copy(y.position),a.position.y*=-1,l.set(0,0,-1).applyQuaternion(y.quaternion),l.y*=-1,a.up.set(0,1,0).applyQuaternion(y.quaternion),a.up.y*=-1,a.lookAt(l.add(a.position)),a.aspect=y.aspect,a.fov=360/Math.PI*Math.atan(Math.tan(Math.PI*y.fov/360)*1.32),a.far=y.far,a.updateProjectionMatrix(),a.updateMatrixWorld(),c.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let _=x.clippingPlanes,w=x.getRenderTarget();m.visible=!1,x.clippingPlanes=u,x.setRenderTarget(o),x.render(i,a),x.setRenderTarget(w),x.clippingPlanes=_,m.visible=!0}function p(x,y,v){h.hauteur.value=v,h.t.value=x;let _=0,w=0,T=0;for(let[D,P,C,b,A]of uu.slice(0,4)){let F=b*x+A-.24,k=C*Math.exp(-.69*D*D-.29*P*P);_+=k*Math.sin(F),w+=k*Math.cos(F)*D,T-=k*Math.cos(F)*P}y.position.y=.044+v*_,y.rotation.z=.57*v*w,y.rotation.x=.52*v*T-.032}return{avance:p,reflets:g,ocean:m}}function d0(i){let t=new zs({color:16644848,roughness:.65,side:fe,emissive:14734535,emissiveIntensity:.47}),e=new dn({color:3622749,side:fe}),n=new dn({color:16294982}),s=new Be(1,14,9);function r(o){let c=new he;function l(u,h,d){let m=new Xt(s,d);return m.scale.set(...h),m.position.set(...u),c.add(m),m}l([0,0,0],[.083,.058,.224],t),l([0,.034,.204],[.061,.059,.084],t),l([0,.025,.296],[.018,.017,.068],n),l([0,.024,-.233],[.124,.016,.143],t).rotation.x=.17;let f=[];for(let u of[-1,1]){let h=[],d=[];for(let p=0;p<=18;p++){let x=p/18,y=.103*(1-.88*x**3),v=.087*Math.sin(3.88*x)-.12*x**3;for(let _=0;_<4;_++){h.push(u*(.035+x*.802),0,v+(_/1.5-1)*y);let w=4*p+_;_<3&&p<18&&d.push(w,w+1,w+4,w+4,w+1,w+5)}}let g=new te;g.setAttribute("position",new Ft(h,3)),g.setIndex(d),g.addGroup(0,288,0),g.addGroup(288,36,1),f.push(g),c.add(new Xt(g,[t,e]))}return c.scale.setScalar(o?1.13:1.04),i.add(c),u=>{let h=u*.106+o*.103;c.position.set(1.24-1.81*o+17.4*Math.sin(h),8.88+o*1.11+.77*Math.sin(1.92*h),-27.4+3.1*o+12.39*(1-Math.cos(h))),c.rotation.y=.69-h-.62*o,c.rotation.z=.27*Math.sin(h*4.6-.42)+o*.27,c.rotation.x=.21+.08*Math.sin(2.4*u+o);let d=.49+.51*Math.cos(u*1.013+o*2.7),m=u*6.66+o*1.27;for(let g of f){let p=g.attributes.position;for(let x=0;x<=18;x++)for(let y=0;y<4;y++){let v=x/18,_=.136*Math.sin(v*3.65)+.016*Math.sin(y/3*Math.PI),w=.168*d*(v*Math.sin(m)+v*v*Math.sin(m-1.42));p.setY(x*4+y,_+w)}p.needsUpdate=!0,g.computeVertexNormals()}}}let a=[r(0),r(1)];return o=>a.forEach(c=>c(o))}function p0(i){let t=[.55,.69,.86,1.05,1.16,1.18,1.18,1.19,1.19,1.18,1.16,1.11,1.01,.88,.69,.47,.24],e=new Float32Array(4*t.length),n=1536,s=new Float32Array(n*3),r=new Float32Array(n*3),a=6841,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<s.length;h++)s[h]=o(),r[h]=o();let c=new te;c.setAttribute("position",new ue(s,3)),c.setAttribute("cycle",new ue(r,3));let l={time:{value:0},waves:{value:e},hauteur:{value:.15},scale:{value:0}},f=new we({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`
    uniform float time,hauteur,scale;
    uniform vec2 waves[34];
    attribute vec3 cycle;
    varying float opacity;
    varying vec3 hue;
    void main(){
      // Les d\xE9parts sont ind\xE9pendants. \xC0 faible houle, chaque goutte
      // reste au repos pendant la plus grande partie de son cycle.
      float cote=step(.5,position.x);
      float side=2.*cote-1.;
      float x0=mix(-3.48,3.98,fract(position.x*2.));
      float proue=smoothstep(.6,3.85,x0);
      float pic=hauteur*(.028+.126*cycle.y*cycle.y)*(.63+.37*proue);
      float duree=sqrt(8.*pic/5.45);
      float frequence=.48+.51*cycle.z;
      float age=fract(time*frequence+cycle.x)/max(.001,duree*frequence);
      if(age>=1.){
        gl_Position=vec4(2.,2.,2.,1.);
        gl_PointSize=1.;
        opacity=0.;
        hue=vec3(0.);
        return;
      }
      float x=x0-age*duree*(.37+.68*position.z);
      float u=clamp(2.*(x+4.),.0,15.999);
      int i=int(floor(u))+int(cote)*17;
      vec2 bord=mix(waves[i],waves[i+1],fract(u));
      float z=side*(bord.x+.018+age*duree*(.11+.28*position.y));
      float y=bord.y+4.*age*(1.-age)*pic;
      vec4 mv=viewMatrix*vec4(x,y,z,1.);
      gl_Position=projectionMatrix*mv;
      float taille=scale*(.003+.011*position.y*position.y)*(.49+.51*hauteur)/max(.1,-mv.z);
      gl_PointSize=clamp(taille,1.,3.);
      float enveloppe=smoothstep(.0,.21,age)*(1.-smoothstep(.48,1.,age));
      opacity=enveloppe*(.09+.63*hauteur)*(.58+.42*proue)*min(1.,taille);
      hue=mix(vec3(.47,.67,.87),vec3(1.,.96,.86),position.z);
    }`,fragmentShader:`
    varying float opacity;
    varying vec3 hue;
    void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(hue,(1.-smoothstep(.14,.5,r))*opacity);
      #include <colorspace_fragment>
    }`}),u=new Ur(c,f);return u.frustumCulled=!1,i.add(u),(h,d,m,g=.15)=>{let p=Fe.clamp(g,0,1);l.time.value=h,l.hauteur.value=p,l.scale.value=m;let x=Math.round(n*p*p);if(c.setDrawRange(0,x),u.visible=x>0,!!x)for(let y=0;y<2;y++){let v=y*2-1;for(let _=0;_<t.length;_++){let w=_*.5-4,T=t[_],D=hu(w,v*Math.min(1.31,T+.13),h,p),P=d.position.y+w*d.rotation.z-v*T*d.rotation.x,C=Math.max(.08,T+.42*(D-P+.04)),b=2*(y*t.length+_);e[b]=C,e[b+1]=hu(w,v*(C+.055),h,p)}}}}var ko=16762420;function m0(i,t){let[e,n,s]=Jf[t];i.save(),i.fillStyle=e,i.fillRect(0,0,1024,1024),i.fillStyle=n;for(let r of[0,896])i.fillRect(r,0,128,1024);i.fillRect(0,967,1024,57),i.fillStyle="#ffcb46";for(let r of[28,114,148,867,901,987])i.fillRect(r,0,9,1024);for(let r of[946,962,1009])i.fillRect(0,r,1024,6);i.translate(504,739),i.transform(6.55,.62,-3.45,2.62,0,0),i.translate(-50,-50),i.lineJoin="round";for(let[r,a,o]of s){let c=new Path2D(r);o&&(i.lineWidth=o,i.strokeStyle="#742916",i.stroke(c)),i.fillStyle=a,i.fill(c)}i.restore()}function x0(i){i.fillStyle="#ffbb14",i.fillRect(0,0,1024,1024),i.fillStyle="#f77c14",i.fillRect(0,784,1024,240),i.fillStyle="#fff078",i.fillRect(0,0,1024,135),i.fillStyle="#fff8b6";for(let t of[155,896])i.fillRect(0,t,1024,25);i.save(),i.translate(120,512),i.scale(1,6.6),i.fillStyle="#a24b16",i.fill(new Path2D("M0-57L14-16L45-34L27-5L60 1L25 12L37 39L10 22L0 56L-10 21L-37 38L-22 8L-54-4L-24-11L-38-37L-9-24Z")),i.fillStyle="#fff8b6",i.beginPath(),i.arc(0,0,21,0,Math.PI*2),i.fill(),i.restore()}function _c({w:i,h:t,X:e},n,s){let r=[],a=new Map;function o(h,d){let m=new Rt(d),g=new Float32Array(h.attributes.position.count*3);for(let p=0;p<g.length;p+=3)m.toArray(g,p);return h.setAttribute("color",new ue(g,3)),h}function c(h,d){d!==void 0&&o(h,d),r.push(h.index?h.toNonIndexed():h)}function l(h,d,m){if(!a.has(h)){let{paths:g}=new ys().parse(`<svg xmlns="http://www.w3.org/2000/svg">${Gs(d)}</svg>`),p=[];g.forEach((x,y)=>{let v=m+y*.49;for(let _ of ys.createShapes(x)){let w=new ps(_,{depth:2*v,bevelEnabled:!1,curveSegments:5});p.push(o(w.translate(-50,-50,-v),x.color))}}),a.set(h,zn(p).rotateX(Math.PI))}return a.get(h).clone()}function f(h,d,m){c(new Be(d,9,7).translate(...h),m)}function u(h,d,m){let g=new Ge(h.map(p=>new Q(...p)));c(new Ti(g,h.length*2,d,6,!1),m)}if(n&&(u([[4.04,.78,0],[4.32,1.05,0],[4.6,1.2,0],[4.79,1.25,0]],.112,10765850),u([[4.17,.77,0],[4.37,.98,0],[4.63,1.11,0],[4.82,1.16,0]],.046,ko),c(l(n,uc[n],9).scale(.013,.013,.013).translate(4.83,1.755,0))),s){let h=s.replace("bateau-","");for(let d of[-1,1]){let m=(g,p,x=.154)=>[g,t(g)+p,d*(i(g)+x)];for(let g=1;g<=5;g++){let p=e(g/6),x=e((g+1)/6);if(u([m(p,.38,0),m(p,.38,.103),m(p,.34)],.031,ko),f(m(p,.34),.066,ko),g===5)break;let y=_=>m(p+(x-p)*_,.34-1.6*_*(1-_)),v=Array.from({length:13},(_,w)=>y(w/12));if(u(v,h==="noel"?.044:.025,h==="noel"?163920:16756260),h==="noel"){u(v.map(([_,w,T])=>[_,w-.012,T+d*.038]),.013,ko);for(let _ of[.12,.21,.38,.45,.55,.62,.79,.88]){let[w,T,D]=y(_);f([w,T+.018,D+d*.025],.045,_<.5?16729138:16760864)}}for(let _ of[.27,.72]){let[w,T,D]=y(_),P=g*2+(_>.5?1:0),C=Math.atan((i(w-.02)-i(w+.02))/.04)*d,b=h==="lanternes"?.00375:.00326,A=l(h==="carnaval"?P%4:0,Zf(h,P),7);u([[w,T,D],[w,T-.05,D+d*.018],[w,T-.092,D+d*.026]],.017,ko),c(A.scale(b,b,b).rotateY(C).translate(w,T-.176,D+d*.027))}}}}return r.length?zn(r):null}function g0(i,t,e){let n=_c(i,t,e);if(!n)return null;let s=n.attributes.position,r=n.attributes.color,a=new Rt,o=[2366748,5581853,10310697,12943941,15907958,16767900].map(l=>new Rt(l)),c=new Rt(15119209);for(let l=0;l<s.count;l++){let f=s.getX(l),u=s.getY(l),h=s.getZ(l);if(a.fromBufferAttribute(r,l),t&&f>3.64){let d=f*74+u*19+2.6*Math.sin(7*u+1.6*f)+3.7*h,m=.22*a.r+.52*a.g+.26*a.b;a.copy(o[m<.044?0:m<.136?1:m<.305?2:m<.48?3:m<.82?4:5]),a.multiplyScalar(.94+.064*Math.sin(d)+.037*Math.sin(2.4*d));let g=Math.abs(h);u>1.3&&g>.11&&s.setZ(l,h+Math.sign(h)*.043*(1-Math.min(1,Math.hypot(f-4.9,u-1.74)*1.48)**2))}else a.r>.88&&a.g>.38&&a.b<.13?a.copy(c):a.offsetHSL(0,-.17,-.045);r.setXYZ(l,a.r,a.g,a.b)}return n.computeVertexNormals(),n}function v0(){return new Ne({vertexColors:!0,specular:4797738,shininess:26,emissive:1903363,emissiveIntensity:.3})}var Un=(...i)=>new Q(...i),_0=new Ne({vertexColors:!0,side:fe,shininess:12});function b0(i,t){let e=new he,n=[];i.add(e);function s(l,f){let u=l.attributes.position,h=new Rt(f),d=new Float32Array(u.count*3);for(let m=0;m<u.count;m++)h.toArray(d,m*3);l.setAttribute("color",new ue(d,3)),n.push(l)}function r(l,f,u=.033,h=6698777,d=u){let m=f.clone().sub(l),g=new Me(d,u,m.length(),10);g.applyQuaternion(new Ye().setFromUnitVectors(Un(0,1,0),m.normalize())),s(g.translate(...l.clone().lerp(f,.5).toArray()),h)}function a(l,f){let u=new Xt(l,f);return u.castShadow=u.receiveShadow=!0,e.add(u),u}function o(l,f,u,h,d){let m=new Ve(1,1,38,25),g=m.attributes.position;for(let x=0;x<g.count;x++){let y=g.getX(x)+.5,v=g.getY(x)+.5,_=l.clone().lerp(f,y).lerp(h.clone().lerp(u,y),v),w=Math.sin(Math.PI*v)*Math.sin(Math.PI*y)**.52;_.z+=w*(d+.028*Math.sin(52*y)),_.x+=w*.14,_.y+=Math.sin(Math.PI*y)*(.16-.18*v),g.setXYZ(x,_.x,_.y,_.z)}m.computeVertexNormals();let p=$r("back");p.color.setHex(t),yc(a(m,p),.51),r(u,h,.037),r(l,f,.034),r(l,h,.011),r(f,u,.011)}function c(){a(zn(n),_0);for(let l of n)l.dispose();return e}return{espar:r,voile:o,termine:c}}function j4(i){let{espar:t,voile:e,termine:n}=b0(i,13732953);return t(Un(-1.11,1.21,0),Un(-1.11,5.25,0),.078,8799256,.048),t(Un(-1.11,5.21,0),Un(.7,7.28,0),.013),t(Un(-1.11,5.21,0),Un(-4.2,2.52,0),.011),e(Un(-4.02,3.04,.36),Un(-1.16,2.12,0),Un(-1.16,4.91,0),Un(-3.48,5.84,.22),.43),n()}function y0(i,t,e,n,s){let{espar:r,voile:a,termine:o}=b0(i,16775660),c=(f,u)=>Un(t+f*.83,e+u,.166-f*.57),l=Un(t,e+s+.36,0);r(Un(t,e-.23,0),l,.066,6567707,.034);for(let f of[-1,1])r(c(f*n*.77,s),l,.012),r(c(f*n,0),c(f*n*1.61,-2.14),.013);return a(c(-n,0),c(n,0),c(n*.77,s),c(-n*.77,s),.41),o()}function Q4(i){let t=new he;i.add(t);let e=[];for(let s of[-1,1]){let r=function(a,o,c,l,f,u,h){let d=new Ke(l,f,u).translate(a,o,s*c),m=new Float32Array(d.attributes.position.count*3),g=new Rt(h);for(let p=0;p<m.length;p+=3)g.toArray(m,p);d.setAttribute("color",new ue(m,3)),e.push(d)};r(-3.37,2.19,.87,1.56,.86,.27,6433047),r(-3.37,2.24,1.018,1.48,.46,.046,2309444);for(let a=0;a<7;a++)r(-4.1+a*.245,2.24,1.049,.044,.52,.039,15642195);for(let a of[1.99,2.24,2.49,2.61])r(-3.37,a,1.05,1.59,.04,.056,14261317);r(-3.37,2.67,.54,1.72,.085,1.12,8403233)}let n=new Xt(zn(e),_0);return n.castShadow=n.receiveShadow=!0,t.add(n),t}function M0(i){let t=j4(i),e=y0(i,.7,6.78,1.57,1.37),n=y0(i,-2.41,5.55,1.36,1.19),s=Q4(i),r=i.userData.pavillon,a=i.children.find(o=>o.material?.name==="pennant"&&o!==r);return o=>{i.userData.second(o>=2),t.visible=o===1,e.visible=o===3||o===5,n.visible=o===5,s.visible=o>=4,r.position.y=e.visible?.81:0,a.position.y=n.visible?.66:0,i.scale.set([.927,1.024,1.1,1.105,1.165,1.19][o],[.883,.922,.963,.945,.99,.952][o],[.82,.886,.92,.975,1,1.035][o])}}var S0={base:[16777215,16777215],automne:[16763778,16765100],halloween:[14068991,14135551],noel:[16775644,12648423],hiver:[12577535,12052223],carnaval:[16760051,15516415],printemps:[14090191,13500371],oeufs:[16767980,16768750],ete:[16772502,11271935]},T0=[16777215,16773045,8770815,16750710,16768124,11403260];function Y4(i,t,e,n){i.beginPath();for(let s=0;s<10;s++){let r=s*Math.PI/5-Math.PI/2,a=s%2?n*.49:n;i.lineTo(t+Math.cos(r)*a,e+Math.sin(r)*a)}i.closePath(),i.strokeStyle="#992f12",i.lineWidth=5,i.stroke(),i.fillStyle="#ffcc40",i.fill()}function du(i,t,e,n){i.save(),i.translate(t,e),i.scale(n/100,n/100);let s=new Path2D("M-91 46L-40 7L-46-53L-16-18L40-39L93-80L61-25L78-20L27 12L13 48L-2 23L-63 56L-38 18Z");i.lineWidth=10,i.strokeStyle="#83432b",i.stroke(s),i.globalCompositeOperation="destination-out",i.fill(s),i.globalCompositeOperation="source-over",i.fillStyle="#c38649",i.fill(new Path2D("M-46-53L-16-18L-48-26ZM27 12L13 48L46 24Z")),i.fillStyle="#fff6c4",i.fill(new Path2D("M-46-53L-16-18L-32-53ZM27 12L13 48L31 35Z")),i.restore()}function K4(i,t,e,n){let s=i.map.image,r=s.getContext("2d");if(!i.userData.original){let a=document.createElement("canvas");a.width=s.width,a.height=s.height,a.getContext("2d").drawImage(s,0,0),i.userData.original=a}if(r.save(),r.setTransform(s.width/1024,0,0,s.height/1024,0,0),r.clearRect(0,0,1024,1024),r.drawImage(i.userData.original,0,0,1024,1024),t&&i.name==="jib"&&m0(r,t),t&&i.name==="pennant"&&x0(r),i.name==="back"){for(let a=0;a<e;a++)Y4(r,512+(a-(e-1)/2)*145,780,62);if(e===3)for(let a=80;a<1e3;a+=150)r.lineWidth=12,r.strokeStyle="#873f1a",r.beginPath(),r.moveTo(0,a),r.quadraticCurveTo(512,a+30,1024,a),r.stroke();n<3&&du(r,680,320,85),n<2&&du(r,275,640,108)}i.name==="main"&&n<2&&du(r,760,710,79),r.restore(),i.map.needsUpdate=!0}function A0(i,t=_c,e=null){let n=i.children.map(h=>h.material).filter(h=>h?.name),s=i.children.find(h=>h.material?.vertexColors).material,r=tv(i),a=e||new dn({vertexColors:!0,emissive:2495242,emissiveIntensity:.42}),o,c="",l="",f,u=0;return window.addEventListener("coffrechange",()=>{u++}),(h,d,m)=>{let g=[h,d,m,u].join();if(c===g&&f===S.coffre)return;c=g,f=S.coffre;let p={};for(let w of Coffre.resume().equipes){let T=Coffre.CATALOGUE.find(D=>D.id===w);T?.cible==="bateau"&&(p[T.emplacement]=w)}let[x,y]=S0[h]||S0.base;s.color.setHex(y),r(d);for(let w of n){let T=w.name==="jib"?p.voile:w===i.userData.pavillon.material?p.pavillon:null;w.color.setHex(T?16777215:w.name==="back"?T0[d]:x);let D=[T,w.name==="back"?d:0,w.name==="back"||w.name==="main"?m:3].join();w.userData.dessin!==D&&(w.alphaTest=.5,K4(w,T,d,m),w.userData.dessin=D)}let v=[p.proue,p.guirlande].join();if(v===l)return;l=v,o&&(i.remove(o),o.geometry.dispose(),o=null);let _=t(i.userData.bord,p.proue,p.guirlande);_&&(o=new Xt(_,a),o.castShadow=!0,i.add(o))}}function tv(i){let t=new he,e=new he,n=new he;i.add(t,e,n);function s(l,f,u,h,d,m){let g=new Xt(f,new dn({color:u,side:fe}));return g.position.set(h,d,m),g.castShadow=!0,l.add(g),g}let r=16759609;s(t,new Me(.036,.068,3.54,8),9519896,-3.87,3.39,0),s(t,new Be(.11,12,8),r,-3.87,5.19,0);let a=new Ve(1,1,16,16),o=a.attributes.position;for(let l=0;l<o.count;l++){let f=o.getX(l)+.5,u=o.getY(l)+.5;o.setXYZ(l,-1.47*f*(1-.46*u)+.19*Math.sin(Math.PI*u),u*(2.18-.4*f)+.18*f,-.46*f+.25*Math.sin(Math.PI*f)*Math.sin(Math.PI*u))}a.computeVertexNormals();let c=s(t,a,16772533,-3.84,2.77,.04);for(let l of[-1,1]){let f=new he;e.add(f),f.position.set(-3.57,1.97,l*1.08),f.rotation.y=-l*.16,s(f,new Ke(1.43,.57,.23),477308,0,0,0);for(let u=-2;u<=2;u++)s(f,new Ke(.185,.3,.25),16772244,u*.268,0,0);for(let u of[-.26,.26])s(f,new Ke(1.54,.085,.29),r,0,u,0);for(let u=0;u<4;u++){let h=new bi;h.moveTo(0,0),h.bezierCurveTo(-.9,-.35,-1.65,.3,-2.04,.98),h.quadraticCurveTo(-1.38,.55,-1.03,.72),h.quadraticCurveTo(-.4,.74,0,0),s(n,new ps(h,{depth:.045,bevelEnabled:!1}),u%2?9168115:16776150,-3.42-u*.12,1.42+u*.18,l*(1.26+u*.052)).rotation.set(.16*l,.44*l,-.17*u)}}return l=>{t.visible=l===2||l>=4,c.material.color.setHex(T0[l]),e.visible=l>=4,n.visible=l===5}}var ev=[[9856061,4341298,11237191,15914670,9651750,0],[551285,2376767,13472852,16772046,1530981,.54],[741755,1520980,14855524,16774623,2643831,.83],[1072729,274237,15383153,16774364,223064,1],[8861736,2896448,16105585,16773071,7677214,1],[682098,1056576,16764531,16775657,278346,1]],Ji=(...i)=>new Q(...i);function nv(i){let t=new he;t.name="Artimon \xE0 corne";function e(h,d){let m=new Xt(h,new Ne({color:d,side:fe,shininess:11}));return m.castShadow=!0,t.add(m),m}function n(h,d,m,g,p=m){let x=d.clone().sub(h),y=e(new Me(p,m,x.length(),10),g);y.position.lerpVectors(h,d,.5),y.quaternion.setFromUnitVectors(Ji(0,1,0),x.normalize())}let s=Ji(-3.89,2,0),r=Ji(-3.89,5.21,0),a=Ji(-3.89,2.95,0),o=Ji(-5.09,5.43,-.29),c=Ji(-5.38,3.35,-.35);n(s,r,.061,7419164,.039),n(r,o,.041,8733982,.026),n(a,c,.046,7549713,.027),n(o,c,.009,9660229),n(r,Ji(-2.41,6.32,0),.011,4466210);for(let h of[-.87,.87])n(r,Ji(-3.57,2.23,h),.009,5322791);for(let h=0;h<7;h++){let d=a.clone().lerp(r,h/6);n(d,d.clone().add(Ji(0,.034,0)),.066,13211729)}let l=new Ve(1,1,22,32),f=l.attributes.position;for(let h=0;h<f.count;h++){let d=f.getX(h)+.5,m=f.getY(h)+.5,g=a.clone().lerp(r,.021+.961*m),p=c.clone().lerp(o,.021+.961*m),x=g.lerp(p,.025+.965*d-.065*Math.sin(Math.PI*m)*d);x.z+=.206*Math.sin(Math.PI*d)*(.29+.71*Math.sin(Math.PI*m))+.009*Math.sin(40*d),f.setXYZ(h,x.x,x.y,x.z)}l.computeVertexNormals();let u=e(l,16773073);return yc(u,.33),u.material.map=i.children.find(h=>h.material?.name==="back").material.map,i.add(t),t}function iv(i,t,e){let n=i.map.image,s=n.getContext("2d");if(!i.userData.tissu){let f=document.createElement("canvas");f.width=n.width,f.height=n.height,f.getContext("2d").drawImage(n,0,0),i.userData.tissu=f}let r=n.width,a=n.height,o=s;o.save(),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,r,a),o.drawImage(i.userData.tissu,0,0),o.scale(r/1024,a/1024),o.globalCompositeOperation="source-atop",i.name==="main"&&t<=2&&(o.fillStyle="rgba(238,213,167,"+(1-e[5])+")",o.fillRect(0,0,1024,1024));let c=(f,u,h)=>{o.strokeStyle=h,o.lineWidth=u,o.strokeRect(f,f,1024-2*f,1024-2*f)},l="#"+new Rt(e[4]).getHexString();if(t>=1&&c(11,14,l),t>=2&&c(30,4,"#be893f"),t>=3){c(43,6,l);for(let f of[49,975])for(let u of[49,975])o.save(),o.translate(f,u),o.scale(f>500?-1:1,u>500?-1:1),o.fillStyle=l,o.beginPath(),o.moveTo(0,0),o.lineTo(106,0),o.quadraticCurveTo(10,10,0,106),o.closePath(),o.fill(),o.restore()}if(t>=4&&c(22,5,"#f1cb75"),t===5&&(o.setLineDash([6,9]),c(56,3,"#aa722a"),o.setLineDash([]),i.name==="back")){o.lineWidth=7,o.strokeStyle="#ac7d3c",o.beginPath(),o.arc(512,490,157,0,Math.PI*2),o.stroke();for(let f=0;f<16;f++)o.save(),o.translate(512,490),o.rotate(f*Math.PI/8),o.fillStyle=f%2?"#cb9a4f":l,o.beginPath(),o.moveTo(0,-(f%4?108:205)),o.lineTo(21,-40),o.lineTo(0,-18),o.lineTo(-21,-40),o.fill(),o.restore()}o.restore(),i.map.needsUpdate=!0}function D0(i){let t=A0(i,g0,v0()),e=nv(i),n=M0(i),s=i.children.filter(g=>["main","back","jib","pennant"].includes(g.material?.name)),r=i.children.find(g=>g.material?.vertexColors).geometry,a=r.attributes.color,o=r.attributes.info,c=a.array.slice(),l=new Rt,f=new Rt,u=-1,h="",d,m=0;return window.addEventListener("coffrechange",()=>m++),(g,p,x)=>{t(g,0,x);let y=Fe.clamp(Math.trunc(p)||0,0,5),v=ev[y];if(y!==u){u=y,n(y),e.visible=y>=4,e.scale.y=y===5?1.06:1;let T=new Rt(v[0]),D=new Rt(v[1]);f.setHex(v[2]);for(let P=0;P<a.count;P++){if(l.fromArray(c,P*3),l.b>l.r*2.7&&l.g>l.r*2.6){let C=o.getX(P)===1?Math.floor(o.getZ(P)*16)-6:7;l.copy(C<6||C===8&&y>=2?D:T)}else l.r>.69&&l.g>.28&&l.b<.23?l.lerp(f,y<2?.92:.55):l.r>l.g*1.6&&l.r>l.b*3.2&&l.multiplyScalar([.78,.9,.95,1.14,1.04,1.17][y]);a.setXYZ(P,l.r,l.g,l.b)}a.needsUpdate=!0}let _=[y,g,x,m].join("/");if(_===h&&d===S.coffre)return;d=S.coffre,h=_;let w=s.find(T=>T.material.name==="jib").material;if(!w.userData.dessin?.split(",")[0]){let T=w.map.image,D=T.getContext("2d");D.save(),D.setTransform(1,0,0,1,0,0),D.drawImage(w.userData.original,0,0),(y<=1||y===3||y===4)&&(D.globalCompositeOperation="source-atop",D.fillStyle=["#dfc392","#ffefd2","","#ffeed0","#9e4833"][y],D.globalAlpha=.95,D.fillRect(0,0,T.width,T.height)),D.restore(),w.map.needsUpdate=!0}for(let{material:T}of s){if(T.name!=="back"&&T.name!=="main")continue;let D=new Rt(v[3]);T.name==="main"&&g!=="base"&&D.multiply(T.color),T.color.copy(D);let P=T.userData.dessin;T.userData.usure!==P&&(T.userData.usure=P,T.userData.tissu=null),iv(T,y,v)}}}var Jr=(...i)=>new Q(...i),{PI:sv}=Math;function bc(i){let t=new Be(1,16,10),e=new Hs(1,1,16),n=new Me(.69,1,1,16),s=new Me(1,1,1,4,1,!0),r=127;for(let C of i)r=31*r+C.charCodeAt(0)>>>0;let a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=C=>C[Math.floor(a()*C.length)],c=[],l=[],f=[],u=[],h=[],d=Jr(),m=new Ye,g=new Ke,p=new Si(1,0),x=new Me(1,1,1,12),y=new Hs(1,1,4).rotateY(sv/4),v=new Kn(1,.24,7,24),_=new Rt,w=Jr(0,1,0);function T(C,b,A,F,k,G,$,X,Z=0,W=0){let J=l.length/3,M=C.attributes.position,E=C.attributes.normal;typeof Z=="number"?m.setFromAxisAngle(w,Z):m.copy(Z),_.setHex(X).multiplyScalar(.92+.125*a());for(let N=0;N<M.count;N++){d.set(M.getX(N)*k,M.getY(N)*G,M.getZ(N)*$).applyQuaternion(m);let R=Math.abs(E.getX(N))>.98?$*M.getZ(N):k*M.getX(N);c.push(R,d.y,G,W),l.push(d.x+b,d.y+A,d.z+F),d.set(E.getX(N)/k,E.getY(N)/G,E.getZ(N)/$).normalize().applyQuaternion(m),u.push(d.x,d.y,d.z),f.push(_.r,_.g,_.b)}let B=C.index;for(let N=0;N<(B?B.count:M.count);N++)h.push(J+(B?B.getX(N):N))}function D(C,b,A,F){let k=Jr(...b).sub(Jr(...C)),G=Jr(...C).addScaledVector(k,.5);k.lengthSq()<1e-10||T(A<.055?s:x,G.x,G.y,G.z,A,k.length(),A,F,new Ye().setFromUnitVectors(Jr(0,1,0),k.normalize()))}function P(){for(let b of[g,p,x,y,v,t,e,n,s])b.dispose();let C=new te;return C.setAttribute("position",new Ft(l,3)),C.setAttribute("normal",new Ft(u,3)),C.setAttribute("color",new Ft(f,3)),C.setAttribute("motif",new Ft(c,4)),C.setIndex(h),C}return{pose:T,barre:D,rand:a,choix:o,cube:g,pierre:p,fut:x,toit:y,pneu:v,boule:t,pointe:e,prisme:n,assemble:P}}function w0(){let i=new Ne({vertexColors:!0,shininess:12,specular:2236183});return i.onBeforeCompile=t=>{t.uniforms.patine={value:Wi()},t.vertexShader=`attribute vec4 motif; varying vec4 style; varying vec3 lieu;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
style=motif; lieu=position;`),t.fragmentShader=`varying vec4 style; varying vec3 lieu; uniform sampler2D patine;
`+t.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 st=lieu.xy+lieu.z*vec2(.57,.74);
        vec3 n=texture2D(patine,st*.28).rgb-.5;
        vec3 granit=texture2D(patine,st*.946).rgb-.5;
        float pierre=texture2D(patine,st*vec2(.33,1.71)).r-.5;
        float mouillure=1.-smoothstep(.06,.416,lieu.y+.168*n.r);
        float ombre=.58+.42*smoothstep(-.05,.94,lieu.y);
        float bord=style.y/max(.02,style.z)+.5;
        vec3 albedo=diffuseColor.rgb;
        if(style.w>.5 && style.w<2.5){
          bool verre=style.w>1.5;
          vec2 uv=vec2(style.x,bord*style.z)*(verre?vec2(4.,4.5):vec2(2.2,1.69));
          vec2 f=abs(fract(uv+.5)-.5);
          float vitrage=fract(sin(dot(floor(uv+.5),vec2(4.932,19.628))+floor(lieu.z*2.))*763.736);
          if(verre){
            albedo*=vec3(.69,.85,.98)*(.73+.4*vitrage);
            if(f.y>.38 || f.x>.46)albedo+=vec3(.23,.22,.21);
            if(f.y<.3 && vitrage>.964)albedo=vec3(.96,.61,.27);
          }else{
            float F=floor(uv.y+.5);
            albedo*=.67+.34*smoothstep(0.,.17,bord)-.21*step(.91,bord);
            if(f.y<.31 && f.x<.34 && F>.2 && bord<.976){
              albedo*=vec3(.39,.46,.54)*(.67+.34*vitrage);
              if(f.x<.205)albedo=vec3(.022,.041,.067)*(.42+vitrage);
              if(f.x<.172 && vitrage>.84)albedo=vec3(1.,.51,.13);
              if(f.x<.012 || f.y<.014)albedo+=.126;
              if(f.x>.25 && f.y<.26)albedo*=.66+.22*cos(lieu.y*143.);
            }
            if(f.y>.31 && f.y<.356 && f.x<.36)albedo*=1.24;
            if(fract(uv.y)>.59 && fract(uv.y)<.64)albedo*=.74;
            if(f.y>.45)albedo*=.894+.095*cos(9.*st.x);
          }
        }else if(style.w>2.5 && style.w<3.5){
          albedo*=.82+.17*cos(53.*lieu.y)+.11*sin(59.*(lieu.x+lieu.z));
          albedo*=1.+pierre*.48;
        }else if(style.w>3.5 && style.w<4.5){
          float t=clamp(bord+.84*n.r+.84*granit.x,0.,1.);
          if(granit.r+.73*granit.y+.4*n.b<-.35)discard;
          albedo*=.64+.96*granit.y+.67*granit.x+.41*t;
          albedo*=vec3(.39,.46,.54)+vec3(1.13,.97,.66)*t;
          albedo+=vec3(.128,.093,.017)*smoothstep(.64,.99,t);
        }else if(style.w>4.5 && style.w<7.5){
          float r=style.y/style.z+.14*n.r+.093*granit.b;
          float plante=granit.y*.272+granit.x*.65+n.r+.54*n.b;
          vec3 herb=mix(vec3(.015,.055,.024),vec3(.26,.26,.086),smoothstep(-.39,.68,plante));
          float tufts=smoothstep(-.133,.409,plante)*(1.-smoothstep(.57,1.02,r));
          albedo*=1.+.82*granit.r+.71*pierre+.54*n.r;
          albedo=mix(albedo,herb,tufts*(style.w<5.5?.71:.93));
          if(style.w>6.5)albedo=mix(albedo,vec3(.871,.916,.956),smoothstep(.69,.79,r+.37*plante));
        }else if(style.w>7.5){
          float fil=texture2D(patine,st*vec2(.25,2.1)).r-.5;
          albedo*=1.+.719*fil+.49*pierre+.21*n.b;
          albedo*=1.-.269*smoothstep(.72,1.,abs(2.*bord-1.));
        }else{
          albedo*=1.+.23*granit.r+.226*pierre;
          if(albedo.r>.72 && albedo.g>.49 && albedo.b<.34) albedo*=2.6;
        }
        diffuseColor.rgb=albedo*(1.+.39*n.r+.25*n.g+.23*n.b)*ombre*(1.-.31*mouillure);
      `)},i}var{PI:Ds,sin:Ie,cos:Xe}=Math,Ys=2*Ds,de=15529470,Ce=16772035,Zi=15115832,wn=3423047,Xn=8210729,We=14071687,C0=5599545,Vo=12871486,ri=14105890,rv=[15318910,16767916,14850929,16113605,15060140,15308918,16248531],Go=[3164215,5859370,4679218,5071138,2640678,6651954],Zr=11984365;function E0(i){let{pose:t,barre:e,rand:n,choix:s,cube:r,pierre:a,fut:o,toit:c,boule:l,pointe:f,prisme:u,assemble:h}=bc(i),d=(M,E,B,N,R,z,U,I=0,Y=0)=>t(r,M,E,B,N,R,z,U,Y,I),m=(M,E,B,N,R,z)=>t(o,M,E,B,N,R,N,z),g=(M,E,B,N,R,z)=>t(f,M,E,B,N,R,N,z),p=(M,E,B,N,R,z)=>t(u,M,E,B,N,R,N,z),x=(M,E,B,N,R,z,U)=>t(l,M,E,B,N,R,z,U),y=(M,E,B,N,R,z,U,I=!1)=>t(a,M,E,B,N,R,z,U,n()*Ys,I?4:0),v=/Reykjavik|Kemi|Pôle Nord|Ushuaïa/.test(i),_=/Hawaï|Bali|Îles Canaries|Dakar|Acapulco|Rio |La Réunion|Madagascar|Bombay|Singapour|Zanzibar|Tanger/.test(i);function w(M,E,B,N,R,z,U){t(c,M,E,B,.72*N,R,.72*z,U,0,3)}function T(M,E,B=0,N=9339243,R=.56){d(M,R*.34,B,E,R*1.25,4,N),d(M,R,B,E+.03,.115,4.08,v?de:We);for(let z=0;z<E*2;z++){let U=.26+.26*n();y(M-E*.5+n()*E,.09,B+2,U,U*n(),U,v?Zr:s([6972763,N,9602417]))}}function D(M,E,B,N){for(let R=0;R<25;R++){let z=R*2.39,U=Math.acos(1.89*R/25-1),I=N*(.273+.352*n());y(M+N*.746*Xe(z)*Ie(U),E+N*(1.042+.766*Xe(U)),B+N*.683*Ie(z)*Ie(U),I,I*.925,I,s(Go),!0)}}function P(M,E,B,N){let R=E+N;e([M,E,B],[M+.062*N,R,B],.024*N,Xn);for(let z=0;z<12;z++){let U=z/12*Ys,I=N*(.28+n()*.227),Y=.31+n()*.444,K=s(Go),st=ut=>[M+.062*N+Xe(U)*I*ut,R+I*(.667*ut-Y*1.472*ut*ut),B+Ie(U)*I*ut];for(let ut=0;ut<4;ut++)e(st(ut/4),st((ut+1)/4),.024*I,K);for(let ut=0;ut<11;ut++){let it=(ut+1)/12,V=st(it),tt=(.062+.113*Ie(Ds*it))*I;for(let at of[-1,1]){let lt=[V[0]+tt*(.66*Xe(U)-at*Ie(U)),V[1]-tt*.889,V[2]+tt*(.66*Ie(U)+at*Xe(U))];e(V,lt,.016*I,s(Go))}}}}function C(M,E,B,N){if(_)return P(M,E,B,N);if(m(M,E+N*.32,B,.026*N,.65*N,Xn),v)for(let R=0;R<3;R++)g(M,E+N*(.38+.211*R),B,(.246-.036*R)*N,.5*N,2313537),g(M,E+N*(.45+.211*R),B,(.19-.026*R)*N,.4*N,de);else n()<.38?x(M,E+N*.61,B,.145*N,.43*N,.145*N,3230259):D(M,E+.22*N,B,N*.46)}function b(M,E,B,N,R,z=s(rv),U=s([11423276,10306865,12869430])){v&&(z=s([12795941,1336173,12683824,9385269]),U=de),d(M,E+R*.5,B,N,R,N*.85,z,1),d(M,E+R,B,N+.085,.086,N*.95,Ce),w(M,E+R+N*.17,B,N+.115,N*.33,N+.06,U),d(M+.21*N,E+R+N*.24,B-.184*N,.119*N,N*.369,.136*N,z);let I=B+.434*N;d(M-.23*N,E+.246,I,.237,.49,.034,Xn),d(M-.23*N,E+.502,I,.303,.064,.11,Ce);for(let Y=1;Y<R*1.47;Y++){let K=E+.595*Y-.202;if(d(M,K,I,N*.99,.044,.148,We),Y%2===1&&N>1.17){d(M,K,I+.109,N*.77,.054,.277,Ce),d(M,K+.194,I+.224,N*.741,.024,.021,3421746);for(let ut=-5;ut<=5;ut++)d(M+ut*.073*N,K+.091,I+.224,.016,.208,.016,3421746);for(let ut of[-1,1]){d(M+ut*N*.277,K+.069,I+.123,.204,.132,.168,Vo);for(let it=0;it<4;it++)y(M+ut*N*.277+it*.053-.08,K+.184,I+.123,.071,.122,.093,it===0?12725304:s(Go))}}}}function A(M,E,B,N=0,R=.59,z=2.2){T(M,E+.36,N);for(let U=0;U<B;U++){let I=M+E*((U+.5)/B-.5);b(I,R,N+.42-n()*.72,E/B*.938,z*(.52+n()*.63)),U%3===0&&C(I-.53,R,1.35+N,1.4+n()*1.23)}}function F(M,E,B,N,R){T(M,E,N);for(let z=0;z<B;z++){let U=M+E*((z+.5)/B-.5),I=E/B*(.636+n()*.42),Y=R*(.32+.67*n()),K=N+n()-.5;d(U,Y*.5,K,I,Y,I,s([7374220,4879486,3302014,5400189,4945030]),2),d(U,Y,K,I*1.03,.095,I*1.03,11977927),d(U,Y+.101,K,I*.49,.214,I*.68,6911878)}}function k(M,E,B,N,R,z=!1,U=!1){let K=[];for(let ut=0;ut<=23;ut++){let it=ut/23;for(let V=0;V<=56;V++){let tt=V/56*Ys,at=1+.122*Ie(7*tt+.5*it)+.079*Xe(5*tt+2*it)+.12*Ie(2*tt+2*it),lt=1+.045*Xe(19*tt+.83*Ie(it*9))+.034*Ie(27*tt+it*7.2)+.052*Xe(tt*3+13*it),dt=(U?Math.pow(1-it*it,.45):Math.pow(1-it,.93))*at*lt;K.push(Xe(tt)*dt+.102*it,it+.033*Xe(6*tt)*dt,Ie(tt)*dt)}}let st=new Ve(1,1,56,23);st.setAttribute("position",new Ft(K,3)),st.computeVertexNormals(),t(st,M,-.14,E,B,N,.44*B,R,0,z?7:U?5:6),st.dispose()}function G(M,E,B,N,R=de){p(M,E+N*.383,B,.145*N,N*.81,R);for(let z of[.043,.71,.773,.921])m(M,E+N*z,B,N*(z>.8?.119:.152),.041*N,wn);m(M,E+N*.851,B,.092*N,.137*N,16768389),g(M,E+N*.957,B,.119*N,.095*N,ri);for(let z=0;z<8;z++){let U=z*Ds/4;m(M+.138*N*Xe(U),E+.756*N,B+.138*N*Ie(U),.007*N,.084*N,wn),m(M+.093*N*Xe(U),E+.85*N,B+.093*N*Ie(U),.008*N,.154*N,wn)}for(let z=0;z<4;z++)d(M,E+N*(.19+.13*z),B+N*(.137-.008*z),.038*N,.059*N,.022*N,wn)}function $(M,E,B,N,R,z){d(M,E+R*.5,B,N,R,N*.43,z),d(M,E+R,B,N+.138,.18,N*.43+.12,We);for(let U of[-1,1]){let I=M+U*N*.463;p(I,E+R*.549,B+N*.151,.153*N,R*1.13,z),m(I,E+R*1.11,B+N*.151,.128*N,.25,We)}for(let U=0;U<12;U++)d(M+((U+.5)/12-.5)*N,E+R+.16,B+N*.198,N*.047,.23,.157,z);for(let U=-2;U<=2;U++)d(M+U*N*.129,E+R*.71,B+N*.215,.115,.32,.063,wn)}function X(M,E,B,N,R=!1){if(x(M,.17,E,B*.5,.364,B*.121,Xn),x(M,.253,E,B*.519,.198,B*.119,N),x(M,.364,E,B*.451,.118,B*.102,3745831),!!R){m(M,.488*B,E,.03,.976*B,Xn);for(let z=0;z<10;z++){let U=B*(.55-.041*z);d(M+.25*U,.61+z*(B-.61)/10,E,U,(B-.61)*.095,.055,N)}}}function Z(M,E,B,N,R,z){d(M,E,B,N,.16,1,z);for(let I of[-1,1]){let Y=M+N*.303*I;for(let K of[B-.44,B+.44])d(Y,(R+E)*.5,K,.237,R+E,.224,z);for(let K=0;K<5;K++)d(Y,E+R*(.25+.175*K),B,.203,.157,1.07,z);d(Y,E*.295,B,.521,E*.731,1.493,9672853)}let U=I=>[M+I*N,E+R*(Math.abs(I)>.303?1-(Math.abs(I)-.303)*4.5:.083+9.95*I*I),B+.448];for(let I=0;I<56;I++){let Y=U(I/56-.5),K=U((I+1)/56-.5);e(Y,K,.051,z),e([Y[0],E,Y[2]],Y,.015,z)}}function W(M,E,B,N,R){d(M,E+N*.35,B,.267*N,N*.71,.263*N,R,1);for(let z of[.064,.449,.62,.714])d(M,E+N*z,B,N*.29,.037*N,N*.294,Ce);m(M,E+N*.764,B,.127*N,.109*N,We),x(M,E+N*.829,B,N*.132,N*.105,N*.132,Vo),m(M,E+N*.966,B,.026*N,.142*N,Zi),x(M,E+N*1.058,B,.042*N,.052*N,.042*N,Zi),d(M+.316*N,E+.159*N,B,.45*N,.33*N,.31*N,R,1),w(M+.316*N,E+.402*N,B,.483*N,.166*N,.334*N,Vo),d(M,E+.294*N,B+.144*N,.087*N,N*.184,.017*N,wn)}function J(){d(0,2.13,-.39,5.47,3.83,2.61,12819560,1);for(let E=-3;E<=3;E++){let B=7.49-.506*Math.abs(E)+(E===0?1.25:0);p(E*.73,B*.473,-1.13,.536,B*.904,12819560);for(let N=0;N<11;N++){let R=N*Ys/11;e([E*.73+.538*Xe(R),3.29,-1.13+.538*Ie(R)],[E*.73+.356*Xe(R),B*.927,-1.13+.356*Ie(R)],.028,Ce)}g(E*.73,B*.926,-1.13,.379,B*.226,Ce),x(E*.73,B*1.036,-1.13,.134,.21,.134,Zi)}for(let E of[-1,1])for(let B of[1,2]){let N=E*(.646+(B-1)*1.17),R=B===2?6.86:7.84;m(N,2.02,1.14,.527,3.88,12819560);for(let z=0;z<13;z++){let U=.495-.273*(z/13)**2,I=(R-3.86)/13;m(N,3.86+(z+.5)*I,1.14,U,I*1.02,12819560),m(N,3.86+z*I,1.14,U+.035,.029,We);for(let Y=-1;Y<=1;Y++){let K=Y*.91;d(N+U*Ie(K),3.88+(z+.5)*I,1.14+U*Xe(K),U*.261,.738*I,.076,5389865,0,K)}}for(let z=0;z<9;z++){let U=z*Ys/9;e([N+.515*Xe(U),2.139,1.14+.515*Ie(U)],[N+.531*Xe(U),4.133,1.14+.531*Ie(U)],.053,We),e([N+.531*Xe(U),4.133,1.14+.531*Ie(U)],[N+.328*Xe(U),R-.207,1.14+.328*Ie(U)],.028,We)}g(N,R+.37,1.14,.244,.784,We),x(N,R+.73,1.14,.159,.197,.159,Zi),m(N,R+.964,1.14,.04,.268,Ce)}for(let E=-4;E<=4;E++){let B=E*.653,N=3.62-.26*Math.abs(E);d(B,N*.5,1.541,.449,N,.512,12819560),g(B,N+.611,1.541,.29,1.24,Ce),d(B,1.51,1.823,.312,1.114,.1,5258023);for(let R=0;R<6;R++){let z=U=>[B+.159*Xe(U*Ds/6),2.072+.274*Ie(U*Ds/6),1.867];e(z(R),z(R+1),.033,Ce)}for(let R of[-1,1])m(B+R*.183,1.574,1.881,.033,1.258,Ce);for(let R=0;R<7;R++)d(B-.12+R*.044,1.524,1.881,.014,1.072,.026,We);for(let R=0;R<3;R++)x(B,2.738+R*.304,1.863,.08,.134,.037,7689527);g(B,2.592,1.829,.236,.672,12819560)}for(let E=0;E<5;E++)C(E*1.56-3.2,.51,2.52,1.41+n())}switch(i){case"Marseille":k(.22,-3.9,7.41,5.37,9471345),W(.49,4.52,-3.8,4.23,14337696),A(-.1,16.63,13,-1.78,.57,2.35),A(0,15.77,12,.414,.59,1.48);for(let M=-3;M<=3;M++){let E=2.16*M;X(E,3.44,1.868,de);let B=2.16+n()*1.14;m(E,B*.5,3.44,.021,B,Xn),e([E-.79,.27,3.44],[E,B,3.44],.011,Ce)}break;case"Barcelone":k(-2.18,-4.22,7.36,3.46,6582848),A(-5.71,5.63,4,-.92,.59,3.7),A(5.71,5.63,4,-.92,.59,3.28),T(0,6.11,.61),J(),A(-6.07,5.22,4,1.578,.59,1.88),A(6.07,5.22,4,1.578,.59,1.64);break;case"Tanger":k(-1,-2.61,8.05,4.72,11507047),T(.13,16.05);for(let M=0;M<4;M++)for(let E=-5;E<=5;E++){let B=E*1.33+n()*.515,N=1.09-M*1.3,R=1.326+M*.95+n()*1.56-.036*B*B;d(B,R*.5,N,1.35,R,1.39,s([16773846,16776436,16053738]),1),d(B,R,N,1.453,.09,1.42,Ce)}d(-2,4.019,-.3,1.116,8.038,1.156,15060114,1);for(let M=0;M<3;M++)d(-2,7.816+M*.134,-.3,1.255,.067,1.257,3704178);d(-2,8.401,-.3,.685,.754,.684,Ce),m(-2,9,-.3,.036,.581,Zi),$(.16,.33,1.9,9.3,1.37,We);for(let M=0;M<4;M++)C(3+M*1.2,.52,3.28,1.78+n());break;case"Lisbonne":A(-4.52,8.91,7,-1.83,.56,2.884),k(-2,-5.7,6.39,3.824,C0),T(2.84,8.42,.508),$(2.248,.52,1.381,6.856,1.52,13351832),d(2.481,3.96,-.209,3.58,6.824,3.593,13942938,1);for(let M=0;M<5;M++)d(2.481,2.19+1.317*M,-.209,3.883,.134,3.91,Ce);for(let M=0;M<7;M++)d(.84+M*.545,7.635,1.587,.32,.377,.315,We),d(.84+M*.545,3.49,1.62,.24,.862,.281,Ce);for(let M of[.643,4.344])for(let E of[-2,1.58])m(M,7.31,E,.317,1.46,Ce),x(M,8.054,E,.343,.383,.343,We),m(M,8.519,E,.048,.282,Zi);for(let M=0;M<4;M++)C(-6.59+M*1.37,.56,.132,1.84+n());break;case"\xCEles Canaries":k(0,-2.74,8.35,8.379,9530972,!0),k(3.21,-.81,5.12,3.94,7428422),A(0,14.334,10,1.47,.578,2.07);for(let M=0;M<8;M++)C(-6.3+1.83*M,.606,3.04,1.633+n()*1.79);break;case"Dakar":k(-2.08,-1.51,6.57,4.2,10581578),k(3.297,-2.81,5.03,3.586,7360825),T(-1.77,2.24,-1.23,We,3.59),G(-1.82,3.618,-1.46,5.17),A(3.76,8.2,6,-.54,.59,1.48);for(let M=0;M<7;M++)X(-6.8+2.21*M,2+1.548*(M%2),2.735,s([ri,555168,de,Zi]));break;case"Rio de Janeiro":k(-3.78,-1.933,3.577,7.533,9664101,!1,!0),k(2.413,-3.29,6.76,6.44,5268276),m(3.124,6.27,-3.301,.402,.62,wn),p(3.124,7.322,-3.301,.476,1.654,de),x(3.124,8.372,-3.301,.216,.269,.216,de);for(let M of[-1,1])e([3.124,7.947,-3.301],[3.124+M*1.385,8.094,-3.301],.118,de),e([3.124,7.748,-3.301],[3.124+M*.983,8.027,-3.301],.109,de),x(3.124+M*1.455,8.088,-3.301,.152,.071,.122,de);F(.094,15.21,17,.543,2.67);for(let M=0;M<15;M++)C(-7.09+M,.56,2.254,1.39+.74*n());break;case"Buenos Aires":F(-.96,15.78,13,-3.66,6.426),A(-4.71,7.958,5,-.344,.58,2.713),d(0,1.437,2.39,16.74,.202,.7,de);for(let M of[-6.43,.44,7.491])m(M,.71,2.39,.242,1.51,Ce);e([.38,1.427,2.39],[-2.839,8.14,2.39],.168,de);for(let M=0;M<17;M++)e([1.13+.408*M,1.491,2.39],[-2.81+M*.085,8.1-M*.171,2.39],.025,de);break;case"Ushua\xEFa":for(let M=-2;M<=2;M++)k(M*2.554,-3.95+n(),4.34,6.1+2.53*n(),6388617,!0);A(-1.59,12.524,10,.467,.58,1.836),T(6.71,2.91,1.26),G(6.71,.56,1.26,3.743,ri),m(6.71,2.07,1.26,.511,.786,de);break;case"\xCEle de P\xE2ques":k(-2.39,-3.322,6.54,4.43,7827782),T(.06,16.524,0,5787199,1.169);for(let M=0;M<6;M++){let E=-6.166+2.46*M,B=4.2+n()*2.75,N=s([7692879,5851711,6707789,6182217]);p(E,1.18+.213*B,0,.209*B,B*.44,N),d(E,1.18+B*.635,0,.244*B,.499*B,.238*B,N),x(E,1.2+.838*B,0,.126*B,.112*B,.134*B,N),d(E,1.18+B*.762,B*.126,.25*B,.079*B,.127*B,N),d(E,1.18+B*.649,B*.162,.054*B,.19*B,.088*B,N),d(E,1.18+B*.496,B*.127,.129*B,.029*B,.031*B,3944484),(M===2||M===4)&&m(E,1.18+B*.975,0,.125*B,.153*B,10309691)}break;case"Gal\xE1pagos":k(-2.06,-2.62,6.69,3.927,5721668);for(let M=-4;M<=4;M++){let E=M*1.8,B=Ie(M*2),N=1.395+.5*Xe(M);y(E,.12,B,2.12,N,2.299,5064766);let R=3+n()*2.6;m(E,N+R*.34,B,.132,R*.897,Xn);for(let z=0;z<19;z++){let U=n()*Ys,I=n()*1.1;x(E+Xe(U)*I,N+R*.823+n()*.74-I*.34,B+Ie(U)*I,.278,.519,.198,s(Go))}}break;case"Acapulco":k(-4.28,-2.59,4.82,6.78,9204307,!1,!0),k(4.05,-3.64,4.46,4.837,8809293),T(1.34,12.979,.528,7427651,1.148),$(1.9,1.123,.669,7.337,2.91,9794376);for(let M of[-4.25,-2.561,6.344])C(M,1.143,1.604,3.462);m(1.937,5.24,.4,.046,3.77,wn);for(let M=0;M<3;M++)d(2.173+M*.465,6.7,.4,.471,.818,.057,[28498,de,ri][M]);break;case"San Francisco":k(-4.29,-3.02,4.891,4.628,10258781),A(-5.719,5.326,4,-.82,.59,2.779),Z(.114,2.354,1.533,17.42,5.748,14108200);break;case"Hawa\xEF":k(2.37,-3.79,6.633,6.11,9992516),k(5.287,-2.872,3.446,5.324,9335886),F(-3.461,9.436,9,-.415,7.976),T(.188,15.59,1.341,15913882);for(let M=0;M<12;M++)C(-7.198+M*1.26,.57,2.764,2.982+n()*1.35);break;case"Tokyo":F(0,16.45,17,-2.752,5.24);for(let M of[-1,1])for(let E=0;E<10;E++){let B=E*.72,N=1.34*(1-E*.088),R=N-.118;e([1.415+M*N,B,0],[1.415+M*R,B+.72,0],.094,E%2?de:ri),e([1.415+M*N,B,0],[1.415-M*R,B+.72,0],.041,ri)}for(let M=0;M<2;M++)d(1.415,5.732+M*1.341,0,1.286-M*.569,.405,.878,ri);m(1.415,8.059,0,.076,2.17,ri),Z(-.628,1.434,2.204,15.79,3.174,de);break;case"Shanghai":F(.133,16.339,15,-2.736,5.458),d(4.02,3.687,-.761,1.532,7.37,1.261,3434375,2),p(1.565,3.846,-.78,.947,7.678,6128790),m(-2.096,4.159,.013,.234,8.329,12961735);for(let M of[-1,1])e([-2.096+1.556*M,0,0],[-2.096+.26*M,3.227,0],.151,Ce),m(-2.096+M*.41,4.659,0,.073,4.556,de);for(let[M,E]of[[2.894,1.27],[6.416,.963],[8.036,.32]])x(-2.096,M,.1,E,E,E,11619438),m(-2.096,M,.1,E*1.025,.16,4353672);m(-2.096,8.622,.1,.047,1.32,de);break;case"Baie d'Along":for(let[M,E,B,N]of[[-5.67,-1.28,2.77,6.148],[-1.78,-4.75,2.294,4.87],[3.544,-3.15,3.271,8.122],[6.848,.356,1.56,4.818]])k(M,E,B,N,6910557,!1,!0),D(M+.16,N*.88,E,.723);X(-1.431,2.52,4.93,12144416,!0),X(1.194,2.27,3.39,14052655,!0);break;case"Singapour":F(-5.877,4.28,5,-2.681,6.35),F(6.31,3.711,4,-3.26,5.68),T(.419,10.178);for(let M of[-2.397,.456,3.318]){d(M,3.56,0,1.98,6.727,1.935,4685718,2);for(let E of[-1,1])e([M+E*1.23,.427,1.097],[M+E*.996,6.91,1.097],.115,de)}x(.415,7.166,0,5.841,.586,1.884,6385015),d(.413,7.453,0,10.093,.261,2.15,Ce);for(let M=0;M<14;M++)D(-4.42+.71*M,7.553,0,.358);p(-4.834,1.447,1.62,.65,1.934,de),x(-4.891,2.679,1.66,.657,.698,.538,de),x(-4.482,2.65,1.982,.369,.239,.226,de);for(let M=0;M<17;M++){let E=B=>[-4.159+.168*B,2.54+.104*B-.014*B*B,2.113];e(E(M),E(M+1),.044,Zr)}break;case"Bali":k(-1.57,-3.546,6.957,5.587,5731651),T(0,15.87,.684,7757901,1.123);for(let M of[-1,1])for(let E=0;E<10;E++){let B=2.214-E*.186;d(-1.363+M*(.477+B*.5),1.405+.57*E,1.147,B,.577,1.57,6768690),d(-1.363+M*(.477+B*.5),1.677+.57*E,1.147,B+.23,.127,1.782,We)}for(let M=0;M<7;M++){let E=3.758-.424*M;d(4.128,1.761+M*.895,-.436,.62*E,1.22,E*.66,Xn),w(4.128,2.374+M*.895,-.436,E,.757,E,3353378)}for(let M=0;M<5;M++)C(-6.326+n()*2.032,1.109,n()-.21,3.455+2.277*n());break;case"Sydney":d(-2.024,2.291,-2.347,13.835,.213,1.874,3556173);for(let M of[-1,1])d(-2.024+M*5.652,1.863,-2.347,.735,3.72,2.106,10259571);for(let M of[-3.165,-1.542]){let E=(B,N)=>[-7.68+B*.438,1.22+(5.416+N)*(1-((B-13)/13)**2),M];for(let B=0;B<26;B++)e(E(B,0),E(B+1,0),.089,wn),e(E(B,.722),E(B+1,.722),.104,wn),e(E(B,B%2?.722:0),E(B+1,B%2?0:.722),.055,wn),e(E(B,0),[E(B,0)[0],2.377,M],.033,wn)}T(4.001,9.42,.952,9595463,1.16);for(let[M,E,B]of[[1.958,.468,.831],[4.163,.678,1.022],[6.252,.781,.73],[2.51,2.14,.581],[4.088,2.14,.58],[5.74,2.14,.49]]){let N=new Be(1,21,17,0,Ys,0,Ds*.49),R=N.attributes.position;for(let z=0;z<R.count;z++){let U=R.getY(z),I=1.054-U*.943;R.setXYZ(z,R.getX(z)*I-.788*U,U,R.getZ(z)*I)}N.computeVertexNormals(),t(N,M,1.137,E,2.539*B,4.204*B,1.83*B,de),N.dispose()}break;case"La R\xE9union":k(-2.465,-4.82,5.712,7.963,5857344),k(3.1,-3.272,5.767,6.799,4476988),T(.09,15.879);for(let M=0;M<6;M++){let E=-6.435+2.581*M;b(E,.53,0,2.344,1.887,s([de,11395038,16767892]),s([ri,28009]));for(let B of[-1,1])m(E+B*.952,1.317,1.477,.059,1.511,de);d(E,2.088,1.232,2.41,.148,.839,de),C(E-1.228,.53,1.787,2.349+n())}break;case"Madagascar":k(1.705,-4,6.196,6.153,6385722),k(-4.55,-3,3.632,5.149,5005605),A(.09,14.424,8,-.871,.57,1.97);for(let M=0;M<8;M++)C(1.879*M-6.57,.57,.956,2.458+n()*1.311);X(-.168,3.566,6.107,12479789,!0),X(-.166,4.821,4.11,Xn);for(let M of[-1.64,1.61])e([M,.405,3.542],[M,.454,4.868],.068,Xn);break;case"Zanzibar":A(-.062,15.644,10,-1.78,.57,4.12),T(-2.31,7.178,.481),d(-2.5,2.456,.735,5.76,3.878,2.208,Ce,1);for(let M=0;M<4;M++)d(-2.5,.75+M*1.228,2.086,5.994,.132,.962,de);for(let M=0;M<9;M++)m(-5.27+M*.697,2.47,2.389,.069,3.978,de);d(-2.55,5.734,.792,1.261,2.687,1.163,Ce,1),w(-2.55,7.495,.792,1.812,.862,1.812,4095351),X(3.75,3.406,5.26,Ce,!0);break;case"Bombay":T(0,16.47),d(3.411,2.673,-1.031,8.52,4.883,2.93,13472623,1);for(let M of[.344,3.4,6.455]){let E=M===3.4?1.54:.89;m(M,5.01,-.924,E*.859,E*1.407,Ce),x(M,5.847,-.924,E,E*1.134,E,12933186),m(M,6.07+E*1.117,-.924,.061,1.129,Zi)}for(let M of[-6.649,-2.412]){d(M,2.759,1.331,1.746,4.457,2.553,We,1);for(let E of[-1,1])m(M+E*.717,3.235,2.579,.178,5.531,We),x(M+E*.717,6.05,2.579,.232,.268,.232,Vo)}d(-4.528,5.285,1.331,6.557,.706,2.781,We);for(let M=0;M<20;M++){let E=B=>[-4.531+1.317*Xe(Ds*B/20),3.161+1.56*Ie(Ds*B/20),2.223];e(E(M),E(M+1),.351,We)}break;case"Canal de Suez":for(let M of[-1,1]){A(5.693*M,5.66,4,-1.338,.58,2.046),d(2.893*M,.33,1.426,.566,.664,6.245,We);for(let E=0;E<7;E++)m(2.893*M,.765,E-.99,.052,.588,wn)}G(-4.954,.488,.762,8.098,We),X(-.087,-1.82,4.856,ri),d(-1.697,.806,-1.82,.744,.871,.969,Ce);for(let M=0;M<4;M++)d(-.807+.817*M,.621,-1.82,.774,.472,.971,M%2?2254198:Vo);break;case"Ath\xE8nes":k(0,-2.657,8.307,4.823,10193261),T(.19,8.154,-1.798,We,4.138);for(let M=0;M<8;M++){let E=-3.338+M*.99;for(let B of[-3.234,-.336])p(E,5.634,B,.259,2.934,Ce),d(E,6.996,B,.655,.287,.655,Ce)}d(.116,7.331,-1.831,7.978,.617,3.978,15060120),w(.116,8.153,-1.831,8.266,1.052,4.092,We),A(.089,15.618,13,1.007,.573,1.99);break;case"Naples":k(2.481,-4.926,7.057,7.348,7561305),k(-1.719,-4.39,5.518,5.683,8480864),A(1.116,14.318,10,-.893,.552,2.844),T(-3.48,10.417,.79,6902855,1.022),$(-3.41,1.031,1.366,7.969,2.6,11831897),d(-3.399,3.585,1.112,3.317,2.494,2.377,12818789,1);break;case"Ajaccio":for(let M=-1;M<=1;M++)k(M*4.012,-4.679,4.825,5.855+n()*2.42,6646885);A(-.083,15.896,11,-.599,.566,3.115),W(-3.62,.511,.311,4.972,15246420),T(4.49,7.671,1.367),$(4.45,.563,1.361,5.6,2.01,12491378);for(let M=0;M<3;M++)X(-6.635+2.73*M,3.484,2.236,de);break;case"Reykjavik":k(-3.418,-3.42,5.399,6.068,6783124,!0),k(3.318,-3.821,5.893,5.626,6719129,!0),T(.62,8.738,-.727,Zr);for(let M=-11;M<=11;M++){let E=3+5.25*Math.exp(-.32*Math.abs(M));d(.741+M*.297,E*.5,-.511,.249,E,1.983,de)}d(.741,6.071,.271,1.064,3.733,1.078,de),g(.741,8.23,.271,.785,1.77,9613243),m(.741,9.212,.271,.039,.41,wn),x(.741,6.699,.814,.314,.314,.052,13537611),A(-.13,15.5,12,1.563,.551,1.908);break;case"Kemi, puis Rovaniemi":T(0,16.728,.057,Zr);for(let M=-7;M<=7;M++)C(M*1.03,.568,-1.774,3.623+n()*3.49);for(let M of[-4.626,-1.477,2.187,5.214])b(M,.57,.615,2.87,2+1.16*n());for(let M of[-7.023,-3.218,3.743,6.911])C(M,.565,1.71,2.751+n()*1.052);break;case"P\xF4le Nord":for(let M=0;M<23;M++){let E=n()*15-7.5,B=n()*6.024-3;y(E,.12,B,1.878,.553,1.23,Zr),y(E,.315,B,1.758,.482,1.14,de)}for(let M of[-5.47,3.951])y(M,.12,-2.173,3.337,4.269,2.337,Zr),y(M+.18,1.935,-2.173,2.232,2.846,1.854,de);for(let M=0;M<11;M++)m(-.77,.454+M*.517,.621,.156,.524,M%2?ri:de);x(-.77,6.003,.621,.263,.263,.263,Zi);break;case"ile":x(0,-.17,0,8.7,1.71,4.363,16107397);for(let M=-2;M<=2;M++)P(2.038*M,.562+n(),n()*2-1,4.073+n()*3.121);for(let M=0;M<15;M++)D(n()*11-5.5,.828,n()*3.122-1.631,.343+n()*.612);for(let M=0;M<8;M++)d(1.33+M*.063,.166+M*.168,3.64,5.841+M*.19,.173,1.521,Xn);e([1.13,1.15,3.59],[2.56,4.274,3.8],.106,Xn),e([.355,3.587,3.717],[3.982,2.752,3.802],.09,Xn);for(let M=0;M<6;M++)x(-.931+M*.963,.869,4.421,.176,.176,.058,wn);break;case"rocher":for(let[M,E,B,N]of[[-4.418,-.475,3.78,4.74],[.554,-.824,4.438,8.969],[4.247,.367,4.436,3.745]]){y(M,0,E,B,N,B*.822,6251102);for(let R=0;R<14;R++)y(M+n()*B-B*.5,N*n()*.674,E+n()*B*.49,B*.474,N*.426,B*.458,s([7829099,9012606,5394245]))}break;case"phare":for(let M=-3;M<=3;M++)y(M*1.67,.074,n()-.664,2.132,1.58+n(),1.69,6511696);G(.132,1.52,0,8.331),m(.132,4.605,0,1.102,1.127,ri),b(-2.235,1.519,0,2.286,1.64);break;default:k(-2.53,-3.119,6.275,5.155,C0),A(.15,15.517,10,-.728,.583,2.531),G(5.37,.57,1.219,6.553);for(let M=0;M<3;M++)X(-6.65+M*3.97,2.875,3.42,Ce,!0)}return h()}var pu=(...i)=>new Q(...i),{PI:ov,sin:P0,cos:av}=Math,{smoothstep:mu,lerp:xu}=Fe;function cv(i){let t=/Reykjavik|Kemi|Rovaniemi|Pôle Nord/.test(i),{pose:e,barre:n,choix:s,rand:r,cube:a,fut:o,pneu:c,boule:l,assemble:f}=bc(i),u=[8867893,11367746,10644281,9855813],h=2700096,d=12420660;for(let m=0;m<101;m++){let g=-4.82+.3*m;e(a,g,.719,-3.82,.294,.13,4.14,t&&r()<.72?15265009:s(u),0,8),e(o,g,.788,-1.92,.025,.009,.025,h)}for(let m of[-1.905,-5.64]){e(a,10.18,.502,m,30.29,.29,.26,7619370,0,8),e(a,10.18,.63,m+.139,30.29,.051,.035,12884321);for(let g=0;g<=16;g++){let p=-4.61+g*1.846;e(o,p,.17,m,.153,2.13,.153,7620140),e(o,p,.064,m,.157,.305,.157,3293238);for(let x of[.39,.63,1.14])e(o,p,x,m,.164,.076,.164,h);e(o,p,1.25,m,.165,.062,.165,t?14872060:11896405),g%2&&m>-2&&(e(c,p+.63,.425,m+.153,.235,.235,.272,1909803),n([p+.413,.797,m],[p+.61,.63,m+.136],.019,10321997))}}for(let m of[-3.61,1.67,7.24,13.13,18.43,23.96]){e(a,m,.816,-2.21,.58,.087,.52,h),e(o,m,1.038,-2.21,.147,.418,.147,2765623),e(o,m,1.25,-2.21,.208,.124,.208,1779501),e(o,m,1.318,-2.21,.172,.028,.172,d);for(let p=0;p<4;p++)e(o,m,.911+p*.049,-2.21,.167,.043,.167,14595959)}for(let m of[8.98,9.52])n([m,-.4,-1.59],[m,.987,-1.59],.034,d),n([m,.987,-1.59],[m,.987,-2.16],.034,d),n([m,.987,-2.16],[m,.766,-2.16],.034,d);for(let m=0;m<5;m++)n([8.98,-.19+.23*m,-1.59],[9.52,-.19+.23*m,-1.59],.034,d);for(let m of[-2,6.65,14.95,21.13]){e(o,m,2.01,-4.54,.069,2.46,.069,h);for(let[g,p,x,y]of[[.98,.171,.39,h],[2.98,.126,.094,d],[3.23,.241,.077,h],[3.46,.194,.407,16767879],[3.7,.252,.089,h],[3.77,.132,.066,d]])e(o,m,g,-4.54,p,x,p,y);for(let g of[-1,1])n([m+g*.144,3.27,-4.395],[m+g*.144,3.69,-4.395],.022,h)}for(let m of[5.45,13.75,19.96]){for(let g=0;g<3;g++){let p=m+g*.68,x=-3.712+g%2*.586;e(o,p,1.206,x,.313,.845,.313,s(u),0,8);for(let y of[.883,1.058,1.368,1.543])e(o,p,y,x,.326,.049,.326,h)}e(a,m-.86,1.21,-4.003,.868,.866,.82,11435596);for(let g of[.835,1.58])e(a,m-.86,g,-3.566,.901,.091,.058,6899761);n([m-1.22,.84,-3.57],[m-.5,1.59,-3.57],.06,7422253)}if(!t)for(let[m,g,p]of[[-5.31,-11.08,1.48],[1.41,-10.51,.953],[10.49,-11.76,.835],[18.88,-9.897,1.016]]){let x=s([735303,6892835,1263441]);e(l,m,.044,g,2.52*p,.614*p,.719*p,x),e(l,m,.364*p,g,2.384*p,.216*p,.611*p,16116682),e(a,m-.275*p,.706*p,g,1.424*p,.482*p,.903*p,15127721);for(let y=0;y<4;y++)e(a,m+(y*.341-.812)*p,.73*p,g+.456*p,.219*p,.129*p,.019,1060414);n([m,.72,g],[m,4.914*p,g],.042,u[0]),n([m,1.249*p,g],[m-1.812*p,1.369*p,g],.074,14012351);for(let y of[-1,1])n([m+y*2.186*p,.35*p,g],[m,4.801*p,g],.011,h);e(a,m-.267*p,4.628*p,g,.523*p,.213*p,.017,10169119)}return f()}function R0(i){let t=new he;t.name="Jet\xE9e et vue de la ville",i.add(t);let e=w0(),n=new Xt(new te,e);n.receiveShadow=!0;let s=new Xt(new te,e);t.add(n,s);let r=new Ge([pu(5.17,2.24,0),pu(6.08,1.25,-.73),pu(7.23,1.006,-2.21)]),a=new Xt(new Ti(r,42,.054,8,!1),new dn({color:16371590,emissive:6832156}));t.add(a);let o;function c(l,f,u,h,d){o!==l&&(o=l,n.geometry.dispose(),n.geometry=cv(l),s.geometry.dispose(),s.geometry=E0(l));let m=1-(1-f)**2.35,g=mu(f,.04,.99);t.position.set(23.7*(1-m),0,-5.27*(1-g)),a.visible=f>.832,a.geometry.setDrawRange(0,48*Math.floor(42*mu(f,.832,.975)));let p=h/d,x=1-mu(p,.61,1.36),y=xu(-.37,.21,g),v=Math.max(20.3,(36.2-6*x)/p)*(1.12-.12*g-.056*P0(ov*f)),_=xu(1.47,3.46,g)+x*1.72;u.setViewOffset(h,d,h*(.123+.052*g-.048*x),-d*(.012+.043*x),h,d),u.position.set(P0(y)*v,_,av(y)*v),u.lookAt(0,3.67,0),s.rotation.y=xu(-.456,-.125,g),s.position.set(14.253-6.47*x,-.04,-26.42),s.scale.setScalar(1.366)}return{groupe:t,mouvement:c}}var Ks=.365;async function L0(i,t=!1){let e=i.getContext("webgl2",{alpha:!!t,antialias:!!t,powerPreference:"high-performance"});if(!e)return null;let n=e.getExtension("WEBGL_debug_renderer_info"),s=!!n&&/SwiftShader|llvmpipe/i.test(e.getParameter(n.UNMASKED_RENDERER_WEBGL))&&!t,r=!t&&(matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=4),a=new hs({canvas:i,context:e,alpha:!!t,antialias:!!t});a.shadowMap.enabled=!0,a.shadowMap.type=Ao;let o=new Qn,c=new Qe(33,1,.075,650),l=new Q(.108,.113,-1).normalize(),[f]=await Promise.all([l0(o,l,s?512:r?1024:2048),Qd()]),u=f0(a,o,c,s?0:r?2:4),{boat:h,step:d}=r0();o.add(h);let m=D0(h),g=Kd(o),p,x=new he;o.add(x);let y=d0(x),v=h0(o,l,s?128:r?234:380),_=dc(o),w,T=()=>{w=S.coffre,_.broche(Coffre.resume().equipes.find($=>$.startsWith("kiko-")))};t||window.addEventListener("coffrechange",T);let D=new he;o.add(D);let P=p0(D),C="",b=1,A=0,F=-1,k=s?445e3:r?765e3:218e4;function G({vue:$,w:X,h:Z,dest:W,orage:J,k:M,x:E,y:B,largeur:N,theme:R,coque:z,grade:U,angle:I,t:Y,tempsMer:K,hauteur:st,dt:ut,progression:it}){let V=$==="telephone",tt=$==="accueil",at=$==="jeu",lt=tt&&X<=660;!t&&ut>0&&!s&&(A=ut>.062?A+1:Math.max(0,A-1),A>26&&b>.68&&(b*=.84,A=0,C=""));let dt=X/Z,et=X+"x"+Z;if(et!==C){C=et;let ct=t?lt?2:1:b*Math.min(Math.max(1.15,devicePixelRatio),2,Math.sqrt(k/(X*Z)),e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(X,Z));a.setPixelRatio(ct),a.setSize(X,Z,!1)}let O=24.9,H=.017,L=.147,j=.071;if(lt){L=-.015;let ct=Math.min(216,Z*.31),mt=Math.min(224,Z*.33);j=(mt-ct)/2/Z,O=Math.max(22.4/dt,15.2*Z/Math.max(1,Z-ct-mt)),H=.073}else tt?(O=Math.max(24.9,43.6/dt),j=.071*Math.min(1,dt/1.76)):V?(O=Math.max(21.7,38.2/dt),L=.18,j=.008,H=.074):at?(O=Math.min(150,18.3*Z/N),L=E/X-.5,j=.5-B/Z+6.01/O,H=.035):(O=Math.max(19.2,(dt>1?33:22.3)/dt),L=dt>1?.148:0,j=dt>1?.008:.13,H=.105);c.setViewOffset(X,Z,-X*L,Z*j,X,Z);let ft=at||V?Ks:I;c.position.set(Math.sin(ft)*Math.cos(H)*O,3.56+O*Math.sin(H),Math.cos(ft)*Math.cos(H)*O),c.lookAt(.11,3.56,0),f.rive.visible=!at&&!V&&!["noel","hiver"].includes(R),f.tour.visible=W==="Lisbonne",f.rive.rotation.y=lt?.365:.174,l.set(lt?-.274:-.078,.113,-1).normalize(),f.direct.intensity=5.21-J*2.35,!t&&w!==S.coffre&&T(),m(R,U,$==="grand"?3:z),F!==Y&&(d(Y),F=Y),_.oiseau.visible=tt,tt&&(_.tenue(R),_(Y),_.oiseau.position.x+=lt?.78:.51,_.oiseau.position.y+=lt?1.68:1.07,_.oiseau.scale.setScalar(lt?1.24:1.54)),x.visible=!at&&!V,x.visible&&y(Y),$==="arrivee"?(f.rive.visible=!1,p??(p=R0(o)),p.groupe.visible=!0,p.mouvement(W,it,c,X,Z),st=Math.min(st,.3)*(.98-.6*it)):p&&(p.groupe.visible=!1),v.avance(K,h,st),h.rotation.z*=1+J*1.75,M&&(h.rotation.z-=M.rotation,h.position.y-=M.immersion*10),g(M,Y,h),D.visible=!M?.immersion,P(K,h,i.height/(2*Math.tan(Math.PI*c.fov/360)),st),t&&t({camera:c,scene:o,boat:h,rendu:a,ciel:f,oiseaux:x,brume:D,kiko:_,eau:v,decore:m}),v.reflets(a,c),a.shadowMap.autoUpdate=!1,u(),a.shadowMap.autoUpdate=!0}return{affiche:G,logiciel:s}}var oi=document.createElement("canvas");oi.className="v3-mer";oi.setAttribute("aria-hidden","true");var Xo=matchMedia("(prefers-reduced-motion: reduce)"),vu=.15,yu=.5,I0=.02,U0,Mc=Ks,tr=Ks,Qr=!Xo.matches,Wn=!0,Tc=!1,Ac=!1,Wo,Yr,Mu,B0,gu=0,_u=.02,N0,jr,F0;function O0(i){i.addEventListener("pointerdown",t=>{t.button||jr||t.target.closest("button,a,section:not(#scr-tbi)")||(i.setPointerCapture(t.pointerId),jr={id:t.pointerId,x:t.clientX,angle:tr})}),i.addEventListener("pointermove",t=>{jr?.id===t.pointerId&&(tr=jr.angle-(t.clientX-jr.x)*5.82/i.clientWidth,Wn=!0)}),i.addEventListener("lostpointercapture",()=>{jr=null}),i.addEventListener("dblclick",()=>{tr=Ks,Wn=!0})}O0(oi);oi.addEventListener("webglcontextlost",i=>{i.preventDefault(),Tc=!0,oi.hidden=!0,document.documentElement.classList.remove("v3-webgl")});oi.addEventListener("webglcontextrestored",()=>{Tc=!1,Wn=!0,ji()});Xo.addEventListener("change",()=>{Qr=!Xo.matches,Wn=!0});for(let i of["coffrechange","navirechange","themechange","resize","visibilitychange"])window.addEventListener(i,()=>{Wn=!0});function bu(i){Ac=!0,i&&console.warn("Rendu 3D indisponible, reprise du dessin de secours.",i),oi.remove(),document.documentElement.classList.remove("v3-webgl")}function Su(){return Ac||Tc?!1:(U0||(U0=L0(oi).then(i=>{if(!i){bu();return}Wo=i,Wn=!0,ji()}).catch(bu)),!!Wo)}function Tu(i,t,e){if(!Su())return!1;if(!(t.w>0&&t.h>0)||document.hidden)return!0;try{oi.parentNode!==i&&(t.vue==="jeu"||t.vue==="accueil"||t.vue==="arrivee"?i.prepend(oi):i.append(oi),Wn=!0);let{vue:n,w:s,h:r,dest:a,theme:o,grade:c,coque:l,orage:f,x:u,y:h,largeur:d,k:m}=t,g=[n,s,r,a,o,c,l,f.toFixed(2),Math.round(u),Math.round(h),Math.round(d),t.progression].join("/"),p=Wo.logiciel?115:n==="telephone"?32:15;if(!Wn&&F0===S.coffre&&B0===g&&(!Qr&&!m||e-gu<p))return!0;let x=Math.min(.09,Math.max(0,(e-gu)*.001));return F0=S.coffre,B0=g,gu=e,Qr&&(_u+=x*(1+f*.9),I0+=x*yu*(1+f*.9)),Mc+=(tr-Mc)*(Xo.matches?1:1-Math.exp(-x*13)),Wn=Math.abs(tr-Mc)>1e-4,Wo.affiche({...t,angle:Mc,t:_u,tempsMer:I0,hauteur:vu,dt:x}),oi.hidden=!1,document.documentElement.classList.add("v3-webgl"),!0}catch(n){return bu(n),!1}}function lv(){let i=Themes.choix();return window.Noel?.actif()?"noel":i.explicite?i.id:"base"}function Au(){return{theme:lv(),grade:Navires.niveau(),coque:S.reglages.kraken?S.kraken?.coque??3:3}}function z0(){let i=document.querySelector("dialog.bateau-grand[open]");return N0!==i&&(N0=i,i&&(i.addEventListener("close",()=>{tr=Ks,Wn=!0},{once:!0}),i.querySelector("canvas").setAttribute("aria-label","Notre bateau d\xE9cor\xE9. Faire glisser pour le tourner."))),i}function fv(i,t,e){return!i?.isConnected||!Su()?!1:Tu(i,{...Au(),vue:"arrivee",dest:t,orage:0,progression:Math.min(1,Math.max(0,Number(e)||0)),w:i.clientWidth,h:i.clientHeight},performance.now())}function uv({cv:i,g:t,W:e,H:n,st:s,mer:r,s:a,combat:o,now:c,theme:l,port:f,etiquette:u}){if(!e||!n||document.hidden||document.querySelector("dialog:is(#v4-faune,.kiko-grand)[open]")||document.getElementById("mini")||document.getElementById("v4-accostage"))return!0;let h=z0();if(!h&&(Accueil.courant()!=="scr-tbi"||i.closest("[hidden]")))return!0;let d=!!document.querySelector("#layer > .menu-voyage"),m=Math.min(e*.46,290*a),g=e*(o?.5:.31+.38*Math.max(0,Math.min(1,s.progAff))),p=Math.min(n-12,r+38*a-(o?8:0));if(!Su())return d;let x=o?KrakenMer.frame({now:c,W:e,H:n,mer:r,x:g,y:p,w:m,h:m*.79,theme:l}):null,y=s.orageAff,v={...Au(),dest:s.dest,orage:y,k:x,x:x?.x??g,y:p,largeur:m},_=Tu(h||i.parentNode,{...v,vue:h?"grand":d?"accueil":"jeu",w:h?.clientWidth||e,h:h?.clientHeight||n},c);if(!_&&!d)return!1;if(t.clearRect(0,0,e,n),!_||h)return!0;if(!d&&!o&&r<n&&e>470){let w=Math.min(e*.185,239*a);for(let[T,D]of[[s.dep,w*.54],[s.dest,e-w*.54]]){let P=f(T,D,r+17*a,w);u(T,D,r+7*a-P,Math.max(14,Math.min(22,e*.015)))}}if(x){KrakenMer.dessineSurface(t,x);let w="Le Kraken attaque le bateau. Coque "+x.coque+" sur 3.";i.getAttribute("aria-label")!==w&&i.setAttribute("aria-label",w)}return hv(t,e,n,v,_u,s),!0}function hv(i,t,e,{theme:n,orage:s},r,a){let o=n==="noel"||n==="hiver",c={halloween:"#24095483",automne:"#ff912524",noel:"#3c86b024",hiver:"#97e3ff35",carnaval:"#bb54ce21",printemps:"#70ffbd15",oeufs:"#edaae825",ete:"#ffec4412"};if(i.save(),c[n]&&(i.fillStyle=c[n],i.fillRect(0,0,t,e)),s>.02&&(i.fillStyle="rgba(13,24,71,"+.52*s+")",i.fillRect(0,0,t,e)),o||s>.02){i.beginPath();for(let l=0;l<(o?86:190);l++){let f=.65+l%13*.045,u=((1237.8*l-r*(o?23:175)*f)%t+t)%t,h=(67.43*l+r*(o?48:660)*f)%e;i.moveTo(u,h),o?i.arc(u,h,1+l%3*.65,0,Math.PI*2):i.lineTo(u-6,h+20)}o?(i.fillStyle="#ffffffbd",i.fill()):(i.strokeStyle="rgba(196,235,255,"+s*.63+")",i.lineWidth=1.6,i.stroke())}a.eclair>0&&(Xo.matches||(i.fillStyle="rgba(255,255,240,"+a.eclair*.65+")",i.fillRect(0,0,t,e)),a.eclair-=.06),i.restore()}var Sc=0;function k0(i){if(Sc=0,document.querySelector("dialog:is(#v4-faune,.kiko-grand)[open]")||!Yr?.isConnected||Ac||document.hidden)return;if(document.getElementById("v4-accostage"))return ji();let t=z0(),e=t||Yr;!t&&(!Mu||Yr.closest("[hidden]"))||Tu(e,{...Au(),vue:t?"grand":"telephone",w:e.clientWidth,h:e.clientHeight,orage:0},i)&&(Sc=requestAnimationFrame(k0))}function ji(){!Sc&&Yr&&(Sc=requestAnimationFrame(k0))}var H0=new IntersectionObserver(([i])=>{Mu=i.isIntersecting,ji()});function dv(i){Yr=i,H0.disconnect(),H0.observe(Yr),Mu=!0,ji()}document.addEventListener("visibilitychange",ji);new MutationObserver(ji).observe(document.body,{childList:!0});window.Voyage3D={traversee:uv,arrivee:fv,monte:dv,tourne:O0,lagon:qd,get disponible(){return!!Wo&&!Tc&&!Ac},get anime(){return Qr},get hauteur(){return vu},get vitesse(){return yu},regleMer(i,t){Number.isFinite(i)&&(vu=Math.min(1,Math.max(0,i))),Number.isFinite(t)&&(yu=Math.min(1,Math.max(0,t))),Wn=!0,ji()},pause(){Qr=!Qr,Wn=!0,ji()},recentre(){tr=Ks,Wn=!0}};})();
